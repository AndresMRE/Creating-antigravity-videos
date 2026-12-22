import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ACCENTS, FONT_MONO, FONT_SANS, THEME } from "../engine/theme/tokens";
import type { NodeHighlightResult } from "../engine/timeline/state";
import type { CalloutSceneNode } from "../engine/timeline/schema";
import { BrandIcon, resolveSimpleIcon } from "./icons/BrandIcon";

type CalloutBadgeProps = {
  node: CalloutSceneNode;
  highlight: NodeHighlightResult;
};

export const CalloutBadge: React.FC<CalloutBadgeProps> = ({ node, highlight }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < node.enterAtFrame) return null;
  if (node.exitAtFrame !== undefined && frame > node.exitAtFrame) return null;

  const width = node.width ?? 680;
  const height = 136;
  const enter = spring({
    frame: frame - node.enterAtFrame,
    fps,
    config: { damping: 14, stiffness: 190, mass: 0.7 },
  });

  const palette = ACCENTS[highlight.isHighlighted ? highlight.accent : (node.data.accent ?? "amber")];
  const slideY = interpolate(enter, [0, 1], [18, 0]);
  const opacity = enter * (highlight.isDimmed ? 0.35 : 1);

  return (
    <div
      data-qa-node={node.id}
      style={{
        position: "absolute",
        left: node.x - width / 2,
        top: node.y - height / 2,
        width,
        minHeight: height,
        borderRadius: 18,
        backgroundColor: THEME.bgElevated,
        border: `2px solid ${palette.border}`,
        boxShadow: `0 16px 40px rgba(0,0,0,0.5), 0 0 28px ${palette.glow}`,
        padding: "18px 24px",
        boxSizing: "border-box",
        opacity,
        transform: `translateY(${slideY}px)`,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        gap: 6,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        {node.data.icon && resolveSimpleIcon(node.data.icon) ? (
          <BrandIcon
            slug={node.data.icon}
            size={28}
            color={palette.text}
            useBrandColor={node.data.useBrandColor}
          />
        ) : null}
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
            }}
          >
            {node.data.badge}
          </span>
        ) : null}
        <span
          data-qa-text={`${node.id}:title`}
          style={{
            fontFamily: FONT_SANS,
            fontWeight: 600,
            fontSize: 26,
            color: THEME.textPrimary,
          }}
        >
          {node.data.title}
        </span>
      </div>

      {node.data.body ? (
        <div
          data-qa-text={`${node.id}:body`}
          style={{
            fontFamily: FONT_MONO,
            fontSize: 19,
            color: THEME.textSecondary,
          }}
        >
          {node.data.body}
        </div>
      ) : null}
    </div>
  );
};
