import type { Metadata } from "next";
import "./globals.css";
import SiteShell from "./components/site-shell";

export const metadata: Metadata = {
  title: {
    default: "Mongolia Travel Highlights | Mongolia Tours & Travel",
    template: "%s | Mongolia Travel Highlights",
  },
  description:
    "Explore Mongolia with private and small-group tours, Gobi Desert adventures, nomadic stays, Naadam festivals and luxury journeys.",
  keywords: [
    "Mongolia tours",
    "Mongolia travel",
    "Gobi Desert tours",
    "Mongolia vacation",
    "Mongolia tour packages",
    "Nomadic tours Mongolia",
    "Naadam Festival tour",
  ],
  metadataBase: new URL("https://mongoliatravelhighlights.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Mongolia Tours & Travel | Mongolia Travel Highlights",
    description:
      "Discover Mongolia's Gobi Desert, nomadic culture, mountain landscapes and unforgettable guided tours.",
    url: "https://mongoliatravelhighlights.com",
    siteName: "Mongolia Travel Highlights",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mongolia Travel Highlights",
    description:
      "Private and small-group Mongolia tours, Gobi adventures and authentic nomadic experiences.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
