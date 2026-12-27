"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  FileText,
  MessageSquare,
  Mountain,
  Sparkles,
} from "lucide-react";
import { getSupabaseBrowserClient } from "../lib/supabase";

const sections = [
  { label: "Tour categories", table: "tour_categories", href: "/admin/categories", icon: Mountain },
  { label: "Tours", table: "tours", href: "/admin/tours", icon: Mountain },
  { label: "Experiences", table: "experiences", href: "/admin/experiences", icon: Sparkles },
  { label: "Page content", table: "site_content", href: "/admin/content", icon: FileText },
  { label: "Inquiries", table: "inquiries", href: "/admin/inquiries", icon: MessageSquare },
];

export default function AdminDashboard() {
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    async function loadCounts() {
      try {
        const supabase = getSupabaseBrowserClient();
        const results = await Promise.all(
          sections.map(({ table }) =>
            supabase.from(table).select("*", { count: "exact", head: true }),
          ),
        );
        const failed = results.find(({ error: queryError }) => queryError);
        if (failed?.error) throw failed.error;
        if (active) {
          setCounts(
            Object.fromEntries(
              sections.map(({ table }, index) => [table, results[index].count ?? 0]),
            ),
          );
        }
      } catch (caught) {
        if (active) setError(caught instanceof Error ? caught.message : "Could not load dashboard.");
      }
    }
    void loadCounts();
    return () => {
      active = false;
    };
  }, []);

  return (
    <main className="mx-auto max-w-6xl">
      <p className="gold text-xs font-semibold tracking-[.24em]">SITE MANAGEMENT</p>
      <h1 className="mt-3 font-display text-4xl sm:text-5xl">Dashboard</h1>
      <p className="mt-3 text-white/55">Manage the live content and incoming travel inquiries.</p>
      {error && <p role="alert" className="mt-6 rounded-xl bg-red-400/10 p-4 text-sm text-red-200">{error}</p>}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {sections.map(({ label, table, href, icon: Icon }) => (
          <Link
            key={table}
            href={href}
            className="rounded-2xl border border-white/10 bg-white/[.03] p-6 transition hover:border-[#f3cc86]/50 hover:bg-white/[.05]"
          >
            <div className="flex items-center justify-between">
              <Icon className="gold" size={22} />
              <span className="font-display text-3xl">{counts[table] ?? "—"}</span>
            </div>
            <h2 className="mt-5 font-display text-2xl">{label}</h2>
            <p className="mt-2 text-sm text-white/45">Open manager →</p>
          </Link>
        ))}
      </div>
    </main>
  );
}
