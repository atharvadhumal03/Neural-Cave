"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { experience } from "@/lib/data";
import TimelineNode from "@/components/ui/TimelineNode";
import JourneyMap from "@/components/interactive/JourneyMap";
import useMediaQuery from "@/hooks/useMediaQuery";

export default function Experience() {
  const isDesktop = useMediaQuery("(min-width: 768px)");
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [expandedId, setExpandedId] = useState<string | null>(null);

  function handleToggle(id: string) {
    setExpandedId((prev) => (prev === id ? null : id));
  }

  return (
    <section
      id="experience"
      className="relative py-28 bg-gradient-to-b from-[#0a1e12] via-forest-night to-[#0a1e12]"
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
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

        {isDesktop ? (
          /* Desktop: Journey Map */
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <p className="text-xs font-mono-code text-forest-neural/60 mb-6">
              Click a location pin to view experience details.
            </p>
            <JourneyMap />
          </motion.div>
        ) : (
          /* Mobile: Vertical timeline */
          <div className="space-y-0">
            {experience.map((exp, i) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                onClick={() => handleToggle(exp.id)}
                style={{ cursor: "pointer" }}
              >
                <TimelineNode exp={exp} isLast={i === experience.length - 1} />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
