import React from "react";
import { AbsoluteFill } from "remotion";
import { VIDEO_HEIGHT, VIDEO_WIDTH } from "../theme/tokens";

type CameraFocusProps = {
  offsetX: number;
  offsetY: number;
  zoom: number;
  children: React.ReactNode;
};

export const CameraFocus: React.FC<CameraFocusProps> = ({
  offsetX,
  offsetY,
  zoom,
  children,
}) => {
  return (
    <AbsoluteFill
      style={{
        width: VIDEO_WIDTH,
        height: VIDEO_HEIGHT,
        transformOrigin: "50% 50%",
        transform: `translate3d(${offsetX.toFixed(2)}px, ${offsetY.toFixed(2)}px, 0) scale(${zoom.toFixed(4)})`,
        willChange: "transform",
      }}
    >
      {children}
    </AbsoluteFill>
  );
};
