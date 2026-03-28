# Interactive Portfolio Upgrade — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Transform the neural-cave-portfolio from a static showcase into an interactive, immersive experience with terminal-driven interactions, 3D hero, skill tree, journey map, and magnetic cursor effects.

**Architecture:** Hybrid approach — playful ambient layer (magnetic cursor, reactive particles) with purposeful content interactions (terminals, skill tree, journey map). A shared `TerminalShell` component provides consistent terminal chrome across Hero, Projects, and Contact sections. Three.js is dynamically imported for the hero 3D scene. All interactive components have mobile fallbacks.

**Tech Stack:** Next.js 14, React 18, Three.js (@react-three/fiber + @react-three/drei), Framer Motion, Tailwind CSS, EmailJS, SVG for skill tree and journey map.

---

## Task 1: Install Dependencies & Create Utility Hooks

**Files:**
- Modify: `package.json`
- Create: `hooks/useMousePosition.ts`
- Create: `hooks/useMediaQuery.ts`

- [ ] **Step 1: Install new dependencies**

Run:
```bash
npm install three @react-three/fiber @react-three/drei @emailjs/browser @types/three
```

- [ ] **Step 2: Create `useMousePosition` hook**

Create `hooks/useMousePosition.ts`:

```tsx
"use client";

import { useState, useEffect, useCallback } from "react";

interface MousePosition {
  x: number;
  y: number;
}

export default function useMousePosition(): MousePosition {
  const [position, setPosition] = useState<MousePosition>({ x: 0, y: 0 });

  const handleMouseMove = useCallback((e: MouseEvent) => {
    setPosition({ x: e.clientX, y: e.clientY });
  }, []);

  useEffect(() => {
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [handleMouseMove]);

  return position;
}
```

- [ ] **Step 3: Create `useMediaQuery` hook**

Create `hooks/useMediaQuery.ts`:

```tsx
"use client";

import { useState, useEffect } from "react";

export default function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(query);
    setMatches(media.matches);
    const listener = (e: MediaQueryListEvent) => setMatches(e.matches);
    media.addEventListener("change", listener);
    return () => media.removeEventListener("change", listener);
  }, [query]);

  return matches;
}
```

- [ ] **Step 4: Verify dev server starts cleanly**

Run:
```bash
npm run dev
```
Expected: Dev server starts with no errors. Existing site still works.

- [ ] **Step 5: Commit**

```bash
git add package.json package-lock.json hooks/useMousePosition.ts hooks/useMediaQuery.ts
git commit -m "feat: install Three.js, EmailJS deps and add utility hooks"
```

---

## Task 2: Update Data Model

**Files:**
- Modify: `lib/data.ts`

- [ ] **Step 1: Add new types and update existing types**

In `lib/data.ts`, replace the types section (lines 1-41) with:

```tsx
// ─── Types ────────────────────────────────────────────────────────────────────

export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  tech: string[];
  github?: string;
  demo?: string;
  featured?: boolean;
  badge?: string;
}

export interface Experience {
  id: string;
  role: string;
  org: string;
  period: string;
  location: string;
  description: string;
  highlights: string[];
  type: "academic" | "industry" | "leadership";
  skills?: string[];
  city: string;
  coords: { x: number; y: number };
}

export interface SkillDetail {
  name: string;
  proficiency: 1 | 2 | 3 | 4 | 5;
}

export interface SkillCategory {
  id: string;
  label: string;
  icon: string;
  skills: SkillDetail[];
}

export interface Education {
  id: string;
  school: string;
  degree: string;
  period: string;
  location: string;
  gpa?: string;
  coursework: string[];
}

export interface MapLocation {
  city: string;
  country: string;
  coords: { x: number; y: number };
  experiences: string[]; // experience IDs
}
```

- [ ] **Step 2: Update experience data with skills, city, and coords**

Replace the `experience` array in `lib/data.ts` with:

```tsx
export const experience: Experience[] = [
  {
    id: "ta-ds",
    role: "Teaching Assistant — DS5110 Essentials of Data Science",
    org: "Northeastern University",
    period: "Jan 2024 – Present",
    location: "Boston, MA",
    description:
      "Supporting DS5110: Essentials of Data Science — a core graduate course covering data pipelines, analysis, and ML fundamentals.",
    highlights: [
      "Held weekly office hours and code reviews for students",
      "Designed and graded assignments covering data wrangling, EDA, and ML pipelines",
      "Created supplemental learning materials and walkthroughs for complex topics",
    ],
    type: "academic",
    skills: ["Python", "Scikit-learn", "NumPy"],
    city: "Boston",
    coords: { x: 72, y: 38 },
  },
  {
    id: "adobe-president",
    role: "President",
    org: "Adobe Student Interest Group @ Northeastern",
    period: "Sep 2023 – Present",
    location: "Boston, MA",
    description:
      "Leading the Adobe SIG chapter at Northeastern, organizing events, workshops, and industry connections for students interested in creative technology.",
    highlights: [
      "Grew chapter membership by 3× within one academic year",
      "Organized workshops on Adobe tools, design thinking, and creative AI",
      "Established partnerships with local design and tech companies",
    ],
    type: "leadership",
    city: "Boston",
    coords: { x: 72, y: 38 },
  },
  {
    id: "ambassador",
    role: "Student Services Ambassador",
    org: "Northeastern University",
    period: "Sep 2023 – Present",
    location: "Boston, MA",
    description:
      "Representing the university's student services department to prospective and incoming students.",
    highlights: [
      "Conducted campus tours and info sessions for hundreds of prospective students",
      "Supported onboarding and orientation for incoming international students",
    ],
    type: "academic",
    city: "Boston",
    coords: { x: 72, y: 38 },
  },
  {
    id: "bookmyshow",
    role: "Data Science Intern",
    org: "BookMyShow — Mumbai, India",
    period: "Aug 2024 – Dec 2024",
    location: "Mumbai, India",
    description:
      "Applied data science and ML to drive marketing performance and product strategy at one of India's largest ticketing platforms.",
    highlights: [
      "Automated preprocessing workflows and built analytical dashboards, reducing manual analysis time by 40%",
      "Conducted A/B testing and hypothesis testing to measure campaign effectiveness, driving a 25% improvement in marketing performance",
      "Delivered actionable insights through visual reports, directly influencing product and marketing strategy across cross-functional teams",
      "Built regression and clustering models in Python to predict ticket conversions and identify high-value customer segments",
    ],
    type: "industry",
    skills: ["Python", "Scikit-learn", "NumPy"],
    city: "Mumbai",
    coords: { x: 58, y: 52 },
  },
];
```

- [ ] **Step 3: Update skills data with proficiency levels**

Replace the `skills` array in `lib/data.ts` with:

```tsx
export const skills: SkillCategory[] = [
  {
    id: "ml-frameworks",
    label: "AI / ML Frameworks",
    icon: "⚙️",
    skills: [
      { name: "PyTorch", proficiency: 5 },
      { name: "TensorFlow", proficiency: 4 },
      { name: "Scikit-learn", proficiency: 5 },
      { name: "HuggingFace", proficiency: 4 },
      { name: "LangChain", proficiency: 4 },
      { name: "OpenCV", proficiency: 4 },
      { name: "CUDA", proficiency: 3 },
    ],
  },
  {
    id: "ml-concepts",
    label: "AI / ML Domains",
    icon: "🧠",
    skills: [
      { name: "Machine Learning", proficiency: 5 },
      { name: "Deep Learning", proficiency: 5 },
      { name: "Computer Vision", proficiency: 4 },
      { name: "Natural Language Processing", proficiency: 4 },
      { name: "Transformers", proficiency: 4 },
      { name: "LLMs", proficiency: 4 },
      { name: "RAGs", proficiency: 4 },
      { name: "GANs", proficiency: 3 },
      { name: "Diffusion Models", proficiency: 3 },
    ],
  },
  {
    id: "languages",
    label: "Languages",
    icon: "💻",
    skills: [
      { name: "Python", proficiency: 5 },
      { name: "TypeScript", proficiency: 4 },
      { name: "JavaScript", proficiency: 4 },
      { name: "SQL", proficiency: 4 },
      { name: "Java", proficiency: 3 },
      { name: "C++", proficiency: 3 },
      { name: "R", proficiency: 3 },
    ],
  },
  {
    id: "cloud",
    label: "Cloud & Infra",
    icon: "☁️",
    skills: [
      { name: "AWS", proficiency: 3 },
      { name: "Google Cloud Platform", proficiency: 3 },
      { name: "Docker", proficiency: 4 },
      { name: "FastAPI", proficiency: 4 },
      { name: "HPC (High Performance Computing)", proficiency: 3 },
      { name: "GitHub", proficiency: 5 },
    ],
  },
];
```

- [ ] **Step 4: Add map locations and skill lookup utility**

Append to the bottom of `lib/data.ts`:

