export type SkillGroup = {
  name: string;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    name: "Frontend",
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
    skills: ["PostgreSQL", "pgvector", "MongoDB", "Redis", "SQL"],
  },
  {
    name: "Cloud & DevOps",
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
    skills: [
      "LLM integration",
      "Hybrid search (pgvector)",
      "Hugging Face",
      "BERT",
    ],
  },
];

export const skillsData = skillGroups.flatMap((group) => group.skills);
