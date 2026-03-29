"use client";

import { motion } from "framer-motion";
import { projects } from "@/lib/data";
import ProjectCard from "@/components/ui/ProjectCard";
import ProjectTerminal from "@/components/interactive/ProjectTerminal";
import useMediaQuery from "@/hooks/useMediaQuery";

export default function Projects() {
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const featured = projects.find((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section
      id="projects"
      className="relative py-28 bg-gradient-to-b from-[#0a1e12] to-forest-night overflow-hidden"
    >
      {/* Subtle green glow bottom-left */}
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-forest-deep/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3 mb-14"
        >
          <span className="text-forest-neural font-mono-code text-sm">04.</span>
          <h2 className="font-playfair text-3xl sm:text-4xl font-semibold text-forest-light">
            Projects
          </h2>
          <div className="flex-1 h-px bg-gradient-to-r from-forest-deep to-transparent ml-4" />
        </motion.div>

        {/* Desktop: interactive terminal explorer */}
        {isDesktop && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <ProjectTerminal />
          </motion.div>
        )}

        {/* Mobile: featured hero card + card grid */}
        {!isDesktop && (
          <>
            {/* Featured project — full width hero card */}
            {featured && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="mb-8"
              >
                <div className="group relative glass rounded-2xl p-8 hover:-translate-y-1 transition-all duration-400 hover:border-forest-neural/30 overflow-hidden">
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 shimmer rounded-2xl pointer-events-none" />
                  <div className="relative z-10">
                    <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                      <div>
                        <div className="flex items-center gap-3 mb-1">
                          <h3 className="font-playfair text-2xl font-semibold text-forest-light group-hover:text-forest-accent transition-colors">
                            {featured.title}
                          </h3>
                          {featured.badge && (
                            <span className="text-xs bg-forest-deep/60 text-forest-accent border border-forest-neural/30 px-2 py-0.5 rounded-full">
                              {featured.badge}
                            </span>
                          )}
                        </div>
                        <p className="text-text-secondary">{featured.tagline}</p>
                      </div>
                    </div>
                    <p className="text-forest-accent/60 leading-relaxed mb-5 max-w-3xl">
                      {featured.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {featured.tech.map((t) => (
                        <span
                          key={t}
                          className="text-xs font-mono-code px-2.5 py-1 rounded bg-forest-night border border-forest-deep/40 text-text-secondary"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Rest of projects grid */}
            <div className="grid sm:grid-cols-2 gap-5">
              {rest.map((project, i) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                >
                  <ProjectCard project={project} />
                </motion.div>
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
