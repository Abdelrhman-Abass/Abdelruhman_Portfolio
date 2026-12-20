"use client";

import React from "react";
import SectionHeading from "./section-heading";
import { skillGroups } from "@/lib/data";
import { useSectionInView } from "@/lib/hooks";
import { motion } from "framer-motion";
import SkillsConstellation from "./three/skills-constellation";

const fadeInAnimationVariants = {
  initial: {
    opacity: 0,
    y: 40,
  },
  animate: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.05 * index,
    },
  }),
};

export default function Skills() {
  const { ref } = useSectionInView("Skills");

  return (
    <section
      id="skills"
      ref={ref}
      className="mb-28 max-w-[53rem] scroll-mt-28 text-center sm:mb-40"
    >
      <SectionHeading>My skills</SectionHeading>

      <SkillsConstellation groups={skillGroups} />

      <div className="space-y-4 text-left">
        {skillGroups.map((group) => (
          <motion.div
            key={group.name}
            className="rounded-2xl border border-black/5 bg-white/70 p-5 dark:border-white/10 dark:bg-white/5"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-gray-500 dark:text-white/50">
              <span
                aria-hidden
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: group.color }}
              />
              {group.name}
            </h3>
            <ul className="flex flex-wrap gap-2 text-base text-gray-800 dark:text-white/80">
              {group.skills.map((skill, index) => {
                return (
                  <motion.li
                    className="rounded-xl border border-black/10 bg-white px-3 py-2 text-sm dark:border-white/10 dark:bg-white/10"
                    key={skill}
                    variants={fadeInAnimationVariants}
                    initial="initial"
                    whileInView="animate"
                    viewport={{ once: true }}
                    custom={index}
                  >
                    {skill}
                  </motion.li>
                );
              })}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