```tsx
// ─── Map Locations ───────────────────────────────────────────────────────────

export const mapLocations: MapLocation[] = [
  {
    city: "Mumbai",
    country: "India",
    coords: { x: 58, y: 52 },
    experiences: ["bookmyshow"],
  },
  {
    city: "Boston",
    country: "USA",
    coords: { x: 72, y: 38 },
    experiences: ["ta-ds", "adobe-president", "ambassador"],
  },
];

// ─── Skill Utilities ─────────────────────────────────────────────────────────

export function getProjectsForSkill(skillName: string): Project[] {
  return projects.filter((p) =>
    p.tech.some((t) => t.toLowerCase() === skillName.toLowerCase())
  );
}

export function getExperienceForSkill(skillName: string): Experience[] {
  return experience.filter((e) =>
    e.skills?.some((s) => s.toLowerCase() === skillName.toLowerCase())
  );
}
```

- [ ] **Step 5: Fix downstream components that reference the old `skills` shape**

The `SkillPill` component and `Skills` section reference `category.skills` as `string[]`. Now it's `SkillDetail[]`. Update `components/sections/Skills.tsx` — change line 52 (inside the skills map) from:

```tsx
{category.skills.map((skill, si) => (
```

to:

```tsx
{category.skills.map((skill, si) => (
```

And change the `SkillPill` usage from `<SkillPill label={skill} />` to `<SkillPill label={skill.name} />`.

Also update `components/ui/SkillPill.tsx` — no changes needed, it already takes `label: string`.

- [ ] **Step 6: Verify build succeeds**

Run:
```bash
npm run build
```
Expected: Build succeeds with no type errors.

- [ ] **Step 7: Commit**

```bash
git add lib/data.ts components/sections/Skills.tsx
git commit -m "feat: update data model with proficiency, coords, skill utilities"
```

---

## Task 3: Shared Terminal Shell Component

**Files:**
- Create: `components/interactive/TerminalShell.tsx`

- [ ] **Step 1: Create the TerminalShell component**

Create `components/interactive/TerminalShell.tsx`:

```tsx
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
```

- [ ] **Step 2: Verify it renders**

Temporarily import and render `<TerminalShell title="test">Hello</TerminalShell>` in any section. Check dev server — should see a terminal-styled box with three dots and "Hello" inside.

- [ ] **Step 3: Remove temporary test usage and commit**

```bash
git add components/interactive/TerminalShell.tsx
git commit -m "feat: add shared TerminalShell component"
```

---

## Task 4: Hero Terminal Typing Sequence

**Files:**
- Create: `components/interactive/HeroTerminal.tsx`

- [ ] **Step 1: Create the HeroTerminal component**

Create `components/interactive/HeroTerminal.tsx`:

```tsx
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
```

- [ ] **Step 2: Test in isolation**

Temporarily render `<HeroTerminal onComplete={() => console.log("done")} />` in `page.tsx`. Verify:
- Lines type out character by character
- Output lines appear instantly after command
- Progress bar fills up
- "done" logs to console after completion

- [ ] **Step 3: Remove temp test and commit**

```bash
git add components/interactive/HeroTerminal.tsx
git commit -m "feat: add HeroTerminal typing sequence component"
```

---

## Task 5: Hero 3D Neural Network Scene

**Files:**
- Create: `components/interactive/HeroScene3D.tsx`
- Create: `components/interactive/NeuralNode.tsx`
- Create: `components/interactive/NeuralEdge.tsx`

- [ ] **Step 1: Create the NeuralNode component**

Create `components/interactive/NeuralNode.tsx`:

```tsx
"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface Props {
  position: [number, number, number];
  baseColor?: string;
}

export default function NeuralNode({ position, baseColor = "#52B788" }: Props) {
  const meshRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);
  const offset = useRef(Math.random() * Math.PI * 2);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() + offset.current;
    if (meshRef.current) {
      meshRef.current.position.y = position[1] + Math.sin(t * 0.5) * 0.15;
    }
    if (glowRef.current) {
      const scale = 1 + Math.sin(t * 1.2) * 0.3;
      glowRef.current.scale.setScalar(scale);
    }
  });

  return (
    <group position={position}>
      {/* Glow */}
      <mesh ref={glowRef}>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshBasicMaterial color={baseColor} transparent opacity={0.15} />
      </mesh>
      {/* Core */}
      <mesh ref={meshRef} position={[0, 0, 0]}>
        <sphereGeometry args={[0.06, 16, 16]} />
        <meshBasicMaterial color={baseColor} />
      </mesh>
    </group>
  );
}
```

- [ ] **Step 2: Create the NeuralEdge component**

Create `components/interactive/NeuralEdge.tsx`:

```tsx
"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface Props {
  start: [number, number, number];
  end: [number, number, number];
}

export default function NeuralEdge({ start, end }: Props) {
  const materialRef = useRef<THREE.LineBasicMaterial>(null);
  const pulseOffset = useRef(Math.random() * Math.PI * 2);

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array([...start, ...end]);
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return geo;
  }, [start, end]);

  useFrame(({ clock }) => {
    if (materialRef.current) {
      const t = clock.getElapsedTime() + pulseOffset.current;
      materialRef.current.opacity = 0.08 + Math.sin(t * 0.8) * 0.06;
    }
  });

  return (
    <line geometry={geometry}>
      <lineBasicMaterial
        ref={materialRef}
        color="#52B788"
        transparent
        opacity={0.1}
      />
    </line>
  );
}
```

- [ ] **Step 3: Create the HeroScene3D component**

Create `components/interactive/HeroScene3D.tsx`:

```tsx
"use client";

import { useMemo } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import NeuralNode from "./NeuralNode";
import NeuralEdge from "./NeuralEdge";
import useMediaQuery from "@/hooks/useMediaQuery";

interface NodeData {
  id: number;
  position: [number, number, number];
}

function generateNetwork(count: number, spread: number) {
  const nodes: NodeData[] = [];
  for (let i = 0; i < count; i++) {
    nodes.push({
      id: i,
      position: [
        (Math.random() - 0.5) * spread,
        (Math.random() - 0.5) * spread,
        (Math.random() - 0.5) * spread,
      ],
    });
  }

  const edges: { start: [number, number, number]; end: [number, number, number] }[] = [];
  const maxDist = spread * 0.45;
  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      const dx = nodes[i].position[0] - nodes[j].position[0];
      const dy = nodes[i].position[1] - nodes[j].position[1];
      const dz = nodes[i].position[2] - nodes[j].position[2];
      const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
      if (dist < maxDist) {
        edges.push({ start: nodes[i].position, end: nodes[j].position });
      }
    }
  }

  return { nodes, edges };
}

function Scene({ nodeCount, spread }: { nodeCount: number; spread: number }) {
  const { nodes, edges } = useMemo(() => generateNetwork(nodeCount, spread), [nodeCount, spread]);

  return (
    <>
      <ambientLight intensity={0.3} />
      {nodes.map((node) => (
        <NeuralNode key={node.id} position={node.position} />
      ))}
      {edges.map((edge, i) => (
        <NeuralEdge key={i} start={edge.start} end={edge.end} />
      ))}
    </>
  );
}

export default function HeroScene3D() {
  const isMobile = useMediaQuery("(max-width: 768px)");
  const nodeCount = isMobile ? 18 : 40;
  const spread = isMobile ? 3 : 5;

  return (
    <div className="w-full h-full absolute inset-0">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 50 }}
        style={{ background: "transparent" }}
        gl={{ alpha: true, antialias: true }}
      >
        <Scene nodeCount={nodeCount} spread={spread} />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.4}
          enableRotate={!isMobile}
          maxPolarAngle={Math.PI * 0.65}
          minPolarAngle={Math.PI * 0.35}
        />
      </Canvas>
    </div>
  );
}
```

- [ ] **Step 4: Test 3D scene in isolation**

Temporarily render `<HeroScene3D />` inside a full-height div in `page.tsx`:
```tsx
<div className="h-screen relative bg-forest-night">
  <HeroScene3D />
</div>
```

Verify:
- 3D nodes render as green glowing spheres
- Connecting lines pulse subtly
- Scene auto-rotates
- Dragging rotates the scene (desktop)
- No console errors

- [ ] **Step 5: Remove temp test and commit**

```bash
git add components/interactive/NeuralNode.tsx components/interactive/NeuralEdge.tsx components/interactive/HeroScene3D.tsx
git commit -m "feat: add Three.js hero neural network scene"
```

---

---

## Task 6: Hero Section Integration (Terminal → 3D Transition)

**Files:**
- Modify: `components/sections/Hero.tsx`
- Remove usage of: `components/canvas/WaterfallCanvas.tsx`, `components/canvas/NeuralNetwork.tsx`

- [ ] **Step 1: Rewrite Hero.tsx with phase state machine**

Replace the entire contents of `components/sections/Hero.tsx` with:

