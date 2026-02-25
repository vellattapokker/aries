"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import { ScrollControls, Scroll } from "@react-three/drei";
import CosmicDawn from "./Sections/CosmicDawn";
import Constellation from "./Sections/Constellation";
import Architecture from "./Sections/Architecture";
import Tunnel from "./Sections/Tunnel";
import Horizon from "./Sections/Horizon";
import UIOverlay from "../Overlay/UIOverlay";

export default function Scene() {
    return (
        <div className="fixed inset-0 w-full h-screen bg-white z-0">
            <Canvas
                camera={{ position: [0, 0, 5], fov: 75 }}
                gl={{ antialias: true, alpha: false }}
                dpr={[1, 2]}
            >
                <color attach="background" args={["#ffffff"]} />
                <ambientLight intensity={0.8} />
                <Suspense fallback={null}>
                    <ScrollControls pages={5} damping={0.2}>
                        {/* We will route scroll progression to components */}
                        <CosmicDawn />
                        <Constellation />
                        <Architecture />
                        <Tunnel />
                        <Horizon />
                        <Scroll html style={{ width: "100%" }}>
                            <UIOverlay />
                        </Scroll>
                    </ScrollControls>
                </Suspense>
            </Canvas>
        </div>
    );
}
