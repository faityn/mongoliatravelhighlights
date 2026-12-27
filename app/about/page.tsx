import Link from "next/link";
import { ArrowRight, Compass, HeartHandshake, Mountain } from "lucide-react";
import { getSiteContent } from "../lib/site-data";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "About Mongolia Travel Highlights",
  description:
    "Learn about our local Mongolia travel team and discover thoughtfully guided journeys rooted in culture, adventure and responsible tourism.",
  keywords: [
    "Mongolia tour company",
    "local Mongolia travel agency",
    "Mongolia guided tours",
  ],
  alternates: { canonical: "/about" },
};

const values = [
  {
    icon: <Compass size={23} />,
    title: "Journeys with purpose",
    description:
      "We create thoughtful itineraries that bring you beyond the familiar and into the heart of Mongolia.",
  },
  {
    icon: <HeartHandshake size={23} />,
    title: "Rooted in local connection",
    description:
      "Our experiences celebrate the people, customs and hospitality that make Mongolia unforgettable.",
  },
  {
    icon: <Mountain size={23} />,
    title: "Nature, treated with care",
    description:
      "We believe the wild places we explore deserve respect, care and a lasting commitment to protect them.",
  },
];

export default async function AboutPage() {
  const content = await getSiteContent({
    "about.hero.title": "Mongolia is more than a destination",
    "about.hero.description":
      "It is a feeling of space, a welcome at the ger door and a connection to a land that stays with you long after the journey ends.",
    "about.story.title": "Made for the curious, guided by local roots",
    "about.story.description":
      "We bring travelers closer to Mongolia's extraordinary landscapes and living culture through carefully designed journeys. From the first step on the open steppe to sharing stories with local families, we want every moment to feel genuine, considered and personal.",
    "about.hero.image": "/images/nomadic-life4.jpg",
    "about.story.image":
      "/images/1-slide-mongolia-traditional-clothing-musicians-yurts-pano.jpg",
  });

  return (
    <main>
      <section
        className="hero-bg relative flex min-h-[560px] items-end"
        style={{ backgroundImage: `url('${content["about.hero.image"]}')` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#06141b]/90 via-[#06141b]/55 to-[#06141b]/20" />
        <div className="container-wide relative z-10 max-w-none pb-16 pt-24 sm:pb-20">
          <p className="gold text-xs font-semibold tracking-[.28em]">ABOUT US</p>
          <h1 className="mt-4 max-w-3xl font-display text-5xl leading-[.98] sm:text-7xl">
            {content["about.hero.title"]}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/75">
            {content["about.hero.description"]}
          </p>
        </div>
      </section>

      <section className="container-wide grid gap-12 py-16 sm:py-24 lg:grid-cols-[1fr_1fr] lg:items-center">
        <div>
          <p className="gold text-xs font-semibold tracking-[.24em]">OUR STORY</p>
          <h2 className="mt-4 font-display text-4xl leading-tight sm:text-5xl">
            {content["about.story.title"]}
          </h2>
          <p className="mt-6 text-base leading-7 text-white/65">
            {content["about.story.description"]}
          </p>
          <Link
            href="/tours"
            className="gold-bg mt-8 inline-flex items-center gap-3 rounded-full px-6 py-3 text-sm font-semibold transition hover:scale-[1.03]"
          >
            Find your journey <ArrowRight size={16} />
          </Link>
        </div>
        <div className="relative min-h-[360px] overflow-hidden rounded-2xl border border-white/10">
          <img
            src={content["about.story.image"]}
            alt="Mongolian musicians in traditional clothing"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#061218]/65 to-transparent" />
          <p className="absolute bottom-6 left-6 font-display text-2xl">
            Wild. Real. Timeless.
          </p>
        </div>
      </section>

      <section className="border-y border-white/10 bg-[#0a1b22] py-16 sm:py-20">
        <div className="container-wide">
          <div className="max-w-2xl">
            <p className="gold text-xs font-semibold tracking-[.24em]">WHAT GUIDES US</p>
            <h2 className="mt-4 font-display text-4xl sm:text-5xl">
              Travel that leaves a lasting impression
            </h2>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {values.map((value) => (
              <article
                key={value.title}
                className="rounded-2xl border border-white/10 bg-white/[.03] p-6"
              >
                <div className="gold">{value.icon}</div>
                <h3 className="mt-5 font-display text-2xl">{value.title}</h3>
                <p className="mt-3 text-sm leading-6 text-white/55">
                  {value.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
