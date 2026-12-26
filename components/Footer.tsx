import Link from "next/link";
import { getCategoryCounts, categories } from "@/lib/posts";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Blog", href: "/blog" },
  { label: "Series", href: "/series" },
  { label: "Podcast", href: "/podcast" },
  { label: "Creator", href: "/creator" },
  { label: "Projects", href: "/projects" },
  { label: "Coaching", href: "/coaching" },
  { label: "Sponsored posts", href: "/sponsored-posts" },
  { label: "Gallery", href: "/gallery" },
  { label: "Playlist", href: "/playlist" },
  { label: "About", href: "/about" },
  { label: "Newsletter", href: "/newsletter" },
  { label: "Contact", href: "/contact" },
];

const legalLinks = [
  { label: "Privacy policy", href: "/privacy-policy" },
  { label: "Affiliate disclaimer", href: "/affiliate-disclaimer" },
  { label: "Terms", href: "/terms" },
  { label: "Coaching terms", href: "/coaching/terms" },
];

export default async function Footer() {
  const categoryCounts = await getCategoryCounts();

  return (
    <footer className="bg-bg">
      <div className="max-w-[720px] mx-auto px-6 pt-16 pb-10">
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-10 sm:gap-10 border-t border-hairline pt-10">
          {/* Navigate */}
          <div>
            <p className="font-mono text-[11px] tracking-wider text-ink/40 mb-4">
              NAVIGATE
            </p>
            <ul className="flex flex-col gap-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="block text-sm font-medium text-ink/70 hover:text-ink transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          {/* Categories */}
          <div>
            <p className="font-mono text-[11px] tracking-wider text-ink/40 mb-4">
              CATEGORIES
            </p>
            <ul className="flex flex-col gap-2.5">
              {categories.map((category) => (
                <li key={category.slug}>
                  <Link
                    href={category.href ?? `/${category.slug}`}
                    className="flex items-center justify-between text-sm font-medium text-ink/70 hover:text-ink transition-colors"
                  >
                    <span>{category.name}</span>
                    <span className="font-mono text-xs text-ink/30">
                      {categoryCounts[category.slug] ?? 0}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          {/* Legal */}
          <div className="col-span-2 sm:col-span-1">
            <p className="font-mono text-[11px] tracking-wider text-ink/40 mb-4">
              LEGAL
            </p>
            <ul className="flex flex-row flex-wrap gap-x-5 gap-y-2 sm:flex-col sm:gap-2.5">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="block text-sm font-medium text-ink/70 hover:text-ink transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-5 border-t border-hairline flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p className="font-mono text-xs text-ink/35">
            © {new Date().getFullYear()} Pieter Borremans
          </p>
          <p className="font-mono text-xs text-ink/35">🇧🇪 🇬🇧 🇹🇼 TAICHUNG · LONDON</p>
        </div>
      </div>
    </footer>
  );
}
