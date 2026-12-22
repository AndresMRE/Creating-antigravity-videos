import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ACCENTS, FONT_SANS, THEME } from "../engine/theme/tokens";
import type { NodeHighlightResult } from "../engine/timeline/state";
import type { CustomTemplateNode } from "../engine/timeline/schema";

/**
 * Plantilla base para crear nuevos nodos visuales reutilizables en `src/templates/`.
 * Pasos al crear uno nuevo:
 *  1. Copia este archivo como `MiNuevoNode.tsx`.
 *  2. Regístralo en `src/templates/registry.ts`.
 *  3. Documéntalo en `INDICE.md` y verifica su render con `npm run ficha -- <type>`.
 */
type CustomTemplateProps = {
  node: CustomTemplateNode;
  highlight: NodeHighlightResult;
};

export const CustomTemplateExample: React.FC<CustomTemplateProps> = ({ node, highlight }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < node.enterAtFrame) return null;
  if (node.exitAtFrame !== undefined && frame > node.exitAtFrame) return null;

  const width = node.width ?? 520;
  const height = 160;
  const enter = spring({
    frame: frame - node.enterAtFrame,
    fps,
    config: { damping: 16, stiffness: 160 },
  });

  const palette = ACCENTS[highlight.accent];
  const slideY = interpolate(enter, [0, 1], [24, 0]);

  return (
    <div
      data-qa-node={node.id}
      style={{
        position: "absolute",
        left: node.x - width / 2,
        top: node.y - height / 2,
        width,
        height,
        borderRadius: 18,
        backgroundColor: THEME.bgCard,
        border: `2px solid ${highlight.isHighlighted ? palette.border : THEME.borderStrong}`,
        opacity: enter * (highlight.isDimmed ? 0.35 : 1),
        transform: `translateY(${slideY}px)`,
        padding: 24,
        boxSizing: "border-box",
        fontFamily: FONT_SANS,
        color: THEME.textPrimary,
      }}
    >
      {String(node.data.label ?? node.id)}
    </div>
  );
};
