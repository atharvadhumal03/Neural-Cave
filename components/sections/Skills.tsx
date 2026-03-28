"use client";

import { motion } from "framer-motion";
import { skills } from "@/lib/data";
import SkillPill from "@/components/ui/SkillPill";
import NeuralNetwork from "@/components/canvas/NeuralNetwork";

export default function Skills() {
  return (
    <section id="skills" className="relative py-28 bg-gradient-to-b from-forest-night to-[#0a1e12] overflow-hidden">
      {/* Neural network background */}
      <div className="absolute inset-0 z-0">
        <NeuralNetwork nodeCount={35} />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3 mb-14"
        >
          <span className="text-forest-neural font-mono-code text-sm">02.</span>
          <h2 className="font-playfair text-3xl sm:text-4xl font-semibold text-forest-light">
            Skills
          </h2>
          <div className="flex-1 h-px bg-gradient-to-r from-forest-deep to-transparent ml-4" />
        </motion.div>

        <div className="space-y-10">
          {skills.map((category, ci) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: ci * 0.08 }}
            >
              {/* Category header — wooden signpost style */}
              <div className="flex items-center gap-3 mb-4">
                <span className="text-xl">{category.icon}</span>
                <h3 className="text-sm font-semibold uppercase tracking-widest text-forest-neural font-mono-code">
                  {category.label}
                </h3>
                <div className="flex-1 h-px bg-forest-deep/40" />
              </div>

              {/* Skills — staggered leaf-fall */}
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, si) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, y: -10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: ci * 0.05 + si * 0.04 }}
                  >
                    <SkillPill label={skill.name} />
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
