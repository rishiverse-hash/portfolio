import React, { useRef } from "react";
import { 
    motion, 
    useScroll, 
    useTransform, 
    useMotionValue, 
    useSpring,
} from "framer-motion";

export default function AboutSection() {
    const containerRef = useRef<HTMLDivElement>(null);
    
    // Mouse parallax effect values
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    // Smooth spring physics for parallax
    const springConfig = { damping: 25, stiffness: 150 };
    const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [5, -5]), springConfig);
    const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-5, 5]), springConfig);
    const translateX = useSpring(useTransform(mouseX, [-0.5, 0.5], [-15, 15]), springConfig);
    const translateY = useSpring(useTransform(mouseY, [-0.5, 0.5], [-15, 15]), springConfig);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        mouseX.set(x);
        mouseY.set(y);
    };

    const handleMouseLeave = () => {
        mouseX.set(0);
        mouseY.set(0);
    };

    return (
        <section
            id="about"
            ref={containerRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="relative flex min-h-screen items-center justify-center px-6 py-24 overflow-hidden"
        >
            {/* Background Decorative Elements - Optimized (reduced blur and simplified motion) */}
            <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden text-white">
                <motion.div 
                    style={{ willChange: "transform, opacity" }}
                    animate={{
                        x: [0, 30, -30, 0],
                        y: [0, -30, 30, 0],
                        opacity: [0.1, 0.15, 0.12, 0.1],
                    }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-[#B6BC0C]/15 rounded-full blur-[80px]" 
                />
            </div>

            <motion.div
                style={{
                    rotateX,
                    rotateY,
                    x: translateX,
                    y: translateY,
                    transformStyle: "preserve-3d",
                    willChange: "transform",
                }}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.01 }}
                transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                viewport={{ once: true, margin: "-100px" }}
                className="relative group w-full max-w-4xl rounded-3xl border border-white/10 bg-gradient-to-br from-[#776767]/30 to-[#6B6060]/10 p-10 shadow-[0_25px_80px_rgba(0,0,0,0.4)] backdrop-blur-xl sm:p-16 md:ml-auto md:mr-10 xl:mr-24"
            >
                {/* Inner Glow / Ring */}
                <div className="absolute inset-0 rounded-3xl ring-1 ring-inset ring-white/10 pointer-events-none" />
                
                {/* Shimmer Effect Sweep */}
                <div className="absolute inset-0 rounded-3xl overflow-hidden pointer-events-none">
                    <motion.div 
                        initial={{ left: "-100%" }}
                        whileHover={{ left: "100%" }}
                        transition={{ duration: 0.8, ease: "easeInOut" }}
                        className="absolute top-0 bottom-0 w-1/2 bg-gradient-to-r from-transparent via-white/5 to-transparent skew-x-12"
                    />
                </div>

                <div className="relative z-10 flex flex-col gap-10">
                    <div className="space-y-4">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            viewport={{ once: true }}
                            className="flex flex-col gap-2"
                        >
                            <h2 
                                className="font-serif text-5xl font-black tracking-tight sm:text-7xl"
                                style={{ color: "#B6BC0C", fontFamily: "var(--font-playfair)" }}
                            >
                                About
                            </h2>
                            <motion.div
                                initial={{ width: 0 }}
                                whileInView={{ width: "100px" }}
                                transition={{ duration: 1, delay: 0.6, ease: "circOut" }}
                                viewport={{ once: true }}
                                className="h-1 bg-[#B6BC0C]"
                            />
                        </motion.div>
                    </div>

                    <div className="space-y-8 max-w-2xl">
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.4 }}
                            viewport={{ once: true }}
                            className="text-lg sm:text-xl leading-[1.8] text-[#DEDEDE] font-medium"
                        >
                            I build modern web applications and interactive digital experiences with a focus on performance, scalability, and design precision.
                        </motion.p>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.6 }}
                            viewport={{ once: true }}
                            className="text-base sm:text-lg leading-[1.8] text-[#DEDEDE]/80 font-normal"
                        >
                            From developing full-stack systems using the MERN stack to working on machine learning–based cybersecurity tools, I approach problems with both logic and creativity.
                        </motion.p>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.8 }}
                            viewport={{ once: true }}
                            className="text-base sm:text-lg leading-[1.8] text-[#DEDEDE]/80 font-normal"
                        >
                            I’m particularly interested in creating interfaces that feel fast, immersive, and intentional — not just functional.
                        </motion.p>
                    </div>
                </div>

                {/* Corner Accent Glow */}
                <div className="absolute -top-1 -right-1 w-24 h-24 bg-[#B6BC0C]/10 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.div>
        </section>
    );
}
