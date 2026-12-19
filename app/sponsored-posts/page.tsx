import type { Metadata } from "next";
import Header from "@/components/Header";
import SponsoredPostForm from "@/components/SponsoredPostForm";
import { SITE_URL } from "@/lib/site";

const TITLE = "Sponsored Tool Reviews for Solo Founders and Creators | Pieter Borremans";
const DESCRIPTION =
  "Paid tool reviews written from real use while building products. One post, honest take, permanent dofollow link. For tools that fit solo founders, indie hackers and creators.";
const URL = `${SITE_URL}/sponsored-posts`;
const OG_IMAGE = `${SITE_URL}/images/pieter-borremans-writer.png`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: URL,
    siteName: "Pieter Borremans",
    type: "website",
    images: [{ url: OG_IMAGE, alt: "Pieter Borremans" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE],
  },
};

// --- Data: edit content here, not in the JSX. ---

const PRICE = "$350";

const INCLUDED = [
  "One full blog post (800–1,200 words) built around how I use your tool while building my products",
  "Honest take: what works, what doesn't, and who it's for",
  "Your affiliate or tracking link placed in the post",
  "Screenshots from my own setup",
  "Post stays live permanently, with dofollow links",
];

const NEED = [
  "Access to the product for at least a week before I write",
  "A tool that fits solo founders, indie hackers and creators",
  "A link to place in the post",
];

const WONT = [
  "Write about a tool I haven't used",
  "Let you edit my opinion",
  "Publish a post without the sponsored label",
];

const STEPS = [
  { n: "01", title: "You send a request", text: "Tell me what the product does and who it's for." },
  {
    n: "02",
    title: "I decide",
    text: "I reply within a few days. If it doesn't fit, I'll say so.",
  },
  {
    n: "03",
    title: "I test it for a week",
    text: "I use it on a real project before writing anything.",
  },
  {
    n: "04",
    title: "The post goes live",
    text: "You get the link, and the post stays up.",
  },
];

const FAQ = [
  {
    q: "Is the review guaranteed to be positive?",
    a: "No. I write what I found, including what didn't work.",
  },
  {
    q: "Will the post be marked as sponsored?",
    a: "Yes, always, and sponsored links are tagged as such.",
  },
  {
    q: "Can I see the post before it goes live?",
    a: "I'll send it for a factual check, like pricing and feature names. The opinion stays mine.",
  },
  {
    q: "How long does the post stay up?",
    a: "Permanently, with a dofollow link.",
  },
  {
    q: "Do you also take affiliate-only deals?",
    a: "Yes, if the product fits. Those are separate from this paid post.",
  },
];

// --- Shared classes ---

const label = "font-mono text-[11px] font-medium tracking-[0.18em] uppercase";
const h2 = "font-heading font-semibold text-[24px] leading-[1.3] mb-6";
const card = "rounded-xl bg-[#1B1C22] border border-[#2a2b32]";
const btnGold =
  "inline-flex items-center justify-center rounded-full bg-gold text-[#161618] font-semibold text-[14px] px-6 py-3 hover:opacity-90 transition-opacity";

// --- Page ---

export default function SponsoredPosts() {
  return (
    <main className="min-h-screen">
      <div className="max-w-[750px] mx-auto px-7 pt-9 pb-16">
        <Header />

        {/* 1. Hero */}
        <section>
          <div className={`${label} text-gold`}>Sponsored posts</div>
          <h1 className="font-heading text-[30px] sm:text-[40px] font-semibold leading-[1.25] tracking-[-0.005em] mt-4">
            I review tools I use while building.
          </h1>
          <p className="text-[18px] leading-[1.75] text-ink/85 mt-6">
            If your product fits how solo founders, indie hackers and creators work, I&apos;ll use
            it for a week, then write an honest post about it. I turn down most requests.
          </p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3 mt-8">
            <a href="#request" className={btnGold}>
              Request a post
            </a>
            <span className="font-mono text-[12px] text-[#9a9a9f]">
              From {PRICE} · one post · stays live
            </span>
          </div>
        </section>

        {/* 2. The offer */}
        <section className="mt-[72px]">
          <h2 className={h2}>The offer</h2>
          <div className={`${card} p-6`}>
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <div className={`${label} text-gold mb-3`}>Blog post</div>
                <h3 className="font-heading font-semibold text-[20px] leading-[1.3]">
                  Sponsored Tool Review in a Build Log
                </h3>
              </div>
              <div className="font-heading font-semibold text-[32px] leading-none shrink-0">
                {PRICE}
              </div>
            </div>
            <p className="text-[15px] leading-[1.7] text-[#9a9a9f] mt-3 mb-5">
              A dedicated post about your product, written from real use in my own workflow.
            </p>
            <ul className="space-y-3">
              {INCLUDED.map((t) => (
                <li key={t} className="flex gap-3 text-[15px] leading-[1.6] text-ink/85">
                  <span aria-hidden="true" className="font-mono text-gold shrink-0">
                    +
                  </span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-hairline mt-6 pt-5">
              <span className="font-mono text-[12px] text-[#9a9a9f]">Marked as sponsored</span>
              <a href="#request" className={btnGold}>
                Request this post
              </a>
            </div>
          </div>
        </section>

        {/* 3. Good to know */}
        <section className="mt-[72px]">
          <h2 className={h2}>Good to know</h2>
          <div className="grid min-[700px]:grid-cols-2 gap-4">
            <div className={`${card} p-6`}>
              <div className={`${label} text-gold mb-4`}>What I need</div>
              <ul className="space-y-3">
                {NEED.map((t) => (
                  <li key={t} className="flex gap-3 text-[15px] leading-[1.6] text-ink/85">
                    <span aria-hidden="true" className="font-mono text-gold shrink-0">
                      +
                    </span>
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className={`${card} p-6`}>
              <div className={`${label} text-red mb-4`}>What I won&apos;t do</div>
              <ul className="space-y-3">
                {WONT.map((t) => (
                  <li key={t} className="flex gap-3 text-[15px] leading-[1.6] text-ink/85">
                    <span aria-hidden="true" className="font-mono text-red shrink-0">
                      –
                    </span>
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 4. How it works */}
        <section className="mt-[72px]">
          <h2 className={h2}>How it works</h2>
          <div className="grid min-[560px]:grid-cols-2 gap-4">
            {STEPS.map((s) => (
              <div key={s.n} className={`${card} p-6`}>
                <div className="font-mono text-[13px] text-gold mb-3">{s.n}</div>
                <h3 className="font-heading font-semibold text-[18px] leading-[1.3] mb-2">
                  {s.title}
                </h3>
                <p className="text-[14px] leading-[1.7] text-[#9a9a9f]">{s.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 5. Request a post */}
        <section id="request" className="mt-[72px] scroll-mt-8">
          <h2 className={h2}>Request a post</h2>
          <SponsoredPostForm />
        </section>

        {/* 6. Questions */}
        <section className="mt-[72px]">
          <h2 className={h2}>Questions</h2>
          <div className="space-y-3">
            {FAQ.map((f) => (
              <details key={f.q} className={`group ${card} px-6 py-4`}>
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden font-heading font-semibold text-[17px] leading-[1.4]">
                  <span>{f.q}</span>
                  <span
                    aria-hidden="true"
                    className="font-mono text-[20px] text-gold shrink-0 group-open:hidden"
                  >
                    +
                  </span>
                  <span
                    aria-hidden="true"
                    className="font-mono text-[20px] text-gold shrink-0 hidden group-open:inline"
                  >
                    –
                  </span>
                </summary>
                <p className="text-[15px] leading-[1.7] text-[#9a9a9f] mt-3">{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
