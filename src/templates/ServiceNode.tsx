import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ACCENTS, FONT_MONO, FONT_SANS, THEME } from "../engine/theme/tokens";
import type { NodeHighlightResult } from "../engine/timeline/state";
import type { ServiceIconType, ServiceSceneNode } from "../engine/timeline/schema";
import { BrandIcon, resolveSimpleIcon } from "./icons/BrandIcon";

type ServiceNodeProps = {
  node: ServiceSceneNode;
  highlight: NodeHighlightResult;
};

const renderIcon = (icon: ServiceIconType, color: string, useBrandColor?: boolean) => {
  if (icon.startsWith("brand:") && resolveSimpleIcon(icon)) {
    return <BrandIcon slug={icon} size={32} color={color} useBrandColor={useBrandColor} />;
  }
  switch (icon) {
    case "api-gateway":
      return (
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none">
          <path d="M4 7h6M4 12h10M4 17h6" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="17.5" cy="12" r="3.5" stroke={color} strokeWidth="2.2" />
        </svg>
      );
    case "redis":
      return (
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none">
          <path d="M12 3l8 4.5-8 4.5-8-4.5L12 3z" stroke={color} strokeWidth="2" strokeLinejoin="round" />
          <path d="M4 12l8 4.5 8-4.5M4 16.5L12 21l8-4.5" stroke={color} strokeWidth="2" strokeLinejoin="round" />
        </svg>
      );
    case "rabbitmq":
    case "kafka":
      return (
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none">
          <rect x="3" y="5" width="7" height="14" rx="2" stroke={color} strokeWidth="2" />
          <rect x="14" y="5" width="7" height="14" rx="2" stroke={color} strokeWidth="2" />
          <path d="M10 12h4" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case "postgres":
      return (
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none">
          <ellipse cx="12" cy="6" rx="7" ry="2.8" stroke={color} strokeWidth="2" />
          <path d="M5 6v12c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8V6" stroke={color} strokeWidth="2" />
        </svg>
      );
    case "llm-agent":
      return (
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none">
          <rect x="5" y="5" width="14" height="14" rx="4" stroke={color} strokeWidth="2" />
          <circle cx="9.5" cy="11" r="1.4" fill={color} />
          <circle cx="14.5" cy="11" r="1.4" fill={color} />
          <path d="M9 15h6" stroke={color} strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case "cloud":
    case "s3":
      return (
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none">
          <path
            d="M7 18h10a4 4 0 0 0 .6-7.95A5.5 5.5 0 0 0 7 8.5 4.5 4.5 0 0 0 7 18z"
            stroke={color}
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "client":
      return (
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none">
          <rect x="7" y="2.5" width="10" height="19" rx="2.5" stroke={color} strokeWidth="2" />
          <path d="M10.5 18.5h3" stroke={color} strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none">
          <rect x="4" y="4" width="16" height="16" rx="3" stroke={color} strokeWidth="2" />
          <path d="M9 9h6v6H9z" stroke={color} strokeWidth="2" />
        </svg>
      );
  }
};

export const ServiceNode: React.FC<ServiceNodeProps> = ({ node, highlight }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < node.enterAtFrame) return null;
  if (node.exitAtFrame !== undefined && frame > node.exitAtFrame) return null;

  const width = node.width ?? 420;
  const height = 152;
  const enter = spring({
    frame: frame - node.enterAtFrame,
    fps,
    config: { damping: 15, stiffness: 170, mass: 0.8 },
  });

  const activeAccent = highlight.isHighlighted
    ? highlight.accent
    : (node.data.accent ?? "cyan");
  const palette = ACCENTS[activeAccent];
  const pulse = highlight.isHighlighted ? 0.85 + 0.15 * Math.sin(frame * 0.25) : 1;
  const opacity = enter * (highlight.isDimmed ? 0.34 : 1);
  const slideY = interpolate(enter, [0, 1], [24, 0]);
  const statusColor =
    node.data.status === "warning"
      ? ACCENTS.amber.solid
      : node.data.status === "idle"
        ? THEME.textMuted
        : ACCENTS.emerald.solid;

  return (
    <div
      data-qa-node={node.id}
      style={{
        position: "absolute",
        left: node.x - width / 2,
        top: node.y - height / 2,
        width,
        height,
        borderRadius: 20,
        backgroundColor: THEME.bgCard,
        border: `2px solid ${highlight.isHighlighted ? palette.border : THEME.borderStrong}`,
        boxShadow: highlight.isHighlighted
          ? `0 18px 46px rgba(0,0,0,0.6), 0 0 34px ${palette.glow}`
          : "0 16px 38px rgba(0,0,0,0.48)",
        opacity,
        transform: `translateY(${slideY}px) scale(${highlight.isHighlighted ? 1.035 : 1})`,
        padding: "20px 24px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        boxSizing: "border-box",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div
          style={{
            width: 52,
            height: 52,
            borderRadius: 14,
            backgroundColor: palette.softBg,
            border: `1px solid ${palette.border}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            opacity: pulse,
          }}
        >
          {renderIcon(node.data.icon, palette.text, node.data.useBrandColor)}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          {node.data.badge ? (
            <span
              style={{
                fontFamily: FONT_MONO,
                fontWeight: 700,
                fontSize: 15,
                padding: "4px 10px",
                borderRadius: 8,
                backgroundColor: palette.softBg,
                color: palette.text,
                border: `1px solid ${palette.border}`,
              }}
            >
              {node.data.badge}
            </span>
          ) : null}
          <span
            style={{
              width: 11,
              height: 11,
              borderRadius: 99,
              backgroundColor: statusColor,
              boxShadow: `0 0 12px ${statusColor}`,
            }}
          />
        </div>
      </div>

      <div>
        <div
          data-qa-text={`${node.id}:label`}
          style={{
            fontFamily: FONT_SANS,
            fontWeight: 600,
            fontSize: 27,
            color: THEME.textPrimary,
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          {node.data.label}
        </div>
        {node.data.subtitle ? (
          <div
            data-qa-text={`${node.id}:sub`}
            style={{
              fontFamily: FONT_MONO,
              fontSize: 17,
              color: THEME.textSecondary,
              marginTop: 2,
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {node.data.subtitle}
          </div>
        ) : null}
      </div>
    </div>
  );
};
