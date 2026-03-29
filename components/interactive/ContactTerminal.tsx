"use client";

import {
  useState,
  useRef,
  useEffect,
  useCallback,
  KeyboardEvent,
} from "react";
import TerminalShell from "./TerminalShell";

// ─── State machine steps ──────────────────────────────────────────────────────

type Step =
  | "intro"
  | "name"
  | "email"
  | "message"
  | "sending"
  | "success"
  | "error";

// ─── Output line ──────────────────────────────────────────────────────────────

interface TermLine {
  text: string;
  color?: "green" | "cyan" | "yellow" | "red" | "dim" | "default";
}

const COLOR_CLASS: Record<NonNullable<TermLine["color"]>, string> = {
  green: "text-forest-neural",
  cyan: "text-cyan-400",
  yellow: "text-yellow-400",
  red: "text-red-400",
  dim: "text-forest-accent/40",
  default: "text-forest-light",
};

// ─── Validation ───────────────────────────────────────────────────────────────

function validateName(v: string): string | null {
  if (v.trim().length < 2) return "Name must be at least 2 characters.";
  return null;
}

function validateEmail(v: string): string | null {
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()))
    return "Please enter a valid email address.";
  return null;
}

function validateMessage(v: string): string | null {
  if (v.trim().length < 10) return "Message must be at least 10 characters.";
  return null;
}

// ─── Welcome lines ────────────────────────────────────────────────────────────

const WELCOME_LINES: TermLine[] = [
  { text: "Initialising contact module…", color: "dim" },
  { text: "" },
  { text: "Hi! I'd love to hear from you.", color: "cyan" },
  { text: "Let's fill out a quick form together.", color: "default" },
  { text: "" },
];

// ─── Component ────────────────────────────────────────────────────────────────

export default function ContactTerminal() {
  const [lines, setLines] = useState<TermLine[]>([]);
  const [step, setStep] = useState<Step>("intro");
  const [inputValue, setInputValue] = useState("");
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const inputRef = useRef<HTMLInputElement>(null);
  const welcomeIndex = useRef(0);

  // Auto-type welcome lines on mount
  useEffect(() => {
    if (welcomeIndex.current >= WELCOME_LINES.length) return;

    const addNext = (idx: number) => {
      if (idx >= WELCOME_LINES.length) {
        // All welcome lines shown — move to name step
        setStep("name");
        setLines((prev) => [
          ...prev,
          { text: "What's your name?", color: "cyan" },
        ]);
        // Don't auto-focus — let user click into the terminal
        return;
      }
      setLines((prev) => [...prev, WELCOME_LINES[idx]]);
      setTimeout(() => addNext(idx + 1), 120);
    };

    addNext(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const appendLine = useCallback((line: TermLine) => {
    setLines((prev) => [...prev, line]);
  }, []);

  const prompt = useCallback((): string => {
    switch (step) {
      case "name":
        return "name:";
      case "email":
        return "email:";
      case "message":
        return "message:";
      default:
        return "❯";
    }
  }, [step]);

  const handleSubmit = useCallback(() => {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { name, email, message } = formData;

    setStep("sending");
    appendLine({ text: "" });
    appendLine({ text: "Sending message…", color: "dim" });

    // ── EmailJS integration (commented out — fill in your service/template IDs) ──
    // import emailjs from "@emailjs/browser";
    // emailjs
    //   .send(
    //     "YOUR_SERVICE_ID",
    //     "YOUR_TEMPLATE_ID",
    //     { from_name: name, reply_to: email, message },
    //     "YOUR_PUBLIC_KEY"
    //   )
    //   .then(() => { /* handle success */ })
    //   .catch(() => { /* handle error */ });

    // Simulated send — replace with real EmailJS call above when ready
    setTimeout(() => {
      const success = true; // swap to false to test error path

      if (success) {
        setStep("success");
        appendLine({ text: "" });
        appendLine({ text: "✓ Message sent successfully!", color: "green" });
        appendLine({ text: "" });
        appendLine({ text: `Thanks, ${name}! I'll reply to ${email} soon.`, color: "cyan" });
        appendLine({ text: "" });
        appendLine({ text: "─".repeat(44), color: "dim" });
      } else {
        setStep("error");
        appendLine({ text: "" });
        appendLine({ text: "✗ Something went wrong. Please try again.", color: "red" });
        appendLine({ text: "  Or email me directly: dhumal.a@northeastern.edu", color: "dim" });
      }
    }, 1200);
  }, [formData, appendLine]);

  const handleEnter = useCallback(() => {
    const value = inputValue.trim();

    if (step === "name") {
      // Echo input
      appendLine({ text: `name: ${value}`, color: "default" });
      const err = validateName(value);
      if (err) {
        appendLine({ text: err, color: "red" });
        appendLine({ text: "What's your name?", color: "cyan" });
        setInputValue("");
        return;
      }
      setFormData((prev) => ({ ...prev, name: value }));
      appendLine({ text: "" });
      appendLine({ text: "Great! What's your email address?", color: "cyan" });
      setStep("email");
      setInputValue("");
      return;
    }

    if (step === "email") {
      appendLine({ text: `email: ${value}`, color: "default" });
      const err = validateEmail(value);
      if (err) {
        appendLine({ text: err, color: "red" });
        appendLine({ text: "What's your email address?", color: "cyan" });
        setInputValue("");
        return;
      }
      setFormData((prev) => ({ ...prev, email: value }));
      appendLine({ text: "" });
      appendLine({ text: "What would you like to say?", color: "cyan" });
      setStep("message");
      setInputValue("");
      return;
    }

    if (step === "message") {
      appendLine({ text: `message: ${value}`, color: "default" });
      const err = validateMessage(value);
      if (err) {
        appendLine({ text: err, color: "red" });
        appendLine({ text: "What would you like to say?", color: "cyan" });
        setInputValue("");
        return;
      }
      setFormData((prev) => ({ ...prev, message: value }));
      setInputValue("");
      handleSubmit();
      return;
    }
  }, [step, inputValue, appendLine, handleSubmit]);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent<HTMLInputElement>) => {
      if (e.key === "Enter") {
        handleEnter();
      }
    },
    [handleEnter],
  );

  const isInputActive = step === "name" || step === "email" || step === "message";

  return (
    <TerminalShell title="atharva@portfolio:~/contact$" className="w-full">
      {/* eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions */}
      <div
        onClick={() => inputRef.current?.focus()}
        className="min-h-[260px] cursor-text"
      >
        {/* Rendered lines */}
        {lines.map((line, i) => (
          <div
            key={i}
            className={`leading-relaxed ${COLOR_CLASS[line.color ?? "default"]}`}
          >
            {line.text || "\u00A0"}
          </div>
        ))}

        {/* Active input row */}
        {isInputActive && (
          <div className="flex items-center gap-2 mt-1">
            <span className="text-forest-neural select-none font-mono-code text-sm">
              {prompt()}
            </span>
            <input
              ref={inputRef}
              type={step === "email" ? "email" : "text"}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="off"
              spellCheck={false}
              className="flex-1 bg-transparent outline-none border-none text-forest-light caret-forest-neural font-mono-code text-sm"
              aria-label={`Enter your ${step}`}
            />
            <span className="w-2 h-4 bg-forest-neural/70 animate-pulse" />
          </div>
        )}
      </div>
    </TerminalShell>
  );
}
