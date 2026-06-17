// ============================================================
// PORTFOLIO CONTENT — Edit this ONE file to update everything
// ============================================================
// Sections:
//   1. Types
//   2. Skill icons
//   3. Personal info & social links
//   4. About section (paragraphs, traits, stats)
//   5. Hero tech-stack pills
//   6. Skills
//   7. Projects
//   8. Certifications
//   9. Experience (preserved, hidden from nav)
// ============================================================

import {
  SiReact, SiNextdotjs, SiTypescript, SiTailwindcss, SiRedux, SiFramer,
  SiNodedotjs, SiExpress, SiGraphql, SiPython, SiFastapi,
  SiPostgresql, SiMongodb, SiRedis, SiPrisma, SiDocker,
  SiVercel, SiGit, SiGithubactions, SiLinux,
} from "react-icons/si";
import { FaAws } from "react-icons/fa";
import { TbApi } from "react-icons/tb";
import { Target, Zap, Search, Users } from "lucide-react";
import type { IconType } from "react-icons";
import type { LucideIcon } from "lucide-react";

// ── 1. Types ────────────────────────────────────────────────────

export interface PersonalInfo {
  name: string;
  title: string;
  initials: string;
  location: string;
  email: string;
  github: string;
  linkedin: string;
  twitter?: string;
  bio: string;
  availableFor: string;
}

export interface Skill {
  name: string;
  category: "frontend" | "backend" | "database" | "devops";
  level: number; // 0–100
}

export interface Project {
  id: string;
  title: string;
  description: string;
  tech: string[];
  category: "fullstack" | "frontend" | "backend" | "api";
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  gradient: string;
  /** Optional: path to a project screenshot, e.g. "/projects/devflow.png" */
  imageUrl?: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date: string;
  /**
   * Path to your certificate image.
   * Drop the file in artifacts/portfolio/public/ and set e.g. "/certs/security-plus.png"
   */
  imageUrl?: string;
  credentialUrl?: string;
  category: "cybersecurity" | "cloud" | "development" | "networking";
  gradient: string;
  description: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  companyUrl?: string;
  dateRange: string;
  location: string;
  bullets: string[];
  tech: string[];
  type: "work" | "education";
}

export interface Trait {
  Icon: LucideIcon;
  color: string;
  label: string;
  description: string;
}

export interface Stat {
  value: string;
  label: string;
  gradient: string;
}

export interface SkillIconEntry {
  Icon: IconType;
  color: string;
}

// ── 2. Skill icons ──────────────────────────────────────────────
// Add or change entries here when you update your skills list.

export const skillIconMap: Record<string, SkillIconEntry> = {
  React:            { Icon: SiReact,         color: "#61DAFB" },
  "Next.js":        { Icon: SiNextdotjs,     color: "#A0AEC0" },
  TypeScript:       { Icon: SiTypescript,    color: "#3178C6" },
  "Tailwind CSS":   { Icon: SiTailwindcss,   color: "#06B6D4" },
  Redux:            { Icon: SiRedux,         color: "#764ABC" },
  "Framer Motion":  { Icon: SiFramer,        color: "#8B5CF6" },
  "Node.js":        { Icon: SiNodedotjs,     color: "#339933" },
  Express:          { Icon: SiExpress,       color: "#A0AEC0" },
  "REST APIs":      { Icon: TbApi,           color: "#00C6FF" },
  GraphQL:          { Icon: SiGraphql,       color: "#E10098" },
  Python:           { Icon: SiPython,        color: "#3776AB" },
  FastAPI:          { Icon: SiFastapi,       color: "#009688" },
  PostgreSQL:       { Icon: SiPostgresql,    color: "#4169E1" },
  MongoDB:          { Icon: SiMongodb,       color: "#47A248" },
  Redis:            { Icon: SiRedis,         color: "#FF4438" },
  Prisma:           { Icon: SiPrisma,        color: "#A0AEC0" },
  Docker:           { Icon: SiDocker,        color: "#2496ED" },
  AWS:              { Icon: FaAws,           color: "#FF9900" },
  Vercel:           { Icon: SiVercel,        color: "#A0AEC0" },
  Git:              { Icon: SiGit,           color: "#F05032" },
  "GitHub Actions": { Icon: SiGithubactions, color: "#2088FF" },
  Linux:            { Icon: SiLinux,         color: "#FCC624" },
};

