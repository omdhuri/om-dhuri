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
  role: "Full-Stack & Generative AI Developer",
  email: "omdhuri.dev@gmail.com",
  location: "Kalyan, Maharashtra, India",
  college: "Datta Meghe College of Engineering (DMCE), Navi Mumbai",
  university: "University of Mumbai",
  graduationYear: "2028",
  cgpa: "8.25/10",
  canonicalBio:
    "Om Dhuri is a 3rd-year Computer Engineering student at Datta Meghe College of Engineering (DMCE), Navi Mumbai (8.25 CGPA), building full-stack web apps and practical AI products with React, Node.js, and FastAPI.",
  portrait: "/images/portrait-720.webp",
  portraitSrcSet:
    "/images/portrait-480.webp 480w, /images/portrait-720.webp 720w, /images/portrait-960.webp 960w",
  portraitAlt:
    "Om Dhuri, Computer Engineering student and full-stack software developer from DMCE, Navi Mumbai",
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
  "C / C++",
  "JavaScript",
  "React",
  "Node.js",
  "Express.js",
  "FastAPI",
  "Flask",
  "Tailwind CSS",
  "MongoDB",
  "MySQL",
  "Supabase",
] as const;

export const PROJECTS: ProjectItem[] = [
  {
    num: "01",
    slug: "finshield",
    title: "FinShield",
    tags: ["AI / ML", "Fraud Intelligence", "Audit Queue", "Sandbox"],
    desc: "Machine-learning fraud intelligence platform built with a 2,000-transaction audit queue and an interactive testing sandbox.",
    proof: "1st Runner-Up (AI/ML Track) — QuantumHack Supernova 2.0, Dec 2026",
    visual: "bg-ink",
    liveUrl: "https://finsheild.vercel.app/",
    repoUrl: "https://github.com/hmcommits/finsheild",
  },
  {
    num: "02",
    slug: "charisma-ai",
    title: "CharismaAI",
    tags: ["Python", "FastAPI", "JavaScript", "Multimodal AI"],
    desc: "AI interview performance coach with in-browser video recording and FastAPI endpoints returning structured, real-time feedback.",
    proof: "Team Leader & Grand Finalist (Top 75 / 418+ teams) — GenAI Hackathon Mumbai 2025",
    visual: "bg-white",
    liveUrl: null,
    repoUrl: "https://github.com/omdhuri/CharismaAI-ML-Mumbai",
  },
  {
    num: "03",
    slug: "skillsync",
    title: "SkillSync",
    tags: ["React", "Vite", "Tailwind CSS", "Recharts"],
    desc: "Career management platform combining 23+ interactive career roadmaps, a resume builder, and Recharts visual analytics.",
    proof: "Live full-stack career tool for students and early-career developers",
    visual: "bg-white",
    liveUrl: "https://skill-sync-ten-ecru.vercel.app/",
    repoUrl: "https://github.com/omdhuri/SkillSync",
  },
  {
    num: "04",
    slug: "event-decor-website",
    title: "Event Decor Business Website",
    tags: ["React", "JavaScript", "Responsive UI", "Local SEO"],
    desc: "Responsive client website for Shree Swami Samarth Events, engineered with clean site architecture for Google search discovery.",
    proof: "Shipped freelance build — live and ranking on Google Search",
    visual: "bg-ink",
    liveUrl: "https://shreeswamisamarth-events.vercel.app/",
    repoUrl: "https://github.com/omdhuri/Event-Management-SSS",
  },
  {
    num: "05",
    slug: "smart-cafe-system",
    title: "Smart Café Ordering System",
    tags: ["Python", "Flask", "React", "REST APIs"],
    desc: "QR-code table ordering workflow paired with Flask CRUD REST APIs, session handling, and a live kitchen order dashboard.",
    proof: "End-to-end customer ordering and kitchen status tracking",
    visual: "bg-ink",
    liveUrl: null,
    repoUrl: "https://github.com/omdhuri/smart-table-order",
  },
  {
    num: "06",
    slug: "tripgenie",
    title: "TripGenie",
    tags: ["React", "FastAPI", "Python"],
    desc: "Personalized travel itinerary planner generating tailored trip plans from mood, preferences, and budget constraints.",
    proof: "Built in a 12-hour sprint as Team Leader — VEGA Hackathon, Feb 2026",
    visual: "bg-white",
    liveUrl: null,
    repoUrl: "https://github.com/omdhuri/Vega-Hackathon",
  },
];

