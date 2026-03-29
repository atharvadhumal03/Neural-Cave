"use client";

import { motion } from "framer-motion";
import { MapPin, Mail } from "lucide-react";
import { personal } from "@/lib/data";

const facts = [
  { icon: "📚", text: "TA for DS5110 — Essentials of Data Science" },
  { icon: "🏆", text: "Hackathon winner — DevFlow" },
  { icon: "🎓", text: "Student Ambassador at Northeastern University" },
  { icon: "📊", text: "Built ML pipelines for 50M+ rows at BookMyShow" },
];

export default function About() {
  return (
    <section id="about" className="relative py-28 bg-gradient-to-b from-forest-night via-[#0f2a1c] to-forest-night">
      {/* Subtle leaf pattern overlay */}
      <div className="absolute inset-0 opacity-5 bg-[radial-gradient(circle_at_20%_50%,#2D6A4F_0%,transparent_60%),radial-gradient(circle_at_80%_20%,#52B788_0%,transparent_50%)] pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3 mb-12"
        >
          <span className="text-forest-neural font-mono-code text-sm">01.</span>
          <h2 className="font-playfair text-3xl sm:text-4xl font-semibold text-forest-light">
            About Me
          </h2>
          <div className="flex-1 h-px bg-gradient-to-r from-forest-deep to-transparent ml-4" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="space-y-5"
          >
            <p className="text-forest-accent/80 leading-relaxed text-base">
              {personal.bio}
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <div className="flex items-center gap-1.5 text-sm text-text-secondary">
                <MapPin size={14} className="text-forest-neural" />
                {personal.location}
              </div>
              <div className="flex items-center gap-1.5 text-sm text-text-secondary">
                <Mail size={14} className="text-forest-neural" />
                {personal.email}
              </div>
            </div>
          </motion.div>

          {/* Fun facts grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="grid grid-cols-2 gap-4"
          >
            {facts.map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.25 + i * 0.1 }}
                className="glass rounded-xl p-4 flex flex-col gap-2 hover:border-forest-neural/30 transition-all duration-300 group"
              >
                <span className="text-2xl">{f.icon}</span>
                <p className="text-sm text-forest-accent/70 leading-snug group-hover:text-forest-accent transition-colors">
                  {f.text}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
