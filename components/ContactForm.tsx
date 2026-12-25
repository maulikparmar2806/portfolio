"use client";

import React from "react";
import { CONTACT } from "@/lib/portfolio";
import { formatEmailBody } from "@/lib/contact";
import { MESSAGE_MAX_LENGTH, useContactForm, type ComposerMode } from "@/hooks/useContactForm";

const fieldLabelClass =
  "block font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-text-secondary mb-2";

const fieldInputClass =
  "w-full rounded-xl border border-border bg-surface-hover/60 focus:bg-surface focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 outline-none px-4 py-3 text-sm font-medium text-white placeholder:font-normal placeholder:text-text-secondary/50 transition-all duration-200";

const MODES: { id: ComposerMode; label: string }[] = [
  { id: "write", label: "Write" },
  { id: "preview", label: "Preview" },
];

export default function ContactForm() {
  const { draft, mode, setMode, handleChange, handleSubmit } = useContactForm();

  return (
    <form onSubmit={handleSubmit} className="glass-card rounded-2xl overflow-hidden flex flex-col h-full">
      {/* Composer top bar */}
      <div className="flex items-center justify-between gap-3 border-b border-border bg-surface-hover/40 px-5 sm:px-7 py-3 font-mono text-[11px]">
        <div className="flex items-center gap-3 min-w-0">
          <span aria-hidden="true" className="flex gap-1.5 shrink-0">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          </span>
          <span className="truncate text-text-secondary">
            <span className="text-primary font-semibold">TO</span> {CONTACT.email}
          </span>
        </div>

        <div className="flex items-center gap-1 rounded-lg border border-border bg-surface p-0.5 shrink-0" role="tablist" aria-label="Composer mode">
          {MODES.map((tab) => {
            const active = mode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setMode(tab.id)}
                className={`cursor-pointer rounded-md px-2.5 py-1 text-[10px] uppercase tracking-[0.15em] transition-all ${
                  active
                    ? "bg-emerald-500/15 text-emerald-300 font-semibold"
                    : "text-text-secondary hover:text-white"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex-1 flex flex-col justify-between gap-6 p-6 sm:p-7">
        {mode === "write" ? (
          <div className="space-y-5">
            <div>
              <label htmlFor="name" className={fieldLabelClass}>
                <span className="text-primary">01</span> — Your Name
              </label>
              <input
                required
                type="text"
                id="name"
                name="name"
                autoComplete="name"
                maxLength={80}
                value={draft.name}
                onChange={handleChange}
                placeholder="e.g. Rahul Sharma"
                className={fieldInputClass}
              />
            </div>

            <div>
              <label htmlFor="subject" className={fieldLabelClass}>
                <span className="text-primary">02</span> — Subject
              </label>
              <input
                required
                type="text"
                id="subject"
                name="subject"
                maxLength={120}
                value={draft.subject}
                onChange={handleChange}
                placeholder="e.g. Backend API for my product"
                className={fieldInputClass}
              />
            </div>

            <div>
              <label htmlFor="message" className={fieldLabelClass}>
                <span className="text-primary">03</span> — Project Details
              </label>
              <div className="relative">
                <textarea
                  required
                  id="message"
                  name="message"
                  rows={4}
                  maxLength={MESSAGE_MAX_LENGTH}
                  value={draft.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project, timeline, and goals…"
                  className={`${fieldInputClass} resize-none pb-8`}
                />
                <span className="pointer-events-none absolute bottom-2.5 right-3.5 font-mono text-[10px] text-text-secondary/80 tabular-nums">
                  {draft.message.length}/{MESSAGE_MAX_LENGTH}
                </span>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex-1 rounded-xl border border-border bg-surface-hover/40 p-5 font-mono text-xs space-y-4">
            <div className="space-y-1.5 border-b border-border pb-3">
              <div className="flex gap-2">
                <span className="text-text-secondary w-16 shrink-0">To:</span>
                <span className="text-white truncate">{CONTACT.email}</span>
              </div>
              <div className="flex gap-2">
                <span className="text-text-secondary w-16 shrink-0">Subject:</span>
                <span className="text-white truncate">
                  {draft.subject.trim() || "(No subject yet)"}
                </span>
              </div>
            </div>
            <pre className="whitespace-pre-wrap font-sans text-sm text-text-secondary leading-relaxed">
              {formatEmailBody(draft)}
            </pre>
          </div>
        )}

        {/* Action buttons */}
        <div className="pt-1">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="submit"
              value="mail-app"
              className="group cursor-pointer px-6 py-3.5 bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 !text-white text-sm font-semibold rounded-xl transition-all duration-200 flex items-center justify-center gap-2.5 shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/35"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              Compose Email
              <svg className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </button>

            <button
              type="submit"
              value="gmail"
              className="group cursor-pointer px-6 py-3.5 rounded-xl border border-border bg-surface-hover/60 hover:border-emerald-500/50 hover:bg-emerald-500/10 text-white hover:text-primary text-sm font-semibold transition-all duration-200 flex items-center justify-center gap-2.5"
            >
              Open in Gmail
              <svg className="w-4 h-4 text-text-secondary group-hover:text-primary transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 17L17 7M17 7H7M17 7v10" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </form>
  );
}
