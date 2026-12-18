"use client";

import { useState } from "react";

// A single-field newsletter box. Sends to /api/newsletter, where the address
// is checked again and handed to n8n. Nothing here ever sees the n8n key.

export function NewsletterForm({ siteName = "YB University" }: { siteName?: string }) {
  const [status, setStatus] = useState<"idle" | "busy" | "done">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const email = String(data.get("email") ?? "");
    const company = String(data.get("company") ?? "");

    setError("");
    setStatus("busy");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, company, landing_page: window.location.pathname }),
      });
      if (res.ok) {
        setStatus("done");
        return;
      }
      const body = (await res.json().catch(() => null)) as { error?: string } | null;
      setError(body?.error ?? "We couldn't sign you up right now. Please try again later.");
    } catch {
      setError("We couldn't sign you up right now. Please try again later.");
    }
    setStatus("idle");
  }

  if (status === "done") {
    return (
      <p role="status" className="text-lg font-semibold text-white">
        {"You're on the list. Thank you!"}
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="mx-auto max-w-xl">
      {/* Trap for automated form fillers: people never see or reach this field. */}
      <div aria-hidden="true" className="absolute left-[-9999px] h-px w-px overflow-hidden">
        <label htmlFor="newsletter-company">Leave this field empty</label>
        <input id="newsletter-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor="newsletter-email" className="sr-only">
          Your email
        </label>
        <input
          id="newsletter-email"
          name="email"
          type="email"
          required
          maxLength={254}
          autoComplete="email"
          placeholder="Your email"
          className="min-w-0 flex-1 border border-white/30 bg-white px-5 py-4 text-navy-900 outline-none placeholder:text-navy-900/40 focus:ring-2 focus:ring-sand"
        />
        <button
          type="submit"
          disabled={status === "busy"}
          className="inline-flex items-center justify-center bg-white px-7 py-4 text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-navy-900 transition-colors duration-300 hover:bg-ivory disabled:cursor-not-allowed disabled:opacity-50"
        >
          {status === "busy" ? "Subscribing…" : "Subscribe"}
        </button>
      </div>

      <div role="alert" aria-live="polite" className="mt-3 min-h-5 text-sm font-semibold text-[#ffd9b3]">
        {error}
      </div>

      <p className="mt-3 text-xs text-white/70">
        {`We'll only use your email to send you news from ${siteName}.`}
      </p>
    </form>
  );
}
