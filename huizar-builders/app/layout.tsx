import type { Metadata, Viewport } from "next";
import { Libre_Bodoni, Archivo } from "next/font/google";
import { site } from "@/content/site";
import { siteUrl } from "@/lib/seo";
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
  metadataBase: new URL(siteUrl),
  title: { default: site.seo.title, template: `%s | ${site.name}` },
  description: site.seo.description,
  keywords: site.seo.keywords,
  applicationName: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name,
    locale: "en_US",
    title: site.seo.title,
    description: site.seo.description,
  },
  twitter: { card: "summary_large_image", title: site.seo.title, description: site.seo.description },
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
