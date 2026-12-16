"use client";

import { useState, FormEvent } from "react";

const PLANS = ["Not sure yet", "1-month sprint", "3-month sprint", "Something else"];

const field =
  "w-full bg-bg border border-white/15 rounded-md px-3.5 py-2.5 text-[15px] text-ink placeholder:text-ink/35 focus:outline-none focus:border-gold/60 transition-colors";
const labelClass = "block font-mono text-[11px] font-medium tracking-[0.18em] uppercase text-[#9a9a9f] mb-2";
const btnGold =
  "inline-flex items-center justify-center rounded-full bg-gold text-[#161618] font-semibold text-[14px] px-6 py-3 hover:opacity-90 transition-opacity disabled:opacity-60 disabled:cursor-not-allowed";

export default function CoachingApplyForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [building, setBuilding] = useState("");
  const [hard, setHard] = useState("");
  const [plan, setPlan] = useState(PLANS[0]);
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");

    try {
      const res = await fetch("/api/coaching/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, building, hard, plan, website }),
      });

      if (!res.ok) {
        setStatus("error");
        return;
      }

      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-xl bg-[#1B1C22] border border-[#2a2b32] p-6 text-center">
        <p className="text-[17px] text-ink/85 font-medium">Got it. I reply within two days.</p>
      </div>
    );
  }

  return (
    <div className="rounded-xl bg-[#1B1C22] border border-[#2a2b32] p-6 text-left">
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label htmlFor="apply-name" className={labelClass}>
            Name
          </label>
          <input
            id="apply-name"
            type="text"
            required
            maxLength={100}
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={field}
          />
        </div>

        <div>
          <label htmlFor="apply-email" className={labelClass}>
            Email
          </label>
          <input
            id="apply-email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@email.com"
            className={field}
          />
        </div>

        <div>
          <label htmlFor="apply-building" className={labelClass}>
            What are you building?
          </label>
          <textarea
            id="apply-building"
            required
            rows={3}
            maxLength={2000}
            value={building}
            onChange={(e) => setBuilding(e.target.value)}
            className={field}
          />
        </div>

        <div>
          <label htmlFor="apply-hard" className={labelClass}>
            What is hard right now?
          </label>
          <textarea
            id="apply-hard"
            required
            rows={4}
            maxLength={2000}
            value={hard}
            onChange={(e) => setHard(e.target.value)}
            className={field}
          />
        </div>

        <div>
          <label htmlFor="apply-plan" className={labelClass}>
            Which plan?
          </label>
          <select
            id="apply-plan"
            value={plan}
            onChange={(e) => setPlan(e.target.value)}
            className={field}
          >
            {PLANS.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </div>

        {/* Honeypot: hidden from people, bots tend to fill it. */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <label htmlFor="apply-website">Website</label>
          <input
            id="apply-website"
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </div>

        <div className="text-center">
          <button type="submit" disabled={status === "loading"} className={btnGold}>
            {status === "loading" ? "Sending..." : "Send application"}
          </button>
          {status === "error" && (
            <p role="alert" className="mt-3 text-[13px] text-red font-medium">
              Something went wrong. Please try again, or email p@point7.be.
            </p>
          )}
          <p className="font-mono text-[12px] text-[#6f6f75] mt-4">Or email p@point7.be</p>
        </div>
      </form>
    </div>
  );
}
