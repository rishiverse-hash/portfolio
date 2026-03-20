"use client";

import { RigidBody, RapierRigidBody } from "@react-three/rapier";
import { Text, Float } from "@react-three/drei";
import { useRef, useEffect, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface BallProps {
    position: [number, number, number];
    label: string;
    color: string;
    radius?: number;
}

export default function Ball({ position, label, color, radius = 0.62 }: BallProps) {
    const rbRef  = useRef<RapierRigidBody>(null);
    const meshRef = useRef<THREE.Mesh>(null);
    const [hovered, setHovered] = useState(false);

    // Kick with a random impulse once the body is created
    useEffect(() => {
        const id = setTimeout(() => {
            if (rbRef.current) {
                rbRef.current.applyImpulse(
                    {
                        x: (Math.random() - 0.5) * 1.8,
                        y: (Math.random() - 0.5) * 1.8,
                        z: 0,
                    },
                    true
                );
            }
        }, 80);
        return () => clearTimeout(id);
    }, []);

    // Smooth hover scale
    const targetScale = useRef(1);
    useFrame((_, delta) => {
        if (!meshRef.current) return;
        targetScale.current = THREE.MathUtils.lerp(
            targetScale.current,
            hovered ? 1.22 : 1,
            Math.min(1, delta * 8)
        );
        meshRef.current.scale.setScalar(targetScale.current);
    });

    const hex = color; // e.g. "#DFDEA1"

    return (
        <RigidBody
            ref={rbRef}
            colliders="ball"
            restitution={0.88}
            friction={0.18}
            linearDamping={1.2}
            angularDamping={1.4}
            position={position}
        >
            <mesh
                ref={meshRef}
                onPointerOver={(e) => { e.stopPropagation(); setHovered(true);  document.body.style.cursor = "pointer"; }}
                onPointerOut={() =>  { setHovered(false); document.body.style.cursor = "default"; }}
                castShadow
            >
                <sphereGeometry args={[radius, 36, 36]} />
                <meshStandardMaterial
                    color={hex}
                    emissive={hex}
                    emissiveIntensity={hovered ? 0.65 : 0.28}
                    roughness={0.22}
                    metalness={0.55}
                />

                {/* Inner rim glow — slightly larger, transparent */}
                <meshBasicMaterial
                    attach="material"
                    color={hex}
                    transparent
                    opacity={0}
                />
            </mesh>

            {/* Skill label rendered flat on the sphere face */}
            <Text
                position={[0, 0, radius + 0.02]}
                fontSize={radius * 0.36}
                fontWeight={900}
                color={hovered ? "#ffffff" : hex}
                anchorX="center"
                anchorY="middle"
                maxWidth={radius * 3}
                textAlign="center"
                outlineWidth={0.012}
                outlineColor="#00000088"
            >
                {label}
            </Text>
        </RigidBody>
    );
}
