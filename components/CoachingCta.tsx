import Link from "next/link";

export default function CoachingCta() {
  return (
    <div className="border border-gold/30 bg-[#1c1c1f] rounded-2xl p-10">
      <div className="font-mono text-[11px] font-medium tracking-[0.18em] uppercase text-gold mb-3">
        1:1 coaching for solo founders
      </div>
      <h2 className="font-heading font-bold text-[22px] sm:text-[26px] leading-[1.3] mb-3">
        Close the laptop. Talk to a person.
      </h2>
      <p className="text-[14px] sm:text-[15px] text-ink/65 leading-relaxed max-w-[520px] mb-7">
        A weekly 45-minute call and daily check-ins by message or voice note, for founders who
        build alone.
      </p>
      <Link
        href="/coaching"
        className="inline-flex items-center justify-center rounded-full bg-gold text-[#161618] font-semibold text-[14px] px-6 py-3 hover:opacity-90 transition-opacity"
      >
        See the coaching
      </Link>
      <p className="font-mono text-[11px] text-ink/40 tracking-[0.04em] mt-4">
        Maximum 5 clients at the same time.
      </p>
    </div>
  );
}
