import { AnimatePresence, motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { Minus, Plus, X } from "lucide-react";
import { Image } from "@/components/ui/image";
import { useCart } from "@/lib/cart";
import { formatNaira, FREE_SHIPPING_FROM } from "@/lib/format";

export default function CartDrawer() {
  const { open, setOpen, lines, subtotal, setQuantity, remove, count } = useCart();
  const remaining = Math.max(0, FREE_SHIPPING_FROM - subtotal);
  const progress = Math.min(100, (subtotal / FREE_SHIPPING_FROM) * 100);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[97] bg-clay/40 backdrop-blur-[2px]"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 32, stiffness: 260 }}
            className="fixed right-0 top-0 z-[98] flex h-full w-full max-w-md flex-col bg-quartz"
          >
            <div className="flex items-center justify-between border-b border-clay/10 px-6 py-5">
              <div>
                <p className="eyebrow text-clay/50">Your ritual</p>
                <p className="mt-1 font-heading text-2xl text-clay">
                  {count === 0 ? "Empty" : `${count} ${count === 1 ? "piece" : "pieces"}`}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close bag"
                className="rounded-full border border-clay/15 p-2 text-clay transition hover:bg-clay hover:text-pearl"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6">
              {lines.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
                  <p className="font-heading text-3xl text-clay">Nothing chosen yet.</p>
                  <p className="max-w-xs text-sm text-clay/60">
                    Start with the Ivory Butter and build from there.
                  </p>
                  <Link
                    to="/shop"
                    onClick={() => setOpen(false)}
                    className="mt-2 bg-clay px-7 py-3 text-[10px] uppercase tracking-[0.26em] text-pearl"
                  >
                    Shop the collection
                  </Link>
                </div>
              ) : (
                <ul className="divide-y divide-clay/10">
                  {lines.map((line) => (
                    <li key={line.id} className="flex gap-4 py-5">
                      <Link
                        to="/product/$slug"
                        params={{ slug: line.slug }}
                        onClick={() => setOpen(false)}
                        className="h-28 w-20 shrink-0 overflow-hidden bg-pearl"
                      >
                        <Image src={line.image} alt={line.name} className="h-full w-full object-cover" />
                      </Link>
                      <div className="flex min-w-0 flex-1 flex-col">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <p className="font-heading text-lg leading-tight text-clay">{line.name}</p>
                            <p className="mt-0.5 text-[9px] uppercase tracking-[0.2em] text-clay/50">
                              {line.size}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => remove(line.id)}
                            aria-label={`Remove ${line.name}`}
                            className="text-clay/40 transition hover:text-clay"
                          >
                            <X className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <div className="mt-auto flex items-center justify-between pt-4">
                          <div className="flex items-center border border-clay/20">
                            <button
                              type="button"
                              onClick={() => setQuantity(line.id, line.quantity - 1)}
                              aria-label="Decrease quantity"
                              className="px-2 py-1 text-clay/70 transition hover:text-clay"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="w-7 text-center text-xs tabular-nums text-clay">
                              {line.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => setQuantity(line.id, line.quantity + 1)}
                              aria-label="Increase quantity"
                              className="px-2 py-1 text-clay/70 transition hover:text-clay"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                          <p className="text-sm tabular-nums text-clay">
                            {formatNaira(line.price * line.quantity)}
                          </p>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {lines.length > 0 && (
              <div className="border-t border-clay/10 bg-pearl/60 px-6 py-6">
                <div className="mb-2 flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-clay/60">
                  <span>{remaining > 0 ? `${formatNaira(remaining)} to free delivery` : "Free delivery unlocked"}</span>
                  <span>{Math.round(progress)}%</span>
                </div>
                <div className="h-px w-full bg-clay/15">
                  <motion.div
                    className="h-px bg-clay"
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>

                <div className="mt-6 flex items-baseline justify-between">
                  <span className="eyebrow text-clay/60">Subtotal</span>
                  <span className="font-heading text-2xl text-clay">{formatNaira(subtotal)}</span>
                </div>

                <Link
                  to="/checkout"
                  onClick={() => setOpen(false)}
                  className="mt-5 block w-full bg-clay py-4 text-center text-[10px] uppercase tracking-[0.28em] text-pearl transition hover:bg-clay/90"
                >
                  Continue to checkout
                </Link>
                <p className="mt-3 text-center text-[10px] tracking-[0.08em] text-clay/50">
                  Delivery calculated at checkout · Lagos same week
                </p>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}