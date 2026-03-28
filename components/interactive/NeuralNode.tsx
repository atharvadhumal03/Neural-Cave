"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface Props {
  position: [number, number, number];
  baseColor?: string;
}

export default function NeuralNode({ position, baseColor = "#52B788" }: Props) {
  const meshRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);
  const offset = useRef(Math.random() * Math.PI * 2);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() + offset.current;
    if (meshRef.current) {
      meshRef.current.position.y = position[1] + Math.sin(t * 0.5) * 0.15;
    }
    if (glowRef.current) {
      const scale = 1 + Math.sin(t * 1.2) * 0.3;
      glowRef.current.scale.setScalar(scale);
    }
  });

  return (
    <group position={position}>
      {/* Glow */}
      <mesh ref={glowRef}>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshBasicMaterial color={baseColor} transparent opacity={0.15} />
      </mesh>
      {/* Core */}
      <mesh ref={meshRef} position={[0, 0, 0]}>
        <sphereGeometry args={[0.06, 16, 16]} />
        <meshBasicMaterial color={baseColor} />
      </mesh>
    </group>
  );
}
