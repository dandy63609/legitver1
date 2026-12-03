"use client";

import React from "react";
import type { TreeId } from "@/types/legit";

interface BotanicalTreePlateProps {
  mode: "growth" | "species";
  answeredCount?: number; // 0..45 for growth mode
  treeId?: TreeId; // 1 of 16 for species mode
  tone?: "dark" | "light";
  size?: number;
  ariaLabel: string;
  className?: string;
}

interface PlatePalette {
  ink: string;
  vein: string;
  wash: string;
  washDeep: string;
  accent: string;
  ground: string;
}

function getPalette(tone: "dark" | "light"): PlatePalette {
  if (tone === "dark") {
    return {
      ink: "#f7ded8",
      vein: "#b8d0c2",
      wash: "rgba(184, 208, 194, 0.16)",
      washDeep: "rgba(184, 208, 194, 0.26)",
      accent: "#f4e3de",
      ground: "#b8d0c2",
    };
  }
  return {
    ink: "#0f3d26",
    vein: "#1f5c3e",
    wash: "#e1ebe4",
    washDeep: "#cfe0d4",
    accent: "#7d2e20",
    ground: "#6b645e",
  };
}

function renderGrowthStage(answeredCount: number, c: PlatePalette) {
  // Stage 1: Seed (0..4)
  if (answeredCount < 5) {
    return (
      <>
        <line
          x1="22"
          y1="142"
          x2="138"
          y2="142"
          stroke={c.ground}
          strokeWidth="1.2"
          strokeDasharray="3 4"
        />
        <path
          d="M80 142 C78 150 72 155 68 159 M80 142 C82 150 88 154 92 158"
          stroke={c.vein}
          strokeWidth="1.3"
          strokeLinecap="round"
        />
        <ellipse
          cx="80"
          cy="130"
          rx="10"
          ry="14"
          fill={c.washDeep}
          stroke={c.ink}
          strokeWidth="1.7"
        />
        <path
          d="M80 116 C80 106 86 98 92 94"
          stroke={c.ink}
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        <circle cx="93" cy="93" r="3" fill={c.accent} />
      </>
    );
  }

  // Stage 2: Sprout & Roots (5..14)
  if (answeredCount < 15) {
    return (
      <>
        <line
          x1="20"
          y1="142"
          x2="140"
          y2="142"
          stroke={c.ground}
          strokeWidth="1.2"
          strokeDasharray="3 4"
        />
        <path
          d="M80 142 C68 152 56 158 46 164 M80 142 C78 154 76 162 74 170 M80 142 C92 152 104 158 114 164"
          stroke={c.vein}
          strokeWidth="1.35"
          strokeLinecap="round"
        />
        <path
          d="M80 142 L80 76"
          stroke={c.ink}
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <path
          d="M80 104 C58 100 48 86 52 70 C66 74 78 88 80 104 Z"
          fill={c.wash}
          stroke={c.ink}
          strokeWidth="1.5"
        />
        <path
          d="M80 94 C102 90 112 76 108 60 C94 64 82 78 80 94 Z"
          fill={c.wash}
          stroke={c.ink}
          strokeWidth="1.5"
        />
        <circle cx="80" cy="68" r="3.4" fill={c.accent} />
      </>
    );
  }

  // Stage 3: Trunk & Branches (15..29)
  if (answeredCount < 30) {
    return (
      <>
        <line
          x1="18"
          y1="152"
          x2="142"
          y2="152"
          stroke={c.ground}
          strokeWidth="1.2"
          strokeDasharray="3 4"
        />
        <ellipse cx="62" cy="68" rx="26" ry="20" fill={c.wash} />
        <ellipse cx="98" cy="66" rx="26" ry="20" fill={c.wash} />
        <ellipse cx="80" cy="54" rx="30" ry="22" fill={c.washDeep} />
        <path
          d="M76 152 C77 126 77 100 78 72 M84 152 C83 126 83 100 82 72"
          stroke={c.ink}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M76 152 L60 152 M84 152 L100 152"
          stroke={c.ink}
          strokeWidth="1.3"
          strokeLinecap="round"
        />
        <path
          d="M80 104 L52 80 M80 98 L108 78 M80 82 L64 52 M80 82 L96 52"
          stroke={c.ink}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M36 74 C32 50 54 32 80 32 C106 32 128 50 124 74 C122 88 102 92 80 90 C58 92 38 88 36 74 Z"
          stroke={c.ink}
          strokeWidth="1.45"
        />
      </>
    );
  }

  // Stage 4: Full Emerging Canopy (30..45)
  return (
    <>
      <line
        x1="18"
        y1="156"
        x2="142"
        y2="156"
        stroke={c.ground}
        strokeWidth="1.2"
        strokeDasharray="3 4"
      />
      <ellipse cx="80" cy="62" rx="48" ry="38" fill={c.wash} />
      <ellipse cx="52" cy="74" rx="24" ry="20" fill={c.washDeep} />
      <ellipse cx="108" cy="74" rx="24" ry="20" fill={c.washDeep} />
      <path
        d="M75 156 C76 128 77 100 78 70 M85 156 C84 128 83 100 82 70"
        stroke={c.ink}
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M75 156 L58 156 M85 156 L102 156"
        stroke={c.ink}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M80 104 L48 78 M80 98 L112 76 M80 82 L60 44 M80 82 L100 44 M80 74 L80 34"
        stroke={c.ink}
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M32 72 C28 42 52 24 80 24 C108 24 132 42 128 72 C130 90 108 98 80 96 C52 98 30 90 32 72 Z"
        stroke={c.ink}
        strokeWidth="1.5"
      />
      <circle cx="62" cy="46" r="3" fill={c.accent} />
      <circle cx="98" cy="46" r="3" fill={c.accent} />
      <circle cx="80" cy="34" r="3" fill={c.accent} />
    </>
  );
}