export const SKILLS_MATRIX = [
  {
    category: "Languages & Core CS",
    items: "Python, C/C++, JavaScript, HTML/CSS; DSA, DBMS, Operating Systems, OOP, Computer Networks",
    appliedIn: "B.E. Computer Engineering (DMCE) & Backend Systems",
  },
  {
    category: "Web & Backend",
    items: "React, Vite, Tailwind CSS, Node.js, Express.js, FastAPI, Flask, REST APIs",
    appliedIn: "CharismaAI, SkillSync, Smart Café, TripGenie",
  },
  {
    category: "Databases & Tools",
    items: "MongoDB, MySQL, Supabase, Git/GitHub, Postman, VS Code, Figma",
    appliedIn: "Production deployments, API testing & UI handoff",
  },
  {
    category: "Hackathons & Campus",
    items:
      "QuantumHack Supernova 2.0 (1st Runner-Up, Dec 2026); GenAI Hackathon Mumbai (Top 75 / 418+); VEGA Hackathon Team Lead; CSI DMCE Media Team",
    appliedIn: "FinShield, CharismaAI, TripGenie",
  },
  {
    category: "Certifications",
    items:
      "Oracle Cloud Infrastructure 2025 Certified Generative AI Professional (Oct 2025); OCI 2025 Certified AI Foundations Associate (Sep 2025)",
    appliedIn: "Oracle University",
  },
] as const;

export const FAQS: FaqItem[] = [
  {
    question: "Who is Om Dhuri?",
    answer:
      "Om Dhuri (Om Rajan Dhuri) is a 3rd-year Computer Engineering student at Datta Meghe College of Engineering (DMCE), Airoli, Navi Mumbai (University of Mumbai, Class of 2028, 8.25 CGPA), based in Kalyan, Maharashtra. He builds and deploys full-stack web applications and AI/ML products.",
  },
  {
    question: "What has Om Dhuri won or built at hackathons?",
    answer:
      "Om Dhuri placed 1st Runner-Up in the AI/ML track at QuantumHack Supernova 2.0 (Dec 2026) with FinShield, led his team to the Grand Finale (Top 75 out of 418+ teams) at Google's GenAI Hackathon Mumbai 2025 with CharismaAI, and served as Team Leader at VEGA Hackathon (Feb 2026) building TripGenie in 12 hours.",
  },
  {
    question: "What is FinShield built by Om Dhuri?",
    answer:
      "FinShield is an ML fraud intelligence platform built for QuantumHack Supernova 2.0, featuring a 2,000-transaction audit queue and an interactive testing sandbox. It is deployed live at finsheild.vercel.app with source code on GitHub.",
  },
  {
    question: "What full-stack and freelance projects has Om Dhuri shipped?",
    answer:
      "Alongside FinShield and CharismaAI, Om Dhuri built SkillSync (a career management platform with 23+ roadmaps, resume builder, and Recharts analytics), an SEO-ranked freelance website for Shree Swami Samarth Events, a QR-based Smart Café Ordering System (Flask + React), and TripGenie.",
  },
  {
    question: "What technologies and certifications does Om Dhuri hold?",
    answer:
      "Om Dhuri works across Python, C/C++, JavaScript, React, Vite, Tailwind CSS, Node.js, Express.js, FastAPI, Flask, MongoDB, MySQL, and Supabase. He also holds two Oracle University credentials: Oracle Cloud Infrastructure 2025 Certified Generative AI Professional (Oct 2025) and OCI 2025 Certified AI Foundations Associate (Sep 2025).",
  },
  {
    question: "What roles is Om Dhuri seeking and how can teams reach him?",
    answer:
      "Om Dhuri is seeking Backend and Full-Stack engineering internships, and also takes on select freelance web builds. Recruiters and teams can email omdhuri.dev@gmail.com, download his resume directly from this site, or connect via GitHub (github.com/omdhuri) and LinkedIn (linkedin.com/in/om-dhuri/).",
  },
];
