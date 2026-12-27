"use client";

import { FormEvent, useState } from "react";
import { Send } from "lucide-react";

export default function ContactForm() {
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    const form = event.currentTarget;
    const values = new FormData(form);
    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.get("name"),
          email: values.get("email"),
          message: values.get("message"),
        }),
      });
      const result = (await response.json()) as { error?: string };
      if (!response.ok) throw new Error(result.error ?? "Could not send your inquiry.");
      form.reset();
      setMessage("Thank you — your inquiry has been sent.");
    } catch (caught) {
      setMessage(caught instanceof Error ? caught.message : "Could not send your inquiry.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="rounded-2xl border border-white/10 bg-[#061218] p-6 text-white shadow-[0_20px_60px_rgba(25,35,28,.2)] sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <label htmlFor="contact-name" className="text-sm text-white/85">
          Your name
          <input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            maxLength={120}
            placeholder="Name"
            className="mt-2 w-full rounded-lg border border-white/15 bg-black/20 px-4 py-3 text-white placeholder:text-white/40 focus:border-[#f3cc86] focus:outline-none"
          />
        </label>
        <label htmlFor="contact-email" className="text-sm text-white/85">
          Email address
          <input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={320}
            placeholder="you@example.com"
            className="mt-2 w-full rounded-lg border border-white/15 bg-black/20 px-4 py-3 text-white placeholder:text-white/40 focus:border-[#f3cc86] focus:outline-none"
          />
        </label>
      </div>
      <label htmlFor="contact-message" className="mt-5 block text-sm text-white/85">
        Tell us about your trip
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          required
          maxLength={5000}
          placeholder="Where would you like to explore?"
          className="mt-2 w-full resize-y rounded-lg border border-white/15 bg-black/20 px-4 py-3 text-white placeholder:text-white/40 focus:border-[#f3cc86] focus:outline-none"
        />
      </label>
      <button
        type="submit"
        disabled={busy}
        className="gold-bg mt-5 inline-flex items-center gap-3 rounded-full px-6 py-3 text-sm font-semibold disabled:opacity-60"
      >
        {busy ? "Sending…" : "Send inquiry"} <Send size={16} />
      </button>
      {message && (
        <p role="status" className="mt-3 text-sm text-white/70">{message}</p>
      )}
    </form>
  );
}
