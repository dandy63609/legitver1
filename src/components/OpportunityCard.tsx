"use client";

import React from "react";
import { HairlineFrame } from "@/components/HairlineFrame";
import { useApp } from "@/context/AppContext";
import { t } from "@/data/i18n";
import { PARENT_CLUSTER_LABELS } from "@/data/trees";
import { isDeadlineClosed } from "@/lib/draftStorage";
import type { Locale, OpportunityListing } from "@/types/legit";

interface OpportunityCardProps {
  item: OpportunityListing;
  locale: Locale;
  variant?: "landing" | "dossier";
}

export function OpportunityCard({
  item,
  locale,
  variant = "dossier",
}: OpportunityCardProps) {
  const { todayDate } = useApp();
  const copy = t(locale);
  const closed = isDeadlineClosed(item.deadline, todayDate);
  const categoryLabel = copy.opportunities.categories[item.category];

  if (variant === "landing") {
    return (
      <HairlineFrame
        corners="brackets"
        className="h-full bg-surface/88 backdrop-blur-md"
      >
        <article className="flex h-full flex-col justify-between p-5">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-brand/15 pb-3">
              <span className="font-mono text-xs uppercase tracking-wider text-brand">
                {categoryLabel}
              </span>
              <span
                className={`inline-flex items-center gap-1.5 border px-2 py-0.5 font-mono text-xs uppercase tracking-wide ${
                  closed
                    ? "border-accent bg-paper/90 text-accent"
                    : "border-brand bg-paper/90 text-brand"
                }`}
              >
                <span aria-hidden="true">{closed ? "×" : "•"}</span>
                {closed ? copy.homeFeed.closedStatus : copy.homeFeed.openStatus}
              </span>
            </div>

            <h3
              className="mt-4 text-xl font-medium leading-snug text-ink"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {item.title[locale]}
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              {item.summary[locale]}
            </p>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {item.tracks.map((trackId) => {
                const label = PARENT_CLUSTER_LABELS[trackId];
                if (!label) return null;
                return (
                  <span
                    key={trackId}
                    className="border border-brand/15 bg-paper/90 px-2 py-0.5 text-xs font-medium text-ink"
                  >
                    {label[locale]}
                  </span>
                );
              })}
            </div>
          </div>

          <div className="mt-5 border-t border-brand/15 pt-4">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
              <span>{item.organizer}</span>
              <span className="font-mono">
                {copy.homeFeed.deadlineLabel}: {item.deadline}
              </span>
            </div>

            {item.sourceHandle && (
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
                <span className="font-mono">
                  {copy.opportunities.sourcePrefix}: {item.sourceHandle}
                </span>
              </div>
            )}

            <a
              href={item.registrationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center border border-brand bg-paper/90 px-4 text-xs font-semibold text-brand transition-colors hover:bg-brand hover:text-surface"
            >
              {copy.opportunities.openLink}
            </a>
          </div>
        </article>
      </HairlineFrame>
    );
  }

  return (
    <article className="flex h-full flex-col justify-between rounded-[12px] border-[1.5px] border-border-control bg-surface p-5">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-hairline pb-3">
          <span className="rounded-[6px] bg-paper px-2.5 py-1 text-xs font-semibold text-ink-muted">
            {categoryLabel}
          </span>
          <span
            className={`rounded-[6px] px-2.5 py-1 font-mono text-xs font-semibold ${
              closed
                ? "bg-accent-wash text-accent"
                : "bg-foliage-wash text-brand"
            }`}
          >
            {closed ? copy.homeFeed.closedStatus : copy.homeFeed.openStatus}
          </span>
        </div>

        <h3
          className="mt-4 text-xl font-medium leading-snug text-ink"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {item.title[locale]}
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-ink-muted">
          {item.summary[locale]}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {item.tracks.map((trackId) => {
            const label = PARENT_CLUSTER_LABELS[trackId];
            if (!label) return null;
            return (
              <span
                key={trackId}
                className="rounded-[6px] bg-foliage-wash px-2.5 py-1 text-xs font-semibold text-brand"
              >
                {label[locale]}
              </span>
            );
          })}
        </div>
      </div>

      <div className="mt-5 border-t border-hairline pt-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
          <span className="font-medium text-ink">{item.organizer}</span>
          <span className="rounded-[6px] bg-accent-wash px-2 py-0.5 font-mono font-semibold text-accent">
            {copy.homeFeed.deadlineLabel}: {item.deadline}
          </span>
        </div>

        {item.sourceHandle && (
          <div className="mt-2 font-mono text-xs text-ink-muted">
            {copy.opportunities.sourcePrefix}: {item.sourceHandle}
          </div>
        )}

        <a
          href={item.registrationUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center rounded-[8px] border-[1.5px] border-brand bg-paper px-4 text-sm font-semibold text-brand transition-colors hover:bg-brand hover:text-surface"
        >
          {copy.opportunities.openLink}
        </a>
      </div>
    </article>
  );
}
