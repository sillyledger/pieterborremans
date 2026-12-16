import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import CoachingApplyForm from "@/components/CoachingApplyForm";
import { SITE_URL } from "@/lib/site";

const TITLE = "1:1 Coaching for Solo Founders | Pieter Borremans";
const DESCRIPTION =
  "Weekly 1:1 coaching for solo founders. Review your week, set goals one notch above where you would set them, and get daily check-ins in between.";
const URL = `${SITE_URL}/coaching`;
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

// One constant per plan: change the price here.
const PRICE_1_MONTH = "$600";
const PRICE_3_MONTH = "$1,500";

const WHY = [
  {
    n: "01",
    title: "AI stops helping",
    text: "After a day of coding with AI, talking your business through with it feels worse. And nothing is at stake for it.",
  },
  {
    n: "02",
    title: "Someone notices",
    text: "You set a goal and I bring it back next week. You miss a check-in and I ask where you went.",
  },
  {
    n: "03",
    title: "No performing",
    text: "No audience, no pitch, no posting. You talk about the business as it is. I listen first and advise when it helps.",
  },
];

const STEPS = [
  {
    n: "01",
    title: "Weekly 45-minute call",
    text: "We go through last week against your goals, say honestly what worked and what you avoided, then set the next week's goals together.",
  },
  {
    n: "02",
    title: "A target one notch up",
    text: "Your goals come out slightly harder than you would pick alone. I hold you to them and we adjust only for a good reason.",
  },
  {
    n: "03",
    title: "Daily check-ins in between",
    text: "Send a short message or voice note on what you did. I reply within a day. Support on the days without a call is where the habit forms.",
  },
];

const FIT = [
  "You build or write alone and lose steam after the first weeks",
  "You spend all day on screens and have nobody to talk to about the business",
  "You know what to do and still put it off",
  "You want someone to set the bar with you and check it",
];

const NOT_FIT = [
  "You want a step-by-step playbook for a specific tactic",
  "You are looking for therapy or clinical support",
  "You want someone to do the work for you",
  "You are not ready to commit to a weekly call",
];

type Plan = {
  name: string;
  price: string;
  period: string;
  badge?: string;
  features: string[];
  cta: string;
  featured?: boolean;
};

const PLANS: Plan[] = [
  {
    name: "1-month sprint",
    price: PRICE_1_MONTH,
    period: "one-time payment",
    features: ["4 weekly calls", "Daily check-ins", "Written goals after each call"],
    cta: "Start a sprint",
  },
  {
    name: "3-month sprint",
    price: PRICE_3_MONTH,
    period: "one-time payment",
    badge: "Save $300",
    features: [
      "12 weekly calls",
      "Daily check-ins",
      "Written goals after each call",
      "Month 3 review and next-quarter plan",
    ],
    cta: "Start a sprint",
    featured: true,
  },
  {
    name: "Something else",
    price: "Custom",
    period: "priced after we talk",
    features: [
      "A different length or rhythm",
      "A co-founder pair or a small team",
      "A specific need the plans do not cover",
    ],
    cta: "Tell me what you need",
  },
];

const START: { n: string; title: string; text: string; href?: string }[] = [
  { n: "01", title: "Fit call", text: "15 minutes, free. You tell me where you are stuck." },
  {
    n: "02",
    title: "Terms",
    text: "One page on what we do and what coaching is not. You reply \"I agree\".",
    href: "/coaching/terms",
  },
  {
    n: "03",
    title: "Payment",
    text: "I send you the payment details. Pay by PayPal, crypto or bank transfer before the first call.",
  },
  { n: "04", title: "First call", text: "We book it at the end of the fit call." },
];

const FAQ = [
  {
    q: "What do we work on in a call?",
    a: "Your habits and your head. How you plan your week, what you avoid, how you react to slow progress, and how you stay at it for months. We pick the goal together, whatever your project is.",
  },
  {
    q: "Is this therapy?",
    a: "No. It is coaching for people who build things. I cannot promise absolute confidentiality. If something comes up that needs a professional, I will tell you plainly.",
  },
  {
    q: "What if I miss a week?",
    a: "We talk about why. Missed weeks are useful information, and we plan around them. We reschedule a call with 24 hours notice.",
  },
  {
    q: "Which timezone do you work in?",
    a: "I am based in Taiwan (UTC+8). Calls work best for Asia, Europe and the US East Coast mornings.",
  },
  {
    q: "Can I stop early?",
    a: "Sprints are one-time payments, so we agree the length up front and finish it together.",
  },
  {
    q: "Is it voice or text?",
    a: "Voice first. The weekly call is live. Daily check-ins can be a short message or a voice note, whichever is easier that day.",
  },
  {
    q: "How do I pay?",
    a: "By PayPal, crypto or bank transfer, before the first call. After the fit call I send you the details for the one you choose.",
  },
];

// --- Shared classes ---

const label = "font-mono text-[11px] font-medium tracking-[0.18em] uppercase";
const h2 = "font-heading font-semibold text-[24px] leading-[1.3] mb-3";
const sub = "text-[16px] leading-[1.7] text-[#9a9a9f] mb-8";
const card = "rounded-xl bg-[#1B1C22] border border-[#2a2b32]";
const btnGold =
  "inline-flex items-center justify-center rounded-full bg-gold text-[#161618] font-semibold text-[14px] px-6 py-3 hover:opacity-90 transition-opacity";
const btnOutline =
  "inline-flex items-center justify-center rounded-full border border-[#2a2b32] text-ink font-semibold text-[14px] px-6 py-3 hover:border-gold/60 transition-colors";

