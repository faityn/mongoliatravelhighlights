"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import type { FormEvent } from "react";
import { ArrowRight, X } from "lucide-react";

export default function TourEnquiry({
  title,
  days,
  price,
}: {
  title: string;
  days: string;
  price: number;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setIsOpen(false);
    }
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  async function sendInquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          departure: formData.get("departure"),
          travelers: formData.get("travelers"),
          message: formData.get("message"),
          tour_title: title,
        }),
      });
      const result = (await response.json()) as { error?: string };
      if (!response.ok) throw new Error(result.error ?? "Could not send this inquiry.");
      setSubmitted(true);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not send this inquiry.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setError("");
          setSubmitted(false);
          setIsOpen(true);
        }}
        className="gold-bg mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition hover:scale-[1.02]"
      >
        Enquire about this tour <ArrowRight size={16} />
      </button>

      {isOpen && createPortal(
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="tour-enquiry-title"
          className="fixed inset-0 z-[9999] flex items-center justify-center overflow-y-auto bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setIsOpen(false)}
        >
          <div
            className="relative my-auto w-full max-w-xl rounded-2xl border border-white/10 bg-[#061218] p-6 shadow-2xl sm:p-8"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close enquiry form"
              onClick={() => setIsOpen(false)}
              className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white/70 transition hover:bg-white/10 hover:text-white"
            >
              <X size={20} />
            </button>
            <p className="gold text-xs font-semibold tracking-[.22em]">
              PLAN YOUR JOURNEY
            </p>
            <h2
              id="tour-enquiry-title"
              className="mt-3 pr-10 font-display text-3xl"
            >
              Enquire about this tour
            </h2>
            <div className="mt-5 rounded-xl border border-[#f3cc86]/20 bg-[#f3cc86]/[.07] p-4">
              <p className="font-semibold text-white">{title}</p>
              <p className="mt-1 text-sm text-white/60">
                {days} <span aria-hidden="true">·</span> From $
                {price.toLocaleString("en-US")} USD / person
              </p>
            </div>

            {submitted ? (
              <p role="status" className="mt-6 rounded-xl border border-emerald-400/20 bg-emerald-400/10 p-5 text-sm leading-6 text-emerald-100">
                Thank you — your inquiry for {title} has been sent.
              </p>
            ) : (
            <form onSubmit={sendInquiry} className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="text-sm text-white/75">
                  Your name
                  <input
                    required
                    name="name"
                    autoComplete="name"
                    className="mt-2 w-full rounded-lg border border-white/15 bg-black/20 px-4 py-3 text-white outline-none focus:border-[#f3cc86]"
                  />
                </label>
                <label className="text-sm text-white/75">
                  Email address
                  <input
                    required
                    type="email"
                    name="email"
                    autoComplete="email"
                    className="mt-2 w-full rounded-lg border border-white/15 bg-black/20 px-4 py-3 text-white outline-none focus:border-[#f3cc86]"
                  />
                </label>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="text-sm text-white/75">
                  Preferred departure
                  <input
                    type="date"
                    name="departure"
                    className="mt-2 w-full rounded-lg border border-white/15 bg-black/20 px-4 py-3 text-white outline-none focus:border-[#f3cc86]"
                  />
                </label>
                <label className="text-sm text-white/75">
                  Number of travelers
                  <input
                    required
                    type="number"
                    name="travelers"
                    min="1"
                    defaultValue="2"
                    className="mt-2 w-full rounded-lg border border-white/15 bg-black/20 px-4 py-3 text-white outline-none focus:border-[#f3cc86]"
                  />
                </label>
              </div>
              <label className="block text-sm text-white/75">
                Message
                <textarea
                  required
                  name="message"
                  rows={3}
                  maxLength={5000}
                  placeholder="Tell us what you would like to know..."
                  className="mt-2 w-full resize-y rounded-lg border border-white/15 bg-black/20 px-4 py-3 text-white outline-none placeholder:text-white/35 focus:border-[#f3cc86]"
                />
              </label>
              <button
                type="submit"
                disabled={busy}
                className="gold-bg inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition hover:scale-[1.01] disabled:opacity-60"
              >
                {busy ? "Sending…" : "Send inquiry"} <ArrowRight size={16} />
              </button>
              {error && <p role="alert" className="text-sm text-red-200">{error}</p>}
            </form>
            )}
          </div>
        </div>,
        document.body,
      )}
    </>
  );
}
