export type ProjectImage = {
  src: string;
  alt: string;
};

export type ProjectLinks = {
  live?: string;
  github?: string;
};

export type ProjectStatus = "Live" | "Pilot" | "Private" | "In development";

export type Project = {
  slug: string;
  title: string;
  summary: string;
  role: string;
  year: string;
  status?: ProjectStatus;
  stack: string[];
  tags: string[];
  featured: boolean;
  order: number;
  cover: ProjectImage;
  coverFit?: "cover" | "contain";
  screenshots: ProjectImage[];
  links: ProjectLinks;
  note?: string;
  description?: string;
  problem?: string;
  result?: string;
  features?: string[];
  contributions?: string[];
};
