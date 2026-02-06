import Link from "next/link";

export const metadata = {
    title: "Coming Soon | Dev Ledger",
    description: "The Dev Ledger engineering hub is currently under development. Stay tuned for high-density engineering notes and experiments.",
};

export default function DevLedgerPage() {
    return (
        <main className="min-h-screen pt-32 pb-20 px-6 flex items-center justify-center relative overflow-hidden">
            {/* Subtle background glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] -z-10" />

            <div className="max-w-2xl w-full">
                <div className="glass p-12 rounded-[2.5rem] border border-white/5 text-center space-y-8 relative overflow-hidden">
                    {/* Top accent line */}
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

                    <div className="space-y-4">
                        <div className="inline-flex px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-[0.2em] border border-primary/20">
                            Engineering Hub
                        </div>
                        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-white italic">
                            Dev <span className="text-primary not-italic">Ledger</span>
                        </h1>
                    </div>

                    <div className="space-y-6 max-w-lg mx-auto">
                        <h2 className="text-2xl font-bold text-white/90">Coming Soon</h2>
                        <p className="text-text-secondary leading-relaxed">
                            I am currently distilling years of production-level engineering experience into structured, high-density entries.
                            Expect deep dives into backend architecture, devops automation, and R&D experiments.
                        </p>
                    </div>

                    <div className="pt-8 flex flex-col items-center gap-6">
                        <Link
                            href="/"
                            className="px-10 py-4 bg-white text-background font-bold rounded-full hover:bg-white/90 transition-all duration-300 flex items-center gap-2 group shadow-xl shadow-black/20"
                        >
                            <svg className="w-5 h-5 transition-transform group-hover:-translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                            </svg>
                            Return to Portfolio
                        </Link>

                        <div className="text-[10px] font-mono text-text-secondary uppercase tracking-[0.3em] opacity-50">
                            v0.1.0 • Development in Progress
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
