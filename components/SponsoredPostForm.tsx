"use client";

import { useState, type FormEvent } from "react";

const ACCESS = ["Yes, I can give access", "Free plan available", "No"];

const field =
  "w-full bg-bg border border-white/15 rounded-md px-3.5 py-2.5 text-[15px] text-ink placeholder:text-ink/35 focus:outline-none focus:border-gold/60 transition-colors";
const labelClass =
  "block font-mono text-[11px] font-medium tracking-[0.18em] uppercase text-[#9a9a9f] mb-2";
const btnGold =
  "inline-flex items-center justify-center rounded-full bg-gold text-[#161618] font-semibold text-[14px] px-6 py-3 hover:opacity-90 transition-opacity disabled:opacity-60 disabled:cursor-not-allowed";

export default function SponsoredPostForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const value = (key: string) => String(data.get(key) ?? "");

    setStatus("loading");
    try {
      const res = await fetch("/api/sponsored-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: value("name"),
          email: value("email"),
          product: value("product"),
          website: value("website"),
          access: value("access"),
          message: value("message"),
          company_website: value("company_website"),
        }),
      });
      const json = await res.json().catch(() => null);
      if (!res.ok || !json?.ok) {
        setStatus("error");
        return;
      }
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="rounded-xl bg-[#1B1C22] border border-[#2a2b32] p-6 text-left">
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label htmlFor="sp-name" className={labelClass}>
            Your name
          </label>
          <input
            id="sp-name"
            name="name"
            type="text"
            required
            maxLength={100}
            autoComplete="name"
            className={field}
          />
        </div>

        <div>
          <label htmlFor="sp-email" className={labelClass}>
            Email
          </label>
          <input
            id="sp-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@email.com"
            className={field}
          />
        </div>

        <div>
          <label htmlFor="sp-product" className={labelClass}>
            Product
          </label>
          <input id="sp-product" name="product" type="text" required maxLength={100} className={field} />
        </div>

        <div>
          <label htmlFor="sp-website" className={labelClass}>
            Website
          </label>
          <input
            id="sp-website"
            name="website"
            type="url"
            required
            autoComplete="url"
            placeholder="https://"
            className={field}
          />
        </div>

        <div>
          <label htmlFor="sp-access" className={labelClass}>
            Free access for a week?
          </label>
          <select id="sp-access" name="access" defaultValue={ACCESS[0]} className={field}>
            {ACCESS.map((a) => (
              <option key={a} value={a}>
                {a}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="sp-about" className={labelClass}>
            What does it do, and who is it for?
          </label>
          <textarea
            id="sp-about"
            name="message"
            required
            rows={4}
            maxLength={2000}
            className={field}
          />
        </div>

        {/* Honeypot: hidden from people, bots tend to fill it. */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <label htmlFor="sp-company-website">Company website</label>
          <input
            id="sp-company-website"
            type="text"
            name="company_website"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>

        <div className="text-center">
          <button type="submit" disabled={status === "loading"} className={btnGold}>
            {status === "loading" ? "Sending..." : "Send request"}
          </button>
          {status === "success" && (
            <p role="status" className="text-[15px] font-medium text-ink/85 mt-4">
              Request sent. I&apos;ll reply within a few days.
            </p>
          )}
          {status === "error" && (
            <p role="alert" className="text-[15px] font-medium text-red mt-4">
              Something went wrong. Please try again.
            </p>
          )}
          <p className="text-[13px] leading-[1.6] text-[#9a9a9f] mt-4">
            Sending a request isn&apos;t a booking. I only accept products I&apos;d use myself, and
            I&apos;ll reply either way.
          </p>
        </div>
      </form>
    </div>
  );
}
