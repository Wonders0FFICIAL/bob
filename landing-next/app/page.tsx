import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Trust from "@/components/Trust";
import ChaosWave from "@/components/ChaosWave";
import DeepDives from "@/components/DeepDives";
import HowItWorks from "@/components/HowItWorks";
import LiveRoom from "@/components/LiveRoom";
import Watch from "@/components/Watch";
import Inside from "@/components/Inside";
import Roadmap from "@/components/Roadmap";
import Team from "@/components/Team";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Trust />
        <ChaosWave />
        <LiveRoom />
        <DeepDives />
        <HowItWorks />
        <Watch />
        <Inside />
        <Roadmap />
        <Team />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
