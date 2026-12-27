import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  CalendarDays,
  MapPin,
  Mountain,
} from "lucide-react";
import TourDetailTabs from "../../components/tour-detail-tabs";
import TourEnquiry from "../../components/tour-enquiry";
import TourCard from "../../components/tour-card";
import { getTourCategories } from "../../lib/site-data";
import { tourSlug } from "../../lib/tours";

export const dynamic = "force-dynamic";

type TourPageProps = {
  params: { slug: string };
};

async function findTour(slug: string) {
  const categories = await getTourCategories();
  for (const category of categories) {
    const tour = category.tours.find(
      (item) => (item.slug ?? tourSlug(item.title)) === slug,
    );
    if (tour) return { ...tour, category };
  }
  return null;
}

export async function generateMetadata({
  params,
}: TourPageProps): Promise<Metadata> {
  const tour = await findTour(params.slug);
  return {
    title: tour
      ? { absolute: `${tour.title} in Mongolia | Mongolia Travel Highlights` }
      : "Tour not found",
    description: tour
      ? `${tour.title} is a ${tour.days} Mongolia tour in ${tour.category.title}. Discover the itinerary, route, gallery and travel highlights.`
      : "The requested Mongolia tour could not be found.",
    keywords: [
      tour?.title ?? "Mongolia tour",
      `${tour?.title ?? "Mongolia"} tour`,
      `${tour?.category.title ?? "Mongolia"} Mongolia`,
      "Mongolia travel",
      "Mongolia tour package",
    ],
    alternates: tour ? { canonical: `/tours/${params.slug}` } : undefined,
    openGraph: tour
      ? {
          title: `${tour.title} in Mongolia`,
          description: `${tour.days} guided journey in Mongolia. From $${tour.price.toLocaleString("en-US")} USD per person.`,
          url: `https://mongoliatravelhighlights.com/tours/${params.slug}`,
          type: "article",
          images: tour.image ? [{ url: tour.image }] : undefined,
        }
      : undefined,
  };
}

export default async function TourDetailPage({ params }: TourPageProps) {
  const tour = await findTour(params.slug);
  if (!tour) notFound();

  const routeStops = (tour.routeStops ?? []).filter(
    (stop) =>
      stop &&
      typeof stop.name === "string" &&
      stop.name.trim().length > 0 &&
      Array.isArray(stop.coordinates) &&
      Number.isFinite(stop.coordinates[0]) &&
      Number.isFinite(stop.coordinates[1]) &&
      !(stop.coordinates[0] === 0 && stop.coordinates[1] === 0),
  );
  const galleryImages = tour.gallery ?? [];
  const dayCount = Number.parseInt(tour.days, 10);
  const itinerary = Array.from(
    { length: routeStops.length ? dayCount : 0 },
    (_, index) => {
    const stopIndex =
      dayCount === 1
        ? 0
        : Math.round((index * (routeStops.length - 1)) / (dayCount - 1));
    const stop = routeStops[stopIndex];
    const isFirstDay = index === 0;
    const isLastDay = index === dayCount - 1;

    return {
      day: index + 1,
      stop,
      title: isFirstDay
        ? `Departure for ${stop.name}`
        : isLastDay
          ? `Return from ${stop.name}`
          : `Discover ${stop.name}`,
      description:
        isFirstDay && dayCount > 1
          ? `Meet your guide and begin the journey. ${stop.description}`
          : isLastDay && dayCount > 1
            ? `${stop.description} Enjoy a final look at the landscape before the journey concludes.`
            : stop.description,
    };
    },
  );
  const relatedTours = tour.category.tours
    .filter((relatedTour) => relatedTour.title !== tour.title)
    .slice(0, 3);

  return (
    <main>
      <section className="relative isolate flex min-h-[560px] items-end overflow-hidden bg-[#061218] sm:min-h-[620px]">
        <img
          src={tour.image}
          alt={tour.title}
          className="absolute inset-0 -z-20 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-black/10" />
        <div className="container-wide pb-8 pt-16 sm:pb-12">
          <div className="max-w-3xl rounded-2xl bg-[#061218]/45 p-6 shadow-[0_8px_32px_rgba(0,0,0,.18)] sm:p-9">
            <Link
              href="/tours"
              className="mb-7 inline-flex items-center gap-2 text-sm text-white/75 transition hover:text-[#f3cc86]"
            >
              <ArrowLeft size={16} /> All tours
            </Link>
            <p className="gold text-xs font-semibold tracking-[.24em]">
              {tour.category.title}
            </p>
            <h1 className="mt-4 font-display text-4xl leading-[.98] text-white sm:text-6xl">
              {tour.title}
            </h1>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-white">
              <span className="inline-flex items-center gap-2">
                <CalendarDays size={17} className="gold" /> {tour.days}
              </span>
              <span className="inline-flex items-center gap-2">
                <Mountain size={17} className="gold" /> {tour.level}
              </span>
              <span className="inline-flex items-center gap-2">
                <MapPin size={17} className="gold" /> Mongolia
              </span>
            </div>
          </div>
        </div>
      </section>

      <div className="container-wide grid gap-10 py-10 sm:py-14 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="min-w-0">
          <TourDetailTabs
            description={tour.description ?? tour.category.description}
            highlights={tour.highlights ?? tour.category.highlights}
            included={tour.included ?? tour.category.included}
            excluded={tour.excluded ?? tour.category.excluded}
            itinerary={itinerary}
            galleryImages={galleryImages}
            routeStops={routeStops}
          />
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-2xl border border-white/10 bg-[#0b1b22] p-6">
            <p className="text-sm text-white/50">Starting from</p>
            <p className="gold mt-2 text-3xl font-semibold">
              ${tour.price.toLocaleString("en-US")}
              <span className="ml-2 text-sm font-normal text-white/50">
                USD / person
              </span>
            </p>
            <p className="mt-2 text-xs text-white/35">
              Sample price — confirm when booking.
            </p>
            <TourEnquiry
              title={tour.title}
              days={tour.days}
              price={tour.price}
            />
            <div className="mt-6 space-y-4 border-t border-white/10 pt-5 text-sm text-white/65">
              <div className="flex items-center justify-between gap-4">
                <span>Duration</span>
                <span className="text-white">{tour.days}</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span>Difficulty</span>
                <span className="text-white">{tour.level}</span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span>Tour type</span>
                <span className="text-right text-white">
                  {tour.category.title}
                </span>
              </div>
            </div>
          </div>
        </aside>
      </div>

      {relatedTours.length > 0 && (
        <section className="border-t border-white/10 bg-[#0a1a21] py-14 sm:py-20">
          <div className="container-wide">
            <p className="gold text-xs font-semibold tracking-[.24em]">
              KEEP EXPLORING
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl">
              Recommended tours
            </h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {relatedTours.map((relatedTour) => (
                <TourCard
                  key={relatedTour.title}
                  tour={relatedTour}
                  category={tour.category.title}
                />
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
