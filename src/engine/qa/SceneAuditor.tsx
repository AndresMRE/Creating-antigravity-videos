import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import { VIDEO_HEIGHT, VIDEO_WIDTH } from "../theme/tokens";

export type QaWarning = {
  tipo: "overflow" | "fuera" | "solape";
  que: string;
};

type SceneAuditorProps = {
  activeLabel: string;
};

export const SceneAuditor: React.FC<SceneAuditorProps> = ({ activeLabel }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  React.useEffect(() => {
    if (typeof document === "undefined") return;
    const avisos: QaWarning[] = [];

    const textEls = document.querySelectorAll<HTMLElement>("[data-qa-text]");
    textEls.forEach((el) => {
      if (el.scrollWidth > el.clientWidth + 2) {
        avisos.push({
          tipo: "overflow",
          que: `Texto recortado en "${el.dataset.qaText ?? "elemento"}" (${el.scrollWidth}px > ${el.clientWidth}px)`,
        });
      }
    });

    const nodeEls = Array.from(document.querySelectorAll<HTMLElement>("[data-qa-node]"));
    const rects: { id: string; rect: DOMRect; opacity: number }[] = [];

    for (const el of nodeEls) {
      const style = window.getComputedStyle(el);
      const opacity = parseFloat(style.opacity || "1");
      if (opacity < 0.1) continue;
      const rect = el.getBoundingClientRect();
      const id = el.dataset.qaNode ?? "nodo";
      rects.push({ id, rect, opacity });

      const margin = 12;
      if (
        rect.left < -margin ||
        rect.right > VIDEO_WIDTH + margin ||
        rect.top < -margin ||
        rect.bottom > VIDEO_HEIGHT + margin
      ) {
        avisos.push({
          tipo: "fuera",
          que: `Nodo "${id}" se sale del encuadre (${Math.round(rect.left)},${Math.round(rect.top)} → ${Math.round(rect.right)},${Math.round(rect.bottom)})`,
        });
      }
    }

    for (let i = 0; i < rects.length; i++) {
      for (let j = i + 1; j < rects.length; j++) {
        const a = rects[i];
        const b = rects[j];
        const ox = Math.max(0, Math.min(a.rect.right, b.rect.right) - Math.max(a.rect.left, b.rect.left));
        const oy = Math.max(0, Math.min(a.rect.bottom, b.rect.bottom) - Math.max(a.rect.top, b.rect.top));
        const overlapArea = ox * oy;
        const minArea = Math.min(a.rect.width * a.rect.height, b.rect.width * b.rect.height);
        if (minArea > 0 && overlapArea / minArea > 0.22 && a.opacity > 0.5 && b.opacity > 0.5) {
          avisos.push({
            tipo: "solape",
            que: `Solape visual entre "${a.id}" y "${b.id}" (${Math.round((overlapArea / minArea) * 100)}%)`,
          });
        }
      }
    }

    console.log(
      "REVISION " +
        JSON.stringify({
          frame,
          t: Math.round((frame / fps) * 100) / 100,
          label: activeLabel,
          avisos,
        }),
    );
  }, [frame, fps, activeLabel]);

  return null;
};
