import React from "react";
import { AbsoluteFill } from "remotion";
import { TechBackground } from "../../engine/components/TechBackground";
import { FONT_MONO, FONT_SANS, THEME } from "../../engine/theme/tokens";
import { CatActor2D } from "./CatActor2D";
import type { CatExpression, CatPose, Character2DConfig } from "./types";

export type CharacterStudioProps = Character2DConfig & {
  pose?: CatPose;
  expression?: CatExpression;
};

export const CharacterStudio: React.FC<CharacterStudioProps> = (props) => {
  const { pose = "explaining", expression = "neutral", ...charConfig } = props;

  return (
    <AbsoluteFill style={{ backgroundColor: THEME.bgPrimary }}>
      <TechBackground offsetX={0} offsetY={0} zoom={1} accent="cyan" />

      <div
        style={{
          position: "absolute",
          top: 90,
          left: 64,
          right: 64,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div>
          <div style={{ fontFamily: FONT_SANS, fontWeight: 600, fontSize: 36, color: THEME.textPrimary }}>
            {charConfig.name || charConfig.id}
          </div>
          <div style={{ fontFamily: FONT_MONO, fontSize: 20, color: "#67E8F9", marginTop: 6 }}>
            Plantilla Interactiva 2D · Edita los Props en Remotion Studio
          </div>
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          top: 280,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <CatActor2D config={charConfig} pose={pose} expression={expression} scale={1.65} />
      </div>

      <div
        style={{
          position: "absolute",
          bottom: 90,
          left: 64,
          right: 64,
          backgroundColor: THEME.bgCode,
          border: `1.5px solid ${THEME.borderStrong}`,
          borderRadius: 18,
          padding: 24,
        }}
      >
        <div style={{ fontFamily: FONT_MONO, fontSize: 17, color: "#94A3B8", marginBottom: 10 }}>
          JSON generado (copiar en src/templates/characters/&lt;id&gt;.json):
        </div>
        <pre
          style={{
            margin: 0,
            fontFamily: FONT_MONO,
            fontSize: 15,
            lineHeight: 1.45,
            color: "#E2E8F0",
            whiteSpace: "pre-wrap",
          }}
        >
          {JSON.stringify(charConfig, null, 2)}
        </pre>
      </div>
    </AbsoluteFill>
  );
};
