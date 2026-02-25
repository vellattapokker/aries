"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { useScroll, Stars, Sparkles } from "@react-three/drei";
import * as THREE from "three";

export default function CosmicDawn() {
    const scroll = useScroll();
    const groupRef = useRef<THREE.Group>(null);
    const horizonRef = useRef<THREE.Mesh>(null);

    useFrame((state, delta) => {
        if (!groupRef.current || !horizonRef.current) return;

        // Scroll offset is between 0 and 1 over the entire scroll area
        const offset = scroll.offset;

        // Cosmic dawn should be visible mostly between 0 and 0.2
        // We fade it out as scroll > 0.2
        const fadeOut = Math.max(0, 1 - offset * 5);

        // Slowly rotate the group
        groupRef.current.rotation.y += delta * 0.05;

        // Horizon rise effect
        horizonRef.current.position.y = -5 + Math.min(offset * 10, 3);

        // Update materials opacity based on fadeOut
        (horizonRef.current.material as THREE.MeshBasicMaterial).opacity = fadeOut;
    });

    return (
        <group ref={groupRef}>
            <Stars radius={50} depth={50} count={5000} factor={4} saturation={1} fade speed={1} />
            <Sparkles count={200} scale={10} size={4} speed={0.4} opacity={0.8} color="#0088ff" />

            {/* Glowing Horizon */}
            <mesh ref={horizonRef} position={[0, -5, -10]} rotation={[-Math.PI / 2, 0, 0]}>
                <planeGeometry args={[100, 50, 32, 32]} />
                <meshBasicMaterial
                    color="#00aaff"
                    transparent={true}
                    opacity={1}
                    blending={THREE.NormalBlending}
                    wireframe={true}
                />
            </mesh>

            {/* Central glow */}
            <mesh position={[0, -2, -10]}>
                <sphereGeometry args={[10, 32, 32]} />
                <meshBasicMaterial
                    color="#0066ff"
                    transparent={true}
                    opacity={0.1}
                    blending={THREE.NormalBlending}
                />
            </mesh>
        </group>
    );
}
