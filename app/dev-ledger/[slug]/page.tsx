import { ledgerEntries } from "@/lib/ledger";
import { notFound } from "next/navigation";
import Link from "next/link";

export async function generateStaticParams() {
    return ledgerEntries.map((entry) => ({
        slug: entry.slug,
    }));
}

export default async function LedgerEntryPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const entry = ledgerEntries.find((e) => e.slug === slug);

    if (!entry) {
        notFound();
    }

    return (
        <main className="min-h-screen pt-32 pb-20 px-6">
            <div className="max-w-3xl mx-auto">
                {/* Navigation Back */}
                <Link
                    href="/dev-ledger"
                    className="inline-flex items-center gap-2 text-sm font-bold text-text-secondary hover:text-white transition-colors mb-12 uppercase tracking-widest"
                >
                    <svg className="w-4 h-4 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 7l5 5-5 5M6 7l5 5-5 5" />
                    </svg>
                    Back to Ledger
                </Link>

                {/* Entry Header */}
                <header className="mb-16">
                    <div className="flex items-center gap-4 mb-6">
                        <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest border border-primary/20">
                            {entry.category}
                        </span>
                        <time className="text-sm font-mono text-text-secondary">
                            {new Date(entry.date).toLocaleDateString('en-US', {
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric'
                            })}
                        </time>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-6 leading-tight">
                        {entry.title}
                    </h1>
                    <p className="text-xl text-text-secondary leading-relaxed font-medium">
                        {entry.summary}
                    </p>
                </header>

                {/* Content Sections */}
                <div className="space-y-16">
                    <Section title="Problem / Question" content={entry.problem} />
                    <Section title="Context" content={entry.context} />
                    <Section title="Technical Approach" content={entry.approach} />

                    <ListSection title="Key Learnings" items={entry.learnings} />
                    <ListSection title="Trade-offs" items={entry.tradeoffs} />

                    <Section title="Conclusion" content={entry.conclusion} />
                </div>

                {/* Footer nav */}
                <div className="mt-20 pt-12 border-t border-border/50">
                    <div className="p-8 rounded-2xl bg-surface border border-border text-center">
                        <h3 className="text-lg font-bold text-white mb-2">Have questions about this approach?</h3>
                        <p className="text-text-secondary mb-6 italic text-sm">Let's discuss technical trade-offs or implementation details.</p>
                        <Link
                            href="/#contact"
                            className="inline-block px-8 py-3 bg-primary text-white font-bold rounded-xl hover:bg-primary/90 transition-all uppercase tracking-widest text-xs"
                        >
                            Get in Touch
                        </Link>
                    </div>
                </div>
            </div>
        </main>
    );
}

function Section({ title, content }: { title: string; content: string }) {
    return (
        <section className="space-y-4">
            <h2 className="text-sm font-black uppercase tracking-[0.3em] text-primary italic">
                // {title}
            </h2>
            <div className="text-lg text-text-secondary leading-relaxed border-l-2 border-border pl-6">
                {content}
            </div>
        </section>
    );
}

function ListSection({ title, items }: { title: string; items: string[] }) {
    return (
        <section className="space-y-4">
            <h2 className="text-sm font-black uppercase tracking-[0.3em] text-primary italic">
                // {title}
            </h2>
            <ul className="space-y-4 border-l-2 border-border pl-6">
                {items.map((item, i) => (
                    <li key={i} className="text-lg text-text-secondary leading-relaxed flex gap-4">
                        <span className="text-primary font-bold">0{i + 1}.</span>
                        <span>{item}</span>
                    </li>
                ))}
            </ul>
        </section>
    );
}
