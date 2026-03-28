"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowDown, Mail } from "lucide-react";
import dynamic from "next/dynamic";
import HeroTerminal from "@/components/interactive/HeroTerminal";
import Button from "@/components/ui/Button";
import FireflyParticles from "@/components/canvas/FireflyParticles";
import { personal } from "@/lib/data";

const HeroScene3D = dynamic(() => import("@/components/interactive/HeroScene3D"), {
  ssr: false,
  loading: () => <div className="absolute inset-0 bg-forest-night" />,
});

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

const socialLinks = [
  { Icon: GithubIcon, href: personal.github, label: "GitHub" },
  { Icon: LinkedinIcon, href: personal.linkedin, label: "LinkedIn" },
  { Icon: Mail, href: `mailto:${personal.email}`, label: "Email" },
];

type Phase = "terminal" | "transition" | "scene";

export default function Hero() {
  const [phase, setPhase] = useState<Phase>("terminal");
  const [skipChecked, setSkipChecked] = useState(false);

  useEffect(() => {
    const visited = localStorage.getItem("portfolio-visited");
    if (visited) {
      setPhase("scene");
    }
    setSkipChecked(true);
  }, []);

  const handleTerminalComplete = () => {
    setPhase("transition");
    localStorage.setItem("portfolio-visited", "true");
    setTimeout(() => setPhase("scene"), 1200);
  };

  const handleSkip = () => {
    setPhase("scene");
    localStorage.setItem("portfolio-visited", "true");
  };

  if (!skipChecked) return <section className="min-h-screen bg-forest-night" />;

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-forest-night">
      <FireflyParticles count={45} />

      <AnimatePresence>
        {phase === "terminal" && (
          <motion.div
            key="terminal"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
            transition={{ duration: phase === "terminal" ? 0.5 : 1.2 }}
            className="relative z-10 w-full px-6"
          >
            <HeroTerminal onComplete={handleTerminalComplete} />
            <button
              onClick={handleSkip}
              className="absolute bottom-[-40px] right-6 text-xs text-forest-accent/30 hover:text-forest-accent/60 transition-colors font-mono-code"
            >
              skip intro →
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {phase === "transition" && (
          <motion.div
            key="transition"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-10 flex items-center justify-center"
          >
            <div className="w-32 h-32 rounded-full bg-forest-neural/20 animate-ping" />
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {phase === "scene" && (
          <motion.div
            key="scene"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="absolute inset-0"
          >
            <HeroScene3D />
            <div className="relative z-10 flex flex-col items-center justify-center min-h-screen text-center px-6">
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3 }}
                className="font-playfair text-5xl sm:text-6xl lg:text-8xl font-bold text-gradient leading-tight mb-4"
              >
                {personal.name}
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.5 }}
                className="text-lg sm:text-xl text-forest-accent/70 max-w-2xl mx-auto leading-relaxed mb-10"
              >
                {personal.tagline}
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.7 }}
                className="flex flex-wrap items-center justify-center gap-4 mb-12"
              >
                <Button href="#projects" variant="primary">View My Work</Button>
                <Button href="#contact" variant="outline">Get In Touch</Button>
              </motion.div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.9 }}
                className="flex items-center justify-center gap-5"
              >
                {socialLinks.map(({ Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target={label !== "Email" ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="w-10 h-10 rounded-full glass border border-white/10 flex items-center justify-center text-forest-light/60 hover:text-forest-light hover:border-forest-neural/40 transition-all duration-300 hover:-translate-y-1"
                  >
                    <Icon size={16} />
                  </a>
                ))}
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {phase === "scene" && (
        <motion.a
          href="#about"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.6 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 text-forest-light/40 hover:text-forest-light transition-colors animate-float"
          aria-label="Scroll down"
        >
          <ArrowDown size={20} />
        </motion.a>
      )}
    </section>
  );
}
