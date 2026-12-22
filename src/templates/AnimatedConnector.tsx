import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { ACCENTS, FONT_MONO, THEME, VIDEO_HEIGHT, VIDEO_WIDTH } from "../engine/theme/tokens";
import { resolveAnchorPoint } from "../engine/timeline/state";
import type { ConnectionConfig, SceneNode } from "../engine/timeline/schema";

type AnimatedConnectorProps = {
  connection: ConnectionConfig;
  nodes: SceneNode[];
  dimmed?: boolean;
};

type Pt = { x: number; y: number };

const cubicPoint = (p0: Pt, p1: Pt, p2: Pt, p3: Pt, t: number): Pt => {
  const u = 1 - t;
  const tt = t * t;
  const uu = u * u;
  const uuu = uu * u;
  const ttt = tt * t;
  return {
    x: uuu * p0.x + 3 * uu * t * p1.x + 3 * u * tt * p2.x + ttt * p3.x,
    y: uuu * p0.y + 3 * uu * t * p1.y + 3 * u * tt * p2.y + ttt * p3.y,
  };
};

export const AnimatedConnector: React.FC<AnimatedConnectorProps> = ({
  connection,
  nodes,
  dimmed = false,
}) => {
  const frame = useCurrentFrame();
  if (frame < connection.startFrame || frame > connection.endFrame) return null;

  const fromNode = nodes.find((n) => n.id === connection.from);
  const toNode = nodes.find((n) => n.id === connection.to);
  if (!fromNode || !toNode) return null;

  const p0 = resolveAnchorPoint(fromNode, connection.fromAnchor, toNode);
  const p3 = resolveAnchorPoint(toNode, connection.toAnchor, fromNode);

  const dx = p3.x - p0.x;
  const dy = p3.y - p0.y;
  const horizontalBias =
    connection.fromAnchor?.startsWith("col:") ||
    connection.fromAnchor === "left" ||
    connection.fromAnchor === "right";

  const p1: Pt = horizontalBias
    ? { x: p0.x + (dx >= 0 ? Math.max(90, Math.abs(dx) * 0.45) : -Math.max(90, Math.abs(dx) * 0.45)), y: p0.y }
    : { x: p0.x, y: p0.y + dy * 0.48 };
  const p2: Pt = horizontalBias
    ? { x: p3.x - (dx >= 0 ? Math.max(90, Math.abs(dx) * 0.45) : -Math.max(90, Math.abs(dx) * 0.45)), y: p3.y }
    : { x: p3.x, y: p3.y - dy * 0.48 };

  const pathD = `M ${p0.x} ${p0.y} C ${p1.x} ${p1.y}, ${p2.x} ${p2.y}, ${p3.x} ${p3.y}`;
  const approxLength = Math.hypot(dx, dy) * 1.35 + 120;
  const drawDur = connection.drawDuration ?? 22;
  const drawProgress = interpolate(
    frame,
    [connection.startFrame, connection.startFrame + drawDur],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const dashOffset = approxLength * (1 - drawProgress);
  const palette = ACCENTS[connection.color ?? "cyan"];
  const mid = cubicPoint(p0, p1, p2, p3, 0.5);

  const packetsEnabled = connection.packets?.enabled !== false && drawProgress >= 0.95;
  const packetCount = connection.packets?.count ?? 2;
  const speed = connection.packets?.speed ?? 1;
  const packetNodes: Pt[] = [];
  if (packetsEnabled) {
    for (let i = 0; i < packetCount; i++) {
      const raw = ((frame - connection.startFrame) * 0.022 * speed + i / packetCount) % 1;
      const t = connection.packets?.direction === "backward" ? 1 - raw : raw;
      packetNodes.push(cubicPoint(p0, p1, p2, p3, t));
    }
  }

  const markerId = `arrow-${connection.id.replace(/[^a-zA-Z0-9_-]/g, "")}`;

  return (
    <svg
      width={VIDEO_WIDTH}
      height={VIDEO_HEIGHT}
      viewBox={`0 0 ${VIDEO_WIDTH} ${VIDEO_HEIGHT}`}
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        overflow: "visible",
        pointerEvents: "none",
        opacity: dimmed ? 0.25 : 1,
      }}
    >
      <defs>
        <marker
          id={markerId}
          viewBox="0 0 12 12"
          refX="9"
          refY="6"
          markerWidth="9"
          markerHeight="9"
          orient="auto-start-reverse"
        >
          <path d="M 1 1 L 11 6 L 1 11 z" fill={palette.solid} />
        </marker>
      </defs>

      {/* Subtle glow underlay */}
      <path
        d={pathD}
        fill="none"
        stroke={palette.glow}
        strokeWidth={10}
        strokeLinecap="round"
        strokeDasharray={approxLength}
        strokeDashoffset={dashOffset}
        opacity={0.32}
      />

      {/* Main animated stroke */}
      <path
        d={pathD}
        fill="none"
        stroke={palette.solid}
        strokeWidth={4}
        strokeLinecap="round"
        strokeDasharray={approxLength}
        strokeDashoffset={dashOffset}
        markerEnd={drawProgress > 0.85 ? `url(#${markerId})` : undefined}
      />

      {/* Traveling data packets */}
      {packetNodes.map((pt, i) => (
        <g key={i}>
          <circle cx={pt.x} cy={pt.y} r={14} fill={palette.glow} opacity={0.45} />
          <circle cx={pt.x} cy={pt.y} r={6.5} fill="#FFFFFF" stroke={palette.solid} strokeWidth={2.5} />
        </g>
      ))}

      {/* Optional pill label */}
      {connection.label && drawProgress > 0.5 ? (
        <g
          transform={`translate(${mid.x}, ${mid.y})`}
          opacity={interpolate(drawProgress, [0.5, 1], [0, 1])}
        >
          <rect
            x={-Math.max(70, connection.label.length * 7.2 + 20)}
            y={-19}
            width={Math.max(140, connection.label.length * 14.4 + 40)}
            height={38}
            rx={19}
            fill={THEME.bgElevated}
            stroke={palette.border}
            strokeWidth={1.5}
          />
          <text
            x={0}
            y={6}
            textAnchor="middle"
            fill={palette.text}
            fontFamily={FONT_MONO}
            fontWeight={700}
            fontSize={18}
          >
            {connection.label}
          </text>
        </g>
      ) : null}
    </svg>
  );
};
