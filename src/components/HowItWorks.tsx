"use client";

import { Section } from "./Section";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight01Icon, Wallet01Icon, Target01Icon, MedalFirstPlaceIcon } from "@hugeicons/core-free-icons";

const steps = [
    {
        id: "01",
        title: "CONNECT",
        desc: "Link your wallet to the Base Network. No registration required.",
        icon: Wallet01Icon,
        color: "text-blue-400",
        border: "border-blue-500"
    },
    {
        id: "02",
        title: "TARGET",
        desc: "Predict the market direction. MOON for up, DOOM for down.",
        icon: Target01Icon,
        color: "text-neon-red",
        border: "border-neon-red"
    },
    {
        id: "03",
        title: "PROFIT",
        desc: "Win the trade, collect the yield, and climb the leaderboard.",
        icon: MedalFirstPlaceIcon,
        color: "text-yellow-400",
        border: "border-yellow-500"
    }
];

export default function HowItWorks() {
    return (
        <Section className="bg-[#080808] border-t border-white/10">
            <div className="max-w-7xl mx-auto px-6 w-full">
                <div className="mb-20 text-center">
                    <div className="inline-block px-4 py-2 border border-white/20 rounded-full text-xs font-mono text-gray-400 mb-6 uppercase tracking-widest">
                        System Interface
                    </div>
                    <h2 className="text-4xl md:text-6xl font-pixel mb-6">HOW TO PLAY</h2>
                    <p className="text-gray-400 max-w-xl mx-auto text-lg">
                        Three simple steps to start earning yield on your crypto assets.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8 relative">
                    {/* Connecting Line */}
                    <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-white/20 to-transparent border-t border-dashed border-white/20 -z-0"></div>

                    {steps.map((step, idx) => (
                        <div key={idx} className="relative z-10 bg-[#0A0A0A] p-6 border-2 border-white/10 hover:border-white/30 transition-all group hover:-translate-y-2">
                            <div className={`w-16 h-16 bg-black border-2 ${step.border} flex items-center justify-center mb-6 mx-auto shadow-[0_0_15px_rgba(0,0,0,0.5)] group-hover:scale-110 transition-transform`}>
                                <HugeiconsIcon icon={step.icon} className={`w-8 h-8 ${step.color}`} />
                            </div>
                            <div className="text-center">
                                <div className="text-4xl font-pixel text-white/5 absolute top-4 right-4">{step.id}</div>
                                <h3 className="text-2xl font-bold font-mono mb-3 group-hover:text-white transition-colors">{step.title}</h3>
                                <p className="text-gray-400 leading-relaxed text-sm">
                                    {step.desc}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </Section>
    );
}
