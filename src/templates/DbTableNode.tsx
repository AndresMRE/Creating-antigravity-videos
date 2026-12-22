import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ACCENTS, FONT_MONO, FONT_SANS, THEME } from "../engine/theme/tokens";
import {
  DB_HEADER_HEIGHT,
  DB_PADDING_BOTTOM,
  DB_ROW_HEIGHT,
  type NodeHighlightResult,
} from "../engine/timeline/state";
import type { DbTableSceneNode } from "../engine/timeline/schema";

type DbTableNodeProps = {
  node: DbTableSceneNode;
  highlight: NodeHighlightResult;
};

const KeyIcon: React.FC<{ color: string }> = ({ color }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
    <circle cx="8" cy="15" r="4.5" stroke={color} strokeWidth="2.2" />
    <path d="M11.5 12L20 3.5M17 6.5L19.5 9M14.5 9L17 11.5" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
  </svg>
);

const LinkIcon: React.FC<{ color: string }> = ({ color }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
    <path
      d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"
      stroke={color}
      strokeWidth="2.2"
      strokeLinecap="round"
    />
    <path
      d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"
      stroke={color}
      strokeWidth="2.2"
      strokeLinecap="round"
    />
  </svg>
);

const DbIcon: React.FC<{ color: string }> = ({ color }) => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    <ellipse cx="12" cy="5.5" rx="7.5" ry="2.8" stroke={color} strokeWidth="2" />
    <path d="M4.5 5.5v6.5c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8V5.5" stroke={color} strokeWidth="2" />
    <path d="M4.5 12v6.5c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8V12" stroke={color} strokeWidth="2" />
  </svg>
);

export const DbTableNode: React.FC<DbTableNodeProps> = ({ node, highlight }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < node.enterAtFrame) return null;
  if (node.exitAtFrame !== undefined && frame > node.exitAtFrame) return null;

  const width = node.width ?? 760;
  const height =
    DB_HEADER_HEIGHT + node.data.columns.length * DB_ROW_HEIGHT + DB_PADDING_BOTTOM;

  const enterProgress = spring({
    frame: frame - node.enterAtFrame,
    fps,
    config: { damping: 16, stiffness: 150, mass: 0.85 },
  });

  const slideY = interpolate(enterProgress, [0, 1], [34, 0]);
  const baseOpacity = highlight.isDimmed ? 0.34 : 1;
  const opacity = enterProgress * baseOpacity;
  const accentPalette = ACCENTS[highlight.accent];
  const hasSubTarget = highlight.subTargets.size > 0;
  const borderColor = highlight.isHighlighted ? accentPalette.border : THEME.borderStrong;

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
        border: `2px solid ${borderColor}`,
        boxShadow: highlight.isHighlighted
          ? `0 20px 50px rgba(0,0,0,0.6), 0 0 38px ${accentPalette.glow}`
          : "0 18px 42px rgba(0,0,0,0.5)",
        opacity,
        transform: `translateY(${slideY}px) scale(${highlight.isHighlighted && !hasSubTarget ? 1.02 : 1})`,
        overflow: "hidden",
      }}
    >
      {/* Header */}
      <div
        style={{
          height: DB_HEADER_HEIGHT,
          backgroundColor: THEME.bgCardHeader,
          borderBottom: `1px solid ${THEME.borderSubtle}`,
          padding: "0 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <DbIcon color={highlight.isHighlighted ? accentPalette.text : ACCENTS.cyan.text} />
          <span
            data-qa-text={`${node.id}:title`}
            style={{
              fontFamily: FONT_MONO,
              fontWeight: 700,
              fontSize: 28,
              color: THEME.textPrimary,
              whiteSpace: "nowrap",
            }}
          >
            {node.data.tableName}
          </span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          {highlight.badgeText ? (
            <span
              style={{
                fontFamily: FONT_SANS,
                fontWeight: 600,
                fontSize: 18,
                padding: "4px 12px",
                borderRadius: 999,
                backgroundColor: accentPalette.softBg,
                border: `1px solid ${accentPalette.border}`,
                color: accentPalette.text,
              }}
            >
              {highlight.badgeText}
            </span>
          ) : null}
          {node.data.engine ? (
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 17,
                padding: "4px 12px",
                borderRadius: 8,
                backgroundColor: "rgba(148, 163, 184, 0.1)",
                color: THEME.textSecondary,
              }}
            >
              {node.data.engine}
            </span>
          ) : null}
        </div>
      </div>

      {/* Columns */}
      <div style={{ paddingBottom: DB_PADDING_BOTTOM }}>
        {node.data.columns.map((col, idx) => {
          const isRowHighlighted = highlight.subTargets.has(col.name);
          const dimRow = highlight.isHighlighted && hasSubTarget && !isRowHighlighted;
          const rowBg = isRowHighlighted
            ? accentPalette.softBg
            : idx % 2 === 1
              ? "rgba(255,255,255,0.015)"
              : "transparent";

          return (
            <div
              key={col.name}
              style={{
                height: DB_ROW_HEIGHT,
                padding: "0 24px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                backgroundColor: rowBg,
                borderLeft: isRowHighlighted
                  ? `5px solid ${accentPalette.solid}`
                  : "5px solid transparent",
                opacity: dimRow ? 0.36 : 1,
                transform: isRowHighlighted ? "scale(1.012)" : "scale(1)",
                transformOrigin: "left center",
                transition: "opacity 0.15s ease",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12, minWidth: 0 }}>
                <div style={{ width: 22, display: "flex", justifyContent: "center" }}>
                  {col.isPk ? (
                    <KeyIcon color={ACCENTS.amber.text} />
                  ) : col.isFk ? (
                    <LinkIcon color={ACCENTS.cyan.text} />
                  ) : (
                    <span
                      style={{
                        width: 7,
                        height: 7,
                        borderRadius: 99,
                        backgroundColor: THEME.textMuted,
                      }}
                    />
                  )}
                </div>

                <span
                  data-qa-text={`${node.id}:col:${col.name}`}
                  style={{
                    fontFamily: FONT_MONO,
                    fontWeight: isRowHighlighted || col.isPk || col.isFk ? 700 : 400,
                    fontSize: 23,
                    color: isRowHighlighted ? accentPalette.text : THEME.textPrimary,
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {col.name}
                </span>

                {col.isPk ? (
                  <span
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 15,
                      fontWeight: 700,
                      padding: "2px 8px",
                      borderRadius: 6,
                      backgroundColor: ACCENTS.amber.softBg,
                      color: ACCENTS.amber.text,
                    }}
                  >
                    PK
                  </span>
                ) : null}

                {col.isFk ? (
                  <span
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 15,
                      fontWeight: 700,
                      padding: "2px 8px",
                      borderRadius: 6,
                      backgroundColor: ACCENTS.cyan.softBg,
                      color: ACCENTS.cyan.text,
                    }}
                  >
                    FK
                  </span>
                ) : null}
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                {col.isUnique ? (
                  <span
                    style={{
                      fontFamily: FONT_MONO,
                      fontSize: 14,
                      color: ACCENTS.emerald.text,
                    }}
                  >
                    UNIQUE
                  </span>
                ) : null}
                <span
                  style={{
                    fontFamily: FONT_MONO,
                    fontSize: 20,
                    color: isRowHighlighted ? THEME.textPrimary : THEME.textSecondary,
                  }}
                >
                  {col.type}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
