import Section from "@/components/Section";
import { ABOUT_LINES, MINDSET_QUOTE, STATS, type AboutLine } from "@/lib/portfolio";

function EditorLine({ line }: { line: AboutLine }) {
  if (line.kind === "blank") return <span>&nbsp;</span>;
  if (line.kind === "heading") return <span className="text-emerald-400 font-semibold">{line.text}</span>;
  if (line.kind === "bullet")
    return (
      <span className="text-zinc-300">
        <span className="text-emerald-400">- </span>
        {line.text}
      </span>
    );
  return <span className="text-zinc-300">{line.text}</span>;
}

function CardTopLabel({ label, dotClassName }: { label: string; dotClassName: string }) {
  return (
    <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-400">
      <span>{label}</span>
      <span className={`h-1.5 w-1.5 rounded-full ${dotClassName}`} />
    </div>
  );
}

function QuoteCard() {
  return (
    <article className="glass-card flex flex-col justify-between gap-6 rounded-2xl p-5">
      <CardTopLabel label="mindset" dotClassName="bg-amber-400 shadow-[0_0_6px_rgba(251,191,36,0.8)]" />
      <blockquote className="text-lg font-semibold leading-snug text-white">
        <span aria-hidden="true" className="text-primary">
          “
        </span>
        {MINDSET_QUOTE}
        <span aria-hidden="true" className="text-primary">
          ”
        </span>
      </blockquote>
    </article>
  );
}

export default function AboutSection() {
  return (
    <Section
      id="about"
      index="01"
      eyebrow="About Me"
      title="About Me"
      subtitle="Software engineer focused on reliable backend systems, cloud infrastructure, and practical AI."
    >
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Editor window */}
        <div className="glass-card lg:col-span-3 rounded-2xl overflow-hidden">
          <div className="flex items-center gap-2 px-4 py-3 border-b border-border">
            <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
            <span className="ml-3 rounded-md bg-white/5 px-2.5 py-1 font-mono text-[11px] text-zinc-400">
              whoami.md
            </span>
          </div>
          <ol className="py-5 font-mono text-[13px] sm:text-sm leading-7">
            {ABOUT_LINES.map((line, i) => (
              <li key={i} className="grid grid-cols-[2.75rem_1fr] pr-5">
                <span className="select-none text-right pr-4 text-zinc-400/50">{i + 1}</span>
                <EditorLine line={line} />
              </li>
            ))}
            <li className="grid grid-cols-[2.75rem_1fr] pr-5">
              <span className="select-none text-right pr-4 text-zinc-400/50">{ABOUT_LINES.length + 1}</span>
              <span className="inline-block h-5 w-2 translate-y-1 bg-emerald-400 animate-pulse motion-reduce:animate-none" />
            </li>
          </ol>
        </div>

        {/* Stats */}
        <div className="lg:col-span-2 grid grid-cols-2 gap-4">
          {STATS.map((stat) => (
            <div key={stat.key} className="glass-card rounded-2xl p-5 flex flex-col justify-between gap-6">
              <CardTopLabel
                label={stat.key}
                dotClassName="bg-emerald-400 shadow-[0_0_6px_rgba(16,185,129,0.8)]"
              />
              <div>
                <div className="text-4xl font-extrabold tracking-tight text-white">{stat.value}</div>
                <div className="mt-1 text-sm text-zinc-400">{stat.label}</div>
              </div>
            </div>
          ))}
          <QuoteCard />
        </div>
      </div>
    </Section>
  );
}
