export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;
export const VIDEO_FPS = 30;
export { FONT_DISPLAY, FONT_MONO, FONT_SANS } from "./fonts";

export const SAFE_AREA = {
  top: 140,
  bottom: 420,
  left: 64,
  right: 110,
  contentWidth: VIDEO_WIDTH - 64 - 110,
  contentHeight: VIDEO_HEIGHT - 140 - 420,
} as const;

export type AccentName = "cyan" | "emerald" | "amber" | "violet" | "rose";

export type AccentPalette = {
  solid: string;
  softBg: string;
  border: string;
  glow: string;
  text: string;
};

export const ACCENTS: Record<AccentName, AccentPalette> = {
  cyan: {
    solid: "#06B6D4",
    softBg: "rgba(6, 182, 212, 0.14)",
    border: "rgba(6, 182, 212, 0.72)",
    glow: "rgba(6, 182, 212, 0.45)",
    text: "#67E8F9",
  },
  emerald: {
    solid: "#10B981",
    softBg: "rgba(16, 185, 129, 0.14)",
    border: "rgba(16, 185, 129, 0.72)",
    glow: "rgba(16, 185, 129, 0.45)",
    text: "#6EE7B7",
  },
  amber: {
    solid: "#F59E0B",
    softBg: "rgba(245, 158, 11, 0.14)",
    border: "rgba(245, 158, 11, 0.72)",
    glow: "rgba(245, 158, 11, 0.45)",
    text: "#FCD34D",
  },
  violet: {
    solid: "#8B5CF6",
    softBg: "rgba(139, 92, 246, 0.14)",
    border: "rgba(139, 92, 246, 0.72)",
    glow: "rgba(139, 92, 246, 0.45)",
    text: "#C4B5FD",
  },
  rose: {
    solid: "#F43F5E",
    softBg: "rgba(244, 63, 94, 0.14)",
    border: "rgba(244, 63, 94, 0.72)",
    glow: "rgba(244, 63, 94, 0.45)",
    text: "#FDA4AF",
  },
};

export const THEME = {
  bgPrimary: "#0B0F19",
  bgElevated: "#0F1629",
  bgCard: "#111827",
  bgCardHeader: "#182235",
  bgCode: "#0D1322",
  borderSubtle: "rgba(148, 163, 184, 0.18)",
  borderStrong: "rgba(148, 163, 184, 0.34)",
  textPrimary: "#F8FAFC",
  textSecondary: "#94A3B8",
  textMuted: "#64748B",
  gridDot: "rgba(148, 163, 184, 0.16)",
  gridLine: "rgba(148, 163, 184, 0.05)",
} as const;
