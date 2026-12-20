"use client";

import dynamic from "next/dynamic";
import type { CSSProperties } from "react";
import { sceneSections } from "@/content/scene";
import { useTheme } from "@/context/theme-context";
import SceneErrorBoundary from "./error-boundary";
import { useCanRender3D } from "./use-can-render-3d";
import { useSceneSection } from "./use-scene-section";

const BackgroundCanvas = dynamic(() => import("./background-canvas"), {
  ssr: false,
  loading: () => null,
});

export default function SceneBackground() {
  const section = useSceneSection();
  const canRender = useCanRender3D({ allowMobile: true });
  const { theme } = useTheme();

  const accent =
    sceneSections.find((item) => item.id === section)?.accent ?? "#8b5cf6";

  return (
    <>
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
        style={{ "--scene-accent": accent } as CSSProperties}
      >
        <div
          className="absolute left-1/2 top-1/2 h-[70vmax] w-[70vmax] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-[0.06] blur-3xl transition-colors duration-1000 dark:opacity-[0.12]"
          style={{ backgroundColor: "var(--scene-accent)" }}
        />
      </div>

      {canRender && (
        <SceneErrorBoundary>
          <BackgroundCanvas section={section} theme={theme} />
        </SceneErrorBoundary>
      )}
    </>
  );
}
