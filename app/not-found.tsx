import Link from "next/link";
import ClientLoaderWrapper from "@/components/ClientLoaderWrapper";
import NotFoundBot from "@/components/NotFoundBot";
import RequestedPath from "@/components/RequestedPath";
import { LOADER_DURATIONS } from "@/lib/loader";

export default function NotFound() {
  return (
    <ClientLoaderWrapper durationMs={LOADER_DURATIONS.notFound}>
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-5 py-12">
      {/* Subtle ambient glow */}
      <div aria-hidden className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="h-[14rem] w-[14rem] rounded-full bg-emerald-500/10 blur-3xl sm:h-[18rem] sm:w-[18rem]" />
      </div>

      <div className="relative w-full max-w-[300px] sm:max-w-[350px]">
        <p
          aria-hidden
          className="-mb-5 select-none bg-gradient-to-b from-emerald-400/60 via-emerald-500/20 to-transparent bg-clip-text text-center font-mono text-[4rem] leading-none font-black tracking-tighter text-transparent sm:-mb-6 sm:text-[5.5rem]"
        >
          404
        </p>

        <div className="glass-card relative overflow-hidden rounded-2xl border-emerald-500/20 shadow-2xl shadow-emerald-500/10">
          {/* Title bar */}
          <div className="flex items-center gap-1.5 border-b border-border px-3 py-2 font-mono text-[10px] text-text-secondary">
            <span className="h-2 w-2 shrink-0 rounded-full bg-red-400/80" />
            <span className="h-2 w-2 shrink-0 rounded-full bg-amber-400/80" />
            <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-400/80" />
            <span className="ml-1.5 truncate">bash — ~/maulik/portfolio</span>
          </div>

          <div className="p-3.5 sm:p-5">
            {/* Terminal snippet */}
            <div className="space-y-1 rounded-xl border border-border bg-surface-hover/50 p-2.5 font-mono text-[10.5px] leading-relaxed sm:p-3 sm:text-[11px]">
              <p className="text-text-secondary">
                <span className="text-primary">$</span> cd <RequestedPath className="text-white" />
              </p>
              <p className="text-red-400">
                bash: cd <RequestedPath /> <span className="font-semibold">error 404 · route not found</span>
              </p>
              <p className="text-text-secondary">
                <span className="text-primary">$</span>{" "}
                <span className="inline-block h-3 w-1.5 translate-y-0.5 animate-pulse bg-primary motion-reduce:animate-none" />
              </p>
            </div>

          {/* Animated bot + message */}
          <div className="mt-4 text-center sm:mt-5">
            <NotFoundBot />

            <h1 className="sr-only">Page not found</h1>
            <div className="mx-auto mt-3 max-w-[260px] font-mono text-[11px] leading-relaxed font-normal text-text-secondary sm:text-xs">
              This route doesn&apos;t exist — let&apos;s get you back on track.
            </div>

            {/* Action */}
            <div className="mt-4 flex justify-center">
              <Link
                href="/"
                aria-label="Return Home"
                title="Return Home"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-r from-emerald-600 to-emerald-500 !text-white shadow-lg shadow-emerald-500/25 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-emerald-500/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 motion-reduce:transition-none sm:h-9 sm:w-9"
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.9} aria-hidden>
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M2.25 12l8.954-8.955a1.126 1.126 0 011.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75"
                  />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>
      </div>
    </main>
    </ClientLoaderWrapper>
  );
}
