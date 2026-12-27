import Link from "next/link";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { useEffect, useState } from "react";
import { getSupabaseBrowserClient } from "../lib/supabase";

const links = [
  { label: "Home", href: "/" },
  { label: "Tours", href: "/tours" },
  { label: "About Us", href: "/about" },
  { label: "Experiences", href: "/experiences" },
];

export default function SiteFooter() {
  const [brand, setBrand] = useState({
    name: "Mongolia Travel Highlights",
    logo: "",
    description: "Discover Mongolia's vast landscapes and living traditions with us.",
    phone: "+976 0000 0000",
    email: "info@mongoliatravelhighlights.com",
    location: "Ulaanbaatar, Mongolia",
  });

  useEffect(() => {
    let active = true;
    void getSupabaseBrowserClient()
      .from("site_content")
      .select("key,value")
      .in("key", ["brand.name", "brand.logo", "brand.description", "brand.phone", "brand.email", "brand.location"])
      .then(({ data }) => {
        if (!active) return;
        const values = Object.fromEntries((data ?? []).map((item) => [item.key, item.value]));
        setBrand({
          name: values["brand.name"] || "Mongolia Travel Highlights",
          logo: values["brand.logo"] || "",
          description: values["brand.description"] || "Discover Mongolia's vast landscapes and living traditions with us.",
          phone: values["brand.phone"] || "+976 0000 0000",
          email: values["brand.email"] || "info@mongoliatravelhighlights.com",
          location: values["brand.location"] || "Ulaanbaatar, Mongolia",
        });
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <footer className="border-t border-white/10 bg-[#061218]">
      <div className="container-wide py-12 sm:py-14">
        <div className="grid gap-10 border-b border-white/10 pb-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr] lg:gap-16">
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              {brand.logo ? (
                <img src={brand.logo} alt={brand.name} className="h-12 max-w-[220px] object-contain" />
              ) : (
                <>
                  <span className="gold font-display text-3xl">⌃</span>
                  <span className="font-display text-xl tracking-[.15em]">{brand.name}</span>
                </>
              )}
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-6 text-white/55">
              {brand.description}
            </p>
            <Link
              href="/tours"
              className="gold mt-5 inline-flex items-center gap-2 text-sm font-semibold transition hover:text-white"
            >
              Plan your journey <ArrowRight size={16} />
            </Link>
          </div>

          <div>
            <h2 className="text-xs font-semibold tracking-[.2em] text-white/85">
              EXPLORE
            </h2>
            <ul className="mt-5 space-y-3 text-sm text-white/55">
              {links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="transition hover:text-[#f3cc86]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold tracking-[.2em] text-white/85">
              GET IN TOUCH
            </h2>
            <ul className="mt-5 space-y-4 text-sm text-white/55">
              <li>
                <a
                  href={`tel:${brand.phone.replace(/\s/g, "")}`}
                  className="inline-flex items-center gap-3 transition hover:text-[#f3cc86]"
                >
                  <Phone size={16} className="gold" />
                  {brand.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${brand.email}`}
                  className="inline-flex items-center gap-3 transition hover:text-[#f3cc86]"
                >
                  <Mail size={16} className="gold" />
                  {brand.email}
                </a>
              </li>
              <li className="inline-flex items-center gap-3">
                <MapPin size={16} className="gold" />
                {brand.location}
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-6 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {brand.name}. All rights reserved.</p>
          <p>Made for extraordinary journeys.</p>
        </div>
      </div>
    </footer>
  );
}
