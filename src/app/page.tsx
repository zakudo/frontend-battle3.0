import MatrixRain from "@/components/effects/MatrixRain";
import CustomCursor from "@/components/cursor/CustomCursor";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import BentoFeatures from "@/components/BentoFeatures";
import Pricing from "@/components/Pricing";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <CustomCursor />
      <MatrixRain />
      <div className="relative z-10">
        <Navbar />

        <main>
          <Hero />
          <BentoFeatures />
          <Pricing />
      </main>

      <Footer />
      </div>
    </>
  );
}