# Interactive Portfolio Upgrade — Design Spec

**Date:** 2026-03-28
**Author:** Atharva Dhumal + Claude
**Status:** Draft

---

## Overview

Transform the neural-cave-portfolio from a static showcase into an interactive, immersive experience. The upgrade follows a **hybrid approach**: a playful ambient layer (magnetic cursor, reactive particles) with purposeful content interactions (terminals, skill tree, journey map).

A signature **"Terminal Thread"** pattern weaves through three sections — Hero intro, Project explorer, and Contact form — creating a cohesive identity as an engineer's portfolio.

---

## Interaction Philosophy

### Playful Shell (Ambient Layer)
- **Magnetic influence cursor**: Nearby elements subtly react to mouse proximity. No cursor replacement — default cursor stays. Fireflies drift toward mouse, neural network connections intensify, skill tree nodes glow brighter, map pins pulse when hovered.
- Applied globally across all sections with canvas/particle effects.

### Functional Core (Content Interactions)
- Every interactive element serves a purpose: reveals information, navigates content, or sends a message.
- Terminal interactions, clickable skill tree nodes, map pins, and a working contact form.

---

## Section Specifications

### 1. Hero — Terminal → 3D Neural Network Reveal

**Current state:** Static waterfall canvas + firefly particles + Framer Motion text fade-ins.

**New behavior:**

1. **Terminal phase:** Page loads with a dark terminal centered on screen. Background is dark forest night. The terminal types out a sequence:
   ```
   > whoami
   Atharva Dhumal
   > cat role.txt
   MS CS @ Northeastern | AI & ML Engineer
   > echo $TAGLINE
   Building intelligent systems that solve real-world problems.
   > launch portfolio.exe
   Initializing neural network...
   ███████████████████ 100%
   ```
   Each line types character-by-character with a blinking cursor. Timing: ~60ms per character, 400ms pause between commands, total sequence ~6-8 seconds.

2. **Transition phase:** On "100%", the terminal "cracks" — a fracture animation splits the terminal element into fragments. Fragments scatter outward and become particles in the 3D scene. Duration: ~1.2 seconds.

3. **3D Neural Network phase:** A Three.js scene expands from behind the shattered terminal. Contains:
   - 30-50 floating nodes (spheres) connected by glowing lines
   - Nodes slowly orbit/drift in 3D space
   - User can drag to rotate the scene, scroll to zoom (constrained)
   - Connections pulse with "data flowing" animation (light traveling along edges)
   - Name rendered as 3D text floating within the network (or as a clean HTML overlay)
   - CTA buttons ("View My Work" + "Get In Touch") fade in below the canvas
   - Social icons (GitHub, LinkedIn, Email) appear beneath CTAs

4. **Skip mechanism:** A small "Skip intro" button in bottom-right during terminal phase. Clicking immediately transitions to the 3D scene. On repeat visits (localStorage flag), auto-skip the terminal and show 3D scene directly.

**Tech:** Three.js via `@react-three/fiber` + `@react-three/drei`. Terminal typing is pure React state + `setTimeout` chains.

**Mobile:** Reduce node count to 15-20. Disable drag-to-rotate (use slow auto-rotation). Terminal phase still plays but with shorter timing (~4 seconds). Skip button more prominent.

### 2. Skills — Interactive Skill Tree

**Current state:** Static skill pills grouped by category with NeuralNetwork canvas background.

**New behavior:**

1. **Layout:** A tree visualization branching from a central root node labeled "CS" or "Atharva's Stack."
   - 4 main branches for categories: AI/ML Frameworks, AI/ML Domains, Languages, Cloud & Infra
   - Each branch has leaf nodes for individual skills
   - Tree grows organically — branches have slight curves, not rigid straight lines
   - Styled to match forest theme: branches look like wood/vine, nodes look like glowing leaves

2. **Interactions:**
   - **Hover a node:** Node glows brighter, tooltip appears with skill name (magnetic cursor effect — nearby nodes subtly shift)
   - **Click a node:** A detail panel slides in from the right (or expands below on mobile) showing:
     - Skill name and category
     - Related projects that use this skill (linked, clickable)
     - Related experience entries (linked, clickable)
   - **Hover a category branch:** All nodes in that category light up simultaneously
   - **Click the root node:** Resets view / collapses any open detail panel

3. **Animation on scroll entry:** Tree grows from root outward — branches extend, then nodes appear with staggered timing. Uses Framer Motion `whileInView`.

4. **Data model update:** `lib/data.ts` needs a `proficiency` field on skills (1-5 scale) to control node glow intensity, and a mapping between skills → projects/experience for the detail panel cross-references.

**Tech:** SVG-based tree rendered with React. Framer Motion for animations. No canvas needed — SVG gives better interactivity and accessibility.

**Mobile:** Tree renders vertically (root at top, branches downward). Detail panel expands inline below the tapped node. Smaller node sizes.

### 3. Projects — Terminal Explorer

**Current state:** Glassmorphism card grid with featured project hero card.

