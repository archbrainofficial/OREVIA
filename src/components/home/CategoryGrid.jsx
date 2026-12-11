import { useRef } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import { IMAGES } from "@/lib/catalog";
import Reveal from "@/components/site/Reveal";

const TILES = [
  { label: "Butters", category: "body", subcategory: "Butters", image: IMAGES.jar },
  { label: "Oils", category: "body", subcategory: "Oils", image: IMAGES.oil },
  { label: "Scrubs", category: "body", subcategory: "Scrubs", image: IMAGES.scrub },
  { label: "Cleansers", category: "face", subcategory: "Cleansers", image: IMAGES.cleanser },
  { label: "Serums", category: "face", subcategory: "Serums", image: IMAGES.serum },
  { label: "Masks", category: "face", subcategory: "Masks", image: IMAGES.mask },
  { label: "Kits", category: "rituals", subcategory: "Kits", image: IMAGES.kit },
  { label: "Refills", category: "rituals", subcategory: "Refills", image: IMAGES.refill },
  { label: "Gifts", category: "rituals", subcategory: "Gifts", image: IMAGES.flatlay },
];

export default function CategoryGrid() {
  const scroller = useRef(null);
  const nudge = (direction) => scroller.current?.scrollBy({ left: direction * 320, behavior: "smooth" });

  return (
    <section className="border-y border-clay/10 bg-quartz/40 py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <div className="flex items-end justify-between gap-6">
            <div>
              <p className="eyebrow">Shop by category</p>
              <h2 className="mt-2 font-heading text-[1.9rem] leading-none text-clay lg:text-5xl">
                Find your perfect match
              </h2>
            </div>
            <div className="flex shrink-0 items-center gap-5">
              <Link
                to="/shop"
                className="hidden text-[10px] uppercase tracking-[0.22em] text-clay/65 transition-colors hover:text-clay sm:inline"
              >
                View all
              </Link>
              <div className="hidden items-center gap-2 sm:flex">
                <button
                  type="button"
                  onClick={() => nudge(-1)}
                  aria-label="Scroll categories left"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-clay/25 text-clay transition-colors hover:bg-clay hover:text-pearl"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => nudge(1)}
                  aria-label="Scroll categories right"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-clay/25 text-clay transition-colors hover:bg-clay hover:text-pearl"
                >
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>

      <div
        ref={scroller}
        className="no-scrollbar mt-7 flex snap-x snap-mandatory gap-3 overflow-x-auto px-6 pb-1 lg:mt-10 lg:gap-4 lg:px-10"
      >
        {TILES.map((tile, index) => (
          <Reveal key={tile.label} delay={index * 0.04} className="w-[186px] shrink-0 snap-start lg:w-[232px]">
            <Link
              to="/shop"
              search={{ category: tile.category, subcategory: tile.subcategory }}
              className="group block"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-quartz">
                <Image
                  src={tile.image}
                  alt={tile.label}
                  className="h-full w-full object-cover transition-transform [transition-duration:1200ms] [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-clay/80 via-clay/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <h3 className="font-heading text-xl text-pearl lg:text-2xl">{tile.label}</h3>
                  <span className="mt-1 inline-flex items-center gap-1.5 text-[9px] uppercase tracking-[0.2em] text-pearl/70 transition-colors group-hover:text-sand">
                    Shop now
                    <ArrowRight className="h-3 w-3" />
                  </span>
                </div>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}