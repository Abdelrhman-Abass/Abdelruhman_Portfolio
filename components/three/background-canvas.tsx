"use client";

import { Canvas } from "@react-three/fiber";
import { useEffect, useState } from "react";
import type { SceneSectionId } from "@/content/scene";
import ParticleField from "./particle-field";

type BackgroundCanvasProps = {
  section: SceneSectionId;
  theme: "light" | "dark";
};

export default function BackgroundCanvas({
  section,
  theme,
}: BackgroundCanvasProps) {
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const update = () => setPaused(document.hidden);
    update();
    document.addEventListener("visibilitychange", update);
    return () => document.removeEventListener("visibilitychange", update);
  }, []);

  return (
    <div aria-hidden className="scene-mask pointer-events-none fixed inset-0 -z-10">
      <Canvas
        camera={{ position: [0, 0, 10], fov: 60 }}
        dpr={[1, 1.5]}
        frameloop={paused ? "never" : "always"}
        gl={{
          antialias: false,
          alpha: true,
          powerPreference: "high-performance",
        }}
        onCreated={({ gl }) => {
          gl.setClearColor("#000000", 0);
        }}
      >
        <ParticleField section={section} theme={theme} />
      </Canvas>
    </div>
  );
}
