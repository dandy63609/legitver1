"use client";

import gsap from "gsap";
import React, { useEffect, useRef } from "react";
import type { Locale } from "@/types/legit";

interface ProblemLawDiagramProps {
  index: string;
  active: boolean;
  locale: Locale;
}

const COMPASS_NODES = [
  { code: "ADV", tx: 94, ty: 96, rx: 52, ry: 40, phase: 0.0 },
  { code: "CORP", tx: 286, ty: 96, rx: -52, ry: 40, phase: 0.2 },
  { code: "NOT", tx: 306, ty: 206, rx: -64, ry: -20, phase: 0.4 },
  { code: "JAK", tx: 190, ty: 276, rx: 0, ry: -58, phase: 0.6 },
  { code: "AKA", tx: 74, ty: 206, rx: 64, ry: -20, phase: 0.8 },
] as const;

export function ProblemLawDiagram({
  index,
  active,
  locale,
}: ProblemLawDiagramProps) {
  const rootRef = useRef<SVGSVGElement | null>(null);
  const ctrlRef = useRef<{
    play: () => void;
    reverse: () => void;
  } | null>(null);
  const activeRef = useRef(active);

  useEffect(() => {
    const svg = rootRef.current;
    if (!svg) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      const idleTweens: gsap.core.Animation[] = [];

      const killIdle = () => {
        for (const anim of idleTweens) {
          anim.kill();
        }
        idleTweens.length = 0;
      };

      const runners = Array.from(svg.querySelectorAll<SVGCircleElement>("[data-runner]"));
      const hideRunners = () => {
        for (const el of runners) {
          el.style.opacity = "0";
        }
      };

      if (index === "01") {
        // Card 01: Five-Path Legal Compass (entrance fan-out + indecisive needle + spoke runners)
        const nodes = COMPASS_NODES.map((_, i) =>
          svg.querySelector<SVGGElement>(`.law1-node-${i}`)
        );
        const spokes = Array.from(
          svg.querySelectorAll<SVGLineElement>(".law1-spoke")
        );
        const dots = Array.from(
          svg.querySelectorAll<SVGCircleElement>(".law1-dot")
        );
        const needle = svg.querySelector<SVGGElement>(".law1-needle");
        const outerRing = svg.querySelector<SVGCircleElement>(".law1-ring");

        nodes.forEach((node, i) => {
          if (!node) return;
          gsap.set(node, {
            x: COMPASS_NODES[i].rx,
            y: COMPASS_NODES[i].ry,
            opacity: 0.72,
          });
        });
        spokes.forEach((line) => {
          const len = line.getTotalLength ? line.getTotalLength() : 140;
          gsap.set(line, {
            strokeDasharray: "4 4",
            strokeDashoffset: len,
            opacity: 0,
          });
        });
        gsap.set(dots, { scale: 0, opacity: 0, svgOrigin: "190 170" });
        gsap.set(needle, { rotation: 0, svgOrigin: "190 170" });
        gsap.set(outerRing, { scale: 0.85, opacity: 0.35, svgOrigin: "190 170" });
        hideRunners();

        const startIdle = () => {
          if (reducedMotion) return;
          killIdle();

          // Subtle beacon levitation across the 5 legal paths
          nodes.forEach((node, i) => {
            if (!node) return;
            idleTweens.push(
              gsap.to(node, {
                y: `-=${3.2}`,
                duration: 1.7 + i * 0.25,
                ease: "sine.inOut",
                yoyo: true,
                repeat: -1,
              })
            );
          });

          // Compass needle gently hunting without a calibrated lock
          if (needle) {
            const needleTl = gsap.timeline({ repeat: -1, repeatDelay: 0.4 });
            needleTl
              .to(needle, {
                rotation: 26,
                duration: 1.5,
                ease: "sine.inOut",
                svgOrigin: "190 170",
              })
              .to(needle, {
                rotation: -19,
                duration: 1.9,
                ease: "sine.inOut",
                svgOrigin: "190 170",
              })
              .to(needle, {
                rotation: 7,
                duration: 1.2,
                ease: "sine.inOut",
                svgOrigin: "190 170",
              })
              .to(needle, {
                rotation: 0,
                duration: 1.1,
                ease: "sine.inOut",
                svgOrigin: "190 170",
              });
            idleTweens.push(needleTl);
          }

          // Continuous 3.5px runner signals outward from compass center
          runners.forEach((runner, i) => {
            const target = COMPASS_NODES[i];
            if (!target) return;
            const state = { k: 0 };
            idleTweens.push(
              gsap.to(state, {
                k: 1,
                duration: 2.4,
                ease: "none",
                repeat: -1,
                delay: target.phase * 1.8,
                onUpdate: () => {
                  const x = 190 + (target.tx - 190) * state.k;
                  const y = 170 + (target.ty - 170) * state.k;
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

        const tl = gsap.timeline({
          paused: true,
          defaults: { ease: "power3.out" },
          onComplete: startIdle,
          onReverseComplete: () => {
            killIdle();
            hideRunners();
          },
        });

        tl.to(
          outerRing,
          { scale: 1, opacity: 1, duration: 0.9, svgOrigin: "190 170" },
          0
        );
        nodes.forEach((node, i) => {
          if (!node) return;
          tl.to(
            node,
            {
              x: 0,
              y: 0,
              opacity: 1,
              duration: 1.05,
              ease: "power3.inOut",
            },
            0.08 + i * 0.04
          );
        });
        spokes.forEach((line, i) => {
          tl.to(
            line,
            {
              strokeDashoffset: 0,
              opacity: 0.75,
              duration: 0.85,
              ease: "power2.inOut",
            },
            0.45 + i * 0.05
          );
        });
        dots.forEach((dot, i) => {
          const tNode = COMPASS_NODES[i];
          tl.fromTo(
            dot,
            { scale: 0, opacity: 0 },
            {
              scale: 1,
              opacity: 1,
              duration: 0.45,
              ease: "back.out(2.4)",
              svgOrigin: `${tNode.tx} ${tNode.ty}`,
            },
            0.95 + i * 0.05
          );
        });

        ctrlRef.current = {
          play: () => tl.play(),
          reverse: () => {
            killIdle();
            hideRunners();
            if (needle) {
              gsap.to(needle, {
                rotation: 0,
                duration: 0.35,
                svgOrigin: "190 170",
              });
            }
            tl.reverse();
          },
        };

        if (reducedMotion) {
          tl.progress(1).pause();
        } else if (activeRef.current) {
          tl.play();
        }
        return;
      }

      if (index === "02") {
        // Card 02: Calibrated Scales of Justice (pillar rise + 60s protractor orbit + weighted beam recoil)
        const pillar = svg.querySelector<SVGGElement>(".law2-pillar");
        const dial = svg.querySelector<SVGGElement>(".law2-dial");
        const beam = svg.querySelector<SVGGElement>(".law2-beam");
        const panL = svg.querySelector<SVGGElement>(".law2-pan-l");
        const panR = svg.querySelector<SVGGElement>(".law2-pan-r");
        const pivot = svg.querySelector<SVGCircleElement>(".law2-pivot");
        const ring = svg.querySelector<SVGCircleElement>(".law2-ring");

        gsap.set(pillar, { scaleY: 0.25, opacity: 0.2, svgOrigin: "190 268" });
        gsap.set(dial, {
          scale: 0.65,
          rotation: -36,
          opacity: 0,
          svgOrigin: "190 166",
        });
        gsap.set(beam, { y: -12, opacity: 0, rotation: 0, svgOrigin: "190 122" });
        gsap.set(panL, { rotation: 0, svgOrigin: "106 122" });
        gsap.set(panR, { rotation: 0, svgOrigin: "274 122" });
        gsap.set(pivot, { scale: 0, opacity: 0, svgOrigin: "190 122" });
        gsap.set(ring, { scale: 0.4, opacity: 0, svgOrigin: "190 122" });

        const startIdle = () => {
          if (reducedMotion) return;
          killIdle();

          // 60s continuous glacial protractor rotation (busybox.io Hc orbit pattern)
          if (dial) {
            idleTweens.push(
              gsap.to(dial, {
                rotation: "+=360",
                duration: 60,
                ease: "none",
                repeat: -1,
                svgOrigin: "190 166",
              })
            );
          }

          if (ring) {
            idleTweens.push(
              gsap.to(ring, {
                scale: 1.32,
                opacity: 0.32,
                duration: 0.95,
                ease: "sine.inOut",
                yoyo: true,
                repeat: -1,
                svgOrigin: "190 122",
              })
            );
          }

          // Gentle off-level beam dip with counter-rotating plumb pans + recoil
          if (beam && panL && panR) {
            const swayTl = gsap.timeline({ repeat: -1, repeatDelay: 0.9 });
            swayTl
              .to(
                beam,
                {
                  rotation: 6.8,
                  duration: 0.75,
                  ease: "power2.inOut",
                  svgOrigin: "190 122",
                },
                0
              )
              .to(
                panL,
                {
                  rotation: -6.8,
                  duration: 0.75,
                  ease: "power2.inOut",
                  svgOrigin: "106 122",
                },
                0
              )
              .to(
                panR,
                {
                  rotation: -6.8,
                  duration: 0.75,
                  ease: "power2.inOut",
                  svgOrigin: "274 122",
                },
                0
              )
              .to(
                pivot,
                {
                  scale: 1.35,
                  duration: 0.14,
                  ease: "power2.out",
                  svgOrigin: "190 122",
                },
                0.68
              )
              .to(
                beam,
                {
                  rotation: 0,
                  duration: 0.95,
                  ease: "back.out(2.4)",
                  svgOrigin: "190 122",
                },
                0.82
              )
              .to(
                panL,
                {
                  rotation: 0,
                  duration: 0.95,
                  ease: "back.out(2.4)",
                  svgOrigin: "106 122",
                },
                0.82
              )
              .to(
                panR,
                {
                  rotation: 0,
                  duration: 0.95,
                  ease: "back.out(2.4)",
                  svgOrigin: "274 122",
                },
                0.82
              )
              .to(
                pivot,
                {
                  scale: 1,
                  duration: 0.4,
                  ease: "power2.out",
                  svgOrigin: "190 122",
                },
                0.9
              );
            idleTweens.push(swayTl);
          }
        };

        const tl = gsap.timeline({
          paused: true,
          defaults: { ease: "power3.out" },
          onComplete: startIdle,
          onReverseComplete: killIdle,
        });

        tl.to(
          pillar,
          { scaleY: 1, opacity: 1, duration: 0.9, svgOrigin: "190 268" },
          0
        )
          .to(
            dial,
            {
              scale: 1,
              rotation: 0,
              opacity: 1,
              duration: 1.15,
              svgOrigin: "190 166",
            },
            0.12
          )
          .to(
            beam,
            {
              y: 0,
              opacity: 1,
              duration: 0.95,
              ease: "back.out(1.3)",
              svgOrigin: "190 122",
            },
            0.45
          )
          .to(
            pivot,
            {
              scale: 1,
              opacity: 1,
              duration: 0.45,
              ease: "back.out(2.5)",
              svgOrigin: "190 122",
            },
            0.95
          )
          .to(
            ring,
            { scale: 1, opacity: 0.75, duration: 0.55, svgOrigin: "190 122" },
            1.0
          );

        ctrlRef.current = {
          play: () => tl.play(),
          reverse: () => {
            killIdle();
            if (beam) {
              gsap.to(beam, { rotation: 0, duration: 0.35, svgOrigin: "190 122" });
            }
            if (panL) {
              gsap.to(panL, { rotation: 0, duration: 0.35, svgOrigin: "106 122" });
            }
            if (panR) {
              gsap.to(panR, { rotation: 0, duration: 0.35, svgOrigin: "274 122" });
            }
            tl.reverse();
          },
        };

        if (reducedMotion) {
          tl.progress(1).pause();
        } else if (activeRef.current) {
          tl.play();
        }
        return;
      }

      // Card 03: Statute Folio & Drifting Opportunity Tags (busybox.io Uc glide + tag stream)
      const folio = svg.querySelector<SVGGElement>(".law3-folio");
      const gate = svg.querySelector<SVGGElement>(".law3-gate");
      const bridge = svg.querySelector<SVGLineElement>(".law3-bridge");
      const beacon = svg.querySelector<SVGCircleElement>(".law3-beacon");
      const ring = svg.querySelector<SVGCircleElement>(".law3-ring");
      const chevrons = svg.querySelector<SVGGElement>(".law3-chevrons");
      const tags = [
        svg.querySelector<SVGGElement>(".law3-tag-1"),
        svg.querySelector<SVGGElement>(".law3-tag-2"),
        svg.querySelector<SVGGElement>(".law3-tag-3"),
      ].filter((el): el is SVGGElement => Boolean(el));

      gsap.set(folio, { x: 48, y: -28, opacity: 0.8 });
      gsap.set(gate, { x: -48, y: 28, opacity: 0.8 });
      const bridgeLen = bridge?.getTotalLength ? bridge.getTotalLength() : 160;
      gsap.set(bridge, {
        strokeDasharray: "5 4",
        strokeDashoffset: bridgeLen,
        opacity: 0,
      });
      gsap.set(beacon, { scale: 0, opacity: 0, svgOrigin: "190 170" });
      gsap.set(ring, { scale: 0.4, opacity: 0, svgOrigin: "190 170" });
      gsap.set(chevrons, { opacity: 0 });
      gsap.set(tags, { opacity: reducedMotion ? 1 : 0, y: 0 });
      hideRunners();

      const startIdle = () => {
        if (reducedMotion) return;
        killIdle();

        // Diagonal runner beads streaming from Student Folio toward Archive Gate
        runners.forEach((runner, idx) => {
          const state = { k: 0 };
          idleTweens.push(
            gsap.to(state, {
              k: 1,
              duration: 2.1,
              ease: "none",
              repeat: -1,
              delay: idx * 0.7,
              onUpdate: () => {
                const x = 114 + (266 - 114) * state.k;
                const y = 214 + (126 - 214) * state.k;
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

        if (ring) {
          idleTweens.push(
            gsap.to(ring, {
              scale: 1.28,
              opacity: 0.35,
              duration: 1.0,
              ease: "sine.inOut",
              yoyo: true,
              repeat: -1,
              svgOrigin: "190 170",
            })
          );
        }

        // Sequential legal event tags drifting upward & vanishing before deadline
        if (tags.length) {
          const tagTl = gsap.timeline({ repeat: -1, repeatDelay: 0.5 });
          tags.forEach((tag, i) => {
            tagTl.fromTo(
              tag,
              { opacity: 0, y: 12 },
              {
                opacity: 1,
                y: 0,
                duration: 0.55,
                ease: "back.out(1.8)",
              },
              i * 0.42
            );
            if (beacon) {
              tagTl.fromTo(
                beacon,
                { scale: 1 },
                {
                  scale: 1.38,
                  duration: 0.14,
                  ease: "power2.out",
                  yoyo: true,
                  repeat: 1,
                  svgOrigin: "190 170",
                },
                i * 0.42
              );
            }
          });
          tagTl.to(
            tags,
            {
              opacity: 0,
              y: -10,
              duration: 0.55,
              ease: "power2.in",
              stagger: 0.09,
            },
            "+=1.4"
          );
          idleTweens.push(tagTl);
        }
      };

      const tl = gsap.timeline({
        paused: true,
        defaults: { ease: "power3.inOut" },
        onComplete: startIdle,
        onReverseComplete: () => {
          killIdle();
          hideRunners();
        },
      });

      tl.to(folio, { x: 0, y: 0, opacity: 1, duration: 1.15 }, 0.05)
        .to(gate, { x: 0, y: 0, opacity: 1, duration: 1.15 }, 0.05)
        .to(
          bridge,
          { strokeDashoffset: 0, opacity: 0.85, duration: 0.75, ease: "power2.inOut" },
          0.65
        )
        .to(
          beacon,
          { scale: 1, opacity: 1, duration: 0.45, ease: "back.out(2.5)", svgOrigin: "190 170" },
          0.95
        )
        .to(
          ring,
          { scale: 1, opacity: 0.75, duration: 0.5, svgOrigin: "190 170" },
          1.0
        )
        .to(chevrons, { opacity: 0.9, duration: 0.4 }, 1.1);

      ctrlRef.current = {
        play: () => tl.play(),
        reverse: () => {
          killIdle();
          hideRunners();
          if (tags.length) {
            gsap.to(tags, { opacity: 0, y: 0, duration: 0.25 });
          }
          tl.reverse();
        },
      };

      if (reducedMotion) {
        tl.progress(1).pause();
      } else if (activeRef.current) {
        tl.play();
      }
    }, rootRef);

    return () => {
      ctrlRef.current = null;
      ctx.revert();
    };
  }, [index, locale]);

  useEffect(() => {
    activeRef.current = active;
    const ctrl = ctrlRef.current;
    if (!ctrl) return;
    if (active) {
      ctrl.play();
    } else {
      ctrl.reverse();
    }
  }, [active]);

  if (index === "01") {
    return (
      <svg
        ref={rootRef}
        viewBox="0 0 380 340"
        className="h-auto w-full max-w-[360px] select-none"
        aria-hidden="true"
      >
        {/* Subtle cardinal hairlines behind compass */}
        <line
          x1="44"
          y1="170"
          x2="336"
          y2="170"
          stroke="rgba(15,61,38,0.10)"
          strokeWidth="1"
        />
        <line
          x1="190"
          y1="38"
          x2="190"
          y2="302"
          stroke="rgba(15,61,38,0.10)"
          strokeWidth="1"
        />

        {/* Spoke vectors */}
        {COMPASS_NODES.map((n, i) => (
          <line
            key={n.code}
            className="law1-spoke"
            x1="190"
            y1="170"
            x2={n.tx}
            y2={n.ty}
            stroke={i === 1 || i === 4 ? "#7D2E20" : "#0F3D26"}
            strokeOpacity="0.45"
            strokeWidth="1.2"
          />
        ))}

        {/* Luminous 3.5px runner dots */}
        {COMPASS_NODES.map((n, i) => (
          <circle
            key={`r-${n.code}`}
            data-runner
            cx="190"
            cy="170"
            r="3"
            fill={i === 1 || i === 4 ? "#7D2E20" : "#0F3D26"}
          />
        ))}

        {/* Anchor dots at node intersections */}
        {COMPASS_NODES.map((n, i) => (
          <circle
            key={`d-${n.code}`}
            className="law1-dot"
            cx={n.tx}
            cy={n.ty}
            r="3.2"
            fill={i === 1 || i === 4 ? "#7D2E20" : "#0F3D26"}
          />
        ))}

        {/* Central Statutory Compass Rose */}
        <circle
          className="law1-ring"
          cx="190"
          cy="170"
          r="38"
          fill="rgba(250,246,242,0.82)"
          stroke="#0F3D26"
          strokeOpacity="0.35"
          strokeWidth="1.1"
        />
        <circle
          cx="190"
          cy="170"
          r="24"
          fill="none"
          stroke="#0F3D26"
          strokeOpacity="0.22"
          strokeDasharray="3 3"
          strokeWidth="1"
        />
        <g className="law1-needle">
          <polygon
            points="190,141 196,170 190,170 184,170"
            fill="#0F3D26"
          />
          <polygon
            points="190,199 196,170 190,170 184,170"
            fill="rgba(125,46,32,0.82)"
          />
          <circle
            cx="190"
            cy="170"
            r="4"
            fill="#FAF6F2"
            stroke="#161A17"
            strokeWidth="1.2"
          />
        </g>

        {/* Five Frosted Law Path Nodes */}
        {COMPASS_NODES.map((n, i) => (
          <g key={`n-${n.code}`} className={`law1-node-${i}`}>
            <rect
              x={n.tx - 28}
              y={n.ty - 13}
              width="56"
              height="26"
              fill="rgba(250,246,242,0.92)"
              stroke={i === 1 || i === 4 ? "#7D2E20" : "#0F3D26"}
              strokeOpacity="0.55"
              strokeWidth="1.1"
            />
            <text
              x={n.tx}
              y={n.ty + 3.5}
              textAnchor="middle"
              fill="#161A17"
              fontSize="10"
              fontFamily="var(--font-plex-mono), monospace"
              letterSpacing="1.2"
            >
              {n.code}
            </text>
          </g>
        ))}
      </svg>
    );
  }

  if (index === "02") {
    const leftLabel = locale === "id" ? "TEORI" : "THEORY";
    const rightLabel = locale === "id" ? "RITME" : "FIT";

    return (
      <svg
        ref={rootRef}
        viewBox="0 0 380 340"
        className="h-auto w-full max-w-[360px] select-none"
        aria-hidden="true"
      >
        {/* Outer rotating calibration protractor ring */}
        <g className="law2-dial">
          <circle
            cx="190"
            cy="166"
            r="104"
            fill="none"
            stroke="#0F3D26"
            strokeOpacity="0.22"
            strokeWidth="1.1"
            strokeDasharray="6 5"
          />
          <circle
            cx="190"
            cy="166"
            r="84"
            fill="none"
            stroke="#7D2E20"
            strokeOpacity="0.16"
            strokeWidth="1"
          />
          {Array.from({ length: 12 }).map((_, idx) => {
            const rad = (idx * 30 * Math.PI) / 180;
            const x1 = 190 + Math.cos(rad) * 99;
            const y1 = 166 + Math.sin(rad) * 99;
            const x2 = 190 + Math.cos(rad) * 109;
            const y2 = 166 + Math.sin(rad) * 109;
            return (
              <line
                key={idx}
                x1={x1.toFixed(1)}
                y1={y1.toFixed(1)}
                x2={x2.toFixed(1)}
                y2={y2.toFixed(1)}
                stroke="#0F3D26"
                strokeOpacity="0.35"
                strokeWidth="1"
              />
            );
          })}
        </g>

        {/* Central Architectural Pillar & Plinth */}
        <g className="law2-pillar">
          <line
            x1="190"
            y1="82"
            x2="190"
            y2="256"
            stroke="#0F3D26"
            strokeWidth="1.6"
          />
          <rect
            x="146"
            y="256"
            width="88"
            height="12"
            fill="rgba(250,246,242,0.92)"
            stroke="#161A17"
            strokeWidth="1.1"
          />
          <line
            x1="162"
            y1="256"
            x2="218"
            y2="256"
            stroke="#0F3D26"
            strokeWidth="1.2"
          />
        </g>

        {/* Balanced Beam & Counter-Rotating Plumb Pans */}
        <g className="law2-beam">
          <polygon
            points="190,104 195,122 185,122"
            fill="rgba(250,246,242,0.9)"
            stroke="#0F3D26"
            strokeWidth="1.1"
          />
          <line
            x1="106"
            y1="122"
            x2="274"
            y2="122"
            stroke="#161A17"
            strokeWidth="1.5"
          />

          {/* Left Pan (Theory / Lecture Input) */}
          <g className="law2-pan-l">
            <circle cx="106" cy="122" r="2.5" fill="#0F3D26" />
            <line
              x1="106"
              y1="124"
              x2="86"
              y2="192"
              stroke="rgba(22,26,23,0.45)"
              strokeWidth="1"
            />
            <line
              x1="106"
              y1="124"
              x2="126"
              y2="192"
              stroke="rgba(22,26,23,0.45)"
              strokeWidth="1"
            />
            <polygon
              points="78,192 134,192 126,204 86,204"
              fill="rgba(250,246,242,0.92)"
              stroke="#0F3D26"
              strokeWidth="1.2"
            />
            <rect
              x="76"
              y="214"
              width="60"
              height="22"
              fill="rgba(250,246,242,0.92)"
              stroke="#0F3D26"
              strokeOpacity="0.45"
              strokeWidth="1"
            />
            <text
              x="106"
              y="228.5"
              textAnchor="middle"
              fill="#0F3D26"
              fontSize="9.5"
              fontFamily="var(--font-plex-mono), monospace"
              letterSpacing="1.2"
            >
              {leftLabel}
            </text>
          </g>

          {/* Right Pan (Work Temperament / Rhythm) */}
          <g className="law2-pan-r">
            <circle cx="274" cy="122" r="2.5" fill="#7D2E20" />
            <line
              x1="274"
              y1="124"
              x2="254"
              y2="192"
              stroke="rgba(22,26,23,0.45)"
              strokeWidth="1"
            />
            <line
              x1="274"
              y1="124"
              x2="294"
              y2="192"
              stroke="rgba(22,26,23,0.45)"
              strokeWidth="1"
            />
            <rect
              x="261"
              y="179"
              width="26"
              height="13"
              fill="rgba(125,46,32,0.22)"
              stroke="#7D2E20"
              strokeWidth="1.1"
            />
            <polygon
              points="246,192 302,192 294,204 254,204"
              fill="rgba(250,246,242,0.92)"
              stroke="#7D2E20"
              strokeWidth="1.2"
            />
            <rect
              x="244"
              y="214"
              width="60"
              height="22"
              fill="rgba(250,246,242,0.92)"
              stroke="#7D2E20"
              strokeOpacity="0.55"
              strokeWidth="1"
            />
            <text
              x="274"
              y="228.5"
              textAnchor="middle"
              fill="#7D2E20"
              fontSize="9.5"
              fontFamily="var(--font-plex-mono), monospace"
              letterSpacing="1.2"
            >
              {rightLabel}
            </text>
          </g>
        </g>

        {/* Fulcrum Pulsing Calibration Ring */}
        <circle
          className="law2-ring"
          cx="190"
          cy="122"
          r="11"
          fill="none"
          stroke="#7D2E20"
          strokeWidth="1"
        />
        <circle className="law2-pivot" cx="190" cy="122" r="4" fill="#7D2E20" />
      </svg>
    );
  }

  const leftTag = locale === "id" ? "DOSSIER" : "FOLIO";
  const rightTag = locale === "id" ? "ARSIP" : "ARCHIVE";

  return (
    <svg
      ref={rootRef}
      viewBox="0 0 380 340"
      className="h-auto w-full max-w-[360px] select-none"
      aria-hidden="true"
    >
      {/* 30-degree diagonal baseline */}
      <line
        x1="44"
        y1="254"
        x2="336"
        y2="86"
        stroke="rgba(15,61,38,0.14)"
        strokeWidth="1"
      />

      {/* Dashed connector bridge between Student Folio and Archive Gate */}
      <line
        className="law3-bridge"
        x1="114"
        y1="214"
        x2="266"
        y2="126"
        stroke="#7D2E20"
        strokeWidth="1.2"
      />

      {/* Directional chevrons on bridge */}
      <g className="law3-chevrons" stroke="#7D2E20" strokeWidth="1.2" fill="none">
        <polyline points="218,147 226,149 224,157" />
        <polyline points="236,136 244,138 242,146" />
      </g>

      {/* Luminous streaming beads along bridge */}
      {[0, 1, 2].map((i) => (
        <circle
          key={i}
          data-runner
          cx="114"
          cy="214"
          r="3"
          fill={i % 2 === 0 ? "#7D2E20" : "#0F3D26"}
        />
      ))}

      {/* Left Architectural Statute Folio */}
      <g className="law3-folio">
        <polygon
          points="56,220 96,197 136,220 96,243"
          fill="rgba(250,246,242,0.88)"
          stroke="#161A17"
          strokeWidth="1.2"
        />
        <polygon
          points="56,220 96,243 96,269 56,246"
          fill="rgba(237,229,221,0.9)"
          stroke="#161A17"
          strokeWidth="1.2"
        />
        <polygon
          points="96,243 136,220 136,246 96,269"
          fill="rgba(255,255,255,0.88)"
          stroke="#161A17"
          strokeWidth="1.2"
        />
        <rect
          x="64"
          y="278"
          width="64"
          height="20"
          fill="rgba(250,246,242,0.92)"
          stroke="#0F3D26"
          strokeOpacity="0.45"
          strokeWidth="1"
        />
        <text
          x="96"
          y="291.5"
          textAnchor="middle"
          fill="#0F3D26"
          fontSize="9.5"
          fontFamily="var(--font-plex-mono), monospace"
          letterSpacing="1.2"
        >
          {leftTag}
        </text>
      </g>

      {/* Right Curated Archive Gate */}
      <g className="law3-gate">
        <polygon
          points="244,104 284,81 324,104 284,127"
          fill="rgba(255,255,255,0.92)"
          stroke="#0F3D26"
          strokeWidth="1.3"
        />
        <polygon
          points="244,104 284,127 284,155 244,132"
          fill="rgba(15,61,38,0.10)"
          stroke="#0F3D26"
          strokeWidth="1.3"
        />
        <polygon
          points="284,127 324,104 324,132 284,155"
          fill="rgba(250,246,242,0.92)"
          stroke="#0F3D26"
          strokeWidth="1.3"
        />
        <rect
          x="252"
          y="165"
          width="64"
          height="20"
          fill="rgba(250,246,242,0.92)"
          stroke="#7D2E20"
          strokeOpacity="0.45"
          strokeWidth="1"
        />
        <text
          x="284"
          y="178.5"
          textAnchor="middle"
          fill="#7D2E20"
          fontSize="9.5"
          fontFamily="var(--font-plex-mono), monospace"
          letterSpacing="1.2"
        >
          {rightTag}
        </text>
      </g>

      {/* Deadline Beacon & Halo */}
      <circle
        className="law3-ring"
        cx="190"
        cy="170"
        r="12"
        fill="none"
        stroke="#7D2E20"
        strokeWidth="1"
      />
      <circle className="law3-beacon" cx="190" cy="170" r="4" fill="#7D2E20" />

      {/* Minimalist Drifting Legal Opportunity Tags */}
      <g className="law3-tag-1">
        <rect
          x="86"
          y="62"
          width="96"
          height="24"
          fill="rgba(250,246,242,0.94)"
          stroke="#7D2E20"
          strokeOpacity="0.55"
          strokeWidth="1"
        />
        <text
          x="134"
          y="77.5"
          textAnchor="middle"
          fill="#7D2E20"
          fontSize="9.5"
          fontFamily="var(--font-plex-mono), monospace"
          letterSpacing="1.1"
        >
          MOOT COURT
        </text>
      </g>
      <g className="law3-tag-2">
        <rect
          x="148"
          y="96"
          width="88"
          height="24"
          fill="rgba(250,246,242,0.94)"
          stroke="#0F3D26"
          strokeOpacity="0.48"
          strokeWidth="1"
        />
        <text
          x="192"
          y="111.5"
          textAnchor="middle"
          fill="#0F3D26"
          fontSize="9.5"
          fontFamily="var(--font-plex-mono), monospace"
          letterSpacing="1.1"
        >
          CONTRACT
        </text>
      </g>
      <g className="law3-tag-3">
        <rect
          x="64"
          y="124"
          width="82"
          height="24"
          fill="rgba(250,246,242,0.94)"
          stroke="#161A17"
          strokeOpacity="0.38"
          strokeWidth="1"
        />
        <text
          x="105"
          y="139.5"
          textAnchor="middle"
          fill="#161A17"
          fontSize="9.5"
          fontFamily="var(--font-plex-mono), monospace"
          letterSpacing="1.1"
        >
          SEMINAR
        </text>
      </g>
    </svg>
  );
}
