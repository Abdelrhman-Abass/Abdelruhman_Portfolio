"use client";

import Image from "next/image";
import Link from "next/link";
import { BsArrowRight } from "react-icons/bs";
import type { Project } from "@/lib/project-types";

type ProjectCardProps = {
  project: Project;
  variant?: "featured" | "compact";
  reverse?: boolean;
};

export default function ProjectCard({
  project,
  variant = "compact",
  reverse = false,
}: ProjectCardProps) {
  const { slug, title, summary, cover, tags, year, role } = project;
  const href = `/projects/${slug}`;

  if (variant === "featured") {
    return (
      <Link
        href={href}
        aria-label={`${title} – read the case study`}
        className={`group flex flex-col overflow-hidden rounded-2xl border border-black/5 bg-white/70 text-left shadow-sm outline-none transition hover:bg-white focus-visible:ring-2 focus-visible:ring-gray-500 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10 md:flex-row ${
          reverse ? "md:flex-row-reverse" : ""
        }`}
      >
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-gray-900 md:aspect-auto md:w-1/2">
          <Image
            src={cover.src}
            alt={cover.alt}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
        </div>

        <div className="flex flex-1 flex-col p-6 sm:p-8">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-gray-500 dark:text-white/50">
            {year} · {role}
          </p>
          <h3 className="mt-2 text-2xl font-semibold sm:text-3xl">{title}</h3>
          <p className="mt-3 leading-relaxed text-gray-700 dark:text-white/70">
            {summary}
          </p>

          <ul className="mt-4 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full bg-gray-900/90 px-3 py-1 text-[0.7rem] uppercase tracking-wider text-white dark:bg-white/15 dark:text-white/80"
              >
                {tag}
              </li>
            ))}
          </ul>

          <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-gray-900 dark:text-white md:mt-auto">
            Read the case study
            <BsArrowRight
              aria-hidden
              className="transition group-hover:translate-x-1"
            />
          </span>
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={href}
      aria-label={`${title} – read the case study`}
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-black/5 bg-white/70 text-left shadow-sm outline-none transition hover:bg-white focus-visible:ring-2 focus-visible:ring-gray-500 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10"
    >
      <div className="relative aspect-video w-full overflow-hidden bg-gray-900">
        <Image
          src={cover.src}
          alt={cover.alt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-[0.7rem] font-medium uppercase tracking-[0.18em] text-gray-500 dark:text-white/50">
          {year} · {role}
        </p>
        <h3 className="mt-1 text-lg font-semibold">{title}</h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-gray-700 dark:text-white/70">
          {summary}
        </p>
        <ul className="mt-3 flex flex-wrap gap-1.5">
          {tags.slice(0, 3).map((tag) => (
            <li
              key={tag}
              className="rounded-full bg-black/5 px-2 py-0.5 text-[0.65rem] uppercase tracking-wider text-gray-600 dark:bg-white/10 dark:text-white/60"
            >
              {tag}
            </li>
          ))}
        </ul>
      </div>
    </Link>
  );
}
