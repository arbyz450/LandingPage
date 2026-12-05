import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Manrope } from "next/font/google";
import { site } from "@/content/site";
import { siteUrl } from "@/lib/seo";
import SmoothScroll from "@/components/motion/SmoothScroll";
import "./globals.css";

// Two families. A hairline Bodoni (variable, with an optical-size axis that
// sharpens the contrast at display sizes) for titles, labels and single italic
// lines, set at weight 400 only; and Manrope for reading, at 400, 500 and 600.
// Both are self-hosted by next/font and preloaded.
//
// next/font has no metrics for Bodoni Moda, so its automatic fallback is off
// and "Bodoni Moda Fallback" (globals.css) stands in while the font loads: a
// Times-metric face resized to Bodoni's capitals, so titles keep their line
// breaks when the real font arrives (no layout shift).
const display = Bodoni_Moda({
  subsets: ["latin"],
  axes: ["opsz"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
  adjustFontFallback: false,
  fallback: ["Bodoni Moda Fallback", "Georgia", "serif"],
});

const text = Manrope({
  subsets: ["latin"],
  variable: "--font-text",
  display: "swap",
  fallback: ["system-ui", "-apple-system", "Segoe UI", "sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: site.seo.title, template: `%s | ${site.name}` },
  description: site.seo.description,
  applicationName: site.name,
  openGraph: { type: "website", siteName: site.name, locale: "en_US" },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = { themeColor: "#ffffff", colorScheme: "light" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-US" className={`${display.variable} ${text.variable}`}>
      <body>
        {/* Without scripts, show the footer straight away. */}
        <noscript><style>{`[data-footer]{visibility:visible!important}`}</style></noscript>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
