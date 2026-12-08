import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { SlidersHorizontal } from "lucide-react";
import { CATEGORIES, PRODUCTS } from "@/lib/catalog";
import ProductCard from "@/components/site/ProductCard";
import Reveal from "@/components/site/Reveal";

const SORTS = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price, low to high" },
  { value: "price-desc", label: "Price, high to low" },
  { value: "rating", label: "Best rated" },
];

export const Route = createFileRoute("/shop")({
  validateSearch: (search) => ({
    concern: typeof search.concern === "string" ? search.concern : undefined,
    category: typeof search.category === "string" ? search.category : undefined,
    subcategory: typeof search.subcategory === "string" ? search.subcategory : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Shop all — ORÉVIA" },
      {
        name: "description",
        content:
          "The full Orévia collection: body butters, botanical oils, scrubs, cleansers, serums, masks, kits, refills and gifts.",
      },
    ],
  }),
  component: ShopPage,
});

function ShopPage() {
  const { concern, category, subcategory: subcategoryParam } = Route.useSearch();
  const navigate = useNavigate();
  const subcategory = subcategoryParam || "All";
  const setSubcategory = (value) =>
    navigate({
      to: "/shop",
      search: { concern, category, subcategory: value === "All" ? undefined : value },
      replace: true,
    });
  const [sort, setSort] = useState("featured");

  const activeCategory = CATEGORIES.find((entry) => entry.slug === category);

  const subcategories = useMemo(() => {
    const pool = category ? PRODUCTS.filter((p) => p.category === category) : PRODUCTS;
    return ["All", ...Array.from(new Set(pool.map((p) => p.subcategory)))];
  }, [category]);

  const products = useMemo(() => {
    let list = PRODUCTS.filter((product) => {
      if (category && product.category !== category) return false;
      if (concern && !product.concerns.includes(concern)) return false;
      if (subcategory !== "All" && product.subcategory !== subcategory) return false;
      return true;
    });

    if (sort === "price-asc") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list = [...list].sort((a, b) => b.price - a.price);
    if (sort === "rating") list = [...list].sort((a, b) => b.rating - a.rating);

    return list;
  }, [category, concern, subcategory, sort]);

  return (
    <div>
      <section className="border-b border-clay/10 bg-quartz/40 px-6 pb-14 pt-20 lg:px-10 lg:pb-20 lg:pt-28">
        <div className="mx-auto max-w-7xl">
          <p className="eyebrow">The collection</p>
          <h1 className="mt-4 font-heading text-5xl leading-none text-clay lg:text-7xl">
            {activeCategory ? activeCategory.name : "Every piece"}
          </h1>
          <p className="mt-6 max-w-lg text-sm leading-relaxed text-clay/60">
            {activeCategory
              ? activeCategory.description
              : "Twelve formulas across body, face and ritual. Every one made in small batches in Lagos, and every one refillable."}
          </p>
        </div>
      </section>

      <div className="sticky top-[89px] z-40 border-b border-clay/10 bg-pearl/95 backdrop-blur-xl lg:top-[135px]">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-4 lg:flex-row lg:items-center lg:justify-between lg:px-10">
          <div className="no-scrollbar -mx-1 flex items-center gap-2 overflow-x-auto px-1">
            <Link
              to="/shop"
              search={{ concern }}
              className={`shrink-0 border px-4 py-2 text-[10px] uppercase tracking-[0.18em] transition-colors ${
                !category ? "border-clay bg-clay text-pearl" : "border-clay/15 text-clay/70 hover:border-clay"
              }`}
            >
              All
            </Link>
            {CATEGORIES.map((entry) => (
              <Link
                key={entry.slug}
                to="/shop"
                search={{ category: entry.slug, concern }}
                className={`shrink-0 border px-4 py-2 text-[10px] uppercase tracking-[0.18em] transition-colors ${
                  category === entry.slug
                    ? "border-clay bg-clay text-pearl"
                    : "border-clay/15 text-clay/70 hover:border-clay"
                }`}
              >
                {entry.name}
              </Link>
            ))}
            {subcategories.slice(1).map((sub) => (
              <button
                key={sub}
                type="button"
                onClick={() => setSubcategory(subcategory === sub ? "All" : sub)}
                className={`shrink-0 border px-4 py-2 text-[10px] uppercase tracking-[0.18em] transition-colors ${
                  subcategory === sub
                    ? "border-sand bg-sand text-clay"
                    : "border-clay/10 text-clay/50 hover:border-clay/40"
                }`}
              >
                {sub}
              </button>
            ))}
          </div>

          <div className="flex items-center justify-between gap-4">
            <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              {products.length} {products.length === 1 ? "piece" : "pieces"}
            </p>
            <label className="flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-clay/60">
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <select
                value={sort}
                onChange={(event) => setSort(event.target.value)}
                className="bg-transparent pr-1 text-[10px] uppercase tracking-[0.18em] text-clay outline-none"
              >
                {SORTS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        {concern && (
          <div className="mx-auto max-w-7xl px-6 pb-4 lg:px-10">
            <Link
              to="/shop"
              search={{ category }}
              className="inline-flex items-center gap-2 bg-clay/[0.06] px-3 py-1.5 text-[10px] uppercase tracking-[0.18em] text-clay"
            >
              Concern: {concern}
              <span className="text-clay/40">✕</span>
            </Link>
          </div>
        )}
      </div>

      <section className="mx-auto max-w-7xl px-6 py-14 lg:px-10 lg:py-20">
        {products.length === 0 ? (
          <div className="py-24 text-center">
            <p className="font-heading text-3xl text-clay">Nothing in that combination yet.</p>
            <p className="mt-3 text-sm text-muted-foreground">
              Try clearing a filter, or browse the whole collection.
            </p>
            <Link
              to="/shop"
              search={{}}
              className="mt-8 inline-block bg-clay px-8 py-3.5 text-[10px] uppercase tracking-[0.26em] text-pearl"
            >
              Reset filters
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-x-4 gap-y-12 lg:grid-cols-4 lg:gap-x-7 lg:gap-y-16">
            {products.map((product, index) => (
              <Reveal key={product.id} delay={(index % 4) * 0.06}>
                <ProductCard product={product} priority={index < 4} />
              </Reveal>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}