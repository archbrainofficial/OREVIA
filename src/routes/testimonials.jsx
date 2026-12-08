import { createFileRoute, Link } from "@tanstack/react-router";
import { Star } from "lucide-react";
import { PRODUCTS, REVIEWS } from "@/lib/catalog";
import Reveal from "@/components/site/Reveal";

export const Route = createFileRoute("/testimonials")({
  head: () => ({
    meta: [
      { title: "Testimonials — ORÉVIA" },
      {
        name: "description",
        content: "Verified reviews from Orévia customers across Lagos, Abuja, Port Harcourt and beyond.",
      },
    ],
  }),
  component: TestimonialsPage,
});

function TestimonialsPage() {
  const average = (REVIEWS.reduce((sum, review) => sum + review.rating, 0) / REVIEWS.length).toFixed(1);

  return (
    <div>
      <section className="border-b border-clay/10 bg-quartz/40 px-6 pb-16 pt-20 lg:px-10 lg:pb-20 lg:pt-28">
        <div className="mx-auto max-w-7xl">
          <p className="eyebrow">Verified reviews</p>
          <h1 className="mt-4 max-w-2xl font-heading text-5xl leading-[0.98] text-clay lg:text-7xl">
            What they
            <span className="italic text-cocoa"> actually say.</span>
          </h1>
          <div className="mt-8 flex flex-wrap items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="flex gap-0.5">
                {[0, 1, 2, 3, 4].map((star) => (
                  <Star key={star} className="h-4 w-4 fill-sand text-sand" />
                ))}
              </div>
              <span className="font-heading text-2xl text-clay">{average}</span>
            </div>
            <span className="text-[10px] uppercase tracking-[0.24em] text-clay/50">
              From {REVIEWS.length} written reviews
            </span>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-24">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {REVIEWS.map((review, index) => {
            const product = PRODUCTS.find((entry) => entry.id === review.productId);
            return (
              <Reveal key={review.id} delay={(index % 3) * 0.07}>
                <article className="flex h-full flex-col border border-clay/10 bg-pearl p-7">
                  <div className="flex gap-0.5">
                    {Array.from({ length: review.rating }).map((_, star) => (
                      <Star key={star} className="h-3 w-3 fill-sand text-sand" />
                    ))}
                  </div>
                  <h2 className="mt-5 font-heading text-xl leading-snug text-clay">{review.title}</h2>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-clay/70">{review.body}</p>
                  <div className="mt-6 border-t border-clay/10 pt-4">
                    <p className="text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
                      {review.name} · {review.city}
                    </p>
                    {product && (
                      <Link
                        to="/product/$slug"
                        params={{ slug: product.slug }}
                        className="mt-2 inline-block text-[10px] uppercase tracking-[0.18em] text-clay transition-colors hover:text-sand"
                      >
                        {product.name}
                      </Link>
                    )}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="border-t border-clay/10 bg-clay px-6 py-20 text-center lg:py-24">
        <p className="text-[10px] uppercase tracking-[0.34em] text-pearl/50">Your turn</p>
        <h2 className="mx-auto mt-4 max-w-xl font-heading text-3xl leading-tight text-pearl lg:text-4xl">
          Start with the two pieces people keep reordering.
        </h2>
        <Link
          to="/product/$slug"
          params={{ slug: "ivory-butter" }}
          className="mt-8 inline-block bg-pearl px-8 py-4 text-[10px] uppercase tracking-[0.26em] text-clay transition-colors hover:bg-sand"
        >
          Shop Ivory Butter
        </Link>
      </section>
    </div>
  );
}