function renderSpecies(treeId: TreeId, c: PlatePalette) {
  const ground = (
    <line
      x1="20"
      y1="158"
      x2="140"
      y2="158"
      stroke={c.ground}
      strokeWidth="1.2"
      strokeDasharray="3 4"
    />
  );

  switch (treeId) {
    case "jati":
      return (
        <>
          {ground}
          <ellipse cx="80" cy="64" rx="46" ry="38" fill={c.wash} />
          <ellipse cx="56" cy="74" rx="26" ry="22" fill={c.washDeep} />
          <ellipse cx="104" cy="72" rx="24" ry="20" fill={c.washDeep} />
          <path
            d="M80 158 L80 68 M74 158 C75 130 75 102 76 74 M86 158 C85 130 85 102 84 74"
            stroke={c.ink}
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path
            d="M74 158 L54 158 M86 158 L106 158 M78 100 L54 78 M82 94 L106 74 M80 80 L64 52 M80 80 L98 50"
            stroke={c.ink}
            strokeWidth="1.45"
            strokeLinecap="round"
          />
          <path
            d="M40 66 C34 44 54 24 80 24 C106 24 126 44 120 66 C128 80 116 98 96 96 C88 102 72 102 64 96 C44 98 32 80 40 66 Z"
            stroke={c.ink}
            strokeWidth="1.5"
          />
          <circle cx="62" cy="46" r="2.8" fill={c.accent} />
          <circle cx="96" cy="42" r="2.8" fill={c.accent} />
          <circle cx="108" cy="68" r="2.5" fill={c.accent} />
        </>
      );

    case "ulin":
      return (
        <>
          {ground}
          <ellipse cx="80" cy="56" rx="32" ry="42" fill={c.wash} />
          <ellipse cx="80" cy="44" rx="24" ry="26" fill={c.washDeep} />
          <path
            d="M74 158 L76 62 M86 158 L84 62 M80 158 L80 34"
            stroke={c.ink}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M76 92 L58 72 M84 86 L102 68 M78 66 L64 46 M82 62 L96 44"
            stroke={c.ink}
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M48 64 C48 32 62 16 80 16 C98 16 112 32 112 64 C112 88 98 100 80 100 C62 100 48 88 48 64 Z"
            stroke={c.ink}
            strokeWidth="1.5"
          />
          <circle cx="80" cy="28" r="2.6" fill={c.accent} />
        </>
      );

    case "trembesi":
      return (
        <>
          {ground}
          <ellipse cx="80" cy="68" rx="58" ry="28" fill={c.wash} />
          <ellipse cx="54" cy="62" rx="30" ry="18" fill={c.washDeep} />
          <ellipse cx="106" cy="62" rx="30" ry="18" fill={c.washDeep} />
          <path
            d="M74 158 C76 130 76 108 78 86 M86 158 C84 130 84 108 82 86"
            stroke={c.ink}
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <path
            d="M78 104 C60 90 42 82 28 74 M82 102 C100 88 118 82 132 74 M80 92 L62 60 M80 92 L98 60"
            stroke={c.ink}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M22 72 C24 44 50 34 80 34 C110 34 136 44 138 72 C136 90 112 94 80 92 C48 94 24 90 22 72 Z"
            stroke={c.ink}
            strokeWidth="1.5"
          />
          <path
            d="M44 56 Q80 44 116 56"
            stroke={c.vein}
            strokeWidth="1.1"
            strokeLinecap="round"
          />
        </>
      );

    case "bakau":
      return (
        <>
          <path
            d="M22 156 Q50 151 80 156 T138 156"
            stroke={c.ground}
            strokeWidth="1.3"
          />
          <path
            d="M32 164 Q60 160 88 164 T128 164"
            stroke={c.vein}
            strokeWidth="1"
            opacity="0.7"
          />
          <ellipse cx="80" cy="64" rx="44" ry="30" fill={c.wash} />
          <ellipse cx="54" cy="74" rx="22" ry="18" fill={c.washDeep} />
          <ellipse cx="106" cy="74" rx="22" ry="18" fill={c.washDeep} />
          <path
            d="M80 112 C66 122 50 136 42 156 M80 112 C72 126 62 140 58 156 M80 112 C88 126 98 140 102 156 M80 112 C94 122 110 136 118 156 M76 118 C76 134 74 146 72 156 M84 118 C84 134 86 146 88 156"
            stroke={c.ink}
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M80 114 L80 68 M78 92 L52 74 M82 90 L108 74 M80 76 L64 52 M80 76 L96 52"
            stroke={c.ink}
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M36 70 C36 46 56 32 80 32 C104 32 124 46 124 70 C124 88 106 96 80 94 C54 96 36 88 36 70 Z"
            stroke={c.ink}
            strokeWidth="1.5"
          />
          <path
            d="M58 118 C54 128 52 138 50 144 M102 118 C106 128 108 138 110 144"
            stroke={c.accent}
            strokeWidth="1.35"
            strokeLinecap="round"
          />
        </>
      );

    case "mahoni":
      return (
        <>
          {ground}
          <ellipse cx="80" cy="54" rx="40" ry="34" fill={c.wash} />
          <ellipse cx="58" cy="68" rx="22" ry="18" fill={c.washDeep} />
          <ellipse cx="102" cy="68" rx="22" ry="18" fill={c.washDeep} />
          <path
            d="M76 158 C77 124 77 96 79 68 M84 158 C83 124 83 96 81 68"
            stroke={c.ink}
            strokeWidth="1.7"
          />
          <path
            d="M78 96 L56 72 M82 92 L104 70 M80 76 L66 42 M80 76 L94 42"
            stroke={c.ink}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M38 66 C38 38 56 20 80 20 C104 20 122 38 122 66 C122 86 102 92 80 90 C58 92 38 86 38 66 Z"
            stroke={c.ink}
            strokeWidth="1.5"
          />
          <ellipse cx="64" cy="54" rx="3" ry="5" fill={c.accent} />
          <ellipse cx="96" cy="54" rx="3" ry="5" fill={c.accent} />
        </>
      );

    case "mangga":
      return (
        <>
          {ground}
          <circle cx="80" cy="66" r="42" fill={c.wash} />
          <circle cx="56" cy="74" r="22" fill={c.washDeep} />
          <circle cx="104" cy="74" r="22" fill={c.washDeep} />
          <path
            d="M76 158 L78 82 M84 158 L82 82 M80 100 L56 80 M80 96 L104 78"
            stroke={c.ink}
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <circle cx="80" cy="66" r="42" stroke={c.ink} strokeWidth="1.5" />
          <path
            d="M60 72 C58 80 64 84 66 78 C67 74 64 70 60 72 Z M98 68 C96 76 102 80 104 74 C105 70 102 66 98 68 Z M80 50 C78 58 84 62 86 56 C87 52 84 48 80 50 Z"
            fill={c.accent}
          />
        </>
      );

    case "cemara":
      return (
        <>
          {ground}
          <polygon points="80,18 46,128 114,128" fill={c.wash} />
          <polygon points="80,26 54,106 106,106" fill={c.washDeep} />
          <path
            d="M80 158 L80 22"
            stroke={c.ink}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M80 34 L64 52 M80 34 L96 52 M80 56 L54 78 M80 56 L106 78 M80 80 L46 106 M80 80 L114 106 M80 106 L42 128 M80 106 L118 128"
            stroke={c.ink}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <circle cx="80" cy="18" r="2.5" fill={c.accent} />
        </>
      );

    case "pinus":
      return (
        <>
          {ground}
          <polygon points="80,22 54,60 106,60" fill={c.wash} stroke={c.ink} strokeWidth="1.45" />
          <polygon points="80,46 48,88 112,88" fill={c.washDeep} stroke={c.ink} strokeWidth="1.45" />
          <polygon points="80,74 44,116 116,116" fill={c.wash} stroke={c.ink} strokeWidth="1.45" />
          <path
            d="M77 158 L78 116 M83 158 L82 116 M80 116 L80 32"
            stroke={c.ink}
            strokeWidth="1.65"
            strokeLinecap="round"
          />
          <circle cx="80" cy="22" r="2.4" fill={c.accent} />
        </>
      );

    case "kenari":
      return (
        <>
          {ground}
          <circle cx="80" cy="60" r="40" fill={c.wash} />
          <circle cx="60" cy="70" r="22" fill={c.washDeep} />
          <circle cx="100" cy="70" r="22" fill={c.washDeep} />
          <path
            d="M77 158 C78 134 78 108 79 72 M83 158 C82 134 82 108 81 72"
            stroke={c.ink}
            strokeWidth="1.7"
          />
          <path
            d="M77 158 L60 158 M83 158 L100 158 M80 96 L58 76 M80 92 L102 74 M80 78 L66 50 M80 78 L94 50 M80 72 L80 34"
            stroke={c.ink}
            strokeWidth="1.45"
            strokeLinecap="round"
          />
          <circle cx="80" cy="60" r="40" stroke={c.ink} strokeWidth="1.5" />
          <ellipse cx="66" cy="54" rx="2.8" ry="4.4" fill={c.accent} />
          <ellipse cx="94" cy="54" rx="2.8" ry="4.4" fill={c.accent} />
          <ellipse cx="80" cy="40" rx="2.8" ry="4.4" fill={c.accent} />
        </>
      );

    case "kayu_manis":
      return (
        <>
          {ground}
          <ellipse cx="64" cy="68" rx="28" ry="26" fill={c.wash} />
          <ellipse cx="96" cy="62" rx="28" ry="28" fill={c.washDeep} />
          <path
            d="M76 158 C74 128 68 104 62 74 M84 158 C86 128 92 100 98 68 M80 158 L80 92"
            stroke={c.ink}
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path
            d="M38 72 C38 46 56 34 76 40 C86 28 114 34 122 58 C126 78 112 94 90 92 C70 98 38 92 38 72 Z"
            stroke={c.ink}
            strokeWidth="1.5"
          />
          <path
            d="M68 124 L74 118 M88 132 L94 126"
            stroke={c.accent}
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <circle cx="62" cy="54" r="3" fill={c.accent} />
          <circle cx="102" cy="50" r="3" fill={c.accent} />
        </>
      );

    case "kelapa":
      return (
        <>
          {ground}
          <path
            d="M74 158 Q92 110 86 58 M82 158 Q98 110 92 58"
            stroke={c.ink}
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path
            d="M89 58 Q62 34 32 54 M89 58 Q56 54 34 78 M89 58 Q74 26 60 22 M89 58 Q106 24 124 28 M89 58 Q118 38 136 60 M89 58 Q116 58 130 82"
            stroke={c.ink}
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path
            d="M89 58 Q60 44 38 62 M89 58 Q114 48 132 68"
            stroke={c.vein}
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <circle cx="83" cy="64" r="4" fill={c.accent} />
          <circle cx="93" cy="65" r="4" fill={c.accent} />
          <circle cx="88" cy="70" r="3.8" fill={c.accent} />
        </>
      );

    case "ketapang":
      return (
        <>
          {ground}
          <ellipse cx="80" cy="40" rx="28" ry="11" fill={c.washDeep} stroke={c.ink} strokeWidth="1.45" />
          <ellipse cx="80" cy="68" rx="46" ry="13" fill={c.wash} stroke={c.ink} strokeWidth="1.45" />
          <ellipse cx="80" cy="96" rx="38" ry="12" fill={c.washDeep} stroke={c.ink} strokeWidth="1.45" />
          <path
            d="M77 158 L78 40 M83 158 L82 40 M42 68 L118 68 M48 96 L112 96"
            stroke={c.ink}
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <circle cx="80" cy="40" r="2.6" fill={c.accent} />
        </>
      );

    case "gaharu":
      return (
        <>
          {ground}
          <ellipse cx="74" cy="62" rx="36" ry="30" fill={c.wash} />
          <ellipse cx="102" cy="72" rx="22" ry="20" fill={c.washDeep} />
          <path
            d="M76 158 C78 130 74 104 78 72 M84 158 C86 130 82 104 82 72"
            stroke={c.ink}
            strokeWidth="1.75"
          />
          <path
            d="M78 96 L52 72 M82 88 L108 72 M80 74 L68 42"
            stroke={c.ink}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M38 66 C38 40 58 28 82 32 C102 36 124 54 122 76 C120 92 98 96 76 92 C52 94 38 84 38 66 Z"
            stroke={c.ink}
            strokeWidth="1.5"
          />
          <ellipse cx="80" cy="118" rx="3.2" ry="6.5" fill={c.accent} />
        </>
      );

    case "flamboyan":
      return (
        <>
          {ground}
          <path
            d="M22 76 C28 48 54 38 80 38 C106 38 132 48 138 76 C120 84 100 84 80 82 C60 84 40 84 22 76 Z"
            fill={c.wash}
          />
          <path
            d="M77 158 C78 136 77 112 80 88 M83 158 C82 136 83 112 80 88"
            stroke={c.ink}
            strokeWidth="1.7"
          />
          <path
            d="M80 104 C66 90 48 80 34 74 M80 102 C94 88 112 80 126 74 M80 94 L66 64 M80 94 L94 64"
            stroke={c.ink}
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M22 76 C28 48 54 38 80 38 C106 38 132 48 138 76 C120 84 100 84 80 82 C60 84 40 84 22 76 Z"
            stroke={c.ink}
            strokeWidth="1.5"
          />
          <circle cx="48" cy="60" r="4" fill={c.accent} />
          <circle cx="66" cy="50" r="4.5" fill={c.accent} />
          <circle cx="86" cy="48" r="4" fill={c.accent} />
          <circle cx="104" cy="54" r="4.5" fill={c.accent} />
          <circle cx="118" cy="64" r="3.5" fill={c.accent} />
        </>
      );

    case "karet":
      return (
        <>
          {ground}
          <ellipse cx="80" cy="56" rx="38" ry="34" fill={c.wash} />
          <ellipse cx="80" cy="48" rx="26" ry="22" fill={c.washDeep} />
          <path
            d="M76 158 C78 128 80 100 79 68 M84 158 C86 128 86 100 83 68"
            stroke={c.ink}
            strokeWidth="1.75"
          />
          <path
            d="M76 126 L85 118 M77 136 L86 128"
            stroke={c.accent}
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M80 84 L56 64 M82 80 L106 62 M80 68 L68 38 M82 66 L96 38"
            stroke={c.ink}
            strokeWidth="1.45"
            strokeLinecap="round"
          />
          <ellipse cx="80" cy="56" rx="38" ry="34" stroke={c.ink} strokeWidth="1.5" />
        </>
      );

    case "cendana":
      return (
        <>
          {ground}
          <circle cx="80" cy="70" r="34" fill={c.wash} />
          <circle cx="64" cy="76" r="18" fill={c.washDeep} />
          <circle cx="96" cy="76" r="18" fill={c.washDeep} />
          <path
            d="M77 158 L78 86 M83 158 L82 86 M80 104 L60 82 M80 100 L100 80 M80 88 L68 58 M80 88 L92 58"
            stroke={c.ink}
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <circle cx="80" cy="70" r="34" stroke={c.ink} strokeWidth="1.5" />
          <path
            d="M64 68 Q80 56 96 68 M66 82 Q80 72 94 82"
            stroke={c.vein}
            strokeWidth="1.15"
            strokeLinecap="round"
          />
          <circle cx="80" cy="54" r="3" fill={c.accent} />
        </>
      );
  }
}

export function BotanicalTreePlate({
  mode,
  answeredCount = 0,
  treeId = "kenari",
  tone = "dark",
  size = 180,
  ariaLabel,
  className = "",
}: BotanicalTreePlateProps) {
  const c = getPalette(tone);
  const height = Math.round(size * 1.1);

  return (
    <svg
      width={size}
      height={height}
      viewBox="0 0 160 176"
      fill="none"
      role="img"
      aria-label={ariaLabel}
      className={`motion-safe:transition-transform motion-safe:duration-300 ${className}`}
    >
      {mode === "growth"
        ? renderGrowthStage(answeredCount, c)
        : renderSpecies(treeId, c)}
    </svg>
  );
}
