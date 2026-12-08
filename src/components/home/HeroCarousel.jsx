import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import { IMAGES } from "@/lib/catalog";

const SLIDES = [
  {
    kicker: "Orévia beauty",
    title: ["Your daily", "glow routine."],
    body: "Creams, butters and botanical oils chosen for everyday self-care.",
    cta: { label: "Shop now", to: "/shop" },
    image: IMAGES.hero,
    alt: "Orévia golden botanical body oil resting on travertine in warm light",
  },
  {
    kicker: "The body house",
    title: ["Skin, softly", "sealed."],
    body: "Whipped shea and dry-touch oils that sink in before you finish dressing.",
    cta: { label: "Shop body", to: "/collections/body" },
    image: IMAGES.skin,
    alt: "Skin with a soft sheen after the Orévia body ritual",
  },
  {
    kicker: "Ritual sets",
    title: ["Everything in", "one box."],
    body: "Three-step kits and gift boxes, tied by hand and ready to give.",
    cta: { label: "Shop rituals", to: "/collections/rituals" },
    image: IMAGES.flatlay,
    alt: "Orévia ritual kit arranged on linen",
  },
];

export default function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const slide = SLIDES[index];

  const go = (step) => setIndex((current) => (current + step + SLIDES.length) % SLIDES.length);

  useEffect(() => {
    const timer = setTimeout(() => setIndex((current) => (current + 1) % SLIDES.length), 7000);
    return () => clearTimeout(timer);
  }, [index]);

  return (
    <section className="relative h-[84vh] min-h-[540px] w-full overflow-hidden bg-clay">
      <AnimatePresence initial={false}>
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ opacity: { duration: 1 }, scale: { duration: 7, ease: "linear" } }}
          className="absolute inset-0"
        >
          <Image
            src={slide.image}
            alt={slide.alt}
            loading={index === 0 ? "eager" : "lazy"}
            className="h-full w-full object-cover"
          />
        </motion.div>
      </AnimatePresence>

      <div className="absolute inset-0 bg-gradient-to-t from-clay/90 via-clay/25 to-clay/35" />
      <div className="absolute inset-0 bg-gradient-to-r from-clay/55 via-clay/5 to-transparent" />

      <div className="relative flex h-full items-end">
        <div className="mx-auto w-full max-w-7xl px-6 pb-28 lg:px-10 lg:pb-32">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="text-[10px] uppercase tracking-[0.42em] text-sand">{slide.kicker}</p>
              <h1 className="mt-5 max-w-3xl font-heading text-[2.6rem] font-light leading-[0.95] text-pearl sm:text-6xl lg:text-7xl">
                {slide.title[0]}
                <br />
                {slide.title[1]}
              </h1>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-pearl/75 lg:mt-6 lg:text-base">
                {slide.body}
              </p>
              <Link
                to={slide.cta.to}
                className="group mt-7 inline-flex items-center gap-3 bg-pearl px-8 py-4 text-[10px] uppercase tracking-[0.28em] text-clay transition-colors duration-300 hover:bg-sand lg:mt-9"
              >
                {slide.cta.label}
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 pb-6 lg:px-10 lg:pb-8">
          <div className="flex items-center gap-4">
            <span className="font-mono text-[10px] tracking-[0.18em] text-pearl">
              0{index + 1} <span className="text-pearl/45">/ 0{SLIDES.length}</span>
            </span>
            <span className="relative block h-px w-20 overflow-hidden bg-pearl/25 lg:w-28">
              <motion.span
                key={index}
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 7, ease: "linear" }}
                className="absolute inset-y-0 left-0 block bg-pearl"
              />
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous slide"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-pearl/35 text-pearl transition-colors duration-300 hover:bg-pearl hover:text-clay"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next slide"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-pearl/35 text-pearl transition-colors duration-300 hover:bg-pearl hover:text-clay"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}