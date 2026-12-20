"use client";

import Link from "next/link";
import { type ReactNode, useState } from "react";
import { NAV_LINKS } from "@/lib/navigation";
import { GlobalSearch } from "./GlobalSearch";
import { ThemeToggle } from "./ThemeToggle";

// Sticky navigation bar. Wide screens show every link; narrow screens open them from a menu button.
export function SiteHeader({ brand }: { brand: ReactNode }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-40 h-(--header-height) border-b border-line bg-paper/90 backdrop-blur print:hidden">
      <div className="mx-auto flex h-full max-w-(--container-page) items-center justify-between gap-4 px-4 sm:px-6">
        <Link
          href="/"
          onClick={close}
          className="flex items-center gap-2.5 font-serif text-lg font-semibold"
        >
          {brand}
        </Link>

        <nav aria-label="Main" className="flex items-center gap-1">
          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="rounded-full px-3 py-1.5 text-sm font-medium text-ink-muted transition-colors hover:bg-surface hover:text-ink"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <GlobalSearch />
          <ThemeToggle />
          <button
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(!open)}
            className="grid size-10 place-items-center rounded-full border border-line transition-colors hover:border-ink lg:hidden"
          >
            <span className="sr-only">Menu</span>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="size-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              {open ? (
                <path d="M6 6l12 12M18 6 6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
          <ul
            id="mobile-menu"
            hidden={!open}
            className="absolute inset-x-0 top-full border-b border-line bg-paper px-4 py-3 shadow-sm sm:px-6 lg:hidden"
          >
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={close}
                  className="block rounded-lg px-3 py-2.5 font-medium transition-colors hover:bg-surface"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
