import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import { IMAGES } from "@/lib/catalog";
import Reveal from "@/components/site/Reveal";

export const Route = createFileRoute("/story")({
  head: () => ({
    meta: [
      { title: "Our story — ORÉVIA" },
      {
        name: "description",
        content:
          "Orévia is built on a simple belief: everyday self-care is the truest luxury. Cold-pressed African shea, small batches, glass made to keep.",
      },
    ],
  }),
  component: StoryPage,
});

const PRINCIPLES = [
  {
    number: "01",
    title: "Sourcing, in person",
    copy: "We buy shea directly from two women-led cooperatives in northern Ghana, at a price they set. No brokers, no blended commodity lots.",
  },
  {
    number: "02",
    title: "Formulas that finish",
    copy: "Nothing leaves the studio until it has been worn for eight weeks by people with different skin, in Lagos heat and harmattan cold.",
  },
  {
    number: "03",
    title: "Glass, kept",
    copy: "Every bottle is designed to be refilled rather than replaced. The refill costs less than the original because you are not paying for glass twice.",
  },
];

const TIMELINE = [
  { year: "2019", copy: "The first batch of Ivory Butter, whipped in a kitchen in Yaba and given away to friends." },
  { year: "2021", copy: "Glow Oil launches, and the first refill pouches sell out in a week." },
  { year: "2023", copy: "A small studio opens in Lekki. The face range begins with Rose Clay Cleanser." },
  { year: "2026", copy: "Twelve formulas, three houses, and a refill system that has kept over four thousand bottles in use." },
];

function StoryPage() {
  return (
    <div>
      <section className="relative h-[70vh] min-h-[480px] overflow-hidden bg-clay">
        <Image
          src={IMAGES.hands}
          alt="Hands holding a bottle of Orévia golden body oil in warm light"
          loading="eager"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-clay/90 via-clay/30 to-clay/20" />
        <div className="absolute inset-x-0 bottom-0">
          <div className="mx-auto max-w-7xl px-6 pb-14 lg:px-10 lg:pb-20">
            <p className="text-[10px] uppercase tracking-[0.4em] text-sand">Our story</p>
            <h1 className="mt-5 max-w-3xl font-heading text-4xl leading-[1.02] text-pearl sm:text-6xl lg:text-7xl">
              An everyday ritual,
              <br />
              <span className="italic text-sand">not an occasion.</span>
            </h1>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow">Why we exist</p>
            <h2 className="mt-4 font-heading text-3xl leading-tight text-clay lg:text-4xl">
              Skincare that fits into a real day, not a photoshoot.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="space-y-5 text-sm leading-relaxed text-clay/70 lg:text-base">
              <p>
                Orévia began with a jar of unrefined shea and a frustration. Everything on the shelf was either
                clinical and cold, or beautiful and useless in Lagos humidity. We wanted something that felt like a
                small ceremony in the morning and still worked by the afternoon.
              </p>
              <p>
                So we started with one product, made in a kitchen, given away to friends who reported back honestly.
                Seven years later the range is twelve formulas, but the rule has not changed: if it does not survive
                a real week, it does not leave the studio.
              </p>
              <p>
                We are not trying to sell you ten steps. Three, done consistently, will always beat a shelf full of
                half-used bottles. That is the whole philosophy.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-clay/10 bg-quartz/40">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
          <Reveal>
            <p className="eyebrow">How we work</p>
            <h2 className="mt-4 font-heading text-4xl text-clay lg:text-5xl">Three principles</h2>
          </Reveal>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {PRINCIPLES.map((principle, index) => (
              <Reveal key={principle.number} delay={index * 0.08}>
                <div className="border-t border-clay/20 pt-6">
                  <span className="font-mono text-[10px] tracking-[0.2em] text-cocoa">{principle.number}</span>
                  <h3 className="mt-4 font-heading text-2xl text-clay">{principle.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-clay/60">{principle.copy}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
        <div className="grid gap-14 lg:grid-cols-2 lg:items-center lg:gap-20">
          <Reveal>
            <div className="aspect-[4/5] overflow-hidden bg-muted">
              <Image
                src={IMAGES.butter}
                alt="Macro detail of whipped shea butter with deep ridges"
                className="h-full w-full object-cover"
              />
            </div>
          </Reveal>
          <div>
            <Reveal>
              <p className="eyebrow">The ingredient</p>
              <h2 className="mt-4 font-heading text-3xl leading-tight text-clay lg:text-4xl">
                Shea, beyond the buzzword.
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-clay/70">
                Unrefined shea keeps its natural vitamins A, E and F along with a faint nutty smell. We whip it cold,
                which introduces air rather than heat, so it holds a peak and still melts at body temperature instead
                of sitting on the surface.
              </p>
            </Reveal>
            <div className="mt-10 space-y-0 border-t border-clay/10">
              {TIMELINE.map((entry, index) => (
                <Reveal key={entry.year} delay={index * 0.06}>
                  <div className="flex gap-6 border-b border-clay/10 py-5">
                    <span className="w-12 shrink-0 font-mono text-xs tracking-[0.1em] text-cocoa">{entry.year}</span>
                    <p className="text-sm leading-relaxed text-clay/70">{entry.copy}</p>
                  </div>
                </Reveal>
              ))}
            </div>
            <Reveal delay={0.1}>
              <Link
                to="/shop"
                className="group mt-9 inline-flex items-center gap-3 bg-clay px-8 py-4 text-[10px] uppercase tracking-[0.28em] text-pearl transition-colors hover:bg-clay/90"
              >
                Shop the collection
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}