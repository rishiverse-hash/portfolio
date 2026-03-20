"use client";

import React from 'react';
import { motion } from 'framer-motion';

export function CinematicBackground() {
    return (
        <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#6B6060]">
            {/* Animated gradient glow backdrop */}
            <motion.div
                animate={{
                    scale: [1, 1.1, 1],
                    opacity: [0.3, 0.4, 0.3],
                }}
                transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="absolute -top-[20%] -left-[10%] w-[60%] h-[60%] sm:w-[50%] sm:h-[50%] rounded-full bg-gradient-to-br from-[#B6BC0C]/10 to-[#DFDEA1]/5 blur-[100px] sm:blur-[120px]"
            />
            <motion.div
                animate={{
                    scale: [1, 1.15, 1],
                    opacity: [0.2, 0.35, 0.2],
                }}
                transition={{
                    duration: 15,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="absolute bottom-[-10%] sm:-bottom-[20%] right-[-10%] sm:-right-[10%] w-[70%] h-[70%] sm:w-[60%] sm:h-[60%] rounded-full bg-gradient-to-tl from-[#776767]/50 to-[#B6BC0C]/10 blur-[120px] sm:blur-[150px]"
            />

            {/* Noise texture overlay for cinematic grain */}
            <div
                className="absolute inset-0 opacity-[0.04] mix-blend-overlay"
                style={{
                    backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.85\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")',
                }}
            />

            {/* Subtle vignette for depth */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,rgba(0,0,0,0.6)_150%)]" />
        </div>
    );
}
