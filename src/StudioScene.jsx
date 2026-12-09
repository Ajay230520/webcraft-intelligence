import React, { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, ContactShadows, Environment } from "@react-three/drei";
import * as THREE from "three";

function Sculpture() {
  const group = useRef();
  const core = useRef();
  useFrame((state, delta) => {
    if (!group.current) return;
    const { pointer } = state;
    group.current.rotation.y = THREE.MathUtils.damp(group.current.rotation.y, pointer.x * 0.34, 3, delta);
    group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, -pointer.y * 0.22, 3, delta);
    group.current.rotation.z += delta * 0.055;
    if (core.current) core.current.rotation.y -= delta * 0.12;
  });
  return (
    <group ref={group}>
      <Float speed={1.2} rotationIntensity={0.18} floatIntensity={0.28}>
        <mesh ref={core} scale={1.08}>
          <icosahedronGeometry args={[1, 5]} />
          <MeshDistortMaterial color="#d66b43" roughness={0.26} metalness={0.24} distort={0.34} speed={1.7} />
        </mesh>
        <mesh rotation={[0.45, 0.2, -0.5]} scale={1.42}>
          <torusGeometry args={[1, 0.018, 12, 180]} />
          <meshStandardMaterial color="#26372e" metalness={0.72} roughness={0.28} />
        </mesh>
        <mesh rotation={[-0.7, 0.55, 0.2]} scale={1.66}>
          <torusGeometry args={[1, 0.012, 10, 180]} />
          <meshStandardMaterial color="#b18a4b" metalness={0.8} roughness={0.22} />
        </mesh>
        <mesh position={[0.92, 0.56, 0.2]} scale={0.12}>
          <icosahedronGeometry args={[1, 2]} />
          <meshStandardMaterial color="#26372e" metalness={0.5} roughness={0.3} />
        </mesh>
        <mesh position={[-0.95, -0.48, -0.1]} scale={0.075}>
          <icosahedronGeometry args={[1, 2]} />
          <meshStandardMaterial color="#d66b43" metalness={0.35} roughness={0.24} />
        </mesh>
      </Float>
    </group>
  );
}

function SceneContents() {
  return (
    <>
      <ambientLight intensity={1.15} />
      <directionalLight position={[4, 5, 4]} intensity={2.2} color="#fff1d9" />
      <pointLight position={[-4, -2, 2]} intensity={1.8} color="#d66b43" />
      <Sculpture />
      <ContactShadows position={[0, -1.55, 0]} opacity={0.24} scale={5} blur={2.6} far={3} />
      <Environment preset="studio" />
    </>
  );
}

export default function StudioScene() {
  return (
    <div className="scene-canvas" aria-label="Interactive abstract 3D sculpture. Move your pointer to rotate it.">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 4.6], fov: 38 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        onCreated={({ gl }) => { gl.setClearColor("#000000", 0); }}
        fallback={<div className="scene-static">A little room for ideas.</div>}
      >
        <Suspense fallback={null}>
          <SceneContents />
        </Suspense>
      </Canvas>
    </div>
  );
}
