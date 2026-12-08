import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { Search, X } from "lucide-react";
import { Image } from "@/components/ui/image";
import { PRODUCTS } from "@/lib/catalog";
import { formatNaira } from "@/lib/format";

export default function SearchOverlay({ open, onClose }) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (!open) setQuery("");
  }, [open]);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const results = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return PRODUCTS.slice(0, 4);
    return PRODUCTS.filter((product) =>
      `${product.name} ${product.subtitle} ${product.category} ${product.subcategory} ${product.concerns.join(" ")}`
        .toLowerCase()
        .includes(term)
    ).slice(0, 6);
  }, [query]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[95] bg-pearl/97 backdrop-blur-xl"
        >
          <div className="mx-auto max-w-3xl px-6 pt-24">
            <div className="flex items-center justify-between">
              <p className="eyebrow">Search the collection</p>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="rounded-full border border-clay/15 p-2 text-clay transition hover:bg-clay hover:text-pearl"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-8 flex items-center gap-4 border-b border-clay/20 pb-4">
              <Search className="h-5 w-5 text-muted-foreground" />
              <input
                autoFocus
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Try “shea”, “serum”, “dryness”…"
                className="w-full bg-transparent font-heading text-3xl text-clay outline-none placeholder:text-muted-foreground/60"
              />
            </div>

            <ul className="mt-8 space-y-1">
              {results.map((product) => (
                <li key={product.id}>
                  <Link
                    to="/product/$slug"
                    params={{ slug: product.slug }}
                    onClick={onClose}
                    className="flex items-center gap-5 py-3 transition hover:bg-clay/[0.04]"
                  >
                    <div className="h-16 w-14 shrink-0 overflow-hidden bg-muted">
                      <Image src={product.image} alt={product.name} className="h-full w-full object-cover" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-heading text-lg text-clay">{product.name}</p>
                      <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                        {product.subtitle}
                      </p>
                    </div>
                    <p className="text-sm tabular-nums text-clay">{formatNaira(product.price)}</p>
                  </Link>
                </li>
              ))}
              {results.length === 0 && (
                <li className="py-10 text-center text-sm text-muted-foreground">
                  Nothing matched that. Try “butter”, “oil” or “mask”.
                </li>
              )}
            </ul>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}