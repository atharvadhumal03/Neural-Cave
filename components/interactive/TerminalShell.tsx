"use client";

import { ReactNode, useRef, useEffect } from "react";

interface TerminalShellProps {
  title: string;
  children: ReactNode;
  className?: string;
}

export default function TerminalShell({ title, children, className = "" }: TerminalShellProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  });

  return (
    <div className={`rounded-xl border border-forest-deep/60 overflow-hidden shadow-2xl ${className}`}>
      {/* Chrome bar */}
      <div className="flex items-center gap-2 px-4 py-2.5 bg-[#1a1a2e] border-b border-white/5">
        <div className="flex gap-1.5">
          <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
          <span className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
          <span className="w-3 h-3 rounded-full bg-[#28c840]" />
        </div>
        <span className="flex-1 text-center text-xs text-forest-accent/40 font-mono-code truncate">
          {title}
        </span>
      </div>

      {/* Terminal body */}
      <div
        ref={scrollRef}
        className="bg-forest-night p-4 font-mono-code text-sm text-forest-light overflow-y-auto max-h-[500px] leading-relaxed"
      >
        {children}
      </div>
    </div>
  );
}
