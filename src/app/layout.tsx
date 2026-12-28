import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { WhatsAppIcon } from "@/components/Icons";
import { MobileBar } from "@/components/MobileBar";
import { JsonLd } from "@/components/JsonLd";
import { businessLd, websiteLd } from "@/lib/schema";
import { site, SITE_URL, wa } from "@/lib/site";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `Photographer in Kuala Lumpur & Selangor | ${site.name}`, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name }],
  creator: site.name,
  publisher: site.name,
  category: "Photography",
  formatDetection: { telephone: true },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  other: {
    "geo.region": "MY-14",
    "geo.placename": "Kuala Lumpur",
    "geo.position": "3.1390;101.6869",
    ICBM: "3.1390, 101.6869",
  },
};

export const viewport: Viewport = { themeColor: "#0a0a0a", width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-MY" className={`${inter.variable} antialiased`}>
      <body>
        <JsonLd graph={[businessLd(), websiteLd()]} />
        <Header />
        <main>{children}</main>
        <Footer />
        <a
          href={wa()}
          target="_blank"
          rel="noopener"
          data-wa="floating"
          aria-label="Chat with Triple Frame on WhatsApp"
          className="fixed bottom-5 right-5 z-40 hidden size-14 place-items-center rounded-full border border-white/30 bg-ink text-white transition-transform active:scale-95 md:grid"
        >
          <WhatsAppIcon className="size-6" />
        </a>
        <MobileBar />
      </body>
    </html>
  );
}
