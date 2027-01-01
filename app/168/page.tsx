import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import { getPosts } from "@/lib/posts";

// The $168M challenge tracker. "168" is also a category slug, so
// app/[slug]/page.tsx excludes it from generateStaticParams() and 404s it
// (OWN_ROUTE_SLUGS). Folder precedence alone isn't enough once both routes
// are ISR: a prerendered /[slug] page for "168" would replace this page in
// the /168 cache entry. Same applies to app/updates/page.tsx.
// At most hourly so the "Day N of the challenge" counter stays current. The
// lowest revalidate across page + layouts wins, so this 3600 applies over the
// root layout's 86400.
export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "The $168 million challenge | Pieter Borremans",
    description:
      "I'm publicly tracking my long shot goal of $168 million in lifetime gross earnings, dollar by dollar, starting from zero.",
  };
}

// References the sitewide Person entity defined in app/layout.tsx by @id
// rather than declaring a new one — that root-layout schema already covers
// every page, this one included.
const webPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://pieterborremans.com/168#webpage",
  "url": "https://pieterborremans.com/168",
  "name": "The $168 million challenge | Pieter Borremans",
  "author": { "@id": "https://ryokagroup.com/founder#pieter" },
  "description":
    "A public, live-tracked challenge to reach $168 million in lifetime gross earnings, covering Ryoka Group's SaaS products, trading, and acquisitions.",
};

// --- Static config — update these by hand as the numbers move. Not wired
// to Supabase yet; that's a separate future task. ---

const LIFETIME_TARGET = 168_000_000;
const RUNWAY_TARGET = 5000;
const LAST_UPDATED = "Jan 2, 2027";
const CHALLENGE_START = new Date(2026, 7, 10); // Aug 10, 2026

interface Milestone {
  value: number;
  label: string;
  sublabel?: string;
  legendary?: boolean;
}

const MILESTONES: Milestone[] = [
  { value: 0, label: "$0" },
  { value: 5_000, label: "$5K" },
  { value: 10_000, label: "$10K" },
  { value: 50_000, label: "$50K" },
  { value: 100_000, label: "$100K", sublabel: "real money" },
  { value: 500_000, label: "$500K" },
  { value: 1_000_000, label: "$1M", sublabel: "hardest part's over" },
  { value: 10_000_000, label: "$10M" },
  { value: 50_000_000, label: "$50M", sublabel: "unicorn territory" },
  { value: 168_000_000, label: "$168M", sublabel: "legendary", legendary: true },
];

interface LineItem {
  label: string;
  amount: number;
}

const income: LineItem[] = [
  { label: "TWO Docs", amount: 49.5 },
  { label: "Other apps & SaaS", amount: 0 },
  { label: "Futures trading", amount: 0 },
  { label: "Poker", amount: 0 },
  { label: "Affiliate", amount: 0 },
  { label: "YouTube", amount: 0 },
  { label: "Services", amount: 0 },
  { label: "Ko-fi / BMC", amount: 0 },
];

const expenses: LineItem[] = [
  { label: "Claude Pro", amount: 160 },
  { label: "Vercel Pro", amount: 40 },
  { label: "Supabase Pro", amount: 25 },
  { label: "Domain names", amount: 188.21 },
  { label: "Spacemail", amount: 47.04 },
  { label: "Acquisitions", amount: 0 },
];

// Headline figure: net of the lines above (income minus expenses), so it
// can't drift from them. The homepage $168M card (app/page.tsx) shows this
// same number; update it there too when the lines change.
const CURRENT_TOTAL =
  income.reduce((sum, item) => sum + item.amount, 0) -
  expenses.reduce((sum, item) => sum + item.amount, 0);

// --- Helpers ---

