"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP, MOTION_OK } from "@/lib/gsap";

/** Endless ticker that speeds up with scroll velocity and pauses on hover. Under reduced motion it sets as a static, wrapping line. */
export default function Marquee({ items, className = "" }: { items: string[]; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        const el = ref.current!;
        const loop = gsap.to(".marquee-track", { xPercent: -50, duration: 30, ease: "none", repeat: -1 });
        const speed = gsap.quickTo(loop, "timeScale", { duration: 0.8, ease: "power3.out" });
        ScrollTrigger.create({
          trigger: el,
          start: "top bottom",
          end: "bottom top",
          onUpdate: (self) => speed(1 + Math.min(Math.abs(self.getVelocity()) / 350, 6)),
        });
        const settle = window.setInterval(() => speed(1), 300);
        const pause = () => loop.pause();
        const play = () => loop.play();
        el.addEventListener("pointerenter", pause);
        el.addEventListener("pointerleave", play);
        return () => {
          window.clearInterval(settle);
          el.removeEventListener("pointerenter", pause);
          el.removeEventListener("pointerleave", play);
        };
      });
    },
    { scope: ref },
  );

  const run = items.flatMap((t) => [t, "✦"]);
  const star = <span className="px-[0.6em] text-[0.4em] opacity-60">✦</span>;

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <p className="sr-only">{items.join(". ")}</p>
      <div className="marquee-track flex w-max motion-reduce:hidden" aria-hidden>
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center">
            {[...run, ...run].map((t, i) =>
              t === "✦" ? (
                <span key={i}>{star}</span>
              ) : (
                <span key={i} className="display whitespace-nowrap px-[0.2em]">{t}</span>
              ),
            )}
          </div>
        ))}
      </div>
      <div className="gutter hidden flex-wrap items-center justify-center gap-y-2 text-[0.5em] motion-reduce:flex" aria-hidden>
        {items.map((t, i) => (
          <span key={t} className="flex items-center">
            <span className="display whitespace-nowrap">{t}</span>
            {i < items.length - 1 && star}
          </span>
        ))}
      </div>
    </div>
  );
}