**New behavior:**

1. **Terminal UI:** A styled terminal window occupying most of the section width. Monospace font (JetBrains Mono), dark background matching forest-night, green text matching forest-neural. Terminal chrome: three dots (red/yellow/green), title bar showing `atharva@portfolio:~/projects$`.

2. **Available commands:**
   - `help` — Lists all available commands with descriptions
   - `ls` or `ls projects/` — Lists all projects as a formatted table (name, tagline, tech count)
   - `cat <project-id>` — Shows full project details (description, tech stack, links)
   - `open <project-id>` — Opens the project's GitHub page in a new tab
   - `open <project-id> --demo` — Opens live demo if available
   - `featured` — Shows the featured project (DevFlow) with badge
   - `clear` — Clears terminal output
   - Arrow up/down — Command history navigation
   - Tab — Auto-complete project names and commands

3. **Initial state:** Terminal shows a welcome message and auto-types `ls` to show the project list on first view. User can then explore further.

4. **Output formatting:** Use colored text (ANSI-style) for emphasis. Project names in green, tech stack in cyan, badges in yellow. Table-aligned output for `ls`.

5. **Clickable elements in output:** Project names in `ls` output are clickable (run `cat <id>` on click). GitHub/demo links in `cat` output are clickable hrefs.

**Tech:** Pure React component with state machine for command parsing. No external terminal library needed — custom implementation for full control over styling and behavior.

**Mobile fallback:** Below the terminal (or replacing it on screens < 768px), show the existing card grid layout. Terminal is hidden on mobile since typing commands on a phone is poor UX. The card grid gets the same glassmorphism treatment currently in place, with minor polish (better hover states, staggered animations).

### 4. Experience — Interactive Journey Map

**Current state:** Two-column vertical timeline with vine styling.

**New behavior:**

1. **Map visualization:** A stylized, illustrated map (not a real Google Map) showing key locations:
   - **Mumbai, India** — BookMyShow internship
   - **Boston, MA** — Northeastern (TA, Ambassador, Adobe SIG President)
   - Locations connected by animated dotted travel lines showing the journey path

2. **Map style:** Abstract/illustrated — think hand-drawn or stylized topographic map with forest-theme colors. Not photorealistic. The ocean/land masses use dark forest greens and night blues. Travel paths are glowing dotted lines (forest-neural color).

3. **Interactions:**
   - **Location pins:** Each location has a glowing pin that pulses subtly. Pin size proportional to number of experiences at that location.
   - **Click a pin:** An experience card slides out from the pin showing all roles at that location. If multiple experiences (Boston has 3), they stack as expandable items within the card.
   - **Hover a pin:** Pin grows, nearby map elements react (magnetic effect), a tooltip shows location name + role count.
   - **Travel line animation:** On scroll entry, the dotted line animates from Mumbai to Boston, then pins appear with staggered timing.

4. **Experience cards content:** Same data as current TimelineNode — role, org, period, location, description, highlights. Styled as glass cards matching the portfolio theme.

**Tech:** SVG-based map (custom drawn, not a mapping library). Framer Motion for animations and card transitions. The map SVG can be a simplified world/region outline with just the relevant geography.

**Mobile fallback:** On screens < 768px, show a vertical timeline with expandable cards (similar to current layout but with click-to-expand behavior). The map is replaced entirely — it's too complex for small screens.

### 5. Contact — Terminal Contact Form

**Current state:** Heading + social link buttons with firefly background.

**New behavior:**

1. **Terminal UI:** Same visual style as the Projects terminal (consistent chrome, colors, font). Title bar shows `atharva@portfolio:~/contact$`.

2. **Form flow:** Terminal auto-types an intro, then prompts step by step:
   ```
   > Welcome! Let's get in touch.
   > Please enter your details below.

   name: _          (user types their name, presses Enter)
   email: _         (user types email, presses Enter)
   message: _       (user types message, presses Enter)

   > Sending message...
   > Message sent successfully! I'll get back to you soon.
   ```

3. **Validation:**
   - Name: required, min 2 characters
   - Email: required, basic email format validation
   - Message: required, min 10 characters
   - On validation error, terminal shows red-colored error text and re-prompts the field

4. **Submission:** Send via EmailJS or Formspree (no backend needed). Show a loading animation ("Sending...") and success/error state in terminal output.

5. **Below the terminal:** Social links (GitHub, LinkedIn, Email) displayed as the current styled buttons — these serve as fallback and quick-access alternatives.

**Tech:** React state machine for form steps. EmailJS (`@emailjs/browser`) for sending. No server-side code required.

