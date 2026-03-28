"use client";

import {
  useState,
  useRef,
  useEffect,
  useCallback,
  KeyboardEvent,
} from "react";
import TerminalShell from "./TerminalShell";
import {
  parseCommand,
  getCompletions,
  OutputLine,
} from "@/lib/terminalCommands";

// ─── Types ────────────────────────────────────────────────────────────────────

interface HistoryEntry {
  command: string;
  output: OutputLine[];
}

// ─── Color map ────────────────────────────────────────────────────────────────

const COLOR_CLASS: Record<NonNullable<OutputLine["color"]>, string> = {
  green: "text-forest-neural",
  cyan: "text-cyan-400",
  yellow: "text-yellow-400",
  red: "text-red-400",
  dim: "text-forest-accent/40",
  default: "text-forest-light",
};

// ─── Component ────────────────────────────────────────────────────────────────

export default function ProjectTerminal() {
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [cmdHistoryIndex, setCmdHistoryIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const hasAutoRun = useRef(false);

  // Focus input when user clicks anywhere in the terminal body
  const focusInput = useCallback(() => {
    inputRef.current?.focus();
  }, []);

  // Auto-run `ls` after a short delay on first mount
  useEffect(() => {
    if (hasAutoRun.current) return;
    hasAutoRun.current = true;

    const timer = setTimeout(() => {
      runCommand("ls");
    }, 600);

    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const runCommand = useCallback((raw: string) => {
    const trimmed = raw.trim();
    const result = parseCommand(trimmed);

    if (result === "clear") {
      setHistory([]);
      return;
    }

    setHistory((prev) => [
      ...prev,
      { command: trimmed, output: result.lines },
    ]);

    if (trimmed) {
      setCmdHistory((prev) => [trimmed, ...prev]);
    }
    setCmdHistoryIndex(-1);
    setInputValue("");
  }, []);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Enter") {
        runCommand(inputValue);
        return;
      }

      if (e.key === "ArrowUp") {
        e.preventDefault();
        const nextIndex = Math.min(cmdHistoryIndex + 1, cmdHistory.length - 1);
        setCmdHistoryIndex(nextIndex);
        setInputValue(cmdHistory[nextIndex] ?? "");
        return;
      }

      if (e.key === "ArrowDown") {
        e.preventDefault();
        const nextIndex = Math.max(cmdHistoryIndex - 1, -1);
        setCmdHistoryIndex(nextIndex);
        setInputValue(nextIndex === -1 ? "" : (cmdHistory[nextIndex] ?? ""));
        return;
      }

      if (e.key === "Tab") {
        e.preventDefault();
        const completions = getCompletions(inputValue);
        if (completions.length === 1) {
          setInputValue(completions[0]);
        } else if (completions.length > 1) {
          // Show completions as output without registering in cmd history
          setHistory((prev) => [
            ...prev,
            {
              command: inputValue,
              output: [
                {
                  text: completions.join("   "),
                  color: "dim",
                },
              ],
            },
          ]);
        }
        return;
      }
    },
    [inputValue, cmdHistory, cmdHistoryIndex, runCommand],
  );

  // Handle clickable output lines
  const handleLineClick = useCallback(
    (line: OutputLine) => {
      if (!line.clickAction) return;
      if (line.clickAction.type === "run") {
        runCommand(line.clickAction.command);
      } else if (line.clickAction.type === "href") {
        window.open(line.clickAction.url, "_blank", "noopener,noreferrer");
      }
    },
    [runCommand],
  );

  return (
    <TerminalShell
      title="atharva@portfolio:~/projects$"
      className="w-full"
    >
      {/* eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions */}
      <div onClick={focusInput} className="min-h-[320px] cursor-text">
        {/* Rendered history */}
        {history.map((entry, i) => (
          <div key={i} className="mb-1">
            {/* Command echo */}
            {entry.command && (
              <div className="flex items-center gap-2">
                <span className="text-forest-neural select-none">❯</span>
                <span className="text-forest-light">{entry.command}</span>
              </div>
            )}
            {/* Output lines */}
            {entry.output.map((line, j) => {
              const colorClass = COLOR_CLASS[line.color ?? "default"];
              const isClickable = !!line.clickAction;
              return (
                <div
                  key={j}
                  className={`pl-4 leading-relaxed ${colorClass} ${
                    isClickable
                      ? "cursor-pointer hover:underline hover:opacity-80"
                      : ""
                  }`}
                  data-command={
                    line.clickAction?.type === "run"
                      ? line.clickAction.command
                      : undefined
                  }
                  onClick={isClickable ? () => handleLineClick(line) : undefined}
                >
                  {line.text || "\u00A0"}
                </div>
              );
            })}
          </div>
        ))}

        {/* Active input row */}
        <div className="flex items-center gap-2 mt-1">
          <span className="text-forest-neural select-none">❯</span>
          <input
            ref={inputRef}
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            autoComplete="off"
            autoCorrect="off"
            autoCapitalize="off"
            spellCheck={false}
            className="flex-1 bg-transparent outline-none border-none text-forest-light caret-forest-neural font-mono-code text-sm"
            aria-label="Terminal input"
          />
          <span className="w-2 h-4 bg-forest-neural/70 animate-pulse" />
        </div>
      </div>
    </TerminalShell>
  );
}
