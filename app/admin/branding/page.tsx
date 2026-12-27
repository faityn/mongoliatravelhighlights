"use client";

import { FormEvent, useEffect, useState } from "react";
import { Save } from "lucide-react";
import { CloudinaryImageField } from "../components/resource-manager";
import { getSupabaseBrowserClient } from "../../lib/supabase";

const defaults = {
  "brand.name": "Mongolia Travel Highlights",
  "brand.tagline": "WILD • REAL • TIMELESS",
  "brand.logo": "",
  "brand.description": "Discover Mongolia's vast landscapes and living traditions with us.",
  "brand.phone": "+976 0000 0000",
  "brand.email": "info@mongoliatravelhighlights.com",
  "brand.location": "Ulaanbaatar, Mongolia",
  "seo.title": "Mongolia Tours & Travel | Mongolia Travel Highlights",
  "seo.description": "Explore Mongolia with private and small-group Gobi, nomadic, adventure and luxury tours.",
  "seo.keywords": "Mongolia tours, Mongolia travel, Gobi Desert tours, nomadic tours Mongolia",
};

export default function BrandingAdminPage() {
  const [values, setValues] = useState({ ...defaults });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    let active = true;
    async function load() {
      const keys = Object.keys(defaults);
      const { data, error: loadError } = await getSupabaseBrowserClient()
        .from("site_content")
        .select("key,value")
        .in("key", keys);
      if (!active) return;
      if (loadError) setError(loadError.message);
      else {
        const next = { ...defaults };
        for (const row of data ?? []) {
          if (typeof row.key === "string" && row.key in next) {
            next[row.key as keyof typeof next] = String(row.value ?? "");
          }
        }
        setValues(next);
      }
      setLoading(false);
    }
    void load();
    return () => {
      active = false;
    };
  }, []);

  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setNotice("");
    try {
      const supabase = getSupabaseBrowserClient();
      const session = await supabase.auth.getSession();
      if (!session.data.session) throw new Error("Your admin session has expired. Sign in again.");
      const rows = Object.entries(values).map(([key, value]) => ({
        key,
        value,
        group_name: "Brand",
      }));
      const { error: saveError } = await supabase
        .from("site_content")
        .upsert(rows, { onConflict: "key" });
      if (saveError) throw saveError;
      setNotice("Branding updated.");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not save branding.");
    } finally {
      setSaving(false);
    }
  }

  const textFields = [
    ["brand.name", "Brand name"],
    ["brand.tagline", "Logo tagline"],
    ["brand.description", "Footer description"],
    ["brand.phone", "Phone number"],
    ["brand.email", "Email address"],
    ["brand.location", "Location"],
    ["seo.title", "Homepage SEO title"],
    ["seo.keywords", "SEO keywords (comma separated)"],
    ["seo.description", "Homepage meta description"],
  ] as const;

  return (
    <main className="mx-auto max-w-5xl">
      <p className="gold text-xs font-semibold tracking-[.24em]">SITE IDENTITY</p>
      <h1 className="mt-3 font-display text-4xl sm:text-5xl">Branding</h1>
      <p className="mt-3 text-sm text-white/55">Update the logo and contact information shown across the website.</p>
      {error && <p role="alert" className="mt-6 rounded-xl border border-red-400/20 bg-red-400/10 p-4 text-sm text-red-200">{error}</p>}
      {notice && <p role="status" className="mt-6 rounded-xl border border-emerald-400/20 bg-emerald-400/10 p-4 text-sm text-emerald-100">{notice}</p>}

      <form onSubmit={save} className="mt-7 grid gap-7 lg:grid-cols-[minmax(0,1fr)_340px]">
        <section className="rounded-2xl border border-white/10 bg-white/[.03] p-6">
          <div className="grid gap-5 sm:grid-cols-2">
            {textFields.map(([key, label]) => (
              <label key={key} className={`block text-sm text-white/75 ${key === "brand.description" || key === "seo.description" || key === "seo.keywords" ? "sm:col-span-2" : ""}`}>
                {label}
                {key === "brand.description" || key === "seo.description" || key === "seo.keywords" ? (
                  <textarea
                    rows={key === "seo.keywords" ? 3 : 4}
                    value={values[key]}
                    onChange={(event) => setValues((current) => ({ ...current, [key]: event.target.value }))}
                    className="mt-2 w-full resize-y rounded-lg border border-white/15 bg-[#061218] px-3 py-3 text-sm text-white outline-none focus:border-[#f3cc86]"
                  />
                ) : (
                  <input
                    value={values[key]}
                    onChange={(event) => setValues((current) => ({ ...current, [key]: event.target.value }))}
                    className="mt-2 w-full rounded-lg border border-white/15 bg-[#061218] px-3 py-3 text-sm text-white outline-none focus:border-[#f3cc86]"
                  />
                )}
              </label>
            ))}
          </div>
          <div className="mt-6 border-t border-white/10 pt-6">
            <p className="text-sm text-white/75">Logo</p>
            <CloudinaryImageField
              name="brand.logo"
              value={values["brand.logo"]}
              onChange={(logo) => setValues((current) => ({ ...current, "brand.logo": logo }))}
            />
          </div>
          <button type="submit" disabled={saving || loading} className="gold-bg mt-7 inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold disabled:opacity-60">
            <Save size={16} /> {saving ? "Saving…" : "Save branding"}
          </button>
        </section>

        <aside className="rounded-2xl border border-white/10 bg-[#061218] p-5">
          <p className="text-xs text-white/45">Header preview</p>
          <div className="mt-4 flex h-20 items-center rounded-xl border border-white/10 bg-white/[.03] px-4">
            {values["brand.logo"] ? (
              <img src={values["brand.logo"]} alt={values["brand.name"]} className="h-12 max-w-full object-contain" />
            ) : (
              <>
                <span className="gold mr-3 text-2xl">⌃</span>
                <span>
                  <span className="block font-display text-sm">{values["brand.name"]}</span>
                  <span className="mt-1 block text-[7px] tracking-[.25em] text-white/55">{values["brand.tagline"]}</span>
                </span>
              </>
            )}
          </div>
        </aside>
      </form>
    </main>
  );
}
