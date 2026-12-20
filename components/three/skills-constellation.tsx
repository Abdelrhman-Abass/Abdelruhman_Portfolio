"use client";

import dynamic from "next/dynamic";
import type { SkillGroup } from "@/content/skills";
import SceneErrorBoundary from "./error-boundary";
import { useCanRender3D } from "./use-can-render-3d";

const SkillsCanvas = dynamic(() => import("./skills-canvas"), {
  ssr: false,
  loading: () => null,
});

export default function SkillsConstellation({
  groups,
}: {
  groups: SkillGroup[];
}) {
  const canRender = useCanRender3D();

  if (!canRender) {
    return null;
  }

  return (
    <div
      aria-hidden
      className="relative mx-auto mb-8 h-[20rem] w-full max-w-[34rem]"
    >
      <SceneErrorBoundary>
        <SkillsCanvas groups={groups} />
      </SceneErrorBoundary>
      <p className="pointer-events-none absolute inset-x-0 bottom-0 text-center text-xs text-gray-500 dark:text-white/40">
        Hover a node to see the technology.
      </p>
    </div>
  );
}
