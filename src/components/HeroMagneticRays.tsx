"use client";

import gsap from "gsap";
import React, { useEffect, useRef } from "react";

interface RaySpec {
  deg: number;
  length: number;
  accent: "forest" | "gold";
}

const RAY_SPECS: ReadonlyArray<RaySpec> = [
  { deg: -152, length: 195, accent: "forest" },
  { deg: -122, length: 145, accent: "gold" },
  { deg: -30, length: 205, accent: "forest" },
  { deg: 24, length: 175, accent: "gold" },
  { deg: 146, length: 160, accent: "forest" },
  { deg: 170, length: 190, accent: "gold" },
];

const CX = 280;
const CY = 200;
const START_OFFSET = 58;
const REST_OPACITY = 0.18;
const ACTIVE_OPACITY = 0.50;

export function HeroMagneticRays() {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const groupRefs = useRef<Array<SVGGElement | null>>([]);
  const lineRefs = useRef<Array<SVGLineElement | null>>([]);
  const tipRefs = useRef<Array<SVGRectElement | null>>([]);

  useEffect(() => {
    const wrap = wrapRef.current;
    const svg = svgRef.current;
    if (!wrap || !svg) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;

    if (reducedMotion) return;

    // Radial entrance reveal matching busybox.io #deco-reveal-lines
    gsap.fromTo(
      wrap,
      { clipPath: "circle(0% at 50% 50%)" },
      {
        clipPath: "circle(100% at 50% 50%)",
        duration: 1.5,
        delay: 0.45,
        ease: "power2.out",
        clearProps: "clipPath",
      }
    );

    if (!finePointer) return;

    const rays = RAY_SPECS.map((spec, idx) => {
      const baseAngle = (spec.deg * Math.PI) / 180;
      return {
        idx,
        baseAngle,
        length: spec.length,
        th: 0,
        s: 1,
        w: 0,
        moved: false,
      };
    });

    let pointerLocal: { x: number; y: number } | null = null;
    let isIntersecting = false;

    const io = new IntersectionObserver(
      (entries) => {
        isIntersecting = entries[0]?.isIntersecting ?? false;
      },
      { threshold: 0.05 }
    );
    io.observe(wrap);

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const rect = svg.getBoundingClientRect();
      if (rect.bottom < -160 || rect.top > window.innerHeight + 160) {
        pointerLocal = null;
        return;
      }
      const ctm = svg.getScreenCTM();
      if (!ctm) return;
      const pt = new DOMPoint(e.clientX, e.clientY).matrixTransform(ctm.inverse());
      pointerLocal = { x: pt.x, y: pt.y };
    };

    const onPointerLeave = () => {
      pointerLocal = null;
    };

    const coneRad = (50 * Math.PI) / 180;
    const maxBendRad = (10 * Math.PI) / 180;

    const tick = () => {
      if (!isIntersecting || wrap.offsetParent === null) return;

      const dx = pointerLocal ? pointerLocal.x - CX : 0;
      const dy = pointerLocal ? pointerLocal.y - CY : 0;
      const dist = Math.hypot(dx, dy);
      const pointerAngle = Math.atan2(dy, dx);

      for (const ray of rays) {
        let targetTh = 0;
        let targetS = 1;
        let targetW = 0;

        if (pointerLocal && dist > 24) {
          let angleDiff = pointerAngle - ray.baseAngle;
          angleDiff = Math.atan2(Math.sin(angleDiff), Math.cos(angleDiff));
          let weight = Math.max(0, 1 - Math.abs(angleDiff) / coneRad);
          weight *= weight;
          weight *= Math.max(0, Math.min(1, 1.6 - dist / (ray.length * 2.6)));

          targetW = weight;
          targetTh = Math.max(-maxBendRad, Math.min(maxBendRad, angleDiff)) * weight;
          targetS =
            1 + (Math.max(0.85, Math.min(1.25, dist / ray.length)) - 1) * weight * 0.65;
        }

        ray.th += (targetTh - ray.th) * 0.06;
        ray.s += (targetS - ray.s) * 0.06;
        ray.w += (targetW - ray.w) * 0.06;

        const isActive =
          Math.abs(ray.th) > 1e-4 ||
          Math.abs(ray.s - 1) > 1e-4 ||
          ray.w > 1e-3;
        if (!isActive && !ray.moved) continue;
        ray.moved = isActive;

        const curAngle = ray.baseAngle + ray.th;
        const cosA = Math.cos(curAngle);
        const sinA = Math.sin(curAngle);
        const curLen = ray.length * ray.s;

        const x1 = CX + cosA * START_OFFSET;
        const y1 = CY + sinA * START_OFFSET;
        const x2 = CX + cosA * curLen;
        const y2 = CY + sinA * curLen;

        const gEl = groupRefs.current[ray.idx];
        const lEl = lineRefs.current[ray.idx];
        const tEl = tipRefs.current[ray.idx];

        if (gEl) {
          const opacity = REST_OPACITY + (ACTIVE_OPACITY - REST_OPACITY) * ray.w;
          gEl.setAttribute("opacity", opacity.toFixed(3));
        }
        if (lEl) {
          lEl.setAttribute("x1", x1.toFixed(2));
          lEl.setAttribute("y1", y1.toFixed(2));
          lEl.setAttribute("x2", x2.toFixed(2));
          lEl.setAttribute("y2", y2.toFixed(2));
        }
        if (tEl) {
          const deg = (curAngle * 180) / Math.PI + 45;
          tEl.setAttribute("x", (x2 - 2.25).toFixed(2));
          tEl.setAttribute("y", (y2 - 2.25).toFixed(2));
          tEl.setAttribute(
            "transform",
            `rotate(${deg.toFixed(2)} ${x2.toFixed(2)} ${y2.toFixed(2)})`
          );
        }
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave, { passive: true });
    gsap.ticker.add(tick);

    return () => {
      io.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseleave", onPointerLeave);
      gsap.ticker.remove(tick);
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="pointer-events-none absolute top-1/2 left-1/2 z-0 h-[236px] w-[330px] -translate-x-1/2 -translate-y-1/2 select-none sm:h-[400px] sm:w-[560px]"
    >
      <svg
        ref={svgRef}
        viewBox="0 0 560 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full overflow-visible"
      >
        {RAY_SPECS.map((spec, idx) => {
          const rad = (spec.deg * Math.PI) / 180;
          const x1 = CX + Math.cos(rad) * START_OFFSET;
          const y1 = CY + Math.sin(rad) * START_OFFSET;
          const x2 = CX + Math.cos(rad) * spec.length;
          const y2 = CY + Math.sin(rad) * spec.length;
          const color = spec.accent === "gold" ? "#B88A32" : "#0F3D26";
          const tipRot = spec.deg + 45;

          return (
            <g
              key={spec.deg}
              ref={(el) => {
                groupRefs.current[idx] = el;
              }}
              opacity={REST_OPACITY}
            >
              <line
                ref={(el) => {
                  lineRefs.current[idx] = el;
                }}
                x1={x1.toFixed(2)}
                y1={y1.toFixed(2)}
                x2={x2.toFixed(2)}
                y2={y2.toFixed(2)}
                stroke={color}
                strokeWidth="1"
              />
              <rect
                ref={(el) => {
                  tipRefs.current[idx] = el;
                }}
                x={(x2 - 2.25).toFixed(2)}
                y={(y2 - 2.25).toFixed(2)}
                width="4.5"
                height="4.5"
                fill={color}
                transform={`rotate(${tipRot.toFixed(2)} ${x2.toFixed(2)} ${y2.toFixed(2)})`}
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
}
