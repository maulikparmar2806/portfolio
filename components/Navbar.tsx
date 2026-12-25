"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import ThemeToggle from "./ThemeToggle";
import Logo from "./Logo";
import MeetIcon from "./MeetIcon";
import MobileMenu from "./MobileMenu";
import { useIsScrolled } from "@/hooks/useIsScrolled";
import { useActiveSection } from "@/hooks/useActiveSection";
import {
    getSectionFromPath,
    isPortfolioHomePath,
    NAV_LINKS,
    NAV_SECTION_IDS,
    scrollToSection,
    scrollToTop,
    stripUrlHash,
    type NavLinkItem,
} from "@/lib/navigation";

const MOBILE_MENU_ID = "mobile-menu";

export default function Navbar() {
    const pathname = usePathname();
    const isHome = isPortfolioHomePath(pathname);
    const isScrolled = useIsScrolled();
    const activeSection = useActiveSection(NAV_SECTION_IDS, isHome);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const closeMenu = useCallback(() => setIsMenuOpen(false), []);

    // Scroll to the matching section on direct visits (e.g. /about) and keep URLs hash-free.
    useEffect(() => {
        if (!isHome) return;
        const pathSection = getSectionFromPath(pathname);
        const hashId = window.location.hash.replace("#", "");
        stripUrlHash();
        const target = pathSection || hashId;

        // The home intro loader mounts page sections ~2s late, so retry briefly until the target exists.
        let interval: number | undefined;
        let timeout: number | undefined;
        if (target) {
            const tryScroll = () => {
                if (document.getElementById(target)) {
                    scrollToSection(target, 0, true);
                    window.clearInterval(interval);
                }
            };
            tryScroll();
            interval = window.setInterval(tryScroll, 100);
            timeout = window.setTimeout(() => window.clearInterval(interval), 3000);
        }
        const onHashChange = () => stripUrlHash();
        window.addEventListener("hashchange", onHashChange);
        return () => {
            window.removeEventListener("hashchange", onHashChange);
            window.clearInterval(interval);
            window.clearTimeout(timeout);
        };
    }, [isHome, pathname]);

    const isActive = (link: NavLinkItem) => activeSection === link.section;

    if (!isHome) return null;

    return (
        <>
            <header
                className={`fixed inset-x-0 px-4 transition-all duration-300 ${isScrolled ? "top-3" : "top-5"} ${isMenuOpen ? "z-[100]" : "z-50"}`}
            >
                <nav
                    data-scrolled={isScrolled ? "true" : "false"}
                    className={`max-w-5xl mx-auto rounded-xl border px-3 py-2 grid grid-cols-[auto_1fr_auto] items-center gap-4 transition-all duration-300 hover:border-emerald-500/45 ${isScrolled
                        ? "bg-zinc-900/75 border-white/15 backdrop-blur-xl shadow-2xl shadow-black/30"
                        : "bg-transparent border-white/10 backdrop-blur-md"
                        }`}
                >
                    <Link
                        href="/"
                        className="rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 hover:opacity-90 transition-opacity"
                        onClick={(e) => {
                            closeMenu();
                            if (!isHome) return;
                            e.preventDefault();
                            scrollToTop();
                        }}
                        aria-label="Maulik Parmar Home"
                    >
                        <Logo showWordmark={false} size={34} />
                    </Link>

                    {/* Desktop Links */}
                    <ul className="hidden md:flex items-center justify-center gap-1">
                        {NAV_LINKS.map((link) => {
                            const active = isActive(link);
                            return (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        onClick={(e) => {
                                            if (!isHome) return;
                                            e.preventDefault();
                                            scrollToSection(link.section);
                                        }}
                                        aria-current={active ? "page" : undefined}
                                        className={`relative inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border font-mono text-xs font-medium tracking-wider transition-all duration-200 ${active
                                            ? "text-white bg-emerald-500/10 border-emerald-500/35"
                                            : "text-zinc-400 border-transparent hover:text-white hover:border-emerald-500/40"
                                            }`}
                                    >
                                        <span
                                            aria-hidden="true"
                                            className={`transition-opacity duration-200 ${active ? "text-emerald-500 opacity-100" : "opacity-0"}`}
                                        >
                                            {">"}
                                        </span>
                                        {link.name}
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>

                    {/* Desktop Actions */}
                    <div className="hidden md:flex items-center gap-3.5 justify-self-end">
                        <ThemeToggle />
                        <Link
                            href="/contact"
                            onClick={(e) => {
                                if (!isHome) return;
                                e.preventDefault();
                                scrollToSection("contact");
                            }}
                            className="group inline-flex items-center gap-2 rounded-lg border border-emerald-500/40 bg-transparent px-4 py-1.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-emerald-500 hover:border-emerald-500 hover:text-white hover:shadow-lg hover:shadow-emerald-500/25"
                        >
                            <MeetIcon className="text-emerald-500 transition-all duration-300 group-hover:scale-110 group-hover:text-white" />
                            Let&apos;s Meet
                        </Link>
                    </div>

                    {/* Mobile Actions */}
                    <div className="md:hidden col-start-3 flex items-center gap-2">
                        <ThemeToggle />
                        <button
                            type="button"
                            className="group relative flex h-10 w-10 items-center justify-center rounded-lg text-primary transition-colors hover:text-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
                            onClick={() => setIsMenuOpen((open) => !open)}
                            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                            aria-expanded={isMenuOpen}
                            aria-controls={MOBILE_MENU_ID}
                        >
                            <span aria-hidden="true" className="relative block h-4 w-6">
                                <span
                                    className={`absolute right-0 h-[2.5px] w-6 rounded-full bg-current transition-all duration-300 motion-reduce:transition-none ${isMenuOpen ? "top-[7px] rotate-45" : "top-0"}`}
                                />
                                <span
                                    className={`absolute right-0 top-[7px] h-[2.5px] rounded-full bg-current transition-all duration-300 motion-reduce:transition-none ${isMenuOpen ? "w-0 opacity-0" : "w-4 group-hover:w-6"}`}
                                />
                                <span
                                    className={`absolute right-0 h-[2.5px] w-6 rounded-full bg-current transition-all duration-300 motion-reduce:transition-none ${isMenuOpen ? "top-[7px] -rotate-45" : "top-[14px]"}`}
                                />
                            </span>
                        </button>
                    </div>
                </nav>
            </header>

            <MobileMenu
                id={MOBILE_MENU_ID}
                links={NAV_LINKS}
                activeSection={activeSection}
                isHome={isHome}
                isOpen={isMenuOpen}
                onClose={closeMenu}
            />
        </>
    );
}
