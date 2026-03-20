import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import dynamic from "next/dynamic";

// Dynamically import the R3F scene so it is never SSR'd
const TechStackScene = dynamic(
    () => import("./skills-3d/tech-stack-scene"),
    { ssr: false, loading: () => null }
);

const skillCategories = [
    {
        title: "Frontend",
        color: "#DFDEA1",
        skills: ["React", "Next.js", "TailwindCSS", "Framer Motion", "TypeScript"],
    },
    {
        title: "Backend",
        color: "#9A8C8C",
        skills: ["Node.js", "Express.js", "MongoDB", "REST APIs"],
    },
    {
        title: "Machine Learning",
        color: "#B6BC0C",
        skills: ["Python", "LSTM", "CNN", "Scikit-learn"],
    },
    {
        title: "Tools",
        color: "#DEDEDE",
        skills: ["Figma", "Git", "Postman", "VS Code"],
    },
];

// Flat list for the 3D scene with category colors
const allSkills = skillCategories.flatMap((cat) =>
    cat.skills.map((name) => ({ name, color: cat.color, category: cat.title }))
);

export default function SkillsSection() {
    const sectionRef = useRef(null);
    const isInView = useInView(sectionRef, { once: false, amount: 0.1 });

    return (
        <section
            id="skills"
            ref={sectionRef}
            className="relative flex min-h-screen flex-col items-center justify-center py-24 px-6"
        >
            {/* Background glow blobs */}
            <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
                <div className="absolute top-1/4 -left-20 w-96 h-96 bg-[#B6BC0C]/5 rounded-full blur-[80px] mix-blend-screen" />
                <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-[#DFDEA1]/5 rounded-full blur-[80px] mix-blend-screen" />
            </div>

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className="w-full max-w-6xl relative z-10 flex flex-col items-center"
            >
                {/* Section header */}
                <div className="flex flex-col items-center mb-8">
                    <h2
                        className="font-serif text-4xl font-bold tracking-tight sm:text-5xl"
                        style={{ color: "#B6BC0C", fontFamily: "var(--font-playfair)" }}
                    >
                        Tech Stack
                    </h2>
                    <div className="mt-4 h-[2px] w-24 bg-gradient-to-r from-transparent via-[#B6BC0C]/50 to-transparent" />
                    <p className="mt-6 text-center text-[#DEDEDE]/60 max-w-xl text-balance">
                        Move your mouse over the spheres to push them around. Each ball is a
                        physics-enabled rigid body.
                    </p>
                </div>

                {/* Physics scene — desktop only */}
                <div className="w-full hidden md:block h-[680px] cursor-none">
                    {isInView && <TechStackScene skills={allSkills} />}
                </div>

                {/* Mobile fallback grid */}
                <div className="md:hidden flex flex-col gap-10 w-full mt-12">
                    {skillCategories.map((cat, i) => (
                        <div key={cat.title} className="flex flex-col gap-4">
                            <h3 className="text-xs uppercase tracking-[0.4em] font-black text-[#B6BC0C]/60 px-2">
                                {cat.title}
                            </h3>
                            <div className="grid grid-cols-2 gap-3">
                                {cat.skills.map((skill, j) => (
                                    <motion.div
                                        key={skill}
                                        initial={{ opacity: 0, x: -10 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        transition={{ delay: i * 0.2 + j * 0.05 }}
                                        viewport={{ once: true }}
                                        className="bg-[#776767]/20 border border-[#D9D9D9]/10 rounded-xl p-4 text-center backdrop-blur-md"
                                    >
                                        <span className="text-xs font-bold tracking-widest text-[#DEDEDE]">
                                            {skill}
                                        </span>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </motion.div>
        </section>
    );
}
