"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface Props {
  start: [number, number, number];
  end: [number, number, number];
}

export default function NeuralEdge({ start, end }: Props) {
  const materialRef = useRef<THREE.LineBasicMaterial>(null);
  const pulseOffset = useRef(Math.random() * Math.PI * 2);

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array([...start, ...end]);
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return geo;
  }, [start, end]);

  useFrame(({ clock }) => {
    if (materialRef.current) {
      const t = clock.getElapsedTime() + pulseOffset.current;
      materialRef.current.opacity = 0.08 + Math.sin(t * 0.8) * 0.06;
    }
  });

  return (
    // @ts-expect-error – Three.js native <line> element conflicts with SVGLineElement typings
    <line geometry={geometry}>
      <lineBasicMaterial
        ref={materialRef}
        color="#52B788"
        transparent
        opacity={0.1}
      />
    </line>
  );
}
