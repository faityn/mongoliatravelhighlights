"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Menu, X } from "lucide-react";
import { useEffect } from "react";
import { getSupabaseBrowserClient } from "../lib/supabase";

const links = [
  { label: "Home", href: "/" },
  { label: "Tours", href: "/tours" },
  { label: "About Us", href: "/about" },
  { label: "Experiences", href: "/experiences" },
  { label: "Contact Us", href: "/#contact" },
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [brand, setBrand] = useState({
    name: "Mongolia Travel Highlights",
    tagline: "WILD • REAL • TIMELESS",
    logo: "",
  });

  useEffect(() => {
    let active = true;
    void getSupabaseBrowserClient()
      .from("site_content")
      .select("key,value")
      .in("key", ["brand.name", "brand.tagline", "brand.logo"])
      .then(({ data }) => {
        if (!active) return;
        const values = Object.fromEntries(
          (data ?? []).map((item) => [item.key, item.value]),
        );
        setBrand({
          name: values["brand.name"] || "Mongolia Travel Highlights",
          tagline: values["brand.tagline"] || "WILD • REAL • TIMELESS",
          logo: values["brand.logo"] || "",
        });
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#061218]/95 backdrop-blur-md">
      <div className="container-wide flex h-20 items-center justify-between">
        <Link href="/" className="flex items-center gap-3" onClick={() => setMenuOpen(false)}>
          {brand.logo ? (
            <img src={brand.logo} alt={brand.name} className="h-12 max-w-[210px] object-contain" />
          ) : (
            <>
              <span className="gold text-2xl font-semibold">⌃</span>
              <span>
                <span className="block font-display text-xl leading-none tracking-[.14em]">
                  {brand.name}
                </span>
                <span className="mt-1 block text-[8px] tracking-[.34em] text-white/60">
                  {brand.tagline}
                </span>
              </span>
            </>
          )}
        </Link>

        <nav className="hidden items-center gap-8 text-sm text-white/80 lg:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition hover:text-[#f3cc86]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/tours"
          className="gold-bg hidden items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition hover:scale-[1.03] sm:inline-flex"
        >
          Plan Your Trip <ArrowRight size={15} />
        </Link>
        <button
          type="button"
          className="rounded-full border border-white/30 p-2 lg:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {menuOpen && (
        <nav className="border-t border-white/10 bg-[#061218] px-6 py-4 lg:hidden">
          <div className="container-wide flex flex-col gap-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-3 text-sm text-white/80 transition hover:bg-white/5 hover:text-[#f3cc86]"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
