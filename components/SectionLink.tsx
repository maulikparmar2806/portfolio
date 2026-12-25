"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { AnchorHTMLAttributes, MouseEvent } from "react";
import { isPortfolioHomePath, scrollToSection, scrollToTop } from "@/lib/navigation";

interface SectionLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> {
  /** Section id to scroll to; omit to go to the top of the home page. */
  section?: string;
}

/** Clean-URL link (`/projects`) that smooth-scrolls in place when already on the home page. */
export default function SectionLink({ section, onClick, children, ...rest }: SectionLinkProps) {
  const pathname = usePathname();

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || !isPortfolioHomePath(pathname)) return;
    e.preventDefault();
    if (section) scrollToSection(section);
    else scrollToTop();
  };

  return (
    <Link {...rest} href={section ? `/${section}` : "/"} onClick={handleClick}>
      {children}
    </Link>
  );
}
