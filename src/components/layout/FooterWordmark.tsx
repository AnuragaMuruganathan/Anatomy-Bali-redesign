"use client";

import { usePathname } from "next/navigation";
import FitText from "@/components/motion/FitText";

/** The giant wordmark closes every page except home, which already opens with it. */
export default function FooterWordmark() {
  const pathname = usePathname();
  if (pathname === "/") return null;
  return (
    <div className="border-t border-paper-20 pt-6 md:pt-8">
      <FitText animate="scroll">Anatomy</FitText>
    </div>
  );
}
