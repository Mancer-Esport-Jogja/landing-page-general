"use client";

import { motion } from "framer-motion";
import React from "react";

interface MarqueeProps {
    items: string[];
    direction?: "left" | "right";
    speed?: number;
    className?: string;
}

export const Marquee: React.FC<MarqueeProps> = ({
    items,
    direction = "left",
    speed = 20,
    className = "",
}) => {
    return (
        <div className={`flex overflow-hidden whitespace-nowrap bg-neon-red text-black border-y-2 border-black ${className}`}>
            <motion.div
                className="flex gap-8 py-2 font-bold font-mono tracking-wider text-sm uppercase items-center"
                initial={{ x: 0 }}
                animate={{ x: direction === "left" ? "-50%" : "50%" }}
                transition={{
                    repeat: Infinity,
                    ease: "linear",
                    duration: speed,
                }}
                style={{ width: "max-content" }}
            >
                {[...items, ...items, ...items, ...items, ...items, ...items].map((item, idx) => (
                    <React.Fragment key={idx}>
                        <span>{item}</span>
                        <span className="w-2 h-2 bg-black rotate-45" />
                    </React.Fragment>
                ))}
            </motion.div>
        </div>
    );
};
