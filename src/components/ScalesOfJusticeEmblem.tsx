"use client";

import gsap from "gsap";
import React, { useEffect, useRef } from "react";
import { HeroMagneticRays } from "@/components/HeroMagneticRays";

interface ScalesOfJusticeEmblemProps {
  sizePx?: number;
  variant?: "hero" | "showcase";
  enableCounterParallax?: boolean;
}

export function ScalesOfJusticeEmblem({
  sizePx = 136,
  variant = "hero",
  enableCounterParallax = true,
}: ScalesOfJusticeEmblemProps) {
  const outerRef = useRef<HTMLDivElement | null>(null);
  const beamRef = useRef<SVGGElement | null>(null);
  const leftPanRef = useRef<SVGGElement | null>(null);
  const rightPanRef = useRef<SVGGElement | null>(null);

  useEffect(() => {
    const outer = outerRef.current;
    const beam = beamRef.current;
    const leftPan = leftPanRef.current;
    const rightPan = rightPanRef.current;
    if (!outer || !beam || !leftPan || !rightPan) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    // Whisper-subtle foreground counter-parallax matching 4-layer silk parallax
    const qx = enableCounterParallax
      ? gsap.quickTo(outer, "x", { duration: 1.2, ease: "power3.out" })
      : null;
    const qy = enableCounterParallax
      ? gsap.quickTo(outer, "y", { duration: 1.2, ease: "power3.out" })
      : null;

    const qBeam = gsap.quickTo(beam, "rotation", {
      duration: 1.1,
      ease: "power3.out",
    });
    const qLeft = gsap.quickTo(leftPan, "rotation", {
      duration: 1.1,
      ease: "power3.out",
    });
    const qRight = gsap.quickTo(rightPan, "rotation", {
      duration: 1.1,
      ease: "power3.out",
    });

    gsap.set(beam, { transformOrigin: "70px 39px" });
    gsap.set(leftPan, { transformOrigin: "28px 43px" });
    gsap.set(rightPan, { transformOrigin: "112px 43px" });

    // Subtle entrance reveal matching busybox.io center emblem
    if (variant === "hero") {
      gsap.fromTo(
        outer,
        { opacity: 0, scale: 0.78, filter: "blur(8px)" },
        {
          opacity: 1,
          scale: 1,
          filter: "blur(0px)",
          duration: 1.1,
          delay: 0.35,
          ease: "power3.out",
          clearProps: "filter",
        }
      );
    }

    const kx = variant === "hero" ? 26 : 12;
    const ky = variant === "hero" ? 18 : 10;

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const rect = outer.getBoundingClientRect();
      if (rect.bottom < -120 || rect.top > window.innerHeight + 120) return;

      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;

      if (qx && qy) {
        qx(nx * kx);
        qy(ny * ky);
      }

      // Gentle +/-4deg balance beam sway while hanging pans counter-rotate plumb
      const tilt = Math.max(-4.0, Math.min(4.0, nx * 7.5));
      qBeam(tilt);
      qLeft(-tilt);
      qRight(-tilt);
    };

    const onPointerLeave = () => {
      qBeam(0);
      qLeft(0);
      qRight(0);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave, { passive: true });

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseleave", onPointerLeave);
    };
  }, [enableCounterParallax, variant]);

  return (
    <div
      ref={outerRef}
      data-cursor="interactive"
      aria-hidden="true"
      className="relative inline-flex items-center justify-center select-none will-change-transform"
      style={{ width: `${sizePx}px`, height: `${sizePx}px` }}
    >
      {variant === "hero" && <HeroMagneticRays />}

      {/* Frosted glass medallion backing (c3__back glassmorphism layer) */}
      <div
        className="pointer-events-none absolute z-[1] rounded-full border border-white/75 backdrop-blur-md"
        style={{
          width: "91.5%",
          height: "91.5%",
          background:
            "linear-gradient(180deg, rgba(255,255,255,0.52) 0%, rgba(236,192,183,0.22) 55%, rgba(15,61,38,0.10) 100%)",
        }}
      />

      {/* Crisp architectural wireframe Scales of Justice SVG */}
      <svg
        width={sizePx}
        height={sizePx}
        viewBox="0 0 140 140"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10 h-full w-full overflow-visible"
      >
        <circle
          cx="70"
          cy="70"
          r="64"
          stroke="#0F3D26"
          strokeOpacity="0.32"
          strokeWidth="1.2"
        />
        <path
          d="M 24 114 A 60 60 0 0 0 124 44"
          stroke="#B88A32"
          strokeOpacity="0.76"
          strokeWidth="1.35"
          strokeLinecap="round"
        />
        <path
          d="M 116 26 A 60 60 0 0 0 18 94"
          stroke="#0F3D26"
          strokeOpacity="0.22"
          strokeWidth="1"
          strokeDasharray="3 4"
        />

        {/* Central pillar and pedestal */}
        <line
          x1="70"
          y1="27"
          x2="70"
          y2="105"
          stroke="#0F3D26"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <circle
          cx="70"
          cy="21"
          r="4.5"
          fill="#B88A32"
          stroke="#0F3D26"
          strokeWidth="1"
        />
        <path
          d="M 54 105 L 86 105"
          stroke="#0F3D26"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        <path
          d="M 46 112 Q 70 105 94 112"
          stroke="#0F3D26"
          strokeWidth="1.6"
          strokeLinecap="round"
          fill="none"
        />
        <line
          x1="56"
          y1="108.5"
          x2="84"
          y2="108.5"
          stroke="#B88A32"
          strokeWidth="1.1"
          strokeLinecap="round"
        />

        {/* Interactive balance beam + gravity-plumb hanging pans */}
        <g ref={beamRef}>
          <path
            d="M 28 43 Q 49 34 70 39 Q 91 34 112 43"
            stroke="#0F3D26"
            strokeWidth="1.9"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M 70 35 L 74 39 L 70 43 L 66 39 Z"
            fill="#B88A32"
            stroke="#0F3D26"
            strokeWidth="0.9"
          />
          <circle cx="28" cy="43" r="2.2" fill="#0F3D26" />
          <circle cx="112" cy="43" r="2.2" fill="#0F3D26" />

          <g ref={leftPanRef}>
            <line
              x1="28"
              y1="43"
              x2="15"
              y2="76"
              stroke="#0F3D26"
              strokeOpacity="0.78"
              strokeWidth="1.15"
            />
            <line
              x1="28"
              y1="43"
              x2="41"
              y2="76"
              stroke="#0F3D26"
              strokeOpacity="0.78"
              strokeWidth="1.15"
            />
            <line
              x1="28"
              y1="43"
              x2="28"
              y2="76"
              stroke="#0F3D26"
              strokeOpacity="0.32"
              strokeWidth="0.9"
            />
            <path
              d="M 13 76 Q 28 92 43 76 Z"
              fill="#0F3D26"
              fillOpacity="0.16"
              stroke="#0F3D26"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <line
              x1="13"
              y1="76"
              x2="43"
              y2="76"
              stroke="#B88A32"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </g>

          <g ref={rightPanRef}>
            <line
              x1="112"
              y1="43"
              x2="99"
              y2="76"
              stroke="#0F3D26"
              strokeOpacity="0.78"
              strokeWidth="1.15"
            />
            <line
              x1="112"
              y1="43"
              x2="125"
              y2="76"
              stroke="#0F3D26"
              strokeOpacity="0.78"
              strokeWidth="1.15"
            />
            <line
              x1="112"
              y1="43"
              x2="112"
              y2="76"
              stroke="#0F3D26"
              strokeOpacity="0.32"
              strokeWidth="0.9"
            />
            <path
              d="M 97 76 Q 112 92 127 76 Z"
              fill="#0F3D26"
              fillOpacity="0.16"
              stroke="#0F3D26"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <line
              x1="97"
              y1="76"
              x2="127"
              y2="76"
              stroke="#B88A32"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </g>
        </g>
      </svg>
    </div>
  );
}
