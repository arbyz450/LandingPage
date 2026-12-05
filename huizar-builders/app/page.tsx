import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Expertise from "@/components/Expertise";
import Commitments from "@/components/Commitments";
import Work from "@/components/Work";
import Statement from "@/components/Statement";
import Process from "@/components/Process";
import Faq from "@/components/Faq";
import Inquiry from "@/components/Inquiry";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { faqMedia, faqTitle, faqs, site } from "@/content/site";
import { organizationJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: site.seo.title, description: site.seo.description, path: "/" });

export default function Home() {
  return (
    <>
      <JsonLd data={organizationJsonLd()} />
      <Navbar />
      {/* The page content sits above the footer, which is revealed beneath it. */}
      <div data-curtain className="relative z-10 bg-white shadow-curtain">
        <main id="content" tabIndex={-1} className="outline-none">
          {/* The hero holds still while the firm's introduction slides up over it. */}
          <div className="relative">
            <Hero />
            <About />
          </div>
          <Expertise />
          <Commitments />
          <Work />
          <Statement />
          <Process />
          <Faq items={faqs} title={faqTitle} media={faqMedia} />
          <Inquiry />
        </main>
        {/* Mist, where the inquiry's wash ends, so no white seam shows above the footer. */}
        <span data-curtain-end aria-hidden="true" className="block h-3 bg-mist" />
      </div>
      <Footer />
    </>
  );
}