```tsx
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

  // Check localStorage for repeat visit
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

      {/* Terminal Phase */}
      <AnimatePresence>
        {phase === "terminal" && (
          <motion.div
            key="terminal"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{
              opacity: 0,
              scale: 1.1,
              filter: "blur(10px)",
            }}
            transition={{ duration: phase === "terminal" ? 0.5 : 1.2 }}
            className="relative z-10 w-full px-6"
          >
            <HeroTerminal onComplete={handleTerminalComplete} />

            {/* Skip button */}
            <button
              onClick={handleSkip}
              className="absolute bottom-[-40px] right-6 text-xs text-forest-accent/30 hover:text-forest-accent/60 transition-colors font-mono-code"
            >
              skip intro →
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Transition shimmer */}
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

      {/* 3D Scene Phase */}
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

            {/* Content overlay */}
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

      {/* Scroll indicator — only in scene phase */}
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
```

- [ ] **Step 2: Verify full hero flow**

Run `npm run dev` and check:
- Page loads → terminal types out the intro sequence
- Progress bar fills → terminal fades out with blur effect
- 3D neural network fades in with name overlay and CTAs
- "skip intro" button works
- Refresh page → terminal plays again
- Refresh again → auto-skips to 3D (localStorage)
- Clear localStorage, refresh → terminal plays again

- [ ] **Step 3: Commit**

```bash
git add components/sections/Hero.tsx
git commit -m "feat: integrate terminal → 3D transition in Hero section"
```

---

## Task 7: Project Terminal — Command Parser

**Files:**
- Create: `lib/terminalCommands.ts`

- [ ] **Step 1: Create the command parser**

Create `lib/terminalCommands.ts`:

```tsx
import { projects, type Project } from "./data";

export interface TerminalOutput {
  lines: OutputLine[];
}

export interface OutputLine {
  text: string;
  color?: "green" | "cyan" | "yellow" | "red" | "dim" | "default";
  clickAction?: { type: "run"; command: string } | { type: "href"; url: string };
}

function helpOutput(): TerminalOutput {
  return {
    lines: [
      { text: "Available commands:", color: "green" },
      { text: "" },
      { text: "  ls                 List all projects", color: "dim" },
      { text: "  cat <project-id>   Show project details", color: "dim" },
      { text: "  open <project-id>  Open GitHub repo", color: "dim" },
      { text: "  featured           Show featured project", color: "dim" },
      { text: "  clear              Clear terminal", color: "dim" },
      { text: "  help               Show this message", color: "dim" },
      { text: "" },
      { text: "Tip: Click project names to view details.", color: "cyan" },
    ],
  };
}

function lsOutput(): TerminalOutput {
  const lines: OutputLine[] = [
    { text: "projects/", color: "green" },
    { text: "──────────────────────────────────────────────────", color: "dim" },
  ];

  projects.forEach((p) => {
    const badge = p.badge ? `  ${p.badge}` : "";
    const name = p.id.padEnd(18);
    const tagline = p.tagline;
    lines.push({
      text: `  ${name} ${tagline}${badge}`,
      color: "default",
      clickAction: { type: "run", command: `cat ${p.id}` },
    });
  });

  lines.push({ text: "" });
  lines.push({ text: `${projects.length} projects`, color: "dim" });

  return { lines };
}

function catOutput(projectId: string): TerminalOutput {
  const project = projects.find((p) => p.id === projectId);

  if (!project) {
    return {
      lines: [
        { text: `cat: ${projectId}: No such project`, color: "red" },
        { text: `Available: ${projects.map((p) => p.id).join(", ")}`, color: "dim" },
      ],
    };
  }

  const lines: OutputLine[] = [
    { text: "" },
    { text: `  ${project.title}`, color: "green" },
    { text: `  ${project.tagline}`, color: "cyan" },
    ...(project.badge ? [{ text: `  ${project.badge}`, color: "yellow" as const }] : []),
    { text: "" },
    { text: `  ${project.description}`, color: "default" },
    { text: "" },
    { text: "  Tech stack:", color: "dim" },
    { text: `  ${project.tech.join("  ·  ")}`, color: "cyan" },
    { text: "" },
  ];

  if (project.github) {
    lines.push({
      text: `  GitHub → ${project.github}`,
      color: "green",
      clickAction: { type: "href", url: project.github },
    });
  }
  if (project.demo) {
    lines.push({
      text: `  Demo → ${project.demo}`,
      color: "cyan",
      clickAction: { type: "href", url: project.demo },
    });
  }
  lines.push({ text: "" });

  return { lines };
}

function openOutput(args: string[]): TerminalOutput {
  const projectId = args[0];
  const project = projects.find((p) => p.id === projectId);

  if (!project) {
    return {
      lines: [{ text: `open: ${projectId || "(no project)"}: not found`, color: "red" }],
    };
  }

  const isDemo = args.includes("--demo");
  const url = isDemo ? project.demo : project.github;

  if (!url) {
    return {
      lines: [{ text: `open: no ${isDemo ? "demo" : "github"} URL for ${project.title}`, color: "red" }],
    };
  }

  window.open(url, "_blank", "noopener,noreferrer");
  return {
    lines: [{ text: `Opening ${project.title} in new tab...`, color: "green" }],
  };
}

function featuredOutput(): TerminalOutput {
  const project = projects.find((p) => p.featured);
  if (!project) {
    return { lines: [{ text: "No featured project found.", color: "dim" }] };
  }
  return catOutput(project.id);
}

export function parseCommand(input: string): TerminalOutput | "clear" {
  const trimmed = input.trim();
  if (!trimmed) return { lines: [] };

  const parts = trimmed.split(/\s+/);
  const cmd = parts[0].toLowerCase();
  const args = parts.slice(1);

  switch (cmd) {
    case "help":
      return helpOutput();
    case "ls":
      return lsOutput();
    case "cat":
      return catOutput(args[0] || "");
    case "open":
      return openOutput(args);
    case "featured":
      return featuredOutput();
    case "clear":
      return "clear";
    default:
      return {
        lines: [
          { text: `command not found: ${cmd}`, color: "red" },
          { text: 'Type "help" for available commands.', color: "dim" },
        ],
      };
  }
}

export function getCompletions(partial: string): string[] {
  const commands = ["help", "ls", "cat", "open", "featured", "clear"];
  const parts = partial.split(/\s+/);

  if (parts.length <= 1) {
    return commands.filter((c) => c.startsWith(parts[0].toLowerCase()));
  }

  const cmd = parts[0].toLowerCase();
  if (cmd === "cat" || cmd === "open") {
    const arg = parts[1]?.toLowerCase() || "";
    return projects
      .map((p) => p.id)
      .filter((id) => id.startsWith(arg))
      .map((id) => `${cmd} ${id}`);
  }

  return [];
}
```

- [ ] **Step 2: Verify the parser works**

Open browser console on dev server and test:
```js
// These are for mental verification — the parser is imported by ProjectTerminal next
```
The real test is in the next task when the terminal renders.

- [ ] **Step 3: Commit**

```bash
git add lib/terminalCommands.ts
git commit -m "feat: add project terminal command parser with completions"
```

---

## Task 8: Project Terminal UI & Section Integration

**Files:**
- Create: `components/interactive/ProjectTerminal.tsx`
- Modify: `components/sections/Projects.tsx`

- [ ] **Step 1: Create ProjectTerminal component**

Create `components/interactive/ProjectTerminal.tsx`:

