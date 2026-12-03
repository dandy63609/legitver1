"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import React, { useEffect, useRef, useState } from "react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface StepItem {
  num: string;
  title: string;
  desc: string;
}

interface ScrollJourneyStageProps {
  steps: ReadonlyArray<StepItem>;
  kicker: string;
  titleLine1: string;
  titleLine2: string;
}

const TICK_COUNT = 36;

export function ScrollJourneyStage({
  steps,
  kicker,
  titleLine1,
  titleLine2,
}: ScrollJourneyStageProps) {
  const outerRef = useRef<HTMLDivElement | null>(null);
  const procTitleRef = useRef<HTMLHeadingElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const procLabelRef = useRef<HTMLParagraphElement | null>(null);
  const rulerRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        () => {
          // 1. Scroll-synced 01 -> 04 progression (clamped strictly to [0, 0.9999])
          ScrollTrigger.create({
            trigger: stageRef.current,
            start: "top 68%",
            end: "bottom 35%",
            onUpdate: (self) => {
              const clamped = Math.max(0, Math.min(0.9999, self.progress));
              const next = Math.min(
                steps.length - 1,
                Math.floor(clamped * steps.length)
              );
              setActiveIndex(next);
            },
          });

          // 2. Scroll text resize & vertical relocation morph (.proc__title -> .proc__label, busybox.io pattern)
          const titleEl = procTitleRef.current;
          const labelEl = procLabelRef.current;
          const stageEl = stageRef.current;
          if (titleEl && labelEl && stageEl) {
            const easeFn = gsap.parseEase("power2.inOut");
            let targetScale = 0.35;
            let deltaY = 72;

            const measure = () => {
              gsap.set(titleEl, { y: 0, scale: 1 });
              const titleRect = titleEl.getBoundingClientRect();
              const labelRect = labelEl.getBoundingClientRect();
              const fontSize = parseFloat(getComputedStyle(titleEl).fontSize) || 48;
              targetScale = Math.max(0.28, Math.min(0.5, 16 / fontSize));
              deltaY =
                labelRect.top +
                labelRect.height / 2 -
                (titleRect.top + titleRect.height / 2);
            };

            const apply = (progress: number) => {
              const r = easeFn(progress);
              const docked = progress >= 0.98;
              gsap.set(titleEl, {
                y: deltaY * r,
                scale: 1 + (targetScale - 1) * r,
                opacity: docked ? 0 : 1 - r * 0.25,
                visibility: docked ? "hidden" : "visible",
              });
              gsap.set(labelEl, {
                opacity: docked ? 1 : Math.max(0, (r - 0.72) / 0.28),
              });
            };

            measure();
            apply(0);

            ScrollTrigger.create({
              trigger: titleEl,
              start: "center 68%",
              endTrigger: stageEl,
              end: "top 22%",
              scrub: true,
              invalidateOnRefresh: true,
              onRefresh: (self) => {
                measure();
                apply(self.progress);
              },
              onUpdate: (self) => apply(self.progress),
            });
          }
        }
      );

      // Mobile & reduced motion: show docked label directly
      mm.add(
        "(max-width: 767px), (prefers-reduced-motion: reduce)",
        () => {
          if (procLabelRef.current) {
            gsap.set(procLabelRef.current, { opacity: 1 });
          }
        }
      );

      return () => mm.revert();
    },
    { scope: outerRef, dependencies: [steps.length] }
  );

  // Magnetic pointer proximity wave across vertical ruler ticks (busybox.io .ptl__tick)
  useEffect(() => {
    const ruler = rulerRef.current;
    if (!ruler) return;

    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!finePointer || reducedMotion) return;

    const ticks = Array.from(
      ruler.querySelectorAll<HTMLElement>(".ptl__tick")
    );

    const onPointerMove = (e: PointerEvent) => {
      for (const tick of ticks) {
        const rect = tick.getBoundingClientRect();
        const center = rect.left + rect.width / 2;
        const dist = Math.abs(e.clientX - center);
        const influence = Math.max(0, 1 - dist / 95);
        if (influence > 0.02) {
          const boost = 1 + influence * 1.15;
          tick.style.transform = `scaleY(${boost.toFixed(3)})`;
          tick.style.opacity = String(0.55 + influence * 0.45);
        } else {
          tick.style.transform = "";
          tick.style.opacity = "";
        }
      }
    };

    const onPointerLeave = () => {
      for (const tick of ticks) {
        tick.style.transform = "";
        tick.style.opacity = "";
      }
    };

    ruler.addEventListener("pointermove", onPointerMove, { passive: true });
    ruler.addEventListener("pointerleave", onPointerLeave);

    return () => {
      ruler.removeEventListener("pointermove", onPointerMove);
      ruler.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  const active = steps[activeIndex] ?? steps[0];
  const ticksPerStep = TICK_COUNT / steps.length;

  return (
    <div ref={outerRef} className="mt-16">
      {/* Large display heading that shrinks & relocates down into .proc__label on scroll */}
      <div className="mb-8 text-center">
        <h3
          ref={procTitleRef}
          className="proc__title inline-block origin-center text-3xl font-medium leading-tight tracking-tight text-surface will-change-transform sm:text-5xl"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {titleLine1}{" "}
          <span className="italic text-brand-ink-muted">{titleLine2}</span>
        </h3>
      </div>

      {/* Dark-forest frosted glass ruler stage */}
      <div
        ref={stageRef}
        className="ptl relative border border-brand-ink-muted/30 bg-[#082215]/58 p-6 backdrop-blur-xl sm:p-10"
      >
        <div className="flex flex-col items-center text-center">
          {/* Docked target slot for the scroll-resized heading */}
          <p
            ref={procLabelRef}
            className="proc__label inline-block border border-brand-ink-muted/30 bg-[#0A2B1B]/75 px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-brand-ink-muted"
          >
            {kicker}
          </p>

          {/* Optical blur-dissolve numeral & step text on transition */}
          <div key={active.num} className="blur-step-enter mt-8 flex flex-col items-center">
            <div
              className="font-mono text-7xl font-normal tracking-tighter text-surface sm:text-8xl"
              aria-live="polite"
            >
              {active.num}
            </div>

            <p className="mt-4 font-mono text-xs uppercase tracking-widest text-brand-ink-muted">
              {active.title}
            </p>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-surface/90">
              {active.desc}
            </p>
          </div>

          {/* Pointer-Reactive + Scroll-Synced Fine Vertical Tick-Mark Ruler Bar */}
          <div
            ref={rulerRef}
            aria-hidden="true"
            className="mt-8 flex h-16 w-full max-w-xl items-end justify-between gap-1 border-b border-brand-ink-muted/25 px-1 pb-2"
          >
            {Array.from({ length: TICK_COUNT }).map((_, tickIdx) => {
              const belongsToActive =
                tickIdx >= activeIndex * ticksPerStep &&
                tickIdx < (activeIndex + 1) * ticksPerStep;
              const isBoundary = tickIdx % ticksPerStep === 0;
              return (
                <span
                  key={tickIdx}
                  className={`ptl__tick w-px origin-bottom transition-all duration-150 ${
                    belongsToActive
                      ? isBoundary
                        ? "h-10 bg-surface"
                        : "h-7 bg-brand-ink-muted"
                      : isBoundary
                        ? "h-5 bg-white/40"
                        : "h-3 bg-white/20"
                  }`}
                />
              );
            })}
          </div>

          {/* Direct Accessible Step Jump Controls */}
          <div
            role="group"
            aria-label={kicker}
            className="mt-6 grid w-full max-w-xl grid-cols-4 gap-2"
          >
            {steps.map((step, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={step.num}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-pressed={selected}
                  className={`min-h-[44px] border px-2 py-2 font-mono text-xs transition-colors ${
                    selected
                      ? "border-surface bg-surface font-semibold text-brand"
                      : "border-brand-ink-muted/30 bg-transparent text-brand-ink-muted hover:border-surface hover:text-surface"
                  }`}
                >
                  {step.num}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
