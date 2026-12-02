import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Manifesto from "@/components/Manifesto";
import Window from "@/components/Window";
import Residences from "@/components/Residences";
import Services from "@/components/Services";
import Process from "@/components/Process";
import Statement from "@/components/Statement";
import Inquiry from "@/components/Inquiry";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      {/* The page content sits above the footer, which is revealed beneath it. */}
      <div data-curtain className="relative z-10 bg-white shadow-[0_40px_80px_rgba(4,11,24,0.5)]">
        <main>
          <Hero />
          <Manifesto />
          <Window />
          <Residences />
          <Services />
          <Process />
          <Statement />
          <Inquiry />
        </main>
      </div>
      <Footer />
    </>
  );
}
