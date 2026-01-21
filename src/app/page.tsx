import Hero from "@/components/Hero";
import FeatureGrid from "@/components/FeatureGrid";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import HowItWorks from "@/components/HowItWorks";
import { Marquee } from "@/components/Marquee";

export default function Home() {
  return (
    <main className="min-h-screen bg-deep-black text-white selection:bg-neon-red selection:text-black">
      {/* Top Marquee - Fixed at top or just above nav */}
      <div className="bg-black border-b border-white/10">
        <div className="max-w-[1920px] mx-auto border-x border-white/10">
          <Marquee
            items={["BTC/USD LIVE", "ETH/USD LIVE", "BASE L2", "THETANUTS V4", "YIELD FARMING", "ARCADE TRADING", "HIGH SCORES", "NO GREEKS"]}
            direction="left"
            speed={40}
            className="bg-neon-red text-black border-none py-1.5 text-xs"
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
