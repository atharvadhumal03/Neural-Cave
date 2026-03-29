"use client";

import { motion } from "framer-motion";
import { MapLocation } from "@/lib/data";

interface JourneyMapPinProps {
  location: MapLocation;
  isSelected: boolean;
  onClick: () => void;
  delay?: number;
}

export default function JourneyMapPin({
  location,
  isSelected,
  onClick,
  delay = 0,
}: JourneyMapPinProps) {
  const { city, country, coords, experiences } = location;
  const pinSize = 8 + experiences.length * 3;

  return (
    <motion.g
      initial={{ scale: 0, opacity: 0 }}
      whileInView={{ scale: 1, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
      style={{ cursor: "pointer" }}
      onClick={onClick}
    >
      {/* Pulse ring */}
      <motion.circle
        cx={coords.x}
        cy={coords.y}
        r={pinSize * 0.8}
        fill="none"
        stroke={isSelected ? "#52B788" : "#2D6A4F"}
        strokeWidth={0.8}
        animate={{
          r: [pinSize * 0.8, pinSize * 1.6],
          opacity: [0.7, 0],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeOut",
          repeatDelay: 0.3,
        }}
      />

      {/* Glow circle */}
      <circle
        cx={coords.x}
        cy={coords.y}
        r={pinSize * 0.7}
        fill={isSelected ? "rgba(82,183,136,0.18)" : "rgba(45,106,79,0.12)"}
        filter="url(#mapGlow)"
      />

      {/* Main pin dot */}
      <circle
        cx={coords.x}
        cy={coords.y}
        r={pinSize * 0.45}
        fill={isSelected ? "#52B788" : "#1a3a28"}
        stroke={isSelected ? "#74C69D" : "#2D6A4F"}
        strokeWidth={1}
      />

      {/* City label */}
      <text
        x={coords.x}
        y={coords.y - pinSize * 0.7}
        textAnchor="middle"
        fontSize={4}
        fontFamily="'JetBrains Mono', monospace"
        fill={isSelected ? "#74C69D" : "#B7E4C7"}
        style={{ pointerEvents: "none" }}
      >
        {city}
      </text>

      {/* Country label */}
      <text
        x={coords.x}
        y={coords.y + pinSize * 0.8}
        textAnchor="middle"
        fontSize={2.5}
        fontFamily="'JetBrains Mono', monospace"
        fill="#52B788"
        opacity={0.65}
        style={{ pointerEvents: "none" }}
      >
        {country}
      </text>
    </motion.g>
  );
}