// ── 3. Personal info & social links ─────────────────────────────

export const personalInfo: PersonalInfo = {
  name:         "Alex Rivera",
  title:        "Full-Stack Developer",
  initials:     "AR",
  location:     "San Francisco, CA",
  email:        "alex@example.com",
  github:       "https://github.com/alexrivera",
  linkedin:     "https://linkedin.com/in/alexrivera",
  twitter:      "https://twitter.com/alexrivera",
  bio:          "I build fast, scalable web applications from idea to production. 3+ years shipping products that real users love — with clean code and zero cutting of corners.",
  availableFor: "Full-time roles & Freelance projects",
};

// ── 4. About section ────────────────────────────────────────────

export const about = {
  paragraphs: [
    "I'm not passionate about technology in the abstract — I care about shipping products that real people actually use. The satisfaction of watching a feature you built go from idea to production, and seeing users interact with it, never gets old.",
    "Over the past 3+ years I've worked across the full stack: building performant React frontends, designing RESTful and GraphQL APIs, managing PostgreSQL at scale, and wiring up CI/CD pipelines that make deployments boring in the best possible way.",
    "When I'm not writing code, I'm usually thinking about distributed systems, contributing to open source, or trying to convince my teammates that TypeScript strict mode is actually a gift.",
  ],

  traits: [
    {
      Icon: Target,
      color: "bg-cyan-500/10 text-cyan-500",
      label: "Product mindset",
      description: "I think in users, not just features",
    },
    {
      Icon: Zap,
      color: "bg-violet-500/10 text-violet-500",
      label: "Performance obsessed",
      description: "Every millisecond and every kilobyte matters",
    },
    {
      Icon: Search,
      color: "bg-pink-500/10 text-pink-500",
      label: "Detail oriented",
      description: "Clean code, clean commits, clean documentation",
    },
    {
      Icon: Users,
      color: "bg-blue-500/10 text-blue-500",
      label: "Team fluency",
      description: "Async-first, docs-driven, PR-ready",
    },
  ] satisfies Trait[],

  stats: [
    { value: "3+",  label: "Years of Experience", gradient: "from-cyan-400 to-violet-500"  },
    { value: "10+", label: "Projects Built",       gradient: "from-violet-400 to-pink-500"  },
    { value: "5+",  label: "Happy Clients",        gradient: "from-pink-400 to-orange-500"  },
    { value: "∞",   label: "Problems Solved",      gradient: "from-blue-400 to-cyan-500"    },
  ] satisfies Stat[],
};

// ── 5. Hero tech-stack pills ────────────────────────────────────

export const techStack = [
  "React",
  "TypeScript",
  "Node.js",
  "PostgreSQL",
  "Docker",
  "GraphQL",
];

// ── 6. Skills ───────────────────────────────────────────────────

export const skills: Skill[] = [
  // Frontend
  { name: "React",          category: "frontend", level: 95 },
  { name: "Next.js",        category: "frontend", level: 90 },
  { name: "TypeScript",     category: "frontend", level: 95 },
  { name: "Tailwind CSS",   category: "frontend", level: 90 },
  { name: "Redux",          category: "frontend", level: 80 },
  { name: "Framer Motion",  category: "frontend", level: 75 },
  // Backend
  { name: "Node.js",        category: "backend",  level: 90 },
  { name: "Express",        category: "backend",  level: 88 },
  { name: "REST APIs",      category: "backend",  level: 92 },
  { name: "GraphQL",        category: "backend",  level: 80 },
  { name: "Python",         category: "backend",  level: 75 },
  { name: "FastAPI",        category: "backend",  level: 70 },
  // Database
  { name: "PostgreSQL",     category: "database", level: 88 },
  { name: "MongoDB",        category: "database", level: 82 },
  { name: "Redis",          category: "database", level: 75 },
  { name: "Prisma",         category: "database", level: 85 },
  // DevOps
  { name: "Docker",         category: "devops",   level: 82 },
  { name: "AWS",            category: "devops",   level: 75 },
  { name: "Vercel",         category: "devops",   level: 90 },
  { name: "Git",            category: "devops",   level: 95 },
  { name: "GitHub Actions", category: "devops",   level: 80 },
  { name: "Linux",          category: "devops",   level: 78 },
];

