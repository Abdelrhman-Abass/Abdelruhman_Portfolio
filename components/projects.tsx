"use client";

import { useMemo, useState } from "react";
import clsx from "clsx";
import { AnimatePresence, motion } from "framer-motion";
import SectionHeading from "./section-heading";
import ProjectCard from "./project";
import { useSectionInView } from "@/lib/hooks";
import type { Project } from "@/lib/project-types";

type ProjectsProps = {
  projects: Project[];
};

export default function Projects({ projects }: ProjectsProps) {
  const { ref } = useSectionInView("Projects", 0.5);
  const [activeTag, setActiveTag] = useState("All");

  const tags = useMemo(
    () => [
      "All",
      ...Array.from(new Set(projects.flatMap((project) => project.tags))).sort(),
    ],
    [projects]
  );

  const filtered =
    activeTag === "All"
      ? projects
      : projects.filter((project) => project.tags.includes(activeTag));

  const featured = filtered.filter((project) => project.featured);
  const rest = filtered.filter((project) => !project.featured);

  return (
    <section
      ref={ref}
      id="projects"
      className="mb-28 max-w-[56rem] scroll-mt-28"
    >
      <SectionHeading>Projects</SectionHeading>

      <div
        role="group"
        aria-label="Filter projects by tag"
        className="mb-8 flex flex-wrap justify-center gap-2"
      >
        {tags.map((tag) => (
          <button
            key={tag}
            type="button"
            onClick={() => setActiveTag(tag)}
            aria-pressed={activeTag === tag}
            className={clsx(
              "rounded-full border px-3 py-1.5 text-xs font-medium outline-none transition focus-visible:ring-2 focus-visible:ring-gray-500",
              activeTag === tag
                ? "border-gray-900 bg-gray-900 text-white dark:border-white dark:bg-white dark:text-gray-900"
                : "border-black/10 bg-white/70 text-gray-700 hover:bg-white dark:border-white/15 dark:bg-white/5 dark:text-white/70 dark:hover:bg-white/10"
            )}
          >
            {tag}
          </button>
        ))}
      </div>

      <p aria-live="polite" className="sr-only">
        {filtered.length} project{filtered.length === 1 ? "" : "s"} shown
      </p>

      {featured.length > 0 && (
        <h3 className="sr-only">Featured projects</h3>
      )}
      <motion.div layout className="space-y-6">
        <AnimatePresence mode="popLayout">
          {featured.map((project, index) => (
            <motion.div
              key={project.slug}
              layout
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.35 }}
            >
              <ProjectCard
                project={project}
                variant="featured"
                reverse={index % 2 === 1}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {rest.length > 0 && (
        <div className="mt-12">
          <h3 className="mb-4 text-xl font-semibold">More projects</h3>
          <motion.div
            layout
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {rest.map((project) => (
                <motion.div
                  key={project.slug}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.25 }}
                >
                  <ProjectCard project={project} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      )}
    </section>
  );
}
