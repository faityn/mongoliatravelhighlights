"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { ArrowLeft, ArrowRight, LockKeyhole } from "lucide-react";
import { getSupabaseBrowserClient } from "../../lib/supabase";

export default function AdminLoginPage() {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function signIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setBusy(true);
    const values = new FormData(event.currentTarget);
    try {
      const { error: signInError } =
        await getSupabaseBrowserClient().auth.signInWithPassword({
          email: String(values.get("email") ?? "").trim(),
          password: String(values.get("password") ?? ""),
        });
      if (signInError) throw signInError;
      window.location.assign("/admin");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Sign-in failed.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden bg-[#07131a] px-4 py-10 font-sans text-white sm:px-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 -top-48 h-[540px] w-[540px] rounded-full bg-[#f3cc86]/[.07] blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-64 -right-36 h-[560px] w-[560px] rounded-full bg-cyan-900/20 blur-[120px]"
      />

      <div className="relative w-full max-w-[440px]">
        <Link
          href="/"
          className="mb-7 inline-flex items-center gap-2 text-sm text-white/50 transition hover:text-[#f3cc86]"
        >
          <ArrowLeft size={15} /> Back to website
        </Link>
        <section className="rounded-3xl border border-white/10 bg-[#0b1b22]/95 p-7 shadow-[0_30px_100px_rgba(0,0,0,.4)] backdrop-blur-xl sm:p-10">
          <div className="grid h-12 w-12 place-items-center rounded-2xl border border-[#f3cc86]/20 bg-[#f3cc86]/10 text-[#f3cc86]">
            <LockKeyhole size={21} strokeWidth={1.7} />
          </div>
          <p className="mt-7 text-[11px] font-semibold tracking-[.24em] text-[#f3cc86]">
            MONGOLIA TRAVEL · ADMIN
          </p>
          <h1 className="mt-3 font-display text-4xl tracking-tight sm:text-[42px]">
            Welcome back
          </h1>
          <p className="mt-3 text-sm leading-6 text-white/55">
            Sign in with your authorized administrator account to manage the
            website. If Supabase is not configured, add its public API key to
            <code className="mx-1 rounded bg-white/[.06] px-1.5 py-0.5 text-xs text-white/75">
              .env
            </code>
            and restart the app.
          </p>

          <form onSubmit={signIn} className="mt-8 space-y-5">
            <label className="block text-sm font-medium text-white/75">
              Email address
              <input
                required
                name="email"
                type="email"
                autoComplete="username"
                placeholder="admin@example.com"
                className="mt-2.5 block w-full rounded-xl border border-white/10 bg-[#061218] px-4 py-3.5 font-sans text-sm text-white outline-none transition placeholder:text-white/25 hover:border-white/20 focus:border-[#f3cc86]/70 focus:ring-4 focus:ring-[#f3cc86]/[.08]"
              />
            </label>
            <label className="block text-sm font-medium text-white/75">
              Password
              <input
                required
                name="password"
                type="password"
                autoComplete="current-password"
                placeholder="Enter your password"
                className="mt-2.5 block w-full rounded-xl border border-white/10 bg-[#061218] px-4 py-3.5 font-sans text-sm text-white outline-none transition placeholder:text-white/25 hover:border-white/20 focus:border-[#f3cc86]/70 focus:ring-4 focus:ring-[#f3cc86]/[.08]"
              />
            </label>
            {error && (
              <p
                role="alert"
                className="rounded-xl border border-red-400/20 bg-red-400/[.08] p-3.5 text-sm leading-5 text-red-200"
              >
                {error}
              </p>
            )}
            <button
              type="submit"
              disabled={busy}
              className="gold-bg inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3.5 font-sans text-sm font-semibold transition hover:brightness-105 disabled:cursor-wait disabled:opacity-60"
            >
              {busy ? "Signing in…" : "Sign in to dashboard"}
              {!busy && <ArrowRight size={16} />}
            </button>
          </form>

          <p className="mt-7 border-t border-white/[.07] pt-5 text-center text-xs text-white/35">
            Secure administrator access
          </p>
        </section>
      </div>
    </main>
  );
}
