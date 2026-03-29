"use client";

import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { personal } from "@/lib/data";
import FireflyParticles from "@/components/canvas/FireflyParticles";
import ContactTerminal from "@/components/interactive/ContactTerminal";

function GithubIcon({ size = 16 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

function LinkedinIcon({ size = 16 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

const links = [
  {
    icon: Mail,
    label: "Email",
    value: personal.email,
    href: `mailto:${personal.email}`,
  },
  {
    icon: LinkedinIcon,
    label: "LinkedIn",
    value: "atharvadphumal",
    href: personal.linkedin,
  },
  {
    icon: GithubIcon,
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
          className="text-forest-accent/60 text-base leading-relaxed mb-10 max-w-lg mx-auto"
        >
          Whether it&apos;s an interesting problem, a collaboration, or just a hello
          — my inbox is always open.
        </motion.p>

        {/* Terminal contact form */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mb-12 text-left"
        >
          <ContactTerminal />
        </motion.div>

        {/* Social links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          {links.map(({ icon: Icon, label, value, href }) => (
            <a
              key={label}
              href={href}
              target={label !== "Email" ? "_blank" : undefined}
              rel={label !== "Email" ? "noopener noreferrer" : undefined}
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
