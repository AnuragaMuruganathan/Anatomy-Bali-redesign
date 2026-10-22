"use client";

import { useState } from "react";
import Reveal from "@/components/motion/Reveal";
import { pricing } from "@/content/site";

/** Both price lists side by side on desktop; a segmented switch picks one on mobile. */
export default function PriceBoard() {
  const [active, setActive] = useState(pricing[0].key);
  const activeIndex = pricing.findIndex((p) => p.key === active);

  return (
    <section className="gutter section-y pb-0" aria-label="Prices">
      <div role="group" aria-label="Room" className="relative mb-8 grid grid-cols-2 rounded-full border border-ink p-1 md:hidden">
        <span
          aria-hidden
          className="absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full bg-ink transition-transform duration-500 ease-[var(--ease-out-expo)]"
          style={{ transform: `translateX(${activeIndex * 100}%)` }}
        />
        {pricing.map((p) => (
          <button
            key={p.key}
            type="button"
            aria-pressed={active === p.key}
            aria-controls={`prices-${p.key}`}
            onClick={() => setActive(p.key)}
            className={`relative h-11 rounded-full text-[12px] font-bold tracking-[0.12em] transition-colors duration-300 ${
              active === p.key ? "text-paper" : "text-ink"
            }`}
          >
            {p.short}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2">
        {pricing.map((p, i) => (
          <div
            key={p.key}
            id={`prices-${p.key}`}
            className={`${active === p.key ? "block" : "hidden"} md:block ${
              i === 1 ? "md:border-l md:border-ink md:pl-10" : "md:pr-10"
            }`}
          >
            <h2 className="display border-b border-ink pb-5 text-[clamp(22px,2.5vw,44px)]">{p.title}</h2>
            <Reveal as="ul" stagger={0.06} y={24}>
              {p.rows.map((r) => (
                <li
                  key={r.label}
                  className={`flex flex-col gap-1 border-b border-ink-15 py-5 md:py-6 ${r.intro ? "text-crimson" : ""}`}
                >
                  <div className="flex items-baseline gap-3">
                    <span className="text-[12px] font-bold tracking-[0.12em] md:text-[13px]">{r.label}</span>
                    <span className="leader" aria-hidden />
                    <span className="display whitespace-nowrap text-[clamp(22px,2.4vw,40px)] tabular-nums">{r.price}</span>
                  </div>
                  {r.note && <span className="text-[12px] tracking-[0.1em]">{r.note}</span>}
                </li>
              ))}
              {p.footnote && (
                <li className="py-5 text-[12px] font-bold leading-[1.7] tracking-[0.1em] text-ink-70">{p.footnote}</li>
              )}
            </Reveal>
          </div>
        ))}
      </div>

      <p className="mt-6 text-[12px] font-bold tracking-[0.14em] text-ink-70 md:mt-8 md:text-right">All prices in IDR</p>
    </section>
  );
}
