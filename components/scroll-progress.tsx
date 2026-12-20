"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const reducedMotion = useReducedMotion();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden
      style={{ scaleX: reducedMotion ? scrollYProgress : smoothProgress }}
      className="fixed inset-x-0 top-0 z-[1000] h-0.5 origin-left bg-gradient-to-r from-violet-500 via-fuchsia-500 to-indigo-500"
    />
  );
}
