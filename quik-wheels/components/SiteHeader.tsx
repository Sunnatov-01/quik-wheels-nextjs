"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/operations", label: "Operations" },
  { href: "/safety", label: "Safety" },
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact" },
] as const;

export default function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const isApplication = pathname === "/application";

  return (
    <header className="sticky top-0 z-50 bg-light-surface border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-page-margin md:px-gutter-xl h-20 flex items-center justify-between gap-gutter-lg">
        <a
          href="/"
          className="flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm"
          aria-label="QUIK WHEELS Home"
        >
          <img src="/images/logo.png" alt="QUIK WHEELS logo" className="h-12 w-auto object-contain" />
        </a>

        <nav className="hidden lg:flex items-center gap-gutter-lg" aria-label="Primary navigation">
          {NAV_LINKS.map(({ href, label }) => {
            const isActive = pathname === href;
            return (
              <a
                key={href}
                href={href}
                aria-current={isActive ? "page" : undefined}
                className={
                  isActive
                    ? "font-label text-label-md text-accent-dark-text border-b-2 border-accent pb-1"
                    : "font-label text-label-md text-light-on-surface hover:text-accent-dark-text transition-colors duration-state-change ease-state-change"
                }
                data-design-text-token="label-md"
              >
                {label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-gutter-md">
          <a
            href="/application"
            aria-current={isApplication ? "page" : undefined}
            data-component-id="button-primary"
            data-component-type="button"
            data-component-variant="primary"
            className="hidden sm:inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-2.5 rounded-sm bg-accent text-on-accent font-label text-label-lg uppercase tracking-wider hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2 transition-colors duration-state-change ease-state-change"
          >
            <span data-design-text-token="label-lg">APPLY NOW</span>
          </a>

          <button
            id="mobile-menu-toggle"
            data-component-id="button-icon"
            data-component-type="button"
            data-component-variant="icon"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label="Open navigation menu"
            onClick={() => setMenuOpen((open) => !open)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-sm border border-outline-variant bg-light-surface text-light-on-surface hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change ease-state-change cursor-pointer"
          >
            <Menu className="w-5 h-5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        id="mobile-nav-drawer"
        hidden={!menuOpen}
        className="lg:hidden border-t border-outline-variant bg-light-surface px-page-margin py-gutter-lg"
      >
        <nav className="flex flex-col gap-gutter-md" aria-label="Mobile navigation">
          {NAV_LINKS.map(({ href, label }) => {
            const isActive = pathname === href;
            return (
              <a
                key={href}
                href={href}
                aria-current={isActive ? "page" : undefined}
                className={`font-label text-label-lg ${isActive ? "text-accent-dark-text" : "text-light-on-surface"} py-1`}
                data-design-text-token="label-lg"
              >
                {label}
              </a>
            );
          })}
          <a
            href="/application"
            aria-current={isApplication ? "page" : undefined}
            className="mt-gutter-sm inline-flex items-center justify-center px-gutter-lg py-3 rounded-sm bg-accent text-on-accent font-label text-label-lg uppercase tracking-wider"
            data-design-text-token="label-lg"
          >
            APPLY NOW
          </a>
        </nav>
      </div>
    </header>
  );
}
