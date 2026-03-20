"use client";

import React, { Suspense, useMemo } from "react";
import { Canvas }   from "@react-three/fiber";
import { Physics, RigidBody } from "@react-three/rapier";
import { Environment, ContactShadows } from "@react-three/drei";
import Ball          from "./ball";
import MouseCollider from "./mouse-collider";

interface Skill { name: string; color: string; category: string }

interface TechStackSceneProps { skills: Skill[] }

/** Invisible bounding walls so balls stay inside the viewport */
function BoundingWalls({ w, h }: { w: number; h: number }) {
    const hw = w / 2 + 0.5;
    const hh = h / 2 + 0.5;
    const d  = 1;
    const wallOpts = { type: "fixed" as const, restitution: 0.75, friction: 0.15 };
    return (
        <>
            {/* floor */}
            <RigidBody {...wallOpts} position={[0, -hh, 0]}>
                <mesh><boxGeometry args={[w * 2, d, d]} /><meshBasicMaterial transparent opacity={0} /></mesh>
            </RigidBody>
            {/* ceiling */}
            <RigidBody {...wallOpts} position={[0, hh, 0]}>
                <mesh><boxGeometry args={[w * 2, d, d]} /><meshBasicMaterial transparent opacity={0} /></mesh>
            </RigidBody>
            {/* left */}
            <RigidBody {...wallOpts} position={[-hw, 0, 0]}>
                <mesh><boxGeometry args={[d, h * 3, d]} /><meshBasicMaterial transparent opacity={0} /></mesh>
            </RigidBody>
            {/* right */}
            <RigidBody {...wallOpts} position={[hw, 0, 0]}>
                <mesh><boxGeometry args={[d, h * 3, d]} /><meshBasicMaterial transparent opacity={0} /></mesh>
            </RigidBody>
            {/* front */}
            <RigidBody {...wallOpts} position={[0, 0, 1.2]}>
                <mesh><boxGeometry args={[w * 2, h * 3, d]} /><meshBasicMaterial transparent opacity={0} /></mesh>
            </RigidBody>
            {/* back */}
            <RigidBody {...wallOpts} position={[0, 0, -1.2]}>
                <mesh><boxGeometry args={[w * 2, h * 3, d]} /><meshBasicMaterial transparent opacity={0} /></mesh>
            </RigidBody>
        </>
    );
}

export default function TechStackScene({ skills }: TechStackSceneProps) {
    // Camera is at z=10, FOV=50 → approximate world-space extent at z=0
    const W = 11.5;
    const H = 6.5;

    const ballData = useMemo(() =>
        skills.map((s) => ({
            ...s,
            position: [
                (Math.random() - 0.5) * (W * 0.85),
                (Math.random() - 0.5) * (H * 0.75),
                (Math.random() - 0.5) * 0.4,
            ] as [number, number, number],
            radius: 0.52 + (s.name.length / 30) * 0.28,
        })),
    [skills]);

    return (
        <Canvas
            camera={{ position: [0, 0, 10], fov: 50 }}
            gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
            dpr={[1, 1.5]}
        >
            {/* Lighting */}
            <ambientLight intensity={0.55} />
            <directionalLight position={[5, 8, 6]}  intensity={1.8} castShadow />
            <directionalLight position={[-5, -4, -4]} intensity={0.4} color="#9090ff" />
            <pointLight position={[0, 0, 6]} intensity={0.8} color="#ffffff" />

            <Suspense fallback={null}>
                <Physics gravity={[0, 0, 0]} timeStep="vary">
                    <MouseCollider />
                    <BoundingWalls w={W} h={H} />

                    {ballData.map((skill) => (
                        <Ball
                            key={skill.name}
                            position={skill.position}
                            label={skill.name}
                            color={skill.color}
                            radius={skill.radius}
                        />
                    ))}
                </Physics>

                <Environment preset="city" />
                <ContactShadows
                    position={[0, -H / 2 + 0.02, 0]}
                    opacity={0.18}
                    scale={30}
                    blur={4}
                    far={3}
                />
            </Suspense>
        </Canvas>
    );
}
