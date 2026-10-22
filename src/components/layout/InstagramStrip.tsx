import Image from "next/image";
import SplitLines from "@/components/motion/SplitLines";
import Reveal from "@/components/motion/Reveal";
import BookButton from "@/components/ui/BookButton";
import { images, links, type ImageKey } from "@/content/site";

const tiles: { key: ImageKey; position: string; duotone?: boolean }[] = [
  { key: "riviera", position: "center 70%" },
  { key: "legs", position: "center 40%", duotone: true },
  { key: "cove", position: "center 60%" },
  { key: "football", position: "60% center", duotone: true },
];

/** Closes every page above the footer: the Instagram handle over a gapless run of the studio's photographs. */
export default function InstagramStrip() {
  return (
    <section className="border-t border-ink-15 bg-paper pb-10 md:pb-14" aria-label="Instagram">
      <div className="gutter flex flex-col gap-6 py-10 sm:flex-row sm:items-end sm:justify-between md:py-14">
        <SplitLines lines={["@anatomybali"]} className="display text-[clamp(28px,6.4vw,112px)]" />
        <BookButton href={links.instagram} label="Follow us" variant="outline-ink" className="w-fit shrink-0" />
      </div>

      {/* One link for the whole run: four tiles to the same profile would be four identical tab stops. */}
      <a href={links.instagram} target="_blank" rel="noopener noreferrer" aria-label="See more on Instagram" className="block">
        <Reveal className="grid grid-cols-2 md:grid-cols-4" stagger={0.08} y={24}>
          {tiles.map((t) => {
            const img = images[t.key];
            return (
              <div key={t.key} className={`group relative aspect-square overflow-hidden ${t.duotone ? "duotone" : ""}`}>
                <Image
                  src={img.src}
                  alt=""
                  fill
                  quality={80}
                  sizes="(min-width: 768px) 25vw, 50vw"
                  className="object-cover transition-transform duration-[1600ms] ease-[var(--ease-out-expo)] group-hover:scale-[1.06]"
                  style={{ objectPosition: t.position }}
                />
                <div className="absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/25" aria-hidden />
              </div>
            );
          })}
        </Reveal>
      </a>
    </section>
  );
}
