"use client";

import Link from "next/link";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { links } from "@/content/site";
import Arrow from "./Arrow";

const variants = {
  crimson: "bg-crimson text-paper hover:bg-ink",
  paper: "bg-paper text-ink hover:bg-crimson hover:text-paper",
  ink: "bg-ink text-paper hover:bg-crimson",
  "outline-paper": "border border-paper bg-ink/20 text-paper backdrop-blur-sm hover:bg-paper hover:text-ink",
  "outline-ink": "border border-ink/60 text-ink hover:bg-ink hover:text-paper",
} as const;

/** Pill CTA with a magnetic pull on fine pointers. Defaults to the booking link. */
export default function BookButton({
  href = links.book,
  label = "Book a class",
  variant = "crimson",
  size = "md",
  className = "",
}: {
  href?: string;
  label?: string;
  variant?: keyof typeof variants;
  size?: "sm" | "md";
  className?: string;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const external = href.startsWith("http");

  useGSAP(() => {
    const el = ref.current;
    if (!el || !window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;
    const x = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3.out" });
    const y = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3.out" });
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      x((e.clientX - r.left - r.width / 2) * 0.25);
      y((e.clientY - r.top - r.height / 2) * 0.35);
    };
    const leave = () => {
      x(0);
      y(0);
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  });

  const cls = `group inline-flex items-center justify-center gap-3 rounded-full font-bold tracking-[0.12em] transition-colors duration-300 ${
    size === "sm" ? "h-11 px-5 text-[12px]" : "h-12 px-7 text-[12px] md:h-14 md:px-8"
  } ${variants[variant]} ${className}`;

  const inner = (
    <>
      <span>{label}</span>
      <Arrow className="transition-transform duration-300 group-hover:translate-x-1" />
    </>
  );

  return external ? (
    <a ref={ref} href={href} target="_blank" rel="noopener noreferrer" className={cls}>
      {inner}
    </a>
  ) : (
    <Link ref={ref} href={href} className={cls}>
      {inner}
    </Link>
  );
}
