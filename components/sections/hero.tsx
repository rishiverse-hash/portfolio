"use client";

import React from "react";
import { motion } from "framer-motion";

export default function HeroSection() {
    return (
        <section
            id="home"
            className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#1A1616]"
        >
            {/* Full Background Image */}
            <div className="absolute inset-0 z-0 bg-black">
                <img
                    src="/hero-bg.jpg"
                    alt="Adwaid Sajeevan"
                    className="w-full h-full object-cover"
                />
                {/* Subtle overlay to ensure text readability */}
                <div className="absolute inset-0 bg-black/10 mix-blend-multiply" />
            </div>

            {/* Main Content Overlay Container */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                className="relative z-10 w-full h-screen p-8 sm:p-12 lg:p-16 flex flex-col justify-between"
            >
                {/* Top Section: Empty (formerly Name and Tags) */}
                <div className="w-full flex justify-between items-start pt-4 sm:pt-8">
                </div>

                {/* Middle Section: Title and Description */}
                <div className="flex-1 w-full flex flex-col items-center justify-center mt-12 mb-20 px-4 sm:px-12 lg:px-24 text-center">
                    <motion.p 
                        initial={{ opacity: 0, y: 365 }}
                        animate={{ opacity: 1, y: 350 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                        className="text-sm sm:text-base lg:text-lg uppercase tracking-[0.6em] font-medium text-[#DEDEDE]/80"
                        style={{ textShadow: "0px 2px 10px rgba(0,0,0,0.4)" }}
                    >
                        Developer · Creator · Explorer
                    </motion.p>
                </div>

                {/* Bottom Section */}
                <div className="w-full border-t border-[#D9D9D9]/30 pt-8 pb-4 flex flex-col sm:flex-row justify-between items-center sm:items-end gap-6 sm:gap-0 relative z-20 px-2 lg:px-8">

                    {/* Left: Year */}
                    <span
                        className="font-serif text-sm lg:text-base tracking-[0.2em] opacity-90 text-[#DFDEA1] drop-shadow-md"
                        style={{ fontFamily: "var(--font-playfair)" }}
                    >
                        2026
                    </span>

                    {/* Center: SLIDER / LIST */}
                    <span className="text-xs lg:text-sm uppercase tracking-[0.4em] font-semibold opacity-90 text-[#DEDEDE] drop-shadow-md">
                        Slider / List
                    </span>

                    {/* Right: Empty (formerly Navigation Links) */}
                    <div className="flex flex-col text-sm lg:text-base tracking-widest gap-2 text-center sm:text-right relative z-30 drop-shadow-xl">
                    </div>
                </div>
            </motion.div>
        </section>
    );
}
