import type { Metadata, Viewport } from "next";
import { Libre_Bodoni, Archivo } from "next/font/google";
import { site } from "@/content/site";
import SmoothScroll from "@/components/motion/SmoothScroll";
import "./globals.css";

// A book-weight Bodoni for headlines, set against a sturdy grotesque:
// the classic pairing of engineering firms and architectural monographs.
const serif = Libre_Bodoni({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const sans = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: site.seo.title,
  description: site.seo.description,
  openGraph: { title: site.seo.title, description: site.seo.description, type: "website", images: ["/images/hero.jpg"] },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
