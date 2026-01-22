import Hero from "@/components/Hero";
import FeatureGrid from "@/components/FeatureGrid";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import HowItWorks from "@/components/HowItWorks";
import { Marquee } from "@/components/Marquee";

export default function Home() {
  return (
    <main className="min-h-screen bg-deep-black text-white selection:bg-neon-red selection:text-black">
      {/* Top Marquee - Fixed below Navbar */}
      <div className="fixed top-16 left-0 w-full h-10 z-50 bg-black border-b border-white/10">
        <div className="max-w-[1920px] mx-auto border-x border-white/10">
          <Marquee
            items={["BTC/USD LIVE", "ETH/USD LIVE", "BASE L2", "THETANUTS V4", "YIELD FARMING", "ARCADE TRADING", "HIGH SCORES", "NO GREEKS"]}
            direction="left"
            speed={40}
            className="bg-neon-green text-black border-none text-xs"
          />
        </div>
      </div>

      <Navbar />
      <Hero />
      <HowItWorks />
      <FeatureGrid />
      <Footer />
    </main>
  );
}