function formatUSD(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

// Ticks are spaced evenly by index (not by dollar value, which would crush
// everything below $1M into the first few pixels). The dot's position is
// interpolated between the two bracketing milestones' index positions.
function positionForAmount(amount: number, milestones: Milestone[]): number {
  const last = milestones.length - 1;
  if (amount <= milestones[0].value) return 0;
  if (amount >= milestones[last].value) return 100;

  const i = milestones.findIndex((m, idx) => idx < last && amount < milestones[idx + 1].value);
  const lo = milestones[i];
  const hi = milestones[i + 1];
  const frac = (amount - lo.value) / (hi.value - lo.value);
  return ((i + frac) / last) * 100;
}

function getDayNumber(start: Date): number {
  const startLocal = new Date(start.getFullYear(), start.getMonth(), start.getDate());
  const now = new Date();
  const nowLocal = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const diffDays = Math.round((nowLocal.getTime() - startLocal.getTime()) / 86_400_000);
  return diffDays + 1;
}

export default async function ChallengePage() {
  const posts = await getPosts();
  const relatedPosts = posts.filter((post) => post.category === "168");

  const incomeTotal = income.reduce((sum, item) => sum + item.amount, 0);
  const expensesTotal = expenses.reduce((sum, item) => sum + item.amount, 0);
  const net = incomeTotal - expensesTotal;
  const runwayRemaining = RUNWAY_TARGET - expensesTotal;
  const runwayUsedPct = (expensesTotal / RUNWAY_TARGET) * 100;

  const dotPosition = positionForAmount(CURRENT_TOTAL, MILESTONES);
  const dayNumber = getDayNumber(CHALLENGE_START);

  return (
    <main className="min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />
      <div className="max-w-[750px] mx-auto px-7 pt-9 pb-16">
        {/* Nav */}
        <Header active="Blog" />

        <Link
          href="/blog"
          className="font-mono text-[11px] tracking-[0.06em] text-ink/40 hover:text-ink/70 transition-colors inline-flex items-center gap-1.5 mb-6"
        >
          &larr; Back to blog
        </Link>

        {/* Eyebrow */}
        <div className="font-mono text-[11px] tracking-[0.18em] uppercase text-ink/35 mb-2">
          The $168 million challenge
        </div>

        {/* Big total */}
        <h1 className="font-mono text-[48px] sm:text-[64px] font-bold leading-none tracking-[-0.01em] mb-2">
          {formatUSD(CURRENT_TOTAL)}
        </h1>
        <div className="font-mono text-[13px] text-muted mb-12">
          of {formatUSD(LIFETIME_TARGET)} lifetime gross target &middot; updated {LAST_UPDATED}
        </div>

        {/* Milestone ruler */}
        <div className="relative h-24 mb-14">
          <div className="absolute top-0 left-0 right-0 h-px bg-hairline" />

          <div
            className="absolute top-0 -translate-x-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-gold shadow-[0_0_8px_rgba(232,185,35,0.55)]"
            style={{ left: `${dotPosition}%` }}
          />

          {MILESTONES.map((m) => (
            <div
              key={m.value}
              className="absolute top-0 -translate-x-1/2 flex flex-col items-center"
              style={{ left: `${positionForAmount(m.value, MILESTONES)}%` }}
            >
              <div className="w-px h-2 bg-ink/20" />
              <div className="font-mono text-[10px] text-muted mt-2 whitespace-nowrap">{m.label}</div>
              {m.sublabel && (
                <div
                  className={
                    m.legendary
                      ? "font-mono text-[11px] font-bold text-red mt-1 whitespace-nowrap"
                      : "font-mono text-[9px] text-muted mt-1 whitespace-nowrap"
                  }
                >
                  {m.sublabel}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Breakdown */}
        <div className="font-mono text-[11px] tracking-[0.18em] uppercase text-ink/35 mb-4">
          Breakdown
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-8 mb-12">
          <div>
            <div className="flex items-baseline justify-between mb-3 pb-2 border-b border-hairline">
              <span className="text-[15px] font-semibold">Income</span>
              <span className="font-mono text-[13px] text-gold">{formatUSD(incomeTotal)}</span>
            </div>
            <ul>
              {income.map((item) => (
                <li key={item.label} className="flex items-baseline gap-2 py-1.5">
                  <span className="text-[13px] text-ink/70 whitespace-nowrap">{item.label}</span>
                  <span className="flex-1 border-b border-dotted border-ink/20 translate-y-[-3px]" />
                  <span className="font-mono text-[13px] text-ink/70 whitespace-nowrap">
                    {formatUSD(item.amount)}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <div className="flex items-baseline justify-between mb-3 pb-2 border-b border-hairline">
              <span className="text-[15px] font-semibold">Expenses</span>
              <span className="font-mono text-[13px] text-red">{formatUSD(expensesTotal)}</span>
            </div>
            <ul>
              {expenses.map((item) => (
                <li key={item.label} className="flex items-baseline gap-2 py-1.5">
                  <span className="text-[13px] text-ink/70 whitespace-nowrap">{item.label}</span>
                  <span className="flex-1 border-b border-dotted border-ink/20 translate-y-[-3px]" />
                  <span className="font-mono text-[13px] text-ink/70 whitespace-nowrap">
                    {formatUSD(item.amount)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Runway */}
        <div className="font-mono text-[11px] tracking-[0.18em] uppercase text-ink/35 mb-4">
          Runway
        </div>
        <div className="bg-[#1B1C22] border border-hairline rounded-xl p-7 mb-12">
          <div className="flex items-baseline justify-between flex-wrap gap-2 mb-1.5">
            <div className="font-mono font-bold text-[26px] text-ink">
              {formatUSD(runwayRemaining)}
              <span className="font-sans font-normal text-[13px] text-muted ml-2">remaining</span>
            </div>
            <div className="font-mono text-[12px] text-red">{runwayUsedPct.toFixed(1)}% used</div>
          </div>
          <div className="font-mono text-[12px] text-muted mb-4">
            of {formatUSD(RUNWAY_TARGET)} runway &middot; {formatUSD(expensesTotal)} spent
          </div>
          <div className="w-full h-1.5 rounded-full bg-white/[0.06] border border-hairline overflow-hidden mb-4">
            <div
              className="h-full bg-red rounded-full"
              style={{ width: `${Math.min(runwayUsedPct, 100)}%` }}
            />
          </div>
          <p className="text-[13px] text-muted leading-relaxed border-t border-hairline pt-4 m-0">
            Self-funded like a pre-seed round. This money can't go toward day trading, poker, or anything else high-risk. It only exists to keep the $168M challenge alive.
          </p>
        </div>

        {/* Footer strip */}
        <div className="flex items-center justify-between border-t border-hairline pt-5 mb-14 font-mono text-[12px] text-ink/45">
          <span>Day {dayNumber} of the challenge</span>
          <span>Net {formatUSD(net)}</span>
        </div>

        {/* Related posts */}
        <div className="font-mono text-[11px] tracking-[0.18em] uppercase text-ink/35 mb-4">
          Related posts
        </div>
        <ul className="border-t border-hairline">
          {relatedPosts.length === 0 && (
            <li className="py-6 text-[13px] text-ink/40">No posts yet, check back soon.</li>
          )}
          {relatedPosts.map((post, i) => (
            <li
              key={post.slug}
              className={`py-[18px] ${i !== relatedPosts.length - 1 ? "border-b border-hairline" : ""}`}
            >
              <Link href={`/blog/${post.slug}`} className="flex justify-between items-start gap-6 group">
                <div className="max-w-[520px]">
                  <div className="font-mono text-[11px] text-ink/40 mb-1.5">{post.date}</div>
                  <div className="text-lg font-semibold mb-1.5 group-hover:text-ink/80 transition-colors">
                    {post.title}
                  </div>
                  <p className="text-[13px] text-ink/55 leading-relaxed">{post.excerpt}</p>
                </div>
                <span className="font-mono text-[11px] text-ink/40 whitespace-nowrap mt-0.5">
                  {post.readTime}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
