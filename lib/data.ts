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
}

export interface SkillCategory {
  id: string;
  label: string;
  icon: string;
  skills: string[];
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

// ─── Content ──────────────────────────────────────────────────────────────────

export const personal = {
  name: "Atharva Dhumal",
  title: "MS CS @ Northeastern | AI & ML Engineer",
  tagline: "Building intelligent systems that solve real-world problems.",
  bio: "MS Computer Science student at Northeastern University concentrating in Artificial Intelligence and Machine Learning. Passionate about building intelligent systems that solve real-world problems — from computer vision and NLP to multi-agent AI systems. Previously interned as a Data Science Intern at BookMyShow India, working on predictive modeling and ML pipelines at scale. Recently won first place at a hackathon building DevFlow — an AI-powered engineering knowledge platform.",
  location: "Boston, MA / San Jose, CA",
  email: "dhumal.a@northeastern.edu",
  linkedin: "https://linkedin.com/in/atharvadphumal",
  github: "https://github.com/atharvadhumal",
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
    role: "Teaching Assistant — DS5110, CS5800 & CS5330",
    org: "Northeastern University",
    period: "Jan 2024 – Present",
    location: "Boston, MA",
    description:
      "Supporting three courses concurrently: Data Management & Processing (DS5110), Algorithms (CS5800), and Computer Vision (CS5330).",
    highlights: [
      "Held weekly office hours and code reviews for 100+ students",
      "Designed and graded assignments covering ML pipelines, graph algorithms, and image processing",
      "Created supplemental learning materials and walkthroughs for complex topics",
    ],
    type: "academic",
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
  },
  {
    id: "bookmyshow",
    role: "Data Science Intern",
    org: "BookMyShow India",
    period: "May 2022 – Aug 2022",
    location: "Mumbai, India",
    description:
      "Worked on predictive modeling and ML pipelines to personalize content recommendations and optimize ticketing demand forecasting.",
    highlights: [
      "Built and deployed demand forecasting models for live events using XGBoost and LightGBM",
      "Improved recommendation CTR by 18% via collaborative filtering pipeline",
      "Processed 50M+ rows of transactional data using PySpark on AWS EMR",
    ],
    type: "industry",
  },
];

export const skills: SkillCategory[] = [
  {
    id: "ml-ai",
    label: "ML / AI",
    icon: "🧠",
    skills: [
      "PyTorch", "TensorFlow", "Scikit-learn", "HuggingFace", "LangChain",
      "OpenAI API", "Gemini", "RAG", "Computer Vision", "NLP", "Transformers",
    ],
  },
  {
    id: "languages",
    label: "Languages",
    icon: "💻",
    skills: ["Python", "TypeScript", "JavaScript", "SQL", "Java", "C++", "R"],
  },
  {
    id: "data",
    label: "Data",
    icon: "📊",
    skills: ["Pandas", "NumPy", "PySpark", "dbt", "Airflow", "PostgreSQL", "MongoDB", "Redis"],
  },
  {
    id: "cloud",
    label: "Cloud & Infra",
    icon: "☁️",
    skills: ["AWS", "GCP", "Docker", "Kubernetes", "GitHub Actions", "FastAPI", "Next.js"],
  },
  {
    id: "tools",
    label: "Tools",
    icon: "🛠️",
    skills: ["Git", "Linux", "Jupyter", "VS Code", "Figma", "Weights & Biases", "MLflow"],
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
