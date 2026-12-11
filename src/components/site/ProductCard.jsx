import { Link } from "@tanstack/react-router";
import { Plus } from "lucide-react";
import { Image } from "@/components/ui/image";
import { formatNaira } from "@/lib/format";
import { useCart } from "@/lib/cart";

export default function ProductCard({ product, priority = false }) {
  const { add } = useCart();

  return (
    <article className="group flex flex-col">
      <div className="relative aspect-[4/5] overflow-hidden bg-quartz">
        <Link to="/product/$slug" params={{ slug: product.slug }} className="block h-full w-full">
          <Image
            src={product.image}
            alt={`${product.name} — ${product.subtitle}`}
            loading={priority ? "eager" : "lazy"}
            className="h-full w-full object-cover transition-transform [transition-duration:1200ms] [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
          />
        </Link>

        {product.bestseller && (
          <span className="pointer-events-none absolute left-0 top-0 bg-clay px-2.5 py-1 text-[8px] uppercase tracking-[0.2em] text-pearl">
            Bestseller
          </span>
        )}

        <button
          type="button"
          onClick={() => add(product.id)}
          aria-label={`Add ${product.name} to bag`}
          className="absolute bottom-2 right-2 flex h-9 w-9 items-center justify-center bg-pearl/95 text-clay shadow-sm backdrop-blur transition-colors duration-300 hover:bg-clay hover:text-pearl"
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-3">
        <Link
          to="/product/$slug"
          params={{ slug: product.slug }}
          className="line-clamp-2 font-heading text-base leading-snug text-clay transition-colors hover:text-cocoa lg:text-lg"
        >
          {product.name}
        </Link>
        <p className="mt-1 truncate text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
          {product.subtitle}
        </p>
        <p className="mt-1.5 text-sm tabular-nums text-clay">{formatNaira(product.price)}</p>
      </div>
    </article>
  );
}