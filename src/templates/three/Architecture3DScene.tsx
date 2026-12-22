import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { ACCENTS, VIDEO_HEIGHT, VIDEO_WIDTH } from "../../engine/theme/tokens";
import type { Layer3DConfig } from "../../engine/timeline/schema";

type Architecture3DSceneProps = {
  config: Layer3DConfig;
};

const DEFAULT_LAYERS = [
  { id: "api", label: "API Gateway", y: 1.8, color: "cyan" as const, width: 3.4, depth: 2.2 },
  { id: "app", label: "Domain Services", y: 0.2, color: "emerald" as const, width: 3.8, depth: 2.5 },
  { id: "db", label: "PostgreSQL + FK", y: -1.4, color: "amber" as const, width: 4.2, depth: 2.8 },
];

const IsometricMeshScene: React.FC<{ config: Layer3DConfig }> = ({ config }) => {
  const frame = useCurrentFrame();
  const layers = config.layers && config.layers.length > 0 ? config.layers : DEFAULT_LAYERS;
  const speed = config.rotationSpeed ?? 0.008;
  const angle = -0.45 + Math.sin(frame * speed) * 0.28;

  return (
    <group rotation={[0.35, angle, 0]}>
      <ambientLight intensity={0.75} />
      <directionalLight position={[6, 9, 6]} intensity={1.6} color="#E2E8F0" />
      <pointLight position={[-5, 3, 5]} intensity={1.4} color="#06B6D4" />

      {layers.map((layer, idx) => {
        const palette = ACCENTS[layer.color ?? "cyan"];
        const w = layer.width ?? 3.6;
        const d = layer.depth ?? 2.4;
        const bob = Math.sin(frame * 0.06 + idx * 1.1) * 0.06;

        return (
          <group key={layer.id} position={[0, layer.y + bob, 0]}>
            <mesh>
              <boxGeometry args={[w, 0.28, d]} />
              <meshStandardMaterial
                color="#111827"
                roughness={0.35}
                metalness={0.45}
                emissive={palette.solid}
                emissiveIntensity={0.18}
              />
            </mesh>
            <mesh position={[0, 0.15, 0]}>
              <boxGeometry args={[w * 0.94, 0.03, d * 0.94]} />
              <meshStandardMaterial
                color={palette.solid}
                emissive={palette.solid}
                emissiveIntensity={0.65}
              />
            </mesh>
          </group>
        );
      })}
    </group>
  );
};

export const Architecture3DScene: React.FC<Architecture3DSceneProps> = ({ config }) => {
  const frame = useCurrentFrame();
  if (!config.enabled) return null;
  if (config.startFrame !== undefined && frame < config.startFrame) return null;
  if (config.endFrame !== undefined && frame > config.endFrame) return null;

  return (
    <AbsoluteFill
      style={{
        opacity: config.opacity ?? 0.88,
        pointerEvents: "none",
      }}
    >
      <ThreeCanvas
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        camera={{ fov: 36, position: [0, 1.5, 11.5], near: 0.1, far: 100 }}
        gl={{ antialias: true, alpha: true, preserveDrawingBuffer: true }}
      >
        <IsometricMeshScene config={config} />
      </ThreeCanvas>
    </AbsoluteFill>
  );
};
