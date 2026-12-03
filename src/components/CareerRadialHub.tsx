"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import React, { useRef } from "react";
import { CAREER_TREES } from "@/data/trees";
import type { Locale } from "@/types/legit";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface CareerRadialHubProps {
  activeIndex: number;
  onSelectIndex: (index: number) => void;
  locale: Locale;
}

interface HubCoord {
  xPct: string;
  yPct: string;
  svgX: number;
  svgY: number;
  ring: "inner" | "outer";
}

// Staggered 2-ring orbital constellation (6 inner + 10 outer) around center (500, 389)
// Indexed 0..15 matching CAREER_TREES order (01 Advokat .. 16 Compliance)
const NODE_COORDS: readonly HubCoord[] = [
  { xPct: "32%", yPct: "34%", svgX: 320, svgY: 245, ring: "inner" }, // 01 Advokat
  { xPct: "54%", yPct: "28%", svgX: 540, svgY: 202, ring: "inner" }, // 02 Jaksa
  { xPct: "70%", yPct: "40%", svgX: 700, svgY: 288, ring: "inner" }, // 03 Hakim
  { xPct: "15%", yPct: "24%", svgX: 150, svgY: 173, ring: "outer" }, // 04 LBH / NGO
  { xPct: "68%", yPct: "68%", svgX: 680, svgY: 490, ring: "inner" }, // 05 Korporat
  { xPct: "34%", yPct: "13%", svgX: 340, svgY: 94, ring: "outer" }, // 06 In-House
  { xPct: "46%", yPct: "76%", svgX: 460, svgY: 547, ring: "inner" }, // 07 Notaris / PPAT
  { xPct: "68%", yPct: "14%", svgX: 680, svgY: 101, ring: "outer" }, // 08 Legal Drafter
  { xPct: "30%", yPct: "62%", svgX: 300, svgY: 446, ring: "inner" }, // 09 Akademisi
  { xPct: "86%", yPct: "27%", svgX: 860, svgY: 194, ring: "outer" }, // 10 Penyidik
  { xPct: "88%", yPct: "53%", svgX: 880, svgY: 382, ring: "outer" }, // 11 Diplomat
  { xPct: "84%", yPct: "79%", svgX: 840, svgY: 569, ring: "outer" }, // 12 Mediator
  { xPct: "66%", yPct: "90%", svgX: 660, svgY: 648, ring: "outer" }, // 13 Kurator
  { xPct: "31%", yPct: "89%", svgX: 310, svgY: 641, ring: "outer" }, // 14 HKI & Tech
  { xPct: "14%", yPct: "75%", svgX: 140, svgY: 540, ring: "outer" }, // 15 Pajak
  { xPct: "12%", yPct: "48%", svgX: 120, svgY: 346, ring: "outer" }, // 16 Compliance
];

const CENTER_X = 500;
const CENTER_Y = 389;

