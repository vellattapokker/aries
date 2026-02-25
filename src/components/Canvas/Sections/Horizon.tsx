"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useScroll, Sphere } from "@react-three/drei";
import * as THREE from "three";

export default function Horizon() {
    const scroll = useScroll();
    const coreRef = useRef<THREE.Mesh>(null);
    const ringRef = useRef<THREE.Mesh>(null);

    useFrame((state, delta) => {
        if (!coreRef.current || !ringRef.current) return;

        const offset = scroll.offset;

        // Active from 0.8 to 1.0
        let visibility = 0;
        if (offset > 0.8) {
            visibility = (offset - 0.8) * 5; // 0 to 1
        }

        const coreMat = coreRef.current.material as THREE.MeshBasicMaterial;
        const ringMat = ringRef.current.material as THREE.MeshBasicMaterial;

        coreMat.opacity = visibility * 0.9;
        ringMat.opacity = visibility * 0.5;

        // Move to center from bottom
        const baseY = -10 + visibility * 10;
        coreRef.current.position.y = baseY;
        ringRef.current.position.y = baseY;

        // Pulse the core
        const scale = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.05;
        coreRef.current.scale.setScalar(scale);

        // Rotate the ring
        ringRef.current.rotation.x = Math.PI / 2.5;
        ringRef.current.rotation.z += delta * 0.5;
    });

    return (
        <group position={[0, 0, -5]}>
            {/* Core Sphere */}
            <Sphere ref={coreRef} args={[3, 64, 64]}>
                <meshBasicMaterial
                    color="#0088cc"
                    transparent
                    opacity={0}
                />
            </Sphere>

            {/* Outer Ring */}
            <mesh ref={ringRef}>
                <ringGeometry args={[4, 4.1, 64]} />
                <meshBasicMaterial
                    color="#6600cc"
                    side={THREE.DoubleSide}
                    transparent
                    opacity={0}
                    blending={THREE.NormalBlending}
                />
            </mesh>
        </group>
    );
}
