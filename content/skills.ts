export type SkillGroup = {
  name: string;
  color: string;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    name: "Frontend",
    color: "#8b5cf6",
    skills: [
      "Next.js",
      "React.js",
      "TypeScript",
      "JavaScript (ES6+)",
      "Tailwind CSS",
      "ShadCN UI",
      "Framer Motion",
      "Redux",
      "Zustand",
      "React Query",
      "HTML5",
      "CSS3",
    ],
  },
  {
    name: "Backend",
    color: "#06b6d4",
    skills: [
      "Node.js",
      "NestJS",
      "Express.js",
      "FastAPI",
      "Python",
      "Prisma",
      "REST APIs",
      "LiveKit",
    ],
  },
  {
    name: "Data",
    color: "#f59e0b",
    skills: ["PostgreSQL", "pgvector", "MongoDB", "Redis", "SQL"],
  },
  {
    name: "Cloud & DevOps",
    color: "#10b981",
    skills: [
      "Google Cloud Platform",
      "Cloud Run",
      "Cloud SQL",
      "Docker",
      "CI/CD",
      "Git / GitHub",
      "Vercel",
    ],
  },
  {
    name: "AI",
    color: "#ec4899",
    skills: [
      "LLM integration",
      "Hybrid search (pgvector)",
      "Hugging Face",
      "BERT",
    ],
  },
];

export const skillsData = skillGroups.flatMap((group) => group.skills);
