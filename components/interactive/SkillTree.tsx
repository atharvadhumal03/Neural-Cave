"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { skills } from "@/lib/data";
import { computeTreeLayout, type TreeNode } from "@/lib/skillTreeLayout";
import SkillTreeNode from "./SkillTreeNode";
import useMediaQuery from "@/hooks/useMediaQuery";
import useMousePosition from "@/hooks/useMousePosition";

interface SkillTreeProps {
  onSelectSkill: (node: TreeNode | null) => void;
  selectedSkillId: string | null;
}

export default function SkillTree({ onSelectSkill, selectedSkillId }: SkillTreeProps) {
  const isMobile = useMediaQuery("(max-width: 768px)");

  const width = isMobile ? 380 : 900;
  const height = isMobile ? 700 : 500;

  const { nodes, branches } = computeTreeLayout(skills, width, height, isMobile);

  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);

  const svgRef = useRef<SVGSVGElement>(null);
  const mousePos = useMousePosition();

  function getSvgMousePos() {
    if (!svgRef.current) return { x: -9999, y: -9999 };
    const rect = svgRef.current.getBoundingClientRect();
    return {
      x: mousePos.x - rect.left,
      y: mousePos.y - rect.top,
    };
  }

  function handleHover(id: string | null, categoryId: string | null) {
    setHoveredId(id);
    setHoveredCategory(categoryId);
  }

  function handleNodeClick(node: TreeNode) {
    if (node.type === "root") {
      onSelectSkill(null);
      return;
    }
    if (node.type === "skill") {
      if (selectedSkillId === node.id) {
        onSelectSkill(null);
      } else {
        onSelectSkill(node);
      }
    }
  }

  const svgMouse = getSvgMousePos();

  return (
    <svg
      ref={svgRef}
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className="overflow-visible"
      style={{ maxWidth: "100%" }}
    >
      <defs>
        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="6" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Branches */}
      {branches.map((branch, i) => {
        const isActive = branch.categoryId === hoveredCategory;
        const midX = (branch.from.x + branch.to.x) / 2 + branch.controlOffset;
        const midY = (branch.from.y + branch.to.y) / 2 + branch.controlOffset;
        const d = `M ${branch.from.x} ${branch.from.y} Q ${midX} ${midY} ${branch.to.x} ${branch.to.y}`;

        return (
          <motion.path
            key={i}
            d={d}
            fill="none"
            stroke={isActive ? "#74C69D" : "#2d5a3d"}
            strokeWidth={isActive ? 1.5 : 1}
            strokeOpacity={isActive ? 0.8 : 0.35}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.1 + i * 0.02, ease: "easeOut" }}
          />
        );
      })}

      {/* Nodes */}
      {nodes.map((node) => {
        const dx = node.x - svgMouse.x;
        const dy = node.y - svgMouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        const isHighlighted =
          node.id === hoveredId ||
          (node.categoryId !== undefined && node.categoryId === hoveredCategory);
        const isSelected = node.id === selectedSkillId;

        return (
          <SkillTreeNode
            key={node.id}
            node={node}
            isHighlighted={isHighlighted}
            isSelected={isSelected}
            onHover={handleHover}
            onClick={handleNodeClick}
            mouseDistance={dist}
          />
        );
      })}
    </svg>
  );
}
