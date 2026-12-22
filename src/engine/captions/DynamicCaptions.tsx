import React from "react";
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import type { CaptionCue } from "../timeline/schema";
import { ACCENTS, FONT_DISPLAY, THEME, VIDEO_WIDTH } from "../theme/tokens";

type DynamicCaptionsProps = {
  captions: CaptionCue[];
  globalHighlights?: string[];
};

const normalizeToken = (word: string): string =>
  word.toLowerCase().replace(/[.,;:!?¡¿"'`()[\]{}]/g, "");

export const DynamicCaptions: React.FC<DynamicCaptionsProps> = ({
  captions,
  globalHighlights = [],
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const active = captions.find((c) => frame >= c.startFrame && frame <= c.endFrame);
  if (!active) return null;

  const localFrame = frame - active.startFrame;
  const popScale = spring({
    frame: localFrame,
    fps,
    config: { damping: 16, stiffness: 220, mass: 0.7 },
  });

  const palette = ACCENTS[active.accent ?? "cyan"];
  const isHero = active.variant === "hero";
  const words = active.text.split(/\s+/).filter(Boolean);
  const highlightSet = new Set(
    [...(active.highlightWords ?? []), ...globalHighlights].map(normalizeToken),
  );

  const totalDur = Math.max(1, active.endFrame - active.startFrame);
  const wordProgress = (localFrame / totalDur) * words.length;

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <div
        style={{
          position: "absolute",
          left: 64,
          width: VIDEO_WIDTH - 128,
          top: isHero ? 760 : 1495,
          display: "flex",
          justifyContent: "center",
          transform: `scale(${0.92 + 0.08 * popScale})`,
          opacity: popScale,
        }}
      >
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: isHero ? "10px 18px" : "6px 14px",
            padding: isHero ? "24px 32px" : "16px 26px",
            borderRadius: 22,
            backgroundColor: isHero ? "rgba(11, 15, 25, 0.78)" : "rgba(11, 15, 25, 0.86)",
            border: `1.5px solid ${isHero ? palette.border : THEME.borderSubtle}`,
            boxShadow: isHero
              ? `0 20px 60px rgba(0, 0, 0, 0.65), 0 0 36px ${palette.glow}`
              : "0 14px 36px rgba(0, 0, 0, 0.55)",
            backdropFilter: "blur(8px)",
            maxWidth: 940,
          }}
        >
          {words.map((word, idx) => {
            const clean = normalizeToken(word);
            const isKey = highlightSet.has(clean);
            const isSpoken = wordProgress >= idx;
            const color = isKey
              ? palette.text
              : isSpoken
                ? THEME.textPrimary
                : "rgba(248, 250, 252, 0.55)";
            return (
              <span
                key={`${active.startFrame}-${idx}`}
                style={{
                  fontFamily: FONT_DISPLAY,
                  fontSize: isHero ? 64 : 50,
                  lineHeight: 1.12,
                  letterSpacing: -0.5,
                  color,
                  textShadow: isKey
                    ? `0 0 22px ${palette.glow}`
                    : "0 4px 12px rgba(0,0,0,0.7)",
                }}
              >
                {word}
              </span>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
