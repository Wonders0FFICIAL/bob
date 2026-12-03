import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Trust from "@/components/Trust";
import ChaosWave from "@/components/ChaosWave";
import DeepDives from "@/components/DeepDives";
import HowItWorks from "@/components/HowItWorks";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Trust />
        <ChaosWave />
        <DeepDives />
        <HowItWorks />
      </main>
      <Footer />
    </>
  );
}
