"use client";

import { useState } from "react";
import { Check, Clock3 } from "lucide-react";
import TourGallery from "./tour-gallery";
import TourRouteMap from "./tour-route-map";
import type { TourStop } from "../lib/tours";

type ItineraryDay = {
  day: number;
  stop: TourStop;
  title: string;
  description: string;
};

type TabId = "overview" | "itinerary" | "gallery" | "route";

const tabs: { id: TabId; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "itinerary", label: "Itinerary" },
  { id: "gallery", label: "Gallery" },
  { id: "route", label: "Route map" },
];

export default function TourDetailTabs({
  description,
  highlights,
  included,
  excluded,
  itinerary,
  galleryImages,
  routeStops,
}: {
  description: string;
  highlights: string[];
  included: string[];
  excluded: string[];
  itinerary: ItineraryDay[];
  galleryImages: { image: string; name: string }[];
  routeStops: TourStop[];
}) {
  const [activeTab, setActiveTab] = useState<TabId>("overview");

  return (
    <div>
      <div
        role="tablist"
        aria-label="Tour details"
        className="flex gap-2 overflow-x-auto border-b border-white/10"
      >
        {tabs.map((tab) => (
          <button
            key={tab.id}
            id={`tour-tab-${tab.id}`}
            type="button"
            role="tab"
            aria-selected={activeTab === tab.id}
            aria-controls={`tour-panel-${tab.id}`}
            onClick={() => setActiveTab(tab.id)}
            className={`shrink-0 border-b-2 px-4 py-3 text-sm transition ${
              activeTab === tab.id
                ? "border-[#f3cc86] text-[#f3cc86]"
                : "border-transparent text-white/55 hover:text-white"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div
        id={`tour-panel-${activeTab}`}
        role="tabpanel"
        aria-labelledby={`tour-tab-${activeTab}`}
        className="pt-8"
      >
        {activeTab === "overview" && (
          <section>
            <p className="gold text-xs font-semibold tracking-[.22em]">THE JOURNEY</p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl">About this tour</h2>
            <p className="mt-5 max-w-3xl text-base leading-8 text-white/65">
              {description}
            </p>
            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              {highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-3 text-sm leading-6 text-white/75"
                >
                  <Check size={17} className="gold mt-1 shrink-0" />
                  {highlight}
                </li>
              ))}
            </ul>
            <div className="mt-14 border-t border-white/10 pt-10">
              <p className="gold text-xs font-semibold tracking-[.22em]">GOOD TO KNOW</p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl">
                What your tour includes
              </h2>
              <div className="mt-7 grid gap-5 md:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-white/[.03] p-6">
                  <h3 className="flex items-center gap-2 font-semibold text-white">
                    <Check size={18} className="gold" />
                    Included
                  </h3>
                  <ul className="mt-5 space-y-3">
                    {included.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm leading-6 text-white/65"
                      >
                        <Check size={15} className="gold mt-1 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[.03] p-6">
                  <h3 className="flex items-center gap-2 font-semibold text-white">
                    <span className="text-white/50">×</span>
                    Not included
                  </h3>
                  <ul className="mt-5 space-y-3">
                    {excluded.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm leading-6 text-white/65"
                      >
                        <span className="mt-0.5 shrink-0 text-white/45">×</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <p className="mt-4 text-xs leading-5 text-white/40">
                Inclusions may vary by departure and package. Please confirm the
                final list with us before booking.
              </p>
            </div>
          </section>
        )}

        {activeTab === "itinerary" && (
          <section>
            <p className="gold text-xs font-semibold tracking-[.22em]">DAY BY DAY</p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl">
              Suggested itinerary
            </h2>
            <p className="mt-3 text-sm text-white/45">
              A sample plan to help you imagine the journey. The final schedule
              may vary with season and local conditions.
            </p>
            {itinerary.length > 0 ? (
              <ol className="mt-8">
                {itinerary.map((day, index) => (
                  <li
                    key={day.day}
                    className="relative grid grid-cols-[44px_1fr] gap-4 pb-8 last:pb-0"
                  >
                    {index < itinerary.length - 1 && (
                      <span className="absolute bottom-0 left-[21px] top-10 w-px bg-white/15" />
                    )}
                    <span className="relative z-10 grid h-11 w-11 place-items-center rounded-full border border-[#f3cc86]/40 bg-[#10212a] text-xs font-semibold text-[#f3cc86]">
                      {String(day.day).padStart(2, "0")}
                    </span>
                    <div className="rounded-xl border border-white/10 bg-white/[.03] p-5">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-white/45">
                        <Clock3 size={14} />
                        DAY {day.day}
                        <span aria-hidden="true">·</span>
                        <span>{day.stop.name}</span>
                      </div>
                      <h3 className="mt-2 font-display text-xl sm:text-2xl">
                        {day.title}
                      </h3>
                      <p className="mt-2 text-sm leading-6 text-white/60">
                        {day.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            ) : (
              <p className="mt-8 rounded-xl border border-white/10 bg-white/[.03] p-6 text-sm text-white/50">
                No itinerary stops have been added.
              </p>
            )}
          </section>
        )}

        {activeTab === "gallery" && (
          <section>
            <p className="gold text-xs font-semibold tracking-[.22em]">ALONG THE WAY</p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl">
              Destination gallery
            </h2>
            <TourGallery images={galleryImages} />
          </section>
        )}

        {activeTab === "route" && (
          <section>
            <p className="gold text-xs font-semibold tracking-[.22em]">THE ROUTE</p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl">
              Follow the journey
            </h2>
            <p className="mt-3 text-sm leading-6 text-white/50">
              OpenStreetMap route overview. Numbered markers show the itinerary
              stops; the line is illustrative and actual travel routes may vary.
            </p>
            {routeStops.length > 0 ? (
              <>
                <div className="mt-6 overflow-hidden rounded-2xl border border-white/10">
                  <TourRouteMap stops={routeStops} />
                </div>
                <ol className="mt-5 grid gap-3 sm:grid-cols-2">
                  {routeStops.map((stop, index) => (
                    <li
                      key={`${stop.name}-${index}`}
                      className="flex items-center gap-3 text-sm text-white/70"
                    >
                      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#f3cc86] text-xs font-semibold text-[#182017]">
                        {index + 1}
                      </span>
                      {stop.name}
                    </li>
                  ))}
                </ol>
              </>
            ) : (
              <p className="mt-6 rounded-xl border border-white/10 bg-white/[.03] p-6 text-sm text-white/50">
                No route stops have been added.
              </p>
            )}
          </section>
        )}

      </div>
    </div>
  );
}
