import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Archivo } from "next/font/google";
import { site } from "@/content/site";
import { siteUrl } from "@/lib/seo";
import SmoothScroll from "@/components/motion/SmoothScroll";
import "./globals.css";

// A hairline Bodoni whose optical-size axis sharpens the contrast at display
// sizes, set in capitals for titles, against a quiet grotesque for reading.
const serif = Bodoni_Moda({
  subsets: ["latin"],
  axes: ["opsz"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const sans = Archivo({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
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

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-US" className={`${serif.variable} ${sans.variable}`}>
      <body>
        {/* Without scripts, show the footer straight away. */}
        <noscript><style>{`[data-footer]{visibility:visible!important}`}</style></noscript>
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
