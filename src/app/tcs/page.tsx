import type { Metadata } from "next";
import FitText from "@/components/motion/FitText";
import TermsList from "@/components/ui/TermsList";
import BookButton from "@/components/ui/BookButton";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Studio policies: late entry, cancellations, passes, refunds and waiver.",
};

export default function TermsPage() {
  return (
    <>
      <section className="gutter pt-28 pb-8 md:pt-36 md:pb-12">
        <h1 className="sr-only">Terms and conditions</h1>
        <div className="md:w-1/2">
          <FitText animate="load" delay={0.1}>
            T&amp;Cs
          </FitText>
        </div>
        <div className="mt-6 flex flex-col gap-5 border-t border-ink pt-5 md:flex-row md:items-center md:justify-between">
          <p className="text-[13px] font-bold tracking-[0.12em] md:text-[14px]">
            By booking online, you agree to Anatomy’s policies.
          </p>
          <BookButton size="sm" />
        </div>
      </section>

      <section className="gutter pb-16 md:pb-24">
        <TermsList />
      </section>
    </>
  );
}
