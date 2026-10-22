"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";

/** Clips an oversized child and drifts it against the scroll. Optionally opens with a clip reveal. */
export default function Parallax({
  children,
  className = "",
  amount = 12,
  reveal = false,
}: {
  children: ReactNode;
  className?: string;
  amount?: number;
  reveal?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.fromTo(
          ".parallax-inner",
          { yPercent: -amount / 2 },
          {
            yPercent: amount / 2,
            ease: "none",
            scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
        if (reveal) {
          gsap.from(ref.current, {
            clipPath: "inset(14% 6% 14% 6%)",
            duration: 1.6,
            ease: "expo.out",
            scrollTrigger: { trigger: ref.current, start: "top 85%", once: true },
          });
        }
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <div className="parallax-inner absolute inset-x-0 -inset-y-[10%]">{children}</div>
    </div>
  );
}
