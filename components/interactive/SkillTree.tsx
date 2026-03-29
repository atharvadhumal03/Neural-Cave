"use client";

import { useState, useRef, useMemo } from "react";
import { motion } from "framer-motion";
import { skills } from "@/lib/data";
import { computeTreeLayout, type TreeNode } from "@/lib/skillTreeLayout";
import SkillTreeNode from "./SkillTreeNode";
import useMousePosition from "@/hooks/useMousePosition";

interface SkillTreeProps {
  onSelectSkill: (node: TreeNode | null) => void;
  selectedSkillId: string | null;
}

const CATEGORY_COLORS: Record<string, string> = {
  "ml-frameworks": "#52B788",
  "ml-concepts": "#74C69D",
  "languages": "#90E0EF",
  "cloud": "#B7E4C7",
};

export default function SkillTree({ onSelectSkill, selectedSkillId }: SkillTreeProps) {
  const width = 620;
  const height = 360;

  const { nodes, branches, sortedCategories } = useMemo(
    () => computeTreeLayout(skills, width, height),
    [],
  );

  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const svgRef = useRef<SVGSVGElement>(null);
  const mousePos = useMousePosition();

  function getSvgMouseDist(node: TreeNode): number {
    if (!svgRef.current) return 9999;
    const rect = svgRef.current.getBoundingClientRect();
    const scaleX = width / rect.width;
    const scaleY = height / rect.height;
    const mx = (mousePos.x - rect.left) * scaleX;
    const my = (mousePos.y - rect.top) * scaleY;
    return Math.sqrt((node.x - mx) ** 2 + (node.y - my) ** 2);
  }

  function handleHover(id: string | null, categoryId: string | null) {
    setHoveredId(id);
    setHoveredCategory(categoryId);
  }

  function handleNodeClick(node: TreeNode) {
    if (node.type === "root") {
      onSelectSkill(null);
    } else if (node.type === "skill") {
      onSelectSkill(selectedSkillId === node.id ? null : node);
    }
  }

  // Compute layer X positions for headers (must match layout engine)
  const totalLayers = sortedCategories.length + 2;
  const leftPad = 20;
  const rightPad = 60;
  const layerGap = (width - leftPad - rightPad) / (totalLayers - 1);

  return (
    <svg
      ref={svgRef}
      viewBox={`0 0 ${width} ${height}`}
      className="w-full overflow-visible"
    >
      <defs>
        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="2" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Layer headers */}
      <text
        x={leftPad}
        y={16}
        textAnchor="middle"
        fill="#A8DADC"
        fontSize={9}
        fontFamily="monospace"
        opacity={0.5}
      >
        Input
      </text>
      {sortedCategories.map((cat, ci) => {
        const lx = leftPad + layerGap * (ci + 1);
        const color = CATEGORY_COLORS[cat.id] || "#52B788";
        const isActive = hoveredCategory === cat.id;
        return (
          <text
            key={cat.id}
            x={lx}
            y={16}
            textAnchor="middle"
            fill={color}
            fontSize={8}
            fontFamily="monospace"
            fontWeight={600}
            opacity={isActive ? 1 : 0.6}
          >
            {cat.label}
          </text>
        );
      })}

      {/* Output header */}
      <text
        x={leftPad + layerGap * (totalLayers - 1) + 30}
        y={16}
        textAnchor="middle"
        fill="#74C69D"
        fontSize={9}
        fontFamily="monospace"
        opacity={0.5}
      >
        Output
      </text>

      {/* Connections — thin lines, highlight on hover */}
      {branches.map((branch, i) => {
        const isActive = branch.categoryId === hoveredCategory;
        return (
          <motion.line
            key={i}
            x1={branch.from.x}
            y1={branch.from.y}
            x2={branch.to.x}
            y2={branch.to.y}
            stroke={isActive ? (CATEGORY_COLORS[branch.categoryId] || "#52B788") : "#52B788"}
            strokeWidth={isActive ? 0.8 : 0.4}
            strokeOpacity={isActive ? 0.5 : 0.25}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.02 * i }}
          />
        );
      })}

      {/* Nodes */}
      {nodes.map((node) => {
        const isHighlighted =
          node.id === hoveredId ||
          (node.categoryId != null && node.categoryId === hoveredCategory);
        const isSelected = node.id === selectedSkillId;

        return (
          <SkillTreeNode
            key={node.id}
            node={node}
            isHighlighted={isHighlighted}
            isSelected={isSelected}
            onHover={handleHover}
            onClick={handleNodeClick}
            mouseDistance={getSvgMouseDist(node)}
          />
        );
      })}
    </svg>
  );
}
