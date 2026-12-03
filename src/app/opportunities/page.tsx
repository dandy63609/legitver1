"use client";

import React, { useMemo, useState } from "react";
import { OpportunityCard } from "@/components/OpportunityCard";
import { useApp } from "@/context/AppContext";
import { t } from "@/data/i18n";
import { PARENT_CLUSTER_LABELS, PARENT_CLUSTER_ORDER } from "@/data/trees";
import { isDeadlineClosed } from "@/lib/storage";
import type { OpportunityCategory, TrackId } from "@/types/legit";

export default function OpportunitiesPage() {
  const { hydrated, opportunitiesLoading, locale, todayDate, opportunities } =
    useApp();
  const copy = t(locale);

  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<
    "all" | OpportunityCategory
  >("all");
  const [selectedTrack, setSelectedTrack] = useState<"all" | TrackId>("all");
  const [showClosed, setShowClosed] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return opportunities.filter((item) => {
      if (item.isArchived) return false;
      if (!showClosed && isDeadlineClosed(item.deadline, todayDate)) {
        return false;
      }
      if (selectedCategory !== "all" && item.category !== selectedCategory) {
        return false;
      }
      if (selectedTrack !== "all" && !item.tracks.includes(selectedTrack)) {
        return false;
      }
      if (q) {
        const hay =
          `${item.title.id} ${item.title.en} ${item.summary.id} ${item.summary.en} ${item.organizer}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [
    opportunities,
    query,
    selectedCategory,
    selectedTrack,
    showClosed,
    todayDate,
  ]);

  const resetFilters = () => {
    setQuery("");
    setSelectedCategory("all");
    setSelectedTrack("all");
    setShowClosed(false);
  };

  const isLoading = !hydrated || opportunitiesLoading;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 md:py-16">
      <div className="max-w-3xl">
        <h1
          className="text-3xl font-medium leading-tight tracking-tight text-ink sm:text-5xl"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {copy.opportunities.heading}
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
          {copy.opportunities.subtitle}
        </p>
      </div>

      {/* Filters */}
      <div className="mt-8 rounded-[12px] border border-border-control bg-surface p-4 sm:p-6">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-end">
          <div className="md:col-span-5">
            <label
              htmlFor="opp-search"
              className="block text-sm font-medium text-ink"
            >
              {copy.opportunities.searchLabel}
            </label>
            <input
              id="opp-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={copy.opportunities.searchPlaceholder}
              className="mt-1.5 min-h-[48px] w-full rounded-[6px] border border-border-control bg-paper px-3.5 text-sm text-ink placeholder:text-ink-muted/75 focus:border-brand focus:outline-none"
            />
          </div>

          <div className="md:col-span-3">
            <label
              htmlFor="opp-category"
              className="block text-sm font-medium text-ink"
            >
              {copy.opportunities.categoryLabel}
            </label>
            <select
              id="opp-category"
              value={selectedCategory}
              onChange={(e) =>
                setSelectedCategory(
                  e.target.value as "all" | OpportunityCategory
                )
              }
              className="mt-1.5 min-h-[48px] w-full rounded-[6px] border border-border-control bg-paper px-3 text-sm text-ink focus:border-brand focus:outline-none"
            >
              <option value="all">{copy.opportunities.allCategories}</option>
              <option value="competition">
                {copy.opportunities.categories.competition}
              </option>
              <option value="certification">
                {copy.opportunities.categories.certification}
              </option>
              <option value="event">
                {copy.opportunities.categories.event}
              </option>
            </select>
          </div>

          <div className="md:col-span-4">
            <label
              htmlFor="opp-track"
              className="block text-sm font-medium text-ink"
            >
              {copy.opportunities.trackLabel}
            </label>
            <select
              id="opp-track"
              value={selectedTrack}
              onChange={(e) =>
                setSelectedTrack(e.target.value as "all" | TrackId)
              }
              className="mt-1.5 min-h-[48px] w-full rounded-[6px] border border-border-control bg-paper px-3 text-sm text-ink focus:border-brand focus:outline-none"
            >
              <option value="all">{copy.opportunities.allTracks}</option>
              {PARENT_CLUSTER_ORDER.map((clusterId) => (
                <option key={clusterId} value={clusterId}>
                  {PARENT_CLUSTER_LABELS[clusterId][locale]}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-4">
          <label
            htmlFor="opp-show-closed"
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-2.5 text-sm text-ink"
          >
            <input
              id="opp-show-closed"
              type="checkbox"
              checked={showClosed}
              onChange={(e) => setShowClosed(e.target.checked)}
              className="h-4 w-4 accent-brand"
            />
            <span>{copy.opportunities.showClosedLabel}</span>
          </label>

          <span className="font-mono text-xs tabular-nums text-ink-muted">
            {isLoading
              ? "..."
              : `${filtered.length} ${locale === "id" ? "peluang" : "listings"}`}
          </span>
        </div>
      </div>

      {/* Results / Loading / Empty State */}
      {isLoading ? (
        <div className="mt-8 rounded-[12px] border border-border-control bg-surface p-8 text-sm text-ink-muted">
          {copy.opportunities.loading}
        </div>
      ) : filtered.length === 0 ? (
        <div className="mt-8 rounded-[12px] border border-border-control bg-surface p-8 text-center">
          <h2
            className="text-2xl font-medium text-ink"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {copy.opportunities.emptyTitle}
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-ink-muted">
            {copy.opportunities.emptyBody}
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 inline-flex min-h-[48px] items-center justify-center rounded-[8px] bg-brand px-6 text-sm font-semibold text-surface transition-colors hover:bg-brand-hover"
          >
            {copy.opportunities.resetFilters}
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <OpportunityCard key={item.id} item={item} locale={locale} />
          ))}
        </div>
      )}
    </div>
  );
}
