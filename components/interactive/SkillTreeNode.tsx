"use client";

import { motion } from "framer-motion";
import { type TreeNode } from "@/lib/skillTreeLayout";

const CATEGORY_COLORS: Record<string, string> = {
  "ml-frameworks": "#52B788",
  "ml-concepts": "#74C69D",
  "languages": "#90E0EF",
  "cloud": "#B7E4C7",
};

interface SkillTreeNodeProps {
  node: TreeNode;
  isHighlighted: boolean;
  isSelected: boolean;
  onHover: (id: string | null, categoryId: string | null) => void;
  onClick: (node: TreeNode) => void;
  mouseDistance: number;
}

export default function SkillTreeNode({
  node,
  isHighlighted,
  isSelected,
  onHover,
  onClick,
}: SkillTreeNodeProps) {
  const color = node.categoryId ? (CATEGORY_COLORS[node.categoryId] ?? "#52B788") : "#A8DADC";
  const active = isHighlighted || isSelected;

  const delay = node.type === "root" ? 0 : 0.1 + node.layerIndex * 0.15;

  return (
    <motion.g
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3, delay }}
      style={{ cursor: node.type === "skill" ? "pointer" : "default", transformOrigin: `${node.x}px ${node.y}px` }}
      onMouseEnter={() => onHover(node.id, node.categoryId ?? null)}
      onMouseLeave={() => onHover(null, null)}
      onClick={() => onClick(node)}
    >
      {/* Glow on active */}
      {active && (
        <circle
          cx={node.x}
          cy={node.y}
          r={node.radius * 2}
          fill={color}
          opacity={0.15}
          filter="url(#glow)"
        />
      )}

      {/* Main circle */}
      <circle
        cx={node.x}
        cy={node.y}
        r={node.radius}
        fill={active ? `${color}55` : `${color}20`}
        stroke={color}
        strokeWidth={active ? 1.8 : 1}
        strokeOpacity={active ? 1 : 0.5}
      />

      {/* Root / Output label */}
      {node.type === "root" && node.id === "root" && (
        <text
          x={node.x}
          y={node.y + 4}
          textAnchor="middle"
          fill={color}
          fontSize={11}
          fontFamily="monospace"
          fontWeight="bold"
        >
          CS
        </text>
      )}
      {node.type === "root" && node.id === "output" && (
        <>
          <text
            x={node.x}
            y={node.y + node.radius + 14}
            textAnchor="middle"
            fill="#74C69D"
            fontSize={8}
            fontFamily="monospace"
            fontWeight="bold"
          >
            {node.label}
          </text>
          <text
            x={node.x}
            y={node.y + node.radius + 26}
            textAnchor="middle"
            fill="#52B788"
            fontSize={6}
            fontFamily="monospace"
            opacity={0.7}
          >
            AI/ML Engineer
          </text>
        </>
      )}

      {/* Skill label — always visible, to the right */}
      {node.type === "skill" && (
        <text
          x={node.x + node.radius + 4}
          y={node.y + 3}
          textAnchor="start"
          fill={color}
          fontSize={7}
          fontFamily="monospace"
          opacity={active ? 1 : 0.55}
        >
          {node.label}
        </text>
      )}
    </motion.g>
  );
}
