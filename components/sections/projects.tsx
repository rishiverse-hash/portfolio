"use client";

import React from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

function ProjectCard({ project, index }: { project: any, index: number }) {
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseXSpring = useSpring(x, { stiffness: 150, damping: 15 });
    const mouseYSpring = useSpring(y, { stiffness: 150, damping: 15 });

    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["7deg", "-7deg"]);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-7deg", "7deg"]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;
        x.set(mouseX / width - 0.5);
        y.set(mouseY / height - 0.5);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.15, ease: "easeOut" }}
            viewport={{ once: true, margin: "-50px" }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ rotateX, rotateY, transformStyle: "preserve-3d", willChange: "transform" }}
            className="group relative rounded-xl border border-[#D9D9D9]/15 bg-[#776767]/20 p-6 shadow-xl backdrop-blur-md cursor-pointer transition-colors hover:bg-[#776767]/30"
        >
            {/* Glowing Hover Border */}
            <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                    background: "linear-gradient(135deg, rgba(182,188,12,0.4) 0%, transparent 50%, rgba(223,222,161,0.2) 100%)",
                    maskImage: "linear-gradient(#fff, #fff)",
                    WebkitMaskImage: "linear-gradient(#fff, #fff)",
                    WebkitMaskComposite: "destination-out",
                    padding: "1px",
                    backgroundClip: "content-box"
                }}
            />

            <div
                className="mb-4 h-40 rounded-lg bg-gradient-to-br from-[#5A5252] to-[#3A3535] overflow-hidden relative"
                style={{ transform: "translateZ(30px)" }}
            >
                {/* Image Placeholder */}
                <motion.div
                    className="absolute inset-0 bg-[#B6BC0C]/10 mix-blend-overlay"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.4 }}
                />
            </div>

            <div style={{ transform: "translateZ(40px)" }}>
                <h3
                    className="font-serif text-xl font-semibold transition-colors group-hover:text-[#B6BC0C]"
                    style={{
                        color: "#DFDEA1",
                        fontFamily: "var(--font-playfair)",
                    }}
                >
                    {project.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed line-clamp-2" style={{ color: "#DEDEDE" }}>
                    {project.desc}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                    {project.tech.split(", ").map((t: string) => (
                        <span key={t} className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-[#B6BC0C]/10 text-[#B6BC0C] border border-[#B6BC0C]/20">
                            {t}
                        </span>
                    ))}
                </div>

                <div className="mt-6 flex items-center overflow-hidden">
                    <motion.span
                        initial={{ x: -10, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        className="text-xs font-semibold tracking-wider uppercase text-[#B6BC0C] group-hover:translate-x-1 transition-transform duration-300"
                    >
                        View Project
                    </motion.span>
                    <motion.span
                        className="ml-2 text-[#B6BC0C] opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300"
                    >
                        →
                    </motion.span>
                </div>
            </div>
        </motion.div>
    );
}

export default function ProjectsSection() {
    const projects = [
        { 
            title: "Phishing Detection System", 
            desc: "A machine learning-based system that detects malicious URLs in real time using URL pattern analysis.",
            tech: "Python, TensorFlow, LSTM, CNN"
        },
        { 
            title: "SUREGO E-commerce Platform", 
            desc: "A full-stack e-commerce platform with authentication, product management, and API integration for scalable backends.",
            tech: "MongoDB, Express, React, Node.js"
        },
        { 
            title: "Smart Irrigation + Obstacle Detection", 
            desc: "An embedded system combining soil moisture detection, automated watering, and ultrasonic obstacle sensing.",
            tech: "Arduino, Sensors"
        },
        { 
            title: "Interactive Portfolio Website", 
            desc: "A cinematic portfolio with 3D elements and smooth animations, focused on performance and visual storytelling.",
            tech: "Next.js, TailwindCSS, Framer Motion, R3F"
        },
    ];

    return (
        <section
            id="projects"
            className="relative flex min-h-screen items-center justify-center py-24 px-6"
            style={{ perspective: "1000px" }}
        >
            <div className="w-full max-w-6xl z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    viewport={{ once: true }}
                    className="flex flex-col items-center sm:items-start"
                >
                    <h2
                        className="font-serif text-4xl font-bold tracking-tight sm:text-5xl"
                        style={{ color: "#B6BC0C", fontFamily: "var(--font-playfair)" }}
                    >
                        Projects
                    </h2>
                    <div className="mt-2 h-[2px] w-16 bg-[#B6BC0C]/40" />
                </motion.div>

                <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-2">
                    {projects.map((project, i) => (
                        <ProjectCard key={project.title} project={project} index={i} />
                    ))}
                </div>
            </div>
        </section>
    );
}
