"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { useScroll, Line, Sphere } from "@react-three/drei";
import * as THREE from "three";

export default function Constellation() {
    const scroll = useScroll();
    const groupRef = useRef<THREE.Group>(null);

    // Create nodes for the constellation
    const nodes = useMemo(() => {
        const temp = [];
        for (let i = 0; i < 20; i++) {
            temp.push(new THREE.Vector3(
                (Math.random() - 0.5) * 15,
                (Math.random() - 0.5) * 15,
                (Math.random() - 0.5) * 15 - 5 // Push slightly back
            ));
        }
        return temp;
    }, []);

    // Create connections (lines) between close nodes
    const lines = useMemo(() => {
        const temp = [];
        for (let i = 0; i < nodes.length; i++) {
            for (let j = i + 1; j < nodes.length; j++) {
                if (nodes[i].distanceTo(nodes[j]) < 8) {
                    temp.push([nodes[i], nodes[j]]);
                }
            }
        }
        return temp;
    }, [nodes]);

    useFrame((state, delta) => {
        if (!groupRef.current) return;

        const offset = scroll.offset;

        // This section active mainly around offset 0.2 to 0.4
        // We animate position and visibility so it enters from bottom and exits top

        let visibility = 0;
        if (offset > 0.1 && offset < 0.5) {
            if (offset < 0.2) visibility = (offset - 0.1) * 10; // Fade in
            else if (offset > 0.4) visibility = 1 - (offset - 0.4) * 10; // Fade out
            else visibility = 1; // Fully visible
        }

        groupRef.current.position.y = (0.3 - offset) * 20;
        groupRef.current.rotation.y += delta * 0.1;
        groupRef.current.rotation.x += delta * 0.05;

        // Scale effect
        const scale = visibility * 0.5 + 0.5;
        groupRef.current.scale.set(scale, scale, scale);

        // Traverse opacity
        groupRef.current.traverse((child) => {
            if ((child as THREE.Mesh).isMesh || (child as THREE.Line).isLine) {
                const meshChild = child as THREE.Mesh | THREE.Line;
                if (meshChild.material && typeof (meshChild.material as THREE.Material).opacity !== 'undefined') {
                    (meshChild.material as THREE.Material).opacity = visibility * 0.8;
                    (meshChild.material as THREE.Material).transparent = true;
                    (meshChild.material as THREE.Material).needsUpdate = true;
                }
            }
        });
    });

    return (
        <group ref={groupRef} visible={true}>
            {nodes.map((pos, i) => (
                <Sphere key={`node-${i}`} args={[0.15, 16, 16]} position={pos}>
                    <meshBasicMaterial color="#0088ff" />
                </Sphere>
            ))}

            {lines.map((pts, i) => (
                <Line
                    key={`line-${i}`}
                    points={pts}
                    color="#6600cc"
                    lineWidth={2}
                    transparent
                    opacity={0.8}
                />
            ))}
        </group>
    );
}
