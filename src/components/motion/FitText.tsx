"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";

/** Scales a single line of display text so it spans its container exactly. Decorative: pages carry the real heading. */
export default function FitText({
  children,
  className = "",
  animate,
  delay = 0,
}: {
  children: string;
  className?: string;
  animate?: "load" | "scroll";
  delay?: number;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const text = useRef<HTMLSpanElement>(null);

  // Measure the line's width in ems once per font load; container units handle every resize after that.
  useLayoutEffect(() => {
    const t = text.current;
    if (!t) return;
    const measure = () => {
      t.style.fontSize = "100px";
      const ems = t.scrollWidth / 100;
      t.style.fontSize = `calc(100cqw / ${ems.toFixed(4)})`;
    };
    measure();
    document.fonts?.ready.then(measure);
    document.fonts?.addEventListener("loadingdone", measure);
    return () => document.fonts?.removeEventListener("loadingdone", measure);
  }, [children]);

  useGSAP(
    () => {
      if (!animate) return;
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.from(".fit-char", {
          yPercent: 105,
          duration: 1.4,
          ease: "expo.out",
          stagger: 0.05,
          delay,
          scrollTrigger: animate === "scroll" ? { trigger: wrap.current, start: "top 95%", once: true } : undefined,
        });
      });
    },
    { scope: wrap },
  );

  return (
    <div ref={wrap} className={`w-full min-w-0 ${className}`} style={{ containerType: "inline-size" }} aria-hidden>
      <span
        ref={text}
        className="display inline-block overflow-hidden whitespace-nowrap pb-[0.04em] align-bottom"
        style={{ fontSize: `calc(100cqw / ${(children.length * 0.9).toFixed(1)})`, transition: "none" }}
      >
        {children.split("").map((c, i) => (
          <span key={i} className="fit-char inline-block">
            {c === " " ? " " : c}
          </span>
        ))}
      </span>
    </div>
  );
}
