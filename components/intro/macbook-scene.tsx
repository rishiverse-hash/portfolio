"use client";

import React, { useRef } from "react";
import {
    motion,
    useScroll,
    useTransform,
    useSpring,
} from "framer-motion";

export default function MacbookScene({
    children,
}: {
    children: React.ReactNode;
}) {
    const containerRef = useRef<HTMLDivElement>(null);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"],
    });

    /* ─── Lid rotation: 0–40% scroll → closed(-85°) to open(0°) ─── */
    const lidAngleRaw = useTransform(scrollYProgress, [0, 0.4], [-85, 0]);
    const lidAngle = useSpring(lidAngleRaw, { stiffness: 80, damping: 15 });

    /* ─── Camera tilt: 50–85% → -20° to 0° ─── */
    const cameraTiltRaw = useTransform(scrollYProgress, [0.5, 0.85], [-20, 0]);
    const cameraTilt = useSpring(cameraTiltRaw, { stiffness: 60, damping: 18 });

    /* ─── Screen content opacity: 20–35% → fade in ─── */
    const screenOpacityScale = useTransform(scrollYProgress, [0.2, 0.35], [0, 1]);

    /* ─── Zoom: 50–85% → scale up ─── */
    const scaleRaw = useTransform(scrollYProgress, [0.5, 0.85], [1, 5.5]);
    const scale = useSpring(scaleRaw, { stiffness: 60, damping: 18 });

    /* ─── Frame opacity: fades out during zoom ─ */
    const frameOpacityScale = useTransform(scrollYProgress, [0.65, 0.8], [1, 0]);

    // The base extends 540px below the hinge. When closed, to perfectly center the entire shape,
    // we shift it UP by 270px (-270). As it opens, we smoothly shift back to 0 so the open device
    // (screen above, base below) is naturally centered around the hinge.
    const yRaw = useTransform(scrollYProgress, [0, 0.5, 0.85], [-270, 0, 0]);
    const y = useSpring(yRaw, { stiffness: 60, damping: 18 });

    /* ─── Transition to portfolio: 85–100% ─── */
    const introOpacityScale = useTransform(scrollYProgress, [0.85, 0.95], [1, 0]);
    const portfolioOpacityScale = useTransform(scrollYProgress, [0.85, 0.95], [0, 1]);

    return (
        <>
            <div ref={containerRef} className="relative h-[400vh]">
                <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden bg-[#1a1616]">
                    {/* Global Perspective Container */}
                    <div style={{ perspective: "2500px" }} className="w-full h-full flex items-center justify-center">

                        <motion.div
                            style={{
                                scale,
                                rotateX: cameraTilt,
                                y,
                                opacity: introOpacityScale,
                                transformStyle: "preserve-3d",
                            }}
                            className="relative w-[800px] h-[520px]"
                        >
                            {/* ─── BASE ─── */}
                            <motion.div
                                style={{
                                    width: "100%",
                                    height: "540px",
                                    transformOrigin: "50% 0%",
                                    rotateX: 90,
                                    transformStyle: "preserve-3d",
                                    opacity: frameOpacityScale,
                                }}
                                className="absolute top-[520px] left-0"
                            >
                                {/* Base Top Face (Keyboard Deck) */}
                                <div className="absolute inset-0 rounded-[30px] bg-gradient-to-b from-[#3a3535] to-[#2c2828] p-8 shadow-[inset_0_-4px_10px_rgba(0,0,0,0.5)] flex flex-col border border-[#4a4242]/50">

                                    {/* Keyboard Area */}
                                    <div className="flex justify-between flex-1 mt-4">
                                        {/* Speaker L (Optimized with CSS Gradient instead of 360 divs) */}
                                        <div 
                                            className="w-16 h-[270px] opacity-20 mix-blend-multiply" 
                                            style={{
                                                backgroundImage: "radial-gradient(#000 1px, transparent 0)",
                                                backgroundSize: "6px 6px"
                                            }}
                                        />

                                        {/* Keyboard (Simplified) */}
                                        <div className="flex-1 mx-8 bg-[#1f1b1b] rounded-[14px] border border-[#111]/80 p-3 shadow-[inset_0_2px_10px_rgba(0,0,0,0.8)]">
                                            <div className="w-full h-full flex flex-col gap-[8px]">
                                                {/* Visual approximation of keys for performance */}
                                                <div className="flex gap-[6px] h-[12%]">
                                                    {Array.from({ length: 14 }).map((_, i) => <div key={i} className="flex-1 bg-[#2a2525] rounded-[3px] shadow-[0_1px_1px_rgba(0,0,0,0.8)]" />)}
                                                </div>
                                                <div className="flex gap-[6px] h-[16%]">
                                                    {Array.from({ length: 14 }).map((_, i) => <div key={i} className="flex-1 bg-[#2a2525] rounded-[4px] shadow-[0_1px_1px_rgba(0,0,0,0.8)]" />)}
                                                </div>
                                                <div className="flex gap-[6px] h-[16%]">
                                                    {Array.from({ length: 13 }).map((_, i) => <div key={i} className="flex-1 bg-[#2a2525] rounded-[4px] shadow-[0_1px_1px_rgba(0,0,0,0.8)]" />)}
                                                </div>
                                                <div className="flex gap-[6px] h-[16%]">
                                                    {Array.from({ length: 12 }).map((_, i) => <div key={i} className="flex-1 bg-[#2a2525] rounded-[4px] shadow-[0_1px_1px_rgba(0,0,0,0.8)]" />)}
                                                </div>
                                                <div className="flex gap-[6px] h-[16%]">
                                                    <div className="flex-[7] bg-[#2a2525] rounded-[4px] shadow-[0_1px_1px_rgba(0,0,0,0.8)]" />
                                                    <div className="flex-[3] bg-[#2a2525] rounded-[4px] shadow-[0_1px_1px_rgba(0,0,0,0.8)]" />
                                                </div>
                                            </div>
                                        </div>

                                        {/* Speaker R (Optimized) */}
                                        <div 
                                            className="w-16 h-[270px] opacity-20 mix-blend-multiply" 
                                            style={{
                                                backgroundImage: "radial-gradient(#000 1px, transparent 0)",
                                                backgroundSize: "6px 6px"
                                            }}
                                        />
                                    </div>

                                    {/* Trackpad */}
                                    <div className="mx-auto mt-6 w-[320px] h-[180px] bg-[#332e2e] rounded-[14px] border border-[#252020] shadow-[inset_0_2px_8px_rgba(0,0,0,0.5)]" />

                                    {/* Front lip indent */}
                                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-44 h-3 bg-[#201c1c] rounded-t-[12px] shadow-[inset_0_4px_8px_rgba(0,0,0,0.8)]" />
                                </div>

                                {/* Base Thickness (Front edge) */}
                                <div
                                    className="absolute bottom-0 left-0 w-full h-[16px] bg-gradient-to-b from-[#2c2828] to-[#151212] rounded-b-[30px] border-t border-[#4a4242]/30"
                                    style={{ transform: "rotateX(-90deg)", transformOrigin: "bottom" }}
                                />

                                {/* Bottom cover */}
                                <div
                                    className="absolute inset-0 bg-[#151212] rounded-[30px]"
                                    style={{ transform: "translateZ(-16px)" }}
                                />
                            </motion.div>

                            {/* ─── DROP SHADOW ON FLOOR (Reduced blur for performance) ─── */}
                            <motion.div
                                style={{ opacity: frameOpacityScale, transform: "rotateX(90deg) translateZ(-40px)", transformStyle: "preserve-3d" }}
                                className="absolute top-[520px] left-1/2 -translate-x-1/2 w-[900px] h-[600px] bg-black/40 blur-[25px] pointer-events-none rounded-[100px]"
                            />

                            {/* ─── LID ─── */}
                            <motion.div
                                style={{
                                    width: "100%",
                                    height: "100%",
                                    transformOrigin: "50% 100%",
                                    rotateX: lidAngle,
                                    transformStyle: "preserve-3d",
                                }}
                                className="absolute top-0 left-0"
                            >
                                {/* Screen Bezel (Front of screen) */}
                                <motion.div
                                    style={{ opacity: frameOpacityScale, transform: "translateZ(2px)" }}
                                    className="absolute inset-0 rounded-[28px] border-2 border-[#151212] bg-[#050505] p-3.5 flex flex-col shadow-[inset_0_0_2px_rgba(255,255,255,0.2)]"
                                >
                                    <div className="mx-auto mb-3 h-4 w-4 rounded-full bg-[#111] flex items-center justify-center border border-[#222]">
                                        <div className="h-1.5 w-1.5 rounded-full bg-[#2a4565] opacity-60 drop-shadow-[0_0_2px_rgba(42,69,101,0.8)]" />
                                    </div>
                                    <div className="flex-1 rounded-[12px] overflow-hidden bg-black" />
                                    <div className="mt-2 text-center text-[12px] tracking-[0.25em] font-semibold text-[#555]">
                                        MACBOOK AIR
                                    </div>
                                </motion.div>

                                {/* Screen Content (Only render when zooming to avoid double-load) */}
                                <div
                                    className="absolute inset-0 rounded-[28px] p-3.5 flex flex-col pointer-events-none"
                                    style={{ transform: "translateZ(3px)" }}
                                >
                                    {/* spacer for bezel */}
                                    <div className="mx-auto mb-3 h-4 w-4" />
                                    <div className="flex-1 rounded-[12px] overflow-hidden relative bg-[#111]">
                                        <motion.div style={{ opacity: screenOpacityScale }} className="absolute inset-0">
                                            <img src="/hero-bg.jpg" className="absolute inset-0 w-full h-full object-cover opacity-40" />
                                            {/* Preview mode rendering (Simpler, no children if heavy) */}
                                            <div
                                                className="w-[1400px] h-[791px] origin-top-left pointer-events-none"
                                                style={{ transform: "scale(0.54857)" }}
                                            >
                                                {/* Only render children if zoom is active but NOT finished */}
                                                <motion.div
                                                   style={{ opacity: useTransform(scrollYProgress, [0.85, 0.95], [1, 0]) }}
                                                >
                                                    {children}
                                                </motion.div>
                                            </div>
                                        </motion.div>
                                    </div>
                                    <div className="mt-2 h-[18px]" />
                                </div>

                                {/* Back Cover (Logo side) */}
                                <motion.div
                                    style={{ opacity: frameOpacityScale, transform: "translateZ(-2px) rotateY(180deg)", backfaceVisibility: "hidden" }}
                                    className="absolute inset-0 rounded-[28px] bg-gradient-to-tr from-[#3a3535] via-[#4a4242] to-[#3a3535] border border-[#5a5252]/40 shadow-[0_0_30px_rgba(0,0,0,0.6)]"
                                >
                                    {/* Glowing Apple Logo Placeholder */}
                                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center">
                                        <div className="w-24 h-24 bg-gradient-to-br from-[#ffffff]/30 to-[#ffffff]/5 blur-[1px] rounded-full drop-shadow-[0_0_15px_rgba(255,255,255,0.3)] border border-white/10" />
                                    </div>
                                </motion.div>

                            </motion.div>

                            {/* ─── HINGE ─── */}
                            <motion.div
                                style={{ opacity: frameOpacityScale, transform: "translateY(-50%) translateZ(-10px) rotateX(90deg)" }}
                                className="absolute top-[520px] left-1/2 -translate-x-1/2 w-[660px] h-[24px] bg-gradient-to-b from-[#111] via-[#1a1a1a] to-[#050505] rounded-full shadow-2xl border-y border-[#333]/30"
                            />

                        </motion.div>
                    </div>

                    {/* Scroll indicator */}
                    <motion.div
                        style={{
                            opacity: useTransform(scrollYProgress, [0, 0.1], [1, 0]),
                        }}
                        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
                    >
                        <span className="text-xs font-medium tracking-widest uppercase text-[#DFDEA1]/60">
                            Scroll to explore
                        </span>
                        <motion.div
                            animate={{ y: [0, 8, 0] }}
                            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                            className="h-6 w-4 rounded-full border border-[#DFDEA1]/40 flex items-start justify-center pt-1"
                        >
                            <div className="h-1.5 w-1 rounded-full bg-[#DFDEA1]/60" />
                        </motion.div>
                    </motion.div>
                </div>
            </div>

            {/* ─── Portfolio content (Main content, only fadeIn when ready) ─── */}
            <motion.div 
                id="main-portfolio-content"
                style={{ 
                    opacity: portfolioOpacityScale,
                    visibility: useTransform(scrollYProgress, p => p > 0.8 ? "visible" : "hidden") as any
                }} 
                className="relative z-10"
            >
                {children}
            </motion.div>
        </>
    );
}
