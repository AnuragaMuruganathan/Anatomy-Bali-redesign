import Image from "next/image";
import FitText from "@/components/motion/FitText";
import Parallax from "@/components/motion/Parallax";
import Reveal from "@/components/motion/Reveal";
import { images, type ImageKey } from "@/content/site";

/** Split hero for inner pages: fitted title and a fact ledger on paper, photograph bleeding off the right edge. Content sets the height, so there is no dead band under the title. */
export default function PageHero({
  title,
  line,
  image,
  facts,
  position = "center",
  duotone = false,
  hideImageOnMobile = false,
  children,
}: {
  title: string;
  line: string;
  image: ImageKey;
  facts: { value: string; label: string }[];
  position?: string;
  duotone?: boolean;
  hideImageOnMobile?: boolean;
  children?: React.ReactNode;
}) {
  const img = images[image];
  return (
    <section className="grid grid-cols-1 md:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
      <div className="gutter flex flex-col gap-10 pt-24 pb-8 md:gap-14 md:pt-32 md:pb-12">
        <h1 className="sr-only">{title}</h1>
        <FitText animate="load" delay={0.1}>
          {title}
        </FitText>
        <Reveal className="flex flex-col">
          {facts.map((f) => (
            <div key={f.label} className="flex items-baseline justify-between gap-4 border-t border-ink-15 py-3 md:py-4">
              <span className="display text-[clamp(22px,2.6vw,44px)] tabular-nums">{f.value}</span>
              <span className="text-right text-[12px] font-bold tracking-[0.12em] text-ink-70">{f.label}</span>
            </div>
          ))}
          <div className="flex flex-col gap-5 border-t border-ink pt-5 md:flex-row md:items-center md:justify-between">
            <p className="max-w-[34ch] text-[15px] leading-[1.7] md:text-[16px]">{line}</p>
            {children}
          </div>
        </Reveal>
      </div>
      <Parallax
        className={`h-[58svh] md:h-auto md:min-h-[480px] ${duotone ? "duotone" : ""} ${hideImageOnMobile ? "hidden md:block" : ""}`}
        amount={14}
      >
        <Image
          src={img.src}
          alt={img.alt}
          fill
          priority={!hideImageOnMobile}
          quality={80}
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover"
          style={{ objectPosition: position }}
        />
      </Parallax>
    </section>
  );
}
