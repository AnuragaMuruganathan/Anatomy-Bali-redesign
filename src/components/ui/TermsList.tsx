"use client";

import { useEffect, useState } from "react";
import { links, terms } from "@/content/site";
import { getLenis } from "@/lib/lenis-store";

const slug = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
const num = (i: number) => String(i + 1).padStart(2, "0");

/** Renders a clause, turning the studio email into a mailto link. */
function Clause({ text }: { text: string }) {
  const parts = text.split(links.email);
  return (
    <p>
      {parts.map((part, i) => (
        <span key={i}>
          {part}
          {i < parts.length - 1 && (
            <a href={`mailto:${links.email}`} className="underline decoration-crimson underline-offset-4 hover:text-crimson">
              {links.email}
            </a>
          )}
        </span>
      ))}
    </p>
  );
}

/** Sticky index on the left that tracks the clause in view; every clause open on the right. */
export default function TermsList() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const els = terms.map((t) => document.getElementById(slug(t.title))).filter(Boolean) as HTMLElement[];
    const onScroll = () => {
      const line = window.innerHeight * 0.3;
      let current = 0;
      els.forEach((el, i) => {
        if (el.getBoundingClientRect().top <= line) current = i;
      });
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const jump = (i: number) => {
    const el = document.getElementById(slug(terms[i].title));
    if (!el) return;
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(el, { offset: -100 });
    else el.scrollIntoView({ block: "start" });
  };

  return (
    <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-16">
      <nav aria-label="Terms index" className="hidden md:block">
        <ol className="sticky top-28 flex flex-col">
          {terms.map((t, i) => (
            <li key={t.title}>
              <button
                type="button"
                onClick={() => jump(i)}
                aria-current={active === i ? "true" : undefined}
                className={`flex min-h-11 w-full items-center gap-4 border-b border-ink-15 text-left text-[12px] font-bold tracking-[0.12em] transition-colors hover:text-crimson ${
                  active === i ? "text-crimson" : ""
                }`}
              >
                <span className="w-7 shrink-0 tabular-nums opacity-70">{num(i)}</span>
                {t.title}
              </button>
            </li>
          ))}
        </ol>
      </nav>

      <div className="border-t border-ink">
        {terms.map((t, i) => (
          <section key={t.title} id={slug(t.title)} className="scroll-mt-28 border-b border-ink-15 py-6 md:py-8">
            <h2 className="flex items-center gap-4">
              <span className="w-7 shrink-0 text-[12px] font-bold tracking-[0.12em] text-crimson tabular-nums">{num(i)}</span>
              <span className="display text-[clamp(20px,2vw,30px)]">{t.title}</span>
            </h2>
            <div className="font-text mt-4 flex max-w-[64ch] flex-col gap-3 pl-11 text-[15px] leading-[1.7] tracking-normal text-ink/85 normal-case md:text-[16px]">
              {t.body.map((b) => (
                <Clause key={b} text={b} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
