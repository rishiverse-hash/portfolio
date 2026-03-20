"use client";

import React, { useRef, useState, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { Html, Float } from "@react-three/drei";
import * as THREE from "three";

interface SkillSphereProps {
    name: string;
    position: [number, number, number];
    color: string;
    index: number;
    isSelected: boolean;
    onSelect: () => void;
}

export default function SkillSphere({ name, position, color, index, isSelected, onSelect }: SkillSphereProps) {
    const groupRef = useRef<THREE.Group>(null);
    const meshRef = useRef<THREE.Mesh>(null);
    const [hovered, setHovered] = useState(false);
    const { viewport, mouse } = useThree();

    // Random speeds for idle motion
    const speed = useMemo(() => 0.3 + Math.random() * 0.3, []);
    
    // Original position in 3D Space
    const targetPos = useMemo(() => new THREE.Vector3(...position), [position]);
    const currentPos = useMemo(() => new THREE.Vector3(...position), [position]);

    useFrame((state, delta) => {
        if (!groupRef.current) return;

        // Invalidate the frame to keep the animation running in "demand" mode
        state.invalidate();

        const time = state.clock.getElapsedTime();
        
        // Idle floating
        const idleY = Math.sin(time * speed + index) * 0.1;
        const idleX = Math.cos(time * speed * 0.7 + index) * 0.05;
        
        // Mouse interaction (repulsion)
        const mouseX = (mouse.x * viewport.width) / 2;
        const mouseY = (mouse.y * viewport.height) / 2;
        
        const dx = currentPos.x - mouseX;
        const dy = currentPos.y - mouseY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        const repulsionForce = 0.06; // reduced for smoother feel
        const repulsionRadius = 3.5;

        if (dist < repulsionRadius && !isSelected) {
            const force = (repulsionRadius - dist) * repulsionForce;
            // Apply delta to repulsion to keep it smooth across framerates
            currentPos.x += dx * force * (delta * 60);
            currentPos.y += dy * force * (delta * 60);
        }

        // Target position (bring forward if isSelected)
        const finalTargetZ = isSelected ? 4 : targetPos.z;
        const finalTargetX = isSelected ? 0 : targetPos.x;
        const finalTargetY = isSelected ? 0 : targetPos.y;

        // Return to target position smoothly using frame-independent lerp
        const lerpFactor = 3 * delta; // reduced for more fluid/slow motion
        currentPos.x = THREE.MathUtils.lerp(currentPos.x, finalTargetX, lerpFactor);
        currentPos.y = THREE.MathUtils.lerp(currentPos.y, finalTargetY, lerpFactor);
        currentPos.z = THREE.MathUtils.lerp(currentPos.z, finalTargetZ, lerpFactor);

        // Apply positions
        if (groupRef.current) {
            groupRef.current.position.x = currentPos.x + (isSelected ? 0 : idleX);
            groupRef.current.position.y = currentPos.y + (isSelected ? 0 : idleY);
            groupRef.current.position.z = currentPos.z;
        }

        // Subtle rotation for polish
        if (meshRef.current) {
            meshRef.current.rotation.y += (isSelected ? 0.02 : 0.005) * (delta * 60);
            meshRef.current.rotation.x = Math.sin(time * 0.5) * 0.1;
        }
    });

    return (
        <group ref={groupRef}>
            <Float
                speed={isSelected ? 0 : 1} 
                rotationIntensity={isSelected ? 0 : 0.2} 
                floatIntensity={isSelected ? 0 : 0.2}
            >
                <mesh
                    ref={meshRef}
                    onPointerOver={(e) => {
                        e.stopPropagation();
                        setHovered(true);
                    }}
                    onPointerOut={() => setHovered(false)}
                    onClick={(e) => {
                        e.stopPropagation();
                        onSelect();
                    }}
                    scale={isSelected ? 1.5 : (hovered ? 1.25 : 1)}
                >
                    <sphereGeometry args={[0.8, 24, 24]} />
                    <meshStandardMaterial
                        color={color}
                        roughness={0.3}
                        metalness={0.7}
                        emissive={color}
                        emissiveIntensity={hovered ? 0.6 : 0.2}
                    />
                </mesh>

                {/* HTML Label - Attached and following the sphere */}
                <Html
                    position={[0, isSelected ? -1.8 : -1.4, 0]}
                    center
                    distanceFactor={10}
                    style={{
                        pointerEvents: "none",
                        transition: "all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
                    }}
                >
                    <div
                        className={`px-5 py-2.5 rounded-full border bg-[#6B6060]/90 backdrop-blur-xl shadow-2xl flex items-center justify-center whitespace-nowrap transition-all duration-500 ${
                            isSelected 
                                ? "scale-150 opacity-100 border-[#B6BC0C] ring-4 ring-[#B6BC0C]/20" 
                                : hovered 
                                    ? "scale-125 opacity-100 border-[#DFDEA1]/50" 
                                    : "scale-100 opacity-70 border-[#DFDEA1]/10"
                        }`}
                    >
                        <span className={`text-[12px] sm:text-[13px] uppercase tracking-[0.3em] font-black transition-colors duration-300 ${
                            isSelected ? "text-[#B6BC0C]" : "text-[#DFDEA1]"
                        }`}>
                            {name}
                        </span>
                        {isSelected && (
                            <div className="ml-3 w-2 h-2 rounded-full bg-[#B6BC0C] animate-pulse" />
                        )}
                    </div>
                </Html>
            </Float>
        </group>
    );
}
