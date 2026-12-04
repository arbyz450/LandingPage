import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import JumpBar from "@/components/JumpBar";
import Studio from "@/components/Studio";
import Numbers from "@/components/Numbers";
import Expertise from "@/components/Expertise";
import Work from "@/components/Work";
import Process from "@/components/Process";
import Statement from "@/components/Statement";
import Faq from "@/components/Faq";
import Inquiry from "@/components/Inquiry";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { faqTitle, faqs, site } from "@/content/site";
import { organizationJsonLd, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ title: site.seo.title, description: site.seo.description, path: "/" });

export default function Home() {
  return (
    <>
      <JsonLd data={organizationJsonLd()} />
      <Navbar />
      {/* The page content sits above the footer, which is revealed beneath it. */}
      <div data-curtain className="relative z-10 bg-white shadow-[0_40px_80px_rgba(4,11,24,0.5)]">
        <main>
          <Hero />
          <JumpBar />
          <Studio />
          <Numbers />
          <Expertise />
          <Work />
          <Process />
          <Statement />
          <Faq items={faqs} title={faqTitle} tone="mist" />
          <Inquiry />
        </main>
        <span data-curtain-end aria-hidden="true" className="block h-px" />
      </div>
      <Footer />
    </>
  );
}
