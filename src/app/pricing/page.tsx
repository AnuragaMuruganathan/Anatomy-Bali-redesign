import type { Metadata } from "next";
import PageHero from "@/components/ui/PageHero";
import CtaBand from "@/components/ui/CtaBand";
import PriceBoard from "@/components/pricing/PriceBoard";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Mat yoga + pilates from 200,000 IDR. Reformer from 300,000 IDR. Intro offers for first-timers.",
};

export default function PricingPage() {
  return (
    <>
      <PageHero
        title="Pricing"
        line="Single classes, packs or unlimited."
        image="cove"
        position="center 30%"
        hideImageOnMobile
        facts={[
          { value: "200K", label: "Mat, from" },
          { value: "300K", label: "Reformer, from" },
          { value: "03", label: "Intro classes · from 300K" },
        ]}
      />

      <PriceBoard />
      <CtaBand />
    </>
  );
}
