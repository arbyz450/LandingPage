import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Philosophy from "@/components/Philosophy";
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
      <main>
        <Hero />
        <Philosophy />
        <Residences />
        <Services />
        <Process />
        <Statement />
        <Inquiry />
      </main>
      <Footer />
    </>
  );
}
