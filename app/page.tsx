import Link from "next/link";
import { ArrowRight, Compass, Mail, TentTree } from "lucide-react";
import TourCard from "./components/tour-card";
import ContactForm from "./components/contact-form";
import type { TourCategory } from "./lib/tours";
import { getSiteContent, getTourCategories } from "./lib/site-data";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  return {
    alternates: { canonical: "/" },
  };
}

function CategorySection({ category }: { category: TourCategory }) {
  return (
    <section
      className="section-bg relative min-h-[700px] border-t border-white/10"
      style={{ backgroundImage: `url(${category.bg})` }}
    >
      <div className="section-overlay absolute inset-0" />
      <div className="container-wide relative z-10 flex min-h-[700px] items-center py-20">
        <div className="grid w-full items-center gap-12 lg:grid-cols-[.82fr_1.55fr]">
          <div className="max-w-xl">
            <div className="gold mb-5 flex items-center gap-3 text-xs font-semibold tracking-[.24em]">
              {category.accent === "tent" ? (
                <TentTree size={34} strokeWidth={1.6} />
              ) : (
                <Compass size={34} strokeWidth={1.6} />
              )}
              <span>{category.eyebrow}</span>
            </div>
            <h2 className="max-w-xl font-display text-5xl leading-[.98] sm:text-6xl lg:text-[68px]">
              {category.title}
            </h2>
            <p className="mt-5 font-display text-2xl text-white/90">
              {category.subtitle}
            </p>
            <p className="mt-5 max-w-lg text-base leading-7 text-white/75">
              {category.description}
            </p>
            <Link
              href={`/tours?category=${category.id}`}
              className="gold-bg mt-8 inline-flex items-center gap-3 rounded-full px-6 py-3 text-sm font-semibold transition hover:scale-[1.03]"
            >
              {category.cta} <ArrowRight size={17} />
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-3">
            {category.tours.map((tour) => (
              <TourCard key={tour.title} tour={tour} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default async function Home() {
  const [categories, content] = await Promise.all([
    getTourCategories(),
    getSiteContent({
      "home.hero.eyebrow": "DISCOVER MONGOLIA",
      "home.hero.title": "Extraordinary Journeys Through Timeless Lands",
      "home.hero.description":
        "From vast steppes to ancient traditions, Mongolia offers unforgettable experiences for every traveler.",
      "home.hero.primary.label": "Explore Our Tours",
      "home.hero.primary.href": "/tours",
      "home.hero.secondary.label": "Discover Mongolia",
      "home.hero.secondary.href": "#adventure",
      "home.contact.title": "Start Your Mongolia Journey",
      "home.contact.description":
        "Tell us what you have in mind, and start planning an unforgettable adventure across Mongolia.",
      "home.hero.image": "/images/2.jpg",
    }),
  ]);

  return (
    <main>
      <section
        className="hero-bg relative flex min-h-[760px] items-center"
        style={{ backgroundImage: `url('${content["home.hero.image"]}')` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#06141b]/95 via-[#06141b]/55 to-[#06141b]/10" />
        <div className="container-wide relative z-10 py-24">
          <div className="max-w-3xl">
            <div className="gold mb-6 text-xs font-semibold tracking-[.3em]">
              {content["home.hero.eyebrow"]}
            </div>
            <h1 className="font-display text-6xl leading-[.92] sm:text-7xl lg:text-[88px]">
              {content["home.hero.title"]}
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-white/75">
              {content["home.hero.description"]}
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href={content["home.hero.primary.href"] || "/tours"}
                className="gold-bg rounded-full px-7 py-4 text-sm font-semibold transition hover:scale-[1.03]"
              >
                {content["home.hero.primary.label"] || "Explore Our Tours"}{" "}
                <ArrowRight className="ml-2 inline" size={16} />
              </Link>
              <a
                href={content["home.hero.secondary.href"] || "#adventure"}
                className="flex items-center gap-3 rounded-full border border-white/35 px-6 py-3.5 text-sm backdrop-blur-sm transition hover:border-[#f3cc86]"
              >
                {content["home.hero.secondary.label"] || "Discover Mongolia"}
              </a>
            </div>
          </div>
        </div>
        <div className="absolute bottom-8 right-8 hidden rotate-[-7deg] font-display text-2xl italic text-white/85 lg:block">
          Real People
          <br />
          Real Mongolia
        </div>
      </section>

      {/* <section className="container-wide py-20 sm:py-24">
        <div className="max-w-2xl">
          <p className="gold text-xs font-semibold tracking-[.24em]">
            FIND YOUR JOURNEY
          </p>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl">
            A world of experiences awaits
          </h2>
          <p className="mt-4 text-base leading-7 text-white/60">
            From wide-open wilderness to centuries-old traditions, explore
            Mongolia in a way that feels like your own.
          </p>
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/tours?category=${category.id}`}
              className="rounded-full border border-white/15 px-4 py-2 text-sm text-white/75 transition hover:border-[#f3cc86] hover:text-[#f3cc86]"
            >
              {category.title}
            </Link>
          ))}
        </div>
      </section> */}

      <div id="adventure">
        {categories.map((category) => (
          <CategorySection key={category.id} category={category} />
        ))}
      </div>

      <section
        id="contact"
        className="border-t border-[#d7b46e] bg-[#f3cc86] py-20 text-[#18251f] sm:py-28"
      >
        <div className="container-wide grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <div className="mb-5 flex items-center gap-3 text-xs font-semibold tracking-[.24em] text-[#77551f]">
              <Mail size={28} strokeWidth={1.6} />
              <span>LET'S TALK</span>
            </div>
            <h2 className="max-w-xl font-display text-5xl leading-[.98] text-[#18251f] sm:text-6xl">
              {content["home.contact.title"]}
            </h2>

            <p className="mt-6 max-w-lg text-base leading-7 text-[#52615a]">
              {content["home.contact.description"]}
            </p>
          </div>

          <ContactForm />
        </div>
      </section>
    </main>
  );
}
