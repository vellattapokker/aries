"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { useScroll } from "@react-three/drei";
import * as THREE from "three";

export default function Tunnel() {
    const scroll = useScroll();
    const tubeRef = useRef<THREE.Mesh>(null);

    // Create a custom path (curve) for the tube
    const curve = useMemo(() => {
        const points = [];
        for (let i = 0; i <= 50; i++) {
            points.push(new THREE.Vector3(
                Math.sin(i * 0.2) * 2,
                Math.cos(i * 0.2) * 2,
                -i * 2 // Extend deep along Z
            ));
        }
        return new THREE.CatmullRomCurve3(points);
    }, []);

    useFrame((state, delta) => {
        if (!tubeRef.current) return;

        const offset = scroll.offset;

        // Active between 0.5 and 0.9
        let visibility = 0;
        if (offset > 0.5 && offset < 0.9) {
            if (offset < 0.6) visibility = (offset - 0.5) * 10;
            else if (offset > 0.8) visibility = 1 - (offset - 0.8) * 10;
            else visibility = 1;
        } else {
            visibility = 0;
        }

        const mat = tubeRef.current.material as THREE.MeshBasicMaterial;
        mat.opacity = visibility * 0.3;

        // The camera doesn't move through it, it envelops the camera
        // We move the tube past the camera based on scroll offset to simulate speed

        if (visibility > 0) {
            // Normalize offset for this section (0.6 to 0.8 -> 0 to 1)
            const sectionProgress = Math.min(Math.max((offset - 0.6) * 5, 0), 1);

            // Move tube towards camera
            tubeRef.current.position.z = sectionProgress * 50;
            tubeRef.current.rotation.z += delta * 0.5 * (1 + sectionProgress * 5); // Speeds up
        }
    });

    return (
        <mesh ref={tubeRef} position={[0, 0, -2]}>
            <tubeGeometry args={[curve, 100, 3, 16, false]} />
            <meshBasicMaterial
                color="#0088cc"
                wireframe
                transparent
                opacity={0}
            />
        </mesh>
    );
}
