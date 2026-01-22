"use client";

import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight01Icon, Target01Icon } from "@hugeicons/core-free-icons";
import { motion } from "framer-motion";
import { BinanceChart } from "./BinanceChart";

export default function Hero() {
    return (
        <div className="relative min-h-[90vh] overflow-hidden flex flex-col justify-center bg-[#050505] pt-32 md:pt-32">
            {/* Background Gradients */}
            <div className="absolute top-0 left-0 w-full h-[500px] bg-[#FF2E2E]/5 blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-full h-[500px] bg-[#4ADE80]/5 blur-[120px] pointer-events-none" />

            {/* Main Content */}
            <div className="relative z-10 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center flex-grow">
                <div className="max-w-2xl pt-10 lg:pt-0">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="inline-flex items-center gap-2 px-3 py-1 rounded-none border border-neon-red/30 bg-neon-red/5 text-neon-red text-xs font-mono mb-6 backdrop-blur-sm"
                    >
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full bg-neon-red opacity-75"></span>
                            <span className="relative inline-flex h-2 w-2 bg-neon-red"></span>
                        </span>
                        <span>LIVE ON BASE MAINNET</span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="text-5xl md:text-7xl lg:text-8xl font-pixel leading-[1.1] mb-6 tracking-tight"
                    >
                        <span className="text-white uppercase mb-2 inline-block">TRADE OPTIONS.</span> <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF2E2E] to-[#00c450] uppercase inline-block">PLAY THE MARKET.</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="text-lg md:text-xl text-gray-400 mb-8 max-w-xl leading-relaxed border-l-2 border-neon-red/50 pl-6"
                    >
                        Gamified DeFi options powered by Thetanuts V4.
                        No complex Greeks. Just <span className="text-white font-bold">High Scores</span>.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                        className="flex flex-wrap items-center gap-4"
                    >
                        <button className="relative px-8 py-4 bg-[#FF2E2E] text-black font-bold font-mono tracking-wider hover:translate-x-1 hover:-translate-y-1 transition-transform border border-[#FF2E2E] group">
                            <span className="absolute inset-0 border-2 border-black translate-x-1 translate-y-1 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform pointer-events-none"></span>
                            <span className="flex items-center gap-2 uppercase font-pixel tracking-tighter">Enter Arcade <HugeiconsIcon icon={ArrowRight01Icon} className="w-4 h-4" /></span>
                        </button>
                        <button className="px-8 py-4 border border-white/20 text-white font-bold font-mono tracking-wider hover:bg-white/5 transition-all flex items-center gap-2 group">
                            <HugeiconsIcon icon={Target01Icon} className="w-4 h-4 text-gray-400 group-hover:text-neon-red transition-colors" />
                            TUTORIAL
                        </button>
                    </motion.div>
                </div>

                {/* Right side visual (Arcade UI - Hunt Terminal with LIVE CHART) */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.7, delay: 0.4 }}
                    className="relative perspective-1000"
                >
                    <div className="absolute -inset-2 bg-gradient-to-r from-neon-red to-purple-600 opacity-30 blur-2xl rounded-lg animate-pulse"></div>
                    <div className="relative bg-[#0A0A0A] border-4 border-slate-800 rounded-xl p-0 font-mono text-sm overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)] transform rotate-y-6 hover:rotate-y-0 transition-transform duration-700">

                        {/* Tactical Header */}
                        <div className="bg-slate-900 px-4 py-3 flex items-center justify-between border-b-2 border-slate-800">
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 bg-red-500 rounded-sm animate-pulse shadow-[0_0_6px_rgba(239,68,68,0.6)]"></div>
                                <span className="text-xs font-pixel text-slate-400 tracking-wider">TACTICAL // HUNT MODE</span>
                            </div>
                            <div className="flex gap-1">
                                <div className="w-2 h-2 bg-slate-700 rounded-full"></div>
                                <div className="w-2 h-2 bg-slate-700 rounded-full"></div>
                                <div className="w-2 h-2 bg-slate-700 rounded-full"></div>
                            </div>
                        </div>

                        {/* Main Display Area */}
                        <div className="p-6 bg-black relative min-h-[420px]">
                            <div className="absolute inset-0 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')] opacity-20"></div>
                            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/5 to-transparent h-1 opacity-20 animate-scanline pointer-events-none"></div>

                            {/* Asset Header */}
                            <div className="flex justify-between items-center mb-6">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-slate-800 flex items-center justify-center border border-slate-700">
                                        <span className="text-lg">₿</span>
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-2">
                                            <span className="text-white font-bold text-xl tracking-tight">BTC/USDT</span>
                                        </div>
                                        <span className="text-[10px] text-slate-500">BINANCE ORACLE FEED</span>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <span className="block text-[10px] text-slate-500">24H VOL</span>
                                    <span className="text-white font-mono">$42.8B</span>
                                </div>
                            </div>

                            {/* Live Chart Container */}
                            <div className="h-40 mb-6 w-full bg-slate-900/30 border border-slate-800 relative rounded-sm overflow-hidden">
                                <BinanceChart />
                            </div>

                            {/* Target Buttons */}
                            <div className="grid grid-cols-2 gap-4 mb-6">
                                <button className="h-24 bg-green-500/5 border-2 border-green-500/30 hover:border-green-500 hover:bg-green-500/10 transition-all flex flex-col items-center justify-center gap-1 group relative overflow-hidden">
                                    <div className="absolute inset-0 bg-green-500/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                                    <span className="text-green-500 font-pixel text-lg relative z-10">MOON</span>
                                    <span className="text-[9px] text-green-400/70 font-mono relative z-10">TARGET &gt; $90K</span>
                                </button>
                                <button className="h-24 bg-red-500/5 border-2 border-red-500/30 hover:border-red-500 hover:bg-red-500/10 transition-all flex flex-col items-center justify-center gap-1 group relative overflow-hidden">
                                    <div className="absolute inset-0 bg-red-500/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                                    <span className="text-red-500 font-pixel text-lg relative z-10">DOOM</span>
                                    <span className="text-[9px] text-red-400/70 font-mono relative z-10">TARGET &lt; $80K</span>
                                </button>
                            </div>

                            {/* Action Button */}
                            <button className="w-full py-4 bg-green-500 text-black font-pixel text-sm font-bold border-b-4 border-green-700 hover:brightness-110 active:border-b-0 active:translate-y-1 transition-all shadow-[0_0_20px_rgba(34,197,94,0.3)]">
                                INITIATE SEQUENCE
                            </button>
                        </div>
                    </div>
                </motion.div>
            </div>

        </div>
    );
}
