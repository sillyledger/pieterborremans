// Hand-curated multi-part series shown on /series. Post order is the reading
// order (oldest first). $168M and Idea Bench content live on their own pages
// and are intentionally not listed here.

export type Series = {
  slug: string;
  title: string;
  shortName: string; // last breadcrumb on /series/[slug]
  description: string;
  intro?: string; // longer lead paragraph on the detail page
  // Optional paragraph under the "start here" guide, with one inline link:
  // `about` must contain `aboutLink.text` exactly once.
  about?: string;
  aboutLink?: { text: string; href: string };
  // Optional overrides for the detail page <title> and meta description.
  seoTitle?: string;
  seoDescription?: string;
  status: "active" | "planned";
  statusNote?: string; // shown instead of the part count for planned series
  totalParts?: number; // planned length incl. unpublished parts; undefined = open-ended
  postSlugs: string[];
};

export const series: Series[] = [
  {
    slug: "vibe-coding-mac-app",
    title: "How do you vibe code a Mac app?",
    shortName: "Mac app",
    description:
      "Building a native Mac app for TWO with zero Swift experience, one Claude limit at a time.",
    intro:
      "I write in TWO every day, and I wanted it as a real native Mac app, not a website in a wrapper. Problem: I'd never written a line of Swift. This is the whole run, from opening Xcode for the first time to shipping it, mistakes and burned limits included.",
    status: "active",
    totalParts: 5,
    postSlugs: [
      "vibecoding-a-mac-app-in-xcode",
      "vibe-coding-mac-app-part-2-decluttering",
      "vibe-coding-mac-app-part-3-reset",
      "vibe-coding-mac-app-part-4-limits-90-confidence",
    ],
  },
  {
    slug: "vibe-coding-ipad-app",
    title: "Taking TWO to the iPad",
    shortName: "iPad app",
    description:
      "Taking TWO from Mac to iPad: touch, gestures and screen sizes I've never built for.",
    intro:
      "iPad users were always who I had in mind for TWO. The Mac app was the training ground, and this is the end boss: touch, gestures, Split View and screen sizes I've never built for. Documented from the first confused audit onward.",
    status: "active",
    // No totalParts: open-ended, always shows one "next part" slot.
    postSlugs: ["building-ipad-app-confusing"],
  },
  {
    slug: "building-study-brew",
    title: "Building Study Brew",
    shortName: "Study Brew",
    description:
      "A note-taking app for language learners, built in public after one failed attempt.",
    intro:
      "Last year I tried to build a note-taking app for language learners and had no idea what I was doing. This time there's a plan: notebooks, flashcards and a dictionary that grows with its users, built in public from the first overhaul onward.",
    status: "active",
    // No totalParts: open-ended, always shows one "next part" slot.
    postSlugs: [
      "building-study-brew-app-1-going-real",
      "building-study-brew-app-2-chinese-market",
      "building-study-brew-3-beta-quietly-live",
      "tencent-cloud-cos-wechat-pay-alipay-hurdles",
      "building-study-brew-4-mvp-polished-alipay-works-website",
      "building-study-brew-5-dictionary-challenge-tencent-cloud-failing-claude",
    ],
  },
  {
    slug: "small-bets-portfolio",
    title: "Building a small bets portfolio",
    shortName: "Small bets portfolio",
    description:
      "Small builds that bring in revenue dollar by dollar, starting with a directory I almost buried. The graveyard stays open.",
    intro:
      "In 2027 I want a small bets portfolio that brings in revenue dollar by dollar. First goal: cover my monthly costs. This series follows every bet as it happens, including the ones that end up back in the graveyard.",
    about:
      "The idea is simple. Instead of one big swing, I build 10 to 30 small things that each need a reason to exist and a way to make a few dollars. Some will work. Some will end up in SourToast, my personal graveyard. Every bet counts toward the $168M challenge, even the tiny ones.",
    aboutLink: { text: "$168M challenge", href: "/168" },
    seoTitle: "Building a small bets portfolio | Pieter Borremans",
    seoDescription:
      "My 2027 attempt at a small bets portfolio, one tiny build at a time, starting with a directory I almost buried.",
    status: "active",
    // No totalParts: open-ended, always shows one "next part" slot.
    postSlugs: [
      "small-bets-portfolio-2027-168m-challenge",
      "small-bet-1-rebranding-directory-stackdesk",
    ],
  },
];

export const activeSeries = series.filter((s) => s.status === "active");

export function getSeries(slug: string): Series | undefined {
  return series.find((s) => s.slug === slug);
}

// Open-ended series have no planned length; there's always a "next part".
export function isOpenEnded(s: Series): boolean {
  return s.totalParts === undefined;
}

// Number of slots to draw for a series given how many parts are published:
// the planned length (never less than published), or published + 1 for an
// open-ended series.
export function slotCount(s: Series, published: number): number {
  return isOpenEnded(s) ? published + 1 : Math.max(s.totalParts!, published);
}

// Finds the active series a post belongs to, with its 1-based part number.
// `total` is undefined for open-ended series.
export function findSeriesForPost(
  postSlug: string,
): { series: Series; part: number; total?: number } | null {
  for (const s of activeSeries) {
    const index = s.postSlugs.indexOf(postSlug);
    if (index !== -1) {
      const total = isOpenEnded(s) ? undefined : slotCount(s, s.postSlugs.length);
      return { series: s, part: index + 1, total };
    }
  }
  return null;
}

// e.g. "4 parts, closing chapter coming" or "1 part so far, more coming".
// Planned series use their statusNote.
export function statusLine(s: Series): string {
  if (s.status === "planned") return s.statusNote ?? "Coming later";
  const published = s.postSlugs.length;
  const parts = `${published} ${published === 1 ? "part" : "parts"}`;
  if (isOpenEnded(s)) return `${parts} so far, more coming`;
  const remaining = slotCount(s, published) - published;
  if (remaining <= 0) return parts;
  if (remaining === 1) return `${parts}, closing chapter coming`;
  return `${parts}, ${remaining} more coming`;
}