// --- Page ---

export default function Coaching() {
  return (
    <main className="min-h-screen">
      <div className="max-w-[750px] mx-auto px-7 pt-9 pb-16">
        <Header />

        {/* 1. Hero */}
        <section>
          <div className={`${label} text-gold`}>1:1 coaching for solo founders</div>
          <h1 className="font-heading text-[30px] sm:text-[40px] font-semibold leading-[1.25] tracking-[-0.005em] mt-4">
            Close the laptop. Talk to a person.
          </h1>
          <p className="text-[18px] leading-[1.75] text-ink/85 mt-6">
            Building alone is a mental game before it is a technical one. A weekly call and a daily
            voice note, with someone who notices when you go quiet.
          </p>
          <div className="flex flex-wrap gap-3 mt-8">
            <a href="#apply" className={btnGold}>
              Apply for a spot
            </a>
            <a href="#plans" className={btnOutline}>
              See the plans
            </a>
          </div>
        </section>

        {/* 2. Why a person */}
        <section className="mt-[72px]">
          <h2 className={h2}>Why a person</h2>
          <p className={sub}>
            You can talk to AI about your business at any hour. Here is where it falls short.
          </p>
          <div className="grid min-[700px]:grid-cols-3 gap-4">
            {WHY.map((s) => (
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

        {/* 3. How a week works */}
        <section className="mt-[72px]">
          <h2 className={h2}>How a week works</h2>
          <p className={sub}>The rhythm is simple and it does not change. That is the point.</p>
          <div className="grid min-[700px]:grid-cols-3 gap-4">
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

        {/* 4. Who this is for */}
        <section className="mt-[72px]">
          <h2 className={h2}>Who this is for</h2>
          <p className={sub}>
            Coaching, not therapy. It works best when you already have something to build.
          </p>
          <div className="grid min-[700px]:grid-cols-2 gap-4">
            <div className={`${card} p-6`}>
              <div className={`${label} text-gold mb-4`}>A good fit</div>
              <ul className="space-y-3">
                {FIT.map((t) => (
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
              <div className={`${label} text-[#6f6f75] mb-4`}>Not a fit</div>
              <ul className="space-y-3">
                {NOT_FIT.map((t) => (
                  <li key={t} className="flex gap-3 text-[15px] leading-[1.6] text-[#9a9a9f]">
                    <span aria-hidden="true" className="font-mono text-[#6f6f75] shrink-0">
                      –
                    </span>
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 5. Plans */}
        <section id="plans" className="mt-[72px] scroll-mt-8">
          <h2 className={h2}>Plans</h2>
          <p className={sub}>Same coaching in every plan. Choose how long you want to commit.</p>
          <div className="grid min-[700px]:grid-cols-3 gap-4">
            {PLANS.map((p) => (
              <div
                key={p.name}
                className={`rounded-xl border p-6 flex flex-col ${
                  p.featured ? "border-gold bg-gold/[0.05]" : "border-[#2a2b32] bg-[#1B1C22]"
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-4">
                  <h3 className="font-heading font-semibold text-[18px] leading-[1.3]">{p.name}</h3>
                  {p.badge && (
                    <span className={`${label} text-[10px] tracking-[0.1em] text-gold whitespace-nowrap`}>
                      {p.badge}
                    </span>
                  )}
                </div>
                <div className="font-heading font-semibold text-[32px] leading-none">{p.price}</div>
                <div className="font-mono text-[12px] text-[#9a9a9f] mt-2 mb-5">{p.period}</div>
                <ul className="space-y-2.5 mb-6 flex-1">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-2.5 text-[14px] leading-[1.6] text-ink/85">
                      <span aria-hidden="true" className="font-mono text-gold shrink-0">
                        +
                      </span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <a href="#apply" className={p.featured ? btnGold : btnOutline}>
                  {p.cta}
                </a>
              </div>
            ))}
          </div>
          <p className="text-[14px] leading-[1.7] text-[#9a9a9f] mt-6">
            Maximum 5 clients at the same time. Not sure about the fit? Apply first, we talk for 15
            minutes, and then you decide.
          </p>
        </section>

        {/* 6. How it starts */}
        <section className="mt-[72px]">
          <h2 className={h2}>How it starts</h2>
          <p className={sub}>Four steps, no forms.</p>
          <div className="grid min-[700px]:grid-cols-4 gap-4">
            {START.map((s) => (
              <div key={s.n} className={`${card} p-6`}>
                <div className="font-mono text-[13px] text-gold mb-3">{s.n}</div>
                <h3 className="font-heading font-semibold text-[18px] leading-[1.3] mb-2">
                  {s.title}
                </h3>
                <p className="text-[14px] leading-[1.7] text-[#9a9a9f]">{s.text}</p>
                {s.href && (
                  <Link
                    href={s.href}
                    className="inline-block mt-3 text-[14px] text-gold hover:underline underline-offset-4"
                  >
                    Read the terms
                  </Link>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* 7. Questions */}
        <section className="mt-[72px]">
          <h2 className={`${h2} mb-6`}>Questions</h2>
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

        {/* 8. Apply */}
        <section id="apply" className="mt-[72px] scroll-mt-8 text-center">
          <h2 className={h2}>Tell me where you are stuck</h2>
          <p className="text-[16px] leading-[1.7] text-[#9a9a9f] max-w-[520px] mx-auto mb-7">
            Send a few lines about what you are building and what is hard right now. I reply within
            two days.
          </p>
          <div className="max-w-[520px] mx-auto">
            <CoachingApplyForm />
          </div>
        </section>
      </div>
    </main>
  );
}
