import type { Metadata } from "next";
import Link from "next/link";
import Navbar, { Arrow } from "@/components/Navbar";
import { ILLUSTRATIVE } from "@/lib/media";
import Lines from "@/components/motion/Lines";
import { elevationSvg } from "@/components/blueprintMarkup";
import styles from "@/components/ServiceHero.module.css";

// Never indexed (Next also marks 404 responses noindex); its links are followed.
export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true, googleBot: { index: false, follow: true } },
};

/**
 * The inner-page plate without the slide-over: the elevation drawing draws
 * itself, the heading rises line by line, then the way back fades in.
 */
export default function NotFound() {
  return (
    <>
      <Navbar />
      <main id="content" tabIndex={-1} data-header="dark" className="hero-intro flex min-h-[max(100svh,560px)] flex-col bg-white py-2 outline-none md:py-3">
        <section aria-labelledby="nf-title" className="plate flex flex-1 flex-col bg-plate">
          <div data-hero-wipe className="absolute inset-0">
            {/* Starts below the bar, so its gridline heads and dimensions
                never run under the bar's links and pill. */}
            <div
              className="absolute bottom-0 right-0 top-20 w-full opacity-50 md:w-[70%] lg:top-24 [&>svg]:h-full [&>svg]:w-full"
              aria-hidden="true"
              data-hero-drawing
              dangerouslySetInnerHTML={{ __html: elevationSvg }}
            />
          </div>
          <div aria-hidden="true" className={`${styles.layer} ${styles.left}`} />

          <div className="container-site relative z-10 flex flex-1 flex-col justify-end pb-14 pt-28 md:pb-20">
            <p data-hero-fade style={{ ["--i" as string]: 0 }} className="label leading-[1.4] text-azure-light">(404)</p>
            <h1 id="nf-title" className="title mt-6 max-w-[72rem] text-display-xl text-white md:mt-8">
              <Lines lines={["This page", "*is not on the drawings.*"]} />
            </h1>
            <div data-hero-fade style={{ ["--i" as string]: 3 }} className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-4 md:mt-12">
              <Link href="/" className="btn btn-ice">Back to home</Link>
              <Link href="/services" className="link-caps">All services <Arrow /></Link>
              <p className="caps leading-[1.4] text-white/60 sm:ml-auto">{ILLUSTRATIVE}</p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