```tsx
"use client";

import { useState, useRef, useEffect, KeyboardEvent } from "react";
import TerminalShell from "./TerminalShell";
import { parseCommand, getCompletions, type TerminalOutput, type OutputLine } from "@/lib/terminalCommands";

interface HistoryEntry {
  command: string;
  output: OutputLine[];
}

function OutputLineComponent({ line }: { line: OutputLine }) {
  const colorClass = {
    green: "text-forest-neural",
    cyan: "text-water",
    yellow: "text-yellow-400",
    red: "text-red-400",
    dim: "text-forest-accent/40",
    default: "text-forest-accent/70",
  }[line.color || "default"];

  if (line.clickAction) {
    const handleClick = () => {
      if (line.clickAction!.type === "href") {
        window.open(line.clickAction!.url, "_blank", "noopener,noreferrer");
      }
    };

    return (
      <div
        onClick={line.clickAction.type === "run" ? undefined : handleClick}
        className={`${colorClass} ${line.clickAction ? "cursor-pointer hover:underline" : ""}`}
        data-command={line.clickAction.type === "run" ? line.clickAction.command : undefined}
      >
        {line.text}
      </div>
    );
  }

  return <div className={colorClass}>{line.text}</div>;
}

export default function ProjectTerminal() {
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [input, setInput] = useState("");
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [initialized, setInitialized] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Auto-run `ls` on first view
  useEffect(() => {
    if (!initialized) {
      const timer = setTimeout(() => {
        executeCommand("ls");
        setInitialized(true);
      }, 600);
      return () => clearTimeout(timer);
    }
  }, [initialized]);

  const executeCommand = (cmd: string) => {
    const result = parseCommand(cmd);

    if (result === "clear") {
      setHistory([]);
      return;
    }

    setHistory((prev) => [...prev, { command: cmd, output: result.lines }]);
    setCommandHistory((prev) => [cmd, ...prev]);
    setHistoryIndex(-1);
    setInput("");
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && input.trim()) {
      executeCommand(input.trim());
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (historyIndex < commandHistory.length - 1) {
        const newIndex = historyIndex + 1;
        setHistoryIndex(newIndex);
        setInput(commandHistory[newIndex]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex > 0) {
        const newIndex = historyIndex - 1;
        setHistoryIndex(newIndex);
        setInput(commandHistory[newIndex]);
      } else {
        setHistoryIndex(-1);
        setInput("");
      }
    } else if (e.key === "Tab") {
      e.preventDefault();
      const completions = getCompletions(input);
      if (completions.length === 1) {
        setInput(completions[0]);
      }
    }
  };

  // Handle clickable output lines
  const handleOutputClick = (e: React.MouseEvent) => {
    const target = e.target as HTMLElement;
    const command = target.dataset.command;
    if (command) {
      executeCommand(command);
    }
  };

  const focusInput = () => inputRef.current?.focus();

  return (
    <TerminalShell title="atharva@portfolio:~/projects$">
      <div onClick={focusInput} className="cursor-text min-h-[300px]">
        {/* Welcome message */}
        {history.length === 0 && !initialized && (
          <div className="text-forest-accent/40 mb-2">
            Welcome to the project explorer. Type &quot;help&quot; for commands.
          </div>
        )}

        {/* History */}
        <div onClick={handleOutputClick}>
          {history.map((entry, i) => (
            <div key={i} className="mb-3">
              <div>
                <span className="text-forest-neural">❯ </span>
                <span className="text-forest-light">{entry.command}</span>
              </div>
              <div className="mt-1">
                {entry.output.map((line, j) => (
                  <OutputLineComponent key={j} line={line} />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Input line */}
        <div className="flex items-center">
          <span className="text-forest-neural">❯ </span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 bg-transparent outline-none text-forest-light caret-forest-neural ml-1 font-mono-code text-sm"
            autoFocus
            spellCheck={false}
            autoComplete="off"
          />
        </div>
      </div>
    </TerminalShell>
  );
}
```

- [ ] **Step 2: Update Projects section with terminal + mobile fallback**

Replace the entire contents of `components/sections/Projects.tsx` with:

```tsx
"use client";

import { motion } from "framer-motion";
import { projects } from "@/lib/data";
import ProjectCard from "@/components/ui/ProjectCard";
import ProjectTerminal from "@/components/interactive/ProjectTerminal";
import useMediaQuery from "@/hooks/useMediaQuery";

export default function Projects() {
  const isMobile = useMediaQuery("(max-width: 768px)");
  const featured = projects.find((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="relative py-28 bg-gradient-to-b from-[#0a1e12] to-forest-night overflow-hidden">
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

        {/* Desktop: Terminal */}
        {!isMobile && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <ProjectTerminal />
          </motion.div>
        )}

        {/* Mobile: Card grid fallback */}
        {isMobile && (
          <>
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
                        <span key={t} className="text-xs font-mono-code px-2.5 py-1 rounded bg-forest-night border border-forest-deep/40 text-text-secondary">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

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
```

- [ ] **Step 3: Verify terminal and mobile fallback**

Run `npm run dev`:
- Desktop: Projects section shows a terminal. Type `ls` → see project list. Type `cat devflow` → see details. Click a project name → runs `cat`. Tab completes. Arrow up → command history.
- Resize to mobile width (< 768px): Terminal disappears, card grid shows instead.

- [ ] **Step 4: Commit**

```bash
git add components/interactive/ProjectTerminal.tsx components/sections/Projects.tsx
git commit -m "feat: add project terminal explorer with mobile card fallback"
```

---

## Task 9: Contact Terminal Form

**Files:**
- Create: `components/interactive/ContactTerminal.tsx`

- [ ] **Step 1: Create the ContactTerminal component**

Create `components/interactive/ContactTerminal.tsx`:

```tsx
"use client";

import { useState, useRef, useEffect, KeyboardEvent } from "react";
import TerminalShell from "./TerminalShell";

type FormStep = "intro" | "name" | "email" | "message" | "sending" | "success" | "error";

interface FormData {
  name: string;
  email: string;
  message: string;
}

function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export default function ContactTerminal() {
  const [step, setStep] = useState<FormStep>("intro");
  const [formData, setFormData] = useState<FormData>({ name: "", email: "", message: "" });
  const [input, setInput] = useState("");
  const [displayLines, setDisplayLines] = useState<{ text: string; color: string }[]>([]);
  const [errorMsg, setErrorMsg] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const addLine = (text: string, color = "text-forest-accent/70") => {
    setDisplayLines((prev) => [...prev, { text, color }]);
  };

  // Auto-type intro
  useEffect(() => {
    const timers = [
      setTimeout(() => addLine("> Welcome! Let's get in touch.", "text-forest-neural"), 300),
      setTimeout(() => addLine("> Please enter your details below.", "text-forest-neural"), 1000),
      setTimeout(() => addLine("", "text-forest-accent/70"), 1500),
      setTimeout(() => setStep("name"), 1600),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  const handleSubmit = async (data: FormData) => {
    setStep("sending");
    addLine("", "text-forest-accent/70");
    addLine("> Sending message...", "text-forest-neural");

    try {
      // EmailJS integration — replace with your service/template/public key
      // For now, simulate a successful send
      // To enable real sending, install @emailjs/browser and uncomment:
      //
      // import emailjs from "@emailjs/browser";
      // await emailjs.send("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", {
      //   from_name: data.name,
      //   from_email: data.email,
      //   message: data.message,
      // }, "YOUR_PUBLIC_KEY");

      await new Promise((resolve) => setTimeout(resolve, 1200));

      addLine("> Message sent successfully! I'll get back to you soon. ✓", "text-forest-neural");
      setStep("success");
    } catch {
      addLine("> Failed to send message. Please try email directly.", "text-red-400");
      setStep("error");
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key !== "Enter" || !input.trim()) return;

    const value = input.trim();
    setErrorMsg("");

    switch (step) {
      case "name":
        if (value.length < 2) {
          setErrorMsg("Name must be at least 2 characters.");
          return;
        }
        addLine(`name: ${value}`, "text-forest-light");
        setFormData((prev) => ({ ...prev, name: value }));
        setInput("");
        setStep("email");
        break;

      case "email":
        if (!validateEmail(value)) {
          setErrorMsg("Please enter a valid email address.");
          return;
        }
        addLine(`email: ${value}`, "text-forest-light");
        setFormData((prev) => ({ ...prev, email: value }));
        setInput("");
        setStep("message");
        break;

      case "message":
        if (value.length < 10) {
          setErrorMsg("Message must be at least 10 characters.");
          return;
        }
        addLine(`message: ${value}`, "text-forest-light");
        const finalData = { ...formData, message: value };
        setFormData(finalData);
        setInput("");
        handleSubmit(finalData);
        break;
    }
  };

  const currentPrompt = {
    name: "name",
    email: "email",
    message: "message",
  }[step as string] || null;

  const focusInput = () => inputRef.current?.focus();

  return (
    <TerminalShell title="atharva@portfolio:~/contact$">
      <div onClick={focusInput} className="cursor-text min-h-[200px]">
        {/* Display lines */}
        {displayLines.map((line, i) => (
          <div key={i} className={line.color}>
            {line.text || "\u00A0"}
          </div>
        ))}

        {/* Error message */}
        {errorMsg && (
          <div className="text-red-400 text-xs mt-1 mb-1">
            ⚠ {errorMsg}
          </div>
        )}

        {/* Input prompt */}
        {currentPrompt && step !== "sending" && (
          <div className="flex items-center mt-1">
            <span className="text-forest-neural">{currentPrompt}: </span>
            <input
              ref={inputRef}
              type={step === "email" ? "email" : "text"}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              className="flex-1 bg-transparent outline-none text-forest-light caret-forest-neural ml-1 font-mono-code text-sm"
              autoFocus
              spellCheck={false}
              autoComplete={step === "email" ? "email" : "off"}
            />
          </div>
        )}

        {/* Sending animation */}
        {step === "sending" && (
          <div className="text-forest-neural animate-pulse mt-1">...</div>
        )}
      </div>
    </TerminalShell>
  );
}
```

- [ ] **Step 2: Verify the form flow**

Temporarily render `<ContactTerminal />` somewhere. Check:
- Intro lines auto-type
- "name:" prompt appears
- Type a name, press Enter → "email:" prompt
- Type an email, press Enter → "message:" prompt
- Type a message, press Enter → "Sending..." → "Message sent successfully!"
- Try invalid inputs (1-char name, bad email, short message) → red error text, re-prompts

- [ ] **Step 3: Commit**

```bash
git add components/interactive/ContactTerminal.tsx
git commit -m "feat: add terminal-style contact form with validation"
```

---

