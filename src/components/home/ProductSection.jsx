import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import ProductCard from "@/components/site/ProductCard";
import Reveal from "@/components/site/Reveal";

export default function ProductSection({
  eyebrow,
  title,
  products,
  ctaLabel = "View all",
  ctaTo = "/shop",
  ctaSearch,
  priority = false,
}) {
  return (
    <section className="mx-auto max-w-7xl px-6 py-14 lg:px-10 lg:py-20">
      <Reveal>
        <div className="flex items-end justify-between gap-6 border-b border-clay/10 pb-5">
          <div>
            <p className="eyebrow">{eyebrow}</p>
            <h2 className="mt-2 font-heading text-[1.9rem] leading-none text-clay lg:text-5xl">{title}</h2>
          </div>
          <Link
            to={ctaTo}
            search={ctaSearch}
            className="group inline-flex shrink-0 items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-clay/65 transition-colors hover:text-clay"
          >
            {ctaLabel}
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </Reveal>

      <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 lg:mt-12 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-14">
        {products.map((product, index) => (
          <Reveal key={product.id} delay={(index % 4) * 0.05}>
            <ProductCard product={product} priority={priority && index < 4} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}