// ── 7. Projects ─────────────────────────────────────────────────
// imageUrl: drop your screenshot in artifacts/portfolio/public/projects/
// e.g. imageUrl: "/projects/devflow.png"

export const projects: Project[] = [
  {
    id:          "devflow",
    title:       "DevFlow",
    description: "Full-stack project management tool for distributed teams. Real-time collaboration, GitHub integration, sprint planning, and automated standup reports.",
    tech:        ["React", "Node.js", "PostgreSQL", "Docker", "WebSocket"],
    category:    "fullstack",
    gradient:    "from-cyan-500 to-blue-600",
    featured:    true,
    liveUrl:     "https://devflow.example.com",
    githubUrl:   "https://github.com/alexrivera/devflow",
    // imageUrl: "/projects/devflow.png",
  },
  {
    id:          "shopsphere",
    title:       "ShopSphere",
    description: "E-commerce platform with real-time inventory tracking, Stripe payments, and an admin dashboard. Handles 10k+ daily transactions with <100ms response times.",
    tech:        ["Next.js", "Stripe", "Redis", "Prisma", "TypeScript"],
    category:    "fullstack",
    gradient:    "from-violet-500 to-pink-500",
    featured:    false,
    liveUrl:     "https://shopsphere.example.com",
    githubUrl:   "https://github.com/alexrivera/shopsphere",
    // imageUrl: "/projects/shopsphere.png",
  },
  {
    id:          "apiforge",
    title:       "APIForge",
    description: "REST API builder and testing platform. Design, mock, and test APIs visually. Generates client SDKs in 8 languages with collaborative team workspaces.",
    tech:        ["Node.js", "Express", "MongoDB", "JWT", "React"],
    category:    "api",
    gradient:    "from-emerald-500 to-cyan-500",
    featured:    false,
    liveUrl:     "https://apiforge.example.com",
    githubUrl:   "https://github.com/alexrivera/apiforge",
    // imageUrl: "/projects/apiforge.png",
  },
  {
    id:          "noteai",
    title:       "NoteAI",
    description: "AI-powered note-taking app with semantic search, automatic tagging, and knowledge graph visualisation. Built with Python/FastAPI and GPT-4 integration.",
    tech:        ["Python", "FastAPI", "OpenAI", "React", "PostgreSQL"],
    category:    "fullstack",
    gradient:    "from-orange-500 to-pink-500",
    featured:    false,
    liveUrl:     "https://noteai.example.com",
    githubUrl:   "https://github.com/alexrivera/noteai",
    // imageUrl: "/projects/noteai.png",
  },
];

// ── 8. Certifications ───────────────────────────────────────────
// imageUrl: drop your certificate image in artifacts/portfolio/public/certs/
// e.g. imageUrl: "/certs/security-plus.png"