## Task 10: Contact Section Integration

**Files:**
- Modify: `components/sections/Contact.tsx`

- [ ] **Step 1: Rewrite Contact.tsx with terminal + social links**

Replace the entire contents of `components/sections/Contact.tsx` with:

```tsx
"use client";

import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { personal } from "@/lib/data";
import FireflyParticles from "@/components/canvas/FireflyParticles";
import ContactTerminal from "@/components/interactive/ContactTerminal";

function GithubIcon({ size = 16 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

function LinkedinIcon({ size = 16 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

const links = [
  {
    icon: Mail,
    label: "Email",
    value: personal.email,
    href: `mailto:${personal.email}`,
  },
  {
    icon: LinkedinIcon,
    label: "LinkedIn",
    value: "atharvadphumal",
    href: personal.linkedin,
  },
  {
    icon: GithubIcon,
    label: "GitHub",
    value: "atharvadhumal03",
    href: personal.github,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="relative py-32 bg-forest-night overflow-hidden">
      <FireflyParticles count={30} />

      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[600px] h-[600px] rounded-full bg-forest-deep/10 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto px-6">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-center gap-3 mb-10"
        >
          <span className="text-forest-neural font-mono-code text-sm">06.</span>
          <h2 className="font-playfair text-3xl sm:text-4xl font-semibold text-forest-light">
            Contact
          </h2>
        </motion.div>

        <motion.h3
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-playfair text-4xl sm:text-5xl lg:text-6xl font-bold text-gradient mb-6 text-center"
        >
          Let&apos;s Build Something
        </motion.h3>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-forest-accent/60 text-base leading-relaxed mb-12 max-w-lg mx-auto text-center"
        >
          Whether it&apos;s an interesting problem, a collaboration, or just a hello
          — my inbox is always open.
        </motion.p>

        {/* Terminal contact form */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mb-12"
        >
          <ContactTerminal />
        </motion.div>

        {/* Social links fallback */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          {links.map(({ icon: Icon, label, value, href }) => (
            <a
              key={label}
              href={href}
              target={label !== "Email" ? "_blank" : undefined}
              rel="noopener noreferrer"
              className="group flex items-center gap-3 glass rounded-xl px-6 py-4 hover:border-forest-neural/40 hover:-translate-y-1 transition-all duration-300 w-full sm:w-auto"
            >
              <div className="w-9 h-9 rounded-lg bg-forest-deep/40 border border-forest-deep flex items-center justify-center group-hover:bg-forest-neural/20 group-hover:border-forest-neural transition-all duration-300">
                <Icon size={16} className="text-forest-neural" />
              </div>
              <div className="text-left">
                <p className="text-xs text-text-secondary">{label}</p>
                <p className="text-sm text-forest-light font-medium">{value}</p>
              </div>
            </a>
          ))}
        </motion.div>
      </div>

      {/* Footer */}
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5 }}
        className="absolute bottom-8 left-0 right-0 text-center text-xs text-text-secondary/40"
      >
        Atharva Dhumal · {new Date().getFullYear()}
      </motion.p>
    </section>
  );
}
```

- [ ] **Step 2: Verify contact section**

Run `npm run dev` and scroll to Contact:
- Terminal auto-types welcome message
- Form prompts work (name → email → message → sending → success)
- Validation errors show in red
- Social links still visible below the terminal
- Footer still at bottom

- [ ] **Step 3: Commit**

```bash
git add components/sections/Contact.tsx
git commit -m "feat: integrate terminal contact form into Contact section"
```

---

---

## Task 11: Skill Tree — SVG Layout & Nodes

**Files:**
- Create: `components/interactive/SkillTreeNode.tsx`
- Create: `components/interactive/SkillTree.tsx`
- Create: `lib/skillTreeLayout.ts`

- [ ] **Step 1: Create the tree layout calculator**

Create `lib/skillTreeLayout.ts`:

```tsx
import { type SkillCategory, type SkillDetail } from "./data";

export interface TreeNode {
  id: string;
  label: string;
  x: number;
  y: number;
  radius: number;
  type: "root" | "category" | "skill";
  categoryId?: string;
  skill?: SkillDetail;
}

export interface TreeBranch {
  from: { x: number; y: number };
  to: { x: number; y: number };
  controlOffset: number;
  categoryId: string;
}

export function computeTreeLayout(
  categories: SkillCategory[],
  width: number,
  height: number,
  vertical: boolean
): { nodes: TreeNode[]; branches: TreeBranch[] } {
  const nodes: TreeNode[] = [];
  const branches: TreeBranch[] = [];

  // Root node
  const rootX = vertical ? width / 2 : 80;
  const rootY = vertical ? 40 : height / 2;
  nodes.push({
    id: "root",
    label: "CS",
    x: rootX,
    y: rootY,
    radius: 24,
    type: "root",
  });

  const catCount = categories.length;

  categories.forEach((cat, ci) => {
    // Category node positions — fan out from root
    let catX: number, catY: number;

    if (vertical) {
      // Vertical: categories spread horizontally below root
      const spacing = width / (catCount + 1);
      catX = spacing * (ci + 1);
      catY = 140;
    } else {
      // Horizontal: categories spread vertically to the right of root
      const spacing = height / (catCount + 1);
      catX = 240;
      catY = spacing * (ci + 1);
    }

    nodes.push({
      id: cat.id,
      label: cat.label,
      x: catX,
      y: catY,
      radius: 18,
      type: "category",
      categoryId: cat.id,
    });

    // Branch from root to category
    branches.push({
      from: { x: rootX, y: rootY },
      to: { x: catX, y: catY },
      controlOffset: 30 + ci * 8,
      categoryId: cat.id,
    });

    // Skill nodes — fan out from category
    const skillCount = cat.skills.length;
    cat.skills.forEach((skill, si) => {
      let sx: number, sy: number;

      if (vertical) {
        // Skills spread below their category
        const arcSpan = Math.min(120, skillCount * 28);
        const arcStart = catX - arcSpan / 2;
        sx = arcStart + (arcSpan / Math.max(skillCount - 1, 1)) * si;
        sy = catY + 80 + (si % 2) * 30;
      } else {
        // Skills spread to the right of their category
        const arcSpan = Math.min(100, skillCount * 22);
        const arcStart = catY - arcSpan / 2;
        sx = catX + 140 + (si % 2) * 40;
        sy = arcStart + (arcSpan / Math.max(skillCount - 1, 1)) * si;
      }

      const skillId = `${cat.id}-${skill.name}`;
      nodes.push({
        id: skillId,
        label: skill.name,
        x: sx,
        y: sy,
        radius: 10 + skill.proficiency * 1.5,
        type: "skill",
        categoryId: cat.id,
        skill,
      });

      branches.push({
        from: { x: catX, y: catY },
        to: { x: sx, y: sy },
        controlOffset: 15 + si * 3,
        categoryId: cat.id,
      });
    });
  });

  return { nodes, branches };
}
```

- [ ] **Step 2: Create the SkillTreeNode component**

Create `components/interactive/SkillTreeNode.tsx`:

```tsx
"use client";

import { motion } from "framer-motion";
import { type TreeNode } from "@/lib/skillTreeLayout";

interface Props {
  node: TreeNode;
  isHighlighted: boolean;
  isSelected: boolean;
  onHover: (id: string | null) => void;
  onClick: (node: TreeNode) => void;
  mouseDistance?: number;
}

const CATEGORY_COLORS: Record<string, string> = {
  "ml-frameworks": "#52B788",
  "ml-concepts": "#74C69D",
  "languages": "#90E0EF",
  "cloud": "#B7E4C7",
};

export default function SkillTreeNode({
  node,
  isHighlighted,
  isSelected,
  onHover,
  onClick,
  mouseDistance = Infinity,
}: Props) {
  const color = node.categoryId ? CATEGORY_COLORS[node.categoryId] || "#52B788" : "#74C69D";
  const glowIntensity = isHighlighted ? 0.6 : Math.max(0, 1 - mouseDistance / 150) * 0.3;
  const proficiencyScale = node.skill ? 0.6 + node.skill.proficiency * 0.1 : 1;

  return (
    <motion.g
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay: node.type === "root" ? 0 : node.type === "category" ? 0.3 : 0.6 }}
      onMouseEnter={() => onHover(node.id)}
      onMouseLeave={() => onHover(null)}
      onClick={() => onClick(node)}
      style={{ cursor: "pointer" }}
    >
      {/* Glow ring */}
      <circle
        cx={node.x}
        cy={node.y}
        r={node.radius * 1.8}
        fill={color}
        opacity={glowIntensity}
        filter="url(#glow)"
      />

      {/* Main circle */}
      <circle
        cx={node.x}
        cy={node.y}
        r={node.radius * proficiencyScale}
        fill={isSelected ? color : `${color}33`}
        stroke={color}
        strokeWidth={isHighlighted || isSelected ? 2.5 : 1.5}
        opacity={isHighlighted || isSelected ? 1 : 0.7}
      />

      {/* Label */}
      {node.type !== "skill" && (
        <text
          x={node.x}
          y={node.y + node.radius + 16}
          textAnchor="middle"
          fill={color}
          fontSize={node.type === "root" ? 14 : 11}
          fontFamily="'JetBrains Mono', monospace"
          fontWeight={600}
          opacity={0.9}
        >
          {node.type === "root" ? node.label : node.label}
        </text>
      )}

      {/* Skill label — show on hover/highlight */}
      {node.type === "skill" && (isHighlighted || isSelected) && (
        <text
          x={node.x}
          y={node.y - node.radius - 8}
          textAnchor="middle"
          fill="#F0F7F4"
          fontSize={10}
          fontFamily="'JetBrains Mono', monospace"
        >
          {node.label}
        </text>
      )}
    </motion.g>
  );
}
```

