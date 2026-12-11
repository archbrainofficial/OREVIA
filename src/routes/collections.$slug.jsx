import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import { CATEGORIES, PRODUCTS } from "@/lib/catalog";
import ProductCard from "@/components/site/ProductCard";
import Reveal from "@/components/site/Reveal";

export const Route = createFileRoute("/collections/$slug")({
  head: ({ params }) => {
    const category = CATEGORIES.find((entry) => entry.slug === params?.slug);
    return {
      meta: [
        { title: `${category ? category.name : "Collection"} — ORÉVIA` },
        {
          name: "description",
          content: category ? category.description : "Explore the Orévia collection.",
        },
      ],
    };
  },
  component: CollectionPage,
});

function CollectionPage() {
  const { slug } = Route.useParams();
  const category = CATEGORIES.find((entry) => entry.slug === slug);
  const [subcategory, setSubcategory] = useState("All");

  if (!category) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-32 text-center">
        <p className="eyebrow">Not found</p>
        <h1 className="mt-4 font-heading text-4xl text-clay">That house does not exist.</h1>
        <Link
          to="/shop"
          className="mt-8 inline-block bg-clay px-8 py-3.5 text-[10px] uppercase tracking-[0.26em] text-pearl"
        >
          Shop everything
        </Link>
      </div>
    );
  }

  const products = PRODUCTS.filter(
    (product) => product.category === category.slug && (subcategory === "All" || product.subcategory === subcategory)
  );

  const others = CATEGORIES.filter((entry) => entry.slug !== category.slug);

  return (
    <div>
      <section className="relative h-[62vh] min-h-[440px] overflow-hidden bg-clay">
        <Image
          src={category.image}
          alt={category.name}
          loading="eager"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-clay/90 via-clay/40 to-clay/30" />
        <div className="absolute inset-x-0 bottom-0">
          <div className="mx-auto max-w-7xl px-6 pb-14 lg:px-10 lg:pb-20">
            <p className="text-[10px] uppercase tracking-[0.4em] text-sand">{category.kicker}</p>
            <h1 className="mt-4 font-heading text-5xl leading-none text-pearl lg:text-8xl">{category.name}</h1>
            <p className="mt-6 max-w-lg text-sm leading-relaxed text-pearl/70">{category.description}</p>
          </div>
        </div>
      </section>

      <div className="border-b border-clay/10 bg-pearl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-5 lg:px-10">
          <div className="no-scrollbar flex items-center gap-2 overflow-x-auto">
            {["All", ...category.subcategories].map((sub) => (
              <button
                key={sub}
                type="button"
                onClick={() => setSubcategory(sub)}
                className={`shrink-0 border px-4 py-2 text-[10px] uppercase tracking-[0.18em] transition-colors ${
                  subcategory === sub
                    ? "border-clay bg-clay text-pearl"
                    : "border-clay/15 text-clay/60 hover:border-clay"
                }`}
              >
                {sub}
              </button>
            ))}
          </div>
          <p className="shrink-0 text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
            {products.length} {products.length === 1 ? "piece" : "pieces"}
          </p>
        </div>
      </div>

      <section className="mx-auto max-w-7xl px-6 py-14 lg:px-10 lg:py-20">
        <div className="grid grid-cols-2 gap-x-4 gap-y-12 lg:grid-cols-4 lg:gap-x-7 lg:gap-y-16">
          {products.map((product, index) => (
            <Reveal key={product.id} delay={(index % 4) * 0.06}>
              <ProductCard product={product} priority={index < 4} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-t border-clay/10 bg-quartz/40">
        <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
          <p className="eyebrow">Keep exploring</p>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {others.map((entry) => (
              <Link
                key={entry.slug}
                to="/collections/$slug"
                params={{ slug: entry.slug }}
                className="group relative flex h-56 items-end overflow-hidden bg-clay"
              >
                <Image
                  src={entry.image}
                  alt={entry.name}
                  className="absolute inset-0 h-full w-full object-cover transition-transform [transition-duration:1400ms] group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-clay/85 to-transparent" />
                <div className="relative flex w-full items-center justify-between p-6">
                  <div>
                    <p className="text-[9px] uppercase tracking-[0.3em] text-pearl/60">{entry.kicker}</p>
                    <p className="mt-1 font-heading text-3xl text-pearl">{entry.name}</p>
                  </div>
                  <ArrowRight className="h-5 w-5 text-pearl transition-transform duration-300 group-hover:translate-x-1" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}