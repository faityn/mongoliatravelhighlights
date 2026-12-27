import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getPublishedExperiences, getSiteContent } from "../lib/site-data";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Mongolia Experiences",
  description:
    "Experience nomadic life, horseback riding, eagle culture, Naadam and Mongolia's landscapes with authentic local adventures.",
  keywords: [
    "Mongolia experiences",
    "horseback riding Mongolia",
    "nomadic experience Mongolia",
    "Mongolia cultural tours",
  ],
  alternates: { canonical: "/experiences" },
};

const experiences = [
  {
    title: "Horseback Riding",
    eyebrow: "RIDE THE OPEN STEPPE",
    description:
      "Ride across Mongolia's vast grasslands and rolling valleys, with local guides introducing you to the country's deep connection with horses.",
    image: "/images/Racer Boy.JPG",
    imageAlt: "Mongolian horse rider on the open steppe",
  },
  {
    title: "Camel Riding",
    eyebrow: "CROSS THE GOBI",
    description:
      "Take in the quiet scale of the desert from the back of a Bactrian camel and journey over the golden dunes of the Gobi.",
    image: "/images/Elsen Tasarkhai Sand dune.JPG",
    imageAlt: "Sand dunes in Mongolia",
  },
  {
    title: "Stay in a Traditional Ger",
    eyebrow: "SHARE NOMADIC LIFE",
    description:
      "Experience the warmth of a Mongolian welcome, learn about daily life on the steppe and spend a night in a traditional ger.",
    image: "/images/Sheep breeder.JPG",
    imageAlt: "Mongolian herder with livestock",
  },
  {
    title: "Golden Eagle Experience",
    eyebrow: "MEET A LIVING TRADITION",
    description:
      "Learn about the relationship between Kazakh eagle hunters and their golden eagles, a remarkable tradition passed down through generations.",
    image: "/images/4-slide-mogolia-golden-eagle-festival-pano.jpg",
    imageAlt: "Golden eagle festival in Mongolia",
  },
  {
    title: "Naadam Festival",
    eyebrow: "CELEBRATE MONGOLIAN CULTURE",
    description:
      "Feel the excitement of Mongolia's national celebration, with traditional wrestling, horse racing and archery at its heart.",
    image: "/images/6-slide-mogolia-golden-eagle-festival-competition-pano.jpg",
    imageAlt: "A traditional Mongolian festival competition",
  },
  {
    title: "Traditional Archery",
    eyebrow: "AIM WITH THE LOCALS",
    description:
      "Discover the skill, focus and heritage behind Mongolian archery, one of the country's celebrated traditional sports.",
    image: "/images/Terelji Bow.jpg",
    imageAlt: "Traditional Mongolian bow",
  },
];

export default async function ExperiencesPage() {
  const [visibleExperiences, content] = await Promise.all([
    getPublishedExperiences(experiences),
    getSiteContent({
      "experiences.hero.title": "Do more than just see Mongolia",
      "experiences.hero.description":
        "Ride across the steppe, meet nomadic families and discover the traditions that make a journey here unforgettable.",
      "experiences.section.title": "Unforgettable things to do",
      "experiences.section.description":
        "From a ride through open country to a night in a family ger, make space for the moments that bring Mongolia to life.",
      "experiences.hero.image": "/images/hero-detail.jpg",
    }),
  ]);

  return (
    <main>
      <section
        className="hero-bg relative flex min-h-[480px] items-end"
        style={{ backgroundImage: `url('${content["experiences.hero.image"]}')` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#06141b]/90 via-[#06141b]/55 to-[#06141b]/20" />
        <div className="container-wide relative z-10 pb-16 pt-20 sm:pb-20">
          <p className="gold text-xs font-semibold tracking-[.28em]">EXPERIENCE MONGOLIA</p>
          <h1 className="mt-4 max-w-3xl font-display text-5xl leading-[.98] sm:text-7xl">
            {content["experiences.hero.title"]}
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-white/70">
            {content["experiences.hero.description"]}
          </p>
        </div>
      </section>

      <section className="container-wide py-16 sm:py-20">
        <div className="mb-10 max-w-2xl">
          <p className="gold text-xs font-semibold tracking-[.24em]">MAKE IT YOURS</p>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl">
            {content["experiences.section.title"]}
          </h2>
          <p className="mt-4 text-base leading-7 text-white/60">
            {content["experiences.section.description"]}
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {visibleExperiences.map((experience) => (
            <article
              key={experience.title}
              className="group relative min-h-[430px] overflow-hidden rounded-2xl border border-white/10"
            >
              <img
                src={experience.image}
                alt={experience.imageAlt}
                className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#061218] via-[#061218]/35 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                <p className="gold text-[10px] font-semibold tracking-[.2em]">
                  {experience.eyebrow}
                </p>
                <h3 className="mt-3 font-display text-3xl">{experience.title}</h3>
                <p className="mt-2 max-w-md text-sm leading-6 text-white/65">
                  {experience.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t border-white/10 bg-[#0a1b22] py-14 sm:py-16">
        <div className="container-wide flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="gold text-xs font-semibold tracking-[.24em]">READY TO EXPLORE?</p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl">
              Find a tour that brings it all together
            </h2>
          </div>
          <Link
            href="/tours"
            className="gold-bg inline-flex shrink-0 items-center gap-3 rounded-full px-6 py-3 text-sm font-semibold transition hover:scale-[1.03]"
          >
            Browse all tours <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </main>
  );
}
