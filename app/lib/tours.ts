export type Tour = {
  slug?: string;
  title: string;
  days: string;
  level: string;
  image: string;
  price: number;
  description?: string;
  highlights?: string[];
  included?: string[];
  excluded?: string[];
  routeStops?: TourStop[];
  gallery?: TourGalleryImage[];
};

export type TourGalleryImage = {
  image: string;
  name: string;
};

export type TourStop = {
  name: string;
  coordinates: [number, number];
  description: string;
  image: string;
};

export type TourCategory = {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  description: string;
  cta: string;
  bg: string;
  accent: string;
  highlights: string[];
  included: string[];
  excluded: string[];
  routeStops: TourStop[];
  tours: Tour[];
};

export const categories: TourCategory[] = [
  {
    id: "adventure",
    eyebrow: "GO BEYOND THE ORDINARY",
    title: "Adventure & Expeditions",
    subtitle: "Wild landscapes. Real adventure.",
    description:
      "Track through rugged mountains, cross remote valleys and challenge yourself across Mongolia's untouched wilderness.",
    cta: "Explore Adventures",
    bg: "/images/adventure-bg.jpg",
    accent: "mountains",
    highlights: [
      "Trek through Mongolia's dramatic mountain scenery",
      "Travel with experienced local guides",
      "Enjoy remote camps beneath wide-open skies",
    ],
    included: [
      "English-speaking local guide",
      "Private ground transportation during the itinerary",
      "Accommodation in local guest camps and ger camps",
      "Meals listed in the final itinerary",
      "National park and protected-area entry fees",
    ],
    excluded: [
      "International flights to and from Mongolia",
      "Travel insurance and personal expenses",
      "Meals and drinks not listed in the itinerary",
      "Tips for guides and drivers",
      "Optional activities not listed in the itinerary",
    ],
    routeStops: [
      { name: "Ulaanbaatar", coordinates: [47.9184, 106.9177], description: "Meet your guide and prepare for the journey west.", image: "/images/2.jpg" },
      { name: "Ölgii", coordinates: [48.9683, 89.9625], description: "Discover western Mongolia and meet local Kazakh communities.", image: "/images/adventure-1.jpg" },
      { name: "Altai Tavan Bogd", coordinates: [49.1500, 88.0000], description: "Explore the high mountains, glaciers and alpine valleys of the Altai.", image: "/images/adventure-2.jpg" },
      { name: "Potanin Glacier", coordinates: [49.1800, 87.8700], description: "Spend time among the spectacular glacial landscapes of the national park.", image: "/images/adventure-3.jpg" },
      { name: "Ölgii", coordinates: [48.9683, 89.9625], description: "Return to town and enjoy a final evening in western Mongolia.", image: "/images/adventure-1.jpg" },
    ],
    tours: [
      { title: "Altai Mountain Trekking", days: "7 Days", level: "Moderate", image: "/images/adventure-1.jpg", price: 1450 },
      { title: "Horseback Expedition", days: "6 Days", level: "Moderate", image: "/images/adventure-2.jpg", price: 1250 },
      { title: "Winter Adventure", days: "8 Days", level: "Challenging", image: "/images/adventure-3.jpg", price: 1850 },
    ],
  },
  {
    id: "nomadic",
    eyebrow: "LIVE THE AUTHENTIC WAY",
    title: "Nomadic Experiences",
    subtitle: "A life beyond the ordinary.",
    description:
      "Stay with local nomadic families, learn their traditions, taste authentic food and experience Mongolia's legendary hospitality.",
    cta: "Explore Nomadic Tours",
    bg: "/images/nomadic-bg.jpg",
    accent: "tent",
    highlights: [
      "Stay with welcoming nomadic families",
      "Learn about traditional herding and daily life",
      "Share local food and stories in a family ger",
    ],
    included: [
      "English-speaking local guide",
      "Round-trip ground transportation from Ulaanbaatar",
      "Family ger and local guest camp accommodation",
      "Meals listed in the final itinerary",
      "Activities described in the itinerary",
    ],
    excluded: [
      "International flights to and from Mongolia",
      "Travel insurance and personal expenses",
      "Meals and drinks not listed in the itinerary",
      "Tips for guides and host families",
      "Optional horse riding unless specified",
    ],
    routeStops: [
      { name: "Ulaanbaatar", coordinates: [47.9184, 106.9177], description: "Meet your host guide before travelling out to the countryside.", image: "/images/2.jpg" },
      { name: "Khustai National Park", coordinates: [47.6833, 103.7667], description: "Explore open steppe country and look for the takhi, Mongolia's wild horse.", image: "/images/short-3.jpg" },
      { name: "Nomadic Family Camp", coordinates: [47.2000, 102.8000], description: "Meet a local family, settle into a ger and experience a day on the steppe.", image: "/images/nomadic-1.jpg" },
      { name: "Kharkhorin", coordinates: [47.1975, 102.8238], description: "Visit the historic heartland of the Mongol Empire and nearby Erdene Zuu Monastery.", image: "/images/nomadic-2.jpg" },
      { name: "Ulaanbaatar", coordinates: [47.9184, 106.9177], description: "Return to the capital with time to reflect on your countryside stay.", image: "/images/2.jpg" },
    ],
    tours: [
      { title: "Family Stay in Ger", days: "3 Days", level: "Easy", image: "/images/nomadic-1.jpg", price: 650 },
      { title: "Traditional Lifestyle", days: "5 Days", level: "Easy", image: "/images/nomadic-2.jpg", price: 950 },
      { title: "Meet the Nomads", days: "4 Days", level: "Easy", image: "/images/nomadic-3.JPG", price: 800 },
    ],
  },
  {
    id: "gobi",
    eyebrow: "A LAND OF ENDLESS HORIZONS",
    title: "Gobi Desert Tours",
    subtitle: "Silence. Space. Wonder.",
    description:
      "Explore the towering sand dunes, dramatic rock formations and ancient fossils of the legendary Gobi Desert.",
    cta: "Explore Gobi Tours",
    bg: "/images/gobi-bg.jpg",
    accent: "desert",
    highlights: [
      "Walk among the towering Khongor sand dunes",
      "Explore dramatic canyons and desert valleys",
      "Discover the fossil-rich Flaming Cliffs at Bayanzag",
    ],
    included: [
      "English-speaking local guide",
      "Private 4WD transportation during the itinerary",
      "Ger camp and local guest camp accommodation",
      "Meals listed in the final itinerary",
      "National park and site entry fees",
    ],
    excluded: [
      "International flights to and from Mongolia",
      "Travel insurance and personal expenses",
      "Meals and drinks not listed in the itinerary",
      "Tips for guides and drivers",
      "Optional camel riding unless specified",
    ],
    routeStops: [
      { name: "Ulaanbaatar", coordinates: [47.9184, 106.9177], description: "Begin your journey south from the capital into the open Gobi.", image: "/images/2.jpg" },
      { name: "Baga Gazriin Chuluu", coordinates: [46.0000, 105.8000], description: "Explore striking granite formations rising from the steppe.", image: "/images/Entrance-to-canyon-in-Baga-Gazriin-Chuluu.jpg" },
      { name: "Yolyn Am", coordinates: [43.5000, 104.0000], description: "Walk through a dramatic gorge in the Gurvan Saikhan Mountains.", image: "/images/gobi-2.jpg" },
      { name: "Khongor Sand Dunes", coordinates: [43.8000, 102.1000], description: "Take in the vast dunes and sweeping desert views.", image: "/images/gobi-1.jpg" },
      { name: "Bayanzag (Flaming Cliffs)", coordinates: [44.1667, 103.7000], description: "See the famous red cliffs and learn about the region's dinosaur discoveries.", image: "/images/Flaming Cliffs and Bayanzag.jpg" },
      { name: "Ulaanbaatar", coordinates: [47.9184, 106.9177], description: "Travel back north to Ulaanbaatar.", image: "/images/2.jpg" },
    ],
    tours: [
      { title: "Khongor Sand Dunes", days: "4 Days", level: "Moderate", image: "/images/gobi-1.jpg", price: 1050 },
      { title: "Yolyn Am Canyon", days: "5 Days", level: "Moderate", image: "/images/gobi-2.jpg", price: 1250 },
      { title: "Flaming Cliffs", days: "3 Days", level: "Easy", image: "/images/gobi-3.jpg", price: 850 },
    ],
  },
  {
    id: "luxury",
    eyebrow: "RELAX IN EXTRAORDINARY PLACES",
    title: "Luxury & Wellness",
    subtitle: "Mongolia, beautifully reimagined.",
    description:
      "Indulge in unique stays, private experiences and rejuvenating wellness retreats in Mongolia's most breathtaking locations.",
    cta: "Explore Luxury Tours",
    bg: "/images/luxury-bg.jpg",
    accent: "wellness",
    highlights: [
      "Stay in handpicked ger camps and boutique lodges",
      "Enjoy a private, unhurried pace through Mongolia",
      "Balance restorative wellness with time outdoors",
    ],
    included: [
      "Private English-speaking guide",
      "Private transportation during the itinerary",
      "Selected premium ger camp or lodge accommodation",
      "Meals listed in the final itinerary",
      "Activities and wellness sessions specified in the itinerary",
    ],
    excluded: [
      "International flights to and from Mongolia",
      "Travel insurance and personal expenses",
      "Meals and drinks not listed in the itinerary",
      "Spa treatments not listed in the itinerary",
      "Tips for guides and camp staff",
    ],
    routeStops: [
      { name: "Ulaanbaatar", coordinates: [47.9184, 106.9177], description: "Arrive and settle in with a private welcome in the capital.", image: "/images/2.jpg" },
      { name: "Gorkhi-Terelj National Park", coordinates: [47.9833, 107.4667], description: "Unwind among granite formations, river valleys and open grassland.", image: "/images/luxury-1.jpg" },
      { name: "Luxury Ger Camp", coordinates: [48.0000, 107.5500], description: "Enjoy a peaceful camp stay with time for local cuisine and wellness.", image: "/images/luxury-2.jpg" },
      { name: "Ulaanbaatar", coordinates: [47.9184, 106.9177], description: "Return to the capital for a final evening and departure.", image: "/images/luxury-3.JPG" },
    ],
    tours: [
      { title: "Luxury Ger Camps", days: "4 Days", level: "Easy", image: "/images/luxury-1.jpg", price: 1950 },
      { title: "Wellness Retreat", days: "6 Days", level: "Easy", image: "/images/luxury-2.jpg", price: 2250 },
      { title: "Private Journey", days: "7 Days", level: "Moderate", image: "/images/luxury-3.JPG", price: 2850 },
    ],
  },
  {
    id: "naadam",
    eyebrow: "MONGOLIA'S GREATEST CELEBRATION",
    title: "Naadam Festival Tours",
    subtitle: "Tradition, culture & unforgettable spectacle.",
    description:
      "Witness the legendary Naadam Festival — where wrestling, horse racing and archery come together in a spectacular display of Mongolian heritage.",
    cta: "Explore Naadam Tours",
    bg: "/images/naadam-bg.jpg",
    accent: "festival",
    highlights: [
      "Experience the energy of Mongolia's Naadam celebrations",
      "Watch traditional wrestling, archery and horse racing",
      "Explore cultural landmarks and local festivities",
    ],
    included: [
      "English-speaking local guide",
      "Ground transportation during the itinerary",
      "Hotel and ger camp accommodation",
      "Meals listed in the final itinerary",
      "Naadam event tickets and listed cultural activities",
    ],
    excluded: [
      "International flights to and from Mongolia",
      "Travel insurance and personal expenses",
      "Meals and drinks not listed in the itinerary",
      "Tips for guides and drivers",
      "Optional activities not listed in the itinerary",
    ],
    routeStops: [
      { name: "Ulaanbaatar", coordinates: [47.9184, 106.9177], description: "Arrive in the capital and get an introduction to the festival.", image: "/images/2.jpg" },
      { name: "National Stadium", coordinates: [47.9050, 106.9170], description: "Join the opening celebrations and watch traditional wrestling and archery.", image: "/images/naadam-1.JPG" },
      { name: "Hui Doloon Khudag", coordinates: [47.8000, 106.5000], description: "Experience the lively horse racing celebrations outside the city.", image: "/images/naadam-2.JPG" },
      { name: "Terelj National Park", coordinates: [47.9833, 107.4667], description: "Enjoy a countryside escape and discover Mongolia's open landscapes.", image: "/images/naadam-3.jpg" },
      { name: "Ulaanbaatar", coordinates: [47.9184, 106.9177], description: "Return to the city for a final festival evening.", image: "/images/2.jpg" },
    ],
    tours: [
      { title: "Naadam Festival (July)", days: "5 Days", level: "Moderate", image: "/images/naadam-1.JPG", price: 1550 },
      { title: "Culture & Festival", days: "7 Days", level: "Moderate", image: "/images/naadam-2.JPG", price: 1850 },
      { title: "Festival + Adventure", days: "8 Days", level: "Challenging", image: "/images/naadam-3.jpg", price: 2150 },
    ],
  },
  {
    id: "short",
    eyebrow: "BIG EXPERIENCES IN LESS TIME",
    title: "Short Tours",
    subtitle: "Small trips. Big memories.",
    description:
      "Perfect for travelers with limited time. Discover Mongolia's highlights with our carefully designed short tours.",
    cta: "Explore Short Tours",
    bg: "/images/short-bg.jpg",
    accent: "compass",
    highlights: [
      "Make the most of a short visit to Mongolia",
      "Choose from city, steppe and national park escapes",
      "Enjoy an easy-to-follow itinerary with a local guide",
    ],
    included: [
      "Local English-speaking guide",
      "Ground transportation for the tour",
      "Accommodation for overnight tours",
      "Meals listed in the itinerary",
      "Entry fees for listed attractions",
    ],
    excluded: [
      "International flights to and from Mongolia",
      "Travel insurance and personal expenses",
      "Meals and drinks not listed in the itinerary",
      "Accommodation for one-day tours",
      "Tips for guides and drivers",
    ],
    routeStops: [
      { name: "Ulaanbaatar", coordinates: [47.9184, 106.9177], description: "Explore the capital's highlights, museums and lively city centre.", image: "/images/short-1.jpg" },
      { name: "Gorkhi-Terelj National Park", coordinates: [47.9833, 107.4667], description: "Take in the granite formations and open valleys of Terelj.", image: "/images/short-2.JPG" },
      { name: "Khustai National Park", coordinates: [47.6833, 103.7667], description: "Look for wild horses across the rolling grasslands of Khustai.", image: "/images/short-3.jpg" },
      { name: "Ulaanbaatar", coordinates: [47.9184, 106.9177], description: "Return to the city after a memorable short escape.", image: "/images/2.jpg" },
    ],
    tours: [
      {
        title: "Ulaanbaatar City Tour",
        days: "1 Day",
        level: "Easy",
        image: "/images/short-1.jpg",
        price: 180,
        routeStops: [
          { name: "Sukhbaatar Square", coordinates: [47.9188, 106.9176], description: "Start in the central square and see the city's best-known civic landmarks.", image: "/images/short-1.jpg" },
          { name: "Gandan Monastery", coordinates: [47.9220, 106.8940], description: "Visit one of Mongolia's most important Buddhist monasteries.", image: "/images/5-slide-mogolia-erdene0zuu-monastery-pano.jpg" },
          { name: "National Museum of Mongolia", coordinates: [47.9195, 106.9170], description: "Explore exhibits covering Mongolia's history and cultural heritage.", image: "/images/short-1.jpg" },
          { name: "Zaisan Memorial", coordinates: [47.8832, 106.9169], description: "Finish with a panoramic view across Ulaanbaatar.", image: "/images/short-1.jpg" },
        ],
      },
      {
        title: "Terelj National Park",
        days: "2 Days",
        level: "Easy",
        image: "/images/short-2.JPG",
        price: 350,
        routeStops: [
          { name: "Ulaanbaatar", coordinates: [47.9184, 106.9177], description: "Depart the capital for the open countryside.", image: "/images/short-1.jpg" },
          { name: "Gorkhi-Terelj National Park", coordinates: [47.9833, 107.4667], description: "Explore the park's granite formations, river valleys and open grasslands.", image: "/images/short-2.JPG" },
          { name: "Ulaanbaatar", coordinates: [47.9184, 106.9177], description: "Return to the capital after your countryside stay.", image: "/images/short-1.jpg" },
        ],
      },
      {
        title: "Khustai National Park",
        days: "2 Days",
        level: "Easy",
        image: "/images/short-3.jpg",
        price: 420,
        routeStops: [
          { name: "Ulaanbaatar", coordinates: [47.9184, 106.9177], description: "Travel west from the capital towards the steppe.", image: "/images/short-1.jpg" },
          { name: "Khustai National Park", coordinates: [47.6833, 103.7667], description: "Explore the grasslands and look for the takhi, Mongolia's wild horse.", image: "/images/short-3.jpg" },
          { name: "Ulaanbaatar", coordinates: [47.9184, 106.9177], description: "Return to Ulaanbaatar after your national park visit.", image: "/images/short-1.jpg" },
        ],
      },
    ],
  },
];

export function tourSlug(title: string) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export const allTours = categories.flatMap((category) =>
  category.tours.map((tour) => ({ ...tour, category })),
);
