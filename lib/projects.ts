import fs from "node:fs";
import path from "node:path";
import type { Project } from "./project-types";

const projectsDirectory = path.join(process.cwd(), "content", "projects");

function assertProject(project: Project, file: string) {
  const required = ["slug", "title", "summary", "role", "year"] as const;

  for (const key of required) {
    if (!project[key]) {
      throw new Error(`[projects] ${file} is missing "${key}"`);
    }
  }

  if (!project.cover?.src || !project.cover?.alt) {
    throw new Error(`[projects] ${file} needs a cover with src and alt`);
  }

  if (
    !Array.isArray(project.stack) ||
    !Array.isArray(project.tags) ||
    !Array.isArray(project.screenshots)
  ) {
    throw new Error(
      `[projects] ${file} needs stack, tags and screenshots arrays`
    );
  }
}

function readProjects(): Project[] {
  if (!fs.existsSync(projectsDirectory)) {
    return [];
  }

  const projects = fs
    .readdirSync(projectsDirectory)
    .filter((file) => file.endsWith(".json"))
    .map((file) => {
      const raw = fs.readFileSync(path.join(projectsDirectory, file), "utf8");
      const project = JSON.parse(raw) as Project;
      assertProject(project, file);
      return project;
    })
    .sort((a, b) => a.order - b.order);

  const slugs = new Set(projects.map((project) => project.slug));
  if (slugs.size !== projects.length) {
    throw new Error("[projects] every project needs a unique slug");
  }

  return projects;
}

export function getAllProjects(): Project[] {
  return readProjects();
}

export function getFeaturedProjects(): Project[] {
  return getAllProjects().filter((project) => project.featured);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return getAllProjects().find((project) => project.slug === slug);
}

export function getAllProjectTags(): string[] {
  return Array.from(
    new Set(getAllProjects().flatMap((project) => project.tags))
  ).sort();
}
