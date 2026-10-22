import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/ui/PageHero";
import CtaBand from "@/components/ui/CtaBand";
import NumeralPanel from "@/components/ui/NumeralPanel";
import Arrow from "@/components/ui/Arrow";
import Parallax from "@/components/motion/Parallax";
import Reveal from "@/components/motion/Reveal";
import ScrubText from "@/components/motion/ScrubText";
import SplitLines from "@/components/motion/SplitLines";
import { effect, images, type ImageKey } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description: "Natural light, raw finishes, an infrared mat room and six Felvon reformers. Everything provided.",
};

const roomRows: {
  key: string;
  title: string;
  line: string;
  specs: string[];
  image?: ImageKey;
  position?: string;
  ink: boolean;
}[] = [
  {
    key: "mat",
    title: "Mat Room",
    line: "Powered by infrared, warming the body from within — like a European summer glow.",
    specs: ["Infrared heat", "Yoga & pilates", "Props provided"],
    image: "legs",
    position: "center 40%",
    ink: false,
  },
  {
    key: "reformer",
    title: "Reformer Room",
    line: "Six state-of-the-art Felvon reformers. The perfect balance of elegance and performance.",
    specs: ["6 Felvon reformers", "Grip socks required", "Props provided"],
    ink: true,
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About"
        line="Two rooms, built to get lost in."
        image="football"
        position="50% center"
        duotone
        facts={[
          { value: "Natural light", label: "Both rooms" },
          { value: "Raw finishes", label: "Throughout" },
          { value: "Infrared heat", label: "Mat room" },
        ]}
      />

      <section className="gutter section-y border-t border-ink-15">
        <ScrubText
          text="Spaces designed to elevate your energy during your practice."
          className="display text-[clamp(30px,5.2vw,92px)]"
        />
      </section>

      {roomRows.map((r, i) => {
        const img = r.image ? images[r.image] : null;
        const media = `min-h-[52svh] md:min-h-[560px] ${i % 2 ? "md:order-2" : ""}`;
        return (
          <section
            key={r.key}
            id={r.key}
            className={`grid scroll-mt-16 grid-cols-1 md:min-h-[70svh] md:grid-cols-2 ${r.ink ? "bg-ink text-paper" : "bg-paper text-ink"}`}
          >
            {img ? (
              <Parallax reveal className={`duotone ${media}`} amount={12}>
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  quality={80}
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                  style={{ objectPosition: r.position }}
                />
              </Parallax>
            ) : (
              <NumeralPanel
                value="06"
                label="Felvon reformers"
                className={`bg-ink text-crimson ${media}`}
                labelClassName="text-paper/70"
              />
            )}
            <div className="gutter flex flex-col justify-center gap-8 py-12 md:py-16">
              <SplitLines lines={r.title.split(" ")} className="display text-[clamp(40px,5.4vw,104px)]" />
              <Reveal className="flex flex-col gap-6">
                <p className="max-w-[34ch] text-[15px] leading-[1.7] md:text-[17px]">{r.line}</p>
                <ul
                  className={`flex flex-wrap gap-x-5 gap-y-2 border-t pt-5 text-[12px] font-bold tracking-[0.12em] ${
                    r.ink ? "border-paper-20 text-paper/80" : "border-ink-15 text-ink-70"
                  }`}
                >
                  {r.specs.map((s, j) => (
                    <li key={s} className="flex items-center gap-5">
                      {s}
                      {j < r.specs.length - 1 && <span aria-hidden className="size-1 rounded-full bg-current" />}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/pricing"
                  className="group inline-flex min-h-11 w-fit items-center gap-3 text-[12px] font-bold tracking-[0.12em]"
                >
                  {r.title.split(" ")[0]} prices
                  <Arrow className="transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </Reveal>
            </div>
          </section>
        );
      })}

      <section className="gutter section-y bg-crimson text-paper">
        <SplitLines lines={["The Anatomy", "Effect"]} className="display text-[clamp(44px,8vw,150px)]" />
        <p className="mt-6 text-[15px] leading-[1.7] md:text-[17px]">Travel light. We’ve got you covered.</p>
        <Reveal className="mt-10 grid border-t border-paper/40 md:mt-14 md:grid-cols-3" stagger={0.1}>
          {effect.map((e, i) => (
            <div
              key={e.title}
              className={`flex flex-col gap-3 border-b border-paper/25 py-6 md:border-b-0 md:py-8 ${
                i > 0 ? "md:border-l md:border-paper/40 md:pl-8" : "md:pr-8"
              }`}
            >
              <h3 className="display text-[clamp(26px,2.8vw,48px)]">{e.title}</h3>
              <p className="text-[15px] leading-[1.6] text-paper/90 md:text-[16px]">{e.line}</p>
            </div>
          ))}
        </Reveal>
      </section>

      <CtaBand lines={["So what are you", "waiting for…"]} />
    </>
  );
}
