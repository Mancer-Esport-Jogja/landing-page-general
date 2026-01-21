"use client";

import { useEffect, useState, useMemo } from "react";
import { motion } from "framer-motion";

interface Kline {
    time: number;
    open: number;
    high: number;
    low: number;
    close: number;
}

export const BinanceChart = () => {
    const [data, setData] = useState<Kline[]>([]);
    const [loading, setLoading] = useState(true);
    const [priceChange, setPriceChange] = useState(0);

    useEffect(() => {
        const fetchData = async () => {
            try {
                // Fetch BTC/USDT 1h candles
                const res = await fetch("https://api.binance.com/api/v3/klines?symbol=BTCUSDT&interval=15m&limit=50");
                const raw = await res.json();
                const formatted = raw.map((d: any) => ({
                    time: d[0],
                    open: parseFloat(d[1]),
                    high: parseFloat(d[2]),
                    low: parseFloat(d[3]),
                    close: parseFloat(d[4]),
                }));

                setData(formatted);

                const first = formatted[0].close;
                const last = formatted[formatted.length - 1].close;
                setPriceChange(((last - first) / first) * 100);

                setLoading(false);
            } catch (e) {
                console.error("Failed to fetch binance data", e);
                setLoading(false);
            }
        };

        fetchData();
        const interval = setInterval(fetchData, 10000);
        return () => clearInterval(interval);
    }, []);

    const { path, areaPath, min, max } = useMemo(() => {
        if (data.length === 0) return { path: "", areaPath: "", min: 0, max: 0 };

        const prices = data.map((d) => d.close);
        const min = Math.min(...prices);
        const max = Math.max(...prices);
        const range = max - min;

        // Dimensions
        const width = 400; // viewBox width
        const height = 150; // viewBox height

        const points = prices.map((price, i) => {
            const x = (i / (prices.length - 1)) * width;
            const y = height - ((price - min) / range) * height; // Invert Y for SVG
            return `${x},${y}`;
        });

        const path = `M${points.join(" L")}`;
        const areaPath = `${path} L${width},${height} L0,${height} Z`;

        return { path, areaPath, min, max };
    }, [data]);

    if (loading) return (
        <div className="h-full w-full flex items-center justify-center text-xs text-slate-600 font-pixel animate-pulse">
            [ ESTABLISHING UPLINK ]
        </div>
    );

    const isGreen = priceChange >= 0;
    const color = isGreen ? "#22c55e" : "#ef4444"; // green-500 : red-500

    return (
        <div className="relative w-full h-full overflow-hidden">
            {/* Grid Background */}
            <div className="absolute inset-0 opacity-10"
                style={{ backgroundImage: `linear-gradient(${color} 1px, transparent 1px), linear-gradient(90deg, ${color} 1px, transparent 1px)`, backgroundSize: '20px 20px' }}>
            </div>

            <svg viewBox="0 0 400 150" className="w-full h-full preserve-3d" preserveAspectRatio="none">
                <defs>
                    <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor={color} stopOpacity="0.2" />
                        <stop offset="100%" stopColor={color} stopOpacity="0" />
                    </linearGradient>
                </defs>
                <path d={areaPath} fill="url(#chartGradient)" />
                <motion.path
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    d={path}
                    fill="none"
                    stroke={color}
                    strokeWidth="2"
                    vectorEffect="non-scaling-stroke"
                    className="drop-shadow-[0_0_8px_rgba(0,0,0,0.5)]"
                />
            </svg>

            {/* Live Indicator */}
            <div className="absolute top-2 right-2 flex items-center gap-1.5 px-2 py-1 bg-black/80 border border-white/10 rounded backdrop-blur-sm">
                <div className={`w-1.5 h-1.5 rounded-full animate-pulse ${isGreen ? "bg-green-500" : "bg-red-500"}`}></div>
                <span className={`text-[9px] font-mono ${isGreen ? "text-green-500" : "text-red-500"}`}>
                    LIVE {data[data.length - 1]?.close.toLocaleString()}
                </span>
            </div>
        </div>
    );
};
