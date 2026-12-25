export interface NavLinkItem {
  name: string;
  href: string;
  section: string;
  /** File-style label shown under the link in the mobile menu. */
  tag: string;
}

export const NAV_LINKS: NavLinkItem[] = [
  { name: "About", href: "/about", section: "about", tag: "about.md" },
  { name: "Services", href: "/services", section: "services", tag: "services/" },
  { name: "Stack", href: "/stack", section: "stack", tag: "stack.json" },
  { name: "Experience", href: "/experience", section: "experience", tag: "experience.log" },
  { name: "Projects", href: "/projects", section: "projects", tag: "projects/" },
];

export const NAV_SECTION_IDS = NAV_LINKS.map((link) => link.section);

/** All valid clean-URL section paths supported by the portfolio home page. */
export const SECTION_ROUTES = [
  "about",
  "services",
  "stack",
  "experience",
  "projects",
  "education",
  "contact",
] as const;

export function getSectionFromPath(pathname: string): string | null {
  const clean = pathname.replace(/^\/+|\/+$/g, "");
  return (SECTION_ROUTES as readonly string[]).includes(clean) ? clean : null;
}

export function isPortfolioHomePath(pathname: string): boolean {
  return pathname === "/" || getSectionFromPath(pathname) !== null;
}

/** Removes any `#section` fragment from the URL without scrolling or reloading. */
export function stripUrlHash() {
  if (window.location.hash) {
    window.history.replaceState(null, "", window.location.pathname);
  }
}

/** Smoothly scrolls to the top of the home page and resets the URL to `/`. */
export function scrollToTop() {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  window.history.pushState(null, "", "/");
}

/** Smoothly scrolls to an in-page section and updates the URL to `/<section>`. */
export function scrollToSection(sectionId: string, delayMs = 0, instant = false) {
  const run = () => {
    const el = document.getElementById(sectionId);
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: instant || reduced ? "auto" : "smooth", block: "start" });
    window.history.pushState(null, "", `/${sectionId}`);
  };

  if (delayMs > 0) {
    window.setTimeout(run, delayMs);
  } else {
    run();
  }
}
