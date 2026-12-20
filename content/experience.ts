import React from "react";
import { CgWorkAlt } from "react-icons/cg";
import { FcMindMap } from "react-icons/fc";
import { LuGraduationCap } from "react-icons/lu";
import { PiCertificateBold } from "react-icons/pi";
import { SiGreatlearning } from "react-icons/si";

export type Experience = {
  title: string;
  company: string;
  location: string;
  description: string;
  date: string;
  icon: React.ReactElement;
};

// The timeline is decorative on this page: the text already says everything.
const decorativeIcon = (icon: React.ReactElement) =>
  React.createElement("span", { "aria-hidden": true }, icon);

export const experiencesData: Experience[] = [
  {
    title: "Full-Stack Engineer",
    company: "Planktor",
    location: "Remote",
    description:
      "Building a multi-tenant SaaS platform. Shipped an async PDF pipeline that processes documents up to 10,000 pages on Google Cloud Run Jobs, pgvector hybrid search, PostgreSQL Row-Level Security for tenant isolation, LiveKit meetings with recording, and LLM features in Python/FastAPI.",
    icon: decorativeIcon(React.createElement(CgWorkAlt)),
    date: "Nov 2025 – Present",
  },
  {
    title: "Front-End Developer",
    company: "IT Legend",
    location: "Remote, Egypt",
    description:
      "Built and optimized 3+ enterprise Next.js platforms, improving performance by 95% through code splitting and lazy loading. Created a TypeScript + ShadCN UI component library that cut development time by 30%.",
    icon: decorativeIcon(React.createElement(CgWorkAlt)),
    date: "Aug 2024 – Apr 2025",
  },
  {
    title: "Tech Lead & Full-Stack Developer",
    company: "Freelance",
    location: "Remote",
    description:
      "Led a team of 5 developers and delivered 10+ full-stack applications. Integrated Stripe, Paymob and PayPal for payments and ran agile delivery with CI/CD.",
    icon: decorativeIcon(React.createElement(CgWorkAlt)),
    date: "Jan 2024 – Present",
  },
  {
    title: "Technical Head",
    company: "GDG on Campus Damanhur",
    location: "Egypt",
    description:
      "Mentored 150+ students in front-end development and ran workshops on React, Next.js and performance optimization.",
    icon: decorativeIcon(React.createElement(SiGreatlearning)),
    date: "Sep 2023 – Nov 2025",
  },
  {
    title: "React Web Developer Intern",
    company: "DEPI",
    location: "Remote, Egypt",
    description:
      "Delivered 4+ responsive web apps with REST APIs using React.js and Node.js. Built reusable UI with React Hook Form and TanStack Table in agile sprints.",
    icon: decorativeIcon(React.createElement(PiCertificateBold)),
    date: "Apr 2024 – Oct 2024",
  },
  {
    title: "ICPC Regional Finalist",
    company: "ICPC",
    location: "Egypt",
    description:
      "Reached the ICPC regional finals, sharpening algorithms, problem solving and teamwork through competitive programming.",
    icon: decorativeIcon(React.createElement(FcMindMap)),
    date: "2023",
  },
  {
    title: "Web Developer Intern",
    company: "ITI",
    location: "Egypt",
    description:
      "Intensive front-end training in HTML, CSS, JavaScript, Bootstrap and React.js, with hands-on UI projects.",
    icon: decorativeIcon(React.createElement(PiCertificateBold)),
    date: "2023",
  },
  {
    title: "BSc in Computer Science",
    company: "Damanhur University",
    location: "Damanhur, Egypt",
    description:
      "Bachelor's degree in Computer Science, graduated in 2025 with a GPA of 3.2/4.0. Capstone project Rashed, an AI fake-news detector, was built with a team of 10 and graded A+.",
    icon: decorativeIcon(React.createElement(LuGraduationCap)),
    date: "2021 – 2025",
  },
];