- [ ] **Step 3: Create the SkillTree component**

Create `components/interactive/SkillTree.tsx`:

```tsx
"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { skills } from "@/lib/data";
import { computeTreeLayout, type TreeNode } from "@/lib/skillTreeLayout";
import SkillTreeNode from "./SkillTreeNode";
import useMousePosition from "@/hooks/useMousePosition";
import useMediaQuery from "@/hooks/useMediaQuery";

interface Props {
  onSelectSkill: (node: TreeNode | null) => void;
  selectedSkillId: string | null;
}

export default function SkillTree({ onSelectSkill, selectedSkillId }: Props) {
  const isMobile = useMediaQuery("(max-width: 768px)");
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const mouse = useMousePosition();

  const width = isMobile ? 380 : 900;
  const height = isMobile ? 700 : 500;

  const { nodes, branches } = useMemo(
    () => computeTreeLayout(skills, width, height, isMobile),
    [width, height, isMobile]
  );

  // Track which category is hovered
  useEffect(() => {
    if (!hoveredId) {
      setHoveredCategory(null);
      return;
    }
    const node = nodes.find((n) => n.id === hoveredId);
    if (node?.type === "category") {
      setHoveredCategory(node.categoryId || null);
    } else if (node?.type === "skill") {
      setHoveredCategory(node.categoryId || null);
    } else {
      setHoveredCategory(null);
    }
  }, [hoveredId, nodes]);

  const getMouseDistance = (node: TreeNode): number => {
    if (!svgRef.current || isMobile) return Infinity;
    const rect = svgRef.current.getBoundingClientRect();
    const svgX = ((mouse.x - rect.left) / rect.width) * width;
    const svgY = ((mouse.y - rect.top) / rect.height) * height;
    return Math.sqrt((svgX - node.x) ** 2 + (svgY - node.y) ** 2);
  };

  const handleNodeClick = (node: TreeNode) => {
    if (node.type === "root") {
      onSelectSkill(null);
    } else if (node.type === "skill") {
      onSelectSkill(selectedSkillId === node.id ? null : node);
    }
  };

  return (
    <svg
      ref={svgRef}
      viewBox={`0 0 ${width} ${height}`}
      className="w-full h-auto"
      style={{ maxHeight: isMobile ? "700px" : "500px" }}
    >
      {/* Glow filter */}
      <defs>
        <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="6" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Branches */}
      {branches.map((branch, i) => {
        const isHighlighted = hoveredCategory === branch.categoryId;
        const midX = (branch.from.x + branch.to.x) / 2;
        const midY = (branch.from.y + branch.to.y) / 2 - branch.controlOffset;
        const color = isHighlighted ? "#52B788" : "#2D6A4F";

        return (
          <motion.path
            key={i}
            d={`M ${branch.from.x} ${branch.from.y} Q ${midX} ${midY} ${branch.to.x} ${branch.to.y}`}
            stroke={color}
            strokeWidth={isHighlighted ? 2 : 1}
            fill="none"
            opacity={isHighlighted ? 0.8 : 0.3}
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 + i * 0.02 }}
          />
        );
      })}

      {/* Nodes */}
      {nodes.map((node) => {
        const isHighlighted =
          hoveredId === node.id || hoveredCategory === node.categoryId;

        return (
          <SkillTreeNode
            key={node.id}
            node={node}
            isHighlighted={isHighlighted}
            isSelected={selectedSkillId === node.id}
            onHover={setHoveredId}
            onClick={handleNodeClick}
            mouseDistance={getMouseDistance(node)}
          />
        );
      })}
    </svg>
  );
}
```

- [ ] **Step 4: Commit**

```bash
git add lib/skillTreeLayout.ts components/interactive/SkillTreeNode.tsx components/interactive/SkillTree.tsx
git commit -m "feat: add interactive SVG skill tree with layout engine"
```

---

## Task 12: Skill Detail Panel & Cross-References

**Files:**
- Create: `components/interactive/SkillDetailPanel.tsx`

- [ ] **Step 1: Create the SkillDetailPanel component**

Create `components/interactive/SkillDetailPanel.tsx`:

