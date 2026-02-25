"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { useScroll, Text } from "@react-three/drei";
import * as THREE from "three";

export default function Architecture() {
    const scroll = useScroll();
    const groupRef = useRef<THREE.Group>(null);

    // Layer details
    const layers = [
        { name: "Frontend", color: "#0066cc" },
        { name: "Backend", color: "#6600cc" },
        { name: "Database", color: "#cc0066" },
        { name: "Cloud", color: "#0088cc" },
    ];

    const layerRefs = useRef<(THREE.Mesh | null)[]>([]);

    useFrame((state, delta) => {
        if (!groupRef.current) return;

        const offset = scroll.offset;

        // Active between 0.3 and 0.7
        let visibility = 0;
        let separation = 0;

        if (offset > 0.3 && offset < 0.7) {
            if (offset < 0.4) {
                visibility = (offset - 0.3) * 10;
                separation = visibility;
            } else if (offset > 0.6) {
                visibility = 1 - (offset - 0.6) * 10;
                separation = 1 + (offset - 0.6) * 5; // continue separating as they fade
            } else {
                visibility = 1;
                separation = 1;
            }
        }

        // Base position
        groupRef.current.position.y = (0.5 - offset) * 15;
        groupRef.current.rotation.x = Math.PI / 4; // Tilted to see layers
        groupRef.current.rotation.z += delta * 0.1;

        // Separate layers based on scroll
        layerRefs.current.forEach((layer, i) => {
            if (layer) {
                layer.position.z = i * separation * 1.5;
                const mat = layer.material as THREE.MeshBasicMaterial;
                mat.opacity = visibility * 0.7;
            }
        });
    });

    return (
        <group ref={groupRef}>
            {layers.map((layer, i) => (
                <group key={`layer-group-${i}`}>
                    <mesh
                        ref={(el) => {
                            if (el) layerRefs.current[i] = el;
                        }}
                    >
                        <planeGeometry args={[10, 10, 10, 10]} />
                        <meshBasicMaterial
                            color={layer.color}
                            wireframe
                            transparent
                            opacity={0}
                        />
                    </mesh>
                </group>
            ))}
        </group>
    );
}
