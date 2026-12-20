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
  location: "Cairo, Egypt",
  availability: "Open to relocation and remote",
  portraitAlt:
    "Abdelrahman Abass smiling at the ECPC 2023 finals, wearing a black ACPC t-shirt and a red finalist lanyard, outdoors at night.",
  email: "abdelruhman.abas@gmail.com",
  cvUrl:
    "https://drive.google.com/file/d/1Iko02N9LIHiySBQHjb4YN1YLy-yia22l/view?usp=sharing",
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
    "I'm Abdelrahman, a Full-Stack Engineer based in Cairo, Egypt. My path started with curiosity: I wanted to know how the apps I used every day were built. That led me to Computer Science, where I found that programming is less about writing code and more about understanding problems, designing solutions, and thinking past the obvious one.",
    "Over the past three years I've worked across the stack – interfaces, backend architecture, databases and cloud deployments. I enjoy going beyond making things work: understanding why they work, how they behave under pressure, and what it takes to keep them reliable as they grow.",
    "Competitive programming, including an ICPC regional finalist run, shaped how I approach problems: break them down, understand the constraints, explore approaches, then choose the simplest effective solution. I also enjoy mentoring developers and learning through collaboration – becoming a better engineer is less about collecting technologies and more about developing better ways of thinking.",
  ],
  focusAreas: [
    "Scalable architecture and multi-tenant systems",
    "Real-time and data-intensive applications",
    "AI integration and intelligent software",
    "Performance optimization and clean code",
    "Maintainable systems that can evolve",
  ],
  proofPoints: [
    { value: "3 yrs", label: "building software across the stack" },
    { value: "10+", label: "full-stack apps delivered as tech lead" },
    { value: "150+", label: "developers mentored at GDG Damanhur" },
    { value: "ICPC", label: "regional finalist" },
  ],
} as const;

export const footerContent = {
  tagline: `${profile.name} · ${profile.role}`,
  availability: profile.availability,
  builtWith:
    "Built with React & Next.js (App Router & Server Actions), TypeScript, Tailwind CSS, Framer Motion, React Email & Resend, hosted on Vercel.",
} as const;
