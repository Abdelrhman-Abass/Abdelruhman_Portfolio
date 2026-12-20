"use client";

import { useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

type CanRender3DOptions = {
  allowMobile?: boolean;
};

export function useCanRender3D({ allowMobile = false }: CanRender3DOptions = {}) {
  const reducedMotion = useReducedMotion();
  const [canRender, setCanRender] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      setCanRender(false);
      return;
    }

    const query = window.matchMedia(
      allowMobile ? "(min-width: 0px)" : "(min-width: 768px)"
    );

    const update = () => {
      const cores = navigator.hardwareConcurrency ?? 8;
      const memory =
        (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8;

      setCanRender(query.matches && cores > 4 && memory > 4);
    };

    update();
    query.addEventListener("change", update);

    return () => query.removeEventListener("change", update);
  }, [allowMobile, reducedMotion]);

  return canRender;
}
