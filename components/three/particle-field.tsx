"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import {
  sceneSections,
  type SceneFormation,
  type SceneSectionId,
} from "@/content/scene";

const PARTICLE_COUNT = 1400;
const DUST_COUNT = 320;

type ParticleFieldProps = {
  section: SceneSectionId;
  theme: "light" | "dark";
};

function randomDirection(): [number, number, number] {
  const u = Math.random() * 2 - 1;
  const theta = Math.random() * Math.PI * 2;
  const r = Math.sqrt(1 - u * u);
  return [r * Math.cos(theta), u, r * Math.sin(theta)];
}

function createFormation(
  formation: SceneFormation,
  count: number
): Float32Array {
  const positions = new Float32Array(count * 3);

  for (let i = 0; i < count; i++) {
    const offset = i * 3;
    let x = 0;
    let y = 0;
    let z = 0;

    switch (formation) {
      case "sphere": {
        const [dx, dy, dz] = randomDirection();
        const radius = 4.5 + Math.random() * 2;
        x = dx * radius;
        y = dy * radius * 0.75;
        z = dz * radius;
        break;
      }
      case "spiral": {
        const radius = 1.5 + Math.random() * 5.5;
        const arm = Math.floor(Math.random() * 3) * ((Math.PI * 2) / 3);
        const angle = radius * 0.9 + arm + (Math.random() - 0.5) * 0.6;
        x = Math.cos(angle) * radius;
        z = Math.sin(angle) * radius;
        y = (Math.random() - 0.5) * 1.2 * (1 - radius / 8);
        break;
      }
      case "torus": {
        const bigRadius = 4.6;
        const tubeRadius = 1.1;
        const u = Math.random() * Math.PI * 2;
        const v = Math.random() * Math.PI * 2;
        x = (bigRadius + tubeRadius * Math.cos(v)) * Math.cos(u);
        y = (bigRadius + tubeRadius * Math.cos(v)) * Math.sin(u);
        z = tubeRadius * Math.sin(v);
        break;
      }
      case "grid": {
        const columns = Math.ceil(Math.sqrt(count));
        const column = i % columns;
        const row = Math.floor(i / columns);
        x = (column / (columns - 1) - 0.5) * 16 + (Math.random() - 0.5) * 0.3;
        y = (row / (columns - 1) - 0.5) * 9 + (Math.random() - 0.5) * 0.3;
        z = (Math.random() - 0.5) * 1.5;
        break;
      }
      case "wave": {
        x = (Math.random() - 0.5) * 18;
        z = (Math.random() - 0.5) * 9;
        y = Math.sin(x * 0.55 + z * 0.35) * 1.3;
        break;
      }
      case "ring": {
        const angle = Math.random() * Math.PI * 2;
        const radius = 5.5 + (Math.random() - 0.5) * 0.5;
        x = Math.cos(angle) * radius;
        y = Math.sin(angle) * radius * 0.65;
        z = (Math.random() - 0.5) * 0.8;
        break;
      }
    }

    positions[offset] = x;
    positions[offset + 1] = y;
    positions[offset + 2] = z;
  }

  return positions;
}

function createDust(): Float32Array {
  const positions = new Float32Array(DUST_COUNT * 3);

  for (let i = 0; i < DUST_COUNT; i++) {
    const [dx, dy, dz] = randomDirection();
    const radius = 7 + Math.random() * 5;
    positions[i * 3] = dx * radius;
    positions[i * 3 + 1] = dy * radius * 0.65;
    positions[i * 3 + 2] = dz * radius * 0.6;
  }

  return positions;
}

function useDotTexture() {
  const texture = useMemo(() => {
    const size = 64;
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const context = canvas.getContext("2d")!;
    const gradient = context.createRadialGradient(
      size / 2,
      size / 2,
      0,
      size / 2,
      size / 2,
      size / 2
    );
    gradient.addColorStop(0, "rgba(255,255,255,1)");
    gradient.addColorStop(0.35, "rgba(255,255,255,0.85)");
    gradient.addColorStop(1, "rgba(255,255,255,0)");
    context.fillStyle = gradient;
    context.fillRect(0, 0, size, size);
    const canvasTexture = new THREE.CanvasTexture(canvas);
    canvasTexture.needsUpdate = true;
    return canvasTexture;
  }, []);

  useEffect(() => {
    return () => texture.dispose();
  }, [texture]);

  return texture;
}

