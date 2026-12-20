"use client";

import { Canvas, useFrame, type ThreeEvent } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { useInView } from "react-intersection-observer";
import * as THREE from "three";
import type { SkillGroup } from "@/content/skills";

type SkillNode = {
  name: string;
  group: string;
  color: string;
  position: [number, number, number];
};

const RING_GAP = 0.55;
const BASE_RADIUS = 2;

function ringRadius(index: number) {
  return BASE_RADIUS + index * RING_GAP;
}

function ringHeight(index: number, total: number) {
  return (index - (total - 1) / 2) * 0.45;
}

function buildNodes(groups: SkillGroup[]): SkillNode[] {
  const nodes: SkillNode[] = [];

  groups.forEach((group, groupIndex) => {
    const radius = ringRadius(groupIndex);
    const y = ringHeight(groupIndex, groups.length);

    group.skills.forEach((skill, skillIndex) => {
      const angle =
        (skillIndex / group.skills.length) * Math.PI * 2 + groupIndex * 0.7;
      const wobble = (skillIndex % 2 === 0 ? 1 : -1) * 0.12;

      nodes.push({
        name: skill,
        group: group.name,
        color: group.color,
        position: [
          Math.cos(angle) * (radius + wobble),
          y + Math.sin(angle * 3) * 0.12,
          Math.sin(angle) * (radius + wobble),
        ],
      });
    });
  });

  return nodes;
}

function Constellation({ groups }: { groups: SkillGroup[] }) {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState<number | null>(null);

  const nodes = useMemo(() => buildNodes(groups), [groups]);

  const mesh = useMemo(() => {
    const geometry = new THREE.SphereGeometry(0.075, 12, 12);
    const material = new THREE.MeshBasicMaterial({
      transparent: true,
      opacity: 0.95,
      vertexColors: true,
    });
    return new THREE.InstancedMesh(geometry, material, nodes.length);
  }, [nodes.length]);

  useLayoutEffect(() => {
    const matrix = new THREE.Matrix4();
    const color = new THREE.Color();

    nodes.forEach((node, index) => {
      matrix.makeTranslation(...node.position);
      mesh.setMatrixAt(index, matrix);
      mesh.setColorAt(index, color.set(node.color));
    });

    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) {
      mesh.instanceColor.needsUpdate = true;
    }
  }, [mesh, nodes]);

  const rings = useMemo(
    () =>
      groups.map((group, groupIndex) => {
        const radius = ringRadius(groupIndex);
        const y = ringHeight(groupIndex, groups.length);
        const points = Array.from({ length: 96 }, (_, pointIndex) => {
          const angle = (pointIndex / 96) * Math.PI * 2;
          return new THREE.Vector3(
            Math.cos(angle) * radius,
            y,
            Math.sin(angle) * radius
          );
        });
        const geometry = new THREE.BufferGeometry().setFromPoints(points);
        const material = new THREE.LineBasicMaterial({
          color: new THREE.Color(group.color),
          transparent: true,
          opacity: 0.25,
        });
        return new THREE.LineLoop(geometry, material);
      }),
    [groups]
  );

  useEffect(() => {
    return () => {
      mesh.geometry.dispose();
      (mesh.material as THREE.Material).dispose();
      rings.forEach((ring) => {
        ring.geometry.dispose();
        (ring.material as THREE.Material).dispose();
      });
    };
  }, [mesh, rings]);

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += Math.min(delta, 1 / 30) * 0.1;
    }
  });

  const handlePointerMove = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation();
    setHovered(event.instanceId ?? null);
  };

  return (
    <group ref={groupRef} rotation={[0.3, 0, -0.12]}>
      <primitive
        object={mesh}
        onPointerMove={handlePointerMove}
        onPointerOut={() => setHovered(null)}
      />

      {rings.map((ring, index) => (
        <primitive key={index} object={ring} />
      ))}

      {hovered !== null && (
        <Html
          position={nodes[hovered].position}
          center
          distanceFactor={7}
          zIndexRange={[20, 0]}
          className="pointer-events-none"
        >
          <span className="whitespace-nowrap rounded-full bg-gray-900/95 px-2.5 py-1 text-xs font-medium text-white shadow-lg dark:bg-white dark:text-gray-900">
            {nodes[hovered].name}
          </span>
        </Html>
      )}
    </group>
  );
}

export default function SkillsCanvas({ groups }: { groups: SkillGroup[] }) {
  const { ref, inView } = useInView({ threshold: 0.1 });
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const update = () => setPaused(document.hidden);
    update();
    document.addEventListener("visibilitychange", update);
    return () => document.removeEventListener("visibilitychange", update);
  }, []);

  return (
    <div ref={ref} className="h-full w-full">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 45 }}
        dpr={[1, 1.5]}
        frameloop={inView && !paused ? "always" : "never"}
        gl={{ antialias: true, alpha: true }}
        onCreated={({ gl }) => {
          gl.setClearColor("#000000", 0);
        }}
      >
        <Constellation groups={groups} />
      </Canvas>
    </div>
  );
}
