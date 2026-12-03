"use client";

import Image from "next/image";
import Link from "next/link";
import React from "react";
import { useApp } from "@/context/AppContext";
import { t } from "@/data/i18n";
import { PARENT_CLUSTER_LABELS, PARENT_CLUSTER_ORDER } from "@/data/trees";

export function Footer() {
  const { locale, currentUser, savedResult } = useApp();
  const copy = t(locale);

  return (
    <footer className="relative z-10 border-t border-hairline bg-paper-alt text-ink">
      <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-5 flex flex-col items-start gap-4">
            <Link
              href="/"
              className="inline-flex items-center rounded-[8px] border border-hairline bg-surface p-3"
            >
              <Image
                src="/images/legit-logo.png"
                alt="Legit logo"
                width={84}
                height={114}
                className="h-20 w-auto object-contain"
              />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-ink-muted">
              {copy.footer.note}
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
              {copy.footer.navHeading}
            </h2>
            <ul className="mt-3 flex flex-col gap-1">
              <li>
                <Link
                  href="/quiz"
                  className="inline-flex min-h-[44px] items-center text-sm font-medium text-ink hover:text-brand"
                >
                  {copy.nav.questionnaire}
                </Link>
              </li>
              <li>
                <Link
                  href="/opportunities"
                  className="inline-flex min-h-[44px] items-center text-sm font-medium text-ink hover:text-brand"
                >
                  {copy.nav.opportunities}
                </Link>
              </li>
              {currentUser && savedResult ? (
                <li>
                  <Link
                    href="/result"
                    className="inline-flex min-h-[44px] items-center text-sm font-medium text-ink hover:text-brand"
                  >
                    {copy.nav.myResult}
                  </Link>
                </li>
              ) : (
                <li>
                  <Link
                    href="/auth"
                    className="inline-flex min-h-[44px] items-center text-sm font-medium text-ink hover:text-brand"
                  >
                    {copy.nav.signIn}
                  </Link>
                </li>
              )}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-ink-muted">
              {copy.footer.tracksHeading}
            </h2>
            <ul className="mt-3 flex flex-col gap-2 text-sm text-ink-muted">
              {PARENT_CLUSTER_ORDER.map((clusterId, idx) => (
                <li key={clusterId} className="flex items-baseline gap-2.5">
                  <span className="font-mono text-xs text-accent">
                    0{idx + 1}
                  </span>
                  <span>{PARENT_CLUSTER_LABELS[clusterId][locale]}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-hairline pt-6 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>{copy.footer.copyright}</p>
          <div className="flex items-center gap-5">
            <span className="font-mono">{copy.brandTagline}</span>
            <Link
              href="/admin"
              className="underline decoration-border-control underline-offset-4 hover:text-brand"
            >
              {copy.nav.admin}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
