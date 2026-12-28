import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import type { CatExpression, CatPose, Character2DConfig } from "./types";

type CatActor2DProps = {
  config: Character2DConfig;
  pose?: CatPose;
  expression?: CatExpression;
  facing?: "left" | "right";
  scale?: number;
  triggers?: number[];
};

const darken = (hex: string): string => {
  return hex === "#1E2430" ? "#11151E" : "rgba(0,0,0,0.22)";
};

export const CatActor2D: React.FC<CatActor2DProps> = ({
  config,
  pose = "idle",
  expression = "neutral",
  facing = "right",
  scale = 1,
  triggers = [],
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const tailWag = Math.sin(frame * 0.11) * 9;
  const breathY = Math.sin(frame * 0.08) * 2.5;
  const blink = frame % 110 >= 106;

  // Compute pressing pulse from triggers
  let pressBoost = 0;
  for (const trig of triggers) {
    if (frame >= trig && frame <= trig + 14) {
      const p = spring({
        frame: frame - trig,
        fps,
        config: { damping: 12, stiffness: 260, mass: 0.6 },
      });
      pressBoost = Math.max(pressBoost, Math.sin(p * Math.PI));
    }
  }

  let rightArmAngle = -18;
  let leftArmAngle = 14;
  let headTilt = 0;

  switch (pose) {
    case "explaining":
      rightArmAngle = -58 + Math.sin(frame * 0.16) * 14;
      leftArmAngle = 32 + Math.cos(frame * 0.14) * 10;
      headTilt = Math.sin(frame * 0.08) * 3;
      break;
    case "pointing":
      rightArmAngle = -88 + Math.sin(frame * 0.1) * 4;
      leftArmAngle = 16;
      break;
    case "pressing":
      rightArmAngle = -78 - pressBoost * 24;
      leftArmAngle = 18;
      break;
    case "thinking":
      rightArmAngle = -125;
      leftArmAngle = 22;
      headTilt = -7;
      break;
    case "celebrating":
      rightArmAngle = -138 + Math.sin(frame * 0.25) * 10;
      leftArmAngle = 138 - Math.sin(frame * 0.25) * 10;
      break;
    case "conducting":
      rightArmAngle = -92 + Math.sin(frame * 0.34) * 26;
      leftArmAngle = 44 + Math.cos(frame * 0.24) * 16;
      headTilt = Math.sin(frame * 0.14) * 4;
      break;
    default:
      rightArmAngle = -20 + Math.sin(frame * 0.07) * 4;
      leftArmAngle = 18 - Math.sin(frame * 0.07) * 4;
  }

  const showBellyPatch = config.furPattern === "tuxedo" || config.furPattern === "bicolor";
  const showSocks = config.furPattern === "tuxedo" || config.furPattern === "bicolor";
  const showStripes = config.furPattern === "tabby";
  const stroke = "#0B0F19";

  return (
    <svg
      width={340 * scale}
      height={460 * scale}
      viewBox="0 0 340 460"
      style={{
        overflow: "visible",
        transform: `scaleX(${facing === "left" ? -1 : 1})`,
      }}
    >
      {/* Ground shadow */}
      <ellipse cx="170" cy="436" rx="68" ry="14" fill="rgba(6, 182, 212, 0.14)" />

      {/* Animated feline tail */}
      <g transform={`translate(122, 330) rotate(${tailWag})`}>
        <path
          d="M 0 0 C -58 -6, -86 -54, -64 -96 C -54 -116, -34 -112, -38 -94 C -50 -58, -32 -22, 4 -14 Z"
          fill={config.furPrimary}
          stroke={stroke}
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        {showSocks ? (
          <circle cx="-50" cy="-102" r="10" fill={config.furSecondary} />
        ) : null}
      </g>

      <g transform={`translate(0, ${breathY})`}>
        {/* Hind legs (feline standing posture) */}
        <g>
          {/* Left hind leg */}
          <path
            d="M 134 326 C 118 358, 122 396, 134 422 L 156 422 C 154 392, 152 358, 156 326 Z"
            fill={config.furPrimary}
            stroke={stroke}
            strokeWidth="3.5"
          />
          {/* Right hind leg */}
          <path
            d="M 184 326 C 188 358, 186 392, 184 422 L 206 422 C 218 396, 222 358, 206 326 Z"
            fill={config.furPrimary}
            stroke={stroke}
            strokeWidth="3.5"
          />
          {/* White paws */}
          {showSocks && config.shoes === "none" ? (
            <>
              <ellipse cx="143" cy="424" rx="18" ry="10" fill={config.furSecondary} stroke={stroke} strokeWidth="3" />
              <ellipse cx="197" cy="424" rx="18" ry="10" fill={config.furSecondary} stroke={stroke} strokeWidth="3" />
            </>
          ) : config.shoes === "none" ? (
            <>
              <ellipse cx="143" cy="424" rx="18" ry="10" fill={config.furPrimary} stroke={stroke} strokeWidth="3" />
              <ellipse cx="197" cy="424" rx="18" ry="10" fill={config.furPrimary} stroke={stroke} strokeWidth="3" />
            </>
          ) : null}

          {/* Optional Shoes */}
          {config.shoes !== "none" ? (
            <>
              <rect x="122" y="408" width="40" height="22" rx={config.shoes === "sneakers" ? 11 : 5} fill={config.shoesColor} stroke={stroke} strokeWidth="3" />
              <rect x="178" y="408" width="40" height="22" rx={config.shoes === "sneakers" ? 11 : 5} fill={config.shoesColor} stroke={stroke} strokeWidth="3" />
              {config.shoes === "sneakers" ? (
                <>
                  <path d="M 124 424 H 160" stroke="#F8FAFC" strokeWidth="3" />
                  <path d="M 180 424 H 216" stroke="#F8FAFC" strokeWidth="3" />
                </>
              ) : null}
            </>
          ) : null}
        </g>

        {/* Left Arm (back/side) */}
        <g transform={`translate(128, 224) rotate(${leftArmAngle})`}>
          <rect x="-13" y="0" width="26" height="72" rx="13" fill={config.furPrimary} stroke={stroke} strokeWidth="3.5" />
          <circle cx="0" cy="72" r="14" fill={showSocks ? config.furSecondary : config.furPrimary} stroke={stroke} strokeWidth="3" />
        </g>

        {/* Torso (elongated feline standing body) */}
        <path
          d="M 124 208 C 118 258, 118 320, 134 342 C 154 352, 186 352, 206 342 C 222 320, 222 258, 216 208 C 204 192, 136 192, 124 208 Z"
          fill={config.furPrimary}
          stroke={stroke}
          strokeWidth="3.5"
        />

        {/* Belly tuxedo/bicolor patch */}
        {showBellyPatch ? (
          <path
            d="M 146 204 C 138 256, 140 314, 154 340 C 164 346, 176 346, 186 340 C 200 314, 202 256, 194 204 Z"
            fill={config.furSecondary}
          />
        ) : null}

        {/* Optional Outfit */}
        {config.outfit !== "none" ? (
          <g>
            <path
              d="M 122 206 C 118 248, 120 296, 128 324 L 212 324 C 220 296, 222 248, 218 206 C 204 194, 136 194, 122 206 Z"
              fill={config.outfitColor}
              stroke={stroke}
              strokeWidth="3.5"
            />
            {config.outfit === "vest" || config.outfit === "lab-coat" ? (
              <path d="M 170 206 L 170 324" stroke={stroke} strokeWidth="2.5" />
            ) : null}
            {config.outfit === "hoodie" ? (
              <rect x="148" y="274" width="44" height="28" rx="8" fill={darken(config.outfitColor)} stroke={stroke} strokeWidth="2" />
            ) : null}
            {config.outfit === "conductor" ? (
              <g>
                {/* Open V-neck white shirt front + gold buttons + tailcoat lapels */}
                <polygon points="150,204 190,204 170,278" fill="#F8FAFC" stroke={stroke} strokeWidth="2.5" strokeLinejoin="round" />
                <path d="M 150 204 L 138 242 L 158 258" fill="none" stroke="#94A3B8" strokeWidth="2.5" strokeLinejoin="round" />
                <path d="M 190 204 L 202 242 L 182 258" fill="none" stroke="#94A3B8" strokeWidth="2.5" strokeLinejoin="round" />
                <circle cx="158" cy="284" r="3.5" fill="#FBBF24" stroke={stroke} strokeWidth="1.5" />
                <circle cx="182" cy="284" r="3.5" fill="#FBBF24" stroke={stroke} strokeWidth="1.5" />
                <circle cx="158" cy="304" r="3.5" fill="#FBBF24" stroke={stroke} strokeWidth="1.5" />
                <circle cx="182" cy="304" r="3.5" fill="#FBBF24" stroke={stroke} strokeWidth="1.5" />
              </g>
            ) : null}
            {config.outfit === "waiter" ? (
              <g>
                {/* Crisp white shirt V + formal vest buttons + white waist apron */}
                <polygon points="148,204 192,204 170,262" fill="#F8FAFC" stroke={stroke} strokeWidth="2.5" strokeLinejoin="round" />
                <circle cx="170" cy="274" r="3.2" fill="#FBBF24" stroke={stroke} strokeWidth="1.4" />
                <circle cx="170" cy="290" r="3.2" fill="#FBBF24" stroke={stroke} strokeWidth="1.4" />
                <path d="M 126 300 L 214 300 L 210 338 L 130 338 Z" fill="#F8FAFC" stroke={stroke} strokeWidth="2.8" strokeLinejoin="round" />
                <line x1="170" y1="300" x2="170" y2="336" stroke="#CBD5E1" strokeWidth="2" />
              </g>
            ) : null}
            {config.outfit === "chef" ? (
              <g>
                {/* Double-breasted chef jacket lines & buttons */}
                <line x1="154" y1="210" x2="154" y2="322" stroke="#CBD5E1" strokeWidth="2.5" />
                <line x1="186" y1="210" x2="186" y2="322" stroke="#CBD5E1" strokeWidth="2.5" />
                <circle cx="154" cy="236" r="4" fill="#1E293B" />
                <circle cx="186" cy="236" r="4" fill="#1E293B" />
                <circle cx="154" cy="264" r="4" fill="#1E293B" />
                <circle cx="186" cy="264" r="4" fill="#1E293B" />
                <circle cx="154" cy="292" r="4" fill="#1E293B" />
                <circle cx="186" cy="292" r="4" fill="#1E293B" />
              </g>
            ) : null}
          </g>
        ) : null}

        {/* Tabby chest stripes */}
        {showStripes && config.outfit === "none" ? (
          <g stroke={darken(config.furPrimary)} strokeWidth="4" strokeLinecap="round" opacity="0.55">
            <path d="M 134 244 H 152" />
            <path d="M 188 244 H 206" />
            <path d="M 132 272 H 150" />
            <path d="M 190 272 H 208" />
          </g>
        ) : null}

        {/* Neck Accessory (bowtie / tie / collar) */}
        {config.neck === "bowtie" ? (
          <g transform="translate(170, 200)">
            <path d="M -30 -14 L -4 -3 L -4 3 L -30 14 Z" fill={config.neckColor} stroke={stroke} strokeWidth="3" strokeLinejoin="round" />
            <path d="M 30 -14 L 4 -3 L 4 3 L 30 14 Z" fill={config.neckColor} stroke={stroke} strokeWidth="3" strokeLinejoin="round" />
            <rect x="-7" y="-7" width="14" height="14" rx="4" fill={config.neckColor} stroke={stroke} strokeWidth="3" />
          </g>
        ) : config.neck === "tie" ? (
          <g transform="translate(170, 200)">
            <polygon points="-9,-4 9,-4 6,8 -6,8" fill={config.neckColor} stroke={stroke} strokeWidth="2.5" />
            <polygon points="-6,8 6,8 10,56 0,68 -10,56" fill={config.neckColor} stroke={stroke} strokeWidth="2.5" />
          </g>
        ) : config.neck === "collar" ? (
          <g transform="translate(170, 198)">
            <rect x="-34" y="-6" width="68" height="13" rx="6" fill={config.neckColor} stroke={stroke} strokeWidth="3" />
            <circle cx="0" cy="11" r="7" fill="#FCD34D" stroke={stroke} strokeWidth="2.5" />
          </g>
        ) : null}

        {/* Right Arm (foreground, interactive arm for pointing/pressing/conducting) */}
        <g transform={`translate(212, 224) rotate(${rightArmAngle})`}>
          <rect x="-13" y="0" width="26" height="74" rx="13" fill={config.furPrimary} stroke={stroke} strokeWidth="3.5" />
          <circle cx="0" cy="74" r="14" fill={showSocks ? config.furSecondary : config.furPrimary} stroke={stroke} strokeWidth="3" />
          {pose === "conducting" ? (
            <g transform="translate(0, 74) rotate(-25)">
              <rect x="-3" y="0" width="8" height="14" rx="3" fill="#B45309" stroke={stroke} strokeWidth="2" />
              <line x1="1" y1="14" x2="1" y2="86" stroke="#F8FAFC" strokeWidth="4.5" strokeLinecap="round" />
              <circle cx="1" cy="86" r="3.5" fill="#FBBF24" />
            </g>
          ) : config.outfit === "waiter" ? (
            <g transform={`translate(0, 78) rotate(${-rightArmAngle})`}>
              {/* Silver platter & restaurant cloche dome */}
              <ellipse cx="18" cy="2" rx="44" ry="8" fill="#CBD5E1" stroke={stroke} strokeWidth="2.8" />
              <path d="M -16 0 C -16 -34, 52 -34, 52 0 Z" fill="#E2E8F0" stroke={stroke} strokeWidth="2.8" />
              <circle cx="18" cy="-29" r="5" fill="#F59E0B" stroke={stroke} strokeWidth="2.2" />
              <path d="M -4 -8 C 2 -20, 16 -22, 24 -20" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
            </g>
          ) : config.outfit === "chef" ? (
            <g transform="translate(0, 74) rotate(-32)">
              {/* Chef ladle / spatula */}
              <rect x="-3" y="0" width="6" height="46" rx="3" fill="#94A3B8" stroke={stroke} strokeWidth="2.2" />
              <rect x="-13" y="44" width="26" height="22" rx="4" fill="#E2E8F0" stroke={stroke} strokeWidth="2.4" />
              <line x1="-6" y1="49" x2="-6" y2="61" stroke={stroke} strokeWidth="2" />
              <line x1="0" y1="49" x2="0" y2="61" stroke={stroke} strokeWidth="2" />
              <line x1="6" y1="49" x2="6" y2="61" stroke={stroke} strokeWidth="2" />
            </g>
          ) : null}
        </g>

        {/* Head */}
        <g transform={`translate(170, 144) rotate(${headTilt})`}>
          {/* Ears */}
          <polygon points="-46,-20 -54,-68 -16,-44" fill={config.furPrimary} stroke={stroke} strokeWidth="3.5" strokeLinejoin="round" />
          <polygon points="-42,-26 -48,-56 -22,-42" fill={config.earInnerColor} />
          <polygon points="46,-20 54,-68 16,-44" fill={config.furPrimary} stroke={stroke} strokeWidth="3.5" strokeLinejoin="round" />
          <polygon points="42,-26 48,-56 22,-42" fill={config.earInnerColor} />

          {/* Head base */}
          <ellipse cx="0" cy="0" rx="56" ry="48" fill={config.furPrimary} stroke={stroke} strokeWidth="3.5" />

          {/* Tuxedo / Bicolor muzzle & blaze */}
          {showBellyPatch ? (
            <path
              d="M -42 14 C -30 -4, -10 -10, -4 -36 L 4 -36 C 10 -10, 30 -4, 42 14 C 36 38, 18 46, 0 46 C -18 46, -36 38, -42 14 Z"
              fill={config.furSecondary}
            />
          ) : null}

          {/* Tabby forehead M */}
          {showStripes ? (
            <g stroke={darken(config.furPrimary)} strokeWidth="3.5" strokeLinecap="round" opacity="0.6">
              <path d="M -12 -34 L -8 -20" />
              <path d="M 0 -38 L 0 -20" />
              <path d="M 12 -34 L 8 -20" />
            </g>
          ) : null}

          {/* Eyes */}
          {blink ? (
            <g stroke={stroke} strokeWidth="3.5" strokeLinecap="round">
              <path d="M -30 -4 Q -22 2 -14 -4" fill="none" />
              <path d="M 14 -4 Q 22 2 30 -4" fill="none" />
            </g>
          ) : (
            <g>
              <ellipse cx="-22" cy="-4" rx="11" ry={expression === "surprised" ? 13 : 11} fill="#FFFFFF" stroke={stroke} strokeWidth="2.5" />
              <circle cx="-21" cy="-4" r="6.5" fill={config.eyeColor} />
              <circle cx="-21" cy="-4" r="3.5" fill="#0B0F19" />
              <circle cx="-19" cy="-7" r="2" fill="#FFFFFF" />

              {expression === "wink" ? (
                <path d="M 13 -4 Q 22 2 31 -4" fill="none" stroke={stroke} strokeWidth="3.5" strokeLinecap="round" />
              ) : (
                <>
                  <ellipse cx="22" cy="-4" rx="11" ry={expression === "surprised" ? 13 : 11} fill="#FFFFFF" stroke={stroke} strokeWidth="2.5" />
                  <circle cx="21" cy="-4" r="6.5" fill={config.eyeColor} />
                  <circle cx="21" cy="-4" r="3.5" fill="#0B0F19" />
                  <circle cx="23" cy="-7" r="2" fill="#FFFFFF" />
                </>
              )}
            </g>
          )}

          {/* Nose & Mouth */}
          <polygon points="-6,10 6,10 0,17" fill={config.noseColor} stroke={stroke} strokeWidth="2" strokeLinejoin="round" />
          {expression === "surprised" ? (
            <ellipse cx="0" cy="26" rx="6" ry="7" fill="#0B0F19" />
          ) : (
            <path
              d={
                expression === "happy"
                  ? "M -14 22 Q -7 30 0 22 Q 7 30 14 22"
                  : "M -11 22 Q -5 27 0 21 Q 5 27 11 22"
              }
              fill="none"
              stroke={stroke}
              strokeWidth="2.8"
              strokeLinecap="round"
            />
          )}

          {/* Whiskers */}
          <g stroke={showBellyPatch ? "#CBD5E1" : "#64748B"} strokeWidth="2" strokeLinecap="round" opacity="0.85">
            <path d="M -32 12 L -64 6" />
            <path d="M -32 19 L -66 20" />
            <path d="M 32 12 L 64 6" />
            <path d="M 32 19 L 66 20" />
          </g>

          {/* Glasses */}
          {config.glasses === "round" ? (
            <g fill="rgba(56, 189, 248, 0.08)" stroke={config.glassesColor} strokeWidth="3.2">
              <circle cx="-22" cy="-4" r="16" />
              <circle cx="22" cy="-4" r="16" />
              <path d="M -6 -4 H 6" fill="none" />
            </g>
          ) : config.glasses === "square" ? (
            <g fill="rgba(56, 189, 248, 0.08)" stroke={config.glassesColor} strokeWidth="3.2">
              <rect x="-38" y="-17" width="32" height="24" rx="5" />
              <rect x="6" y="-17" width="32" height="24" rx="5" />
              <path d="M -6 -5 H 6" fill="none" />
            </g>
          ) : null}

          {/* Hat */}
          {config.hat === "top-hat" ? (
            <g transform="translate(-4, -46) rotate(-7)">
              <ellipse cx="0" cy="8" rx="46" ry="9" fill={config.hatColor} stroke={stroke} strokeWidth="3" />
              <path d="M -28 6 L -24 -44 C -10 -48, 10 -48, 24 -44 L 28 6 Z" fill={config.hatColor} stroke={stroke} strokeWidth="3" />
              <path d="M -27 -4 L 27 -4 L 26 -14 L -26 -14 Z" fill={config.hatBandColor} />
            </g>
          ) : config.hat === "cap" ? (
            <g transform="translate(0, -38)">
              <path d="M -38 6 C -38 -24, 38 -24, 38 6 Z" fill={config.hatColor} stroke={stroke} strokeWidth="3" />
              <path d="M 10 4 L 54 10 C 56 15, 22 14, -4 10 Z" fill={config.hatBandColor} stroke={stroke} strokeWidth="2.5" />
            </g>
          ) : config.hat === "beanie" ? (
            <g transform="translate(0, -36)">
              <path d="M -40 8 C -38 -26, 38 -26, 40 8 Z" fill={config.hatColor} stroke={stroke} strokeWidth="3" />
              <rect x="-42" y="2" width="84" height="14" rx="7" fill={config.hatBandColor} stroke={stroke} strokeWidth="2.5" />
            </g>
          ) : config.hat === "chef-hat" ? (
            <g transform="translate(0, -44)">
              {/* Puffy chef toque + headband */}
              <path
                d="M -32 4 C -52 -8, -48 -42, -22 -42 C -16 -58, 16 -58, 22 -42 C 48 -42, 52 -8, 32 4 Z"
                fill={config.hatColor}
                stroke={stroke}
                strokeWidth="3"
                strokeLinejoin="round"
              />
              <line x1="-14" y1="-26" x2="-12" y2="2" stroke="#CBD5E1" strokeWidth="2.2" strokeLinecap="round" />
              <line x1="0" y1="-30" x2="0" y2="2" stroke="#CBD5E1" strokeWidth="2.2" strokeLinecap="round" />
              <line x1="14" y1="-26" x2="12" y2="2" stroke="#CBD5E1" strokeWidth="2.2" strokeLinecap="round" />
              <rect x="-34" y="0" width="68" height="15" rx="5" fill={config.hatBandColor} stroke={stroke} strokeWidth="2.8" />
            </g>
          ) : null}
        </g>
      </g>
    </svg>
  );
};
