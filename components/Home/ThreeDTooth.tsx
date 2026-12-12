
"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { Environment, Float, OrbitControls } from "@react-three/drei";
import * as THREE from "three";

function Tooth() {
  return (
    <Float speed={1.5} rotationIntensity={0.15} floatIntensity={0.4}>
      <mesh castShadow receiveShadow>
        <capsuleGeometry args={[0.65, 1.1, 8, 16]} />
        <meshStandardMaterial
          color="#ffffff"
          roughness={0.22}
          metalness={0}
        />
      </mesh>
    </Float>
  );
}

export default function ThreeDTooth() {
  return (
    <div className="tooth-3d-container">
      <Canvas
        shadows
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 4], fov: 45 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "low-power",
          failIfMajorPerformanceCaveat: false,
        }}
        onCreated={({ gl }) => {
          gl.setClearColor(new THREE.Color("#ffffff"), 0);
        }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={1.5} />
          <directionalLight position={[3, 4, 5]} intensity={2} castShadow />
          <pointLight position={[-3, -2, 2]} intensity={1} color="#75d6ca" />

          <Tooth />

          <Environment preset="studio" />

          <OrbitControls
            enableZoom={false}
            enablePan={false}
            autoRotate
            autoRotateSpeed={1}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
