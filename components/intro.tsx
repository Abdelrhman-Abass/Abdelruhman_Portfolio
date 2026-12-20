"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { BsArrowRight } from "react-icons/bs";
import { HiDownload } from "react-icons/hi";
import { useSectionInView } from "@/lib/hooks";
import { useActiveSectionContext } from "@/context/active-section-context";
import { heroContent, profile, socials } from "@/lib/data";

export default function Intro() {
  const { ref } = useSectionInView("Home", 0.5);
  const { setActiveSection, setTimeOfLastClick } = useActiveSectionContext();

  return (
    <section
      ref={ref}
      id="home"
      className="mb-28 max-w-[50rem] scroll-mt-[100rem] text-center sm:mb-0"
    >
      <div className="flex items-center justify-center">
        <div className="relative">
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "tween", duration: 1 }}
          >
            <Image
              src="/Abdelruhman.jpg"
              alt={profile.portraitAlt}
              width={230}
              height={230}
              quality={95}
              priority
              className="h-52 w-36 rounded-full border-[0.35rem] border-white object-cover shadow-xl"
            />
          </motion.div>

          <motion.span
            aria-hidden
            className="absolute bottom-0 right-0 text-4xl"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              type: "spring",
              stiffness: 125,
              delay: 0.1,
              duration: 0.7,
            }}
          >
            👋
          </motion.span>
        </div>
      </div>

      <motion.p
        className="mx-auto mt-6 inline-flex items-center gap-2 rounded-full border border-black/10 bg-white/70 px-3 py-1 text-xs font-medium text-gray-700 backdrop-blur dark:border-white/20 dark:bg-white/10 dark:text-white/80"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <span
          aria-hidden
          className="h-2 w-2 rounded-full bg-emerald-500"
        />
        {heroContent.badge}
      </motion.p>

      <motion.h1
        className="mb-2 mt-4 px-4 text-2xl font-medium !leading-[1.5] sm:text-4xl"
        initial={{ scale: 0, opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
      >
        Hi, I&apos;m <span className="font-bold">{profile.name}</span>.
      </motion.h1>

      <motion.p
        className="mb-4 text-lg font-semibold text-gray-600 dark:text-white/70 sm:text-xl"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        {profile.role}
      </motion.p>

      <motion.p
        className="mb-2 px-4 text-lg leading-relaxed text-gray-800 dark:text-white/85 sm:text-xl"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
      >
        {heroContent.headline}
      </motion.p>

      <motion.p
        className="mb-10 px-4 text-gray-600 dark:text-white/70"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        {heroContent.subline}
      </motion.p>

      <motion.div
        className="flex flex-col items-center justify-center gap-3 px-4 text-lg font-medium sm:flex-row"
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <a
          className="group flex items-center gap-2 rounded-full bg-white px-7 py-3 outline-none transition hover:scale-110 hover:bg-gray-50 focus-visible:scale-110 focus-visible:ring-2 focus-visible:ring-gray-400 active:scale-105 borderBlack dark:bg-white/10 dark:hover:bg-white/20"
          href={heroContent.actions.cv.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          {heroContent.actions.cv.label}
          <HiDownload className="opacity-60 transition group-hover:translate-y-1" />
        </a>

        <Link
          href={heroContent.actions.blog.href}
          className="group flex items-center gap-2 rounded-full bg-white px-7 py-3 outline-none transition hover:scale-110 hover:bg-gray-50 focus-visible:scale-110 focus-visible:ring-2 focus-visible:ring-gray-400 active:scale-105 borderBlack dark:bg-white/10 dark:hover:bg-white/20"
        >
          {heroContent.actions.blog.label}
          <BsArrowRight className="opacity-70 transition group-hover:translate-x-1" />
        </Link>

        <Link
          href={heroContent.actions.contact.href}
          className="group flex items-center gap-2 rounded-full bg-gray-900 px-7 py-3 text-white outline-none transition hover:scale-110 hover:bg-gray-950 focus-visible:scale-110 focus-visible:ring-2 focus-visible:ring-gray-400 active:scale-105 dark:bg-white dark:bg-opacity-10 dark:text-white"
          onClick={() => {
            setActiveSection("Contact");
            setTimeOfLastClick(Date.now());
          }}
        >
          {heroContent.actions.contact.label}
          <BsArrowRight className="opacity-70 transition group-hover:translate-x-1" />
        </Link>
      </motion.div>

      <motion.ul
        className="mt-6 flex list-none items-center justify-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        {socials.map(({ label, href, icon: Icon }) => (
          <li key={label}>
            <a
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
              aria-label={label}
              title={label}
              className="flex cursor-pointer items-center gap-2 rounded-full bg-white p-4 text-[1.35rem] text-gray-700 outline-none transition hover:scale-[1.15] hover:text-gray-950 focus-visible:scale-[1.15] focus-visible:ring-2 focus-visible:ring-gray-400 active:scale-105 borderBlack dark:bg-white/10 dark:text-white/60 dark:hover:text-white"
            >
              <Icon aria-hidden />
            </a>
          </li>
        ))}
      </motion.ul>
    </section>
  );
}
