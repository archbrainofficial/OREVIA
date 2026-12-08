import { createFileRoute, Link } from "@tanstack/react-router";
import { Image } from "@/components/ui/image";
import { JOURNAL } from "@/lib/catalog";
import Reveal from "@/components/site/Reveal";
import Newsletter from "@/components/site/Newsletter";

export const Route = createFileRoute("/journal")({
  head: () => ({
    meta: [
      { title: "Journal — ORÉVIA" },
      {
        name: "description",
        content:
          "Slow notes on skin, ingredients and the everyday ritual. Refills, layering oil and butter, and what shea labels really mean.",
      },
    ],
  }),
  component: JournalPage,
});

function JournalPage() {
  return (
    <div>
      <section className="border-b border-clay/10 bg-quartz/40 px-6 pb-16 pt-20 lg:px-10 lg:pb-20 lg:pt-28">
        <div className="mx-auto max-w-7xl">
          <p className="eyebrow">The journal</p>
          <h1 className="mt-4 max-w-2xl font-heading text-5xl leading-[0.98] text-clay lg:text-7xl">
            Slow notes on skin
            <span className="italic text-cocoa"> and ritual.</span>
          </h1>
          <p className="mt-6 max-w-lg text-sm leading-relaxed text-clay/60">
            Three entries, no filler. How the refills work, how to layer without weight, and what the shea labels
            actually mean.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {JOURNAL.map((entry, index) => (
          <article
            key={entry.slug}
            id={entry.slug}
            className={`grid gap-10 py-16 lg:grid-cols-2 lg:gap-20 lg:py-24 ${
              index > 0 ? "border-t border-clay/10" : ""
            }`}
          >
            <Reveal className={index % 2 === 1 ? "lg:order-2" : ""}>
              <div className="aspect-[4/3] overflow-hidden bg-muted">
                <Image
                  src={entry.image}
                  alt={entry.title}
                  loading={index === 0 ? "eager" : "lazy"}
                  className="h-full w-full object-cover"
                />
              </div>
            </Reveal>

            <div className="lg:self-center">
              <Reveal>
                <div className="flex items-center gap-3 text-[9px] uppercase tracking-[0.24em] text-muted-foreground">
                  <span>{entry.kicker}</span>
                  <span className="h-px w-5 bg-clay/20" />
                  <span>{entry.readTime}</span>
                </div>
                <h2 className="mt-4 font-heading text-3xl leading-tight text-clay lg:text-4xl">{entry.title}</h2>
                <div className="mt-6 space-y-4 text-sm leading-relaxed text-clay/70">
                  {entry.body.map((paragraph) => (
                    <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                  ))}
                </div>
              </Reveal>
            </div>
          </article>
        ))}
      </div>

      <section className="border-t border-clay/10">
        <div className="mx-auto max-w-7xl px-6 py-16 text-center lg:px-10 lg:py-20">
          <p className="eyebrow">Continue</p>
          <h2 className="mt-4 font-heading text-3xl text-clay lg:text-4xl">The pieces behind the notes</h2>
          <Link
            to="/shop"
            className="mt-8 inline-block bg-clay px-8 py-4 text-[10px] uppercase tracking-[0.26em] text-pearl"
          >
            Shop the collection
          </Link>
        </div>
      </section>

      <Newsletter />
    </div>
  );
}