import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ACCENTS, FONT_MONO, FONT_SANS, THEME, type AccentName } from "../engine/theme/tokens";
import type { CustomTemplateNode } from "../engine/timeline/schema";
import type { NodeHighlightResult } from "../engine/timeline/state";

type Stage2DVariant =
  | "dining-table"
  | "kitchen-stove"
  | "kitchen-overload"
  | "phone-tiktok"
  | "server-rack";

type Stage2DProps = {
  node: CustomTemplateNode;
  highlight: NodeHighlightResult;
};

export const Stage2DNode: React.FC<Stage2DProps> = ({ node, highlight }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < node.enterAtFrame) return null;
  if (node.exitAtFrame !== undefined && frame > node.exitAtFrame) return null;

  const variant = String(node.data.variant ?? "dining-table") as Stage2DVariant;
  const label = String(node.data.label ?? "Escenario 2D");
  const badge = node.data.badge ? String(node.data.badge) : undefined;
  const footer = node.data.footer ? String(node.data.footer) : undefined;
  const accentKey = (
    highlight.isHighlighted ? highlight.accent : ((node.data.accent as AccentName | undefined) ?? "cyan")
  ) as AccentName;
  const palette = ACCENTS[accentKey] ?? ACCENTS.cyan;

  const width = node.width ?? 420;
  const height = Number(node.data.height ?? 310);

  const enter = spring({
    frame: frame - node.enterAtFrame,
    fps,
    config: { damping: 15, stiffness: 165, mass: 0.85 },
  });

  const slideY = interpolate(enter, [0, 1], [26, 0]);
  const floatY = Math.sin(frame * 0.1) * 3;
  const fastPulse = (Math.sin(frame * 0.35) + 1) / 2;

  return (
    <div
      data-qa-node={node.id}
      style={{
        position: "absolute",
        left: node.x - width / 2,
        top: node.y - height / 2,
        width,
        height,
        borderRadius: 24,
        backgroundColor: THEME.bgCard,
        border: `2.5px solid ${highlight.isHighlighted ? palette.border : THEME.borderStrong}`,
        boxShadow: highlight.isHighlighted
          ? `0 20px 50px rgba(0,0,0,0.6), 0 0 38px ${palette.glow}`
          : "0 16px 40px rgba(0,0,0,0.52)",
        opacity: enter * (highlight.isDimmed ? 0.35 : 1),
        transform: `translateY(${slideY}px)`,
        padding: "18px 22px",
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        overflow: "hidden",
      }}
    >
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, flexShrink: 0 }}>
        <span
          data-qa-text={`${node.id}:label`}
          style={{
            fontFamily: FONT_SANS,
            fontWeight: 700,
            fontSize: 22,
            color: THEME.textPrimary,
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
            flexShrink: 0,
          }}
        >
          {label}
        </span>
        {badge ? (
          <span
            data-qa-text={`${node.id}:badge`}
            style={{
              fontFamily: FONT_MONO,
              fontWeight: 700,
              fontSize: 15,
              padding: "4px 11px",
              borderRadius: 999,
              backgroundColor: palette.softBg,
              color: palette.text,
              border: `1.5px solid ${palette.border}`,
              whiteSpace: "nowrap",
            }}
          >
            {badge}
          </span>
        ) : null}
      </div>

      {/* Center 2D Illustrated Vector Stage */}
      <div style={{ flex: 1, minHeight: 0, width: "100%", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden", padding: "4px 0" }}>
        {variant === "dining-table" ? (
          <svg width="320" height="175" viewBox="0 0 320 175" style={{ maxWidth: "100%", maxHeight: "100%", width: "auto", height: "auto" }}>
            {/* Warm restaurant lamp glow */}
            <line x1="160" y1="0" x2="160" y2="20" stroke="#94A3B8" strokeWidth="3" />
            <path d="M 134 34 L 186 34 L 174 16 L 146 16 Z" fill="#F59E0B" stroke="#0B0F19" strokeWidth="2.5" />
            <ellipse cx="160" cy="68" rx="95" ry="34" fill="rgba(245, 158, 11, 0.10)" />

            {/* Menu stand & Service bell + Heart Dish on table */}
            <g transform={`translate(0, ${floatY * 0.4})`}>
              {/* Menu book */}
              <rect x="68" y="62" width="46" height="54" rx="6" fill="#0EA5E9" stroke="#0B0F19" strokeWidth="2.5" />
              <line x1="78" y1="76" x2="104" y2="76" stroke="#F8FAFC" strokeWidth="3" strokeLinecap="round" />
              <line x1="78" y1="88" x2="100" y2="88" stroke="#BAE6FD" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="78" y1="98" x2="96" y2="98" stroke="#BAE6FD" strokeWidth="2.5" strokeLinecap="round" />

              {/* Plate with TikTok video/like dish */}
              <ellipse cx="168" cy="108" rx="36" ry="10" fill="#E2E8F0" stroke="#0B0F19" strokeWidth="2.5" />
              <path
                d="M 168 101 C 168 101, 154 91, 154 83 C 154 78, 160 75, 165 79 L 168 82 L 171 79 C 176 75, 182 78, 182 83 C 182 91, 168 101, 168 101 Z"
                fill="#F43F5E"
                stroke="#0B0F19"
                strokeWidth="2"
              />

              {/* Call bell */}
              <path d="M 222 112 C 222 96, 250 96, 250 112 Z" fill="#FBBF24" stroke="#0B0F19" strokeWidth="2.5" />
              <circle cx="236" cy="96" r="3.5" fill="#FDE68A" stroke="#0B0F19" strokeWidth="2" />
              <rect x="218" y="112" width="36" height="5" rx="2.5" fill="#64748B" stroke="#0B0F19" strokeWidth="2" />
            </g>

            {/* Dining table + tablecloth */}
            <rect x="138" y="124" width="44" height="44" fill="#334155" stroke="#0B0F19" strokeWidth="2.5" />
            <rect x="108" y="162" width="104" height="9" rx="4.5" fill="#475569" stroke="#0B0F19" strokeWidth="2.5" />
            <rect x="38" y="115" width="244" height="14" rx="7" fill="#F8FAFC" stroke="#0B0F19" strokeWidth="2.8" />
            <path
              d="M 44 126 Q 68 142 92 126 Q 116 142 140 126 Q 164 142 188 126 Q 212 142 236 126 Q 258 142 276 126 L 276 118 L 44 118 Z"
              fill="#38BDF8"
              stroke="#0B0F19"
              strokeWidth="2.4"
            />
          </svg>
        ) : variant === "kitchen-stove" ? (
          <svg width="330" height="175" viewBox="0 0 330 175" style={{ maxWidth: "100%", maxHeight: "100%", width: "auto", height: "auto" }}>
            {/* Range hood */}
            <path d="M 52 8 L 208 8 L 228 32 L 32 32 Z" fill="#334155" stroke="#0B0F19" strokeWidth="2.6" />

            {/* Animated cooking steam */}
            <g stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" fill="none" opacity={0.65}>
              <path d={`M 92 ${62 + floatY} Q 86 ${48 + floatY} 94 ${38 + floatY}`} />
              <path d={`M 112 ${60 - floatY} Q 118 ${46 - floatY} 110 ${36 - floatY}`} />
              <path d={`M 172 ${64 + floatY} Q 166 ${50 + floatY} 174 ${40 + floatY}`} />
            </g>

            {/* Stock pot & Skillet on burners */}
            <rect x="72" y="66" width="58" height="40" rx="6" fill="#CBD5E1" stroke="#0B0F19" strokeWidth="2.6" />
            <rect x="66" y="62" width="70" height="8" rx="4" fill="#E2E8F0" stroke="#0B0F19" strokeWidth="2.4" />
            <rect x="150" y="84" width="54" height="22" rx="5" fill="#475569" stroke="#0B0F19" strokeWidth="2.6" />
            <line x1="204" y1="90" x2="226" y2="84" stroke="#1E293B" strokeWidth="6" strokeLinecap="round" />

            {/* Glowing gas flames */}
            <ellipse cx="101" cy="110" rx="22" ry="5" fill="#38BDF8" opacity={0.7 + fastPulse * 0.3} />
            <ellipse cx="177" cy="110" rx="20" ry="5" fill="#F59E0B" opacity={0.7 + fastPulse * 0.3} />

            {/* Stainless steel stove body */}
            <rect x="38" y="112" width="188" height="54" rx="8" fill="#64748B" stroke="#0B0F19" strokeWidth="2.8" />
            <rect x="54" y="128" width="66" height="28" rx="5" fill="#1E293B" stroke="#0B0F19" strokeWidth="2.2" />
            <rect x="144" y="128" width="66" height="28" rx="5" fill="#1E293B" stroke="#0B0F19" strokeWidth="2.2" />
            <circle cx="72" cy="120" r="4" fill="#10B981" />
            <circle cx="92" cy="120" r="4" fill="#10B981" />
            <circle cx="164" cy="120" r="4" fill="#F59E0B" />
            <circle cx="184" cy="120" r="4" fill="#F59E0B" />

            {/* Swinging Kitchen Door (Restricted access) */}
            <rect x="242" y="24" width="68" height="142" rx="8" fill="#1E293B" stroke="#F43F5E" strokeWidth="2.6" />
            <circle cx="276" cy="66" r="16" fill="#0F172A" stroke="#94A3B8" strokeWidth="2.5" />
            <line x1="265" y1="55" x2="287" y2="77" stroke="#F43F5E" strokeWidth="3.5" />
            <rect x="252" y="98" width="48" height="18" rx="4" fill="#F43F5E" />
            <text x="276" y="111" textAnchor="middle" fill="#FFFFFF" fontFamily={FONT_MONO} fontWeight="700" fontSize="11">
              STAFF
            </text>
          </svg>
        ) : variant === "kitchen-overload" ? (
          <svg width="330" height="175" viewBox="0 0 330 175" style={{ maxWidth: "100%", maxHeight: "100%", width: "auto", height: "auto" }}>
            {/* Red flashing siren & smoke clouds */}
            <circle cx="165" cy="24" r={14 + fastPulse * 8} fill="rgba(244, 63, 94, 0.28)" />
            <path d="M 153 32 C 153 16, 177 16, 177 32 Z" fill="#F43F5E" stroke="#0B0F19" strokeWidth="2.5" />
            <rect x="148" y="32" width="34" height="6" rx="3" fill="#334155" />

            {/* Smoke + fire flames */}
            <g transform={`translate(0, ${-fastPulse * 4})`}>
              <circle cx="105" cy="52" r="16" fill="#475569" opacity="0.75" />
              <circle cx="128" cy="44" r="20" fill="#64748B" opacity="0.7" />
              <circle cx="206" cy="50" r="17" fill="#475569" opacity="0.75" />
            </g>
            <path
              d="M 92 108 C 88 82, 104 72, 108 58 C 116 74, 128 70, 124 108 Z"
              fill="#F43F5E"
              stroke="#0B0F19"
              strokeWidth="2.2"
            />
            <path
              d="M 184 108 C 180 80, 198 70, 202 56 C 210 72, 222 72, 218 108 Z"
              fill="#F59E0B"
              stroke="#0B0F19"
              strokeWidth="2.2"
            />

            {/* Overheated stove + overflowing order tickets */}
            <rect x="56" y="108" width="218" height="56" rx="10" fill="#7F1D1D" stroke="#F43F5E" strokeWidth="3" />
            <rect x="74" y="122" width="112" height="28" rx="6" fill="#0B0F19" />
            <text x="130" y="141" textAnchor="middle" fill="#FDA4AF" fontFamily={FONT_MONO} fontWeight="700" fontSize="15">
              CPU 100% · 503
            </text>
            {/* Pile of pending tickets */}
            <rect x="202" y="116" width="22" height="36" rx="3" fill="#FEF3C7" stroke="#0B0F19" strokeWidth="2" transform="rotate(-8 213 134)" />
            <rect x="220" y="116" width="22" height="36" rx="3" fill="#FDE68A" stroke="#0B0F19" strokeWidth="2" transform="rotate(9 231 134)" />
            <rect x="236" y="118" width="22" height="36" rx="3" fill="#FCA5A5" stroke="#0B0F19" strokeWidth="2" transform="rotate(18 247 136)" />
          </svg>
        ) : variant === "phone-tiktok" ? (
          <svg width="260" height="190" viewBox="0 0 260 190" style={{ maxWidth: "100%", maxHeight: "100%", width: "auto", height: "auto" }}>
            {/* Smartphone body */}
            <rect x="72" y="6" width="116" height="178" rx="20" fill="#0F172A" stroke="#38BDF8" strokeWidth="3" />
            <rect x="112" y="13" width="36" height="5" rx="2.5" fill="#334155" />

            {/* Active video screen */}
            <rect x="80" y="24" width="100" height="142" rx="12" fill="#182235" />
            {/* Play triangle / swipe motion */}
            <g transform={`translate(0, ${floatY})`}>
              <circle cx="124" cy="88" r="22" fill="rgba(6, 182, 212, 0.2)" stroke="#06B6D4" strokeWidth="2.4" />
              <polygon points="119,78 119,98 135,88" fill="#38BDF8" />
            </g>

            {/* Right-side TikTok action bar (Heart + Comment + Share) */}
            <path
              d="M 164 82 C 164 82, 155 75, 155 70 C 155 67, 159 65, 162 68 L 164 70 L 166 68 C 169 65, 173 67, 173 70 C 173 75, 164 82, 164 82 Z"
              fill="#F43F5E"
            />
            <rect x="157" y="92" width="14" height="11" rx="4" fill="#E2E8F0" />
            <circle cx="164" cy="116" r="6" fill="#38BDF8" />

            {/* Bottom caption lines */}
            <rect x="88" y="140" width="52" height="6" rx="3" fill="#F8FAFC" />
            <rect x="88" y="151" width="72" height="5" rx="2.5" fill="#94A3B8" />
          </svg>
        ) : (
          /* server-rack */
          <svg width="300" height="180" viewBox="0 0 300 180" style={{ maxWidth: "100%", maxHeight: "100%", width: "auto", height: "auto" }}>
            {/* Heavy physical server rack cabinet (headless: no screen/keyboard) */}
            <rect x="34" y="10" width="232" height="160" rx="12" fill="#0F172A" stroke="#10B981" strokeWidth="3" />
            {[24, 65, 106].map((yPos, idx) => (
              <g key={yPos}>
                <rect x="50" y={yPos} width="200" height="31" rx="6" fill="#1E293B" stroke="#334155" strokeWidth="2" />
                <circle
                  cx="68"
                  cy={yPos + 15.5}
                  r="5"
                  fill={idx === 1 && fastPulse > 0.5 ? "#38BDF8" : "#10B981"}
                />
                <circle
                  cx="84"
                  cy={yPos + 15.5}
                  r="5"
                  fill={fastPulse > 0.4 ? "#10B981" : "#065F46"}
                />
                <line x1="108" y1={yPos + 10.5} x2="232" y2={yPos + 10.5} stroke="#475569" strokeWidth="3" strokeLinecap="round" />
                <line x1="108" y1={yPos + 20.5} x2="210" y2={yPos + 20.5} stroke="#334155" strokeWidth="3" strokeLinecap="round" />
              </g>
            ))}
            <text x="150" y="156" textAnchor="middle" fill="#6EE7B7" fontFamily={FONT_MONO} fontWeight="700" fontSize="11.5">
              SIN MONITOR · SIN TECLADO
            </text>
          </svg>
        )}
      </div>

      {/* Optional Footer */}
      {footer ? (
        <div
          data-qa-text={`${node.id}:footer`}
          style={{
            fontFamily: FONT_MONO,
            fontSize: 16,
            fontWeight: 600,
            color: THEME.textSecondary,
            textAlign: "center",
            borderTop: `1px solid ${THEME.borderSubtle}`,
            paddingTop: 8,
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
            flexShrink: 0,
          }}
        >
          {footer}
        </div>
      ) : null}
    </div>
  );
};
