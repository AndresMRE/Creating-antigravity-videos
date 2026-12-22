import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from "remotion";
import { useArqFonts } from "../theme/fonts";
import { TechBackground } from "../components/TechBackground";
import { CameraFocus } from "../camera/CameraFocus";
import { DynamicCaptions } from "../captions/DynamicCaptions";
import { SceneAuditor } from "../qa/SceneAuditor";
import {
  getActiveHighlights,
  getNodeHighlightState,
  resolveCameraTransform,
} from "./state";
import type { SceneConfig } from "./schema";
import { renderTemplateNode } from "../../templates/registry";
import { AnimatedConnector } from "../../templates/AnimatedConnector";
import { Architecture3DScene } from "../../templates/three/Architecture3DScene";

export type SceneRendererProps = {
  config: SceneConfig;
  revisar?: boolean;
};

export const SceneRenderer: React.FC<SceneRendererProps> = ({
  config,
  revisar = false,
}) => {
  const fontsReady = useArqFonts(React);
  const frame = useCurrentFrame();

  const highlightState = getActiveHighlights(config, frame);
  const cam = resolveCameraTransform(config, frame);
  const activeTarget = highlightState.activeHighlights[0]?.targetId ?? "general";

  if (!fontsReady) {
    return <AbsoluteFill style={{ backgroundColor: "#0B0F19" }} />;
  }

  return (
    <AbsoluteFill style={{ backgroundColor: "#0B0F19", overflow: "hidden" }}>
      <TechBackground
        offsetX={cam.offsetX}
        offsetY={cam.offsetY}
        zoom={cam.zoom}
        accent={highlightState.primaryAccent}
      />

      {config.layer3d?.enabled ? <Architecture3DScene config={config.layer3d} /> : null}

      <CameraFocus offsetX={cam.offsetX} offsetY={cam.offsetY} zoom={cam.zoom}>
        {config.connections.map((conn) => (
          <AnimatedConnector
            key={conn.id}
            connection={conn}
            nodes={config.nodes}
            dimmed={
              highlightState.dimMode &&
              !highlightState.activeHighlights.some(
                (h) => h.targetId === conn.from || h.targetId === conn.to,
              )
            }
          />
        ))}

        {config.nodes.map((node) => {
          const nodeHighlight = getNodeHighlightState(node.id, highlightState);
          return renderTemplateNode(node, nodeHighlight);
        })}
      </CameraFocus>

      <DynamicCaptions
        captions={config.captions}
        globalHighlights={config.captionHighlights}
      />

      {config.audio?.voiceSrc ? (
        <Audio src={staticFile(config.audio.voiceSrc)} />
      ) : null}

      {config.audio?.musicSrc ? (
        <Audio
          src={staticFile(config.audio.musicSrc)}
          volume={config.audio.musicVolume ?? 0.14}
        />
      ) : null}

      {(config.audio?.sfx ?? []).map((sfx, idx) => (
        <Sequence
          key={`${sfx.frame}-${sfx.sound}-${idx}`}
          from={Math.max(0, sfx.frame)}
          durationInFrames={45}
          layout="none"
        >
          <Audio src={staticFile(`sfx/${sfx.sound}.wav`)} volume={sfx.volume ?? 0.28} />
        </Sequence>
      ))}

      {revisar ? <SceneAuditor activeLabel={activeTarget} /> : null}
    </AbsoluteFill>
  );
};
