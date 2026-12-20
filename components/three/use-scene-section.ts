"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { sceneSections, type SceneSectionId } from "@/content/scene";

export function useSceneSection(): SceneSectionId {
  const pathname = usePathname();
  const [section, setSection] = useState<SceneSectionId>("home");

  useEffect(() => {
    if (pathname !== "/") {
      if (pathname.startsWith("/blog")) {
        setSection("blog");
      } else if (pathname.startsWith("/projects")) {
        setSection("projects");
      } else {
        setSection("home");
      }
      return;
    }

    const elements = sceneSections
      .map((item) => document.getElementById(item.id))
      .filter((element): element is HTMLElement => element !== null);

    if (elements.length === 0) {
      return;
    }

    const ratios = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          ratios.set(
            entry.target.id,
            entry.isIntersecting ? entry.intersectionRatio : 0
          );
        }

        const best = Array.from(ratios.entries()).sort(
          (a, b) => b[1] - a[1]
        )[0];

        if (best && best[1] > 0) {
          setSection(best[0] as SceneSectionId);
        }
      },
      {
        threshold: [0.15, 0.35, 0.6],
        rootMargin: "-15% 0px -35% 0px",
      }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, [pathname]);

  return section;
}
