"use client";

import Image from "next/image";
import { useRef } from "react";
import BookButton from "@/components/ui/BookButton";
import { images, links } from "@/content/site";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";

/** Pinned finale: the cove photograph opens from a framed window to full bleed. */
export default function ClosingCta() {
  const ref = useRef<HTMLElement>(null);
  const img = images.coveWide;

  useGSAP(
    () => {
      // Phones start from a wide window: the desktop side insets would leave a sliver on a narrow screen.
      const build = (from: string) => () => {
        const tl = gsap.timeline({
          scrollTrigger: { trigger: ref.current, start: "top top", end: "+=90%", scrub: 0.6, pin: true },
        });
        tl.fromTo(".cta-frame", { clipPath: from }, { clipPath: "inset(0% 0% 0% 0%)", ease: "none" })
          .fromTo(".cta-img", { scale: 1.3 }, { scale: 1, ease: "none" }, 0)
          .from(".cta-copy > *", { y: 60, opacity: 0, stagger: 0.08, ease: "power2.out", duration: 0.5 }, 0.45);
      };
      const mm = gsap.matchMedia();
      mm.add(`${MOTION_OK} and (min-width: 768px)`, build("inset(16% 22% 16% 22%)"));
      mm.add(`${MOTION_OK} and (max-width: 767px)`, build("inset(10% 6% 10% 6%)"));
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="relative h-[100svh] min-h-[560px] overflow-hidden bg-paper">
      <div className="cta-frame absolute inset-0">
        <div className="cta-img absolute inset-0">
          <Image
            src={img.src}
            alt={img.alt}
            fill
            quality={80}
            sizes="100vw"
            className="object-cover"
            style={{ objectPosition: "center 40%" }}
          />
        </div>
        <div className="absolute inset-0 bg-ink/45" aria-hidden />
      </div>
      <div className="cta-copy gutter relative flex h-full flex-col items-center justify-center gap-8 text-center text-paper">
        <h2 className="display text-[clamp(48px,10.5vw,190px)]">
          Book your
          <br />
          class
        </h2>
        <div className="flex flex-wrap justify-center gap-3">
          <BookButton variant="crimson" />
          <BookButton href={links.whatsapp} label="WhatsApp us" variant="outline-paper" />
        </div>
      </div>
    </section>
  );
}
