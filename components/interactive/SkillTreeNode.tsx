"use client";

import { motion } from "framer-motion";
import { type TreeNode } from "@/lib/skillTreeLayout";

const CATEGORY_COLORS: Record<string, string> = {
  "ml-frameworks": "#52B788",
  "ml-concepts": "#74C69D",
  "languages": "#90E0EF",
  "cloud": "#B7E4C7",
};

const DEFAULT_COLOR = "#52B788";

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
  mouseDistance,
}: SkillTreeNodeProps) {
  const color = node.categoryId ? (CATEGORY_COLORS[node.categoryId] ?? DEFAULT_COLOR) : "#A8DADC";

  const proximityGlow = Math.max(0, 1 - mouseDistance / 150);
  const glowOpacity = isHighlighted || isSelected ? 0.7 : 0.15 + proximityGlow * 0.4;
  const glowRadius = node.radius * (isHighlighted || isSelected ? 2.4 : 1.6 + proximityGlow * 0.8);

  const proficiencyScale =
    node.type === "skill" && node.skill
      ? 0.6 + node.skill.proficiency * 0.1
      : 1;

  const strokeOpacity = isHighlighted || isSelected ? 1 : 0.6;
  const strokeWidth = isSelected ? 2.5 : isHighlighted ? 2 : 1.5;

  const delayByType = node.type === "root" ? 0 : node.type === "category" ? 0.15 : 0.35;

  return (
    <motion.g
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: proficiencyScale, opacity: 1 }}
      transition={{ duration: 0.5, delay: delayByType, type: "spring", stiffness: 200, damping: 18 }}
      style={{ transformOrigin: `${node.x}px ${node.y}px`, cursor: "pointer" }}
      onMouseEnter={() => onHover(node.id, node.categoryId ?? null)}
      onMouseLeave={() => onHover(null, null)}
      onClick={() => onClick(node)}
    >
      {/* Glow circle */}
      <circle
        cx={node.x}
        cy={node.y}
        r={glowRadius}
        fill={color}
        opacity={glowOpacity}
        filter="url(#glow)"
      />

      {/* Main circle */}
      <circle
        cx={node.x}
        cy={node.y}
        r={node.radius}
        fill={node.type === "root" ? "#0a1e12" : `${color}22`}
        stroke={color}
        strokeWidth={strokeWidth}
        strokeOpacity={strokeOpacity}
      />

      {/* Label for root and category nodes (below) */}
      {(node.type === "root" || node.type === "category") && (
        <text
          x={node.x}
          y={node.y + node.radius + 14}
          textAnchor="middle"
          fill={color}
          fontSize={node.type === "root" ? 12 : 10}
          fontFamily="monospace"
          opacity={0.9}
        >
          {node.label}
        </text>
      )}

      {/* Label for skill nodes (above) — only when highlighted or selected */}
      {node.type === "skill" && (isHighlighted || isSelected) && (
        <motion.text
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          x={node.x}
          y={node.y - node.radius - 6}
          textAnchor="middle"
          fill={color}
          fontSize={9}
          fontFamily="monospace"
          opacity={0.95}
        >
          {node.label}
        </motion.text>
      )}

      {/* Center dot for root node */}
      {node.type === "root" && (
        <text
          x={node.x}
          y={node.y + 5}
          textAnchor="middle"
          fill={color}
          fontSize={13}
          fontFamily="monospace"
          fontWeight="bold"
        >
          {node.label}
        </text>
      )}
    </motion.g>
  );
}
