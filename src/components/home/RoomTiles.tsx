import Image from "next/image";
import Link from "next/link";
import Parallax from "@/components/motion/Parallax";
import Arrow from "@/components/ui/Arrow";
import NumeralPanel from "@/components/ui/NumeralPanel";
import { images, rooms } from "@/content/site";

const tileH = "h-[62svh] min-h-[460px] md:h-[80svh] md:min-h-[560px]";

/** Two gapless tiles, one per room, each opening its room on the About page. */
export default function RoomTiles() {
  return (
    <section className="grid bg-ink md:grid-cols-2" aria-label="Our rooms">
      {rooms.map((r) => {
        const img = r.image ? images[r.image] : null;
        return (
          <Link key={r.key} href={`/about#${r.key}`} className="group relative block overflow-hidden text-paper">
            {img ? (
              <Parallax reveal className={`duotone ${tileH}`} amount={10}>
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  quality={80}
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-[1600ms] ease-[var(--ease-out-expo)] group-hover:scale-[1.06]"
                  style={{ objectPosition: "center 35%" }}
                />
              </Parallax>
            ) : (
              <NumeralPanel
                value="06"
                className={`${tileH} bg-ink text-crimson transition-colors duration-700 group-hover:text-paper/15`}
              />
            )}
            <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-ink/90 via-ink/40 to-transparent" aria-hidden />
            <div className="gutter absolute inset-x-0 bottom-0 flex flex-col gap-4 pb-8 md:pb-10">
              <h2 className="display text-[clamp(44px,5.8vw,108px)]">{r.title}</h2>
              <div className="flex flex-col gap-4 border-t border-paper-20 pt-4 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
                <p className="max-w-[34ch] text-[14px] leading-[1.7] text-paper/90 md:text-[15px]">{r.line}</p>
                <span className="flex shrink-0 items-center gap-3 text-[12px] font-bold tracking-[0.12em]">
                  From {r.from}
                  <span className="grid size-11 place-items-center rounded-full border border-paper/60 transition-colors duration-300 group-hover:border-crimson group-hover:bg-crimson">
                    <Arrow />
                  </span>
                </span>
              </div>
            </div>
          </Link>
        );
      })}
    </section>
  );
}
