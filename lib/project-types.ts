export type ProjectImage = {
  src: string;
  alt: string;
};

export type ProjectLinks = {
  live?: string;
  github?: string;
};

export type Project = {
  slug: string;
  title: string;
  summary: string;
  role: string;
  year: string;
  stack: string[];
  tags: string[];
  featured: boolean;
  order: number;
  cover: ProjectImage;
  screenshots: ProjectImage[];
  links: ProjectLinks;
  description?: string;
  problem?: string;
  result?: string;
};
