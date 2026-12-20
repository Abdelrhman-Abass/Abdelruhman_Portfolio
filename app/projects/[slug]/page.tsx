import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BsArrowLeft, BsArrowRight, BsGithub } from "react-icons/bs";
import { FaExternalLinkAlt } from "react-icons/fa";
import ProjectGallery from "@/components/project-gallery";
import ProjectStatusBadge from "@/components/project-status";
import { getAllProjects, getProjectBySlug } from "@/lib/projects";

type ProjectPageProps = {
  params: { slug: string };
};

export function generateStaticParams() {
  return getAllProjects().map((project) => ({ slug: project.slug }));
}

export function generateMetadata({
  params,
}: ProjectPageProps): Metadata {
  const project = getProjectBySlug(params.slug);

  if (!project) {
    return {};
  }

  return {
    title: project.title,
    description: project.summary,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: project.title,
      description: project.summary,
      type: "article",
      images: [
        {
          url: `/og/projects/${project.slug}.png`,
          width: 1200,
          height: 630,
          alt: `${project.title} – ${project.role}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.summary,
      images: [`/og/projects/${project.slug}.png`],
    },
  };
}

export default function ProjectPage({ params }: ProjectPageProps) {
  const project = getProjectBySlug(params.slug);

  if (!project) {
    notFound();
  }

  const projects = getAllProjects();
  const currentIndex = projects.findIndex((item) => item.slug === project.slug);
  const nextProject =
    projects.length > 1
      ? projects[(currentIndex + 1) % projects.length]
      : undefined;

  const galleryImages = [project.cover, ...project.screenshots];

  return (
    <main id="main" tabIndex={-1} className="mx-auto w-full max-w-[52rem] px-4 pb-28">
      <Link
        href="/#projects"
        className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 outline-none transition hover:text-gray-950 focus-visible:ring-2 focus-visible:ring-gray-500 dark:text-white/60 dark:hover:text-white"
      >
        <BsArrowLeft aria-hidden />
        Back to projects
      </Link>

      <header className="mt-6">
        <div className="flex flex-wrap items-center gap-3">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-gray-500 dark:text-white/50">
            {project.year} · {project.role}
          </p>
          {project.status && <ProjectStatusBadge status={project.status} />}
        </div>
        <h1 className="mt-2 text-3xl font-bold sm:text-5xl">{project.title}</h1>
        <p className="mt-4 text-lg leading-relaxed text-gray-700 dark:text-white/70">
          {project.summary}
        </p>

        {(project.links.github || project.links.live) && (
          <div className="mt-5 flex flex-wrap gap-3">
            {project.links.github && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-2 text-sm font-medium outline-none transition hover:bg-gray-50 focus-visible:ring-2 focus-visible:ring-gray-500 dark:border-white/15 dark:bg-white/10 dark:hover:bg-white/20"
              >
                <BsGithub aria-hidden />
                GitHub
              </a>
            )}
            {project.links.live && (
              <a
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gray-900 px-4 py-2 text-sm font-medium text-white outline-none transition hover:bg-gray-950 focus-visible:ring-2 focus-visible:ring-gray-500 dark:bg-white dark:text-gray-900"
              >
                <FaExternalLinkAlt aria-hidden className="text-xs" />
                Live site
              </a>
            )}
          </div>
        )}

        {project.note && (
          <p className="mt-5 rounded-xl border border-amber-500/20 bg-amber-500/10 px-4 py-3 text-sm text-amber-800 dark:text-amber-200">
            {project.note}
          </p>
        )}
      </header>

      <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-black/5 bg-gray-900 dark:border-white/10">
        <Image
          src={project.cover.src}
          alt={project.cover.alt}
          fill
          priority
          sizes="(max-width: 768px) 100vw, 832px"
          className={
            project.coverFit === "contain" ? "object-contain p-6" : "object-cover"
          }
        />
      </div>

      {project.description && (
        <section aria-labelledby="overview-heading" className="mt-10">
          <h2
            id="overview-heading"
            className="text-xl font-semibold sm:text-2xl"
          >
            Overview
          </h2>
          <p className="mt-3 leading-relaxed text-gray-700 dark:text-white/70">
            {project.description}
          </p>
        </section>
      )}

      {project.features && project.features.length > 0 && (
        <section aria-labelledby="features-heading" className="mt-10">
          <h2
            id="features-heading"
            className="text-xl font-semibold sm:text-2xl"
          >
            Features
          </h2>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {project.features.map((feature) => (
              <li
                key={feature}
                className="flex gap-2 rounded-xl border border-black/5 bg-white/70 p-3 text-sm leading-relaxed text-gray-700 dark:border-white/10 dark:bg-white/5 dark:text-white/70"
              >
                <span
                  aria-hidden
                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gray-400 dark:bg-white/40"
                />
                {feature}
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        <section
          aria-labelledby="problem-heading"
          className="rounded-2xl border border-black/5 bg-white/70 p-5 dark:border-white/10 dark:bg-white/5"
        >
          <h2 id="problem-heading" className="text-lg font-semibold">
            Problem
          </h2>
          <p className="mt-2 leading-relaxed text-gray-700 dark:text-white/70">
            {project.problem ?? project.summary}
          </p>
        </section>

        <section
          aria-labelledby="role-heading"
          className="rounded-2xl border border-black/5 bg-white/70 p-5 dark:border-white/10 dark:bg-white/5"
        >
          <h2 id="role-heading" className="text-lg font-semibold">
            Role
          </h2>
          <p className="mt-2 leading-relaxed text-gray-700 dark:text-white/70">
            {project.role} in {project.year}.
          </p>
        </section>

        <section
          aria-labelledby="stack-heading"
          className="rounded-2xl border border-black/5 bg-white/70 p-5 dark:border-white/10 dark:bg-white/5"
        >
          <h2 id="stack-heading" className="text-lg font-semibold">
            Stack
          </h2>
          <ul className="mt-3 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-black/10 bg-white px-3 py-1 text-xs font-medium text-gray-700 dark:border-white/10 dark:bg-white/10 dark:text-white/70"
              >
                {tech}
              </li>
            ))}
          </ul>
        </section>

        <section
          aria-labelledby="result-heading"
          className="rounded-2xl border border-black/5 bg-white/70 p-5 dark:border-white/10 dark:bg-white/5"
        >
          <h2 id="result-heading" className="text-lg font-semibold">
            Result
          </h2>
          <p className="mt-2 leading-relaxed text-gray-700 dark:text-white/70">
            {project.result ?? project.summary}
          </p>
        </section>
      </div>

      {project.contributions && project.contributions.length > 0 && (
        <section aria-labelledby="contributions-heading" className="mt-10">
          <h2
            id="contributions-heading"
            className="text-xl font-semibold sm:text-2xl"
          >
            My contributions
          </h2>
          <ul className="mt-4 space-y-2">
            {project.contributions.map((contribution) => (
              <li
                key={contribution}
                className="flex gap-3 text-sm leading-relaxed text-gray-700 dark:text-white/70"
              >
                <span
                  aria-hidden
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gray-400 dark:bg-white/40"
                />
                {contribution}
              </li>
            ))}
          </ul>
        </section>
      )}

      <section aria-labelledby="gallery-heading" className="mt-12">
        <h2 id="gallery-heading" className="mb-4 text-xl font-semibold">
          Gallery
        </h2>
        <ProjectGallery images={galleryImages} />
      </section>

      {nextProject && (
        <nav
          aria-label="Next project"
          className="mt-14 border-t border-black/10 pt-6 dark:border-white/10"
        >
          <Link
            href={`/projects/${nextProject.slug}`}
            className="group inline-flex items-center gap-2 text-sm font-medium text-gray-700 outline-none transition hover:text-gray-950 focus-visible:ring-2 focus-visible:ring-gray-500 dark:text-white/70 dark:hover:text-white"
          >
            Next project: {nextProject.title}
            <BsArrowRight
              aria-hidden
              className="transition group-hover:translate-x-1"
            />
          </Link>
        </nav>
      )}
    </main>
  );
}
