import type { Metadata } from "next";
import { Archivo, Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { StickyCallBar } from "@/components/StickyCallBar";
import { localBusinessJsonLd, SITE_URL } from "@/lib/seo";
import { business } from "@/lib/content";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "HVAC & Sheet Metal in Marlborough & Northborough MA | Pro-Fast",
    template: "%s | Pro-Fast Sheet Metal & Ductwork",
  },
  description:
    "Precision HVAC service and custom sheet metal fabrication for homes and businesses across MetroWest & Central MA. Licensed, insured, 24/7 emergency. Call 508-981-7055.",
  keywords: [
    "HVAC Marlborough MA",
    "sheet metal fabrication",
    "ductwork Northborough",
    "AC installation MetroWest",
    "commercial HVAC Massachusetts",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: business.name,
    title: "Precision HVAC & Sheet Metal — Done Fast, Done Right.",
    description:
      "Residential comfort and commercial fabrication from one MetroWest team. Licensed, insured, and 24/7 when it counts.",
    // OG image auto-wired from app/opengraph-image.tsx
  },
  twitter: {
    card: "summary_large_image",
    title: "Pro-Fast Sheet Metal & Ductwork",
    description:
      "Precision HVAC & custom sheet metal for MetroWest MA. Call 508-981-7055.",
  },
  alternates: { canonical: "/" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${inter.variable} h-full`}
    >
      <body className="flex min-h-full flex-col bg-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessJsonLd()),
          }}
        />
        <Header />
        {/* pb on mobile clears the sticky call bar */}
        <main className="flex-1 pb-14 lg:pb-0">{children}</main>
        <Footer />
        <StickyCallBar />
      </body>
    </html>
  );
}
