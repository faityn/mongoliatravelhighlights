import Link from "next/link";
import type { Tour } from "../lib/tours";
import { tourSlug } from "../lib/tours";

export default function TourCard({
  tour,
  category,
}: {
  tour: Tour;
  category?: string;
}) {
  return (
    <Link
      href={`/tours/${tour.slug ?? tourSlug(tour.title)}`}
      className="group relative block min-h-[285px] overflow-hidden rounded-xl border border-white/15 bg-black/20 shadow-glass transition duration-500 hover:-translate-y-1 hover:border-white/40"
    >
      <img
        src={tour.image}
        alt={tour.title}
        className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
      />
      <div className="card-overlay absolute inset-0" />
      <div className="absolute inset-x-0 bottom-0 p-5">
        {category && (
          <p className="gold mb-2 text-[10px] font-semibold uppercase tracking-[.18em]">
            {category}
          </p>
        )}
        <h3 className="font-display text-[23px] leading-tight">{tour.title}</h3>
        <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
          <span className="text-xs uppercase tracking-[.12em] text-white/75">
            {tour.days}
          </span>
          <p className="gold text-lg font-semibold">
            From ${tour.price.toLocaleString("en-US")}{" "}
            <span className="text-xs font-normal text-white/65">USD / person</span>
          </p>
        </div>
      </div>
    </Link>
  );
}
