import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import { IMAGES } from "@/lib/catalog";
import Reveal from "@/components/site/Reveal";

const BANNERS = [
  {
    eyebrow: "Just landed",
    title: "Fresh additions to the collection",
    copy: "This month's butters, oils and masks, whipped and bottled in small batches in Lagos.",
    cta: { label: "Shop new arrivals", to: "/shop" },
    image: IMAGES.refill,
    alt: "New Orévia refill pouch beside a glass bottle",
    flip: false,
  },
  {
    eyebrow: "Ritual sets",
    title: "Complete sets, made easy",
    copy: "Three-step kits and gift boxes, tied by hand and ready to give.",
    cta: { label: "Shop the sets", to: "/collections/rituals" },
    image: IMAGES.kit,
    alt: "Orévia three-step ritual kit on unbleached board",
    flip: true,
  },
];

export default function PromoBanners() {
  return (
    <section className="mx-auto max-w-7xl space-y-4 px-4 py-10 lg:space-y-6 lg:px-10 lg:py-16">
      {BANNERS.map((banner) => (
        <Reveal key={banner.title}>
          <div className="grid overflow-hidden bg-quartz/60 lg:grid-cols-2">
            <div className={`relative h-[240px] lg:h-[400px] ${banner.flip ? "lg:order-2" : ""}`}>
              <Image src={banner.image} alt={banner.alt} className="h-full w-full object-cover" />
            </div>
            <div className="flex flex-col justify-center p-7 lg:p-14">
              <p className="eyebrow">{banner.eyebrow}</p>
              <h2 className="mt-3 max-w-sm font-heading text-3xl leading-tight text-clay lg:text-5xl">
                {banner.title}
              </h2>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-clay/60">{banner.copy}</p>
              <Link
                to={banner.cta.to}
                className="group mt-6 inline-flex w-fit items-center gap-3 border border-clay px-6 py-3.5 text-[10px] uppercase tracking-[0.26em] text-clay transition-colors duration-300 hover:bg-clay hover:text-pearl lg:mt-8 lg:px-7"
              >
                {banner.cta.label}
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </Reveal>
      ))}
    </section>
  );
}