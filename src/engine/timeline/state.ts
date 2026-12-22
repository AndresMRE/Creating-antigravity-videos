import { interpolate } from "remotion";
import { ACCENTS, VIDEO_HEIGHT, VIDEO_WIDTH, type AccentName } from "../theme/tokens";
import type {
  CameraCue,
  DbTableSceneNode,
  HighlightEvent,
  SceneConfig,
  SceneNode,
} from "./schema";

export const DB_HEADER_HEIGHT = 68;
export const DB_ROW_HEIGHT = 54;
export const DB_PADDING_BOTTOM = 12;

export const getNodeDimensions = (node: SceneNode): { width: number; height: number } => {
  if (node.type === "db-table") {
    const table = node as DbTableSceneNode;
    const width = table.width ?? 760;
    const height = DB_HEADER_HEIGHT + table.data.columns.length * DB_ROW_HEIGHT + DB_PADDING_BOTTOM;
    return { width, height };
  }
  if (node.type === "service") {
    return { width: node.width ?? 420, height: 152 };
  }
  if (node.type === "code-block") {
    const data = node.data as { code?: string };
    const lines = (data.code ?? "").split("\n").length;
    return { width: node.width ?? 860, height: 64 + Math.max(2, lines) * 34 + 24 };
  }
  if (node.type === "callout") {
    return { width: node.width ?? 680, height: 136 };
  }
  if (node.type === "cat-actor") {
    const scale = (node.data as { scale?: number }).scale ?? 1;
    return { width: 340 * scale, height: 460 * scale };
  }
  if (node.type === "prop-2d") {
    return { width: node.width ?? 380, height: 260 };
  }
  return { width: node.width ?? 520, height: 180 };
};

export type ActiveHighlightState = {
  activeHighlights: HighlightEvent[];
  dimMode: boolean;
  primaryAccent: AccentName;
};

export const getActiveHighlights = (config: SceneConfig, frame: number): ActiveHighlightState => {
  const activeHighlights = config.highlights.filter(
    (h) => frame >= h.startFrame && frame <= h.endFrame,
  );
  const dimMode = activeHighlights.some((h) => h.dimOthers !== false);
  const primaryAccent = activeHighlights[0]?.color ?? "cyan";
  return { activeHighlights, dimMode, primaryAccent };
};

export type NodeHighlightResult = {
  isHighlighted: boolean;
  isDimmed: boolean;
  accent: AccentName;
  subTargets: Set<string>;
  badgeText?: string;
};

export const getNodeHighlightState = (
  nodeId: string,
  state: ActiveHighlightState,
): NodeHighlightResult => {
  const matching = state.activeHighlights.filter((h) => h.targetId === nodeId);
  if (matching.length === 0) {
    return {
      isHighlighted: false,
      isDimmed: state.dimMode,
      accent: state.primaryAccent,
      subTargets: new Set(),
    };
  }
  const subTargets = new Set<string>();
  for (const h of matching) {
    if (h.subTarget) subTargets.add(h.subTarget);
  }
  return {
    isHighlighted: true,
    isDimmed: false,
    accent: matching[0].color,
    subTargets,
    badgeText: matching.find((m) => m.badgeText)?.badgeText,
  };
};

export const resolveAnchorPoint = (
  node: SceneNode,
  anchor?: string,
  otherNode?: SceneNode,
): { x: number; y: number } => {
  const { width, height } = getNodeDimensions(node);
  const halfW = width / 2;
  const halfH = height / 2;

  if (anchor && anchor.startsWith("col:") && node.type === "db-table") {
    const colName = anchor.slice(4);
    const table = node as DbTableSceneNode;
    const idx = table.data.columns.findIndex((c) => c.name === colName);
    if (idx >= 0) {
      const rowCenterY =
        node.y - halfH + DB_HEADER_HEIGHT + idx * DB_ROW_HEIGHT + DB_ROW_HEIGHT / 2;
      const onRight = otherNode ? otherNode.x >= node.x : true;
      return {
        x: onRight ? node.x + halfW : node.x - halfW,
        y: rowCenterY,
      };
    }
  }

  switch (anchor) {
    case "top":
      return { x: node.x, y: node.y - halfH };
    case "bottom":
      return { x: node.x, y: node.y + halfH };
    case "left":
      return { x: node.x - halfW, y: node.y };
    case "right":
      return { x: node.x + halfW, y: node.y };
    default: {
      if (!otherNode) return { x: node.x, y: node.y + halfH };
      const dx = otherNode.x - node.x;
      const dy = otherNode.y - node.y;
      if (Math.abs(dy) >= Math.abs(dx)) {
        return { x: node.x, y: dy >= 0 ? node.y + halfH : node.y - halfH };
      }
      return { x: dx >= 0 ? node.x + halfW : node.x - halfW, y: node.y };
    }
  }
};

const resolveCueTarget = (
  cue: CameraCue,
  nodes: SceneNode[],
): { x: number; y: number; zoom: number } => {
  const centerX = VIDEO_WIDTH / 2;
  const centerY = VIDEO_HEIGHT / 2;

  if (cue.targetId) {
    const target = nodes.find((n) => n.id === cue.targetId);
    if (target) {
      return { x: target.x, y: target.y, zoom: cue.zoom ?? 1.08 };
    }
  }

  if (cue.fitNodeIds && cue.fitNodeIds.length > 0) {
    const matched = nodes.filter((n) => cue.fitNodeIds!.includes(n.id));
    if (matched.length > 0) {
      const avgX = matched.reduce((acc, n) => acc + n.x, 0) / matched.length;
      const avgY = matched.reduce((acc, n) => acc + n.y, 0) / matched.length;
      return { x: avgX, y: avgY, zoom: cue.zoom ?? 0.96 };
    }
  }

  return {
    x: cue.x ?? centerX,
    y: cue.y ?? centerY,
    zoom: cue.zoom ?? 1,
  };
};

const easeInOutCubic = (t: number): number =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

export const resolveCameraTransform = (
  config: SceneConfig,
  frame: number,
): { offsetX: number; offsetY: number; zoom: number; focusX: number; focusY: number } => {
  const centerX = VIDEO_WIDTH / 2;
  const centerY = VIDEO_HEIGHT / 2;
  const cues = config.camera ?? [];
  if (cues.length === 0) {
    return { offsetX: 0, offsetY: 0, zoom: 1, focusX: centerX, focusY: centerY };
  }

  const idx = cues.findIndex((c) => frame >= c.startFrame && frame <= c.endFrame);
  const activeIdx =
    idx >= 0
      ? idx
      : cues.reduce((best, c, i) => (c.startFrame <= frame ? i : best), 0);

  const current = resolveCueTarget(cues[activeIdx], config.nodes);
  const prev =
    activeIdx > 0
      ? resolveCueTarget(cues[activeIdx - 1], config.nodes)
      : { x: centerX, y: centerY, zoom: 1 };

  const transitionFrames = 20;
  const local = frame - cues[activeIdx].startFrame;
  const rawProgress = interpolate(local, [0, transitionFrames], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const k = easeInOutCubic(rawProgress);

  const focusX = prev.x + (current.x - prev.x) * k;
  const focusY = prev.y + (current.y - prev.y) * k;
  const zoom = prev.zoom + (current.zoom - prev.zoom) * k;

  // Keep camera centered around focusX/focusY with gentle clamping so content never flies off-screen
  const offsetX = (centerX - focusX) * 0.45;
  const offsetY = (centerY - focusY) * 0.45;

  return { offsetX, offsetY, zoom, focusX, focusY };
};

export const getAccentPalette = (accent?: AccentName) => ACCENTS[accent ?? "cyan"];
