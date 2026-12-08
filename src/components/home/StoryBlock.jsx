import { Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import { Image } from "@/components/ui/image";
import { IMAGES } from "@/lib/catalog";
import Reveal from "@/components/site/Reveal";

const POINTS = [
  "Cold-pressed African shea, never refined",
  "Dermatologist reviewed, barrier-first formulas",
  "Refillable glass, delivered nationwide",
];

export default function StoryBlock() {
  return (
    <section className="border-y border-clay/10 bg-quartz/40">
      <div className="mx-auto grid max-w-7xl items-center gap-9 px-6 py-14 lg:grid-cols-2 lg:gap-16 lg:px-10 lg:py-24">
        <Reveal>
          <div className="relative aspect-[5/6] overflow-hidden lg:aspect-[4/5]">
            <Image
              src={IMAGES.hands}
              alt="Hands pressing Orévia body butter into the skin"
              className="h-full w-full object-cover"
            />
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div>
            <p className="eyebrow">Our story</p>
            <h2 className="mt-3 max-w-md font-heading text-[2rem] leading-tight text-clay lg:text-5xl">
              Beauty made to be enjoyed
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-clay/65">
              ORÉVIA brings together body butters, botanical oils and quiet facial care for people who love a
              good routine. Made in small batches in Lagos, priced to be used every day rather than saved for an
              occasion.
            </p>
            <ul className="mt-7 space-y-3">
              {POINTS.map((point) => (
                <li key={point} className="flex items-start gap-3 text-sm text-clay/75">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-cocoa" />
                  {point}
                </li>
              ))}
            </ul>
            <Link to="/story" className="group mt-8 inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.24em] text-clay">
              <span className="border-b border-clay/30 pb-1">Learn more about us</span>
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}