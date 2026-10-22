import type { Metadata, Viewport } from "next";
import { DM_Sans, Syncopate } from "next/font/google";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import InstagramStrip from "@/components/layout/InstagramStrip";
import SmoothScroll from "@/components/motion/SmoothScroll";
import { links } from "@/content/site";
import "./globals.css";

const syncopate = Syncopate({
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
  variable: "--font-syncopate",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
  variable: "--font-dm-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.anatomybali.com"),
  title: { default: "Anatomy — Yoga & Reformer Pilates, Bali", template: "%s — Anatomy Bali" },
  description:
    "A yoga and pilates studio like no other. Infrared mat room, six Felvon reformers, everything provided. Born in Bali.",
  openGraph: {
    type: "website",
    siteName: "Anatomy",
    images: [{ url: "/images/og.jpg", width: 1200, height: 630, alt: "Anatomy, Bali" }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#100544",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HealthClub",
  name: "Anatomy",
  url: "https://www.anatomybali.com",
  email: links.email,
  image: "https://www.anatomybali.com/images/og.jpg",
  sameAs: [links.instagram],
  hasMap: links.maps,
  priceRange: "IDR 200,000 – 3,000,000",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${syncopate.variable} ${dmSans.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:rounded-full focus:bg-crimson focus:px-5 focus:py-3 focus:text-paper"
        >
          Skip to content
        </a>
        <SmoothScroll />
        <Header />
        <main id="main">
          {children}
          <InstagramStrip />
        </main>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
