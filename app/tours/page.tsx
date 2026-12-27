import TourBrowser from "../components/tour-browser";
import { getSiteContent, getTourCategories } from "../lib/site-data";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Mongolia Tours & Travel Packages",
  description:
    "Browse Mongolia tours including Gobi Desert, nomadic, adventure, luxury, Naadam Festival and short trips. Find and book your Mongolia journey.",
  keywords: [
    "Mongolia tours",
    "Mongolia travel packages",
    "Gobi Desert tours",
    "Mongolia holiday",
    "Mongolia adventure tours",
  ],
  alternates: { canonical: "/tours" },
};

export default async function ToursPage({
  searchParams,
}: {
  searchParams: { category?: string };
}) {
  const [categories, content] = await Promise.all([
    getTourCategories(),
    getSiteContent({ "tours.hero.image": "/images/hero-bg.jpg" }),
  ]);
  return (
    <main>
      <section
        className="hero-bg relative flex min-h-[430px] items-end"
        style={{ backgroundImage: `url('${content["tours.hero.image"]}')` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#06141b]/95 via-[#06141b]/65 to-[#06141b]/25" />
        <div className="container-wide relative z-10 pb-14 pt-20 sm:pb-16">
          <p className="gold text-xs font-semibold tracking-[.28em]">YOUR NEXT ADVENTURE</p>
          <h1 className="mt-4 max-w-3xl font-display text-5xl leading-[.98] sm:text-7xl">
            Explore All Tours
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-white/70">
            Find your perfect Mongolia journey. Browse every trip or choose a
            category to narrow your search.
          </p>
        </div>
      </section>

      <section className="container-wide py-12 sm:py-16">
        <TourBrowser
          key={searchParams.category ?? "all"}
          initialCategory={searchParams.category}
          categories={categories}
        />
      </section>
    </main>
  );
}
