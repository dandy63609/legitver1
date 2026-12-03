"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import React, { Suspense, useState } from "react";
import { useApp } from "@/context/AppContext";
import { t } from "@/data/i18n";

function AuthFormInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextRaw = searchParams.get("next");
  const safeNext =
    nextRaw && nextRaw.startsWith("/") && !nextRaw.startsWith("//")
      ? nextRaw
      : "/quiz";

  const {
    hydrated,
    locale,
    isCloudMode,
    currentUser,
    registerStudent,
    loginStudent,
    logoutStudent,
  } = useApp();
  const copy = t(locale);

  const [mode, setMode] = useState<"signup" | "login">("signup");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [university, setUniversity] = useState("");
  const [backgroundIdx, setBackgroundIdx] = useState(0);
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const mapErrorCode = (code?: string) => {
    switch (code) {
      case "missing_fields":
        return copy.auth.errorMissingFields;
      case "weak_password":
        return copy.auth.errorPasswordLength;
      case "email_taken":
        return copy.auth.errorEmailTaken;
      case "invalid_credentials":
        return copy.auth.errorInvalidCreds;
      default:
        return copy.auth.errorNetwork;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setError(null);
    setSubmitting(true);

    try {
      if (mode === "signup") {
        const res = await registerStudent({
          name,
          email,
          university,
          semester:
            copy.auth.backgroundOptions[backgroundIdx] ??
            copy.auth.backgroundOptions[0],
          password,
        });
        if (!res.ok) {
          setError(mapErrorCode(res.code));
          return;
        }
        router.push(safeNext);
        return;
      }

      const res = await loginStudent(email, password);
      if (!res.ok) {
        setError(mapErrorCode(res.code));
        return;
      }
      router.push(safeNext);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-lg px-4 py-10 sm:px-6 md:py-16">
      <div className="rounded-[12px] border border-border-control bg-surface p-6 sm:p-8">
        <div className="flex justify-center border-b border-hairline pb-5">
          <Image
            src="/images/legit-logo.png"
            alt="Legit"
            width={92}
            height={125}
            className="h-20 w-auto object-contain"
          />
        </div>

        {hydrated && currentUser && (
          <div className="mt-5 flex flex-col gap-3 rounded-[8px] border border-border-control bg-foliage-wash p-4 text-sm text-ink">
            <p className="font-medium">
              {locale === "id"
                ? `Kamu sudah masuk sebagai ${currentUser.name} (${currentUser.email}).`
                : `You are signed in as ${currentUser.name} (${currentUser.email}).`}
            </p>
            <div className="flex flex-wrap gap-2">
              <Link
                href={safeNext}
                className="inline-flex min-h-[44px] items-center justify-center rounded-[8px] bg-brand px-4 text-xs font-semibold text-surface transition-colors hover:bg-brand-hover"
              >
                {locale === "id" ? "Lanjutkan" : "Continue"}
              </Link>
              <button
                type="button"
                onClick={() => void logoutStudent()}
                className="inline-flex min-h-[44px] items-center justify-center rounded-[8px] border border-border-control bg-surface px-4 text-xs font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
              >
                {copy.nav.signOut}
              </button>
            </div>
          </div>
        )}

        <div
          role="tablist"
          aria-label={locale === "id" ? "Mode autentikasi" : "Authentication mode"}
          className="mt-6 grid grid-cols-2 overflow-hidden rounded-[8px] border border-border-control bg-paper"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === "signup"}
            onClick={() => {
              setMode("signup");
              setError(null);
            }}
            className={`min-h-[48px] text-sm font-semibold transition-colors ${
              mode === "signup"
                ? "bg-brand text-surface"
                : "text-ink-muted hover:text-ink"
            }`}
          >
            {copy.auth.signUpTab}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "login"}
            onClick={() => {
              setMode("login");
              setError(null);
            }}
            className={`min-h-[48px] border-l border-border-control text-sm font-semibold transition-colors ${
              mode === "login"
                ? "bg-brand text-surface"
                : "text-ink-muted hover:text-ink"
            }`}
          >
            {copy.auth.loginTab}
          </button>
        </div>

        <h1
          className="mt-6 text-2xl font-medium tracking-tight text-ink sm:text-3xl"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {mode === "signup" ? copy.auth.titleSignUp : copy.auth.titleLogin}
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-ink-muted">
          {copy.auth.subtitle}
        </p>

        {error && (
          <div
            role="alert"
            className="mt-4 rounded-[8px] border border-accent bg-accent-wash px-4 py-3 text-sm font-medium text-accent"
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
          {mode === "signup" && (
            <div>
              <label
                htmlFor="auth-name"
                className="block text-sm font-medium text-ink"
              >
                {copy.auth.nameLabel}
              </label>
              <input
                id="auth-name"
                type="text"
                autoComplete="name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={copy.auth.namePlaceholder}
                className="mt-1.5 min-h-[48px] w-full rounded-[6px] border border-border-control bg-paper px-3.5 text-sm text-ink placeholder:text-ink-muted/75 focus:border-brand focus:outline-none"
              />
            </div>
          )}

          <div>
            <label
              htmlFor="auth-email"
              className="block text-sm font-medium text-ink"
            >
              {copy.auth.emailLabel}
            </label>
            <input
              id="auth-email"
              type="email"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={copy.auth.emailPlaceholder}
              className="mt-1.5 min-h-[48px] w-full rounded-[6px] border border-border-control bg-paper px-3.5 text-sm text-ink placeholder:text-ink-muted/75 focus:border-brand focus:outline-none"
            />
          </div>

          {mode === "signup" && (
            <div className="flex flex-col gap-4">
              <div>
                <label
                  htmlFor="auth-background"
                  className="block text-sm font-medium text-ink"
                >
                  {copy.auth.backgroundLabel}
                </label>
                <select
                  id="auth-background"
                  value={backgroundIdx}
                  onChange={(e) => setBackgroundIdx(Number(e.target.value))}
                  className="mt-1.5 min-h-[48px] w-full rounded-[6px] border border-border-control bg-paper px-3 text-sm text-ink focus:border-brand focus:outline-none"
                >
                  {copy.auth.backgroundOptions.map((option, idx) => (
                    <option key={option} value={idx}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="auth-university"
                  className="block text-sm font-medium text-ink"
                >
                  {copy.auth.universityLabel}
                </label>
                <input
                  id="auth-university"
                  type="text"
                  autoComplete="organization"
                  value={university}
                  onChange={(e) => setUniversity(e.target.value)}
                  placeholder={copy.auth.universityPlaceholder}
                  className="mt-1.5 min-h-[48px] w-full rounded-[6px] border border-border-control bg-paper px-3.5 text-sm text-ink placeholder:text-ink-muted/75 focus:border-brand focus:outline-none"
                />
              </div>
            </div>
          )}

          <div>
            <label
              htmlFor="auth-password"
              className="block text-sm font-medium text-ink"
            >
              {copy.auth.passwordLabel}
            </label>
            <input
              id="auth-password"
              type="password"
              autoComplete={
                mode === "signup" ? "new-password" : "current-password"
              }
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={copy.auth.passwordPlaceholder}
              className="mt-1.5 min-h-[48px] w-full rounded-[6px] border border-border-control bg-paper px-3.5 text-sm text-ink placeholder:text-ink-muted/75 focus:border-brand focus:outline-none"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="mt-2 min-h-[48px] w-full rounded-[8px] bg-brand px-6 text-sm font-semibold text-surface transition-colors hover:bg-brand-hover disabled:opacity-60"
          >
            {submitting
              ? copy.auth.submitting
              : mode === "signup"
                ? copy.auth.submitSignUp
                : copy.auth.submitLogin}
          </button>
        </form>

        <p className="mt-5 border-t border-hairline pt-4 text-xs leading-relaxed text-ink-muted">
          {isCloudMode ? copy.auth.cloudNote : copy.auth.localNote}
        </p>
      </div>
    </div>
  );
}

export default function AuthPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-lg px-4 py-16">
          <div className="rounded-[12px] border border-border-control bg-surface p-8 text-sm text-ink-muted">
            Loading...
          </div>
        </div>
      }
    >
      <AuthFormInner />
    </Suspense>
  );
}
