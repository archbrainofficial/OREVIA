import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { Menu, Search, ShoppingBag, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useCart } from "@/lib/cart";
import SearchOverlay from "./SearchOverlay";

const NAV = [
  { label: "Home", to: "/" },
  { label: "Shop", to: "/shop" },
  { label: "Body", to: "/collections/body" },
  { label: "Face", to: "/collections/face" },
  { label: "Rituals", to: "/collections/rituals" },
  { label: "Story", to: "/story" },
  { label: "Journal", to: "/journal" },
  { label: "Contact", to: "/contact" },
];

export default function Header() {
  const { count, setOpen } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-[60] border-b bg-pearl/95 backdrop-blur-xl transition-colors duration-300",
          scrolled ? "border-clay/10" : "border-clay/[0.06]"
        )}
      >
        <div className="bg-quartz">
          <p className="mx-auto max-w-7xl truncate px-4 py-2 text-center text-[9px] uppercase tracking-[0.26em] text-clay/70">
            Welcome to ORÉVIA · Complimentary delivery over ₦50,000
          </p>
        </div>

        <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 lg:gap-8 lg:px-10 lg:py-4">
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            className="-ml-2 p-2 text-clay lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>

          <Link
            to="/"
            className="font-heading text-lg tracking-[0.36em] text-clay transition-opacity hover:opacity-70 lg:text-2xl lg:tracking-[0.42em]"
          >
            ORÉVIA
          </Link>

          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="hidden flex-1 items-center gap-3 border border-clay/15 bg-pearl/60 px-4 py-2.5 text-left text-[11px] text-clay/45 transition-colors hover:border-clay/35 lg:flex"
          >
            <Search className="h-4 w-4" />
            Search skincare, butters, oils...
          </button>

          <div className="ml-auto flex items-center gap-1 lg:ml-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search"
              className="p-2 text-clay transition-opacity hover:opacity-60 lg:hidden"
            >
              <Search className="h-[18px] w-[18px]" />
            </button>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open bag"
              className="relative p-2 text-clay transition-opacity hover:opacity-60"
            >
              <ShoppingBag className="h-[18px] w-[18px]" />
              {count > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-clay px-1 text-[9px] font-medium text-pearl">
                  {count}
                </span>
              )}
            </button>
          </div>
        </div>

        <nav className="hidden border-t border-clay/10 lg:block">
          <div className="mx-auto flex max-w-7xl items-center justify-center gap-8 px-10 py-3">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: item.to === "/" }}
                className="text-[10px] uppercase tracking-[0.22em] text-clay/65 transition-colors hover:text-clay"
                activeProps={{ className: "text-clay" }}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[96] overflow-y-auto bg-pearl lg:hidden"
          >
            <div className="flex min-h-full flex-col px-6 py-5">
              <div className="flex items-center justify-between">
                <span className="font-heading text-lg tracking-[0.36em] text-clay">ORÉVIA</span>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close menu"
                  className="p-2 text-clay"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="mt-10 flex flex-col">
                {NAV.map((item, index) => (
                  <motion.div
                    key={item.to}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 * index + 0.08, duration: 0.45 }}
                  >
                    <Link
                      to={item.to}
                      onClick={() => setMenuOpen(false)}
                      className="block border-b border-clay/10 py-3.5 font-heading text-3xl font-light text-clay"
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <div className="mt-auto space-y-2 pt-8 text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                <Link to="/testimonials" onClick={() => setMenuOpen(false)} className="block py-1">
                  Testimonials
                </Link>
                <p className="pt-4 normal-case tracking-[0.02em] text-clay/50">
                  Complimentary delivery in Lagos over ₦50,000.
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}