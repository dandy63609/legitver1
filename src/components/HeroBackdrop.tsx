import React from "react";

/**
 * Full-bleed atmospheric contour-wave field inspired by busybox.io's organic hero backdrop,
 * re-tuned into Warm Dossier terracotta, antique gold, and forest hairlines over archival paper.
 */
export function HeroBackdrop() {
  const waveOffsets = [0, 18, 36, 54, 72, 90, 108, 126, 144, 162, 180, 198];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      <div
        className="absolute -top-24 right-[-10%] h-[520px] w-[720px] rounded-full opacity-35 blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(158,71,53,0.22) 0%, rgba(166,124,46,0.12) 45%, rgba(245,239,234,0) 75%)",
        }}
      />

      <svg
        viewBox="0 0 1440 760"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
      >
        <defs>
          <linearGradient id="legit-wave-fade" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#9E4735" stopOpacity="0.06" />
            <stop offset="55%" stopColor="#9E4735" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#0F3D26" stopOpacity="0.16" />
          </linearGradient>
        </defs>

        {waveOffsets.map((offset, idx) => {
          const yBase = 120 + offset * 2.1;
          const stroke =
            idx % 3 === 0
              ? "url(#legit-wave-fade)"
              : idx % 3 === 1
                ? "rgba(15, 61, 38, 0.11)"
                : "rgba(166, 124, 46, 0.14)";
          return (
            <path
              key={offset}
              d={`M -80 ${yBase + 160} C 260 ${yBase - 40}, 520 ${yBase + 220}, 860 ${yBase + 20} C 1120 ${yBase - 120}, 1300 ${yBase + 90}, 1520 ${yBase - 70}`}
              fill="none"
              stroke={stroke}
              strokeWidth={idx % 4 === 0 ? "1.4" : "1"}
            />
          );
        })}

        <line
          x1="0"
          y1="520"
          x2="1440"
          y2="140"
          stroke="rgba(15, 61, 38, 0.08)"
          strokeDasharray="6 6"
        />
      </svg>
    </div>
  );
}
