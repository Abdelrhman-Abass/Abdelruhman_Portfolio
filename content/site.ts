import type { IconType } from "react-icons";
import { BsLinkedin, BsMedium } from "react-icons/bs";
import { FaGithubSquare } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

export const links = [
  {
    name: "Home",
    href: "#home",
  },
  {
    name: "About",
    href: "#about",
  },
  {
    name: "Projects",
    href: "#projects",
  },
  {
    name: "Skills",
    href: "#skills",
  },
  {
    name: "Experience",
    href: "#experience",
  },
  {
    name: "Blog",
    href: "/blog",
  },
  {
    name: "Contact",
    href: "#contact",
  },
] as const;

export const profile = {
  name: "Abdelrahman Abass",
  firstName: "Abdelrahman",
  role: "Full-Stack Engineer",
  yearsOfExperience: 3,
  location: "Alexandria, Egypt",
  availability: "Open to relocation and remote",
  portraitAlt:
    "Abdelrahman Abass smiling at the ECPC 2023 finals, wearing a black ACPC t-shirt and a red finalist lanyard, outdoors at night.",
  email: "abdelruhman.abas@gmail.com",
  cvUrl:
    "https://drive.google.com/file/d/1AfZV5FxAeaqHWizVkvo857pSa0xp0XDM/view?usp=sharing",
  mediumUrl: "https://medium.com/@abdelruhman.abas",
  linkedinUrl: "https://www.linkedin.com/in/abdelrahman-abass/",
  githubUrl: "https://github.com/Abdelrhman-Abass",
} as const;

export type Social = {
  label: string;
  href: string;
  icon: IconType;
};

export const socials: Social[] = [
  {
    label: "LinkedIn",
    href: profile.linkedinUrl,
    icon: BsLinkedin,
  },
  {
    label: "GitHub",
    href: profile.githubUrl,
    icon: FaGithubSquare,
  },
  {
    label: "Medium",
    href: profile.mediumUrl,
    icon: BsMedium,
  },
  {
    label: "Email",
    href: `mailto:${profile.email}`,
    icon: MdEmail,
  },
];

export const heroContent = {
  headline: "I build multi-tenant SaaS that holds up in production.",
  subline:
    "Three years of experience across async data pipelines, real-time features and AI integration. I care about systems that stay fast, secure and readable as they grow.",
  badge: profile.availability,
  actions: {
    cv: { label: "Download CV", href: profile.cvUrl },
    blog: { label: "Read my blog", href: "/blog" },
    contact: { label: "Contact me", href: "#contact" },
  },
} as const;

export const aboutContent = {
  paragraphs: [
    "I'm Abdelrahman, a Full-Stack Engineer based in Alexandria, Egypt. I've spent three years building web products end to end, and since November 2025 I've been at Planktor, working on a multi-tenant SaaS platform: an async PDF pipeline that handles documents up to 10,000 pages on Google Cloud Run Jobs, pgvector hybrid search, PostgreSQL Row-Level Security, LiveKit meetings with recording, and LLM features in Python/FastAPI.",
    "Earlier, at IT Legend, I shipped Next.js platforms used by more than 5,000 people, cut page load cost by 95% with code splitting and lazy loading, and built the TypeScript + ShadCN UI component library that made the team 30% faster. I've also led a five-person freelance team through 10+ apps, mentored 150+ students as Technical Head at GDG on Campus Damanhur, and competed as an ICPC regional finalist. I have a BSc in Computer Science from Damanhur University; my graduation project, Rashed, was built by a team of 10 and earned an A+.",
  ],
  proofPoints: [
    { value: "3 yrs", label: "shipping production web apps" },
    { value: "10K", label: "pages per document in the PDF pipeline" },
    { value: "5K+", label: "users on Next.js platforms I built" },
    { value: "150+", label: "developers mentored at GDG Damanhur" },
  ],
} as const;

export const footerContent = {
  tagline: `${profile.name} · ${profile.role}`,
  availability: profile.availability,
  builtWith:
    "Built with React & Next.js (App Router & Server Actions), TypeScript, Tailwind CSS, Framer Motion, React Email & Resend, hosted on Vercel.",
} as const;
