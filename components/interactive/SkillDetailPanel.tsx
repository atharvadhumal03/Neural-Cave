"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { getProjectsForSkill, getExperienceForSkill } from "@/lib/data";
import { type TreeNode } from "@/lib/skillTreeLayout";

interface SkillDetailPanelProps {
  node: TreeNode | null;
  onClose: () => void;
}

export default function SkillDetailPanel({ node, onClose }: SkillDetailPanelProps) {
  return (
    <AnimatePresence>
      {node && node.skill && (
        <motion.div
          key={node.id}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 30 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="glass rounded-xl p-5 w-full lg:w-80 shrink-0"
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-2 mb-4">
            <div>
              <h3 className="font-playfair text-lg font-semibold text-forest-light leading-tight">
                {node.skill.name}
              </h3>
              <p className="text-forest-neural font-mono-code text-xs mt-0.5">
                {node.categoryId}
              </p>
            </div>
            <button
              onClick={onClose}
              aria-label="Close skill detail"
              className="text-forest-muted hover:text-forest-light transition-colors shrink-0 mt-0.5"
            >
              <X size={16} />
            </button>
          </div>

          {/* Proficiency bar */}
          <div className="mb-5">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs font-mono-code text-forest-muted uppercase tracking-widest">
                Proficiency
              </span>
              <span className="text-xs font-mono-code text-forest-neural">
                {node.skill.proficiency} / 5
              </span>
            </div>
            <div className="h-1.5 rounded-full bg-forest-deep/60 overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-forest-neural to-forest-accent"
                initial={{ width: 0 }}
                animate={{ width: `${(node.skill.proficiency / 5) * 100}%` }}
                transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
              />
            </div>
          </div>

          <SkillCrossRefs skillName={node.skill.name} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function SkillCrossRefs({ skillName }: { skillName: string }) {
  const relatedProjects = getProjectsForSkill(skillName);
  const relatedExperience = getExperienceForSkill(skillName);

  const hasRefs = relatedProjects.length > 0 || relatedExperience.length > 0;

  if (!hasRefs) {
    return (
      <p className="text-forest-muted text-xs italic leading-relaxed">
        Domain expertise — applied across multiple projects.
      </p>
    );
  }

  return (
    <div className="space-y-4">
      {relatedProjects.length > 0 && (
        <div>
          <p className="text-xs font-mono-code text-forest-muted uppercase tracking-widest mb-2">
            Projects
          </p>
          <ul className="space-y-1">
            {relatedProjects.map((project) => (
              <li key={project.id}>
                {project.github ? (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-forest-neural hover:text-forest-accent transition-colors underline underline-offset-2"
                  >
                    {project.title}
                  </a>
                ) : (
                  <span className="text-xs text-forest-neural">{project.title}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}

      {relatedExperience.length > 0 && (
        <div>
          <p className="text-xs font-mono-code text-forest-muted uppercase tracking-widest mb-2">
            Experience
          </p>
          <ul className="space-y-1">
            {relatedExperience.map((exp) => (
              <li key={exp.id} className="text-xs text-forest-neural">
                {exp.role} @ {exp.org}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
