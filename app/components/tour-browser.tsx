"use client";

import { useMemo, useState } from "react";
import TourCard from "./tour-card";
import { categories } from "../lib/tours";
import type { TourCategory } from "../lib/tours";

export default function TourBrowser({
  initialCategory,
  categories: tourCategories = categories,
}: {
  initialCategory?: string;
  categories?: TourCategory[];
}) {
  const allTours = useMemo(
    () =>
      tourCategories.flatMap((category) =>
        category.tours.map((tour) => ({
          ...tour,
          categoryId: category.id,
          categoryTitle: category.title,
        })),
      ),
    [tourCategories],
  );
  const minTourPrice = allTours.length
    ? Math.min(...allTours.map(({ price }) => price))
    : 0;
  const maxTourPrice = allTours.length
    ? Math.max(...allTours.map(({ price }) => price))
    : 0;
  const [selectedCategories, setSelectedCategories] = useState<string[]>(
    tourCategories.some(({ id }) => id === initialCategory) ? [initialCategory!] : [],
  );

  const [minPrice, setMinPrice] = useState(String(minTourPrice));
  const [maxPrice, setMaxPrice] = useState(String(maxTourPrice));
  const numericMinPrice = minPrice === "" ? minTourPrice : Number(minPrice);
  const numericMaxPrice = maxPrice === "" ? maxTourPrice : Number(maxPrice);

  const visibleTours = useMemo(
    () =>
      allTours.filter((tour) => {
        const matchesCategory =
          selectedCategories.length === 0 ||
          selectedCategories.includes(tour.categoryId);
        return (
          matchesCategory &&
          tour.price >= numericMinPrice &&
          tour.price <= numericMaxPrice
        );
      }),
    [allTours, selectedCategories, numericMinPrice, numericMaxPrice],
  );

  function toggleCategory(categoryId: string) {
    setSelectedCategories((selected) =>
      selected.includes(categoryId)
        ? selected.filter((id) => id !== categoryId)
        : [...selected, categoryId],
    );
  }

  function clearFilters() {
    setSelectedCategories([]);
    setMinPrice(String(minTourPrice));
    setMaxPrice(String(maxTourPrice));
  }

  const invalidPriceRange = numericMinPrice > numericMaxPrice;

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[250px_minmax(0,1fr)]">
      <aside className="glass rounded-2xl p-5 lg:sticky lg:top-24">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl">Filters</h2>
          <button
            type="button"
            onClick={clearFilters}
            className="text-xs text-white/55 underline underline-offset-4 transition hover:text-[#f3cc86]"
          >
            Clear all
          </button>
        </div>

        <fieldset className="mt-6">
          <legend className="text-sm font-semibold text-white/85">Category</legend>
          <div className="mt-3 space-y-3">
            {tourCategories.map((category) => (
              <label
                key={category.id}
                className="flex cursor-pointer items-start gap-3 text-sm text-white/65 transition hover:text-white"
              >
                <input
                  type="checkbox"
                  checked={selectedCategories.includes(category.id)}
                  onChange={() => toggleCategory(category.id)}
                  className="mt-0.5 accent-[#f3cc86]"
                />
                <span>{category.title}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset className="mt-7 border-t border-white/10 pt-6">
          <legend className="text-sm font-semibold text-white/85">Price range (USD)</legend>
          <div className="mt-3 grid grid-cols-2 gap-3">
            <label className="text-xs text-white/50">
              Minimum
              <input
                type="number"
                min={minTourPrice}
                max={maxTourPrice}
                value={minPrice}
                onChange={(event) => setMinPrice(event.target.value)}
                className="mt-2 w-full rounded-lg border border-white/15 bg-black/20 px-3 py-2 text-sm text-white outline-none focus:border-[#f3cc86]"
              />
            </label>
            <label className="text-xs text-white/50">
              Maximum
              <input
                type="number"
                min={minTourPrice}
                max={maxTourPrice}
                value={maxPrice}
                onChange={(event) => setMaxPrice(event.target.value)}
                className="mt-2 w-full rounded-lg border border-white/15 bg-black/20 px-3 py-2 text-sm text-white outline-none focus:border-[#f3cc86]"
              />
            </label>
          </div>
          <p className="mt-3 text-xs leading-5 text-white/40">
            Prices shown are examples and can be updated in the tour data.
          </p>
        </fieldset>
      </aside>

      <section aria-live="polite">
        <div className="mb-5 flex items-center justify-between gap-4">
          <p className="text-sm text-white/50">
            Showing <span className="text-white">{invalidPriceRange ? 0 : visibleTours.length}</span>{" "}
            {visibleTours.length === 1 ? "tour" : "tours"}
          </p>
          <p className="text-xs text-white/40">All tours</p>
        </div>

        {invalidPriceRange ? (
          <p className="rounded-xl border border-white/10 bg-white/[.03] p-6 text-sm text-white/65">
            Minimum price cannot be greater than maximum price.
          </p>
        ) : visibleTours.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {visibleTours.map((tour) => (
              <TourCard
                key={`${tour.categoryId}-${tour.slug ?? tour.title}`}
                tour={tour}
                category={tour.categoryTitle}
              />
            ))}
          </div>
        ) : (
          <p className="rounded-xl border border-white/10 bg-white/[.03] p-6 text-sm text-white/65">
            No tours match these filters. Try changing the category or price range.
          </p>
        )}
      </section>
    </div>
  );
}
