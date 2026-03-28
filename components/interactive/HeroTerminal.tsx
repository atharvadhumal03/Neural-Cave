"use client";

import { useState, useEffect, useCallback } from "react";
import TerminalShell from "./TerminalShell";
import { personal } from "@/lib/data";

interface TerminalLine {
  type: "command" | "output" | "progress";
  text: string;
  instant?: boolean;
}

const LINES: TerminalLine[] = [
  { type: "command", text: "> whoami" },
  { type: "output", text: personal.name, instant: true },
  { type: "command", text: "> cat role.txt" },
  { type: "output", text: personal.title, instant: true },
  { type: "command", text: "> echo $TAGLINE" },
  { type: "output", text: personal.tagline, instant: true },
  { type: "command", text: "> launch portfolio.exe" },
  { type: "output", text: "Initializing neural network...", instant: true },
  { type: "progress", text: "" },
];

const CHAR_DELAY = 50;
const LINE_PAUSE = 400;

interface Props {
  onComplete: () => void;
}

export default function HeroTerminal({ onComplete }: Props) {
  const [displayedLines, setDisplayedLines] = useState<string[]>([]);
  const [currentLine, setCurrentLine] = useState(0);
  const [currentChar, setCurrentChar] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isTyping, setIsTyping] = useState(true);

  const advanceLine = useCallback(() => {
    if (currentLine < LINES.length - 1) {
      setDisplayedLines((prev) => [...prev, ""]);
      setCurrentLine((prev) => prev + 1);
      setCurrentChar(0);
    }
  }, [currentLine]);

  // Typing effect
  useEffect(() => {
    if (!isTyping || currentLine >= LINES.length) return;

    const line = LINES[currentLine];

    // Progress bar
    if (line.type === "progress") {
      const interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setIsTyping(false);
            setTimeout(onComplete, 300);
            return 100;
          }
          return prev + 5;
        });
      }, 60);
      return () => clearInterval(interval);
    }

    // Instant output lines
    if (line.instant) {
      const timeout = setTimeout(() => {
        setDisplayedLines((prev) => {
          const next = [...prev];
          next[currentLine] = line.text;
          return next;
        });
        setTimeout(advanceLine, LINE_PAUSE);
      }, 100);
      return () => clearTimeout(timeout);
    }

    // Character-by-character typing
    if (currentChar < line.text.length) {
      const timeout = setTimeout(() => {
        setDisplayedLines((prev) => {
          const next = [...prev];
          next[currentLine] = line.text.slice(0, currentChar + 1);
          return next;
        });
        setCurrentChar((prev) => prev + 1);
      }, CHAR_DELAY);
      return () => clearTimeout(timeout);
    } else {
      // Line complete, pause then advance
      const timeout = setTimeout(advanceLine, LINE_PAUSE);
      return () => clearTimeout(timeout);
    }
  }, [isTyping, currentLine, currentChar, advanceLine, onComplete]);

  // Initialize first line
  useEffect(() => {
    setDisplayedLines([""]);
  }, []);

  const progressBarWidth = Math.round(progress / 5);
  const progressBar = "█".repeat(progressBarWidth) + "░".repeat(20 - progressBarWidth);

  return (
    <TerminalShell title="atharva@portfolio:~$" className="w-full max-w-2xl mx-auto">
      {displayedLines.map((text, i) => {
        const line = LINES[i];
        if (!line) return null;
        return (
          <div key={i} className="min-h-[1.5em]">
            <span className={line.type === "command" ? "text-forest-neural" : "text-forest-accent/70"}>
              {text}
            </span>
            {i === currentLine && line.type !== "progress" && isTyping && (
              <span className="animate-pulse text-forest-light">▊</span>
            )}
          </div>
        );
      })}

      {/* Progress bar */}
      {currentLine === LINES.length - 1 && LINES[currentLine].type === "progress" && (
        <div className="mt-1">
          <span className="text-forest-neural">{progressBar}</span>
          <span className="text-forest-accent/70 ml-2">{progress}%</span>
        </div>
      )}
    </TerminalShell>
  );
}
