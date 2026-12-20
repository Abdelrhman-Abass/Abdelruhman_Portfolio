"use client";

import { useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import {
  sceneSections,
  type SceneFormation,
  type SceneSectionId,
} from "@/content/scene";

const PARTICLE_COUNT = 1400;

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
        const angle =
          radius * 0.9 + arm + (Math.random() - 0.5) * 0.6;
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

export default function ParticleField({
  section,
  theme,
}: ParticleFieldProps) {
  const geometryRef = useRef<THREE.BufferGeometry>(null);
  const groupRef = useRef<THREE.Group>(null);

  const formations = useMemo(() => {
    const result = {} as Record<SceneSectionId, Float32Array>;
    for (const item of sceneSections) {
      result[item.id] = createFormation(item.formation, PARTICLE_COUNT);
    }
    return result;
  }, []);

  const initialPositions = useMemo(() => formations.home.slice(), [formations]);
  const accent =
    sceneSections.find((item) => item.id === section)?.accent ?? "#8b5cf6";

  useFrame((state, delta) => {
    const clampedDelta = Math.min(delta, 1 / 30);
    const geometry = geometryRef.current;
    const target = formations[section];

    if (geometry) {
      const attribute = geometry.getAttribute(
        "position"
      ) as THREE.BufferAttribute;
      const array = attribute.array as Float32Array;
      const speed = Math.min(1, clampedDelta * 1.8);

      for (let i = 0; i < array.length; i++) {
        array[i] += (target[i] - array[i]) * speed;
      }

      attribute.needsUpdate = true;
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
      <points frustumCulled={false}>
        <bufferGeometry ref={geometryRef}>
          <bufferAttribute
            attach="attributes-position"
            args={[initialPositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.045}
          color={accent}
          transparent
          opacity={theme === "dark" ? 0.55 : 0.28}
          depthWrite={false}
          blending={
            theme === "dark"
              ? THREE.AdditiveBlending
              : THREE.NormalBlending
          }
          sizeAttenuation
        />
      </points>
    </group>
  );
}
