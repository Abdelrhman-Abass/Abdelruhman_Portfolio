"use client";

import React from "react";
import { motion } from "framer-motion";
import { links } from "@/lib/data";
import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import { useActiveSectionContext } from "@/context/active-section-context";
import type { SectionName } from "@/lib/types";

export default function Header() {
  const { activeSection, setActiveSection, setTimeOfLastClick } =
    useActiveSectionContext();
  const pathname = usePathname();
  const isHome = pathname === "/";

  const hrefFor = (href: string) =>
    href.startsWith("#") && !isHome ? `/${href}` : href;

  const isActive = (name: SectionName, href: string) => {
    if (href.startsWith("#")) {
      return isHome && activeSection === name;
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="relative z-[999]">
      <motion.div
        className="fixed left-1/2 top-0 h-[4.5rem] w-full rounded-none border border-white border-opacity-40 bg-white bg-opacity-80 shadow-lg shadow-black/[0.03] backdrop-blur-[0.5rem] dark:border-black/40 dark:bg-gray-950 dark:bg-opacity-75 sm:top-6 sm:h-[3.25rem] sm:w-[40rem] sm:max-w-[calc(100vw-2rem)] sm:rounded-full"
        initial={{ y: -100, x: "-50%", opacity: 0 }}
        animate={{ y: 0, x: "-50%", opacity: 1 }}
      />

      <nav
        aria-label="Main navigation"
        className="fixed left-1/2 top-0 flex h-[4.5rem] -translate-x-1/2 items-center sm:top-[1.7rem] sm:h-auto"
      >
        <ul className="no-scrollbar flex w-[calc(100vw-2rem)] max-w-[22rem] flex-nowrap items-center justify-start gap-x-0 overflow-x-auto text-[0.75rem] font-medium text-gray-500 sm:w-[initial] sm:max-w-none sm:justify-center sm:gap-3 sm:overflow-visible sm:text-[0.9rem]">
          {links.map((link) => (
            <motion.li
              className="relative flex shrink-0 items-center justify-center"
              key={link.href}
              initial={{ y: -100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
            >
              <Link
                className={clsx(
                  "flex w-full items-center justify-center whitespace-nowrap px-1 py-2 transition hover:text-gray-950 dark:text-gray-500 dark:hover:text-gray-300 sm:px-3 sm:py-3",
                  {
                    "text-gray-950 dark:text-gray-200": isActive(
                      link.name,
                      link.href
                    ),
                  }
                )}
                href={hrefFor(link.href)}
                onClick={() => {
                  setActiveSection(link.name);
                  setTimeOfLastClick(Date.now());
                }}
              >
                {link.name}

                {isActive(link.name, link.href) && (
                  <motion.span
                    className="absolute inset-0 -z-10 rounded-full bg-gray-100 dark:bg-gray-800"
                    layoutId="activeSection"
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 30,
                    }}
                  ></motion.span>
                )}
              </Link>
            </motion.li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
