"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { BotanicalTreePlate } from "@/components/BotanicalTreePlate";
import { OpportunityCard } from "@/components/OpportunityCard";
import { useApp } from "@/context/AppContext";
import { t } from "@/data/i18n";
import {
  DIMENSION_LABELS,
  DIMENSION_ORDER,
  PARENT_CLUSTER_LABELS,
  PARENT_CLUSTER_ORDER,
  TREE_MAP,
  TREES_BY_CLUSTER,
} from "@/data/trees";
import { isDeadlineClosed } from "@/lib/draftStorage";
import type { TreeId } from "@/types/legit";

export default function ResultPage() {
  const router = useRouter();
  const {
    hydrated,
    todayDate,
    locale,
    currentUser,
    savedResult,
    pendingResultSync,
    retrySaveResult,
    resetQuizDraft,
    opportunities,
  } = useApp();
  const copy = t(locale);

  const [showAllRanks, setShowAllRanks] = useState(false);
  const [activeSpecimenId, setActiveSpecimenId] = useState<TreeId | null>(null);
  const [retakeModalOpen, setRetakeModalOpen] = useState(false);
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "fallback">(
    "idle"
  );
  const [shareText, setShareText] = useState("");
  const [retryingSync, setRetryingSync] = useState(false);

  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (activeSpecimenId) {
          setActiveSpecimenId(null);
          lastTriggerRef.current?.focus();
        } else if (retakeModalOpen) {
          setRetakeModalOpen(false);
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeSpecimenId, retakeModalOpen]);

  const matchedOpportunities = useMemo(() => {
    if (!savedResult) return [];
    return opportunities
      .filter(
        (item) =>
          !item.isArchived &&
          !isDeadlineClosed(item.deadline, todayDate) &&
          item.tracks.includes(savedResult.parentClusterId)
      )
      .sort((a, b) => a.deadline.localeCompare(b.deadline))
      .slice(0, 4);
  }, [opportunities, savedResult, todayDate]);

  if (!hydrated) {
    return (
      <main className="mx-auto max-w-[1120px] px-4 py-16 text-sm text-ink-muted sm:px-8">
        {copy.result.loading}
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
            {copy.result.loginPromptTitle}
          </h1>
          <p className="mt-3 text-base text-ink-muted">
            {copy.result.loginPromptBody}
          </p>
          <div className="mt-6">
            <Link
              href="/auth?next=/result"
              className="inline-flex min-h-[48px] items-center justify-center rounded-[8px] bg-brand px-6 text-sm font-semibold text-surface hover:bg-brand-hover"
            >
              {copy.result.loginPromptCta}
            </Link>
          </div>
        </div>
      </main>
    );
  }

  if (!savedResult) {
    return (
      <main className="mx-auto max-w-[640px] px-4 py-16 sm:px-8">
        <div className="rounded-[16px] border-[1.5px] border-border-control bg-surface p-6 sm:p-8">
          <h1
            className="text-3xl font-medium text-ink"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {copy.result.emptyTitle}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-ink-muted">
            {copy.result.emptyBody}
          </p>
          <div className="mt-6">
            <Link
              href="/quiz"
              className="inline-flex min-h-[48px] items-center justify-center rounded-[8px] bg-accent px-6 text-sm font-semibold text-surface hover:bg-accent-hover"
            >
              {copy.result.emptyCta}
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const primaryTree = TREE_MAP[savedResult.primaryTreeId];
  const primaryRank = savedResult.ranking[0];
  const clusterLabel = PARENT_CLUSTER_LABELS[savedResult.parentClusterId][locale];
  const sortedDims = [...savedResult.dimensionScores].sort(
    (a, b) => b.score - a.score
  );
  const top3DimCodes = new Set(savedResult.topDimensions);
  const top3DimNames = savedResult.topDimensions.map(
    (code) => DIMENSION_LABELS[code][locale]
  );

  const whySentence =
    locale === "id"
      ? `Pohonmu tumbuh menjadi ${primaryTree.treeName.id} (${primaryRank.percentage}%) karena tiga kecenderungan terkuatmu muncul pada ${top3DimNames[0]}, ${top3DimNames[1]}, dan ${top3DimNames[2]}.`
      : `Your tree grew into ${primaryTree.treeName.en} (${primaryRank.percentage}% match) because your three strongest tendencies stand out in ${top3DimNames[0]}, ${top3DimNames[1]}, and ${top3DimNames[2]}.`;

  const rankByTreeId = new Map(
    savedResult.ranking.map((entry) => [entry.treeId, entry])
  );

  const handleShare = async () => {
    const summary =
      locale === "id"
        ? `Setelah 45 peristiwa kampus di Legit, pohon karier hukumku tumbuh menjadi ${primaryTree.treeName.id} (${primaryTree.profession.id}, ${primaryRank.percentage}% kecocokan). Tiga dimensi terkuat: ${top3DimNames.join(", ")}.`
        : `After 45 law school events on Legit, my legal career tree grew into ${primaryTree.treeName.en} (${primaryTree.profession.en}, ${primaryRank.percentage}% match). Top 3 dimensions: ${top3DimNames.join(", ")}.`;
    setShareText(summary);
    try {
      await navigator.clipboard.writeText(summary);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("fallback");
    }
  };

  const handleConfirmRetake = () => {
    resetQuizDraft();
    setRetakeModalOpen(false);
    router.push("/quiz");
  };

  const openSpecimen = (
    treeId: TreeId,
    trigger: HTMLButtonElement | null
  ) => {
    lastTriggerRef.current = trigger;
    setActiveSpecimenId(treeId);
  };

  const activeSpecimen = activeSpecimenId ? TREE_MAP[activeSpecimenId] : null;
  const activeSpecimenRank = activeSpecimenId
    ? rankByTreeId.get(activeSpecimenId)
    : null;

  const getDominantDims = (treeId: TreeId) => {
    const vec = TREE_MAP[treeId].vector;
    return DIMENSION_ORDER.map((code, idx) => ({ code, val: vec[idx] }))
      .sort((a, b) => b.val - a.val)
      .slice(0, 3)
      .map((item) => DIMENSION_LABELS[item.code][locale])
      .join(", ");
  };

  return (
    <main>
      {/* Live status announcement for clipboard copy */}
      <div className="sr-only" aria-live="polite">
        {copyStatus === "copied" ? copy.result.copiedNotice : ""}
      </div>

      {/* ================= CHAPTER 1: POHONMU (FULL-BLEED DEEP FOREST BAND) ================= */}
      <section
        data-nav-surface="dark"
        className="-mt-[68px] bg-brand pt-[100px] pb-10 text-surface sm:pt-[116px] sm:pb-14"
      >
        <div className="mx-auto max-w-[1120px] px-4 sm:px-8">
          {/* Offline / sync failure retry banner */}
          {pendingResultSync && (
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-[8px] border-[1.5px] border-accent bg-accent-wash px-4 py-3 text-sm text-accent">
              <span>{copy.result.syncRetryBanner}</span>
              <button
                type="button"
                disabled={retryingSync}
                onClick={async () => {
                  setRetryingSync(true);
                  await retrySaveResult();
                  setRetryingSync(false);
                }}
                className="min-h-[40px] rounded-[8px] bg-accent px-4 text-xs font-semibold text-surface hover:bg-accent-hover disabled:opacity-50"
              >
                {copy.result.syncRetryCta}
              </button>
            </div>
          )}

          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-[280px_1fr]">
          <div className="flex flex-col items-center rounded-[12px] border border-dark-rule bg-surface/[0.03] px-4 py-5 text-center">
            <BotanicalTreePlate
              mode="species"
              treeId={primaryTree.id}
              tone="dark"
              size={196}
              ariaLabel={primaryTree.treeName[locale]}
            />
            <span className="mt-2 font-mono text-xs text-brand-ink-muted">
              {primaryTree.scientificName} &middot; {primaryTree.plateNumber}
            </span>
          </div>

          <div>
            <p className="font-mono text-xs font-semibold text-brand-ink-muted">
              {primaryRank.percentage}% {copy.result.matchSuffix} &middot;{" "}
              {copy.result.clusterPrefix} {clusterLabel}
            </p>
            <h1
              className="mt-2 text-3xl font-medium leading-tight tracking-tight text-surface sm:text-[42px]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {primaryTree.treeName[locale]}
            </h1>
            <p className="mt-1.5 text-lg font-semibold text-brand-ink-muted">
              {primaryTree.profession[locale]}
            </p>
            <p className="mt-4 max-w-[62ch] text-[15.5px] leading-relaxed text-surface/92">
              {primaryTree.meaning[locale]}
            </p>
            <p className="mt-3 max-w-[62ch] text-sm leading-relaxed text-brand-ink-muted">
              {whySentence}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => void handleShare()}
                className="inline-flex min-h-[44px] items-center justify-center rounded-[8px] bg-accent px-5 text-sm font-semibold text-surface transition-colors hover:bg-accent-hover"
              >
                {copy.result.shareCta}
              </button>
              <button
                type="button"
                onClick={() => setRetakeModalOpen(true)}
                className="inline-flex min-h-[44px] items-center justify-center rounded-[8px] border-[1.5px] border-dark-rule px-5 text-sm font-semibold text-surface transition-colors hover:bg-surface/10"
              >
                {copy.result.retakeCta}
              </button>
              {copyStatus === "copied" && (
                <span className="text-xs font-semibold text-brand-ink-muted">
                  {copy.result.copiedNotice}
                </span>
              )}
            </div>

            {copyStatus === "fallback" && (
              <div className="mt-4 max-w-[540px]">
                <p className="mb-1.5 text-xs text-brand-ink-muted">
                  {copy.result.copyFallbackNote}
                </p>
                <textarea
                  readOnly
                  rows={3}
                  value={shareText}
                  onFocus={(e) => e.currentTarget.select()}
                  className="w-full rounded-[6px] border border-dark-rule bg-surface p-2.5 text-xs text-ink"
                />
              </div>
            )}
          </div>
        </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1120px] px-4 pb-12 sm:px-8 sm:pb-16">
      {/* Open Daylight Strengths & Watch-Outs (zero card boxes, genuine bullet counts) */}
      <section className="mt-10 grid grid-cols-1 gap-8 border-b border-hairline pb-12 md:grid-cols-2 md:gap-12">
        <div>
          <h2
            className="text-2xl font-medium text-ink"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {copy.result.strengthsHeading}
          </h2>
          <ul className="mt-4 flex flex-col gap-2.5">
            {primaryTree.strengths[locale].map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-[15px] leading-relaxed text-ink-muted"
              >
                <span aria-hidden="true" className="font-bold text-brand">
                  +
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2
            className="text-2xl font-medium text-ink"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {copy.result.watchOutsHeading}
          </h2>
          <ul className="mt-4 flex flex-col gap-2.5">
            {primaryTree.watchOuts[locale].map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 text-[15px] leading-relaxed text-ink-muted"
              >
                <span aria-hidden="true" className="font-bold text-accent">
                  &loz;
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ================= CHAPTER 2: 12 DIMENSIONS, RANKING, ROADMAP & OPPORTUNITIES ================= */}
      <section className="mt-12 border-b border-hairline pb-14">
        <h2
          className="text-3xl font-medium tracking-tight text-ink"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {copy.result.chapter2Heading}
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[1.2fr_0.85fr] lg:items-start">
          {/* 12-Dimension Horizontal Bar Ledger */}
          <div>
            <h3 className="text-base font-bold text-ink">
              {copy.result.dimsHeading}
            </h3>
            <div className="mt-4 flex flex-col gap-3">
              {sortedDims.map((entry) => {
                const isTop = top3DimCodes.has(entry.code);
                const pct = Math.max(4, Math.round(((entry.score - 1) / 4) * 100));
                return (
                  <div
                    key={entry.code}
                    className="grid grid-cols-[140px_1fr_36px] items-center gap-3 text-sm sm:grid-cols-[172px_1fr_38px]"
                  >
                    <span
                      className={
                        isTop
                          ? "font-bold text-brand"
                          : "font-medium text-ink-muted"
                      }
                    >
                      {DIMENSION_LABELS[entry.code][locale]}
                    </span>
                    <div
                      className="h-2.5 overflow-hidden rounded-[6px] bg-paper-alt"
                      role="progressbar"
                      aria-valuenow={Number(entry.score.toFixed(1))}
                      aria-valuemin={1}
                      aria-valuemax={5}
                      aria-label={DIMENSION_LABELS[entry.code][locale]}
                    >
                      <div
                        className={`h-full rounded-[6px] ${
                          isTop ? "bg-brand" : "bg-bar-secondary"
                        }`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <span
                      className={`text-right font-mono text-xs ${
                        isTop ? "font-bold text-brand" : "text-ink-muted"
                      }`}
                    >
                      {entry.score.toFixed(1)}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Top 3 + Expandable 4-16 + 2 Neighboring Trees */}
          <div>
            <h3 className="text-base font-bold text-ink">
              {copy.result.top3Heading}
            </h3>
            <div className="mt-4 flex flex-col gap-2.5">
              {savedResult.ranking.slice(0, 3).map((entry, idx) => {
                const tr = TREE_MAP[entry.treeId];
                return (
                  <button
                    key={entry.treeId}
                    type="button"
                    onClick={(e) => openSpecimen(entry.treeId, e.currentTarget)}
                    className={`flex min-h-[56px] w-full items-center justify-between gap-3 rounded-[12px] border-[1.5px] px-4 py-3 text-left transition-colors ${
                      idx === 0
                        ? "border-brand bg-foliage-wash"
                        : "border-border-control bg-surface hover:border-brand"
                    }`}
                  >
                    <div>
                      <div className="text-sm font-bold text-ink">
                        #{idx + 1} {tr.treeName[locale]}
                      </div>
                      <div className="text-xs text-ink-muted">
                        {tr.profession[locale]}
                      </div>
                    </div>
                    <span className="font-mono text-base font-bold text-brand">
                      {entry.percentage}%
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              aria-expanded={showAllRanks}
              onClick={() => setShowAllRanks((prev) => !prev)}
              className="mt-3 inline-flex min-h-[44px] w-full items-center justify-center rounded-[8px] border-[1.5px] border-border-control bg-surface px-4 text-sm font-semibold text-ink transition-colors hover:border-brand hover:text-brand"
            >
              {showAllRanks
                ? copy.result.collapseAllRanks
                : copy.result.expandAllRanks}
            </button>

            {showAllRanks && (
              <div className="mt-3 flex flex-col gap-2 border-t border-hairline pt-3">
                {savedResult.ranking.slice(3).map((entry, idx) => {
                  const tr = TREE_MAP[entry.treeId];
                  return (
                    <button
                      key={entry.treeId}
                      type="button"
                      onClick={(e) => openSpecimen(entry.treeId, e.currentTarget)}
                      className="flex min-h-[44px] w-full items-center justify-between gap-3 rounded-[8px] px-2 py-1.5 text-left text-sm hover:bg-paper-alt"
                    >
                      <span className="text-ink-muted">
                        <span className="mr-2 font-mono text-xs">
                          #{idx + 4}
                        </span>
                        <strong className="font-medium text-ink">
                          {tr.treeName[locale]}
                        </strong>{" "}
                        ({tr.profession[locale]})
                      </span>
                      <span className="font-mono text-xs font-semibold text-brand">
                        {entry.percentage}%
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            <div className="mt-6 border-t border-hairline pt-5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-ink-muted">
                {copy.result.neighborsHeading}
              </h4>
              <div className="mt-3 flex flex-wrap gap-2">
                {primaryTree.neighbors.map((nbId) => {
                  const nb = TREE_MAP[nbId];
                  return (
                    <button
                      key={nbId}
                      type="button"
                      onClick={(e) => openSpecimen(nbId, e.currentTarget)}
                      className="inline-flex min-h-[44px] items-center rounded-[8px] border-[1.5px] border-border-control bg-surface px-3.5 text-xs font-semibold text-ink transition-colors hover:border-brand hover:text-brand"
                    >
                      {nb.treeName[locale]} ({nb.profession[locale]})
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Roadmap + Cluster-Matched Active Opportunities */}
        <div className="mt-12 grid grid-cols-1 gap-10 border-t border-hairline pt-10 lg:grid-cols-2 lg:gap-12">
          <div>
            <h3
              className="text-2xl font-medium text-ink"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {copy.result.roadmapHeading}
            </h3>

            <h4 className="mt-5 text-xs font-bold uppercase tracking-wider text-brand">
              {copy.result.campusCareLabel}
            </h4>
            <ul className="mt-2.5 flex flex-col gap-2">
              {primaryTree.careTips[locale].map((tip) => (
                <li
                  key={tip}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-muted"
                >
                  <span aria-hidden="true" className="font-bold text-brand">
                    +
                  </span>
                  <span>{tip}</span>
                </li>
              ))}
            </ul>

            <h4 className="mt-6 text-xs font-bold uppercase tracking-wider text-brand">
              {copy.result.licensingLabel}
            </h4>
            <ol className="mt-3 ml-2 flex flex-col gap-3.5 border-l-2 border-border-control pl-5">
              {primaryTree.careerPath[locale].map((step, idx) => (
                <li key={step} className="text-sm leading-relaxed text-ink">
                  <span className="mr-1.5 font-mono text-xs font-bold text-brand">
                    0{idx + 1}.
                  </span>
                  {step}
                </li>
              ))}
            </ol>
            <p className="mt-4 text-xs text-ink-muted">
              {copy.result.licensingFootnote}
            </p>
          </div>

          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3
                className="text-2xl font-medium text-ink"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {copy.result.opportunitiesHeadingPrefix} {clusterLabel}
              </h3>
              <Link
                href="/opportunities"
                className="text-sm font-semibold text-accent underline underline-offset-4 hover:text-brand"
              >
                {copy.result.browseAllCta}
              </Link>
            </div>

            {matchedOpportunities.length > 0 ? (
              <div className="mt-5 flex flex-col gap-4">
                {matchedOpportunities.map((item) => (
                  <OpportunityCard key={item.id} item={item} locale={locale} />
                ))}
              </div>
            ) : (
              <div className="mt-5 rounded-[12px] border-[1.5px] border-border-control bg-surface p-5">
                <p className="text-sm text-ink-muted">
                  {copy.result.noClusterOpportunities}
                </p>
                <Link
                  href="/opportunities"
                  className="mt-4 inline-flex min-h-[44px] items-center justify-center rounded-[8px] border-[1.5px] border-border-control bg-paper px-4 text-sm font-semibold text-ink hover:border-brand hover:text-brand"
                >
                  {copy.result.browseAllCta}
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ================= CHAPTER 3: 16-TREE FOREST GALLERY (5 CLUSTER ROWS) ================= */}
      <section className="mt-12">
        <h2
          className="text-3xl font-medium tracking-tight text-ink"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {copy.result.chapter3Heading}
        </h2>
        <p className="mt-2 max-w-[66ch] text-sm text-ink-muted">
          {copy.result.chapter3Sub}
        </p>

        <div className="mt-7 flex flex-col gap-6">
          {PARENT_CLUSTER_ORDER.map((clusterId, idx) => (
            <div key={clusterId}>
              <h3
                className="text-lg font-medium text-brand"
                style={{ fontFamily: "var(--font-display)" }}
              >
                <span className="mr-2 font-mono text-xs text-accent">
                  0{idx + 1}
                </span>
                {PARENT_CLUSTER_LABELS[clusterId][locale]}
              </h3>
              <div className="mt-2.5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                {TREES_BY_CLUSTER[clusterId].map((tree) => {
                  const isMine = tree.id === savedResult.primaryTreeId;
                  const r = rankByTreeId.get(tree.id);
                  return (
                    <button
                      key={tree.id}
                      type="button"
                      onClick={(e) => openSpecimen(tree.id, e.currentTarget)}
                      className={`flex flex-col justify-between rounded-[12px] border-[1.5px] p-3.5 text-left transition-colors ${
                        isMine
                          ? "border-brand bg-foliage-wash"
                          : "border-border-control bg-surface hover:border-brand"
                      }`}
                    >
                      <div>
                        {isMine && (
                          <span className="mb-1.5 inline-block rounded-[4px] bg-brand px-2 py-0.5 text-xs font-bold text-surface">
                            {copy.result.myTreeTag}
                          </span>
                        )}
                        <div
                          className="text-base font-medium text-ink"
                          style={{ fontFamily: "var(--font-display)" }}
                        >
                          {tree.treeName[locale]}
                        </div>
                        <div className="mt-0.5 text-xs leading-snug text-ink-muted">
                          {tree.profession[locale]}
                        </div>
                      </div>
                      <div className="mt-3 font-mono text-xs font-bold text-brand">
                        {r ? `${r.percentage}%` : ""}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* RULE-5 full-perimeter ruled legal notice (no colored left stripe) */}
        <div className="mt-10 rounded-[6px] border-[1.5px] border-border-control bg-surface p-4 text-sm leading-relaxed text-ink-muted">
          <strong className="text-ink">{copy.quiz.disclaimerPrefix}</strong>{" "}
          {copy.quiz.disclaimerBody}
        </div>
      </section>

      {/* ================= SPECIMEN SHEET MODAL / MOBILE BOTTOM SHEET ================= */}
      {activeSpecimen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-ink/50 p-0 md:items-center md:p-4"
          onClick={() => {
            setActiveSpecimenId(null);
            lastTriggerRef.current?.focus();
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={activeSpecimen.treeName[locale]}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[85dvh] w-full overflow-y-auto rounded-t-[16px] border-[1.5px] border-border-control bg-surface p-6 shadow-[0_20px_44px_-20px_rgba(22,26,23,0.32)] md:max-w-[520px] md:rounded-[16px]"
          >
            <div className="flex items-center justify-between border-b border-hairline pb-3">
              <span className="text-sm font-bold text-ink">
                {copy.result.specimenTitle} &middot; {activeSpecimen.plateNumber}
              </span>
              <button
                type="button"
                aria-label={copy.result.closeSheetLabel}
                onClick={() => {
                  setActiveSpecimenId(null);
                  lastTriggerRef.current?.focus();
                }}
                className="inline-flex h-11 w-11 items-center justify-center rounded-[8px] border-[1.5px] border-border-control bg-surface text-lg text-ink hover:border-brand"
              >
                &times;
              </button>
            </div>

            <div className="mt-4 flex justify-center rounded-[12px] border border-hairline bg-paper p-5">
              <BotanicalTreePlate
                mode="species"
                treeId={activeSpecimen.id}
                tone="light"
                size={156}
                ariaLabel={activeSpecimen.treeName[locale]}
              />
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <span className="rounded-[6px] bg-foliage-wash px-2.5 py-1 text-xs font-semibold text-brand">
                {PARENT_CLUSTER_LABELS[activeSpecimen.parentCluster][locale]}
              </span>
              {activeSpecimenRank && (
                <span className="rounded-[6px] bg-accent-wash px-2.5 py-1 font-mono text-xs font-semibold text-accent">
                  {activeSpecimenRank.percentage}% {copy.result.matchSuffix}
                </span>
              )}
            </div>

            <h3
              className="mt-3 text-2xl font-medium text-ink"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {activeSpecimen.treeName[locale]}
            </h3>
            <p className="text-sm font-semibold text-brand">
              {activeSpecimen.profession[locale]}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              {activeSpecimen.meaning[locale]}
            </p>
            <p className="mt-4 border-t border-hairline pt-3 text-xs text-ink-muted">
              <strong className="text-ink">
                {copy.result.dominantDimsLabel}:
              </strong>{" "}
              {getDominantDims(activeSpecimen.id)}
            </p>
          </div>
        </div>
      )}

      {/* ================= RETAKE CONFIRMATION DIALOG (FR-3) ================= */}
      {retakeModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/50 p-4"
          onClick={() => setRetakeModalOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={copy.result.retakeDialogTitle}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[440px] rounded-[16px] border-[1.5px] border-border-control bg-surface p-6 shadow-[0_20px_44px_-20px_rgba(22,26,23,0.32)]"
          >
            <h3
              className="text-2xl font-medium text-ink"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {copy.result.retakeDialogTitle}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">
              {copy.result.retakeDialogBody}
            </p>
            <div className="mt-6 flex flex-wrap justify-end gap-3">
              <button
                type="button"
                onClick={() => setRetakeModalOpen(false)}
                className="inline-flex min-h-[44px] items-center justify-center rounded-[8px] border-[1.5px] border-border-control bg-surface px-4 text-sm font-semibold text-ink hover:border-brand"
              >
                {copy.result.retakeCancel}
              </button>
              <button
                type="button"
                onClick={handleConfirmRetake}
                className="inline-flex min-h-[44px] items-center justify-center rounded-[8px] bg-accent px-5 text-sm font-semibold text-surface hover:bg-accent-hover"
              >
                {copy.result.retakeConfirm}
              </button>
            </div>
          </div>
        </div>
      )}
      </div>
    </main>
  );
}
