"use client";

import { useRef } from "react";
import { projectsData } from "@/lib/data";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";

type ProjectProps = (typeof projectsData)[number];

export default function Project({
  title,
  description,
  tags,
  imageUrl,
  imageAlt,
  href,
}: ProjectProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["0 1", "1.33 1"],
  });
  const scaleProgress = useTransform(scrollYProgress, [0, 1], [0.8, 1]);

  return (
    <motion.article
      ref={ref}
      style={{ scale: scaleProgress }}
      className="group mb-3 last:mb-0 sm:mb-8"
    >
      <Link
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${title} – opens in a new tab`}
        className="relative block max-w-[42rem] overflow-hidden rounded-lg border border-black/5 bg-gray-100 outline-none transition hover:bg-gray-200 focus-visible:ring-2 focus-visible:ring-gray-500 sm:h-[20rem] sm:pr-8 sm:group-even:pl-8 dark:bg-white/10 dark:text-white dark:hover:bg-white/20"
      >
        <Image
          src={imageUrl}
          alt={imageAlt}
          quality={95}
          sizes="(max-width: 640px) 100vw, 452px"
          className="w-full rounded-t-lg shadow-2xl transition group-hover:scale-[1.04] sm:absolute sm:-right-40 sm:top-8 sm:w-[28.25rem] sm:group-hover:-translate-x-3 sm:group-hover:translate-y-3 sm:group-hover:-rotate-2 sm:group-even:-left-40 sm:group-even:right-[initial] sm:group-even:group-hover:translate-x-3 sm:group-even:group-hover:translate-y-3 sm:group-even:group-hover:rotate-2"
        />

        <div className="flex h-full flex-col px-5 pb-7 pt-4 sm:max-w-[50%] sm:pl-10 sm:pr-2 sm:pt-5 sm:group-even:ml-[18rem]">
          <h3 className="text-2xl font-semibold">{title}</h3>
          <p className="mt-2 leading-relaxed text-gray-700 dark:text-white/70">
            {description}
          </p>
          <ul className="mt-4 flex flex-wrap gap-2 sm:mt-auto">
            {tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full bg-black/[0.7] px-3 py-1 text-[0.7rem] uppercase tracking-wider text-white dark:text-white/70"
              >
                {tag}
              </li>
            ))}
          </ul>
        </div>
      </Link>
    </motion.article>
  );
}
