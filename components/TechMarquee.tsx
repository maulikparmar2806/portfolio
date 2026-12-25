import { GENERAL_TAGS, type TagIconName } from "@/lib/portfolio";

const ICON_PATHS: Record<TagIconName, React.ReactNode> = {
  server: (
    <>
      <rect x="3" y="4" width="18" height="6" rx="1.5" />
      <rect x="3" y="14" width="18" height="6" rx="1.5" />
      <path d="M7 7h.01M7 17h.01" />
    </>
  ),
  cloud: <path d="M6.5 19h11a4 4 0 0 0 .8-7.92A5.5 5.5 0 0 0 7.6 9.5 3.5 3.5 0 0 0 6.5 19Z" />,
  api: <path d="m8 6-6 6 6 6M16 6l6 6-6 6M14 4l-4 16" />,
  pipeline: (
    <>
      <circle cx="6" cy="6" r="2.5" />
      <circle cx="18" cy="18" r="2.5" />
      <path d="M8.5 6H14a4 4 0 0 1 4 4v5.5M6 8.5V19" />
    </>
  ),
  database: (
    <>
      <ellipse cx="12" cy="5" rx="8" ry="3" />
      <path d="M4 5v14c0 1.66 3.58 3 8 3s8-1.34 8-3V5" />
      <path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3" />
    </>
  ),
  container: (
    <>
      <path d="M12 3 3.5 7.5v9L12 21l8.5-4.5v-9L12 3Z" />
      <path d="M12 12 3.5 7.5M12 12l8.5-4.5M12 12v9" />
    </>
  ),
  microservices: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
    </>
  ),
  ai: (
    <>
      <path d="M12 3v3M12 18v3M3 12h3M18 12h3" />
      <path d="m12 7 1.4 3.6L17 12l-3.6 1.4L12 17l-1.4-3.6L7 12l3.6-1.4L12 7Z" />
    </>
  ),
  security: (
    <>
      <path d="M12 3 4.5 6.5v5.5c0 4.5 3.2 7.8 7.5 9 4.3-1.2 7.5-4.5 7.5-9V6.5L12 3Z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  scale: <path d="M3 17 9 11l4 4 8-8M16 7h5v5" />,
};

function TagIcon({ name }: { name: TagIconName }) {
  return (
    <svg
      className="h-3.5 w-3.5 shrink-0 text-emerald-400"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {ICON_PATHS[name]}
    </svg>
  );
}

export default function TechMarquee() {
  const loop = [...GENERAL_TAGS, ...GENERAL_TAGS];

  return (
    <div className="group w-full border-y border-border py-6" aria-label="Core engineering focus">
      <div className="flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="flex shrink-0 gap-3 pr-3 animate-marquee group-hover:[animation-play-state:paused] motion-reduce:animate-none">
          {loop.map((tag, i) => (
            <span
              key={`${tag.label}-${i}`}
              className="glass-card inline-flex items-center gap-2.5 whitespace-nowrap rounded-full px-4 py-2 font-mono text-xs text-zinc-300"
            >
              <TagIcon name={tag.icon} />
              {tag.label}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
