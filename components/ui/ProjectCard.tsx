"use client";

import { ExternalLink } from "lucide-react";

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}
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
              <GithubIcon />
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
