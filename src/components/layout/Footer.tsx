import Link from "next/link";
import FooterWordmark from "./FooterWordmark";
import StripeBand from "@/components/ui/StripeBand";
import { links, nav } from "@/content/site";

const contact = [
  { href: links.whatsapp, label: "WhatsApp" },
  { href: links.instagram, label: "Instagram" },
  { href: links.maps, label: "Location" },
  { href: `mailto:${links.email}`, label: "Email" },
];

// 44px rows for touch; mouse users get tighter rows so the whole footer fits one screen.
const linkCls = "inline-flex min-h-11 items-center text-paper/75 transition-colors hover:text-paper pointer-fine:min-h-9";

export default function Footer() {
  return (
    <>
      <StripeBand />
      <footer className="gutter bg-ink pt-10 pb-5 text-paper md:pt-14">
        <div className="grid grid-cols-2 gap-x-6 gap-y-6 pb-8 md:grid-cols-[1.4fr_1fr_1fr] md:pb-10">
          <p className="display col-span-2 max-w-[12ch] text-[clamp(28px,3.6vw,56px)] md:col-span-1">Born in Bali.</p>
          <ul className="flex flex-col text-[12px] font-bold tracking-[0.14em]">
            {contact.map((c) => (
              <li key={c.label}>
                <a
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className={linkCls}
                >
                  {c.label}
                </a>
              </li>
            ))}
          </ul>
          <ul className="flex flex-col text-[12px] font-bold tracking-[0.14em]">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className={linkCls}>
                  {n.label}
                </Link>
              </li>
            ))}
            <li>
              <a href={links.book} target="_blank" rel="noopener noreferrer" className={linkCls}>
                Book a class
              </a>
            </li>
          </ul>
        </div>

        <FooterWordmark />

        <div className="mt-4 flex flex-col gap-1 border-t border-paper-20 pt-4 text-[12px] font-bold tracking-[0.16em] text-paper/70 sm:flex-row sm:justify-between">
          <span>Yoga · Pilates · Reformer</span>
          <span>© {new Date().getFullYear()} Anatomy</span>
        </div>
      </footer>
    </>
  );
}
