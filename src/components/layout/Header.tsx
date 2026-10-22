"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { links, nav } from "@/content/site";
import { getLenis } from "@/lib/lenis-store";
import BookButton from "@/components/ui/BookButton";

const menuLinks = [{ href: "/", label: "Home" }, ...nav];

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  // The menu belongs to the route it was opened on, so navigating closes it.
  const [openedOn, setOpenedOn] = useState<string | null>(null);
  const open = openedOn === pathname;
  const setOpen = (next: boolean | ((o: boolean) => boolean)) =>
    setOpenedOn((typeof next === "function" ? next(open) : next) ? pathname : null);

  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setHidden(y > 240 && y > last);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock scroll, make the page behind inert, move focus into the menu and trap Tab while open.
  useEffect(() => {
    const lenis = getLenis();
    if (open) lenis?.stop();
    else lenis?.start();
    document.documentElement.style.overflow = open ? "hidden" : "";
    const behind = [document.getElementById("main"), document.querySelector("footer")];
    behind.forEach((el) => el?.toggleAttribute("inert", open));

    if (open) {
      menuRef.current?.querySelector<HTMLElement>("a")?.focus();
    } else if (wasOpen.current) {
      toggleRef.current?.focus();
    }
    wasOpen.current = open;

    const onKey = (e: KeyboardEvent) => {
      if (!open) return;
      if (e.key === "Escape") {
        setOpenedOn(null);
        return;
      }
      if (e.key !== "Tab" || !menuRef.current || !toggleRef.current) return;
      const items = [toggleRef.current, ...menuRef.current.querySelectorAll<HTMLElement>("a")];
      const i = items.indexOf(document.activeElement as HTMLElement);
      const next = e.shiftKey ? (i <= 0 ? items.length - 1 : i - 1) : i === items.length - 1 ? 0 : i + 1;
      e.preventDefault();
      items[next].focus();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      behind.forEach((el) => el?.removeAttribute("inert"));
    };
  }, [open]);

  const overHero = pathname === "/" && !scrolled && !open;
  const light = overHero || open;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[transform,background-color,color,border-color] duration-500 ease-[var(--ease-out-expo)] ${
          hidden && !open ? "-translate-y-full" : "translate-y-0"
        } ${
          light
            ? "border-b border-transparent bg-transparent text-paper"
            : "border-b border-ink-15 bg-paper/85 text-ink backdrop-blur-md"
        }`}
      >
        <div className="gutter flex h-16 items-center justify-between md:h-20">
          <Link
            href="/"
            aria-label="Anatomy, home"
            className="display inline-flex min-h-11 items-center text-[22px] md:text-[26px]"
          >
            Anatomy
          </Link>

          <nav aria-label="Main" className="hidden items-center md:flex">
            <div className="flex items-center gap-10">
            {nav.map((n) => {
              const active = pathname === n.href;
              return (
                <Link
                  key={n.href}
                  href={n.href}
                  aria-current={active ? "page" : undefined}
                  className="group relative inline-flex min-h-11 items-center text-[12px] font-bold tracking-[0.14em]"
                >
                  {n.label}
                  <span
                    className={`absolute inset-x-0 bottom-2 h-px origin-left bg-current transition-transform duration-500 ease-[var(--ease-out-expo)] ${
                      active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              );
            })}
            </div>
            {/* The home hero carries its own booking button, so the header one waits until the hero scrolls away. */}
            <div
              className={`overflow-clip [overflow-clip-margin:16px] transition-[max-width,margin,opacity] duration-500 ease-[var(--ease-out-expo)] ${
                overHero ? "ml-0 max-w-0 opacity-0" : "ml-10 max-w-40 opacity-100"
              }`}
              inert={overHero}
            >
              <BookButton size="sm" label="Book" variant="crimson" />
            </div>
          </nav>

          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="-mr-2 flex h-11 items-center gap-3 px-2 text-[12px] font-bold tracking-[0.14em] md:hidden"
          >
            {open ? "Close" : "Menu"}
            <span className="relative block h-3 w-6" aria-hidden>
              <span
                className={`absolute left-0 h-px w-full bg-current transition-transform duration-500 ${open ? "top-1/2 rotate-45" : "top-0"}`}
              />
              <span
                className={`absolute left-0 h-px w-full bg-current transition-transform duration-500 ${open ? "top-1/2 -rotate-45" : "bottom-0"}`}
              />
            </span>
          </button>
        </div>
      </header>

      <div
        ref={menuRef}
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        inert={!open}
        className={`gutter fixed inset-0 z-40 flex flex-col justify-between bg-ink pt-24 pb-8 text-paper duration-700 ease-[var(--ease-in-out-quart)] md:hidden ${
          // Visible at once on open so focus can land; hidden only after the clip finishes on close.
          open
            ? "visible transition-[clip-path] [clip-path:inset(0_0_0%_0)]"
            : "invisible transition-[clip-path,visibility] [clip-path:inset(0_0_100%_0)]"
        }`}
      >
        <nav aria-label="Mobile" className="flex flex-col">
          {menuLinks.map((n, i) => (
            <div key={n.href} className="overflow-hidden border-b border-paper-20">
              <div
                className={`transition-transform duration-700 ease-[var(--ease-in-out-quart)] ${open ? "translate-y-0" : "translate-y-[110%]"}`}
                style={{ transitionDelay: open ? `${250 + i * 60}ms` : "0ms" }}
              >
                <Link
                  href={n.href}
                  aria-current={pathname === n.href ? "page" : undefined}
                  className={`display block py-4 text-[13vw] ${pathname === n.href ? "text-paper" : "text-paper/70"}`}
                >
                  {n.label}
                </Link>
              </div>
            </div>
          ))}
        </nav>
        <div
          className={`flex flex-col gap-6 transition-[opacity,transform] duration-500 ${open ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"}`}
          style={{ transitionDelay: open ? "550ms" : "0ms" }}
        >
          <BookButton variant="paper" className="w-full" />
          <div className="flex justify-between text-[12px] font-bold tracking-[0.14em] text-paper/80">
            <a href={links.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center">WhatsApp</a>
            <a href={links.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center">Instagram</a>
            <a href={links.maps} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center">Location</a>
          </div>
        </div>
      </div>
    </>
  );
}
