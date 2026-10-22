"use client";

import { useRef, type ElementType } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";

/** Display lines that rise out of a mask, one after another. */
export default function SplitLines({
  lines,
  as: Tag = "h2",
  className = "",
  onLoad = false,
  delay = 0,
}: {
  lines: string[];
  as?: ElementType;
  className?: string;
  onLoad?: boolean;
  delay?: number;
}) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.from(".split-line", {
          yPercent: 110,
          duration: 1.3,
          ease: "expo.out",
          stagger: 0.1,
          delay,
          scrollTrigger: onLoad ? undefined : { trigger: ref.current, start: "top 90%", once: true },
        });
      });
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} className={className} aria-label={lines.join(" ")}>
      {lines.map((l) => (
        <span key={l} className="line-mask" aria-hidden>
          <span className="split-line block">{l}</span>
        </span>
      ))}
    </Tag>
  );
}
