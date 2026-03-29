"use client";

import { useMemo } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import NeuralNode from "./NeuralNode";
import NeuralEdge from "./NeuralEdge";
import useMediaQuery from "@/hooks/useMediaQuery";

interface NodeData {
  id: number;
  position: [number, number, number];
}

function generateNetwork(count: number, spread: number) {
  const nodes: NodeData[] = [];
  for (let i = 0; i < count; i++) {
    nodes.push({
      id: i,
      position: [
        (Math.random() - 0.5) * spread,
        (Math.random() - 0.5) * spread,
        (Math.random() - 0.5) * spread,
      ],
    });
  }

  const edges: { start: [number, number, number]; end: [number, number, number] }[] = [];
  const maxDist = spread * 0.45;
  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      const dx = nodes[i].position[0] - nodes[j].position[0];
      const dy = nodes[i].position[1] - nodes[j].position[1];
      const dz = nodes[i].position[2] - nodes[j].position[2];
      const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
      if (dist < maxDist) {
        edges.push({ start: nodes[i].position, end: nodes[j].position });
      }
    }
  }

  return { nodes, edges };
}

function Scene({ nodeCount, spread }: { nodeCount: number; spread: number }) {
  const { nodes, edges } = useMemo(() => generateNetwork(nodeCount, spread), [nodeCount, spread]);

  return (
    <>
      <ambientLight intensity={0.3} />
      {nodes.map((node) => (
        <NeuralNode key={node.id} position={node.position} />
      ))}
      {edges.map((edge, i) => (
        <NeuralEdge key={i} start={edge.start} end={edge.end} />
      ))}
    </>
  );
}

export default function HeroScene3D() {
  const isMobile = useMediaQuery("(max-width: 768px)");
  const nodeCount = isMobile ? 18 : 40;
  const spread = isMobile ? 3 : 5;

  return (
    <div className="w-full h-full absolute inset-0">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 50 }}
        style={{ background: "transparent" }}
        gl={{ alpha: true, antialias: true }}
      >
        <Scene nodeCount={nodeCount} spread={spread} />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.4}
          enableRotate={!isMobile}
          maxPolarAngle={Math.PI * 0.65}
          minPolarAngle={Math.PI * 0.35}
        />
      </Canvas>
    </div>
  );
}
