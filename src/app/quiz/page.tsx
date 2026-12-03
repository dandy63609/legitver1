"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { BotanicalTreePlate } from "@/components/BotanicalTreePlate";
import { useApp } from "@/context/AppContext";
import { t } from "@/data/i18n";
import {
  NARRATIVE_EVENTS,
  SEASON_BREAKS,
  SEASON_LABELS,
  TOTAL_EVENTS,
} from "@/data/questions";
import type { ChoiceLetter } from "@/types/legit";

type QuizPhase = "intro" | "question" | "season_break" | "submitting";

function getStageKey(answeredCount: number): "seed" | "sprout" | "trunk" | "canopy" {
  if (answeredCount < 5) return "seed";
  if (answeredCount < 15) return "sprout";
  if (answeredCount < 30) return "trunk";
  return "canopy";
}

function getSeasonProgress(
  answers: Record<number, ChoiceLetter>,
  season: 1 | 2 | 3
): { done: number; total: number; pct: number } {
  const start = (season - 1) * 15;
  const end = start + 15;
  let done = 0;
  for (let i = start; i < end; i += 1) {
    if (answers[i]) done += 1;
  }
  return { done, total: 15, pct: Math.round((done / 15) * 100) };
}

export default function QuizPage() {
  const router = useRouter();
  const {
    hydrated,
    storageRestricted,
    locale,
    setLocale,
    currentUser,
    quizDraft,
    updateQuizDraft,
    resetQuizDraft,
    completeAssessment,
  } = useApp();
  const copy = t(locale);

  const [phase, setPhase] = useState<QuizPhase>("intro");
  const [answers, setAnswers] = useState<Record<number, ChoiceLetter>>({});
  const [position, setPosition] = useState(0);
  const [breakNextSeason, setBreakNextSeason] = useState<2 | 3>(2);
  const [selectedFlash, setSelectedFlash] = useState<ChoiceLetter | null>(null);
  const [liveAnnouncement, setLiveAnnouncement] = useState("");
  const lockRef = useRef(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const headingRef = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const currentEvent = NARRATIVE_EVENTS[position] ?? NARRATIVE_EVENTS[0];
  const answeredCount = Object.keys(answers).length;
  const draftAnsweredCount = quizDraft
    ? Object.keys(quizDraft.answers).length
    : 0;

  const startFresh = useCallback(() => {
    resetQuizDraft();
    setAnswers({});
    setPosition(0);
    setSelectedFlash(null);
    setPhase("question");
    setLiveAnnouncement(
      `${SEASON_LABELS[1][locale]}, ${copy.quiz.eventLabel} 1 ${copy.quiz.ofLabel} ${TOTAL_EVENTS}`
    );
  }, [copy.quiz.eventLabel, copy.quiz.ofLabel, locale, resetQuizDraft]);

  const resumeDraft = useCallback(() => {
    if (!quizDraft) {
      startFresh();
      return;
    }
    const nextPos = Math.min(quizDraft.position, TOTAL_EVENTS - 1);
    setAnswers(quizDraft.answers);
    setPosition(nextPos);
    setSelectedFlash(null);
    setPhase("question");
    const ev = NARRATIVE_EVENTS[nextPos];
    setLiveAnnouncement(
      `${SEASON_LABELS[ev.season][locale]}, ${copy.quiz.eventLabel} ${nextPos + 1} ${copy.quiz.ofLabel} ${TOTAL_EVENTS}`
    );
  }, [copy.quiz.eventLabel, copy.quiz.ofLabel, locale, quizDraft, startFresh]);

  const handleSelectOption = useCallback(
    (letter: ChoiceLetter) => {
      if (lockRef.current || phase !== "question") return;
      lockRef.current = true;
      setSelectedFlash(letter);

      const nextAnswers: Record<number, ChoiceLetter> = {
        ...answers,
        [position]: letter,
      };
      setAnswers(nextAnswers);

      const prefersReduced =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const delayMs = prefersReduced ? 0 : 320;

      const finishStep = async () => {
        lockRef.current = false;
        setSelectedFlash(null);

        if (position + 1 >= TOTAL_EVENTS) {
          setPhase("submitting");
          const outcome = await completeAssessment(nextAnswers);
          if (outcome) {
            router.push("/result");
          } else {
            setPhase("question");
          }
          return;
        }

        const nextIndex = position + 1;
        const curSeason = NARRATIVE_EVENTS[position].season;
        const nextSeason = NARRATIVE_EVENTS[nextIndex].season;
        updateQuizDraft(nextAnswers, nextIndex);
        setPosition(nextIndex);

        if (nextSeason !== curSeason && (nextSeason === 2 || nextSeason === 3)) {
          setBreakNextSeason(nextSeason);
          setPhase("season_break");
          window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
          return;
        }

        const ev = NARRATIVE_EVENTS[nextIndex];
        setLiveAnnouncement(
          `${SEASON_LABELS[ev.season][locale]}, ${copy.quiz.eventLabel} ${nextIndex + 1} ${copy.quiz.ofLabel} ${TOTAL_EVENTS}: ${ev.title[locale]}`
        );
        headingRef.current?.focus();
      };

      if (delayMs === 0) {
        void finishStep();
      } else {
        timerRef.current = setTimeout(() => {
          void finishStep();
        }, delayMs);
      }
    },
    [
      answers,
      completeAssessment,
      copy.quiz.eventLabel,
      copy.quiz.ofLabel,
      locale,
      phase,
      position,
      router,
      updateQuizDraft,
    ]
  );

  const handleBack = useCallback(() => {
    if (lockRef.current) return;
    if (phase === "season_break") {
      const prevIdx = breakNextSeason === 2 ? 14 : 29;
      setPosition(prevIdx);
      updateQuizDraft(answers, prevIdx);
      setPhase("question");
      return;
    }
    if (position > 0) {
      const prevIdx = position - 1;
      setPosition(prevIdx);
      updateQuizDraft(answers, prevIdx);
      const ev = NARRATIVE_EVENTS[prevIdx];
      setLiveAnnouncement(
        `${SEASON_LABELS[ev.season][locale]}, ${copy.quiz.eventLabel} ${prevIdx + 1} ${copy.quiz.ofLabel} ${TOTAL_EVENTS}`
      );
    }
  }, [
    answers,
    breakNextSeason,
    copy.quiz.eventLabel,
    copy.quiz.ofLabel,
    locale,
    phase,
    position,
    updateQuizDraft,
  ]);

  const continueFromBreak = useCallback(() => {
    setPhase("question");
    const ev = NARRATIVE_EVENTS[position];
    setLiveAnnouncement(
      `${SEASON_LABELS[ev.season][locale]}, ${copy.quiz.eventLabel} ${position + 1} ${copy.quiz.ofLabel} ${TOTAL_EVENTS}: ${ev.title[locale]}`
    );
    headingRef.current?.focus();
  }, [copy.quiz.eventLabel, copy.quiz.ofLabel, locale, position]);

  // Desktop keyboard shortcuts (A-D / 1-4, ArrowLeft/Backspace, Enter on break)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }

      if (phase === "question") {
        const key = e.key.toUpperCase();
        if (key === "A" || key === "1") handleSelectOption("A");
        else if (key === "B" || key === "2") handleSelectOption("B");
        else if (key === "C" || key === "3") handleSelectOption("C");
        else if (key === "D" || key === "4") handleSelectOption("D");
        else if (
          (e.key === "ArrowLeft" || e.key === "Backspace") &&
          position > 0
        ) {
          e.preventDefault();
          handleBack();
        }
      } else if (phase === "season_break" && e.key === "Enter") {
        e.preventDefault();
        continueFromBreak();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [continueFromBreak, handleBack, handleSelectOption, phase, position]);

  if (!hydrated) {
    return (
      <main className="mx-auto max-w-[680px] px-4 py-16 text-sm text-ink-muted">
        {copy.quiz.loading}
      </main>
    );
  }

  if (!currentUser) {
    return (
      <main className="mx-auto max-w-[640px] px-4 py-16 sm:px-8">
        <div className="rounded-[16px] border-[1.5px] border-border-control bg-surface p-6 sm:p-8">
          <h1
            className="text-3xl font-medium text-ink"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {copy.quiz.gateTitle}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-ink-muted">
            {copy.quiz.gateBody}
          </p>
          <div className="mt-6">
            <Link
              href="/auth?next=/quiz"
              className="inline-flex min-h-[48px] items-center justify-center rounded-[8px] bg-accent px-6 text-sm font-semibold text-surface transition-colors hover:bg-accent-hover"
            >
              {copy.quiz.gateCta}
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const s1 = getSeasonProgress(answers, 1);
  const s2 = getSeasonProgress(answers, 2);
  const s3 = getSeasonProgress(answers, 3);
  const stageCaption = copy.quiz.stageCaptions[getStageKey(answeredCount)];

  if (phase === "intro") {
    return (
      <main className="mx-auto max-w-[740px] px-4 py-10 sm:px-8 sm:py-16">
        <div className="flex items-center justify-between border-b border-hairline pb-4 sm:hidden">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center text-xl font-medium text-brand"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {copy.brandName}
          </Link>
          <div className="inline-flex items-center rounded-[6px] border border-border-control bg-surface font-mono text-xs">
            <button
              type="button"
              onClick={() => setLocale("id")}
              aria-pressed={locale === "id"}
              className={`min-h-[36px] px-2.5 rounded-l-[5px] ${
                locale === "id" ? "bg-brand text-surface" : "text-ink-muted"
              }`}
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => setLocale("en")}
              aria-pressed={locale === "en"}
              className={`min-h-[36px] border-l border-border-control px-2.5 rounded-r-[5px] ${
                locale === "en" ? "bg-brand text-surface" : "text-ink-muted"
              }`}
            >
              EN
            </button>
          </div>
        </div>

        <div className="mt-6 sm:mt-0">
          <div className="mb-6 flex justify-center rounded-[16px] bg-brand p-6">
            <BotanicalTreePlate
              mode="growth"
              answeredCount={draftAnsweredCount}
              tone="dark"
              size={148}
              ariaLabel={copy.quiz.introTitle}
            />
          </div>

          <h1
            className="text-4xl font-medium leading-tight tracking-tight text-ink sm:text-[42px]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {copy.quiz.introTitle}
          </h1>

          <p className="mt-3 text-base leading-relaxed text-ink-muted">
            {copy.quiz.introSubtitle}
          </p>

          <p className="mt-4 font-mono text-xs font-semibold text-brand">
            {copy.quiz.introMeta}
          </p>

          {/* RULE-5 full-perimeter ruled legal notice (no colored left stripe) */}
          <div className="mt-6 rounded-[6px] border-[1.5px] border-border-control bg-surface p-4 text-sm leading-relaxed text-ink-muted">
            <strong className="text-ink">{copy.quiz.disclaimerPrefix}</strong>{" "}
            {copy.quiz.disclaimerBody}
          </div>

          {storageRestricted && (
            <p className="mt-4 text-xs font-medium text-accent">
              {copy.quiz.storageRestrictedNote}
            </p>
          )}

          <div className="mt-7 flex flex-wrap items-center gap-3">
            {draftAnsweredCount > 0 && quizDraft ? (
              <>
                <button
                  type="button"
                  onClick={resumeDraft}
                  className="inline-flex min-h-[48px] items-center justify-center rounded-[8px] bg-accent px-6 text-sm font-semibold text-surface transition-colors hover:bg-accent-hover"
                >
                  {copy.quiz.resumeCtaPrefix} {quizDraft.position + 1}
                </button>
                <button
                  type="button"
                  onClick={startFresh}
                  className="inline-flex min-h-[48px] items-center justify-center rounded-[8px] border-[1.5px] border-border-control bg-surface px-5 text-sm font-semibold text-ink transition-colors hover:border-brand hover:text-brand"
                >
                  {copy.quiz.restartSecondaryCta}
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={startFresh}
                className="inline-flex min-h-[48px] items-center justify-center rounded-[8px] bg-accent px-6 text-sm font-semibold text-surface transition-colors hover:bg-accent-hover"
              >
                {copy.quiz.startFreshCta}
              </button>
            )}
          </div>
        </div>
      </main>
    );
  }

  if (phase === "submitting") {
    return (
      <main className="mx-auto flex min-h-[60vh] max-w-[540px] flex-col items-center justify-center px-4 text-center">
        <div className="rounded-[16px] bg-brand p-8">
          <BotanicalTreePlate
            mode="growth"
            answeredCount={45}
            tone="dark"
            size={156}
            ariaLabel={copy.quiz.submitting}
          />
        </div>
        <p className="mt-6 text-base font-medium text-ink">
          {copy.quiz.submitting}
        </p>
      </main>
    );
  }

  if (phase === "season_break") {
    const br = SEASON_BREAKS[breakNextSeason];
    return (
      <main
        data-nav-surface="dark"
        className="flex min-h-[100dvh] items-center bg-brand px-4 py-12 text-surface sm:-mt-[68px] sm:px-8 sm:pt-[108px] sm:pb-16"
      >
        <section className="mx-auto w-full max-w-[820px] rounded-[16px] border border-dark-rule/35 bg-surface/[0.03] p-6 sm:p-10">
          <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-center sm:gap-8">
            <div className="shrink-0 rounded-[12px] border border-dark-rule p-4">
              <BotanicalTreePlate
                mode="growth"
                answeredCount={answeredCount}
                tone="dark"
                size={136}
                ariaLabel={br.title[locale]}
              />
            </div>
            <div>
              <p className="font-mono text-xs font-semibold text-brand-ink-muted">
                {br.completedLabel[locale]}
              </p>
              <h1
                className="mt-2 text-3xl font-medium leading-tight text-surface sm:text-4xl"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {br.title[locale]}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-brand-ink-muted">
                {br.body[locale]}
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-dark-rule/35 pt-6">
            <button
              type="button"
              onClick={handleBack}
              className="inline-flex min-h-[44px] items-center justify-center rounded-[8px] border border-dark-rule px-4 text-sm font-semibold text-brand-ink-muted transition-colors hover:bg-surface/10"
            >
              {br.backLabel[locale]}
            </button>
            <button
              type="button"
              onClick={continueFromBreak}
              className="inline-flex min-h-[48px] items-center justify-center rounded-[8px] bg-brand-ink-muted px-6 text-sm font-bold text-brand transition-colors hover:bg-surface"
            >
              {br.cta[locale]}
            </button>
          </div>
        </section>
      </main>
    );
  }

  const activeChoice = selectedFlash ?? answers[position] ?? null;

  return (
    <div className="min-h-[calc(100dvh-68px)]">
      {/* Screen-reader live region for smooth event changes */}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {liveAnnouncement}
      </div>

      {/* MOBILE (<640px): Dedicated 60px single-row Deep Forest growth bar (reclaims 140px+ viewport) */}
      <div className="sticky top-0 z-40 flex h-[60px] items-center justify-between gap-3 bg-brand px-3 text-surface sm:hidden">
        <button
          type="button"
          onClick={handleBack}
          disabled={position === 0}
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[6px] px-2 text-xs font-semibold text-brand-ink-muted disabled:opacity-40"
        >
          {copy.quiz.backButton}
        </button>

        <div className="min-w-0 flex-1">
          <div className="mb-1.5 flex items-center justify-between text-xs font-semibold text-brand-ink-muted">
            <span className="truncate">
              {SEASON_LABELS[currentEvent.season][locale]}
            </span>
            <span className="font-mono">
              {position + 1}/{TOTAL_EVENTS}
            </span>
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            {[s1, s2, s3].map((seg, i) => (
              <div
                key={i}
                className="h-[5px] overflow-hidden rounded-[6px] bg-brand-ink-muted/25"
              >
                <div
                  className="h-full rounded-[6px] bg-brand-ink-muted motion-safe:transition-[width] motion-safe:duration-300"
                  style={{ width: `${seg.pct}%` }}
                />
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <div
            aria-hidden="true"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[6px] border border-dark-rule"
          >
            <BotanicalTreePlate
              mode="growth"
              answeredCount={answeredCount}
              tone="dark"
              size={28}
              ariaLabel=""
            />
          </div>
          <button
            type="button"
            onClick={() => setLocale(locale === "id" ? "en" : "id")}
            aria-label="Toggle language"
            className="inline-flex min-h-[44px] min-w-[36px] items-center justify-center font-mono text-xs font-semibold text-brand-ink-muted"
          >
            {locale.toUpperCase()}
          </button>
        </div>
      </div>

      {/* MAIN CONTAINER: Tablet centered 640px; Desktop 40/60 Deep Forest + Warm Paper split */}
      <main className="mx-auto max-w-[1140px] px-4 py-6 sm:px-8 sm:py-10 lg:py-12">
        {/* TABLET (640px..1023px): Clean horizontal Deep Forest botanical strip */}
        <div className="mb-6 hidden items-center justify-between gap-6 rounded-[16px] bg-brand px-6 py-4 text-surface sm:flex lg:hidden">
          <div className="flex items-center gap-4">
            <div className="rounded-[10px] border border-dark-rule p-2">
              <BotanicalTreePlate
                mode="growth"
                answeredCount={answeredCount}
                tone="dark"
                size={68}
                ariaLabel={stageCaption}
              />
            </div>
            <div>
              <p className="font-mono text-xs font-semibold text-brand-ink-muted">
                {SEASON_LABELS[currentEvent.season][locale]} &middot;{" "}
                {position + 1}/{TOTAL_EVENTS}
              </p>
              <p className="mt-1 max-w-sm text-sm text-surface">
                {stageCaption}
              </p>
            </div>
          </div>
          <div className="grid w-44 grid-cols-3 gap-2">
            {[s1, s2, s3].map((seg, i) => (
              <div
                key={i}
                className="h-[6px] overflow-hidden rounded-[6px] bg-brand-ink-muted/25"
              >
                <div
                  className="h-full rounded-[6px] bg-brand-ink-muted motion-safe:transition-[width] motion-safe:duration-300"
                  style={{ width: `${seg.pct}%` }}
                />
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* DESKTOP LEFT (40% -> 5 cols): Sticky Deep Forest Live Botanical Stage */}
          <aside className="hidden lg:sticky lg:top-[96px] lg:col-span-5 lg:flex lg:min-h-[540px] lg:flex-col lg:justify-between lg:rounded-[16px] lg:bg-brand lg:p-7 lg:text-surface">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-semibold text-brand-ink-muted">
                {SEASON_LABELS[currentEvent.season][locale]}
              </span>
              <span className="font-mono text-xs font-semibold text-brand-ink-muted">
                {position + 1} / {TOTAL_EVENTS}
              </span>
            </div>

            <div className="my-6 flex flex-col items-center text-center">
              <BotanicalTreePlate
                mode="growth"
                answeredCount={answeredCount}
                tone="dark"
                size={196}
                ariaLabel={stageCaption}
              />
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-brand-ink-muted">
                {stageCaption}
              </p>
            </div>

            <div>
              <div className="mb-2 grid grid-cols-3 gap-2">
                {[s1, s2, s3].map((seg, i) => (
                  <div
                    key={i}
                    className="h-[6px] overflow-hidden rounded-[6px] bg-brand-ink-muted/25"
                  >
                    <div
                      className="h-full rounded-[6px] bg-brand-ink-muted motion-safe:transition-[width] motion-safe:duration-300"
                      style={{ width: `${seg.pct}%` }}
                    />
                  </div>
                ))}
              </div>
              <div className="flex justify-between font-mono text-xs text-brand-ink-muted">
                <span>1. {locale === "id" ? "Akar" : "Roots"}</span>
                <span>2. {locale === "id" ? "Batang" : "Trunk"}</span>
                <span>3. {locale === "id" ? "Daun" : "Leaves"}</span>
              </div>
            </div>
          </aside>

          {/* RIGHT COLUMN (60% -> 7 cols): Open Warm Dossier Story + 4 Blind Options */}
          <section className="mx-auto w-full max-w-[660px] lg:col-span-7 lg:max-w-none lg:pl-4">
            <div className="hidden items-center justify-between border-b border-hairline pb-3 text-xs font-semibold text-ink-muted sm:flex">
              <span className="font-mono">
                {SEASON_LABELS[currentEvent.season][locale]} &middot;{" "}
                {copy.quiz.eventLabel} {position + 1} {copy.quiz.ofLabel}{" "}
                {TOTAL_EVENTS}
              </span>
              <span>
                {storageRestricted
                  ? copy.quiz.storageRestrictedNote
                  : copy.quiz.savedOnDevice}
              </span>
            </div>

            <h1
              ref={headingRef}
              tabIndex={-1}
              className="mt-2 text-2xl font-medium leading-snug tracking-tight text-ink outline-none sm:mt-5 sm:text-3xl"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {currentEvent.title[locale]}
            </h1>

            <p className="mt-3 max-w-[68ch] text-[15.5px] leading-relaxed text-ink-muted sm:text-base">
              {currentEvent.narrative[locale]}
            </p>

            {/* Blind A-D Options (RULE-6: zero dimension codes or scoring hints) */}
            <div className="mt-6 flex flex-col gap-3">
              {currentEvent.options.map((opt) => {
                const isSelected = activeChoice === opt.letter;
                return (
                  <button
                    key={opt.letter}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => handleSelectOption(opt.letter)}
                    className={`flex min-h-[54px] w-full items-start gap-3.5 rounded-[12px] border-[1.5px] px-4 py-3.5 text-left text-[14.5px] leading-relaxed transition-colors ${
                      isSelected
                        ? "border-brand bg-brand text-surface"
                        : "border-border-control bg-surface text-ink hover:border-brand"
                    }`}
                  >
                    <span
                      className={`mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[6px] border font-mono text-xs font-semibold ${
                        isSelected
                          ? "border-brand-ink-muted bg-brand-ink-muted text-brand"
                          : "border-border-control bg-paper text-ink"
                      }`}
                    >
                      {opt.letter}
                    </span>
                    <span>{opt.text[locale]}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4 text-xs text-ink-muted">
              <button
                type="button"
                onClick={handleBack}
                disabled={position === 0}
                className="hidden min-h-[44px] items-center justify-center rounded-[8px] border-[1.5px] border-border-control bg-surface px-4 text-sm font-semibold text-ink transition-colors hover:border-brand hover:text-brand disabled:opacity-40 sm:inline-flex"
              >
                {copy.quiz.backButton}
              </button>
              <span>{copy.quiz.autoAdvanceHint}</span>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
