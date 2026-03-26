"use client";

import { motion } from "framer-motion";
import { education } from "@/lib/data";
import { GraduationCap, MapPin, Calendar } from "lucide-react";

export default function Education() {
  return (
    <section id="education" className="relative py-28 bg-gradient-to-b from-forest-night to-[#0a1e12]">
      <div className="max-w-4xl mx-auto px-6">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3 mb-14"
        >
          <span className="text-forest-neural font-mono-code text-sm">05.</span>
          <h2 className="font-playfair text-3xl sm:text-4xl font-semibold text-forest-light">
            Education
          </h2>
          <div className="flex-1 h-px bg-gradient-to-r from-forest-deep to-transparent ml-4" />
        </motion.div>

        <div className="space-y-6">
          {education.map((edu, i) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="glass rounded-2xl p-7 hover:border-forest-neural/30 transition-all duration-300"
            >
              <div className="flex flex-wrap items-start justify-between gap-4 mb-5">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-forest-deep/40 border border-forest-deep flex items-center justify-center shrink-0">
                    <GraduationCap size={18} className="text-forest-neural" />
                  </div>
                  <div>
                    <h3 className="font-playfair text-xl font-semibold text-forest-light">
                      {edu.school}
                    </h3>
                    <p className="text-forest-neural text-sm">{edu.degree}</p>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1 text-xs text-text-secondary">
                  <div className="flex items-center gap-1">
                    <Calendar size={12} />
                    {edu.period}
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin size={12} />
                    {edu.location}
                  </div>
                </div>
              </div>

              <div>
                <p className="text-xs font-mono-code text-forest-neural uppercase tracking-widest mb-3">
                  Relevant Coursework
                </p>
                <div className="flex flex-wrap gap-2">
                  {edu.coursework.map((c) => (
                    <span
                      key={c}
                      className="text-xs px-3 py-1 rounded-full bg-forest-night border border-forest-deep/50 text-forest-accent/70"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
