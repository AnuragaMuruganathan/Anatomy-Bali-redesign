import SplitLines from "@/components/motion/SplitLines";
import BookButton from "./BookButton";
import { links } from "@/content/site";

/** Closing call to action shared by the inner pages. */
export default function CtaBand({
  lines = ["Book your", "first class."],
  tone = "paper",
}: {
  lines?: string[];
  tone?: "paper" | "ink";
}) {
  const ink = tone === "ink";
  return (
    <section className={`${ink ? "bg-ink text-paper" : "bg-paper text-ink"} gutter section-y`}>
      <div className="grid items-end gap-8 md:grid-cols-[1fr_auto] md:gap-12">
        <SplitLines lines={lines} className="display text-[clamp(34px,6.4vw,112px)]" />
        <div className="flex flex-wrap gap-3 md:flex-col md:items-stretch">
          <BookButton variant={ink ? "paper" : "crimson"} />
          <BookButton href={links.whatsapp} label="WhatsApp us" variant={ink ? "outline-paper" : "outline-ink"} />
        </div>
      </div>
    </section>
  );
}
