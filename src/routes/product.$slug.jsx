import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Minus, Plus, Star, Truck, RefreshCcw, Leaf } from "lucide-react";
import { Image } from "@/components/ui/image";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { PRODUCTS, REVIEWS } from "@/lib/catalog";
import { formatNaira } from "@/lib/format";
import { useCart } from "@/lib/cart";
import ProductCard from "@/components/site/ProductCard";
import Reveal from "@/components/site/Reveal";

export const Route = createFileRoute("/product/$slug")({
  head: ({ params }) => {
    const product = PRODUCTS.find((entry) => entry.slug === params?.slug);
    return {
      meta: [
        { title: `${product ? product.name : "Product"} — ORÉVIA` },
        {
          name: "description",
          content: product ? product.tagline : "Orévia botanical skincare.",
        },
      ],
    };
  },
  component: ProductPage,
});

function ProductPage() {
  const { slug } = Route.useParams();
  const product = PRODUCTS.find((entry) => entry.slug === slug);

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-32 text-center">
        <p className="eyebrow">Not found</p>
        <h1 className="mt-4 font-heading text-4xl text-clay">That piece has moved.</h1>
        <Link
          to="/shop"
          className="mt-8 inline-block bg-clay px-8 py-3.5 text-[10px] uppercase tracking-[0.26em] text-pearl"
        >
          Back to the collection
        </Link>
      </div>
    );
  }

  return <ProductDetail key={product.id} product={product} />;
}

