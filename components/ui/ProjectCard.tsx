"use client";

import { Github, ExternalLink } from "lucide-react";
import { Project } from "@/lib/data";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="group relative glass rounded-2xl p-6 flex flex-col gap-4 hover:-translate-y-2 transition-all duration-400 hover:border-forest-neural/30 overflow-hidden">
      {/* shimmer on hover */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 shimmer rounded-2xl pointer-events-none" />

      <div className="relative z-10 flex flex-col gap-4 flex-1">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="font-playfair text-lg font-semibold text-forest-light group-hover:text-forest-accent transition-colors">
              {project.title}
            </h3>
            <p className="text-xs text-text-secondary mt-0.5">{project.tagline}</p>
          </div>
          {project.badge && (
            <span className="shrink-0 text-xs bg-forest-deep/60 text-forest-accent border border-forest-neural/30 px-2 py-0.5 rounded-full">
              {project.badge}
            </span>
          )}
        </div>

        <p className="text-sm text-forest-accent/60 leading-relaxed flex-1">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-1.5">
          {project.tech.map((t) => (
            <span
              key={t}
              className="text-xs font-mono-code px-2 py-0.5 rounded bg-forest-night border border-forest-deep/40 text-text-secondary"
            >
              {t}
            </span>
          ))}
        </div>

        <div className="flex gap-3 pt-1">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs text-forest-light/70 hover:text-forest-light transition-colors"
            >
              <Github size={14} />
              GitHub
            </a>
          )}
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-xs text-forest-light/70 hover:text-forest-light transition-colors"
            >
              <ExternalLink size={14} />
              Live Demo
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
