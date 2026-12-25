"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import { completeInput, runCommand, type OutputLine, type TerminalAction } from "@/lib/terminal";
import { useTeleport } from "@/hooks/useTeleport";

export interface TerminalEntry {
  id: number;
  line: OutputLine;
}

const ACTION_DELAY_MS = 450;
const TELEPORT_DELAY_MS = 150;
const MAX_ENTRIES = 60;

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function useTerminal() {
  const [entries, setEntries] = useState<TerminalEntry[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const { state: teleport, start: startTeleport } = useTeleport();

  const nextId = useRef(0);
  const welcomed = useRef(false);
  const history = useRef<string[]>([]);
  const historyIndex = useRef(-1);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clearTimers = useCallback(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  }, []);

  useEffect(() => clearTimers, [clearTimers]);

  const schedule = useCallback((fn: () => void, delayMs: number) => {
    timers.current.push(setTimeout(fn, delayMs));
  }, []);

  const append = useCallback((lines: OutputLine[]) => {
    if (lines.length === 0) return;
    setEntries((current) =>
      [...current, ...lines.map((line) => ({ id: nextId.current++, line }))].slice(-MAX_ENTRIES)
    );
  }, []);

  const performAction = useCallback(
    (action: TerminalAction) => {
      const behavior: ScrollBehavior = prefersReducedMotion() ? "auto" : "smooth";

      // A focused input keeps pulling the viewport back to its caret, fighting the scroll.
      if (action.type === "scroll" || action.type === "top") {
        (document.activeElement as HTMLElement | null)?.blur();
      }

      switch (action.type) {
        case "clear":
          clearTimers();
          setBusy(false);
          setEntries([]);
          return;
        case "top":
          window.scrollTo({ top: 0, behavior });
          return;
        case "scroll":
          document.getElementById(action.target)?.scrollIntoView({ behavior, block: "start" });
          return;
        case "teleport":
          setBusy(true);
          startTeleport(action, () => {
            setBusy(false);
            append([{ kind: "success", text: `✓ Landed on ${action.label}` }]);
          });
          return;
        case "download": {
          const link = document.createElement("a");
          link.href = action.href;
          link.download = action.fileName;
          link.click();
          return;
        }
      }
    },
    [append, clearTimers, startTeleport]
  );

  const execute = useCallback(
    (raw: string) => {
      const command = raw.trim();
      if (!command || busy) return;

      history.current = [...history.current.filter((h) => h !== command), command].slice(-20);
      historyIndex.current = -1;
      setInput("");

      const result = runCommand(command);

      if (result.action?.type === "clear") {
        performAction(result.action);
        return;
      }

      append([{ kind: "command", text: command }, ...result.lines]);

      if (result.steps?.length) {
        setBusy(true);
        let elapsed = 0;
        result.steps.forEach((step, i) => {
          elapsed += step.delayMs;
          schedule(() => {
            append([step.line]);
            if (i === result.steps!.length - 1) setBusy(false);
          }, elapsed);
        });
      }

      if (result.action) {
        const action = result.action;
        if (action.type === "teleport") setBusy(true);
        schedule(() => performAction(action), action.type === "teleport" ? TELEPORT_DELAY_MS : ACTION_DELAY_MS);
      }
    },
    [append, busy, performAction, schedule]
  );

  const handleKeyDown = useCallback(
    (event: KeyboardEvent<HTMLInputElement>) => {
      switch (event.key) {
        case "Enter":
          event.preventDefault();
          execute(input);
          return;

        case "Tab": {
          if (!input.trim()) return;
          event.preventDefault();
          const completed = completeInput(input);
          if (completed) setInput(completed);
          return;
        }

        case "ArrowUp": {
          const list = history.current;
          if (list.length === 0) return;
          event.preventDefault();
          const next = historyIndex.current === -1 ? list.length - 1 : Math.max(0, historyIndex.current - 1);
          historyIndex.current = next;
          setInput(list[next]);
          return;
        }

        case "ArrowDown": {
          if (historyIndex.current === -1) return;
          event.preventDefault();
          const next = historyIndex.current + 1;
          if (next >= history.current.length) {
            historyIndex.current = -1;
            setInput("");
          } else {
            historyIndex.current = next;
            setInput(history.current[next]);
          }
          return;
        }

        case "l":
          if (event.ctrlKey) {
            event.preventDefault();
            performAction({ type: "clear" });
          }
          return;
      }
    },
    [execute, input, performAction]
  );

  const greet = useCallback(() => {
    if (welcomed.current || entries.length > 0 || busy) return;
    welcomed.current = true;
    execute("./welcome --visitor");
  }, [busy, entries.length, execute]);

  return {
    entries,
    input,
    setInput,
    busy,
    teleport,
    isInteractive: entries.length > 0,
    execute,
    greet,
    handleKeyDown,
  };
}
