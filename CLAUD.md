# CLAUDE.md — Atharva Dhumal Portfolio

## Project Overview
Personal portfolio website for Atharva Dhumal — MS CS student at Northeastern University
specializing in AI/ML. The design blends a lush nature/resort aesthetic with subtle AI/ML
themed interactions to reflect both personality and profession.

---

## Design Philosophy

### Theme: "Nature Meets Intelligence"
- **Primary vibe:** Luxury eco-resort — think lush greenery, flowing water, organic shapes
- **Secondary vibe:** Subtle AI/ML layer — neural network motifs, particle systems, data-inspired animations
- **Tone:** Calm, immersive, premium — not loud or flashy
- **Goal:** Visitor feels like they're walking through a living, breathing space — not scrolling a webpage

### Visual Language
- Deep forest greens, earthy browns, soft whites, misty grays
- Flowing organic shapes — no sharp corners, everything breathes
- Waterfall / flowing water effects for transitions and backgrounds
- Firefly / floating particle effects for the AI/ML layer
- Soft ambient animations — leaves rustling, water rippling, particles drifting
- Neural network line animations subtly visible in the background of certain sections

---

## Color Palette

```
Primary Green:     #2D6A4F   (deep forest)
Light Green:       #74C69D   (fresh leaf)
Accent Green:      #B7E4C7   (morning mist)
Background Dark:   #0D1F16   (night forest)
Background Light:  #F0F7F4   (morning dew)
Earth Brown:       #6B4226   (tree bark)
Mist White:        #F8FAF9   (waterfall mist)
AI Accent:         #52B788   (neural green)
Water Blue:        #90E0EF   (waterfall)
Text Primary:      #1B2D24   (dark forest)
Text Secondary:    #4A7C5E   (moss)
```

---

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS + custom CSS animations
- **Animations:** Framer Motion + custom Canvas API for particles/waterfall
- **3D Elements:** Three.js (optional — for neural network background)
- **Icons:** Lucide React
- **Fonts:**
  - Headings: `Playfair Display` (elegant, natural)
  - Body: `Inter` (clean, readable)
  - Code/Tags: `JetBrains Mono`

---

## Site Structure

```
/
├── Hero Section
├── About Section
├── Skills Section
├── Experience Section
├── Projects Section
├── Education Section
└── Contact Section
```

---

## Section Specifications

### 1. Hero Section
- Full viewport height
- Animated waterfall or flowing water background (Canvas or CSS)
- Floating particle system (fireflies / neural nodes)
- Name in large Playfair Display font emerging through mist
- Subtitle: "MS CS @ Northeastern | AI & ML Engineer"
- One liner bio fading in below
- Two CTA buttons: "View My Work" + "Get In Touch"
- Subtle scroll indicator (leaf falling animation)
- Ambient sound toggle (optional — waterfall sounds)

### 2. About Section
- Split layout: left = photo with organic frame (leaf/nature border), right = bio text
- Background: soft gradient with subtle leaf pattern overlay
- Bio text: conversational, warm tone
- Fun facts / personality section with small nature icons
- Animate in on scroll with Framer Motion

### 3. Skills Section
- Organized by category: ML/AI, Languages, Data, Tools, Cloud
- Each skill as a "leaf card" — organic shaped cards with hover effects
- Skills float in like falling leaves on scroll entry
- Category headers styled like wooden signposts in a forest
- Subtle neural network lines connecting related skills

### 4. Experience Section
- Vertical timeline styled as a growing tree/vine
- Each experience node = a branch with a leaf
- Timeline line = tree trunk or vine growing upward on scroll
- Company logos in circular frames with moss/nature border
- Role, period, description and key achievements per node
- Entries:
  * Teaching Assistant — DS5110 & CS5800 & CS5330 @ Northeastern
  * Student Services Ambassador @ Northeastern
  * President — Adobe Student Interest Group @ Northeastern
  * Data Science Intern @ BookMyShow India

### 5. Projects Section
- Card grid with glassmorphism cards over nature background
- Each card has:
  * Project name + one liner
  * Tech stack as small pill badges
  * GitHub link + Live Demo link (if applicable)
  * Hover effect: card lifts, waterfall shimmer effect
- Featured project (DevFlow) gets a larger hero card
- Projects:
  * DevFlow — AI engineering knowledge platform (Hackathon Winner 🏆)
  * Brain Tumor Segmentation — U-Net medical imaging
  * BERT Sentiment Analysis — Amazon Polarity dataset
  * Research Paper RAG System — LangChain + Gemini
  * Word2Vec Implementation — NLP from scratch

