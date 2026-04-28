import type { Metadata } from "next";
import HeroSection from "@/components/home/HeroSection";
import SpotlightCarousel from "@/components/home/SpotlightCarousel";
import FeaturedProducers from "@/components/home/FeaturedProducers";
import RegionalMap from "@/components/discovery/RegionalMap";
import AwardsCountdown from "@/components/home/AwardsCountdown";
import EditorialPreview from "@/components/home/EditorialPreview";
import NewsletterCTA from "@/components/home/NewsletterCTA";
import SchemaOrg from "@/components/seo/SchemaOrg";

export const metadata: Metadata = {
  title: "Craft Stack — Where Independent Drinks Find Their Audience",
  description:
    "The world's most visually compelling intelligence, community, and marketplace platform for craft beer, craft spirits, artisan wine, cider, and mead.",
  openGraph: {
    title: "Craft Stack — Where Independent Drinks Find Their Audience",
    description:
      "Discover brilliant independent producers. Read editorial tasting notes. Connect the craft drinks industry.",
    type: "website",
    url: "https://craftstack.co.uk",
    images: [
      {
        url: "https://images.unsplash.com/photo-1527281405613-3974d4677e4b?w=1200&h=630&fit=crop",
        width: 1200,
        height: 630,
        alt: "Craft Stack — Independent Drinks Platform",
      },
    ],
  },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Craft Stack",
  url: "https://craftstack.co.uk",
  description:
    "Intelligence, community, and marketplace platform for the independent craft drinks industry.",
  potentialAction: {
    "@type": "SearchAction",
    target: "https://craftstack.co.uk/search?q={search_term_string}",
    "query-input": "required name=search_term_string",
  },
};

export default function HomePage() {
  return (
    <>
      <SchemaOrg schema={websiteSchema} />
      <div className="flex flex-col">
        <HeroSection />
        <SpotlightCarousel />
        <FeaturedProducers />
        <RegionalMap />
        <AwardsCountdown />
        <EditorialPreview />
        <NewsletterCTA />
      </div>
    </>
  );
}
