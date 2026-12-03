"use client";

import React, { useEffect, useState } from "react";
import { useApp } from "@/context/AppContext";
import { t } from "@/data/i18n";
import { PARENT_CLUSTER_LABELS, PARENT_CLUSTER_ORDER } from "@/data/trees";
import { isDeadlineClosed } from "@/lib/storage";
import type {
  OpportunityCategory,
  OpportunityListing,
  TrackId,
} from "@/types/legit";

const EMPTY_FORM = {
  id: undefined as string | undefined,
  titleId: "",
  titleEn: "",
  summaryId: "",
  summaryEn: "",
  organizer: "",
  category: "competition" as OpportunityCategory,
  deadline: "2027-02-15",
  sourceHandle: "@",
  registrationUrl: "https://",
  tracks: ["advokat"] as TrackId[],
  isArchived: false,
};

function isValidHttpUrl(raw: string): boolean {
  try {
    const parsed = new URL(raw);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export default function AdminPage() {
  const {
    hydrated,
    locale,
    todayDate,
    currentUser,
    opportunities,
    loginStudent,
    logoutStudent,
    refreshOpportunities,
    upsertOpportunity,
    toggleArchiveOpportunity,
  } = useApp();
  const copy = t(locale);

  const isAdmin = currentUser?.role === "admin";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [signingIn, setSigningIn] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);

  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [togglingId, setTogglingId] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  useEffect(() => {
    if (hydrated && isAdmin) {
      void refreshOpportunities(true);
    }
  }, [hydrated, isAdmin, refreshOpportunities]);

  const handleCuratorSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    if (signingIn) return;
    setLoginError(null);
    setSigningIn(true);

    try {
      const res = await loginStudent(email, password);
      if (!res.ok || !res.data || res.data.role !== "admin") {
        setLoginError(copy.admin.invalidLoginError);
        return;
      }
      setEmail("");
      setPassword("");
      await refreshOpportunities(true);
    } finally {
      setSigningIn(false);
    }
  };

  const handleTrackToggle = (trackId: TrackId) => {
    setForm((prev) => {
      const exists = prev.tracks.includes(trackId);
      const nextTracks = exists
        ? prev.tracks.filter((tItem) => tItem !== trackId)
        : [...prev.tracks, trackId];
      return { ...prev, tracks: nextTracks };
    });
  };

  const handleEdit = (item: OpportunityListing) => {
    setSavedNotice(null);
    setFormError(null);
    setForm({
      id: item.id,
      titleId: item.title.id,
      titleEn: item.title.en,
      summaryId: item.summary.id,
      summaryEn: item.summary.en,
      organizer: item.organizer,
      category: item.category,
      deadline: item.deadline,
      sourceHandle: item.sourceHandle,
      registrationUrl: item.registrationUrl,
      tracks: item.tracks,
      isArchived: item.isArchived,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (saving) return;
    setFormError(null);
    setSavedNotice(null);

    const trimmedUrl = form.registrationUrl.trim();
    if (
      !form.titleId.trim() ||
      !form.titleEn.trim() ||
      !form.summaryId.trim() ||
      !form.summaryEn.trim() ||
      !form.organizer.trim() ||
      !form.deadline.trim() ||
      !isValidHttpUrl(trimmedUrl) ||
      form.tracks.length === 0
    ) {
      setFormError(copy.admin.validationErr);
      return;
    }

    setSaving(true);
    try {
      const res = await upsertOpportunity({
        id: form.id,
        title: { id: form.titleId.trim(), en: form.titleEn.trim() },
        summary: { id: form.summaryId.trim(), en: form.summaryEn.trim() },
        organizer: form.organizer.trim(),
        category: form.category,
        tracks: form.tracks,
        deadline: form.deadline,
        sourceType: "instagram",
        sourceHandle: form.sourceHandle.trim() || "@legit.curated.id",
        registrationUrl: trimmedUrl,
        isArchived: form.isArchived,
      });

      if (!res.ok) {
        setFormError(
          res.message ||
            (locale === "id"
              ? "Gagal menyimpan peluang. Periksa akses akun kurator."
              : "Failed to save listing. Check curator permissions.")
        );
        return;
      }

      setForm(EMPTY_FORM);
      setSavedNotice(copy.admin.savedNotice);
    } finally {
      setSaving(false);
    }
  };

  const handleToggleArchive = async (id: string) => {
    setTogglingId(id);
    setFormError(null);
    try {
      const res = await toggleArchiveOpportunity(id);
      if (!res.ok) {
        setFormError(
          res.message ||
            (locale === "id"
              ? "Gagal memperbarui status arsip."
              : "Failed to update archive status.")
        );
      }
    } finally {
      setTogglingId(null);
    }
  };

  if (!hydrated) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16">
        <div className="rounded-[12px] border border-border-control bg-surface p-8 text-sm text-ink-muted">
          {copy.opportunities.loading}
        </div>
      </div>
    );
  }

  if (currentUser && !isAdmin) {
    return (
      <div className="mx-auto max-w-md px-4 py-14 sm:px-6">
        <div className="rounded-[12px] border border-border-control bg-surface p-6 sm:p-8">
          <h1
            className="text-2xl font-medium text-ink sm:text-3xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {copy.admin.accessDeniedTitle}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted">
            {copy.admin.accessDeniedBody}
          </p>
          <p className="mt-4 rounded-[8px] border border-hairline bg-paper px-3.5 py-2.5 text-xs text-ink-muted">
            {currentUser.email}
          </p>
          <button
            type="button"
            onClick={() => void logoutStudent()}
            className="mt-5 min-h-[48px] w-full rounded-[8px] bg-brand px-5 text-sm font-semibold text-surface transition-colors hover:bg-brand-hover"
          >
            {copy.nav.signOut}
          </button>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="mx-auto max-w-md px-4 py-14 sm:px-6">
        <div className="rounded-[12px] border border-border-control bg-surface p-6 sm:p-8">
          <h1
            className="text-2xl font-medium text-ink sm:text-3xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {copy.admin.gateTitle}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">
            {copy.admin.gateDesc}
          </p>

          {loginError && (
            <div
              role="alert"
              className="mt-4 rounded-[8px] border border-accent bg-accent-wash px-4 py-2.5 text-sm font-medium text-accent"
            >
              {loginError}
            </div>
          )}

          <form
            onSubmit={handleCuratorSignIn}
            className="mt-6 flex flex-col gap-4"
          >
            <div>
              <label
                htmlFor="admin-email"
                className="block text-sm font-medium text-ink"
              >
                {copy.admin.emailLabel}
              </label>
              <input
                id="admin-email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={copy.admin.emailPlaceholder}
                className="mt-1.5 min-h-[48px] w-full rounded-[6px] border border-border-control bg-paper px-3.5 text-sm text-ink placeholder:text-ink-muted/75 focus:border-brand focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-sm font-medium text-ink"
              >
                {copy.admin.passwordLabel}
              </label>
              <input
                id="admin-password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={copy.admin.passwordPlaceholder}
                className="mt-1.5 min-h-[48px] w-full rounded-[6px] border border-border-control bg-paper px-3.5 text-sm text-ink placeholder:text-ink-muted/75 focus:border-brand focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={signingIn}
              className="mt-1 min-h-[48px] w-full rounded-[8px] bg-brand px-5 text-sm font-semibold text-surface transition-colors hover:bg-brand-hover disabled:opacity-60"
            >
              {signingIn ? copy.auth.submitting : copy.admin.signInCta}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 md:py-16">
      <div className="flex flex-col justify-between gap-4 border-b border-hairline pb-6 sm:flex-row sm:items-end">
        <div>
          <h1
            className="text-3xl font-medium text-ink sm:text-4xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {copy.admin.heading}
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-ink-muted">
            {copy.admin.subtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={() => void logoutStudent()}
          className="inline-flex min-h-[44px] items-center justify-center rounded-[8px] border border-border-control bg-surface px-4 text-xs font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
        >
          {copy.admin.signOutCta}
        </button>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Form */}
        <div className="lg:col-span-5">
          <div className="rounded-[12px] border border-border-control bg-surface p-5 sm:p-6">
            <h2
              className="text-2xl font-medium text-ink"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {form.id ? copy.admin.formTitleEdit : copy.admin.formTitleNew}
            </h2>

            {formError && (
              <div
                role="alert"
                className="mt-4 rounded-[8px] border border-accent bg-accent-wash px-4 py-2.5 text-sm font-medium text-accent"
              >
                {formError}
              </div>
            )}

            {savedNotice && (
              <div
                role="status"
                className="mt-4 rounded-[8px] border border-brand bg-foliage-wash px-4 py-2.5 text-sm font-medium text-brand"
              >
                {savedNotice}
              </div>
            )}

            <form onSubmit={handleSave} className="mt-5 flex flex-col gap-4">
              <div>
                <label
                  htmlFor="adm-title-id"
                  className="block text-sm font-medium text-ink"
                >
                  {copy.admin.titleIdLabel}
                </label>
                <input
                  id="adm-title-id"
                  type="text"
                  required
                  value={form.titleId}
                  onChange={(e) =>
                    setForm({ ...form, titleId: e.target.value })
                  }
                  className="mt-1 min-h-[44px] w-full rounded-[6px] border border-border-control bg-paper px-3 text-sm text-ink focus:border-brand focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="adm-title-en"
                  className="block text-sm font-medium text-ink"
                >
                  {copy.admin.titleEnLabel}
                </label>
                <input
                  id="adm-title-en"
                  type="text"
                  required
                  value={form.titleEn}
                  onChange={(e) =>
                    setForm({ ...form, titleEn: e.target.value })
                  }
                  className="mt-1 min-h-[44px] w-full rounded-[6px] border border-border-control bg-paper px-3 text-sm text-ink focus:border-brand focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="adm-sum-id"
                  className="block text-sm font-medium text-ink"
                >
                  {copy.admin.summaryIdLabel}
                </label>
                <textarea
                  id="adm-sum-id"
                  rows={2}
                  required
                  value={form.summaryId}
                  onChange={(e) =>
                    setForm({ ...form, summaryId: e.target.value })
                  }
                  className="mt-1 w-full rounded-[6px] border border-border-control bg-paper p-3 text-sm text-ink focus:border-brand focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="adm-sum-en"
                  className="block text-sm font-medium text-ink"
                >
                  {copy.admin.summaryEnLabel}
                </label>
                <textarea
                  id="adm-sum-en"
                  rows={2}
                  required
                  value={form.summaryEn}
                  onChange={(e) =>
                    setForm({ ...form, summaryEn: e.target.value })
                  }
                  className="mt-1 w-full rounded-[6px] border border-border-control bg-paper p-3 text-sm text-ink focus:border-brand focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="adm-org"
                    className="block text-sm font-medium text-ink"
                  >
                    {copy.admin.organizerLabel}
                  </label>
                  <input
                    id="adm-org"
                    type="text"
                    required
                    value={form.organizer}
                    onChange={(e) =>
                      setForm({ ...form, organizer: e.target.value })
                    }
                    className="mt-1 min-h-[44px] w-full rounded-[6px] border border-border-control bg-paper px-3 text-sm text-ink focus:border-brand focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="adm-cat"
                    className="block text-sm font-medium text-ink"
                  >
                    {copy.admin.categoryLabel}
                  </label>
                  <select
                    id="adm-cat"
                    value={form.category}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        category: e.target.value as OpportunityCategory,
                      })
                    }
                    className="mt-1 min-h-[44px] w-full rounded-[6px] border border-border-control bg-paper px-3 text-sm text-ink focus:border-brand focus:outline-none"
                  >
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
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="adm-deadline"
                    className="block text-sm font-medium text-ink"
                  >
                    {copy.admin.deadlineLabel}
                  </label>
                  <input
                    id="adm-deadline"
                    type="date"
                    required
                    value={form.deadline}
                    onChange={(e) =>
                      setForm({ ...form, deadline: e.target.value })
                    }
                    className="mt-1 min-h-[44px] w-full rounded-[6px] border border-border-control bg-paper px-3 text-sm text-ink focus:border-brand focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="adm-handle"
                    className="block text-sm font-medium text-ink"
                  >
                    {copy.admin.sourceHandleLabel}
                  </label>
                  <input
                    id="adm-handle"
                    type="text"
                    value={form.sourceHandle}
                    onChange={(e) =>
                      setForm({ ...form, sourceHandle: e.target.value })
                    }
                    className="mt-1 min-h-[44px] w-full rounded-[6px] border border-border-control bg-paper px-3 text-sm text-ink focus:border-brand focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="adm-url"
                  className="block text-sm font-medium text-ink"
                >
                  {copy.admin.urlLabel}
                </label>
                <input
                  id="adm-url"
                  type="url"
                  required
                  value={form.registrationUrl}
                  onChange={(e) =>
                    setForm({ ...form, registrationUrl: e.target.value })
                  }
                  className="mt-1 min-h-[44px] w-full rounded-[6px] border border-border-control bg-paper px-3 text-sm text-ink focus:border-brand focus:outline-none"
                />
              </div>

              <fieldset>
                <legend className="text-sm font-medium text-ink">
                  {copy.admin.tracksLabel}
                </legend>
                <div className="mt-2 flex flex-col gap-2">
                  {PARENT_CLUSTER_ORDER.map((clusterId) => {
                    const checked = form.tracks.includes(clusterId);
                    return (
                      <label
                        key={clusterId}
                        htmlFor={`adm-track-${clusterId}`}
                        className="flex min-h-[44px] cursor-pointer items-center gap-2.5 rounded-[6px] border border-border-control bg-paper px-3 text-sm text-ink"
                      >
                        <input
                          id={`adm-track-${clusterId}`}
                          type="checkbox"
                          checked={checked}
                          onChange={() => handleTrackToggle(clusterId)}
                          className="h-4 w-4 accent-brand"
                        />
                        <span>{PARENT_CLUSTER_LABELS[clusterId][locale]}</span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              <div className="mt-2 flex flex-wrap gap-3">
                <button
                  type="submit"
                  disabled={saving}
                  className="min-h-[48px] flex-1 rounded-[8px] bg-brand px-5 text-sm font-semibold text-surface transition-colors hover:bg-brand-hover disabled:opacity-60"
                >
                  {saving
                    ? copy.auth.submitting
                    : form.id
                      ? copy.admin.saveEditCta
                      : copy.admin.saveNewCta}
                </button>
                {form.id && (
                  <button
                    type="button"
                    onClick={() => setForm(EMPTY_FORM)}
                    className="min-h-[48px] rounded-[8px] border border-border-control bg-surface px-4 text-sm font-medium text-ink hover:border-brand hover:text-brand"
                  >
                    {copy.admin.cancelEditCta}
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>

        {/* Listings Cards */}
        <div className="lg:col-span-7">
          <h2
            className="text-2xl font-medium text-ink"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {copy.admin.listTitle}{" "}
            <span className="font-mono text-lg tabular-nums text-ink-muted">
              ({opportunities.length})
            </span>
          </h2>

          <div className="mt-4 flex flex-col gap-4">
            {opportunities.map((item) => {
              const closed = isDeadlineClosed(item.deadline, todayDate);
              return (
                <div
                  key={item.id}
                  className="rounded-[12px] border border-border-control bg-surface p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-brand">
                      {copy.opportunities.categories[item.category]}
                    </span>
                    <div className="flex flex-wrap gap-2">
                      <span
                        className={`rounded-[6px] border px-2 py-0.5 text-xs font-medium ${
                          item.isArchived
                            ? "border-accent bg-accent-wash text-accent"
                            : "border-brand bg-foliage-wash text-brand"
                        }`}
                      >
                        {item.isArchived
                          ? copy.admin.archivedBadge
                          : copy.admin.activeBadge}
                      </span>
                      {closed && (
                        <span className="rounded-[6px] border border-border-control bg-paper px-2 py-0.5 text-xs font-medium text-ink-muted">
                          {copy.admin.expiredBadge}
                        </span>
                      )}
                    </div>
                  </div>

                  <h3 className="mt-2 text-base font-semibold text-ink">
                    {item.title[locale]}
                  </h3>
                  <p className="mt-1 text-xs text-ink-muted">
                    {item.organizer} · {copy.homeFeed.deadlineLabel}:{" "}
                    <span className="font-mono tabular-nums">
                      {item.deadline}
                    </span>{" "}
                    · {item.sourceHandle}
                  </p>

                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {item.tracks.map((tid) => (
                      <span
                        key={tid}
                        className="rounded-[6px] border border-hairline-strong bg-paper px-2 py-0.5 text-xs text-ink"
                      >
                        {PARENT_CLUSTER_LABELS[tid]?.[locale]}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2 border-t border-hairline pt-3">
                    <button
                      type="button"
                      onClick={() => handleEdit(item)}
                      className="min-h-[44px] rounded-[8px] border border-border-control bg-surface px-4 text-xs font-semibold text-ink transition-colors hover:border-brand hover:text-brand"
                    >
                      {copy.admin.editBtn}
                    </button>
                    <button
                      type="button"
                      disabled={togglingId === item.id}
                      onClick={() => void handleToggleArchive(item.id)}
                      className="min-h-[44px] rounded-[8px] border border-border-control bg-surface px-4 text-xs font-semibold text-accent transition-colors hover:border-accent disabled:opacity-60"
                    >
                      {item.isArchived
                        ? copy.admin.unarchiveBtn
                        : copy.admin.archiveBtn}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
