"use client";

import { FormEvent, useEffect, useState } from "react";
import { Save } from "lucide-react";
import { CloudinaryImageField } from "../components/resource-manager";
import { getSupabaseBrowserClient } from "../../lib/supabase";

const fields = [
  { key: "home.hero.eyebrow", label: "Eyebrow", placeholder: "DISCOVER MONGOLIA" },
  { key: "home.hero.title", label: "Banner title", placeholder: "Extraordinary Journeys Through Timeless Lands" },
  { key: "home.hero.description", label: "Description", placeholder: "From vast steppes..." },
  { key: "home.hero.primary.label", label: "Primary button text", placeholder: "Explore Our Tours" },
  { key: "home.hero.primary.href", label: "Primary button link", placeholder: "/tours" },
  { key: "home.hero.secondary.label", label: "Secondary button text", placeholder: "Discover Mongolia" },
  { key: "home.hero.secondary.href", label: "Secondary button link", placeholder: "#adventure" },
] as const;

type BannerValues = Record<(typeof fields)[number]["key"], string> & {
  "home.hero.image": string;
};

const defaults: BannerValues = {
  "home.hero.eyebrow": "DISCOVER MONGOLIA",
  "home.hero.title": "Extraordinary Journeys Through Timeless Lands",
  "home.hero.description": "From vast steppes to ancient traditions, Mongolia offers unforgettable experiences for every traveler.",
  "home.hero.image": "/images/2.jpg",
  "home.hero.primary.label": "Explore Our Tours",
  "home.hero.primary.href": "/tours",
  "home.hero.secondary.label": "Discover Mongolia",
  "home.hero.secondary.href": "#adventure",
};

export default function HomeBannerAdminPage() {
  const [values, setValues] = useState<BannerValues>(defaults);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    let active = true;
    async function loadBanner() {
      setLoading(true);
      setError("");
      const keys = [...fields.map(({ key }) => key), "home.hero.image"];
      const { data, error: loadError } = await getSupabaseBrowserClient()
        .from("site_content")
        .select("key, value")
        .in("key", keys);
      if (!active) return;
      if (loadError) {
        setError(loadError.message);
      } else {
        const loaded = { ...defaults };
        for (const row of data ?? []) {
          if (typeof row.key === "string" && row.key in loaded) {
            loaded[row.key as keyof BannerValues] = String(row.value ?? "");
          }
        }
        setValues(loaded);
      }
      setLoading(false);
    }
    void loadBanner();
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
        group_name: "Home",
      }));
      const { error: saveError } = await supabase
        .from("site_content")
        .upsert(rows, { onConflict: "key" });
      if (saveError) throw saveError;
      setNotice("Home banner updated.");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not save the home banner.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="mx-auto max-w-7xl">
      <p className="gold text-xs font-semibold tracking-[.24em]">HOME PAGE</p>
      <h1 className="mt-3 font-display text-4xl sm:text-5xl">Home banner</h1>
      <p className="mt-3 text-sm text-white/55">Edit the top hero image and banner content.</p>

      {error && <p role="alert" className="mt-6 rounded-xl border border-red-400/20 bg-red-400/10 p-4 text-sm text-red-200">{error}</p>}
      {notice && <p role="status" className="mt-6 rounded-xl border border-emerald-400/20 bg-emerald-400/10 p-4 text-sm text-emerald-100">{notice}</p>}

      <form onSubmit={save} className="mt-7 grid items-start gap-7 lg:grid-cols-[minmax(0,1fr)_360px]">
        <section className="rounded-2xl border border-white/10 bg-white/[.03] p-5 sm:p-7">
          <div className="grid gap-5 sm:grid-cols-2">
            {fields.map((field) => (
              <label
                key={field.key}
                className={`block text-sm text-white/75 ${field.key === "home.hero.description" ? "sm:col-span-2" : ""}`}
              >
                {field.label}
                {field.key === "home.hero.description" ? (
                  <textarea
                    rows={4}
                    value={values[field.key]}
                    onChange={(event) => setValues((current) => ({ ...current, [field.key]: event.target.value }))}
                    placeholder={field.placeholder}
                    className="mt-2 w-full resize-y rounded-lg border border-white/15 bg-[#061218] px-3 py-3 text-sm text-white outline-none focus:border-[#f3cc86]"
                  />
                ) : (
                  <input
                    value={values[field.key]}
                    onChange={(event) => setValues((current) => ({ ...current, [field.key]: event.target.value }))}
                    placeholder={field.placeholder}
                    className="mt-2 w-full rounded-lg border border-white/15 bg-[#061218] px-3 py-3 text-sm text-white outline-none focus:border-[#f3cc86]"
                  />
                )}
              </label>
            ))}
          </div>
          <div className="mt-6 border-t border-white/10 pt-6">
            <p className="text-sm text-white/75">Banner image</p>
            <CloudinaryImageField
              name="home.hero.image"
              required
              value={values["home.hero.image"]}
              onChange={(image) => setValues((current) => ({ ...current, "home.hero.image": image }))}
            />
          </div>
          <button
            type="submit"
            disabled={saving || loading}
            className="gold-bg mt-7 inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold disabled:opacity-60"
          >
            <Save size={16} /> {saving ? "Saving…" : "Save banner"}
          </button>
        </section>

        <section className="sticky top-24 overflow-hidden rounded-2xl border border-white/10 bg-[#061218]">
          <div
            className="relative flex min-h-[420px] items-end bg-cover bg-center p-6"
            style={{ backgroundImage: `url('${values["home.hero.image"]}')` }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-[#06141b]/95 via-[#06141b]/55 to-transparent" />
            <div className="relative max-w-xs">
              <p className="gold text-[10px] font-semibold tracking-[.24em]">{values["home.hero.eyebrow"]}</p>
              <h2 className="mt-3 font-display text-3xl leading-none">{values["home.hero.title"]}</h2>
              <p className="mt-4 text-xs leading-5 text-white/70">{values["home.hero.description"]}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                <span className="gold-bg rounded-full px-4 py-2 text-xs font-semibold">{values["home.hero.primary.label"]}</span>
                <span className="rounded-full border border-white/30 px-4 py-2 text-xs">{values["home.hero.secondary.label"]}</span>
              </div>
            </div>
          </div>
          <p className="border-t border-white/10 px-5 py-3 text-xs text-white/45">Live banner preview</p>
        </section>
      </form>
    </main>
  );
}
