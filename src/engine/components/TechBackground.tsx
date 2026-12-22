import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ACCENTS, THEME, type AccentName } from "../theme/tokens";

type TechBackgroundProps = {
  offsetX: number;
  offsetY: number;
  zoom: number;
  accent: AccentName;
};

export const TechBackground: React.FC<TechBackgroundProps> = ({
  offsetX,
  offsetY,
  zoom,
  accent,
}) => {
  const frame = useCurrentFrame();
  const palette = ACCENTS[accent];
  const driftX = (frame * 0.25) % 48;
  const driftY = (frame * 0.15) % 48;
  const bgPosX = offsetX * 0.35 + driftX;
  const bgPosY = offsetY * 0.35 + driftY;
  const gridSize = Math.max(36, Math.round(48 * zoom));

  return (
    <AbsoluteFill style={{ backgroundColor: THEME.bgPrimary, overflow: "hidden" }}>
      {/* Ambient radial glow */}
      <div
        style={{
          position: "absolute",
          inset: -120,
          background: `radial-gradient(circle at 50% 38%, ${palette.softBg} 0%, rgba(11, 15, 25, 0) 62%)`,
          transition: "background 0.2s ease",
        }}
      />

      {/* Subtle dot & line technical grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `
            radial-gradient(${THEME.gridDot} 1.5px, transparent 1.5px),
            linear-gradient(to right, ${THEME.gridLine} 1px, transparent 1px),
            linear-gradient(to bottom, ${THEME.gridLine} 1px, transparent 1px)
          `,
          backgroundSize: `${gridSize}px ${gridSize}px`,
          backgroundPosition: `${bgPosX}px ${bgPosY}px`,
        }}
      />

      {/* Subtle top and bottom vignette for mobile contrast */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at 50% 48%, transparent 56%, rgba(5, 8, 15, 0.72) 100%)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};
