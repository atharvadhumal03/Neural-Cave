"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { type TreeNode } from "@/lib/skillTreeLayout";
import SkillTree from "@/components/interactive/SkillTree";
import SkillDetailPanel from "@/components/interactive/SkillDetailPanel";

export default function Skills() {
  const [selectedNode, setSelectedNode] = useState<TreeNode | null>(null);

  function handleSelectSkill(node: TreeNode | null) {
    setSelectedNode(node);
  }

  function handleClose() {
    setSelectedNode(null);
  }

  return (
    <section id="skills" className="relative py-28 bg-gradient-to-b from-forest-night to-[#0a1e12] overflow-hidden">
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3 mb-4"
        >
          <span className="text-forest-neural font-mono-code text-sm">02.</span>
          <h2 className="font-playfair text-3xl sm:text-4xl font-semibold text-forest-light">
            Skills
          </h2>
          <div className="flex-1 h-px bg-gradient-to-r from-forest-deep to-transparent ml-4" />
        </motion.div>

        {/* Instruction text */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-forest-muted font-mono-code text-xs mb-10"
        >
          Click any node to explore. Hover a branch to highlight its category.
        </motion.p>

        {/* Main layout: tree + detail panel */}
        <div className="flex flex-col lg:flex-row items-start gap-6">
          {/* Skill tree */}
          <div className="flex-1 min-w-0 overflow-x-auto">
            <SkillTree
              onSelectSkill={handleSelectSkill}
              selectedSkillId={selectedNode?.id ?? null}
            />
          </div>

          {/* Skill detail panel */}
          <SkillDetailPanel node={selectedNode} onClose={handleClose} />
        </div>
      </div>
    </section>
  );
}
