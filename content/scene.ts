export type SceneFormation =
  | "sphere"
  | "spiral"
  | "torus"
  | "grid"
  | "wave"
  | "ring";

export type SceneSectionId =
  | "home"
  | "about"
  | "skills"
  | "projects"
  | "blog"
  | "contact";

export type SceneSection = {
  id: SceneSectionId;
  label: string;
  accent: string;
  formation: SceneFormation;
};

export const sceneSections: SceneSection[] = [
  { id: "home", label: "Hero", accent: "#8b5cf6", formation: "sphere" },
  { id: "about", label: "About", accent: "#ec4899", formation: "spiral" },
  { id: "skills", label: "Skills", accent: "#6366f1", formation: "torus" },
  { id: "projects", label: "Projects", accent: "#06b6d4", formation: "grid" },
  { id: "blog", label: "Blog", accent: "#f59e0b", formation: "wave" },
  { id: "contact", label: "Contact", accent: "#10b981", formation: "ring" },
];
