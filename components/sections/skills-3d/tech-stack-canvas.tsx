"use client";

import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, ContactShadows, Environment } from "@react-three/drei";
import SkillSphere from "./skill-sphere";

interface TechStackCanvasProps {
    skills: { name: string; color: string; category: string }[];
}

export default function TechStackCanvas({ skills }: TechStackCanvasProps) {
    const [selectedSkill, setSelectedSkill] = React.useState<string | null>(null);

    return (
        <div className="w-full h-full relative flex items-center justify-center">
            <Canvas
                shadows={false}
                frameloop="demand"
                camera={{ position: [0, 0, 12], fov: 45 }}
                gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
                dpr={[1, 1.2]}
                onPointerMissed={() => setSelectedSkill(null)}
            >
                <Suspense fallback={null}>
                    {/* Simplified Performance Lighting */}
                    <ambientLight intensity={0.8} />
                    <directionalLight
                        position={[10, 10, 10]}
                        intensity={1.5}
                        color="#ffffff"
                    />

                    <group>
                        {skills.map((skill, index) => {
                            // Professional Circular Distribution
                            const angle = (index / skills.length) * Math.PI * 2;
                            const radius = 4.5;
                            const x = Math.cos(angle) * radius;
                            const y = Math.sin(angle) * (radius * 0.7); // Slightly flattened oval
                            const z = (Math.random() - 0.5) * 2;

                            return (
                                <SkillSphere
                                    key={skill.name}
                                    name={skill.name}
                                    color={skill.color}
                                    position={[x, y, z]}
                                    index={index}
                                    isSelected={selectedSkill === skill.name}
                                    onSelect={() => setSelectedSkill(selectedSkill === skill.name ? null : skill.name)}
                                />
                            );
                        })}
                    </group>

                    <ContactShadows
                        position={[0, -5, 0]}
                        opacity={0.35}
                        scale={25}
                        blur={2.8}
                        far={5.5}
                    />
                    
                    <OrbitControls
                        enableZoom={false}
                        enablePan={false}
                        autoRotate
                        autoRotateSpeed={0.25}
                        maxPolarAngle={Math.PI / 1.5}
                        minPolarAngle={Math.PI / 3}
                    />
                </Suspense>
            </Canvas>
            
            <div className="absolute inset-x-0 bottom-8 pointer-events-none flex flex-col items-center gap-2">
                <div className="h-px w-24 bg-gradient-to-r from-transparent via-[#DFDEA1]/30 to-transparent" />
                <p className="text-[10px] uppercase tracking-[0.5em] font-bold text-[#DFDEA1]/50 mix-blend-overlay">
                    Interactive Stack • Scroll to Explore
                </p>
            </div>
        </div>
    );
}
