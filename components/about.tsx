"use client";

import React from "react";
import SectionHeading from "./section-heading";
import { motion } from "framer-motion";
import { useSectionInView } from "@/lib/hooks";
import { aboutContent, profile } from "@/lib/data";

export default function About() {
  const { ref } = useSectionInView("About");

  return (
    <motion.section
      ref={ref}
      className="mb-20 max-w-[45rem] scroll-mt-28 text-center leading-8 sm:mb-28"
      initial={{ opacity: 0, y: 100, translateX: -50 }}
      animate={{ opacity: 1, y: 0, translateX: 0 }}
      transition={{ delay: 0.675 }}
      id="about"
    >
      <SectionHeading>About me</SectionHeading>

      {aboutContent.paragraphs.map((paragraph) => (
        <p key={paragraph.slice(0, 40)} className="mb-3">
          {paragraph}
        </p>
      ))}

      <div className="mt-6 rounded-2xl border border-black/5 bg-white/60 p-5 text-left dark:border-white/10 dark:bg-white/5">
        <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gray-500 dark:text-white/50">
          What I like working on
        </h3>
        <ul className="mt-3 grid list-none gap-2 sm:grid-cols-2">
          {aboutContent.focusAreas.map((area) => (
            <li
              key={area}
              className="flex gap-2 text-sm leading-6 text-gray-700 dark:text-white/70"
            >
              <span
                aria-hidden
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gray-400 dark:bg-white/40"
              />
              {area}
            </li>
          ))}
        </ul>
      </div>

      <ul className="mt-6 grid list-none grid-cols-2 gap-3 text-left sm:grid-cols-4">
        {aboutContent.proofPoints.map((point) => (
          <li
            key={point.label}
            className="rounded-xl border border-black/5 bg-white/70 p-4 dark:border-white/10 dark:bg-white/5"
          >
            <span className="block text-2xl font-bold text-gray-900 dark:text-white">
              {point.value}
            </span>
            <span className="mt-1 block text-xs leading-5 text-gray-600 dark:text-white/60">
              {point.label}
            </span>
          </li>
        ))}
      </ul>

      <p className="mt-6 text-sm text-gray-600 dark:text-white/60">
        Based in {profile.location}. {profile.availability}.
      </p>
    </motion.section>
  );
}
