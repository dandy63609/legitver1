"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";
import { CareerRadialHub } from "@/components/CareerRadialHub";
import { HairlineFrame } from "@/components/HairlineFrame";
import { OpportunityCard } from "@/components/OpportunityCard";
import { ProblemLawDiagram } from "@/components/ProblemLawDiagram";
import { ScalesOfJusticeEmblem } from "@/components/ScalesOfJusticeEmblem";
import { ScrambleText } from "@/components/ScrambleText";
import { ScrollJourneyStage } from "@/components/ScrollJourneyStage";
import { SplitBlurText } from "@/components/SplitBlurText";
import { WebGLHeroStage } from "@/components/WebGLHeroStage";
import { useApp } from "@/context/AppContext";
import { t } from "@/data/i18n";
import { CAREER_TREES } from "@/data/trees";
import { isDeadlineClosed } from "@/lib/storage";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const BAND5_ILLUSTRATIONS = [
  "/images/illustrations/04-maba-fresh-start.jpg",
  "/images/illustrations/05-career-shifter-bridge.jpg",
  "/images/illustrations/06-free-honest-reflection.jpg",
] as const;

export default function HomePage() {
  const {
    locale,
    setLocale,
    todayDate,
    currentUser,
    savedResult,
    opportunities,
  } = useApp();
  const copy = t(locale);
  const pageRef = useRef<HTMLDivElement | null>(null);
  const heroSectionRef = useRef<HTMLElement | null>(null);
  const heroFocalRef = useRef<HTMLDivElement | null>(null);
  const heroBottomRef = useRef<HTMLDivElement | null>(null);
  const heroAxisHRef = useRef<HTMLSpanElement | null>(null);
  const heroAxisVRef = useRef<HTMLSpanElement | null>(null);
  const shadeRef = useRef<HTMLDivElement | null>(null);
  const dotsRef = useRef<HTMLDivElement | null>(null);
  const solutionsHubRef = useRef<HTMLElement | null>(null);
  const solutionsRef = useRef<HTMLElement | null>(null);
  const showcaseRef = useRef<HTMLElement | null>(null);
  const problemCardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [activeProblemIndex, setActiveProblemIndex] = useState<number | null>(
    null
  );
  const [activeJobIndex, setActiveJobIndex] = useState<number>(0);
  const [showcaseIndex, setShowcaseIndex] = useState<number>(0);

  // Viewport-center scroll focus for Band 2 .pcard.is-dim & animated law shapes (busybox.io Wc pattern)
  useEffect(() => {
    const cards = problemCardRefs.current;
    if (!cards.length) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) {
      return;
    }

    const updateActiveProblem = () => {
      const vh = window.innerHeight || 900;
      const mid = vh / 2;
      let bestIdx: number | null = null;
      let bestDist = Infinity;

      cards.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > vh) return;
        const dist = Math.abs(rect.top + rect.height / 2 - mid);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = idx;
        }
      });

      if (bestIdx !== null) {
        const bestEl = cards[bestIdx];
        if (bestEl && bestEl.getBoundingClientRect().top > vh * 0.78) {
          bestIdx = null;
        }
      }

      setActiveProblemIndex((prev) => (prev === bestIdx ? prev : bestIdx));
    };

    updateActiveProblem();
    window.addEventListener("scroll", updateActiveProblem, { passive: true });
    window.addEventListener("resize", updateActiveProblem, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateActiveProblem);
      window.removeEventListener("resize", updateActiveProblem);
    };
  }, []);

  // Deterministic whole-viewport Deep Forest crossfade (.stage__shade) + whisper-subtle Band 3 dots (.stage__dots)
  // Runs independent of prefers-reduced-motion so dark-chapter text contrast stays guaranteed on any scroll jump.
  useEffect(() => {
    const smoothstep = (edge0: number, edge1: number, x: number) => {
      const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
      return t * t * (3 - 2 * t);
    };

    const updateAtmosphere = () => {
      const vh = window.innerHeight || 900;
      const hubEl = solutionsHubRef.current;
      const solEl = solutionsRef.current;
      const showEl = showcaseRef.current;
      if (!hubEl || !solEl || !showEl) return;

      const hubTop = hubEl.getBoundingClientRect().top;
      const solTop = solEl.getBoundingClientRect().top;
      const showTop = showEl.getBoundingClientRect().top;

      // Whole-viewport Deep Forest veil: 0 (Band 1-2) -> 0.94 (Band 3-4) -> 0 (Band 5+)
      const enterShade = smoothstep(vh * 1.05, vh * 0.18, hubTop);
      const exitShade = smoothstep(vh * 1.02, vh * 0.22, showTop);
      const shadeOpacity = enterShade * (1 - exitShade) * 0.94;

      // Fixed whisper-subtle polka-dot matrix: trails shade slightly on Band 3 entry, fades out cleanly entering Band 4
      const enterDots = smoothstep(vh * 0.78, vh * 0.14, hubTop);
      const exitDots = smoothstep(vh * 0.94, vh * 0.24, solTop);
      const dotsOpacity = enterDots * (1 - exitDots);

      if (shadeRef.current) {
        shadeRef.current.style.opacity = shadeOpacity.toFixed(4);
      }
      if (dotsRef.current) {
        dotsRef.current.style.opacity = dotsOpacity.toFixed(4);
      }

      const navProgress = Math.max(0, Math.min(1, shadeOpacity / 0.94));
      document.documentElement.dataset.navProgress = navProgress.toFixed(4);
      window.dispatchEvent(
        new CustomEvent<number>("legit:nav-progress", { detail: navProgress })
      );
    };

    updateAtmosphere();
    window.addEventListener("scroll", updateAtmosphere, { passive: true });
    window.addEventListener("resize", updateAtmosphere, { passive: true });
    ScrollTrigger.addEventListener("refresh", updateAtmosphere);
    return () => {
      window.removeEventListener("scroll", updateAtmosphere);
      window.removeEventListener("resize", updateAtmosphere);
      ScrollTrigger.removeEventListener("refresh", updateAtmosphere);
      delete document.documentElement.dataset.navProgress;
      window.dispatchEvent(
        new CustomEvent<number>("legit:nav-progress", { detail: 0 })
      );
    };
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // 1. Hero subtle optical blur-in on child elements + extending crosshair axes
        gsap.fromTo(
          ".hero-blur-in",
          { opacity: 0, filter: "blur(10px)", y: 10 },
          {
            opacity: 1,
            filter: "blur(0px)",
            y: 0,
            duration: 1.05,
            stagger: 0.1,
            delay: 0.2,
            ease: "power2.out",
            clearProps: "filter,transform",
          }
        );

        gsap.fromTo(
          ".hero__axis-h",
          { scaleX: 0 },
          { scaleX: 1, duration: 1.9, delay: 0.4, ease: "power2.out" }
        );
        gsap.fromTo(
          ".hero__axis-v",
          { scaleY: 0 },
          { scaleY: 1, duration: 1.9, delay: 0.4, ease: "power2.out" }
        );

        // 2. BusyBox.io Hero -> Next Section Bridge (Lc scroll-exit lag & dissolve)
        const applyHeroScroll = (progress: number) => {
          const p = Math.max(0, Math.min(1, progress));
          const vh = window.innerHeight || 900;
          const focal = heroFocalRef.current;
          const bottom = heroBottomRef.current;
          const axisH = heroAxisHRef.current;
          const axisV = heroAxisVRef.current;

          if (p <= 0.001) {
            if (focal) gsap.set(focal, { opacity: 1, y: 0 });
            if (bottom) gsap.set(bottom, { opacity: 1, y: 0 });
            if (axisH) gsap.set(axisH, { opacity: 1 });
            if (axisV) gsap.set(axisV, { opacity: 1 });
            return;
          }

          const focalOp = Math.max(0, 1 - p * 1.6);
          const bottomOp = Math.max(0, 1 - p * 1.8);
          if (focal) gsap.set(focal, { opacity: focalOp, y: 0.28 * vh * p });
          if (bottom) gsap.set(bottom, { opacity: bottomOp, y: 0.14 * vh * p });
          if (axisH) gsap.set(axisH, { opacity: focalOp });
          if (axisV) gsap.set(axisV, { opacity: focalOp });
        };

        if (heroSectionRef.current) {
          ScrollTrigger.create({
            trigger: heroSectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
            invalidateOnRefresh: true,
            onRefresh: (self) => applyHeroScroll(self.progress),
            onUpdate: (self) => applyHeroScroll(self.progress),
            onLeaveBack: () => applyHeroScroll(0),
          });
        }

        // 3. Optical blur-dissolve section reveals (opacity: 0, blur(12px) -> blur(0px))
        const revealCards = gsap.utils.toArray<HTMLElement>(".reveal-frame");
        revealCards.forEach((card) => {
          gsap.fromTo(
            card,
            { opacity: 0, filter: "blur(12px)", y: 18 },
            {
              opacity: 1,
              filter: "blur(0px)",
              y: 0,
              duration: 1.1,
              ease: "power2.out",
              clearProps: "filter,transform",
              scrollTrigger: {
                trigger: card,
                start: "top 86%",
                once: true,
              },
            }
          );
        });
      });
      return () => mm.revert();
    },
    { scope: pageRef }
  );

  const activeSampleListings = opportunities
    .filter(
      (item) => !item.isArchived && !isDeadlineClosed(item.deadline, todayDate)
    )
    .slice(0, 3);

  const primaryHref = !currentUser
    ? "/auth?next=/quiz"
    : savedResult
      ? "/result"
      : "/quiz";

  const primaryLabel = !currentUser
    ? copy.hero.primaryCtaLoggedOut
    : savedResult
      ? copy.hero.primaryCtaHasResult
      : copy.hero.primaryCtaLoggedIn;

  const activeShowcase =
    copy.insideShowcase.tabs[showcaseIndex] ?? copy.insideShowcase.tabs[0];

  return (
    <div ref={pageRef} className="relative text-ink">
      {/* Fixed continuous full-page procedural WebGL2 4-layer silk stage (idle breath + whisper sway + scroll blur fog + zoom + parallax) */}
      <WebGLHeroStage containerRef={heroSectionRef} />

      {/* Fixed full-viewport Deep Forest atmosphere (fades in/out as a whole across Bands 3-4) */}
      <div
        ref={shadeRef}
        aria-hidden="true"
        className="stage__shade pointer-events-none fixed inset-0 z-[1] opacity-0 will-change-[opacity]"
        style={{
          background:
            "radial-gradient(ellipse 92% 68% at 50% 32%, rgba(15,61,38,0.78) 0%, rgba(9,36,22,0.92) 54%, rgba(6,22,14,0.97) 100%)",
        }}
      />

      {/* Fixed full-viewport whisper-subtle polka-dot matrix (fades in as a whole for Band 3, fades out entering Band 4) */}
      <div
        ref={dotsRef}
        aria-hidden="true"
        className="stage__dots pointer-events-none fixed inset-0 z-[2] opacity-0 will-change-[opacity]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.07) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      {/* =================================================================== */}
      {/* BAND 1: OPEN FULL-VIEWPORT HERO (NO HARD BOTTOM BORDER CUT)         */}
      {/* =================================================================== */}
      <section
        ref={heroSectionRef}
        className="hero relative z-10 flex min-h-[100svh] flex-col justify-between overflow-x-clip pt-[72px]"
      >
        {/* Continuous 1200px outer vertical hairline guide rails */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-full max-w-[1200px] -translate-x-1/2 border-x border-brand/12 md:block"
        />

        {/* Intersecting center crosshair axes (softly fade on scroll exit) */}
        <span
          ref={heroAxisVRef}
          aria-hidden="true"
          className="hero__axis-v pointer-events-none absolute inset-y-0 left-1/2 w-px -translate-x-1/2 origin-top bg-brand/12"
        />
        <span
          ref={heroAxisHRef}
          aria-hidden="true"
          className="hero__axis-h pointer-events-none absolute top-[62%] left-1/2 hidden h-px w-full max-w-[1200px] -translate-x-1/2 origin-center bg-brand/12 md:block"
        />

        {/* Top breathing spacer */}
        <div aria-hidden="true" className="h-4 sm:h-8" />

        {/* Center focal stack: Eyebrow + Single-line Centered Headline + Frosted Scales & Magnetic Rays */}
        <div
          ref={heroFocalRef}
          className="hero-focal-group relative z-10 mx-auto flex w-full max-w-[1200px] flex-col items-center px-4 text-center will-change-transform sm:px-8"
        >
          <p className="hero-blur-in font-mono text-[11px] uppercase tracking-[0.2em] text-brand">
            {copy.hero.eyebrow}
          </p>

          <h1
            className="mt-4 max-w-full text-[clamp(1.85rem,4.6vw,4.25rem)] font-normal leading-[1.12] tracking-[-0.02em] text-ink md:whitespace-nowrap"
            style={{ fontFamily: "var(--font-display)" }}
          >
            <SplitBlurText
              triggerOnScroll={false}
              delay={0.25}
              lines={[
                <React.Fragment key="hero-single-line">
                  <ScrambleText text={copy.hero.titleLine1} durationSec={0.65} />{" "}
                  <span className="italic text-brand">
                    <ScrambleText
                      text={copy.hero.titleLine2}
                      durationSec={0.65}
                    />
                  </span>
                </React.Fragment>,
              ]}
            />
          </h1>

          {/* Frosted architectural Scales of Justice + 6 radiating magnetic rays */}
          <div className="mt-10 sm:mt-14">
            <div className="hidden sm:block">
              <ScalesOfJusticeEmblem sizePx={136} variant="hero" />
            </div>
            <div className="sm:hidden">
              <ScalesOfJusticeEmblem sizePx={108} variant="hero" />
            </div>
          </div>
        </div>

        {/* Bottom strip pinned inside 100svh */}
        <div
          ref={heroBottomRef}
          className="hero-bottom-strip relative z-10 mx-auto flex w-full max-w-[1200px] flex-col items-start justify-between gap-5 px-4 pt-8 pb-8 will-change-transform sm:flex-row sm:items-end sm:px-8 sm:pb-10"
        >
          <p className="hero-blur-in max-w-[400px] text-sm leading-relaxed text-ink-muted">
            {copy.hero.subtitle}
          </p>

          <div className="hero-blur-in flex flex-wrap items-center gap-6">
            <div
              role="group"
              aria-label="Language"
              className="hidden items-center font-mono text-xs text-ink-muted md:inline-flex"
            >
              <button
                type="button"
                onClick={() => setLocale("id")}
                aria-pressed={locale === "id"}
                className={`min-h-[44px] px-1.5 transition-colors ${
                  locale === "id"
                    ? "font-semibold text-brand"
                    : "hover:text-ink"
                }`}
              >
                ID
              </button>
              <span className="text-hairline-strong">/</span>
              <button
                type="button"
                onClick={() => setLocale("en")}
                aria-pressed={locale === "en"}
                className={`min-h-[44px] px-1.5 transition-colors ${
                  locale === "en"
                    ? "font-semibold text-brand"
                    : "hover:text-ink"
                }`}
              >
                EN
              </button>
            </div>

            <Link
              href={primaryHref}
              className="inline-flex min-h-[44px] items-center text-sm font-semibold text-brand underline decoration-brand/60 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
            >
              <ScrambleText text={`${primaryLabel} ↗`} durationSec={0.5} />
            </Link>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* BAND 2: THE PROBLEM (FROSTED GLASS OVER BLURRED SILK CURTAINS)      */}
      {/* =================================================================== */}
      <section className="relative z-10 bg-transparent">
        <div className="mx-auto max-w-[1200px] px-5 pt-32 pb-28 sm:px-10 sm:pt-44 sm:pb-36 md:border-x md:border-brand/12 md:pt-52 md:pb-40 lg:px-12">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block border border-brand/22 bg-[#FAF6F2]/78 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted backdrop-blur-md">
              {copy.problems.sectionTag}
            </span>
            <h2
              className="mt-10 text-3xl font-normal leading-[1.08] tracking-[-0.02em] text-ink sm:mt-14 sm:text-5xl lg:mt-16"
              style={{ fontFamily: "var(--font-display)" }}
            >
              <SplitBlurText
                lines={[
                  <ScrambleText
                    key="p1"
                    text={copy.problems.headingLine1}
                    durationSec={0.75}
                  />,
                  <span key="p2" className="italic text-accent">
                    <ScrambleText
                      text={copy.problems.headingLine2}
                      durationSec={0.75}
                    />
                  </span>,
                ]}
              />
            </h2>
          </div>

          <div className="mt-24 border-t border-brand/12 pt-10 sm:mt-36 sm:pt-12 lg:mt-44">
            <div className="mx-auto flex max-w-[940px] flex-col gap-10 sm:gap-12">
              {copy.problems.items.map((item, idx) => {
                const reversed = idx % 2 === 1;
                const isLastProblem = idx === copy.problems.items.length - 1;
                const isActive = activeProblemIndex === idx;
                const isDim =
                  activeProblemIndex !== null && activeProblemIndex !== idx;

                return (
                  <div
                    key={item.code}
                    ref={(el) => {
                      problemCardRefs.current[idx] = el;
                    }}
                    className={`pcard ${isDim ? "is-dim" : ""}`}
                  >
                    <HairlineFrame
                      corners="brackets"
                      className="reveal-frame bg-[#FAF6F2]/28 p-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.68)] backdrop-blur-2xl sm:p-4"
                    >
                      <div className="grid grid-cols-1 gap-3 sm:gap-4 md:grid-cols-12 lg:gap-5">
                        <div
                          className={`flex min-h-[340px] flex-col justify-between gap-10 border border-white/60 bg-[#FAF6F2]/62 p-7 ring-1 ring-brand/10 backdrop-blur-xl sm:p-9 md:col-span-6 md:min-h-[456px] lg:p-11 ${
                            reversed ? "md:order-2" : ""
                          }`}
                        >
                          <div>
                            <div className="inline-flex items-center gap-2">
                              <span
                                aria-hidden="true"
                                className="h-px w-3 bg-accent/65"
                              />
                              <span className="border border-brand/20 bg-white/55 px-2 py-0.5 font-mono text-[11px] tracking-[0.14em] text-accent">
                                {item.code}
                              </span>
                            </div>
                            <h3
                              className="mt-6 max-w-[18ch] text-2xl font-normal leading-[1.18] tracking-[-0.015em] text-ink sm:text-[1.95rem]"
                              style={{ fontFamily: "var(--font-display)" }}
                            >
                              {item.title}
                            </h3>
                          </div>

                          <div className="border-t border-brand/15 pt-6">
                            <p className="max-w-[38ch] text-sm leading-relaxed text-ink-muted">
                              {item.body}
                            </p>
                            {isLastProblem && (
                              <div className="mt-5 flex flex-col items-start gap-1.5">
                                <p className="text-sm font-medium text-ink">
                                  {copy.problems.closingLead}
                                </p>
                                <Link
                                  href={primaryHref}
                                  className="inline-flex min-h-[44px] items-center text-sm font-semibold text-brand underline decoration-brand/60 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                                >
                                  <ScrambleText
                                    text={`${primaryLabel} ↗`}
                                    durationSec={0.5}
                                  />
                                </Link>
                              </div>
                            )}
                          </div>
                        </div>

                        <div
                          className={`relative flex min-h-[310px] items-center justify-center overflow-hidden border border-white/55 bg-white/38 p-5 ring-1 ring-brand/10 backdrop-blur-xl sm:p-7 md:col-span-6 md:min-h-[456px] lg:p-8 ${
                            reversed ? "md:order-1" : ""
                          }`}
                        >
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 opacity-75"
                            style={{
                              backgroundImage:
                                "radial-gradient(rgba(15,61,38,0.14) 1px, transparent 1px)",
                              backgroundSize: "20px 20px",
                            }}
                          />
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-x-8 top-1/2 h-px -translate-y-1/2 bg-brand/8"
                          />
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-y-8 left-1/2 w-px -translate-x-1/2 bg-brand/8"
                          />
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute h-52 w-52 rounded-full opacity-25 blur-3xl"
                            style={{
                              background:
                                "radial-gradient(circle, rgba(125,46,32,0.22) 0%, rgba(245,239,234,0) 70%)",
                            }}
                          />
                          <div className="relative z-10 flex w-full items-center justify-center">
                            <ProblemLawDiagram
                              index={item.code}
                              active={isActive}
                              locale={locale}
                            />
                          </div>
                        </div>
                      </div>
                    </HairlineFrame>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* BAND 3: DEEP FOREST RADIAL HUB + POLKA-DOT MATRIX + 01-05 TRACKS    */}
      {/* =================================================================== */}
      <section
        ref={solutionsHubRef}
        className="solutions-hub relative z-10 overflow-hidden bg-transparent text-surface"
      >

        <div className="relative z-10 mx-auto max-w-[1200px] px-5 pt-28 pb-20 sm:px-10 sm:pt-36 md:border-x md:border-white/16 md:pt-40 md:pb-28 lg:px-12">
          <HairlineFrame
            dark
            corners="brackets"
            className="bg-[#06180F]/45 px-6 py-10 backdrop-blur-sm sm:px-10 sm:py-14 lg:px-14 lg:py-16"
          >
            <div>
              <span className="inline-block border border-white/25 bg-[#06180F]/75 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-brand-ink-muted">
                {copy.tracksSection.sectionTag}
              </span>
            </div>

            <div className="mt-14 flex flex-col justify-between gap-6 sm:mt-20 md:flex-row md:items-end">
              <h2
                className="max-w-2xl text-3xl font-normal leading-[1.08] tracking-[-0.02em] text-surface sm:text-5xl"
                style={{ fontFamily: "var(--font-display)" }}
              >
                <SplitBlurText
                  lines={[
                    <ScrambleText
                      key="t1"
                      text={copy.tracksSection.headingLine1}
                      durationSec={0.75}
                    />,
                    <span key="t2" className="text-brand-ink-muted">
                      {copy.tracksSection.headingLine2}
                    </span>,
                  ]}
                />
              </h2>
              <p className="max-w-sm text-sm leading-relaxed text-brand-ink-muted">
                {copy.tracksSection.subtitle}
              </p>
            </div>
          </HairlineFrame>

          <div className="mt-8 sm:mt-12">
            <CareerRadialHub
              activeIndex={activeJobIndex}
              onSelectIndex={setActiveJobIndex}
              locale={locale}
            />
          </div>

          {/* Ultra-Minimal 4x4 Dark Glassmorphism Grid (16 Indonesian Legal Professions) */}
          <div className="mt-2 grid grid-cols-1 gap-3 border-t border-white/16 pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {CAREER_TREES.map((tree, idx) => {
              const isActive = activeJobIndex === idx;
              return (
                <button
                  key={tree.id}
                  type="button"
                  onMouseEnter={() => setActiveJobIndex(idx)}
                  onFocus={() => setActiveJobIndex(idx)}
                  onClick={() => setActiveJobIndex(idx)}
                  aria-pressed={isActive}
                  className={`flex min-h-[144px] flex-col justify-between rounded-[8px] border p-5 text-left backdrop-blur-md transition-colors duration-300 ${
                    isActive
                      ? "border-brand-ink-muted/55 bg-[#261A16]/72 shadow-[0_0_24px_rgba(218,116,84,0.18)]"
                      : "border-white/14 bg-[#06180F]/48 hover:border-brand-ink-muted/40 hover:bg-[#0D2E1D]/62"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs text-brand-ink-muted">
                      {tree.plateNumber}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 rounded-full transition-colors ${
                        isActive ? "bg-brand-ink-muted" : "bg-white/25"
                      }`}
                    />
                  </div>
                  <div className="mt-4">
                    <h3
                      className="text-lg font-normal leading-snug text-surface"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {tree.profession[locale]}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-brand-ink-muted/90">
                      {tree.oneLineRole[locale]}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <p className="mt-6 font-mono text-xs text-brand-ink-muted">
            {copy.tracksSection.assumptionNote}
          </p>
        </div>
      </section>

      {/* =================================================================== */}
      {/* BAND 4: FEATHERED DEEP FOREST ATMOSPHERE + 01-04 RULER MORPH        */}
      {/* =================================================================== */}
      <section
        ref={solutionsRef}
        className="solutions relative z-10 overflow-hidden bg-transparent text-surface"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 left-1/2 h-[440px] w-[780px] -translate-x-1/2 rounded-full opacity-40 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(158,71,53,0.6) 0%, rgba(15,61,38,0) 70%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-16 left-1/2 h-[420px] w-[860px] -translate-x-1/2 rounded-full opacity-25 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(184,138,50,0.4) 0%, rgba(6,26,16,0) 70%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1200px] px-4 py-28 sm:px-8 md:border-x md:border-brand-ink-muted/15 md:py-36">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-brand-ink-muted">
                {copy.methodology.sectionTag}
              </p>
              <h2
                className="mt-4 text-3xl font-normal leading-[1.08] tracking-[-0.02em] text-surface sm:text-5xl"
                style={{ fontFamily: "var(--font-display)" }}
              >
                <SplitBlurText
                  lines={[
                    <ScrambleText
                      key="m1"
                      text={copy.methodology.headingLine1}
                      durationSec={0.75}
                    />,
                    <span key="m2" className="italic text-brand-ink-muted">
                      {copy.methodology.headingLine2}
                    </span>,
                  ]}
                />
              </h2>
            </div>

            <div className="lg:col-span-5">
              <p className="text-sm leading-relaxed text-brand-ink-muted sm:text-base">
                {copy.methodology.body}
              </p>
              <Link
                href={primaryHref}
                className="mt-4 inline-flex min-h-[44px] items-center text-sm font-medium text-surface underline decoration-brand-ink-muted/60 underline-offset-4 transition-colors hover:text-brand-ink-muted"
              >
                {primaryLabel}
              </Link>
            </div>
          </div>

          <div className="reveal-frame mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {copy.methodology.steps.map((step) => (
              <div
                key={step.num}
                className="flex min-h-[220px] flex-col justify-between border border-brand-ink-muted/25 bg-[#0A2B1B]/52 p-6 backdrop-blur-lg"
              >
                <div>
                  <span className="font-mono text-xs text-brand-ink-muted">
                    {step.num}
                  </span>
                  <h3
                    className="mt-3 text-xl font-normal text-surface"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {step.title}
                  </h3>
                </div>
                <p className="mt-6 text-sm leading-relaxed text-brand-ink-muted">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>

          <ScrollJourneyStage
            steps={copy.methodology.steps}
            kicker={copy.methodology.rulerKicker}
            titleLine1={copy.methodology.rulerTitle1}
            titleLine2={copy.methodology.rulerTitle2}
          />
        </div>
      </section>

      {/* =================================================================== */}
      {/* BAND 5: SPLIT 3-ROW ACCORDION + FROSTED SCALES OF JUSTICE SHOWCASE  */}
      {/* =================================================================== */}
      <section
        ref={showcaseRef}
        className="showcase relative z-10 bg-transparent"
      >
        <div className="mx-auto max-w-[1200px] px-4 py-20 sm:px-8 md:border-x md:border-brand/12 md:py-28">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-brand">
              {copy.insideShowcase.sectionTag}
            </p>
            <h2
              className="mt-3 text-3xl font-normal leading-[1.08] tracking-[-0.02em] text-ink sm:text-5xl"
              style={{ fontFamily: "var(--font-display)" }}
            >
              <SplitBlurText
                lines={[
                  <ScrambleText
                    key="s1"
                    text={copy.insideShowcase.headingLine1}
                    durationSec={0.75}
                  />,
                  <span key="s2" className="italic text-accent">
                    {copy.insideShowcase.headingLine2}
                  </span>,
                ]}
              />
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
            <div
              role="tablist"
              aria-label={copy.insideShowcase.sectionTag}
              className="flex flex-col gap-3 lg:col-span-6"
            >
              {copy.insideShowcase.tabs.map((tab, idx) => {
                const selected = idx === showcaseIndex;
                return (
                  <div
                    key={tab.code}
                    className={`border transition-colors ${
                      selected
                        ? "border-accent/45 bg-paper/88 backdrop-blur-md"
                        : "border-brand/15 bg-surface/82 backdrop-blur-sm hover:bg-paper/88"
                    }`}
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setShowcaseIndex(idx)}
                      className="flex min-h-[72px] w-full items-center justify-between gap-3 px-6 py-4 text-left"
                    >
                      <div className="flex items-baseline gap-4">
                        <span className="font-mono text-xs text-accent">
                          {tab.code}
                        </span>
                        <span
                          className="text-xl font-normal text-ink sm:text-2xl"
                          style={{ fontFamily: "var(--font-display)" }}
                        >
                          {tab.title}
                        </span>
                      </div>
                      <span className="font-mono text-xs text-brand">
                        {selected ? "[-]" : "[+]"}
                      </span>
                    </button>

                    {selected && (
                      <div className="blur-step-enter border-t border-brand/12 px-6 pt-4 pb-6">
                        <p className="text-sm leading-relaxed text-ink-muted">
                          {tab.detail}
                        </p>
                        <ul className="mt-4 flex flex-col gap-2">
                          {tab.points.map((point) => (
                            <li
                              key={point}
                              className="flex items-start gap-2.5 text-sm text-ink"
                            >
                              <span className="font-mono text-xs text-brand">
                                +
                              </span>
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                        <Link
                          href={tab.ctaHref}
                          className="mt-5 inline-flex min-h-[44px] items-center text-xs font-semibold uppercase tracking-wider text-accent underline decoration-accent/55 underline-offset-4 hover:text-brand"
                        >
                          {tab.ctaLabel}
                        </Link>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="lg:col-span-6">
              <HairlineFrame
                corners="brackets"
                className="relative flex h-full min-h-[380px] flex-col items-center justify-between overflow-hidden bg-[#F5EFEA]/94 p-7 sm:p-8"
              >
                <div className="relative z-10 flex w-full items-center justify-between font-mono text-xs">
                  <span className="uppercase tracking-wider text-brand">
                    {activeShowcase.code} / {activeShowcase.short}
                  </span>
                  <span className="text-accent">Legit</span>
                </div>

                <div className="relative z-10 my-6 flex w-full items-center justify-center">
                  <Image
                    key={activeShowcase.code}
                    src={
                      BAND5_ILLUSTRATIONS[showcaseIndex] ??
                      BAND5_ILLUSTRATIONS[0]
                    }
                    alt={activeShowcase.title}
                    width={640}
                    height={480}
                    className="blur-step-enter h-auto w-full max-w-[440px] rounded-[8px] object-contain"
                  />
                </div>

                <p className="relative z-10 text-center font-mono text-xs uppercase tracking-widest text-ink-muted">
                  {activeShowcase.title}
                </p>
              </HairlineFrame>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* BAND 6: CURATED OPPORTUNITIES PREVIEW (TRANSPARENT SILK FOG)        */}
      {/* =================================================================== */}
      <section className="relative z-10 bg-transparent">
        <div className="mx-auto max-w-[1200px] px-4 py-20 sm:px-8 md:border-x md:border-brand/12 md:py-24">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-brand">
                {copy.homeFeed.sectionTag}
              </p>
              <h2
                className="mt-3 text-3xl font-normal leading-tight tracking-tight text-ink sm:text-4xl"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {copy.homeFeed.headingLine1}{" "}
                <span className="italic text-ink-muted">
                  {copy.homeFeed.headingLine2}
                </span>
              </h2>
            </div>

            <Link
              href="/opportunities"
              className="inline-flex min-h-[44px] items-center text-sm font-medium text-brand underline decoration-brand/55 underline-offset-4 transition-colors hover:text-accent"
            >
              {copy.homeFeed.viewAllCta}
            </Link>
          </div>

          <div className="reveal-frame mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {activeSampleListings.map((item) => (
              <OpportunityCard
                key={item.id}
                item={item}
                locale={locale}
                variant="landing"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA floating seamlessly over bright continuous blurred silk fog */}
      <section className="cta relative z-10 overflow-hidden bg-transparent">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 h-[340px] w-[760px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-35 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, rgba(158,71,53,0.45) 0%, rgba(184,138,50,0.2) 48%, rgba(245,239,234,0) 75%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1200px] px-4 py-24 text-center sm:px-8 md:border-x md:border-brand/12 md:py-32">
          <h2
            className="mx-auto max-w-3xl text-3xl font-normal leading-[1.08] tracking-[-0.02em] text-ink sm:text-5xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            <ScrambleText
              text={copy.closing.headingLine1}
              mode="word"
              durationSec={0.5}
            />{" "}
            <span className="italic text-accent">
              <ScrambleText
                text={copy.closing.headingLine2}
                mode="word"
                durationSec={0.5}
              />
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-ink-muted">
            {copy.closing.microcopy}
          </p>

          <div className="mt-8 flex justify-center">
            <Link
              href={primaryHref}
              className="inline-flex min-h-[48px] items-center justify-center rounded-[8px] bg-accent px-7 text-sm font-semibold text-surface transition-colors hover:bg-accent-hover"
            >
              {currentUser
                ? copy.closing.ctaLoggedIn
                : copy.closing.ctaLoggedOut}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
