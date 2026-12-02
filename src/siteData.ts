export interface ProjectItem {
  num: string;
  slug: string;
  title: string;
  tags: string[];
  desc: string;
  proof: string;
  visual: "bg-ink" | "bg-white";
  liveUrl: string | null;
  repoUrl: string | null;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const SITE_URL = (
  (typeof import.meta !== "undefined" &&
    (import.meta as unknown as { env?: Record<string, string | undefined> }).env?.VITE_SITE_URL) ||
  "https://omdhuri.site"
).replace(/\/+$/, "");

export const ENTITY = {
  name: "Om Dhuri",
  alternateName: "Om Rajan Dhuri",
  role: "Software & Generative AI Engineer",
  email: "omdhuri.dev@gmail.com",
  location: "Kalyan, Maharashtra, India",
  college: "Datta Meghe College of Engineering (DMCE), Navi Mumbai",
  university: "University of Mumbai",
  graduationYear: "2028",
  cgpa: "8.25/10",
  canonicalBio:
    "Om Dhuri is a software and generative AI engineer and Computer Engineering student at Datta Meghe College of Engineering (DMCE), Navi Mumbai. He builds full-stack web applications and AI systems including CharismaAI, SkillSync, and TripGenie.",
  portrait: "/images/portrait-720.webp",
  portraitSrcSet:
    "/images/portrait-480.webp 480w, /images/portrait-720.webp 720w, /images/portrait-960.webp 960w",
  portraitAlt:
    "Om Dhuri, Software and Generative AI Engineer from Datta Meghe College of Engineering, Navi Mumbai",
  resumePath: "/resume.pdf",
  resumeFilename: "Om_Dhuri_Resume.pdf",
  socials: {
    github: "https://github.com/omdhuri",
    linkedin: "https://www.linkedin.com/in/om-dhuri/",
    x: "https://x.com/omdhuri_",
  },
} as const;

export const TECH_MARQUEE = [
  "Python",
  "FastAPI",
  "Flask",
  "Google Gemini API",
  "React",
  "TypeScript",
  "Tailwind CSS",
  "SQLite",
  "MySQL",
  "Supabase",
] as const;

export const PROJECTS: ProjectItem[] = [
  {
    num: "01",
    slug: "charisma-ai",
    title: "CharismaAI",
    tags: ["Python", "FastAPI", "Gemini API", "JavaScript"],
    desc: "Multimodal AI interview performance coach with video recording and Gemini-powered feedback.",
    proof: "GenAI Hackathon Mumbai Grand Finalist — Top 75 of 418+ teams",
    visual: "bg-ink",
    liveUrl: null,
    repoUrl: "https://github.com/omdhuri",
  },
  {
    num: "02",
    slug: "skillsync",
    title: "SkillSync",
    tags: ["React", "Vite", "Tailwind CSS", "Recharts"],
    desc: "AI-powered career management platform with 23+ structured career roadmaps, resume builder, and visual analytics.",
    proof: "Live on Vercel with 23+ career path roadmaps",
    visual: "bg-white",
    liveUrl: "https://skill-sync-ten-ecru.vercel.app",
    repoUrl: null,
  },
  {
    num: "03",
    slug: "sahyadri-ecommerce",
    title: "Regional Food E-Commerce",
    tags: ["React", "JavaScript", "WhatsApp API"],
    desc: "Responsive freelance storefront for Sahyadri International featuring WhatsApp Business API order placement.",
    proof: "Shipped freelance client storefront with pre-filled WhatsApp checkout",
    visual: "bg-ink",
    liveUrl: "https://sahyadri-international.vercel.app",
    repoUrl: null,
  },
  {
    num: "04",
    slug: "smart-cafe-system",
    title: "Smart Café Ordering System",
    tags: ["Python", "Flask", "SQLite", "React"],
    desc: "QR-code café ordering system with Flask CRUD REST APIs, SQLite persistence, and real-time kitchen tracking.",
    proof: "End-to-end customer & kitchen order session management",
    visual: "bg-white",
    liveUrl: null,
    repoUrl: "https://github.com/omdhuri",
  },
  {
    num: "05",
    slug: "tripgenie",
    title: "TripGenie",
    tags: ["React", "FastAPI", "Python", "SQLite"],
    desc: "Smart travel itinerary planner generating personalized trip recommendations by mood, preferences, and budget.",
    proof: "Built in 12 hours as Team Leader at VEGA Hackathon (Feb 2026)",
    visual: "bg-ink",
    liveUrl: null,
    repoUrl: "https://github.com/omdhuri",
  },
];

export const SKILLS_MATRIX = [
  {
    category: "AI & Backend",
    items: "Python, FastAPI, Flask, Google Gemini API, REST APIs",
    appliedIn: "CharismaAI, TripGenie, Smart Café Ordering System",
  },
  {
    category: "Frontend",
    items: "React, TypeScript, JavaScript, Vite, Tailwind CSS, Recharts",
    appliedIn: "SkillSync, Sahyadri International, Portfolio",
  },
  {
    category: "Databases",
    items: "SQLite, MySQL, Supabase",
    appliedIn: "Smart Café Ordering System, TripGenie",
  },
  {
    category: "Certifications",
    items:
      "Oracle Cloud Infrastructure 2025 Certified Generative AI Professional (Oct 2025); OCI 2025 AI Foundations Associate (Sep 2025)",
    appliedIn: "Oracle University",
  },
  {
    category: "Hackathons",
    items:
      "GenAI Hackathon Mumbai (Top 75 / 418+ teams); VEGA Hackathon Team Leader (Feb 2026); Smart India Hackathon 2025 (College Top 50)",
    appliedIn: "Google for Developers, Shah & Anchor, DMCE",
  },
] as const;

export const FAQS: FaqItem[] = [
  {
    question: "Who is Om Dhuri?",
    answer:
      "Om Dhuri (Om Rajan Dhuri) is a Software and Generative AI Engineer and Bachelor of Engineering in Computer Engineering student at Datta Meghe College of Engineering (DMCE), Airoli, Navi Mumbai (Class of 2028, 8.25 CGPA).",
  },
  {
    question: "What certifications does Om Dhuri hold?",
    answer:
      "Om Dhuri earned the Oracle Cloud Infrastructure 2025 Certified Generative AI Professional credential in October 2025 and the Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate credential in September 2025 from Oracle University.",
  },
  {
    question: "What is CharismaAI built by Om Dhuri?",
    answer:
      "CharismaAI is an AI interview performance coaching platform built by Om Dhuri using Python, FastAPI, JavaScript, and the Google Gemini API for multimodal video interview analysis. It reached the Grand Finale (Top 75 out of 418+ teams) at GenAI Hackathon Mumbai.",
  },
  {
    question: "What is SkillSync by Om Dhuri?",
    answer:
      "SkillSync is an AI-powered career management web application built by Om Dhuri with React, Vite, Tailwind CSS, and Recharts. Deployed at skill-sync-ten-ecru.vercel.app, it offers 23+ career path roadmaps, visual analytics, and a resume builder.",
  },
  {
    question: "What technologies does Om Dhuri work with?",
    answer:
      "Om Dhuri builds backends with Python, FastAPI, Flask, MySQL, SQLite, and Supabase, and frontends with React, TypeScript, JavaScript, and Tailwind CSS, alongside Google Gemini API integrations.",
  },
  {
    question: "How can recruiters contact or hire Om Dhuri?",
    answer:
      "Recruiters and teams seeking software engineering or generative AI interns can email Om Dhuri at omdhuri.dev@gmail.com, download his resume directly from this portfolio, or connect via LinkedIn (linkedin.com/in/om-dhuri/) and GitHub (github.com/omdhuri).",
  },
];
