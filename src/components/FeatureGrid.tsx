"use client";

import { HugeiconsIcon } from "@hugeicons/react";
import { Target01Icon, ChartIncreaseIcon, Shield01Icon, UserGroupIcon, FlashIcon, Coins01Icon } from "@hugeicons/core-free-icons";
import { Section } from "./Section";

const features = [
    {
        title: "HUNT MODE",
        description: "Snipe the market. Predict price direction (Moon/Doom) with fixed-risk spreads. No complex Greeks.",
        icon: Target01Icon,
        className: "lg:col-span-2 border-neon-red/50",
        iconColor: "text-neon-red"
    },
    {
        title: "FARM MODE",
        description: "Be the house. Provide liquidity to vaults and earn passive yield from option premiums.",
        icon: Coins01Icon,
        className: "border-neon-green/50",
        iconColor: "text-neon-green"
    },
    {
        title: "Powered by Base",
        description: "Scalable, fast, and cheap transactions on Coinbase's L2 network.",
        icon: FlashIcon,
        className: "border-blue-500/30",
        iconColor: "text-blue-500"
    },
    {
        title: "Zero Liquidation Risk",
        description: "Options are fully collateralized. Sleep safe knowing your downside is capped.",
        icon: Shield01Icon,
        className: "lg:col-span-2 border-green-500/30",
        iconColor: "text-green-500"
    },
    {
        title: "Social Flexing",
        description: "Share your winning streaks directly on Farcaster. Prove your alpha.",
        icon: UserGroupIcon,
        className: "border-orange-500/30",
        iconColor: "text-orange-500"
    },
    {
        title: "Thetanuts Backend",
        description: "Built on battle-tested institutional-grade options infrastructure.",
        icon: ChartIncreaseIcon,
        className: "border-white/30",
        iconColor: "text-white"
    },
];

export default function FeatureGrid() {
    return (
        <Section className="bg-deep-black">
            <div className="max-w-7xl mx-auto px-6">
                <div className="mb-16">
                    <h2 className="text-3xl md:text-5xl font-pixel mb-6 leading-tight">
                        DEFI OPTIONS. <br />
                        <span className="text-neon-green uppercase">SIMPLIFIED.</span>
                    </h2>
                    <p className="text-gray-400 max-w-2xl text-lg font-mono">
                        Stop trading complex derivatives. Start playing the market.
                        Abstracted complexity for the next generation of traders.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {features.map((feature, idx) => (
                        <div
                            key={idx}
                            className={`
                group relative bg-[#090909] p-8 border hover:bg-[#111] transition-all duration-300
                ${feature.className}
              `}
                        >
                            <div className="absolute top-0 right-0 p-4 opacity-20 group-hover:opacity-100 transition-opacity">
                                <div className="w-2 h-2 rounded-full bg-white"></div>
                            </div>

                            <div className="absolute top-4 right-4 text-white/5 font-pixel text-4xl select-none group-hover:text-white/10 transition-colors">
                                {`0${idx + 1}`}
                            </div>

                            <div className={`w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform ${feature.iconColor}`}>
                                <HugeiconsIcon icon={feature.icon} className="w-6 h-6" />
                            </div>

                            <h3 className="text-xl font-bold mb-3 font-mono tracking-wider">{feature.title}</h3>
                            <p className="text-gray-400 leading-relaxed text-sm">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </Section>
    );
}