### 6. Education Section
- Clean minimal cards with nature accents
- Northeastern University — MS CS (AI & ML), Expected 2026
- Relevant coursework as tag pills
- GPA / achievements if desired

### 7. Contact Section
- Dark forest background with firefly particles
- Large heading: "Let's Build Something"
- Email, LinkedIn, GitHub links as styled buttons
- Subtle waterfall animation in background
- Optional: simple contact form

---

## Animations & Interactions

### Scroll Animations
- Sections fade/slide in using Framer Motion `whileInView`
- Staggered children animations for lists and grids
- Progress bar at top of page styled as a vine growing

### Background Effects
- **Waterfall Canvas:** Animated falling water particles in hero
- **Firefly Particles:** Floating glowing dots throughout site
- **Neural Network:** Subtle connecting lines in skills/projects sections
- **Leaf Fall:** Random leaf animations on certain scroll triggers
- **Parallax:** Layered depth effect on hero background elements

### Hover Effects
- Cards: lift + shimmer (water reflection effect)
- Buttons: ripple effect like water droplet
- Nav links: underline grows like a vine
- Skill pills: pulse like a heartbeat / neural activation

### Cursor (Optional)
- Custom cursor: small leaf or glowing dot
- Trails slightly behind with nature particle trail

---

## Responsive Design
- Mobile first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- On mobile: single column layout, reduced animations
- Navigation: hamburger menu on mobile styled as stacked leaves
- Hero text scales gracefully

---

## Performance Guidelines
- Lazy load all images
- Use `will-change: transform` sparingly on animated elements
- Reduce particle count on mobile (detect via screen width)
- Preload hero fonts
- Target Lighthouse score: 90+

---

## Content — About Me

```
Name: Atharva Dhumal
Role: MS CS Student @ Northeastern University (AI & ML)
Location: Boston, MA / San Jose, CA
Email: dhumal.a@northeastern.edu
LinkedIn: linkedin.com/in/atharvadphumal
GitHub: github.com/[username]

Bio:
MS Computer Science student at Northeastern University concentrating
in Artificial Intelligence and Machine Learning. Passionate about
building intelligent systems that solve real-world problems — from
computer vision and NLP to multi-agent AI systems.

Previously interned as a Data Science Intern at BookMyShow India,
working on predictive modeling and ML pipelines at scale. Recently
won first place at a hackathon building DevFlow — an AI-powered
engineering knowledge platform.

Currently serving as a Teaching Assistant for DS5110, CS5800 and
CS5330, and as President of the Adobe Student Interest Group
at Northeastern.
```

---

## File Structure

```
portfolio/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Skills.tsx
│   │   ├── Experience.tsx
│   │   ├── Projects.tsx
│   │   ├── Education.tsx
│   │   └── Contact.tsx
│   ├── ui/
│   │   ├── Navbar.tsx
│   │   ├── ProjectCard.tsx
│   │   ├── SkillPill.tsx
│   │   ├── TimelineNode.tsx
│   │   └── Button.tsx
│   └── canvas/
│       ├── WaterfallCanvas.tsx
│       ├── FireflyParticles.tsx
│       └── NeuralNetwork.tsx
├── public/
│   ├── images/
│   │   ├── profile.jpg
│   │   └── projects/
│   └── fonts/
├── lib/
│   └── data.ts         ← all content data lives here
├── hooks/
│   └── useScrollProgress.ts
├── CLAUDE.md
├── tailwind.config.ts
└── package.json
```

---

## Key Instructions for Claude Code

1. **Start with `lib/data.ts`** — put ALL content (projects, experience, skills) here first
2. **Build canvas effects separately** in `/components/canvas/` — keep them isolated
3. **Mobile first** — build each section mobile first then add lg: breakpoints
4. **Animations last** — get layout right first, then layer in Framer Motion
5. **No lorem ipsum** — use real content from this file
6. **Keep components small** — max ~150 lines per component, extract sub-components
7. **Use TypeScript** throughout — define interfaces for all data shapes
8. **Test scroll animations** — make sure they trigger correctly on both mobile and desktop
9. **Nature theme is consistent** — every section should feel like it belongs to the same forest world
10. **AI/ML layer is subtle** — it should feel discovered, not forced

---

## Inspiration References
- Resort/eco-lodge websites for nature aesthetic
- Linear.app for smooth scroll animations
- Stripe.com for section transitions
- Framer.com for particle effects
- The idea: walking through a forest that's also a neural network
```