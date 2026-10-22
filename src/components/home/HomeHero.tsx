"use client";

import Image from "next/image";
import { useRef } from "react";
import FitText from "@/components/motion/FitText";
import BookButton from "@/components/ui/BookButton";
import { images } from "@/content/site";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";

/** Tagline and booking sit in the open sky; the wordmark anchors the bottom edge. */
export default function HomeHero() {
  const ref = useRef<HTMLElement>(null);
  const img = images.riviera;

  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.from(".hero-zoom", { scale: 1.22, duration: 2.6, ease: "expo.out", delay: 0.1 });
        gsap.from(".hero-meta > *", { y: 24, opacity: 0, duration: 1.2, ease: "expo.out", stagger: 0.08, delay: 0.4 });
        const st = { trigger: ref.current, start: "top top", end: "bottom top", scrub: true };
        gsap.to(".hero-drift", { yPercent: 18, ease: "none", scrollTrigger: st });
        gsap.to(".hero-content", { yPercent: -30, opacity: 0.2, ease: "none", scrollTrigger: st });
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="relative h-[100svh] min-h-[600px] overflow-hidden bg-ink text-paper">
      <h1 className="sr-only">Anatomy — yoga and reformer pilates studio in Bali</h1>
      <div className="hero-drift absolute inset-0">
        <div className="hero-zoom absolute inset-0">
          <Image
            src={img.src}
            alt={img.alt}
            fill
            priority
            quality={80}
            sizes="100vw"
            className="object-cover"
            style={{ objectPosition: "center 62%" }}
          />
        </div>
      </div>
      {/* Darkens only the bands that carry text: the sky at the top and the wordmark at the bottom. */}
      <div className="absolute inset-0 bg-gradient-to-b from-ink/65 via-ink/0 via-45% to-ink/60" aria-hidden />

      <div className="hero-content absolute inset-0 flex flex-col justify-between">
        <div className="hero-meta gutter flex flex-col items-start gap-6 pt-28 md:gap-8 md:pt-36">
          <p className="display max-w-[13ch] text-[clamp(30px,4vw,64px)]">Get lost in your practice.</p>
          <BookButton variant="paper" />
        </div>
        <div className="gutter pb-6 md:pb-8">
          <FitText animate="load" delay={0.25}>
            Anatomy
          </FitText>
        </div>
      </div>
    </section>
  );
}
