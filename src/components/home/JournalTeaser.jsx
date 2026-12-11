import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Image } from "@/components/ui/image";
import { JOURNAL } from "@/lib/catalog";
import Reveal from "@/components/site/Reveal";

export default function JournalTeaser() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
      <Reveal>
        <div className="flex items-end justify-between gap-6 border-b border-clay/10 pb-6">
          <div>
            <p className="eyebrow">The journal</p>
            <h2 className="mt-3 font-heading text-4xl leading-none text-clay lg:text-6xl">Slow reading</h2>
          </div>
          <Link
            to="/journal"
            className="group hidden items-center gap-2 text-[10px] uppercase tracking-[0.24em] text-clay sm:inline-flex"
          >
            All entries
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </Reveal>

      <div className="mt-12 grid gap-8 md:grid-cols-3">
        {JOURNAL.map((entry, index) => (
          <Reveal key={entry.slug} delay={index * 0.08}>
            <Link to="/journal" className="group block">
              <div className="aspect-[3/2] overflow-hidden bg-muted">
                <Image
                  src={entry.image}
                  alt={entry.title}
                  className="h-full w-full object-cover transition-transform [transition-duration:1400ms] [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                />
              </div>
              <div className="mt-5 flex items-center gap-3 text-[9px] uppercase tracking-[0.24em] text-muted-foreground">
                <span>{entry.kicker}</span>
                <span className="h-px w-4 bg-clay/20" />
                <span>{entry.readTime}</span>
              </div>
              <h3 className="mt-3 font-heading text-2xl leading-snug text-clay transition-colors group-hover:text-cocoa">
                {entry.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{entry.excerpt}</p>
            </Link>
          </Reveal>
        ))}
      </div>
    </section>
  );
}