**Mobile:** Terminal form still works on mobile (it's just text input, not complex commands). Slightly larger font size and input areas for touch. Social links more prominent below.

---

## Ambient Layer — Magnetic Influence Cursor

**Behavior:** The default cursor stays. Elements within ~150px of the cursor subtly react:

- **Firefly particles:** Drift toward cursor position with gentle easing
- **Neural network nodes (3D hero):** Connections near cursor glow brighter
- **Skill tree nodes:** Nodes within range glow and shift slightly toward cursor
- **Map pins:** Pins within range pulse faster and grow slightly
- **Terminal:** No cursor effect (would interfere with typing UX)

**Implementation:** A global `useMousePosition` hook provides cursor coordinates. Each interactive component reads from this hook and applies proximity-based transforms. Use `requestAnimationFrame` for smooth 60fps updates. Throttle updates on mobile (or disable entirely for performance).

**Mobile:** Magnetic effect disabled entirely. Touch interactions handle the same behaviors through tap/press.

---

## New Dependencies

| Package | Purpose | Size Impact |
|---------|---------|-------------|
| `three` | 3D rendering engine | ~150KB gzipped |
| `@react-three/fiber` | React renderer for Three.js | ~40KB gzipped |
| `@react-three/drei` | Helpers (OrbitControls, Text3D, etc.) | Tree-shakeable, ~20KB used |
| `@emailjs/browser` | Send emails client-side | ~4KB gzipped |

Total additional bundle: ~214KB gzipped. Three.js can be code-split so it only loads for the Hero section.

---

## Data Model Changes

### `lib/data.ts` additions:

1. **Skill proficiency:** Add `proficiency: 1 | 2 | 3 | 4 | 5` to each skill (or to a new skill detail type)
2. **Skill-to-project mapping:** Create a `skillProjectMap` lookup that matches skill names against `Project.tech` arrays. Only exact string matches — framework/tool skills (PyTorch, LangChain, etc.) will match. Domain skills (Machine Learning, Computer Vision) won't have project links and that's fine — they serve as category context in the tree.
3. **Skill-to-experience mapping:** Add an optional `skills: string[]` field to `Experience` type listing relevant skills used in that role. This is manually curated, not auto-derived.
4. **Location coordinates:** Add `coords: { x: number; y: number }` to `Experience` type for map pin placement (relative coordinates within the SVG map)
5. **Terminal commands data:** Project IDs serve as command arguments — already available via `project.id`

---

## Mobile Strategy

Every interactive feature has a mobile fallback:

| Feature | Desktop | Mobile (< 768px) |
|---------|---------|-------------------|
| Hero terminal + 3D | Full sequence + interactive 3D | Shorter sequence + auto-rotating 3D (fewer nodes) |
| Skill tree | Full tree with hover/click | Vertical tree with tap-to-expand |
| Project terminal | Full terminal with commands | Card grid (existing layout, polished) |
| Experience map | SVG map with clickable pins | Vertical timeline with expandable cards |
| Contact terminal | Terminal form | Terminal form (touch-friendly sizing) |
| Magnetic cursor | Active on all sections | Disabled |

---

## Performance Considerations

- **Three.js code splitting:** Dynamic import the hero 3D scene so it doesn't block initial page load
- **Lazy load sections:** Use `next/dynamic` for heavy interactive components (skill tree SVG, map SVG)
- **Reduce particles on mobile:** Detect via `window.innerWidth` or `matchMedia`
- **Skip intro on revisit:** localStorage flag to bypass terminal animation
- **RAF throttling:** Magnetic cursor updates throttled to 60fps, not on every mouse event
- **SVG optimization:** Keep skill tree and map SVGs lean — minimize path complexity

---

## File Structure (New/Modified)

```
components/
├── canvas/
│   ├── WaterfallCanvas.tsx     (remove — replaced by 3D scene)
│   ├── FireflyParticles.tsx    (update — add magnetic cursor reactivity)
│   └── NeuralNetwork.tsx       (remove — replaced by 3D scene)
├── interactive/
│   ├── HeroTerminal.tsx        (new — terminal typing sequence)
│   ├── HeroScene3D.tsx         (new — Three.js neural network)
│   ├── SkillTree.tsx           (new — SVG skill tree)
│   ├── SkillTreeNode.tsx       (new — individual tree node)
│   ├── SkillDetailPanel.tsx    (new — detail panel on node click)
│   ├── ProjectTerminal.tsx     (new — terminal project explorer)
│   ├── JourneyMap.tsx          (new — SVG experience map)
│   ├── JourneyMapPin.tsx       (new — clickable map pin)
│   └── ContactTerminal.tsx     (new — terminal contact form)
├── sections/
│   ├── Hero.tsx                (update — integrate terminal + 3D)
│   ├── Skills.tsx              (update — replace pills with tree)
│   ├── Projects.tsx            (update — add terminal, keep cards for mobile)
│   ├── Experience.tsx          (update — add map, keep timeline for mobile)
│   └── Contact.tsx             (update — add terminal form)
└── ui/
    └── (existing — minimal changes)
hooks/
├── useMousePosition.ts         (new — global mouse tracking)
├── useMagneticEffect.ts        (new — proximity-based transforms)
└── useMediaQuery.ts            (new — responsive breakpoint detection)
lib/
└── data.ts                     (update — add proficiency, coords, skill mappings)
```
