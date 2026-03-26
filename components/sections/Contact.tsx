"use client";

import { motion } from "framer-motion";
import { Mail, Github, Linkedin } from "lucide-react";
import { personal } from "@/lib/data";
import FireflyParticles from "@/components/canvas/FireflyParticles";

const links = [
  {
    icon: Mail,
    label: "Email",
    value: personal.email,
    href: `mailto:${personal.email}`,
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "atharvadphumal",
    href: personal.linkedin,
  },
  {
    icon: Github,
    label: "GitHub",
    value: "atharvadhumal03",
    href: personal.github,
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative py-32 bg-forest-night overflow-hidden"
    >
      <FireflyParticles count={30} />

      {/* Deep green glow center */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[600px] h-[600px] rounded-full bg-forest-deep/10 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-center gap-3 mb-10"
        >
          <span className="text-forest-neural font-mono-code text-sm">06.</span>
          <h2 className="font-playfair text-3xl sm:text-4xl font-semibold text-forest-light">
            Contact
          </h2>
        </motion.div>

        <motion.h3
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-playfair text-4xl sm:text-5xl lg:text-6xl font-bold text-gradient mb-6"
        >
          Let&apos;s Build Something
        </motion.h3>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-forest-accent/60 text-base leading-relaxed mb-12 max-w-lg mx-auto"
        >
          Whether it&apos;s an interesting problem, a collaboration, or just a hello
          — my inbox is always open.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          {links.map(({ icon: Icon, label, value, href }) => (
            <a
              key={label}
              href={href}
              target={label !== "Email" ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="group flex items-center gap-3 glass rounded-xl px-6 py-4 hover:border-forest-neural/40 hover:-translate-y-1 transition-all duration-300 w-full sm:w-auto"
            >
              <div className="w-9 h-9 rounded-lg bg-forest-deep/40 border border-forest-deep flex items-center justify-center group-hover:bg-forest-neural/20 group-hover:border-forest-neural transition-all duration-300">
                <Icon size={16} className="text-forest-neural" />
              </div>
              <div className="text-left">
                <p className="text-xs text-text-secondary">{label}</p>
                <p className="text-sm text-forest-light font-medium">{value}</p>
              </div>
            </a>
          ))}
        </motion.div>
      </div>

      {/* Footer */}
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5 }}
        className="absolute bottom-8 left-0 right-0 text-center text-xs text-text-secondary/40"
      >
        Atharva Dhumal · {new Date().getFullYear()}
      </motion.p>
    </section>
  );
}
