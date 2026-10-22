import HomeHero from "@/components/home/HomeHero";
import RoomTiles from "@/components/home/RoomTiles";
import IntroOffers from "@/components/home/IntroOffers";
import ClosingCta from "@/components/home/ClosingCta";
import ScrubText from "@/components/motion/ScrubText";
import Reveal from "@/components/motion/Reveal";
import Marquee from "@/components/motion/Marquee";

const facts = [
  { value: "02", label: "Rooms" },
  { value: "06", label: "Felvon reformers" },
  { value: "03", label: "Intro classes" },
];

export default function Home() {
  return (
    <>
      <HomeHero />

      <section className="gutter section-y">
        <ScrubText
          text="A yoga & pilates studio like no other."
          className="display text-[clamp(34px,6vw,108px)]"
        />
        <Reveal className="mt-10 grid border-t border-ink md:mt-14 md:grid-cols-3" stagger={0.1}>
          {facts.map((f, i) => (
            <div
              key={f.label}
              className={`flex items-center gap-5 border-b border-ink-15 py-5 md:flex-col md:items-start md:gap-3 md:border-b-0 md:py-6 ${
                i > 0 ? "md:border-l md:border-ink md:pl-8" : ""
              }`}
            >
              <span className="display w-[2.4ch] shrink-0 text-[clamp(32px,3.6vw,60px)] tabular-nums md:w-auto">{f.value}</span>
              <span className="text-[12px] font-bold tracking-[0.12em] text-ink-70">{f.label}</span>
            </div>
          ))}
        </Reveal>
      </section>

      <RoomTiles />

      <Marquee
        items={["Born in Bali", "Mat", "Reformer", "Infrared"]}
        className="bg-ink py-5 text-[clamp(36px,6.5vw,112px)] text-paper md:py-7"
      />

      <IntroOffers />
      <ClosingCta />
    </>
  );
}
