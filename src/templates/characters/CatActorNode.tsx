import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import type { CatActorSceneNode } from "../../engine/timeline/schema";
import type { NodeHighlightResult } from "../../engine/timeline/state";
import { CatActor2D } from "./CatActor2D";
import { getCharacterConfig } from "./registry";

type CatActorNodeProps = {
  node: CatActorSceneNode;
  highlight: NodeHighlightResult;
};

export const CatActorNode: React.FC<CatActorNodeProps> = ({ node, highlight }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < node.enterAtFrame) return null;
  if (node.exitAtFrame !== undefined && frame > node.exitAtFrame) return null;

  const enter = spring({
    frame: frame - node.enterAtFrame,
    fps,
    config: { damping: 15, stiffness: 160, mass: 0.8 },
  });

  const scale = node.data.scale ?? 1;
  const width = 340 * scale;
  const height = 460 * scale;
  const slideY = interpolate(enter, [0, 1], [30, 0]);
  const charConfig = getCharacterConfig(node.data.character);

  return (
    <div
      data-qa-node={node.id}
      style={{
        position: "absolute",
        left: node.x - width / 2,
        top: node.y - height / 2,
        width,
        height,
        opacity: enter * (highlight.isDimmed ? 0.35 : 1),
        transform: `translateY(${slideY}px)`,
        pointerEvents: "none",
      }}
    >
      <CatActor2D
        config={charConfig}
        pose={node.data.pose}
        expression={node.data.expression}
        facing={node.data.facing}
        scale={scale}
        triggers={node.data.triggers}
      />
    </div>
  );
};
