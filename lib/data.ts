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
  experiences: string[];
}

// ─── Content ──────────────────────────────────────────────────────────────────

export const personal = {
  name: "Atharva Dhumal",
  title: "MS CS @ Northeastern | AI & ML Engineer",
  tagline: "Building intelligent systems that solve real-world problems.",
  bio: "MS Computer Science student at Northeastern University concentrating in Artificial Intelligence and Machine Learning. Passionate about building intelligent systems that solve real-world problems — from computer vision and NLP to multi-agent AI systems. Previously interned as a Data Science Intern at BookMyShow India, working on predictive modeling and ML pipelines at scale. Recently won first place at a hackathon building DevFlow — an AI-powered engineering knowledge platform.",
  location: "San Jose, CA",
  email: "dhumal.a@northeastern.edu",
  linkedin: "https://linkedin.com/in/atharvadphumal",
  github: "https://github.com/atharvadhumal03",
};

export const projects: Project[] = [
  {
    id: "devflow",
    title: "DevFlow",
    tagline: "AI-powered engineering knowledge platform",
    description:
      "A multi-agent AI system that centralizes engineering knowledge, auto-generates documentation, and answers technical queries using RAG pipelines. Built for developer productivity at scale.",
    tech: ["Python", "LangChain", "OpenAI", "FastAPI", "React", "PostgreSQL", "Redis"],
    github: "https://github.com/atharvadhumal/devflow",
    featured: true,
    badge: "Hackathon Winner 🏆",
  },
  {
    id: "brain-tumor",
    title: "Brain Tumor Segmentation",
    tagline: "U-Net medical imaging with 94% Dice score",
    description:
      "Implemented a U-Net convolutional neural network for pixel-level segmentation of brain tumors in MRI scans. Achieved 94% Dice coefficient on the BraTS dataset.",
    tech: ["Python", "PyTorch", "U-Net", "OpenCV", "NumPy", "Matplotlib"],
    github: "https://github.com/atharvadhumal/brain-tumor-segmentation",
  },
  {
    id: "bert-sentiment",
    title: "BERT Sentiment Analysis",
    tagline: "Fine-tuned BERT on Amazon Polarity dataset",
    description:
      "Fine-tuned a BERT transformer model for binary sentiment classification on the Amazon Polarity dataset (3.6M reviews). Achieved 95.2% accuracy with custom training loop.",
    tech: ["Python", "HuggingFace", "PyTorch", "BERT", "Transformers", "CUDA"],
    github: "https://github.com/atharvadhumal/bert-sentiment",
  },
  {
    id: "research-rag",
    title: "Research Paper RAG System",
    tagline: "LangChain + Gemini for academic Q&A",
    description:
      "Retrieval-Augmented Generation system for academic research papers. Upload PDFs and query across a corpus using semantic search and Gemini as the reasoning backbone.",
    tech: ["Python", "LangChain", "Gemini", "FAISS", "PyPDF2", "Streamlit"],
    github: "https://github.com/atharvadhumal/research-rag",
  },
  {
    id: "word2vec",
    title: "Word2Vec from Scratch",
    tagline: "NLP embeddings implemented from first principles",
    description:
      "Built both Skip-gram and CBOW Word2Vec architectures from scratch in NumPy. Includes negative sampling, subsampling of frequent words, and t-SNE visualization of learned embeddings.",
    tech: ["Python", "NumPy", "NLTK", "Matplotlib", "scikit-learn"],
    github: "https://github.com/atharvadhumal/word2vec-scratch",
  },
];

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
      { name: "NLP", proficiency: 4 },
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
      { name: "HPC", proficiency: 3 },
      { name: "GitHub", proficiency: 5 },
    ],
  },
];

export const education: Education[] = [
  {
    id: "northeastern",
    school: "Northeastern University",
    degree: "MS Computer Science — AI & Machine Learning",
    period: "Sep 2023 – May 2026 (Expected)",
    location: "Boston, MA",
    coursework: [
      "Algorithms (CS5800)",
      "Machine Learning",
      "Computer Vision (CS5330)",
      "Natural Language Processing",
      "Data Management & Processing (DS5110)",
      "Foundations of AI",
      "Large-Scale Parallel Data Processing",
    ],
  },
];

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
