"use client";

import React from "react";
import { motion } from "framer-motion";

export default function ContactSection() {
    return (
        <section
            id="contact"
            className="relative flex min-h-screen items-center justify-center bg-[#6B6060] px-6"
        >
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                viewport={{ once: true }}
                className="w-full max-w-3xl rounded-3xl border border-white/10 bg-gradient-to-br from-[#776767]/30 to-[#6B6060]/10 p-12 text-center shadow-[0_20px_60px_rgba(0,0,0,0.3)] backdrop-blur-xl sm:p-20"
            >
                <h2
                    className="font-serif text-4xl font-bold tracking-tight sm:text-6xl"
                    style={{ color: "#B6BC0C", fontFamily: "var(--font-playfair)" }}
                >
                    Let&apos;s Connect
                </h2>
                <div className="mx-auto mt-4 h-px w-24 bg-[#B6BC0C]/40" />
                
                <div className="mt-10 space-y-6">
                    <p className="text-lg sm:text-2xl leading-relaxed text-[#DEDEDE] font-medium">
                        Interested in collaborating or building something impactful?
                    </p>
                    <p className="text-base sm:text-lg leading-relaxed text-[#DEDEDE]/70">
                        I’m open to opportunities in development, cybersecurity, and interactive web experiences.
                    </p>
                </div>

                <div className="mt-12 flex flex-col items-center gap-8">
                    <a
                        href="mailto:hello@adwaid.dev"
                        className="group relative inline-flex items-center justify-center px-10 py-4 font-bold text-[#DFDEA1] transition-all duration-300 bg-[#B6BC0C]/10 border border-[#B6BC0C]/30 rounded-full hover:bg-[#B6BC0C]/20 hover:scale-105 active:scale-95 shadow-[0_0_30px_rgba(182,188,12,0.1)]"
                    >
                        <span className="relative z-10 tracking-[0.2em] uppercase text-sm">Get in Touch</span>
                        <div className="absolute inset-0 rounded-full ring-1 ring-inset ring-white/10 group-hover:ring-white/20 transition-all" />
                    </a>

                    <div className="flex items-center gap-8 mt-4">
                        <a 
                            href="https://linkedin.com/in/adwaid-sajeevan" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-[#DEDEDE]/40 hover:text-[#B6BC0C] transition-colors text-sm font-semibold tracking-widest uppercase"
                        >
                            LinkedIn
                        </a>
                        <div className="w-1 h-1 rounded-full bg-white/10" />
                        <a 
                            href="https://github.com/adwaid-sajeevan" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-[#DEDEDE]/40 hover:text-[#B6BC0C] transition-colors text-sm font-semibold tracking-widest uppercase"
                        >
                            GitHub
                        </a>
                    </div>
                </div>
            </motion.div>
        </section>
    );
}
