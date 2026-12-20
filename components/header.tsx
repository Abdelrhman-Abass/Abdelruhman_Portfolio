"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { links } from "@/lib/data";
import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import { BsList, BsX } from "react-icons/bs";
import { useActiveSectionContext } from "@/context/active-section-context";
import type { SectionName } from "@/lib/types";

export default function Header() {
  const { activeSection, setActiveSection, setTimeOfLastClick } =
    useActiveSectionContext();
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const hrefFor = (href: string) =>
    href.startsWith("#") && !isHome ? `/${href}` : href;

  const isActive = (name: SectionName, href: string) => {
    if (href.startsWith("#")) {
      return isHome && activeSection === name;
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const activeLabel =
    links.find((link) => isActive(link.name, link.href))?.name ?? "Menu";

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    const onPointerDown = (event: PointerEvent) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target as Node)
      ) {
        setMenuOpen(false);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [menuOpen]);

  const handleLinkClick = (name: SectionName) => {
    setActiveSection(name);
    setTimeOfLastClick(Date.now());
    setMenuOpen(false);
  };

  return (
    <header className="relative z-[999]">
      <div ref={menuRef}>
        <motion.div
          className="fixed left-1/2 top-4 h-14 w-[calc(100vw-2rem)] max-w-[22rem] rounded-full border border-white border-opacity-40 bg-white bg-opacity-80 shadow-lg shadow-black/[0.03] backdrop-blur-[0.5rem] dark:border-black/40 dark:bg-gray-950 dark:bg-opacity-75 sm:top-6 sm:h-[3.25rem] sm:w-[40rem] sm:max-w-[calc(100vw-2rem)]"
          initial={{ y: -100, x: "-50%", opacity: 0 }}
          animate={{ y: 0, x: "-50%", opacity: 1 }}
        />

        <div className="fixed left-1/2 top-4 flex h-14 w-[calc(100vw-2rem)] max-w-[22rem] -translate-x-1/2 items-center justify-between px-5 sm:hidden">
          <span className="text-sm font-semibold text-gray-900 dark:text-gray-100">
            {activeLabel}
          </span>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={
              menuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            className="-mr-1 flex h-9 w-9 items-center justify-center rounded-full text-gray-700 outline-none transition hover:bg-black/5 focus-visible:ring-2 focus-visible:ring-gray-500 active:scale-95 dark:text-gray-300 dark:hover:bg-white/10"
          >
            {menuOpen ? (
              <BsX aria-hidden className="text-2xl" />
            ) : (
              <BsList aria-hidden className="text-2xl" />
            )}
          </button>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              id="mobile-menu"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -8, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ duration: 0.18 }}
              className="fixed left-1/2 top-[4.75rem] w-[calc(100vw-2rem)] max-w-[22rem] -translate-x-1/2 rounded-2xl border border-white/50 bg-white/90 p-2 shadow-xl shadow-black/5 backdrop-blur-md dark:border-white/10 dark:bg-gray-950/90 sm:hidden"
            >
              <ul className="grid list-none grid-cols-2 gap-1">
                {links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={hrefFor(link.href)}
                      onClick={() => handleLinkClick(link.name)}
                      aria-current={
                        isActive(link.name, link.href) ? "page" : undefined
                      }
                      className={clsx(
                        "flex h-11 items-center rounded-xl px-3 text-sm font-medium outline-none transition focus-visible:ring-2 focus-visible:ring-gray-500",
                        isActive(link.name, link.href)
                          ? "bg-gray-100 text-gray-950 dark:bg-gray-800 dark:text-white"
                          : "text-gray-600 hover:bg-gray-50 dark:text-gray-400 dark:hover:bg-white/5"
                      )}
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.nav>
          )}
        </AnimatePresence>

        <nav
          aria-label="Main navigation"
          className="fixed left-1/2 hidden -translate-x-1/2 sm:top-[1.7rem] sm:flex"
        >
          <ul className="flex items-center gap-3 text-[0.9rem] font-medium text-gray-500">
            {links.map((link) => (
              <motion.li
                className="relative flex items-center justify-center"
                key={link.href}
                initial={{ y: -100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
              >
                <Link
                  className={clsx(
                    "flex items-center justify-center px-3 py-3 transition hover:text-gray-950 dark:text-gray-500 dark:hover:text-gray-300",
                    {
                      "text-gray-950 dark:text-gray-200": isActive(
                        link.name,
                        link.href
                      ),
                    }
                  )}
                  href={hrefFor(link.href)}
                  onClick={() => handleLinkClick(link.name)}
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
      </div>
    </header>
  );
}
