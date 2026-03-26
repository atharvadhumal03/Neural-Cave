"use client";

import { motion } from "framer-motion";
import { experience } from "@/lib/data";
import TimelineNode from "@/components/ui/TimelineNode";

export default function Experience() {
  return (
    <section id="experience" className="relative py-28 bg-gradient-to-b from-[#0a1e12] via-forest-night to-[#0a1e12]">
      <div className="max-w-4xl mx-auto px-6">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3 mb-14"
        >
          <span className="text-forest-neural font-mono-code text-sm">03.</span>
          <h2 className="font-playfair text-3xl sm:text-4xl font-semibold text-forest-light">
            Experience
          </h2>
          <div className="flex-1 h-px bg-gradient-to-r from-forest-deep to-transparent ml-4" />
        </motion.div>

        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {experience.map((exp, i) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
            >
              <TimelineNode exp={exp} isLast={i === experience.length - 1} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
