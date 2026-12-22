import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ACCENTS, FONT_MONO, THEME } from "../engine/theme/tokens";
import type { NodeHighlightResult } from "../engine/timeline/state";
import type { CodeBlockSceneNode } from "../engine/timeline/schema";

type CodeBlockOverlayProps = {
  node: CodeBlockSceneNode;
  highlight: NodeHighlightResult;
};

const parseHighlightedLines = (subTargets: Set<string>): Set<number> => {
  const lines = new Set<number>();
  for (const raw of subTargets) {
    if (raw.includes("-")) {
      const [a, b] = raw.split("-").map((n) => parseInt(n.trim(), 10));
      if (!Number.isNaN(a) && !Number.isNaN(b)) {
        for (let i = Math.min(a, b); i <= Math.max(a, b); i++) lines.add(i);
      }
    } else {
      const n = parseInt(raw.trim(), 10);
      if (!Number.isNaN(n)) lines.add(n);
    }
  }
  return lines;
};

const KEYWORDS =
  /\b(SELECT|FROM|WHERE|INSERT|INTO|VALUES|CREATE|TABLE|ALTER|ADD|CONSTRAINT|FOREIGN|KEY|REFERENCES|ON|DELETE|RESTRICT|CASCADE|PRIMARY|NOT|NULL|UUID|VARCHAR|TIMESTAMPTZ|const|let|async|await|return|if|else|export|interface|type|function|import|from)\b/g;

const renderHighlightedCode = (line: string): React.ReactNode => {
  if (line.trim().startsWith("--") || line.trim().startsWith("//")) {
    return <span style={{ color: THEME.textMuted, fontStyle: "italic" }}>{line}</span>;
  }

  const parts: React.ReactNode[] = [];
  let lastIdx = 0;
  const regex = new RegExp(KEYWORDS.source, "g");
  let match: RegExpExecArray | null;
  while ((match = regex.exec(line)) !== null) {
    if (match.index > lastIdx) {
      parts.push(line.slice(lastIdx, match.index));
    }
    parts.push(
      <span key={`${match.index}-${match[0]}`} style={{ color: ACCENTS.cyan.text, fontWeight: 700 }}>
        {match[0]}
      </span>,
    );
    lastIdx = match.index + match[0].length;
  }
  if (lastIdx < line.length) {
    parts.push(line.slice(lastIdx));
  }
  return parts.length > 0 ? parts : line;
};

export const CodeBlockOverlay: React.FC<CodeBlockOverlayProps> = ({ node, highlight }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < node.enterAtFrame) return null;
  if (node.exitAtFrame !== undefined && frame > node.exitAtFrame) return null;

  const width = node.width ?? 860;
  const rawCode = node.data.code;
  const fullLines = rawCode.split("\n");
  const height = 64 + Math.max(2, fullLines.length) * 34 + 24;

  const enter = spring({
    frame: frame - node.enterAtFrame,
    fps,
    config: { damping: 16, stiffness: 160, mass: 0.8 },
  });

  const typing = node.data.typing;
  const visibleChars = typing
    ? Math.floor(
        interpolate(frame, [typing.startFrame, typing.endFrame], [0, rawCode.length], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
      )
    : rawCode.length;

  const displayLines = rawCode.slice(0, visibleChars).split("\n");
  const highlightedLines = parseHighlightedLines(highlight.subTargets);
  const hasLineHighlight = highlightedLines.size > 0;
  const accentPalette = ACCENTS[highlight.accent];
  const slideY = interpolate(enter, [0, 1], [30, 0]);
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
        backgroundColor: THEME.bgCode,
        border: `2px solid ${highlight.isHighlighted ? accentPalette.border : THEME.borderStrong}`,
        boxShadow: highlight.isHighlighted
          ? `0 22px 54px rgba(0,0,0,0.65), 0 0 36px ${accentPalette.glow}`
          : "0 18px 46px rgba(0,0,0,0.55)",
        opacity,
        transform: `translateY(${slideY}px)`,
        overflow: "hidden",
      }}
    >
      {/* Window Bar */}
      <div
        style={{
          height: 54,
          backgroundColor: THEME.bgCardHeader,
          borderBottom: `1px solid ${THEME.borderSubtle}`,
          padding: "0 20px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ width: 12, height: 12, borderRadius: 99, backgroundColor: "#F43F5E" }} />
          <span style={{ width: 12, height: 12, borderRadius: 99, backgroundColor: "#F59E0B" }} />
          <span style={{ width: 12, height: 12, borderRadius: 99, backgroundColor: "#10B981" }} />
        </div>
        <span
          data-qa-text={`${node.id}:filename`}
          style={{
            fontFamily: FONT_MONO,
            fontSize: 18,
            color: THEME.textSecondary,
          }}
        >
          {node.data.filename}
        </span>
        <div style={{ width: 48 }} />
      </div>

      {/* Code Lines */}
      <div style={{ padding: "14px 0" }}>
        {fullLines.map((_, idx) => {
          const lineNumber = idx + 1;
          const lineText = displayLines[idx] ?? "";
          const isLineLit = highlightedLines.has(lineNumber);
          const dimLine = hasLineHighlight && !isLineLit;

          return (
            <div
              key={lineNumber}
              style={{
                minHeight: 34,
                padding: "2px 22px",
                display: "flex",
                alignItems: "center",
                gap: 18,
                backgroundColor: isLineLit ? accentPalette.softBg : "transparent",
                borderLeft: isLineLit
                  ? `4px solid ${accentPalette.solid}`
                  : "4px solid transparent",
                opacity: dimLine ? 0.35 : 1,
              }}
            >
              <span
                style={{
                  width: 28,
                  textAlign: "right",
                  fontFamily: FONT_MONO,
                  fontSize: 18,
                  color: isLineLit ? accentPalette.text : THEME.textMuted,
                  userSelect: "none",
                }}
              >
                {lineNumber}
              </span>
              <pre
                data-qa-text={`${node.id}:line:${lineNumber}`}
                style={{
                  margin: 0,
                  fontFamily: FONT_MONO,
                  fontSize: 20,
                  lineHeight: 1.5,
                  color: THEME.textPrimary,
                  whiteSpace: "pre",
                  overflow: "hidden",
                }}
              >
                {renderHighlightedCode(lineText)}
              </pre>
            </div>
          );
        })}
      </div>
    </div>
  );
};
