import Link from "next/link";
import Reveal from "@/components/motion/Reveal";
import Arrow from "@/components/ui/Arrow";
import { pricing } from "@/content/site";

const short = (p: string) => `${p.replace(/,000$/, "").replace(/,/g, ".")}K`;

/** First-timer offers for both rooms, set as oversized crimson numerals. */
export default function IntroOffers() {
  return (
    <section className="gutter section-y" aria-label="Intro offers">
      <Reveal className="grid md:grid-cols-2" stagger={0.12}>
        {pricing.map((p, i) => {
          const intro = p.rows.find((r) => r.intro)!;
          return (
            <Link
              key={p.key}
              href="/pricing"
              className={`group flex flex-col gap-4 border-t border-ink py-8 md:py-10 ${
                i === 1 ? "md:border-l md:pl-10" : "md:pr-10"
              }`}
            >
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="display text-[clamp(26px,2.4vw,40px)]">
                  <span className="lg:hidden">{p.short}</span>
                  <span className="hidden lg:inline">{p.title}</span>
                </h2>
                <span className="shrink-0 whitespace-nowrap text-[12px] font-bold tracking-[0.14em] text-ink-70">3 classes</span>
              </div>
              <p className="display text-[clamp(84px,12.5vw,230px)] text-crimson">
                <span aria-hidden>{short(intro.price)}</span>
                <span className="sr-only">{intro.price} IDR</span>
              </p>
              <div className="flex flex-col gap-3 text-[12px] font-bold tracking-[0.12em] sm:flex-row sm:items-center sm:justify-between">
                <span className="text-ink-70">
                  Intro offer · <span className="whitespace-nowrap">first-time only</span>
                </span>
                <span className="flex items-center gap-2 whitespace-nowrap transition-colors group-hover:text-crimson">
                  All prices <Arrow className="transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          );
        })}
      </Reveal>
    </section>
  );
}