export function CareerRadialHub({
  activeIndex,
  onSelectIndex,
  locale,
}: CareerRadialHubProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const orbitsRef = useRef<HTMLDivElement | null>(null);
  const frontRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      const container = containerRef.current;
      const orbits = orbitsRef.current;
      const front = frontRef.current;
      if (!container || !orbits || !front) return;

      const runners = Array.from(
        container.querySelectorAll<SVGCircleElement>("[data-sd-runner]")
      );
      const hideRunners = () => {
        for (const r of runners) {
          r.style.opacity = "0";
        }
      };

      const mm = gsap.matchMedia();
      mm.add(
        "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        () => {
          const orbitDomes = gsap.utils.toArray<HTMLElement>(
            ".sd__orbit",
            container
          );
          const spokes = gsap.utils.toArray<SVGLineElement>(
            ".sd__spoke",
            container
          );
          const axisH = container.querySelector<HTMLElement>(".sd__axis--h");
          const axisV = container.querySelector<HTMLElement>(".sd__axis--v");
          const axisD = container.querySelector<HTMLElement>(
            ".sd__axis--d-line"
          );
          const centerHex =
            container.querySelector<HTMLElement>(".sd__center-inner");
          const nodes = gsap.utils.toArray<HTMLElement>(".sd__node", container);

          gsap.set(orbitDomes, {
            opacity: 0,
            scale: 0.8,
            transformOrigin: "50% 50%",
          });
          gsap.set(axisH, {
            opacity: 0,
            scaleX: 0,
            transformOrigin: "50% 50%",
          });
          gsap.set(axisV, {
            opacity: 0,
            scaleY: 0,
            transformOrigin: "50% 50%",
          });
          gsap.set(axisD, { opacity: 0 });
          gsap.set(centerHex, {
            opacity: 0,
            scale: 0.6,
            transformOrigin: "50% 50%",
          });
          gsap.set(nodes, { opacity: 0, y: 6 });

          spokes.forEach((line) => {
            const len = line.getTotalLength ? line.getTotalLength() : 320;
            gsap.set(line, {
              strokeDasharray: `${len}`,
              strokeDashoffset: len,
              opacity: 0,
            });
          });
          hideRunners();

          // Opposite-depth scroll scrub on giant rising orbit domes
          gsap.fromTo(
            orbits,
            { y: 64 },
            {
              y: -64,
              ease: "none",
              scrollTrigger: {
                trigger: container,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );

          // Dual-depth pointer parallax (+18/+12 front vs -22 orbits)
          const qFrontX = gsap.quickTo(front, "x", {
            duration: 1.2,
            ease: "power3.out",
          });
          const qFrontY = gsap.quickTo(front, "y", {
            duration: 1.2,
            ease: "power3.out",
          });
          const qOrbitX = gsap.quickTo(orbits, "x", {
            duration: 1.6,
            ease: "power3.out",
          });

          const onPointerMove = (e: PointerEvent) => {
            if (e.pointerType !== "mouse") return;
            const rect = container.getBoundingClientRect();
            if (rect.bottom < 0 || rect.top > window.innerHeight) return;
            const nx = e.clientX / window.innerWidth - 0.5;
            const ny =
              (e.clientY - (rect.top + rect.height / 2)) / window.innerHeight;
            qFrontX(nx * 18);
            qFrontY(ny * 12);
            qOrbitX(-nx * 22);
          };

          window.addEventListener("pointermove", onPointerMove, {
            passive: true,
          });

          const runnerTweens: gsap.core.Tween[] = [];
          const startRunners = () => {
            if (runnerTweens.length) return;
            runners.forEach((runner, idx) => {
              const target = NODE_COORDS[idx];
              if (!target) return;
              const dx = target.svgX - CENTER_X;
              const dy = target.svgY - CENTER_Y;
              const dist = Math.hypot(dx, dy);
              const startFraction = Math.min(0.45, 42 / Math.max(dist, 1));
              const state = { k: 0 };
              runnerTweens.push(
                gsap.to(state, {
                  k: 1,
                  duration: 1.7 + (idx % 4) * 0.25,
                  ease: "power1.in",
                  repeat: -1,
                  repeatDelay: 0.65,
                  delay: (idx % 8) * 0.24,
                  onUpdate: () => {
                    const u = startFraction + (1 - startFraction) * state.k;
                    const x = CENTER_X + dx * u;
                    const y = CENTER_Y + dy * u;
                    runner.setAttribute("cx", x.toFixed(1));
                    runner.setAttribute("cy", y.toFixed(1));
                    runner.style.opacity = Math.max(
                      0,
                      Math.min(1, state.k * 6, (1 - state.k) * 5)
                    ).toFixed(2);
                  },
                })
              );
            });
          };

          const stopRunners = () => {
            for (const tw of runnerTweens) {
              tw.kill();
            }
            runnerTweens.length = 0;
            hideRunners();
          };

          // Choreographed scroll-enter timeline
          const enterTl = gsap
            .timeline({
              paused: true,
              defaults: { ease: "power3.out" },
              onComplete: startRunners,
            })
            .to(
              orbitDomes,
              {
                opacity: 1,
                scale: 1,
                duration: 1.35,
                stagger: 0.14,
              },
              0
            )
            .to(axisH, { opacity: 1, scaleX: 1, duration: 1.1 }, 0.18)
            .to(axisV, { opacity: 1, scaleY: 1, duration: 1.1 }, 0.18)
            .to(
              centerHex,
              {
                opacity: 1,
                scale: 1,
                duration: 0.75,
                ease: "back.out(2)",
              },
              0.4
            )
            .to(axisD, { opacity: 1, duration: 0.75 }, 0.55)
            .to(
              spokes,
              {
                strokeDashoffset: 0,
                opacity: 1,
                duration: 0.85,
                ease: "power2.inOut",
                stagger: 0.035,
              },
              0.62
            )
            .to(
              nodes,
              {
                opacity: 1,
                y: 0,
                duration: 0.5,
                stagger: 0.03,
              },
              1.0
            );

          const st = ScrollTrigger.create({
            trigger: container,
            start: "top 75%",
            end: "bottom top",
            onEnter: () =>
              enterTl.progress() < 1 ? enterTl.play() : startRunners(),
            onEnterBack: () =>
              enterTl.progress() < 1 ? enterTl.play() : startRunners(),
            onLeave: stopRunners,
            onLeaveBack: stopRunners,
          });

          return () => {
            st.kill();
            stopRunners();
            enterTl.kill();
            window.removeEventListener("pointermove", onPointerMove);
          };
        }
      );

      mm.add("(prefers-reduced-motion: reduce)", () => {
        hideRunners();
      });

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className="bg-transparent">
      {/* Desktop / Tablet Monumental 16-Job Radial Hub */}
      <div className="relative hidden h-[680px] w-full overflow-hidden md:block lg:h-[740px]">
        {/* Background parallax layer: twin luminous rising-sun orbit domes */}
        <div
          ref={orbitsRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 will-change-transform"
        >
          {/* Horizon warmth pool anchored cleanly along the bottom border */}
          <div
            className="absolute -bottom-36 left-1/2 h-[320px] w-[620px] -translate-x-1/2 rounded-full blur-3xl"
            style={{
              background:
                "radial-gradient(circle, rgba(218,108,74,0.42) 0%, rgba(196,98,72,0.18) 52%, rgba(7,26,16,0) 76%)",
            }}
          />

          {/* Outer rising orbit dome */}
          <div className="pointer-events-none absolute top-[66%] left-1/2 -translate-x-1/2 -translate-y-1/2">
            <div
              className="sd__orbit h-[820px] w-[820px] rounded-full border border-[#ECB09E]/38"
              style={{
                background:
                  "radial-gradient(circle at 50% 62%, rgba(206,102,74,0.26) 0%, rgba(15,61,38,0.14) 48%, rgba(7,26,16,0) 74%)",
              }}
            />
          </div>

          {/* Inner glowing orbit dome */}
          <div className="pointer-events-none absolute top-[70%] left-1/2 -translate-x-1/2 -translate-y-1/2">
            <div
              className="sd__orbit h-[500px] w-[500px] rounded-full border border-[#ECB09E]/54"
              style={{
                background:
                  "radial-gradient(circle at 50% 60%, rgba(222,120,88,0.40) 0%, rgba(182,82,58,0.16) 46%, rgba(7,26,16,0) 74%)",
              }}
            />
          </div>
        </div>

        {/* Foreground parallax layer: crisp white axes, 16 spokes, glowing hex hub, 16 interactive pills */}
        <div
          ref={frontRef}
          className="relative h-full w-full will-change-transform"
        >
          {/* Full-span intersecting architectural axes */}
          <div
            aria-hidden="true"
            className="sd__axis--h pointer-events-none absolute inset-x-0 top-[54%] h-px bg-white/15"
          />
          <div
            aria-hidden="true"
            className="sd__axis--v pointer-events-none absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-white/15"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[54%] left-1/2 h-px w-[135%] -translate-x-1/2 -translate-y-1/2 -rotate-[30.25deg]"
          >
            <div className="sd__axis--d-line h-full w-full bg-white/12" />
          </div>

          {/* 16-spoke radial SVG web + animated glowing runners */}
          <svg
            viewBox="0 0 1000 720"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            {NODE_COORDS.map((coord, idx) => {
              const tree = CAREER_TREES[idx];
              if (!tree) return null;
              const isActive = idx === activeIndex;
              return (
                <g key={tree.id}>
                  <line
                    className="sd__spoke"
                    x1={CENTER_X}
                    y1={CENTER_Y}
                    x2={coord.svgX}
                    y2={coord.svgY}
                    stroke={
                      isActive
                        ? "rgba(255,244,238,0.9)"
                        : coord.ring === "inner"
                          ? "rgba(247,222,216,0.34)"
                          : "rgba(247,222,216,0.22)"
                    }
                    strokeWidth={isActive ? "1.6" : "0.95"}
                  />
                  <circle
                    cx={coord.svgX}
                    cy={coord.svgY}
                    r={isActive ? "4" : "2.3"}
                    fill={isActive ? "#FFF4EE" : "rgba(247,222,216,0.55)"}
                  />
                  <circle
                    data-sd-runner
                    cx={CENTER_X}
                    cy={CENTER_Y}
                    r={isActive ? "3.2" : "2.4"}
                    fill="#FFF4EE"
                  />
                </g>
              );
            })}
          </svg>

          {/* Centerpiece Architectural Glowing Hexagon + Legit Scales Emblem */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[54%] left-1/2 z-[5] -translate-x-1/2 -translate-y-1/2"
          >
            <div className="sd__center-inner relative flex h-[88px] w-[78px] items-center justify-center">
              <svg
                viewBox="0 0 78 88"
                className="absolute inset-0 h-full w-full drop-shadow-[0_0_24px_rgba(222,120,88,0.52)]"
              >
                <defs>
                  <linearGradient
                    id="legit-hex-grad"
                    x1="0"
                    y1="0"
                    x2="1"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="rgba(247,222,216,0.28)" />
                    <stop offset="55%" stopColor="rgba(218,116,84,0.34)" />
                    <stop offset="100%" stopColor="rgba(15,61,38,0.82)" />
                  </linearGradient>
                </defs>
                <polygon
                  points="39,2 75,23 75,65 39,86 3,65 3,23"
                  fill="url(#legit-hex-grad)"
                  stroke="rgba(255,244,238,0.72)"
                  strokeWidth="1.2"
                />
                <polygon
                  points="39,10 68,27 68,61 39,78 10,61 10,27"
                  fill="none"
                  stroke="rgba(247,222,216,0.35)"
                  strokeWidth="0.9"
                />
              </svg>
              <div className="relative z-10 flex h-11 w-11 items-center justify-center rounded-full bg-[#FAF6F2]/92 shadow-sm">
                <Image
                  src="/images/legit-emblem.png"
                  alt=""
                  width={32}
                  height={32}
                  aria-hidden="true"
                  className="h-8 w-8 object-contain"
                />
              </div>
            </div>
          </div>

          {/* 16 Interactive Bordered Profession Pills (6 inner + 10 outer) */}
          {CAREER_TREES.map((tree, idx) => {
            const pos = NODE_COORDS[idx];
            if (!pos) return null;
            const isActive = idx === activeIndex;
            return (
              <div
                key={tree.id}
                style={{ left: pos.xPct, top: pos.yPct }}
                className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
              >
                <button
                  type="button"
                  onMouseEnter={() => onSelectIndex(idx)}
                  onFocus={() => onSelectIndex(idx)}
                  onClick={() => onSelectIndex(idx)}
                  aria-pressed={isActive}
                  className={`sd__node min-h-[38px] rounded-[6px] border px-2.5 py-1.5 text-left transition-colors duration-200 ${
                    isActive
                      ? "border-brand-ink-muted bg-[#261A16]/94 text-surface shadow-[0_0_24px_rgba(218,116,84,0.35)]"
                      : "border-white/24 bg-[#071D12]/84 text-surface backdrop-blur-md hover:border-brand-ink-muted/75 hover:bg-[#0D2E1D]/92"
                  }`}
                >
                  <span className="flex items-center gap-2 whitespace-nowrap">
                    <span className="font-mono text-xs text-brand-ink-muted">
                      {tree.plateNumber}
                    </span>
                    <span className="text-xs font-medium tracking-[0.01em] text-surface">
                      {tree.shortHubLabel[locale]}
                    </span>
                  </span>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Mobile Compact 16-Spoke Deep Forest Visual Hub (4x4 Glass Grid sits right below) */}
      <div className="pt-2 pb-4 md:hidden">
        <div
          className="relative flex h-48 items-center justify-center overflow-hidden rounded-[12px] border border-white/18 bg-[#071D12]/72"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255,255,255,0.08) 1px, transparent 1px)",
            backgroundSize: "18px 18px",
          }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-16 left-1/2 h-44 w-44 -translate-x-1/2 rounded-full blur-2xl"
            style={{
              background:
                "radial-gradient(circle, rgba(218,116,84,0.45) 0%, rgba(7,26,16,0) 75%)",
            }}
          />
          <svg
            viewBox="0 0 320 192"
            aria-hidden="true"
            className="absolute inset-0 h-full w-full"
          >
            <circle
              cx="160"
              cy="108"
              r="52"
              fill="rgba(218,116,84,0.12)"
              stroke="rgba(236,176,158,0.42)"
            />
            <circle
              cx="160"
              cy="108"
              r="86"
              fill="none"
              stroke="rgba(255,255,255,0.16)"
              strokeDasharray="3 4"
            />
            {CAREER_TREES.map((tree, idx) => {
              const angle = (idx / 16) * Math.PI * 2 - Math.PI / 2;
              const radius = idx % 2 === 0 ? 52 : 84;
              const mx = 160 + Math.cos(angle) * radius * 1.25;
              const my = 108 + Math.sin(angle) * radius * 0.82;
              const isActive = idx === activeIndex;
              return (
                <g key={tree.id}>
                  <line
                    x1="160"
                    y1="108"
                    x2={mx}
                    y2={my}
                    stroke={
                      isActive
                        ? "rgba(255,244,238,0.92)"
                        : "rgba(247,222,216,0.28)"
                    }
                    strokeWidth={isActive ? "1.6" : "0.9"}
                  />
                  <circle
                    cx={mx}
                    cy={my}
                    r={isActive ? "4" : "2.4"}
                    fill={isActive ? "#FFF4EE" : "rgba(247,222,216,0.6)"}
                  />
                </g>
              );
            })}
          </svg>
          <div className="relative z-10 mt-3 flex h-12 w-12 items-center justify-center rounded-full border border-brand-ink-muted/60 bg-[#FAF6F2]/95">
            <Image
              src="/images/legit-emblem.png"
              alt=""
              width={28}
              height={28}
              aria-hidden="true"
              className="h-7 w-7 object-contain"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
