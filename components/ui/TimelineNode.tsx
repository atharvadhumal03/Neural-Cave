"use client";

import { Experience } from "@/lib/data";


export default function TimelineNode({ exp, isLast }: { exp: Experience; isLast: boolean }) {
  return (
    <div className="relative flex gap-6">
      {/* Vine line */}
      <div className="flex flex-col items-center">
        <div className="w-4 h-4 rounded-full bg-forest-neural border-2 border-forest-light shrink-0 mt-1 z-10" />
        {!isLast && (
          <div className="w-0.5 flex-1 bg-gradient-to-b from-forest-neural/60 to-forest-deep/20 mt-1" />
        )}
      </div>

      {/* Content */}
      <div className="pb-10 flex-1">
        <div className="glass rounded-xl p-5 hover:border-forest-neural/30 transition-all duration-300 group">
          <div className="mb-2">
            <div className="mb-1">
              <h3 className="font-semibold text-forest-light group-hover:text-forest-accent transition-colors text-base leading-snug">
                {exp.role}
              </h3>
            </div>
            <div className="flex items-center gap-3">
              <p className="text-forest-neural text-sm font-medium">{exp.org}</p>
              <span className="text-xs text-text-secondary">{exp.period}</span>
            </div>
          </div>
          <p className="text-sm text-forest-accent/60 mb-3">{exp.description}</p>
          <ul className="space-y-1">
            {exp.highlights.map((h, i) => (
              <li key={i} className="text-sm text-forest-accent/50 flex gap-2">
                <span className="text-forest-neural shrink-0">▸</span>
                {h}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