```tsx
"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { type TreeNode } from "@/lib/skillTreeLayout";
import { getProjectsForSkill, getExperienceForSkill } from "@/lib/data";

interface Props {
  node: TreeNode | null;
  onClose: () => void;
}

export default function SkillDetailPanel({ node, onClose }: Props) {
  const relatedProjects = node?.skill ? getProjectsForSkill(node.skill.name) : [];
  const relatedExperience = node?.skill ? getExperienceForSkill(node.skill.name) : [];
  const proficiency = node?.skill?.proficiency || 0;

  return (
    <AnimatePresence>
      {node && node.type === "skill" && (
        <motion.div
          key={node.id}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 30 }}
          transition={{ duration: 0.3 }}
          className="glass rounded-xl p-5 w-full lg:w-80 shrink-0"
        >
          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <div>
              <h4 className="text-forest-light font-semibold text-lg">{node.label}</h4>
              <p className="text-xs text-forest-neural font-mono-code uppercase tracking-wider mt-0.5">
                {node.categoryId?.replace("-", " / ")}
              </p>
            </div>
            <button
              onClick={onClose}
              className="text-forest-accent/40 hover:text-forest-light transition-colors"
            >
              <X size={16} />
            </button>
          </div>

          {/* Proficiency bar */}
          <div className="mb-5">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs text-forest-accent/50">Proficiency</span>
              <span className="text-xs text-forest-neural font-mono-code">{proficiency}/5</span>
            </div>
            <div className="h-1.5 bg-forest-night rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(proficiency / 5) * 100}%` }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="h-full bg-gradient-to-r from-forest-deep to-forest-neural rounded-full"
              />
            </div>
          </div>

          {/* Related Projects */}
          {relatedProjects.length > 0 && (
            <div className="mb-4">
              <h5 className="text-xs font-mono-code text-forest-neural uppercase tracking-widest mb-2">
                Used in Projects
              </h5>
              <div className="space-y-1.5">
                {relatedProjects.map((p) => (
                  <a
                    key={p.id}
                    href="#projects"
                    className="block text-sm text-forest-accent/70 hover:text-forest-light transition-colors"
                  >
                    → {p.title}
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* Related Experience */}
          {relatedExperience.length > 0 && (
            <div>
              <h5 className="text-xs font-mono-code text-forest-neural uppercase tracking-widest mb-2">
                Used in Experience
              </h5>
              <div className="space-y-1.5">
                {relatedExperience.map((e) => (
                  <a
                    key={e.id}
                    href="#experience"
                    className="block text-sm text-forest-accent/70 hover:text-forest-light transition-colors"
                  >
                    → {e.role.split("—")[0].trim()} @ {e.org.split("—")[0].trim()}
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* No cross-references (domain skills) */}
          {relatedProjects.length === 0 && relatedExperience.length === 0 && (
            <p className="text-xs text-forest-accent/40 italic">
              Domain expertise — applied across multiple projects.
            </p>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
```

- [ ] **Step 2: Commit**

```bash
git add components/interactive/SkillDetailPanel.tsx
git commit -m "feat: add skill detail panel with project/experience cross-refs"
```

---

## Task 13: Skills Section Integration

**Files:**
- Modify: `components/sections/Skills.tsx`

- [ ] **Step 1: Rewrite Skills.tsx to use the skill tree**

Replace the entire contents of `components/sections/Skills.tsx` with:

```tsx
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import SkillTree from "@/components/interactive/SkillTree";
import SkillDetailPanel from "@/components/interactive/SkillDetailPanel";
import { type TreeNode } from "@/lib/skillTreeLayout";

export default function Skills() {
  const [selectedNode, setSelectedNode] = useState<TreeNode | null>(null);

  return (
    <section id="skills" className="relative py-28 bg-gradient-to-b from-forest-night to-[#0a1e12] overflow-hidden">
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3 mb-14"
        >
          <span className="text-forest-neural font-mono-code text-sm">02.</span>
          <h2 className="font-playfair text-3xl sm:text-4xl font-semibold text-forest-light">
            Skills
          </h2>
          <div className="flex-1 h-px bg-gradient-to-r from-forest-deep to-transparent ml-4" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-forest-accent/40 text-sm font-mono-code mb-8"
        >
          Click any node to explore. Hover a branch to highlight its category.
        </motion.p>

        {/* Tree + detail panel layout */}
        <div className="flex flex-col lg:flex-row gap-8 items-start">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex-1 min-w-0"
          >
            <SkillTree
              onSelectSkill={setSelectedNode}
              selectedSkillId={selectedNode?.id || null}
            />
          </motion.div>

          <SkillDetailPanel
            node={selectedNode}
            onClose={() => setSelectedNode(null)}
          />
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Verify the skill tree**

Run `npm run dev` and scroll to Skills:
- Tree renders with root → 4 category branches → skill leaf nodes
- Hovering a category branch lights up all its nodes
- Clicking a skill node opens the detail panel on the right
- Detail panel shows proficiency bar and cross-references
- Clicking root or X closes the panel
- Resize to mobile — tree reflows vertically, panel appears below

- [ ] **Step 3: Commit**

```bash
git add components/sections/Skills.tsx
git commit -m "feat: integrate interactive skill tree into Skills section"
```

---

## Task 14: Journey Map SVG & Pins

**Files:**
- Create: `components/interactive/JourneyMapPin.tsx`
- Create: `components/interactive/JourneyMap.tsx`

- [ ] **Step 1: Create JourneyMapPin component**

Create `components/interactive/JourneyMapPin.tsx`:

```tsx
"use client";

import { motion } from "framer-motion";
import { type MapLocation } from "@/lib/data";

interface Props {
  location: MapLocation;
  isSelected: boolean;
  onClick: () => void;
  delay?: number;
}

export default function JourneyMapPin({ location, isSelected, onClick, delay = 0 }: Props) {
  const pinSize = 8 + location.experiences.length * 3;

  return (
    <motion.g
      initial={{ opacity: 0, scale: 0 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      onClick={onClick}
      style={{ cursor: "pointer" }}
    >
      {/* Pulse ring */}
      <motion.circle
        cx={location.coords.x}
        cy={location.coords.y}
        r={pinSize * 2}
        fill="none"
        stroke="#52B788"
        strokeWidth={1}
        opacity={0.3}
        animate={{
          r: [pinSize * 1.5, pinSize * 2.5],
          opacity: [0.4, 0],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeOut",
        }}
      />

      {/* Glow */}
      <circle
        cx={location.coords.x}
        cy={location.coords.y}
        r={pinSize * 1.2}
        fill="#52B788"
        opacity={isSelected ? 0.3 : 0.1}
        filter="url(#mapGlow)"
      />

      {/* Pin dot */}
      <circle
        cx={location.coords.x}
        cy={location.coords.y}
        r={pinSize}
        fill={isSelected ? "#52B788" : "#2D6A4F"}
        stroke="#74C69D"
        strokeWidth={isSelected ? 2.5 : 1.5}
      />

      {/* City label */}
      <text
        x={location.coords.x}
        y={location.coords.y - pinSize - 6}
        textAnchor="middle"
        fill="#B7E4C7"
        fontSize={4}
        fontFamily="'JetBrains Mono', monospace"
        fontWeight={600}
      >
        {location.city}
      </text>

      {/* Country label */}
      <text
        x={location.coords.x}
        y={location.coords.y - pinSize - 1}
        textAnchor="middle"
        fill="#4A7C5E"
        fontSize={2.5}
        fontFamily="'JetBrains Mono', monospace"
      >
        {location.country}
      </text>
    </motion.g>
  );
}
```

- [ ] **Step 2: Create JourneyMap component**

Create `components/interactive/JourneyMap.tsx`:

```tsx
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { mapLocations, experience, type MapLocation } from "@/lib/data";
import JourneyMapPin from "./JourneyMapPin";
import { Calendar, MapPin } from "lucide-react";

export default function JourneyMap() {
  const [selectedLocation, setSelectedLocation] = useState<MapLocation | null>(null);

  const selectedExperiences = selectedLocation
    ? experience.filter((e) => selectedLocation.experiences.includes(e.id))
    : [];

  // Sort locations for travel line: Mumbai first, then Boston
  const sortedLocations = [...mapLocations].sort((a, b) => {
    if (a.city === "Mumbai") return -1;
    if (b.city === "Mumbai") return 1;
    return 0;
  });

  return (
    <div className="flex flex-col lg:flex-row gap-8 items-start">
      {/* Map SVG */}
      <div className="flex-1 min-w-0">
        <svg viewBox="0 0 100 70" className="w-full h-auto" style={{ maxHeight: "450px" }}>
          <defs>
            <filter id="mapGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="2" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Simplified world outline — abstract landmasses */}
          {/* India/South Asia region */}
          <path
            d="M52 42 Q55 38 60 40 Q63 43 62 48 Q60 54 56 55 Q53 54 52 50 Z"
            fill="#1a3a28"
            stroke="#2D6A4F"
            strokeWidth={0.3}
            opacity={0.6}
          />

          {/* North America / East Coast */}
          <path
            d="M60 20 Q68 18 76 22 Q80 28 78 35 Q76 40 72 42 Q68 40 65 35 Q62 28 60 20 Z"
            fill="#1a3a28"
            stroke="#2D6A4F"
            strokeWidth={0.3}
            opacity={0.6}
          />

          {/* Europe hint */}
          <path
            d="M42 22 Q48 20 52 24 Q54 28 50 32 Q46 30 42 26 Z"
            fill="#1a3a28"
            stroke="#2D6A4F"
            strokeWidth={0.2}
            opacity={0.3}
          />

          {/* Africa hint */}
          <path
            d="M44 36 Q48 34 50 38 Q52 46 48 54 Q44 52 42 46 Q42 40 44 36 Z"
            fill="#1a3a28"
            stroke="#2D6A4F"
            strokeWidth={0.2}
            opacity={0.3}
          />

          {/* Travel line: Mumbai → Boston */}
          <motion.path
            d={`M ${sortedLocations[0]?.coords.x} ${sortedLocations[0]?.coords.y} Q 65 25 ${sortedLocations[1]?.coords.x} ${sortedLocations[1]?.coords.y}`}
            fill="none"
            stroke="#52B788"
            strokeWidth={0.5}
            strokeDasharray="2 1.5"
            opacity={0.6}
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 2, delay: 0.3 }}
          />

          {/* Travel direction arrow */}
          <motion.text
            x={65}
            y={24}
            fill="#52B788"
            fontSize={3}
            opacity={0.5}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 0.5 }}
            viewport={{ once: true }}
            transition={{ delay: 1.5 }}
          >
            ✈
          </motion.text>

          {/* Location pins */}
          {sortedLocations.map((loc, i) => (
            <JourneyMapPin
              key={loc.city}
              location={loc}
              isSelected={selectedLocation?.city === loc.city}
              onClick={() =>
                setSelectedLocation(
                  selectedLocation?.city === loc.city ? null : loc
                )
              }
              delay={1 + i * 0.5}
            />
          ))}
        </svg>
      </div>

      {/* Experience cards — shown when a pin is selected */}
      <AnimatePresence>
        {selectedLocation && (
          <motion.div
            key={selectedLocation.city}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 30 }}
            transition={{ duration: 0.3 }}
            className="w-full lg:w-96 shrink-0 space-y-3"
          >
            <div className="flex items-center gap-2 mb-3">
              <MapPin size={14} className="text-forest-neural" />
              <span className="text-forest-light font-semibold">
                {selectedLocation.city}, {selectedLocation.country}
              </span>
              <span className="text-xs text-forest-accent/40 ml-auto">
                {selectedExperiences.length} role{selectedExperiences.length !== 1 ? "s" : ""}
              </span>
            </div>

            {selectedExperiences.map((exp) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass rounded-xl p-4 hover:border-forest-neural/30 transition-all duration-300"
              >
                <h4 className="text-forest-light font-semibold text-sm leading-snug">
                  {exp.role}
                </h4>
                <div className="flex items-center gap-2 mt-1 mb-2">
                  <span className="text-forest-neural text-xs">{exp.org}</span>
                  <span className="flex items-center gap-1 text-xs text-text-secondary">
                    <Calendar size={10} />
                    {exp.period}
                  </span>
                </div>
                <p className="text-xs text-forest-accent/50 mb-2">{exp.description}</p>
                <ul className="space-y-0.5">
                  {exp.highlights.map((h, i) => (
                    <li key={i} className="text-xs text-forest-accent/40 flex gap-1.5">
                      <span className="text-forest-neural shrink-0">▸</span>
                      {h}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
```

- [ ] **Step 3: Commit**

```bash
git add components/interactive/JourneyMapPin.tsx components/interactive/JourneyMap.tsx
git commit -m "feat: add SVG journey map with interactive location pins"
```

---

## Task 15: Experience Section Integration

**Files:**
- Modify: `components/sections/Experience.tsx`

- [ ] **Step 1: Rewrite Experience.tsx with map + mobile timeline fallback**

Replace the entire contents of `components/sections/Experience.tsx` with:

```tsx
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { experience } from "@/lib/data";
import TimelineNode from "@/components/ui/TimelineNode";
import JourneyMap from "@/components/interactive/JourneyMap";
import useMediaQuery from "@/hooks/useMediaQuery";

export default function Experience() {
  const isMobile = useMediaQuery("(max-width: 768px)");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <section id="experience" className="relative py-28 bg-gradient-to-b from-[#0a1e12] via-forest-night to-[#0a1e12]">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-3 mb-14"
        >
          <span className="text-forest-neural font-mono-code text-sm">03.</span>
          <h2 className="font-playfair text-3xl sm:text-4xl font-semibold text-forest-light">
            Experience
          </h2>
          <div className="flex-1 h-px bg-gradient-to-r from-forest-deep to-transparent ml-4" />
        </motion.div>

        {/* Desktop: Journey Map */}
        {!isMobile && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-forest-accent/40 text-sm font-mono-code mb-6">
              Click a location pin to view experience details.
            </p>
            <JourneyMap />
          </motion.div>
        )}

        {/* Mobile: Expandable vertical timeline */}
        {isMobile && (
          <div className="space-y-0">
            {experience.map((exp, i) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                onClick={() => setExpandedId(expandedId === exp.id ? null : exp.id)}
                className="cursor-pointer"
              >
                <TimelineNode
                  exp={exp}
                  isLast={i === experience.length - 1}
                />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Verify experience section**

Run `npm run dev`:
- Desktop: Shows SVG map with Mumbai and Boston pins, animated travel line. Click Mumbai pin → BookMyShow card appears. Click Boston pin → 3 experience cards stack.
- Mobile (< 768px): Shows vertical timeline (existing TimelineNode layout).

- [ ] **Step 3: Commit**

```bash
git add components/sections/Experience.tsx
git commit -m "feat: integrate journey map into Experience section with mobile fallback"
```

---

## Task 16: Magnetic Cursor Effect — FireflyParticles Update

**Files:**
- Modify: `components/canvas/FireflyParticles.tsx`

- [ ] **Step 1: Update FireflyParticles with mouse attraction**

Replace the entire contents of `components/canvas/FireflyParticles.tsx` with:

```tsx
"use client";

import { useEffect, useRef } from "react";

interface Firefly {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  alphaDir: number;
  color: string;
}

const COLORS = ["#52B788", "#74C69D", "#90E0EF", "#B7E4C7"];
const ATTRACTION_RADIUS = 150;
const ATTRACTION_STRENGTH = 0.015;

export default function FireflyParticles({ count = 55 }: { count?: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -1000, y: -1000 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let flies: Firefly[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const init = () => {
      flies = Array.from({ length: count }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        radius: Math.random() * 2 + 1,
        alpha: Math.random(),
        alphaDir: Math.random() > 0.5 ? 0.005 : -0.005,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
      }));
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;

      flies.forEach((f) => {
        // Mouse attraction
        const dx = mx - f.x;
        const dy = my - f.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < ATTRACTION_RADIUS && dist > 0) {
          const force = (1 - dist / ATTRACTION_RADIUS) * ATTRACTION_STRENGTH;
          f.vx += (dx / dist) * force;
          f.vy += (dy / dist) * force;
        }

        // Damping
        f.vx *= 0.99;
        f.vy *= 0.99;

        // Clamp velocity
        const speed = Math.sqrt(f.vx * f.vx + f.vy * f.vy);
        if (speed > 1.2) {
          f.vx = (f.vx / speed) * 1.2;
          f.vy = (f.vy / speed) * 1.2;
        }

        f.x += f.vx;
        f.y += f.vy;
        f.alpha += f.alphaDir;

        if (f.alpha <= 0.05 || f.alpha >= 0.9) f.alphaDir *= -1;
        if (f.x < 0) f.x = canvas.width;
        if (f.x > canvas.width) f.x = 0;
        if (f.y < 0) f.y = canvas.height;
        if (f.y > canvas.height) f.y = 0;

        // Glow
        const grd = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.radius * 4);
        grd.addColorStop(
          0,
          f.color + Math.min(255, Math.round(f.alpha * 255)).toString(16).padStart(2, "0")
        );
        grd.addColorStop(1, "transparent");
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.radius * 4, 0, Math.PI * 2);
        ctx.fillStyle = grd;
        ctx.fill();

        // Core dot
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
        ctx.fillStyle = f.color + "ee";
        ctx.fill();
      });

      animId = requestAnimationFrame(draw);
    };

    resize();
    init();
    draw();

    window.addEventListener("resize", () => {
      resize();
      init();
    });
    window.addEventListener("mousemove", handleMouseMove);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", () => {
        resize();
        init();
      });
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [count]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-0"
      aria-hidden="true"
    />
  );
}
```

- [ ] **Step 2: Verify magnetic effect**

Run `npm run dev`:
- Move mouse over hero section — fireflies drift toward cursor
- Move fast — fireflies trail behind slightly
- Stop moving — fireflies slowly return to wandering
- On mobile (or without mouse) — fireflies behave normally with no attraction

- [ ] **Step 3: Commit**

```bash
git add components/canvas/FireflyParticles.tsx
git commit -m "feat: add magnetic cursor attraction to firefly particles"
```

---

## Task 17: Performance & Polish

**Files:**
- Modify: `components/sections/Hero.tsx` (already uses `next/dynamic` from Task 6)
- Modify: `app/globals.css`
- Delete: `components/canvas/WaterfallCanvas.tsx`
- Delete: `components/canvas/NeuralNetwork.tsx`

- [ ] **Step 1: Remove unused canvas components**

Delete `components/canvas/WaterfallCanvas.tsx` and `components/canvas/NeuralNetwork.tsx`. These are replaced by the 3D hero scene. Verify no other files import them:

Run:
```bash
grep -r "WaterfallCanvas" components/ app/ --include="*.tsx" --include="*.ts"
grep -r "NeuralNetwork" components/ app/ --include="*.tsx" --include="*.ts"
```

Expected: No results (Hero.tsx no longer imports WaterfallCanvas; Skills.tsx no longer imports NeuralNetwork). If any remain, remove those imports.

- [ ] **Step 2: Add `.superpowers/` to `.gitignore`**

Check if `.gitignore` exists. If so, append:
```
.superpowers/
```

If it doesn't exist, create it:
```
.superpowers/
node_modules/
.next/
```

- [ ] **Step 3: Add terminal cursor blink animation to globals.css**

Append to `app/globals.css`:

```css
/* Terminal cursor blink */
@keyframes blink {
  0%, 50% { opacity: 1; }
  51%, 100% { opacity: 0; }
}

.terminal-cursor {
  animation: blink 1s step-end infinite;
}
```

- [ ] **Step 4: Final build check**

Run:
```bash
npm run build
```

Expected: Build succeeds with no errors. All dynamic imports resolve. No unused import warnings for deleted files.

- [ ] **Step 5: Full visual QA**

Run `npm run dev` and check each section:

1. **Hero:** Terminal types → transition → 3D scene. Skip works. Revisit auto-skips.
2. **About:** Unchanged, still works.
3. **Skills:** Tree renders, nodes clickable, detail panel shows cross-refs.
4. **Experience:** Map with pins, click pins to see cards. Mobile shows timeline.
5. **Projects:** Terminal works (`ls`, `cat`, `open`, `help`, tab, history). Mobile shows cards.
6. **Education:** Unchanged, still works.
7. **Contact:** Terminal form works (name → email → message → send). Social links visible.
8. **Ambient:** Fireflies drift toward cursor on all sections.

- [ ] **Step 6: Commit**

```bash
git rm components/canvas/WaterfallCanvas.tsx components/canvas/NeuralNetwork.tsx
git add .gitignore app/globals.css
git commit -m "chore: remove unused canvases, add gitignore, terminal cursor animation"
```

---

## Summary

| Task | Component | Status |
|------|-----------|--------|
| 1 | Dependencies + hooks | - [ ] |
| 2 | Data model updates | - [ ] |
| 3 | TerminalShell (shared) | - [ ] |
| 4 | HeroTerminal (typing) | - [ ] |
| 5 | HeroScene3D (Three.js) | - [ ] |
| 6 | Hero integration (terminal → 3D) | - [ ] |
| 7 | Command parser | - [ ] |
| 8 | ProjectTerminal + section | - [ ] |
| 9 | ContactTerminal (form) | - [ ] |
| 10 | Contact section integration | - [ ] |
| 11 | SkillTree SVG + nodes | - [ ] |
| 12 | SkillDetailPanel | - [ ] |
| 13 | Skills section integration | - [ ] |
| 14 | JourneyMap + pins | - [ ] |
| 15 | Experience section integration | - [ ] |
| 16 | Magnetic cursor (FireflyParticles) | - [ ] |
| 17 | Performance & polish | - [ ] |
