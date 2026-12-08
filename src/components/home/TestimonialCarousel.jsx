import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Star } from "lucide-react";
import { TESTIMONIALS } from "@/lib/catalog";
import Reveal from "@/components/site/Reveal";

export default function TestimonialCarousel() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((current) => (current + 1) % TESTIMONIALS.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const active = TESTIMONIALS[index];

  return (
    <section className="border-y border-clay/10 bg-pearl">
      <div className="mx-auto max-w-5xl px-6 py-20 text-center lg:py-28">
        <Reveal>
          <p className="eyebrow">In their words</p>
          <div className="mt-8 flex justify-center gap-1">
            {[0, 1, 2, 3, 4].map((star) => (
              <Star key={star} className="h-3.5 w-3.5 fill-sand text-sand" />
            ))}
          </div>
        </Reveal>

        <div className="relative mt-10 min-h-[220px] sm:min-h-[200px]">
          <AnimatePresence mode="wait">
            <motion.figure
              key={index}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0"
            >
              <blockquote className="mx-auto max-w-3xl font-heading text-2xl font-light leading-[1.3] text-clay sm:text-3xl lg:text-4xl">
                “{active.quote}”
              </blockquote>
              <figcaption className="mt-8 text-[10px] uppercase tracking-[0.26em] text-muted-foreground">
                {active.name} · {active.detail}
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>

        <div className="mt-6 flex items-center justify-center gap-2">
          {TESTIMONIALS.map((item, dot) => (
            <button
              key={item.name}
              type="button"
              onClick={() => setIndex(dot)}
              aria-label={`Show testimonial ${dot + 1}`}
              className={`h-px transition-all duration-500 ${
                dot === index ? "w-10 bg-clay" : "w-5 bg-clay/25 hover:bg-clay/50"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}