export const certifications: Certification[] = [
  {
    id:          "comptia-security-plus",
    name:        "CompTIA Security+",
    issuer:      "CompTIA",
    date:        "2024",
    category:    "cybersecurity",
    gradient:    "from-red-500 to-orange-500",
    description: "Validates baseline cybersecurity skills including network threats, cryptography, identity management, and risk mitigation.",
    credentialUrl: "#",
    // imageUrl: "/certs/security-plus.png",
  },
  {
    id:          "ceh",
    name:        "Certified Ethical Hacker (CEH)",
    issuer:      "EC-Council",
    date:        "2024",
    category:    "cybersecurity",
    gradient:    "from-rose-500 to-pink-600",
    description: "Covers ethical hacking methodologies, penetration testing, vulnerability analysis, and advanced attack techniques.",
    credentialUrl: "#",
    // imageUrl: "/certs/ceh.png",
  },
  {
    id:          "google-cybersecurity",
    name:        "Google Cybersecurity Certificate",
    issuer:      "Google / Coursera",
    date:        "2023",
    category:    "cybersecurity",
    gradient:    "from-cyan-500 to-blue-600",
    description: "Hands-on training in incident response, Python scripting for security, Linux, SQL, SIEM tools, and threat detection.",
    credentialUrl: "#",
    // imageUrl: "/certs/google-cybersecurity.png",
  },
  {
    id:          "aws-cloud-practitioner",
    name:        "AWS Cloud Practitioner",
    issuer:      "Amazon Web Services",
    date:        "2023",
    category:    "cloud",
    gradient:    "from-orange-400 to-amber-500",
    description: "Foundational understanding of AWS cloud infrastructure, core services, security best practices, and cloud economics.",
    credentialUrl: "#",
    // imageUrl: "/certs/aws-practitioner.png",
  },
  {
    id:          "comptia-network-plus",
    name:        "CompTIA Network+",
    issuer:      "CompTIA",
    date:        "2023",
    category:    "networking",
    gradient:    "from-violet-500 to-purple-600",
    description: "Covers networking concepts, infrastructure, operations, security, and troubleshooting in enterprise environments.",
    credentialUrl: "#",
    // imageUrl: "/certs/network-plus.png",
  },
  {
    id:          "python-everybody",
    name:        "Python for Everybody",
    issuer:      "University of Michigan",
    date:        "2023",
    category:    "development",
    gradient:    "from-emerald-500 to-teal-600",
    description: "Full specialisation covering Python fundamentals, data structures, web scraping, databases, and data visualisation.",
    credentialUrl: "#",
    // imageUrl: "/certs/python-everybody.png",
  },
];

// ── 9. Experience ───────────────────────────────────────────────
// Hidden from the nav (fresher — no professional experience yet).
// Keep the data here so you can re-enable the section later.

export const experiences: Experience[] = [
  {
    id:        "techcorp",
    role:      "Full-Stack Developer",
    company:   "TechCorp",
    companyUrl:"https://techcorp.example.com",
    dateRange: "2023 – Present",
    location:  "San Francisco, CA",
    bullets: [
      "Built microservices handling 100k+ daily requests with 99.9% uptime",
      "Reduced page load time 60% via code splitting and CDN optimisation",
      "Led REST → GraphQL migration reducing over-fetching by 40%",
      "Mentored junior developers and established frontend architecture standards",
    ],
    tech: ["React", "TypeScript", "GraphQL", "Node.js", "AWS", "Docker"],
    type: "work",
  },
  {
    id:        "startupxyz",
    role:      "Frontend Developer",
    company:   "StartupXYZ",
    companyUrl:"https://startupxyz.example.com",
    dateRange: "2021 – 2023",
    location:  "Remote",
    bullets: [
      "Developed customer dashboard used by 5,000+ active daily users",
      "Implemented CI/CD reducing deploy time from 45 minutes to 8 minutes",
      "Mentored 2 junior developers with weekly code reviews",
      "Integrated Stripe, Twilio, and Segment into core product",
    ],
    tech: ["React", "Redux", "TypeScript", "Node.js", "PostgreSQL"],
    type: "work",
  },
  {
    id:        "ucberkeley",
    role:      "B.S. Computer Science",
    company:   "UC Berkeley",
    dateRange: "2018 – 2022",
    location:  "Berkeley, CA",
    bullets:   ["Focus: Distributed Systems and HCI", "Dean's List 3×"],
    tech:      [],
    type:      "education",
  },
];
