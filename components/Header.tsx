"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { openSearch } from "@/components/SearchModal";

const navLinks = [
  { label: "Blog", href: "/blog" },
  { label: "Series", href: "/series" },
  { label: "Podcast", href: "/podcast" },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

// "onColor" is for pages with their own background colour (/playlist): all
// white, no divider, and the page sets the spacing below.
export default function Header({
  active,
  variant = "default",
}: {
  active?: string;
  variant?: "default" | "onColor";
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const onColor = variant === "onColor";
  const navColor = onColor ? "text-white" : "text-ink/45";
  const activeColor = onColor ? "text-white" : "text-ink";
  const linkHover = onColor ? "hover:opacity-75 transition-opacity" : "hover:text-ink/80 transition-colors";
  const iconColor = onColor
    ? "text-white hover:opacity-75 transition-opacity"
    : "text-ink/70 hover:text-ink transition-colors";

  return (
    <header className={onColor ? "font-sans text-white" : "mb-14"}>
      <div className="flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="h-[42px] w-[42px] rounded-full overflow-hidden shrink-0 bg-white/10">
            <Image
              src="/images/pieter-borremans-writer.png"
              alt="Pieter Borremans"
              width={84}
              height={84}
              className="h-full w-full object-cover"
            />
          </div>
          <span className="text-[13px] font-semibold tracking-[0.16em] uppercase">
            Pieter Borremans
          </span>
        </Link>

        <nav className={`hidden md:flex items-center gap-5 text-xs font-medium tracking-[0.08em] uppercase ${navColor}`}>
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={link.label === active ? activeColor : linkHover}
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={openSearch}
            aria-label="Search posts"
            aria-keyshortcuts="Meta+K Control+K /"
            title="Search (⌘K)"
            className={`flex items-center ${linkHover}`}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </button>
        </nav>

        <div className="md:hidden flex items-center gap-1">
          <button
            type="button"
            onClick={openSearch}
            aria-label="Search posts"
            className={`flex items-center justify-center h-9 w-9 ${iconColor}`}
          >
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className={`flex items-center justify-center h-9 w-9 -mr-1.5 ${iconColor}`}
          >
            {menuOpen ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className={`md:hidden flex flex-col mt-6 ${onColor ? "" : "pt-6 border-t border-white/10"} text-sm font-medium tracking-[0.04em] uppercase ${navColor}`}>
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className={`py-3 ${link.label === active ? activeColor : linkHover}`}
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
