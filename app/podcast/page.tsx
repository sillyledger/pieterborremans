import type { Metadata } from "next";
import Header from "@/components/Header";

const DESCRIPTION =
  "Benchmark is Pieter Borremans' podcast: what he's building and what he's figuring out along the way.";

export const metadata: Metadata = {
  title: "Benchmark | Pieter Borremans' podcast",
  description: DESCRIPTION,
};

const PERSON_ID = "https://ryokagroup.com/founder#pieter";

const PLATFORMS = [
  { label: "Spotify", href: "https://open.spotify.com/show/765k4LuyZrS2sYEkXHOZ47" },
  { label: "Apple Podcasts", href: "https://podcasts.apple.com/tw/podcast/pieter-borremans/id1893263919?l=en-GB" },
  { label: "Castbox", href: "https://www.castbox.fm/channel/id7168541?country=us" },
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://pieterborremans.com/podcast#webpage",
      "url": "https://pieterborremans.com/podcast",
      "name": "Benchmark | Pieter Borremans' podcast",
      "description": DESCRIPTION,
      "about": { "@id": "https://pieterborremans.com/podcast#benchmark" },
      "author": { "@id": PERSON_ID },
    },
    {
      "@type": "PodcastSeries",
      "@id": "https://pieterborremans.com/podcast#benchmark",
      "name": "Benchmark",
      "description":
        "My podcast. I talk about what I'm building and what I'm figuring out along the way.",
      "url": "https://pieterborremans.com/podcast",
      "inLanguage": "en",
      "author": { "@id": PERSON_ID },
      "sameAs": PLATFORMS.map((p) => p.href),
    },
  ],
};

// Ruler under the title: small ticks every 15px, taller ticks every 75px,
// one gold marker at ~7%.
const RULER_TICKS = [
  "repeating-linear-gradient(to right, #6f6f75 0 1px, transparent 1px 75px)",
  "repeating-linear-gradient(to right, #2a2b32 0 1px, transparent 1px 15px)",
].join(", ");

export default function Podcast() {
  return (
    <main className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <div className="max-w-[750px] mx-auto px-7 pt-9 pb-16">
        {/* Nav */}
        <Header active="Podcast" />

        <h1 className="font-heading font-extrabold text-[64px] sm:text-[96px] leading-none tracking-[-0.035em] text-[#F5F3EE]">
          Benchmark
        </h1>

        <div
          aria-hidden="true"
          className="relative h-[30px] mt-5 border-b border-[#2a2b32]"
        >
          <div
            className="absolute inset-x-0 bottom-0 h-[12px] bg-no-repeat"
            style={{
              backgroundImage: RULER_TICKS,
              backgroundSize: "100% 12px, 100% 6px",
              backgroundPosition: "left bottom, left bottom",
            }}
          />
          <div className="absolute bottom-0 left-[7%] w-[2px] h-[30px] bg-gold" />
        </div>

        <p className="font-sans text-[20px] leading-relaxed text-ink/80 mt-8 mb-10 max-w-[600px]">
          My podcast. I talk about what I&apos;m building and what I&apos;m figuring out along the way.
        </p>

        <div className="flex flex-wrap items-center gap-2">
          {PLATFORMS.map((p) => (
            <a
              key={p.label}
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs uppercase tracking-[0.04em] border border-white/15 rounded-md px-3.5 py-2 text-ink/70 hover:text-ink hover:border-white/30 transition-colors"
            >
              {p.label}
            </a>
          ))}
        </div>
      </div>
    </main>
  );
}
