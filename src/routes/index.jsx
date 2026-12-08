import { createFileRoute } from "@tanstack/react-router";
import HeroCarousel from "@/components/home/HeroCarousel";
import PromoBanners from "@/components/home/PromoBanners";
import CategoryGrid from "@/components/home/CategoryGrid";
import ProductSection from "@/components/home/ProductSection";
import StoryBlock from "@/components/home/StoryBlock";
import TestimonialCarousel from "@/components/home/TestimonialCarousel";
import JournalTeaser from "@/components/home/JournalTeaser";
import Newsletter from "@/components/site/Newsletter";
import { PRODUCTS } from "@/lib/catalog";

const NEW_ARRIVALS = [...PRODUCTS].reverse().slice(0, 8);
const BESTSELLERS = PRODUCTS.filter((product) => product.bestseller);
const FEATURED = PRODUCTS.filter((product) => !product.bestseller).slice(0, 4);

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ORÉVIA — The Ritual of Radiance" },
      {
        name: "description",
        content:
          "Botanical skincare made in small batches in Lagos. Cold-pressed African shea, botanical oils and warm signature scents for body, face and ritual.",
      },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <div>
      <HeroCarousel />
      <PromoBanners />
      <CategoryGrid />
      <ProductSection
        eyebrow="Just landed"
        title="New arrivals"
        products={NEW_ARRIVALS}
        ctaLabel="Shop all"
        priority
      />
      <StoryBlock />
      <ProductSection
        eyebrow="Customer favourites"
        title="Best sellers"
        products={BESTSELLERS}
        ctaLabel="Shop all"
      />
      <ProductSection
        eyebrow="Handpicked"
        title="Featured products"
        products={FEATURED}
        ctaLabel="Shop all"
      />
      <TestimonialCarousel />
      <JournalTeaser />
      <Newsletter />
    </div>
  );
}