function ProductDetail({ product }) {
  const { add } = useCart();
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);

  const reviews = REVIEWS.filter((review) => review.productId === product.id);
  const related = PRODUCTS.filter(
    (entry) => entry.category === product.category && entry.id !== product.id
  ).slice(0, 3);

  return (
    <div className="pb-24 lg:pb-0">
      <div className="mx-auto max-w-7xl px-6 pt-6 lg:px-10">
        <Link
          to="/collections/$slug"
          params={{ slug: product.category }}
          className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-muted-foreground transition-colors hover:text-clay"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          {product.category}
        </Link>
      </div>

      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-8 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:px-10 lg:py-12">
        <div>
          <motion.div
            key={activeImage}
            initial={{ opacity: 0.4, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="aspect-[4/5] overflow-hidden bg-muted"
          >
            <Image
              src={product.gallery[activeImage]}
              alt={`${product.name} — ${product.subtitle}`}
              loading="eager"
              className="h-full w-full object-cover"
            />
          </motion.div>

          <div className="mt-3 flex gap-3">
            {product.gallery.map((image, index) => (
              <button
                key={image}
                type="button"
                onClick={() => setActiveImage(index)}
                className={`h-20 w-16 overflow-hidden border transition-colors ${
                  activeImage === index ? "border-clay" : "border-transparent opacity-60 hover:opacity-100"
                }`}
              >
                <Image src={image} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        <div className="lg:sticky lg:top-32 lg:self-start">
          <div className="flex items-center gap-3">
            <p className="eyebrow">{product.subcategory}</p>
            <span className="h-px w-6 bg-clay/20" />
            <div className="flex items-center gap-1">
              <Star className="h-3 w-3 fill-sand text-sand" />
              <span className="text-[10px] tracking-[0.1em] text-muted-foreground">
                {product.rating} · {product.reviewCount} reviews
              </span>
            </div>
          </div>

          <h1 className="mt-4 font-heading text-4xl leading-none text-clay lg:text-5xl">{product.name}</h1>
          <p className="mt-2 text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
            {product.subtitle} · {product.size}
          </p>

          <p className="mt-6 font-heading text-2xl text-clay">{formatNaira(product.price)}</p>
          <p className="mt-6 text-sm leading-relaxed text-clay/70">{product.tagline}</p>

          <div className="mt-8 flex items-stretch gap-3">
            <div className="flex items-center border border-clay/20">
              <button
                type="button"
                onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                aria-label="Decrease quantity"
                className="px-3 py-3 text-clay/60 transition hover:text-clay"
              >
                <Minus className="h-3 w-3" />
              </button>
              <span className="w-8 text-center text-sm tabular-nums text-clay">{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity((value) => Math.min(20, value + 1))}
                aria-label="Increase quantity"
                className="px-3 py-3 text-clay/60 transition hover:text-clay"
              >
                <Plus className="h-3 w-3" />
              </button>
            </div>
            <button
              type="button"
              onClick={() => add(product.id, quantity)}
              className="flex-1 bg-clay px-8 py-4 text-[10px] uppercase tracking-[0.28em] text-pearl transition-colors hover:bg-clay/90"
            >
              Add to ritual
            </button>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-3 border-y border-clay/10 py-5">
            <div className="flex flex-col items-center gap-2 text-center">
              <Truck className="h-4 w-4 text-clay/60" strokeWidth={1.3} />
              <span className="text-[9px] uppercase tracking-[0.14em] text-muted-foreground">Lagos in 48h</span>
            </div>
            <div className="flex flex-col items-center gap-2 text-center">
              <RefreshCcw className="h-4 w-4 text-clay/60" strokeWidth={1.3} />
              <span className="text-[9px] uppercase tracking-[0.14em] text-muted-foreground">Refill forever</span>
            </div>
            <div className="flex flex-col items-center gap-2 text-center">
              <Leaf className="h-4 w-4 text-clay/60" strokeWidth={1.3} />
              <span className="text-[9px] uppercase tracking-[0.14em] text-muted-foreground">Vegan formula</span>
            </div>
          </div>

          <Accordion type="single" collapsible defaultValue="formula" className="mt-2">
            <AccordionItem value="formula" className="border-clay/10">
              <AccordionTrigger className="text-[10px] uppercase tracking-[0.24em] text-clay hover:no-underline">
                The formula
              </AccordionTrigger>
              <AccordionContent className="text-sm leading-relaxed text-clay/70">
                <p>{product.description}</p>
                <p className="mt-4 text-xs uppercase tracking-[0.18em] text-clay/40">Key notes</p>
                <ul className="mt-2 space-y-1">
                  {product.notes.map((note) => (
                    <li key={note} className="text-sm text-clay/70">
                      {note}
                    </li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="ritual" className="border-clay/10">
              <AccordionTrigger className="text-[10px] uppercase tracking-[0.24em] text-clay hover:no-underline">
                How to use
              </AccordionTrigger>
              <AccordionContent className="text-sm leading-relaxed text-clay/70">{product.ritual}</AccordionContent>
            </AccordionItem>
            <AccordionItem value="ingredients" className="border-clay/10">
              <AccordionTrigger className="text-[10px] uppercase tracking-[0.24em] text-clay hover:no-underline">
                Full ingredients
              </AccordionTrigger>
              <AccordionContent className="text-sm leading-relaxed text-clay/70">
                {product.ingredients}
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="delivery" className="border-clay/10">
              <AccordionTrigger className="text-[10px] uppercase tracking-[0.24em] text-clay hover:no-underline">
                Delivery & returns
              </AccordionTrigger>
              <AccordionContent className="text-sm leading-relaxed text-clay/70">
                Lagos delivery within 48 hours, nationwide in three to five working days. Free over ₦50,000.
                Unopened pieces can be returned within fourteen days.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </div>

      {reviews.length > 0 && (
        <section className="border-t border-clay/10 bg-quartz/30">
          <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
            <div className="flex items-end justify-between gap-6">
              <div>
                <p className="eyebrow">Verified reviews</p>
                <h2 className="mt-3 font-heading text-3xl text-clay lg:text-4xl">What they say</h2>
              </div>
              <Link
                to="/testimonials"
                className="text-[10px] uppercase tracking-[0.22em] text-clay/60 transition-colors hover:text-clay"
              >
                Read all
              </Link>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {reviews.map((review) => (
                <Reveal key={review.id}>
                  <article className="border border-clay/10 bg-pearl p-6">
                    <div className="flex gap-0.5">
                      {Array.from({ length: review.rating }).map((_, star) => (
                        <Star key={star} className="h-3 w-3 fill-sand text-sand" />
                      ))}
                    </div>
                    <h3 className="mt-4 font-heading text-xl text-clay">{review.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-clay/70">{review.body}</p>
                    <p className="mt-4 text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
                      {review.name} · {review.city}
                    </p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-24">
          <div className="flex items-end justify-between gap-6 border-b border-clay/10 pb-6">
            <h2 className="font-heading text-3xl text-clay lg:text-4xl">Pairs well with</h2>
            <Link
              to="/collections/$slug"
              params={{ slug: product.category }}
              className="text-[10px] uppercase tracking-[0.22em] text-clay/60 transition-colors hover:text-clay"
            >
              All {product.category}
            </Link>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-3 lg:gap-x-7">
            {related.map((entry, index) => (
              <Reveal key={entry.id} delay={index * 0.06}>
                <ProductCard product={entry} />
              </Reveal>
            ))}
          </div>
        </section>
      )}

      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-clay/10 bg-pearl/95 px-4 py-3 backdrop-blur-xl lg:hidden">
        <div className="flex items-center gap-4">
          <div className="min-w-0 flex-1">
            <p className="truncate font-heading text-lg leading-tight text-clay">{product.name}</p>
            <p className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
              {formatNaira(product.price)}
            </p>
          </div>
          <button
            type="button"
            onClick={() => add(product.id, quantity)}
            className="shrink-0 bg-clay px-6 py-3.5 text-[10px] uppercase tracking-[0.24em] text-pearl"
          >
            Add to ritual
          </button>
        </div>
      </div>
    </div>
  );
}