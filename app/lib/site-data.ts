import {
  categories as staticCategories,
  type Tour,
  type TourCategory,
} from "./tours";
import { getSupabaseServerClient } from "./supabase";

type CategoryRow = Omit<TourCategory, "tours" | "routeStops"> & {
  published: boolean;
  sort_order: number;
};

type TourRow = Omit<
  Tour,
  "routeStops" | "highlights" | "included" | "excluded" | "gallery"
> & {
  id: string;
  slug: string;
  category_id: string;
  highlights: string[];
  included: string[];
  excluded: string[];
  route_stops: Tour["routeStops"] | null;
  gallery: Tour["gallery"] | null;
  published: boolean;
  sort_order: number;
};

export type Experience = {
  id?: string;
  title: string;
  eyebrow: string;
  description: string;
  image: string;
  imageAlt: string;
  sort_order?: number;
  published?: boolean;
};

export async function getTourCategories(): Promise<TourCategory[]> {
  const supabase = getSupabaseServerClient();
  if (!supabase) return staticCategories;

  let categoryRows: CategoryRow[] | null = null;
  let tourRows: TourRow[] | null = null;

  try {
    const [categoryResult, tourResult] = await Promise.all([
      supabase
        .from("tour_categories")
        .select("*")
        .eq("published", true)
        .order("sort_order"),
      supabase.from("tours").select("*").eq("published", true).order("sort_order"),
    ]);

    if (categoryResult.error || tourResult.error) {
      console.error(
        "Could not load Supabase tour data:",
        categoryResult.error?.message ?? tourResult.error?.message,
      );
      return staticCategories;
    }

    categoryRows = (categoryResult.data ?? []) as CategoryRow[];
    tourRows = (tourResult.data ?? []) as TourRow[];
  } catch (error) {
    console.error("Could not load Supabase tour data:", error);
    return staticCategories;
  }

  if (!categoryRows.length) return staticCategories;

  return categoryRows.map((category) => {
    const staticCategory = staticCategories.find(({ id }) => id === category.id);
    return {
      ...category,
      routeStops: staticCategory?.routeStops ?? [],
      highlights: staticCategory?.highlights ?? [],
      included: staticCategory?.included ?? [],
      excluded: staticCategory?.excluded ?? [],
      tours: ((tourRows ?? []) as TourRow[])
        .filter((tour) => tour.category_id === category.id)
        .map((tour) => {
          const fallback = staticCategory?.tours.find(
            (item) => item.title === tour.title,
          );
          return {
            slug: tour.slug,
            title: tour.title,
            days: tour.days,
            level: tour.level,
            image: tour.image,
            price: Number(tour.price),
            description: tour.description || category.description,
            highlights:
              tour.highlights?.length
                ? tour.highlights
                : staticCategory?.highlights ?? [],
            included:
              tour.included?.length
                ? tour.included
                : staticCategory?.included ?? [],
            excluded:
              tour.excluded?.length
                ? tour.excluded
                : staticCategory?.excluded ?? [],
            routeStops:
              tour.route_stops?.length
                ? tour.route_stops
                : [],
            gallery: tour.gallery ?? [],
          };
        }),
    };
  });
}

export async function getPublishedExperiences(
  fallback: Experience[],
): Promise<Experience[]> {
  const supabase = getSupabaseServerClient();
  if (!supabase) return fallback;

  try {
    const { data, error } = await supabase
      .from("experiences")
      .select("id, title, eyebrow, description, image, image_alt, sort_order, published")
      .eq("published", true)
      .order("sort_order");

    if (error) {
      console.error("Could not load Supabase experiences:", error.message);
      return fallback;
    }
    if (!data?.length) return fallback;

    return data.map(
      ({ image_alt: imageAlt, ...experience }) =>
        ({ ...experience, imageAlt }) as Experience,
    );
  } catch (error) {
    console.error("Could not load Supabase experiences:", error);
    return fallback;
  }
}

export async function getSiteContent(
  fallback: Record<string, string>,
): Promise<Record<string, string>> {
  const supabase = getSupabaseServerClient();
  if (!supabase) return fallback;

  try {
    const { data, error } = await supabase
      .from("site_content")
      .select("key, value");

    if (error) {
      console.error("Could not load Supabase site content:", error.message);
      return fallback;
    }
    return {
      ...fallback,
      ...Object.fromEntries((data ?? []).map(({ key, value }) => [key, value])),
    };
  } catch (error) {
    console.error("Could not load Supabase site content:", error);
    return fallback;
  }
}
