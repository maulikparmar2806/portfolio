"use client";

import { useEffect, useRef, useState } from "react";
import { LOG_LINES, type LogLevel } from "@/lib/portfolio";
import { QUICK_COMMANDS, type OutputLine } from "@/lib/terminal";
import { useLogStream } from "@/hooks/useLogStream";
import { useTerminal } from "@/hooks/useTerminal";
import TeleportOverlay from "@/components/TeleportOverlay";

const LIVE_VISIBLE = 4;
const MAX_INPUT_LENGTH = 40;
const AGE_OPACITY = ["opacity-100", "opacity-75", "opacity-50", "opacity-30"];

const LEVEL_COLORS: Record<LogLevel, string> = {
  INFO: "text-zinc-400",
  API: "text-sky-500",
  CACHE: "text-amber-500",
  DB: "text-teal-500",
  WARN: "text-orange-400",
  OK: "text-emerald-500",
  CI: "text-emerald-400",
};

const OUTPUT_COLORS: Record<Exclude<OutputLine["kind"], "pair" | "command">, string> = {
  text: "text-zinc-300",
  muted: "text-zinc-500",
  success: "text-emerald-400",
  error: "text-red-400",
  accent: "text-emerald-300 font-semibold",
};

function Prompt() {
  return (
    <span className="shrink-0 select-none">
      <span className="text-emerald-400">maulik</span>
      <span className="text-zinc-500">@portfolio:</span>
      <span className="text-sky-500">~</span>
      <span className="text-zinc-500">$</span>
    </span>
  );
}

function OutputRow({ line }: { line: OutputLine }) {
  if (line.kind === "command") {
    return (
      <p className="flex gap-2 break-all">
        <Prompt />
        <span className="text-white">{line.text}</span>
      </p>
    );
  }
  if (line.kind === "pair") {
    return (
      <p className="flex gap-3">
        <span className="w-24 shrink-0 text-emerald-400">{line.text}</span>
        <span className="text-zinc-300">{line.detail}</span>
      </p>
    );
  }
  return <p className={`break-words ${OUTPUT_COLORS[line.kind]}`}>{line.text}</p>;
}

function LiveStream({ paused }: { paused: boolean }) {
  const seq = useLogStream({ paused });
  const total = LOG_LINES.length;

  const visible = Array.from({ length: LIVE_VISIBLE }, (_, i) => {
    const absolute = seq - (LIVE_VISIBLE - 1) + i;
    return { key: absolute, line: LOG_LINES[((absolute % total) + total) % total], age: LIVE_VISIBLE - 1 - i };
  }).filter((entry) => entry.key >= 0);

  return (
    <div aria-hidden="true" className="flex h-full flex-col justify-end gap-1">
      {visible.map(({ key, line, age }) => (
        <p key={key} className={`animate-log-in flex gap-2 truncate transition-opacity duration-500 motion-reduce:animate-none ${AGE_OPACITY[age]}`}>
          <span className={`w-14 shrink-0 font-semibold ${LEVEL_COLORS[line.level]}`}>[{line.level}]</span>
          <span className="truncate text-zinc-300">{line.message}</span>
        </p>
      ))}
    </div>
  );
}

export default function HeroTerminal() {
  const { entries, input, setInput, busy, teleport, isInteractive, execute, greet, handleKeyDown } = useTerminal();
  const [isEngaged, setIsEngaged] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const outputRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = outputRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [entries]);

  const focusInput = () => {
    if (window.getSelection()?.toString()) return;
    inputRef.current?.focus({ preventScroll: true });
  };

  return (
    <div
      onMouseEnter={() => setIsEngaged(true)}
      onMouseLeave={() => setIsEngaged(false)}
      className="terminal-card glass-card w-full max-w-lg overflow-hidden rounded-xl bg-zinc-950/90 shadow-2xl"
    >
      {/* Title bar */}
      <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-400">
        <span className="inline-flex min-w-0 items-center gap-2">
          {isInteractive ? (
            <>
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400 animate-dot-led" aria-hidden="true" />
              <span className="truncate normal-case tracking-normal">maulik@portfolio: ~</span>
            </>
          ) : (
            <>
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400 animate-dot-led" aria-hidden="true" />
              <span className="truncate">LIVE — /var/log/maulik.log</span>
            </>
          )}
        </span>
        <span className="shrink-0 text-zinc-500">{isInteractive ? "bash" : "tail -f"}</span>
      </div>

      {/* Output */}
      <div
        ref={outputRef}
        onClick={focusInput}
        role="log"
        aria-live="polite"
        aria-label="Terminal output"
        className={`h-[132px] cursor-text px-4 pt-3 font-mono text-[11px] leading-5 ${
          isInteractive ? "overflow-y-auto [scrollbar-width:thin]" : "overflow-hidden"
        }`}
      >
        {isInteractive ? (
          <div className="space-y-0.5">
            {entries.map((entry) => (
              <div key={entry.id} className="animate-log-in motion-reduce:animate-none">
                <OutputRow line={entry.line} />
              </div>
            ))}
          </div>
        ) : (
          <LiveStream paused={isEngaged} />
        )}
      </div>

      {/* Prompt */}
      <div className="flex items-center gap-2 px-4 pb-3 pt-2 font-mono text-[11px]" onClick={focusInput}>
        <Prompt />
        <input
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={() => {
            setIsEngaged(true);
            greet();
          }}
          onBlur={() => setIsEngaged(false)}
          readOnly={busy}
          aria-busy={busy}
          aria-label="Terminal command"
          maxLength={MAX_INPUT_LENGTH}
          placeholder={busy ? "running…" : "type 'help' or 'go projects'"}
          autoComplete="off"
          autoCapitalize="off"
          autoCorrect="off"
          spellCheck={false}
          className={`min-w-0 flex-1 bg-transparent text-white caret-emerald-400 outline-none placeholder:text-zinc-500 ${busy ? "opacity-60" : ""}`}
        />
        <span
          aria-hidden="true"
          className={`shrink-0 text-[10px] ${input.length >= MAX_INPUT_LENGTH ? "text-orange-400" : "text-zinc-600"}`}
        >
          {input.length}/{MAX_INPUT_LENGTH}
        </span>
      </div>

      {/* Quick commands */}
      <div className="flex flex-wrap items-center gap-1.5 border-t border-white/10 px-4 py-2.5">
        <span className="mr-1 font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500">Try</span>
        {QUICK_COMMANDS.map((command) => (
          <button
            key={command}
            type="button"
            onClick={() => execute(command)}
            disabled={busy}
            className="cursor-pointer rounded-md border border-white/10 px-2 py-0.5 font-mono text-[10px] text-zinc-400 transition-colors hover:border-emerald-500/40 hover:text-emerald-400 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {command}
          </button>
        ))}
        {isInteractive && (
          <button
            type="button"
            onClick={() => execute("clear")}
            disabled={busy}
            className="ml-auto cursor-pointer rounded-md border border-white/10 px-2 py-0.5 font-mono text-[10px] text-zinc-400 transition-colors hover:border-emerald-500/40 hover:text-emerald-400 disabled:cursor-not-allowed disabled:opacity-50"
          >
            clear
          </button>
        )}
      </div>

      <TeleportOverlay state={teleport} />
    </div>
  );
}
