import { Link } from "@tanstack/react-router";
import { CATEGORIES } from "@/lib/catalog";
import Newsletter from "./Newsletter";

export default function Footer() {
  return (
    <footer className="border-t border-clay/10 bg-pearl">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div>
            <Link to="/" className="font-heading text-3xl tracking-[0.4em] text-clay">
              ORÉVIA
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Botanical skincare made in small batches in Lagos. Cold-pressed African shea, botanical oils and warm
              signature scents.
            </p>
            <div className="mt-8 max-w-xs">
              <p className="eyebrow">Join the letter</p>
              <div className="mt-3">
                <Newsletter variant="inline" />
              </div>
            </div>
          </div>

          <div>
            <p className="eyebrow">Shop</p>
            <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
              <li>
                <Link to="/shop" className="transition-colors hover:text-clay">
                  All products
                </Link>
              </li>
              {CATEGORIES.map((category) => (
                <li key={category.slug}>
                  <Link
                    to="/collections/$slug"
                    params={{ slug: category.slug }}
                    className="transition-colors hover:text-clay"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow">Company</p>
            <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
              <li>
                <Link to="/story" className="transition-colors hover:text-clay">
                  Our story
                </Link>
              </li>
              <li>
                <Link to="/journal" className="transition-colors hover:text-clay">
                  Journal
                </Link>
              </li>
              <li>
                <Link to="/testimonials" className="transition-colors hover:text-clay">
                  Testimonials
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-clay">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="eyebrow">Care</p>
            <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
              <li>
                <Link to="/contact" className="transition-colors hover:text-clay">
                  Delivery & returns
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-clay">
                  Refills & glass
                </Link>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors hover:text-clay"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href="https://www.tiktok.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors hover:text-clay"
                >
                  TikTok
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-clay/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-6 text-[10px] uppercase tracking-[0.22em] text-muted-foreground lg:flex-row lg:px-10">
          <p>© 2026 Orévia · Lagos, Nigeria</p>
          <p>Naira pricing · Delivery nationwide</p>
        </div>
      </div>
    </footer>
  );
}