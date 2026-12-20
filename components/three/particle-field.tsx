"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import {
  sceneSections,
  type SceneFormation,
  type SceneSectionId,
} from "@/content/scene";

const BASE_PARTICLE_COUNT = 1800;
const BASE_DUST_COUNT = 360;

type ParticleFieldProps = {
  section: SceneSectionId;
  theme: "light" | "dark";
  density?: "low" | "high";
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

function createDust(count: number): Float32Array {
  const positions = new Float32Array(count * 3);

  for (let i = 0; i < count; i++) {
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
  density = "high",
}: ParticleFieldProps) {
  const particleCount = density === "low" ? 700 : BASE_PARTICLE_COUNT;
  const dustCount = density === "low" ? 140 : BASE_DUST_COUNT;
  const geometryRef = useRef<THREE.BufferGeometry>(null);
  const groupRef = useRef<THREE.Group>(null);
  const materialRef = useRef<THREE.PointsMaterial>(null);
  const dustMaterialRef = useRef<THREE.PointsMaterial>(null);
  const dustRef = useRef<THREE.Points>(null);
  const colorReady = useRef(false);
  const scrollProgress = useRef(0);

  const dotTexture = useDotTexture();

  const formations = useMemo(() => {
    const result = {} as Record<SceneSectionId, Float32Array>;
    for (const item of sceneSections) {
      result[item.id] = createFormation(item.formation, particleCount);
    }
    return result;
  }, [particleCount]);

  const initialPositions = useMemo(() => formations.home.slice(), [formations]);

  const speeds = useMemo(() => {
    const values = new Float32Array(particleCount);
    for (let i = 0; i < particleCount; i++) {
      values[i] = 0.6 + Math.random() * 0.8;
    }
    return values;
  }, [particleCount]);

  const dustPositions = useMemo(() => createDust(dustCount), [dustCount]);

  const accent =
    sceneSections.find((item) => item.id === section)?.accent ?? "#8b5cf6";
  const targetColor = useMemo(() => new THREE.Color(accent), [accent]);

  const shapes = useMemo(() => {
    const definitions = [
      {
        geometry: new THREE.IcosahedronGeometry(6.4, 1),
        position: [0, 0, 0] as const,
        speed: 0.025,
      },
      {
        geometry: new THREE.OctahedronGeometry(3.2, 0),
        position: [-6.2, -3.2, -2] as const,
        speed: -0.05,
      },
      {
        geometry: new THREE.TorusKnotGeometry(2, 0.45, 64, 8),
        position: [6.8, 3.4, -3] as const,
        speed: 0.035,
      },
    ];

    return definitions.map((definition) => {
      const edges = new THREE.EdgesGeometry(definition.geometry);
      definition.geometry.dispose();
      const material = new THREE.LineBasicMaterial({
        transparent: true,
        opacity: theme === "dark" ? 0.22 : 0.2,
      });
      const lines = new THREE.LineSegments(edges, material);
      lines.position.set(
        definition.position[0],
        definition.position[1],
        definition.position[2]
      );
      return { lines, speed: definition.speed };
    });
  }, [theme]);

  useEffect(() => {
    const onScroll = () => {
      const max =
        document.documentElement.scrollHeight - window.innerHeight;
      scrollProgress.current = max > 0 ? window.scrollY / max : 0;
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    return () => {
      shapes.forEach(({ lines }) => {
        lines.geometry.dispose();
        (lines.material as THREE.Material).dispose();
      });
    };
  }, [shapes]);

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

      for (let i = 0; i < particleCount; i++) {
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
        (theme === "dark" ? 0.5 : 0.4) + Math.sin(time * 0.7) * 0.02;
    }

    if (dustMaterialRef.current) {
      if (!colorReady.current) {
        dustMaterialRef.current.color.copy(targetColor);
      } else {
        dustMaterialRef.current.color.lerp(targetColor, 0.03);
      }
      dustMaterialRef.current.opacity =
        theme === "dark" ? 0.22 : 0.16;
    }

    shapes.forEach(({ lines, speed }) => {
      const material = lines.material as THREE.LineBasicMaterial;
      if (!colorReady.current) {
        material.color.copy(targetColor);
      } else {
        material.color.lerp(targetColor, 0.03);
      }
      lines.rotation.y += clampedDelta * speed;
      lines.rotation.x += clampedDelta * speed * 0.4;
      lines.scale.setScalar(
        1 + Math.sin(time * 0.25 + speed * 20) * 0.05
      );
    });

    if (!colorReady.current && materialRef.current) {
      colorReady.current = true;
    }

    if (dustRef.current) {
      dustRef.current.rotation.y -= clampedDelta * 0.012;
      dustRef.current.rotation.x = Math.sin(time * 0.06) * 0.08;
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
      groupRef.current.rotation.z +=
        clampedDelta * (0.015 + scrollProgress.current * 0.03);
      groupRef.current.position.y = THREE.MathUtils.lerp(
        groupRef.current.position.y,
        scrollProgress.current * -1.6,
        0.04
      );
    }
  });

  return (
    <group ref={groupRef} rotation={[0.2, 0, 0]}>
      {shapes.map(({ lines }, index) => (
        <primitive key={index} object={lines} />
      ))}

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
          size={theme === "dark" ? 0.08 : 0.1}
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
          size={theme === "dark" ? 0.17 : 0.2}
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
