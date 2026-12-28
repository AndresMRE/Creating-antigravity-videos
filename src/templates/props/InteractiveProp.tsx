import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ACCENTS, FONT_MONO, FONT_SANS, THEME } from "../../engine/theme/tokens";
import type { Prop2DSceneNode } from "../../engine/timeline/schema";
import type { NodeHighlightResult } from "../../engine/timeline/state";

type InteractivePropProps = {
  node: Prop2DSceneNode;
  highlight: NodeHighlightResult;
};

export const InteractiveProp: React.FC<InteractivePropProps> = ({ node, highlight }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < node.enterAtFrame) return null;
  if (node.exitAtFrame !== undefined && frame > node.exitAtFrame) return null;

  const width = node.width ?? 380;
  const height = 260;
  const enter = spring({
    frame: frame - node.enterAtFrame,
    fps,
    config: { damping: 15, stiffness: 170, mass: 0.8 },
  });

  const triggers = node.data.triggers ?? [];
  const triggerCount = triggers.filter((t) => frame >= t).length;
  let pulse = 0;
  for (const t of triggers) {
    if (frame >= t && frame <= t + 18) {
      const k = (frame - t) / 18;
      pulse = Math.max(pulse, 1 - k);
    }
  }

  const palette = ACCENTS[highlight.isHighlighted ? highlight.accent : (node.data.accent ?? "amber")];
  const slideY = interpolate(enter, [0, 1], [26, 0]);
  const opacity = enter * (highlight.isDimmed ? 0.35 : 1);

  return (
    <div
      data-qa-node={node.id}
      style={{
        position: "absolute",
        left: node.x - width / 2,
        top: node.y - height / 2,
        width,
        height,
        borderRadius: 22,
        backgroundColor: THEME.bgCard,
        border: `2px solid ${pulse > 0.1 || highlight.isHighlighted ? palette.border : THEME.borderStrong}`,
        boxShadow:
          pulse > 0.1
            ? `0 18px 46px rgba(0,0,0,0.6), 0 0 ${34 + pulse * 26}px ${palette.glow}`
            : "0 16px 38px rgba(0,0,0,0.5)",
        opacity,
        transform: `translateY(${slideY}px)`,
        padding: 22,
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span
          data-qa-text={`${node.id}:title`}
          style={{ fontFamily: FONT_SANS, fontWeight: 600, fontSize: 23, color: THEME.textPrimary }}
        >
          {node.data.label ?? node.data.prop}
        </span>
        {node.data.counterLabel ? (
          <span
            style={{
              fontFamily: FONT_MONO,
              fontWeight: 700,
              fontSize: 17,
              padding: "4px 12px",
              borderRadius: 999,
              backgroundColor: palette.softBg,
              color: palette.text,
              border: `1px solid ${palette.border}`,
            }}
          >
            {node.data.counterLabel}: {triggerCount}
          </span>
        ) : null}
      </div>

      {/* Center SVG Prop */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", flex: 1 }}>
        {node.data.prop === "button-panel" ? (
          <svg width="220" height="120" viewBox="0 0 220 120">
            <rect x="20" y="10" width="180" height="100" rx="16" fill="#0D1322" stroke={THEME.borderStrong} strokeWidth="2.5" />
            <rect x="36" y="22" width="148" height="32" rx="8" fill="#182235" />
            <text x="110" y="44" textAnchor="middle" fill="#6EE7B7" fontFamily={FONT_MONO} fontWeight="700" fontSize="16">
              {node.data.stateText ?? "PISO 4 · FIJO"}
            </text>
            {pulse > 0 ? (
              <circle cx="110" cy="82" r={18 + (1 - pulse) * 26} fill="none" stroke={palette.solid} strokeWidth="3" opacity={pulse} />
            ) : null}
            <circle
              cx="110"
              cy="82"
              r={18 - pulse * 2.5}
              fill={pulse > 0.2 ? palette.solid : "#1E293B"}
              stroke={palette.border}
              strokeWidth="3"
            />
          </svg>
        ) : node.data.prop === "traffic-light" ? (
          <svg width="180" height="120" viewBox="0 0 180 120">
            <rect x="64" y="6" width="52" height="108" rx="14" fill="#0D1322" stroke={THEME.borderStrong} strokeWidth="2.5" />
            <circle cx="90" cy="30" r="12" fill={triggerCount % 3 === 1 ? "#F43F5E" : "#334155"} />
            <circle cx="90" cy="60" r="12" fill={triggerCount % 3 === 2 ? "#F59E0B" : "#334155"} />
            <circle cx="90" cy="90" r="12" fill={triggerCount % 3 === 0 ? "#10B981" : "#334155"} />
          </svg>
        ) : (
          <div
            data-qa-text={`${node.id}:state`}
            style={{
              minWidth: 140,
              maxWidth: "100%",
              padding: "18px 24px",
              borderRadius: 14,
              backgroundColor: "#0D1322",
              border: `2.5px solid ${palette.border}`,
              color: palette.text,
              fontFamily: FONT_MONO,
              fontWeight: 700,
              fontSize: 20,
              textAlign: "center",
              lineHeight: 1.2,
              boxSizing: "border-box",
              transform: pulse > 0.05 ? `scale(${1 + pulse * 0.04})` : undefined,
            }}
          >
            {node.data.stateText ?? node.data.prop}
          </div>
        )}
      </div>
    </div>
  );
};
