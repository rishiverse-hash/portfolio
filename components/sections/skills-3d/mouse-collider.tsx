"use client";

import { RigidBody, RapierRigidBody } from "@react-three/rapier";
import { useFrame, useThree } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

export default function MouseCollider() {
    const { mouse, viewport } = useThree();
    const rbRef = useRef<RapierRigidBody>(null);
    const smoothPos = useRef(new THREE.Vector3(0, 0, 0));

    useFrame((_, delta) => {
        if (!rbRef.current) return;

        const targetX = mouse.x * (viewport.width  / 2);
        const targetY = mouse.y * (viewport.height / 2);

        // Smooth the collider movement so it doesn't teleport and cause jitter
        const lerpK = Math.min(1, delta * 18);
        smoothPos.current.x = THREE.MathUtils.lerp(smoothPos.current.x, targetX, lerpK);
        smoothPos.current.y = THREE.MathUtils.lerp(smoothPos.current.y, targetY, lerpK);

        rbRef.current.setTranslation(
            { x: smoothPos.current.x, y: smoothPos.current.y, z: 0 },
            true
        );
    });

    return (
        <RigidBody
            ref={rbRef}
            type="kinematicPosition"
            colliders="ball"
            restitution={0.9}
        >
            <mesh>
                <sphereGeometry args={[0.9, 16, 16]} />
                <meshBasicMaterial transparent opacity={0} />
            </mesh>
        </RigidBody>
    );
}