export default function ParticleField({
  section,
  theme,
}: ParticleFieldProps) {
  const geometryRef = useRef<THREE.BufferGeometry>(null);
  const groupRef = useRef<THREE.Group>(null);
  const materialRef = useRef<THREE.PointsMaterial>(null);
  const dustMaterialRef = useRef<THREE.PointsMaterial>(null);
  const dustRef = useRef<THREE.Points>(null);
  const colorReady = useRef(false);

  const dotTexture = useDotTexture();

  const formations = useMemo(() => {
    const result = {} as Record<SceneSectionId, Float32Array>;
    for (const item of sceneSections) {
      result[item.id] = createFormation(item.formation, PARTICLE_COUNT);
    }
    return result;
  }, []);

  const initialPositions = useMemo(() => formations.home.slice(), [formations]);

  const speeds = useMemo(() => {
    const values = new Float32Array(PARTICLE_COUNT);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      values[i] = 0.6 + Math.random() * 0.8;
    }
    return values;
  }, []);

  const dustPositions = useMemo(() => createDust(), []);

  const accent =
    sceneSections.find((item) => item.id === section)?.accent ?? "#8b5cf6";
  const targetColor = useMemo(() => new THREE.Color(accent), [accent]);

  const wireframe = useMemo(() => {
    const source = new THREE.IcosahedronGeometry(6.4, 1);
    const edges = new THREE.EdgesGeometry(source);
    source.dispose();
    const material = new THREE.LineBasicMaterial({
      transparent: true,
      opacity: theme === "dark" ? 0.14 : 0.12,
    });
    return new THREE.LineSegments(edges, material);
  }, [theme]);

  useEffect(() => {
    return () => {
      wireframe.geometry.dispose();
      (wireframe.material as THREE.Material).dispose();
    };
  }, [wireframe]);

  useFrame((state, delta) => {
    const clampedDelta = Math.min(delta, 1 / 30);
    const geometry = geometryRef.current;
    const target = formations[section];
    const time = state.clock.elapsedTime;

    if (geometry) {
      const attribute = geometry.getAttribute(
        "position"
      ) as THREE.BufferAttribute;
      const array = attribute.array as Float32Array;
      const baseSpeed = Math.min(1, clampedDelta * 1.8);

      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const speed = baseSpeed * speeds[i];
        const offset = i * 3;
        array[offset] += (target[offset] - array[offset]) * speed;
        array[offset + 1] +=
          (target[offset + 1] - array[offset + 1]) * speed;
        array[offset + 2] +=
          (target[offset + 2] - array[offset + 2]) * speed;
      }

      attribute.needsUpdate = true;
    }

    if (materialRef.current) {
      if (!colorReady.current) {
        materialRef.current.color.copy(targetColor);
      } else {
        materialRef.current.color.lerp(targetColor, 0.04);
      }
      materialRef.current.opacity =
        (theme === "dark" ? 0.42 : 0.24) + Math.sin(time * 0.7) * 0.02;
    }

    if (dustMaterialRef.current) {
      if (!colorReady.current) {
        dustMaterialRef.current.color.copy(targetColor);
      } else {
        dustMaterialRef.current.color.lerp(targetColor, 0.03);
      }
      dustMaterialRef.current.opacity =
        theme === "dark" ? 0.18 : 0.11;
    }

    if (!colorReady.current && materialRef.current) {
      (wireframe.material as THREE.LineBasicMaterial).color.copy(targetColor);
      colorReady.current = true;
    } else {
      (wireframe.material as THREE.LineBasicMaterial).color.lerp(
        targetColor,
        0.03
      );
    }

    wireframe.rotation.y += clampedDelta * 0.025;
    wireframe.rotation.x += clampedDelta * 0.008;
    wireframe.scale.setScalar(1 + Math.sin(time * 0.25) * 0.04);

    if (dustRef.current) {
      dustRef.current.rotation.y -= clampedDelta * 0.012;
      dustRef.current.rotation.x =
        Math.sin(time * 0.06) * 0.08;
    }

    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        state.pointer.x * 0.18,
        0.04
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -state.pointer.y * 0.12,
        0.04
      );
      groupRef.current.rotation.z += clampedDelta * 0.015;
    }
  });

  return (
    <group ref={groupRef} rotation={[0.2, 0, 0]}>
      <primitive object={wireframe} />

      <points frustumCulled={false}>
        <bufferGeometry ref={geometryRef}>
          <bufferAttribute
            attach="attributes-position"
            args={[initialPositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          ref={materialRef}
          map={dotTexture}
          alphaTest={0.01}
          size={0.075}
          transparent
          depthWrite={false}
          blending={
            theme === "dark" ? THREE.AdditiveBlending : THREE.NormalBlending
          }
          sizeAttenuation
        />
      </points>

      <points ref={dustRef} frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[dustPositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          ref={dustMaterialRef}
          map={dotTexture}
          alphaTest={0.01}
          size={0.16}
          transparent
          depthWrite={false}
          blending={
            theme === "dark" ? THREE.AdditiveBlending : THREE.NormalBlending
          }
          sizeAttenuation
        />
      </points>
    </group>
  );
}
