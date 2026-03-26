"use client";

export default function SkillPill({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-mono-code font-medium bg-forest-night border border-forest-deep/50 text-forest-light hover:border-forest-neural hover:text-forest-accent hover:bg-forest-deep/20 transition-all duration-300 cursor-default hover:scale-105">
      {label}
    </span>
  );
}
