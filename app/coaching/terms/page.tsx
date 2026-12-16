import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import { SITE_URL } from "@/lib/site";

const TITLE = "Coaching Terms | Pieter Borremans";
const DESCRIPTION = "Terms for 1:1 coaching with Pieter Borremans.";
const URL = `${SITE_URL}/coaching/terms`;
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

const CONTACT_EMAIL = "p@point7.be";
const LAST_UPDATED = "December 2026";

const SUMMARY = [
  { label: "Calls", text: "Weekly, 45 minutes, plus daily check-ins" },
  { label: "Payment", text: "In full before the first call, by PayPal, crypto or bank transfer" },
  { label: "Reschedule", text: "With at least 24 hours notice" },
  { label: "Refund", text: "Full refund before the first call" },
];

const CLAUSES: { n: string; title: string; paragraphs: string[] }[] = [
  {
    n: "01",
    title: "What you get",
    paragraphs: [
      "A weekly 45-minute call, daily check-ins by message or voice note with a reply within a day, and written goals after each call. A 1-month sprint has 4 calls and a 3-month sprint has 12. A custom plan is agreed in writing before you pay.",
    ],
  },
  {
    n: "02",
    title: "Coaching, not therapy",
    paragraphs: [
      "I am not a therapist, doctor, lawyer or financial advisor, and coaching is not treatment. If something comes up that needs a professional, I will tell you plainly. Getting that help is your call.",
    ],
  },
  {
    n: "03",
    title: "Confidentiality",
    paragraphs: [
      "I keep what you tell me private and do not share it or use it publicly without your permission. I cannot promise absolute confidentiality. I may have to disclose something where the law requires it or where someone is in danger.",
    ],
  },
  {
    n: "04",
    title: "Payment",
    paragraphs: [
      "Sprints are paid in full before the first call. You can pay by PayPal, crypto (stablecoin) or bank transfer. I send the payment details after the fit call, never publicly. All prices are in US dollars. For crypto and bank transfer, you cover your own network and transfer fees, so the full amount arrives.",
    ],
  },
  {
    n: "05",
    title: "Scheduling",
    paragraphs: [
      "Calls are booked ahead. If you need to move one, tell me at least 24 hours before and we reschedule. A call missed or cancelled later than that counts as used.",
      "If I need to move a call, I tell you as early as I can and the call is not lost.",
    ],
  },
  {
    n: "06",
    title: "Refunds",
    paragraphs: [
      "If you stop before the first call, I refund the full payment. After the first call, calls already used are not refunded. If I end the coaching early, I refund the calls you have not used. Refunds are sent the same way you paid.",
    ],
  },
  {
    n: "07",
    title: "Your part",
    paragraphs: [
      "Results depend on what you do between calls. I do not guarantee any outcome, such as revenue, customers or a launch.",
    ],
  },
  {
    n: "08",
    title: "Notes and recordings",
    paragraphs: [
      "I do not record calls unless we both agree first. I keep short written notes on your goals, only for our work, and delete them on request after we finish.",
    ],
  },
  {
    n: "09",
    title: "Pausing or ending early",
    paragraphs: [
      "Either of us can pause or end the coaching at any time with a message. A pause keeps your unused calls, and we pick up again when you are ready, within 3 months.",
      "If I think the work is not a fit, I will say so and we pause or end it. If we end it, I refund the unused calls.",
    ],
  },
  {
    n: "10",
    title: "Changes",
    paragraphs: [
      "These terms might change. The terms you agreed to stay the same for your plan, and the date at the top shows the latest update.",
    ],
  },
];

// --- Shared classes ---

const label = "font-mono text-[11px] font-medium tracking-[0.18em] uppercase";
const card = "rounded-xl bg-[#1B1C22] border border-[#2a2b32]";
const btnGold =
  "inline-flex items-center justify-center rounded-full bg-gold text-[#161618] font-semibold text-[14px] px-6 py-3 hover:opacity-90 transition-opacity";
const btnOutline =
  "inline-flex items-center justify-center rounded-full border border-[#2a2b32] text-ink font-semibold text-[14px] px-6 py-3 hover:border-gold/60 transition-colors";

// --- Page ---

export default function CoachingTerms() {
  return (
    <main className="min-h-screen">
      <div className="max-w-[750px] mx-auto px-7 pt-9 pb-16">
        <Header />

        <div className={`${label} text-ink/40 mb-3`}>
          <Link href="/coaching" className="text-gold hover:underline underline-offset-4">
            Coaching
          </Link>{" "}
          / Terms
        </div>
        <h1 className="font-heading text-[34px] font-normal leading-[1.4] tracking-[-0.005em] mb-3">
          Coaching terms
        </h1>
        <div className="font-mono text-[12px] text-ink/40 mb-10">Last updated: {LAST_UPDATED}</div>

        <div className="max-w-[620px]">
          <p className="text-[16px] leading-[1.8] text-ink/80">
            These are the terms for 1:1 coaching with me. They are short on purpose. They apply to
            our work once you reply &quot;I agree&quot; to my email or send the payment.
          </p>

          <div className="grid min-[700px]:grid-cols-2 gap-4 mt-8">
            {SUMMARY.map((s) => (
              <div key={s.label} className={`${card} p-5`}>
                <div className={`${label} text-gold mb-2`}>{s.label}</div>
                <p className="text-[14px] leading-[1.6] text-ink/85">{s.text}</p>
              </div>
            ))}
          </div>

          <div className="mt-10">
            {CLAUSES.map((c) => (
              <section key={c.n} className="py-6 border-t border-hairline">
                <div className="flex gap-4">
                  <div className="font-mono text-[13px] text-gold pt-1.5 shrink-0">{c.n}</div>
                  <div>
                    <h2 className="font-heading font-semibold text-[20px] leading-[1.3] mb-2">
                      {c.title}
                    </h2>
                    <div className="space-y-3 text-[16px] leading-[1.8] text-ink/80">
                      {c.paragraphs.map((p) => (
                        <p key={p}>{p}</p>
                      ))}
                    </div>
                  </div>
                </div>
              </section>
            ))}
          </div>

          <div className="mt-6 rounded-xl border border-gold bg-gold/[0.05] p-6">
            <h2 className="font-heading font-semibold text-[20px] leading-[1.3] mb-2">
              How to accept
            </h2>
            <p className="text-[16px] leading-[1.8] text-ink/80 mb-5">
              Reply &quot;I agree&quot; to my email with this link, or send the payment. Either one
              means you have read these terms and accept them.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/coaching" className={btnGold}>
                Back to coaching
              </Link>
              <a href={`mailto:${CONTACT_EMAIL}`} className={btnOutline}>
                Ask a question
              </a>
            </div>
          </div>

          <p className="text-[16px] leading-[1.8] text-ink/80 mt-8">
            Questions? Email me at{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="underline decoration-ink/30 hover:decoration-ink/60 transition-colors"
            >
              {CONTACT_EMAIL}
            </a>
            .
          </p>
        </div>
      </div>
    </main>
  );
}
