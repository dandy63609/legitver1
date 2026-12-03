"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useEffect, useRef, useState } from "react";
import { ScrambleText } from "@/components/ScrambleText";
import { useApp } from "@/context/AppContext";
import { t } from "@/data/i18n";

type Rgb = readonly [number, number, number];

const RGB_PAPER: Rgb = [245, 239, 234]; // #f5efea
const RGB_FOREST_BAR: Rgb = [15, 61, 38]; // #0f3d26
const RGB_FOREST_DEEP: Rgb = [6, 24, 15]; // #06180f
const RGB_SURFACE: Rgb = [255, 255, 255]; // #ffffff
const RGB_INK: Rgb = [22, 26, 23]; // #161a17
const RGB_INK_MUTED: Rgb = [50, 61, 54]; // #323d36
const RGB_BRAND: Rgb = [15, 61, 38]; // #0f3d26
const RGB_BLUSH: Rgb = [247, 222, 216]; // #f7ded8
const RGB_HAIRLINE: Rgb = [215, 207, 199]; // #d7cfc7
const RGB_BORDER_CTRL: Rgb = [107, 100, 94]; // #6b645e
const RGB_DARK_RULE: Rgb = [184, 208, 194]; // #b8d0c2
const RGB_PILL_DARK_BG: Rgb = [10, 43, 27]; // #0a2b1b

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const tVal = clamp01((x - edge0) / (edge1 - edge0));
  return tVal * tVal * (3 - 2 * tVal);
}

function mixRgb(a: Rgb, b: Rgb, p: number, alpha?: number): string {
  const r = Math.round(a[0] + (b[0] - a[0]) * p);
  const g = Math.round(a[1] + (b[1] - a[1]) * p);
  const bl = Math.round(a[2] + (b[2] - a[2]) * p);
  if (alpha === undefined) return `rgb(${r}, ${g}, ${bl})`;
  return `rgba(${r}, ${g}, ${bl}, ${alpha.toFixed(3)})`;
}

export function Navbar() {
  const pathname = usePathname();
  const { locale, setLocale, currentUser, savedResult, logoutStudent } =
    useApp();
  const copy = t(locale);
  const headerRef = useRef<HTMLElement | null>(null);
  const [menuOpenForPath, setMenuOpenForPath] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [isDarkDrawer, setIsDarkDrawer] = useState(false);

  const menuOpen = menuOpenForPath === pathname;
  const isHome = pathname === "/";
  const isQuiz = pathname === "/quiz";

  useEffect(() => {
    const applyProgress = (rawP: number) => {
      const p = clamp01(rawP);
      const isScrolled = window.scrollY > 40;
      setScrolled(isScrolled);
      setIsDarkDrawer((prev) => {
        const next = p >= 0.5;
        return prev === next ? prev : next;
      });

      const el = headerRef.current;
      if (!el) return;

      el.dataset.darkProgress = p.toFixed(3);
      el.dataset.theme = p >= 0.5 ? "dark" : "light";

      // Continuous 0 -> 1 interpolated colors scrubbed in 1:1 lockstep with page atmosphere
      el.style.setProperty("--nav-brand", mixRgb(RGB_BRAND, RGB_SURFACE, p));
      el.style.setProperty("--nav-ink", mixRgb(RGB_INK, RGB_SURFACE, p));
      el.style.setProperty("--nav-muted", mixRgb(RGB_INK_MUTED, RGB_BLUSH, p));
      el.style.setProperty("--nav-cta", mixRgb(RGB_BRAND, RGB_BLUSH, p));
      el.style.setProperty(
        "--nav-cta-underline",
        mixRgb(RGB_BRAND, RGB_BLUSH, p, 0.58)
      );
      el.style.setProperty(
        "--nav-slash",
        mixRgb(RGB_BORDER_CTRL, RGB_SURFACE, p, 0.55 - 0.15 * p)
      );

      // Emblem frosted circular seal fades in continuously with dark progress
      el.style.setProperty(
        "--nav-seal-bg",
        `rgba(250, 246, 242, ${(0.94 * p).toFixed(3)})`
      );
      el.style.setProperty(
        "--nav-seal-ring",
        `rgba(255, 255, 255, ${(0.28 * p).toFixed(3)})`
      );

      // Non-home desktop ID/EN pill & CTA button continuous blend
      el.style.setProperty(
        "--nav-pill-bg",
        mixRgb(RGB_SURFACE, RGB_PILL_DARK_BG, p)
      );
      el.style.setProperty(
        "--nav-pill-border",
        mixRgb(RGB_BORDER_CTRL, RGB_DARK_RULE, p, 1 - 0.42 * p)
      );
      el.style.setProperty(
        "--nav-pill-active-bg",
        mixRgb(RGB_BRAND, RGB_BLUSH, p)
      );
      el.style.setProperty(
        "--nav-pill-active-text",
        mixRgb(RGB_SURFACE, RGB_BRAND, p)
      );

      if (isHome) {
        if (menuOpen) {
          el.style.background = mixRgb(
            RGB_PAPER,
            RGB_FOREST_DEEP,
            p,
            0.92 + 0.04 * p
          );
          el.style.borderBottomColor = mixRgb(
            RGB_BRAND,
            RGB_SURFACE,
            p,
            0.14
          );
        } else if (isScrolled) {
          // Frameless top-edge feather (no hard box or bottom border): softly dissolves scrolling headlines behind the nav
          const featherStart = mixRgb(
            RGB_PAPER,
            RGB_FOREST_DEEP,
            p,
            0.84 + 0.08 * p
          );
          const featherMid = mixRgb(
            RGB_PAPER,
            RGB_FOREST_DEEP,
            p,
            0.46 + 0.10 * p
          );
          const featherEnd = mixRgb(RGB_PAPER, RGB_FOREST_DEEP, p, 0);
          el.style.background = `linear-gradient(to bottom, ${featherStart} 0%, ${featherMid} 58%, ${featherEnd} 100%)`;
          el.style.borderBottomColor = "transparent";
        } else {
          el.style.background = "transparent";
          el.style.borderBottomColor = "transparent";
        }
      } else {
        // Product routes: smooth continuous bar blend (Deep Forest over /result Ch.1 & /quiz breaks <-> Warm Paper)
        el.style.background = mixRgb(RGB_PAPER, RGB_FOREST_BAR, p);
        el.style.borderBottomColor = mixRgb(
          RGB_HAIRLINE,
          RGB_SURFACE,
          p,
          1 - 0.84 * p
        );
      }
    };

    const computeProgress = (overrideProgress?: number) => {
      if (typeof overrideProgress === "number" && Number.isFinite(overrideProgress)) {
        applyProgress(overrideProgress);
        return;
      }

      // 1. Explicit page-driven continuous progress (Home Band 2 <-> 3 <-> 4 <-> 5 .stage__shade)
      const rootProgressRaw = document.documentElement.dataset.navProgress;
      if (rootProgressRaw !== undefined) {
        const parsed = Number.parseFloat(rootProgressRaw);
        if (Number.isFinite(parsed)) {
          applyProgress(parsed);
          return;
        }
      }

      // 2. Continuous scroll-scrubbed overlap across any full-bleed [data-nav-surface="dark"] band on product routes
      const darkBands = document.querySelectorAll<HTMLElement>(
        '[data-nav-surface="dark"]'
      );
      let maxOverlap = 0;
      for (const band of darkBands) {
        const rect = band.getBoundingClientRect();
        // Smooth 110px crossfade zone at top & bottom boundaries of full-bleed dark bands
        const enteredTop = smoothstep(120, 10, rect.top);
        const beforeBottom = smoothstep(10, 120, rect.bottom);
        const overlap = enteredTop * beforeBottom;
        if (overlap > maxOverlap) maxOverlap = overlap;
      }
      applyProgress(maxOverlap);
    };

    const onScrollOrResize = () => computeProgress();
    const onCustomProgress = (e: Event) => {
      const detail = (e as CustomEvent<number>).detail;
      if (typeof detail === "number" && Number.isFinite(detail)) {
        computeProgress(detail);
      } else {
        computeProgress();
      }
    };

    computeProgress();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });
    window.addEventListener("legit:nav-progress", onCustomProgress);

    // Observe DOM swaps (e.g. entering/leaving /quiz Season Break or /result hydration)
    const mainEl = document.getElementById("main-content");
    const observer =
      !isHome && mainEl
        ? new MutationObserver(() => computeProgress())
        : null;
    observer?.observe(mainEl!, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["data-nav-surface"],
    });

    return () => {
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
      window.removeEventListener("legit:nav-progress", onCustomProgress);
      observer?.disconnect();
    };
  }, [pathname, isHome, menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpenForPath(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  // 1C cleanup: Admin removed from public student navbar (discreet Footer link + direct /admin URL)
  const navItems = [
    { href: "/quiz", label: copy.nav.questionnaire },
    { href: "/opportunities", label: copy.nav.opportunities },
    ...(currentUser && savedResult
      ? [{ href: "/result", label: copy.nav.myResult }]
      : []),
  ];

  const primaryCtaHref = !currentUser
    ? "/auth?next=/quiz"
    : savedResult
      ? "/result"
      : "/quiz";

  const primaryCtaLabel = !currentUser
    ? copy.nav.startShort
    : savedResult
      ? copy.nav.myResult
      : copy.nav.questionnaire;

  return (
    <>
      <header
        ref={headerRef}
        data-scrolled={scrolled ? "true" : "false"}
        data-theme={isDarkDrawer ? "dark" : "light"}
        data-dark-progress="0.000"
        className={`fixed inset-x-0 top-0 z-50 border-b border-transparent ${
          isQuiz ? "hidden sm:block" : ""
        } ${isHome && menuOpen ? "backdrop-blur-xl" : ""}`}
        style={
          {
            "--nav-brand": "var(--brand)",
            "--nav-ink": "var(--ink)",
            "--nav-muted": "var(--ink-muted)",
            "--nav-cta": "var(--brand)",
            "--nav-cta-underline": "rgba(15, 61, 38, 0.58)",
            "--nav-slash": "rgba(107, 100, 94, 0.55)",
            "--nav-seal-bg": "rgba(250, 246, 242, 0)",
            "--nav-seal-ring": "rgba(255, 255, 255, 0)",
            "--nav-pill-bg": "var(--surface)",
            "--nav-pill-border": "var(--border-control)",
            "--nav-pill-active-bg": "var(--brand)",
            "--nav-pill-active-text": "var(--surface)",
          } as React.CSSProperties
        }
      >
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 top-0 -z-10 h-[84px] transition-opacity duration-300 ${
            isHome && scrolled && !menuOpen
              ? "opacity-100 backdrop-blur-md"
              : "opacity-0"
          }`}
          style={{
            WebkitMaskImage:
              "linear-gradient(to bottom, rgba(0,0,0,1) 48%, rgba(0,0,0,0) 100%)",
            maskImage:
              "linear-gradient(to bottom, rgba(0,0,0,1) 48%, rgba(0,0,0,0) 100%)",
          }}
        />
        <div className="mx-auto grid h-[68px] max-w-[1200px] grid-cols-3 items-center px-4 sm:px-6">
          {/* Left: Legit Brand Mark */}
          <div className="flex items-center justify-start">
            <Link
              href="/"
              className="inline-flex min-h-[44px] items-center gap-2.5 py-1 transition-opacity hover:opacity-85"
              style={{ color: "var(--nav-ink)" }}
            >
              <span
                className="inline-flex items-center justify-center rounded-full p-0.5"
                style={{
                  backgroundColor: "var(--nav-seal-bg)",
                  boxShadow: "0 0 0 1px var(--nav-seal-ring)",
                }}
              >
                <Image
                  src="/images/legit-emblem.png"
                  alt=""
                  width={32}
                  height={32}
                  aria-hidden="true"
                  className="h-7 w-7 object-contain"
                />
              </span>
              <span
                className="text-2xl font-medium tracking-tight"
                style={{
                  fontFamily: "var(--font-display)",
                  color: "var(--nav-brand)",
                }}
              >
                {copy.brandName}
              </span>
            </Link>
          </div>

          {/* Center: Desktop Nav (collapses to menu toggle on home scroll; stays visible on app routes) */}
          <div className="flex items-center justify-center">
            <nav
              aria-label="Primary"
              className={`hidden items-center gap-2 transition-[opacity,transform] duration-300 md:flex ${
                isHome && scrolled
                  ? "pointer-events-none scale-95 opacity-0"
                  : "opacity-100"
              }`}
            >
              {navItems.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`inline-flex min-h-[44px] items-center px-3 text-sm font-medium transition-opacity hover:opacity-80 ${
                      active ? "underline decoration-2 underline-offset-4" : ""
                    }`}
                    style={{
                      color: active ? "var(--nav-brand)" : "var(--nav-muted)",
                      textDecorationColor: active
                        ? "var(--nav-cta)"
                        : undefined,
                    }}
                  >
                    {isHome ? (
                      <ScrambleText text={item.label} durationSec={0.45} />
                    ) : (
                      item.label
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Mobile labeled Menu button + Home desktop scrolled '=' trigger */}
            <button
              type="button"
              onClick={() =>
                setMenuOpenForPath((prev) =>
                  prev === pathname ? null : pathname
                )
              }
              aria-expanded={menuOpen}
              aria-controls="legit-nav-drawer"
              aria-label={menuOpen ? copy.nav.menuClose : copy.nav.menuOpen}
              className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[6px] px-3 text-sm font-semibold transition-[opacity,transform] duration-300 hover:opacity-80 ${
                isHome && scrolled
                  ? "md:absolute md:opacity-100"
                  : "md:pointer-events-none md:absolute md:scale-90 md:opacity-0"
              }`}
              style={{ color: "var(--nav-ink)" }}
            >
              {menuOpen ? (
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 20 20"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M4 4L16 16M16 4L4 16"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  />
                </svg>
              ) : (
                <span
                  aria-hidden="true"
                  className="flex flex-col items-center justify-center gap-1.5"
                >
                  <span className="block h-[1.5px] w-5 bg-current" />
                  <span className="block h-[1.5px] w-5 bg-current" />
                </span>
              )}
              <span className="md:hidden">{copy.nav.menuLabel}</span>
            </button>
          </div>

          {/* Right: Language toggle + Account / CTA */}
          <div className="flex items-center justify-end gap-3">
            {!isHome && (
              <div
                role="group"
                aria-label="Language"
                className="hidden items-center rounded-[6px] border font-mono text-xs md:inline-flex"
                style={{
                  borderColor: "var(--nav-pill-border)",
                  backgroundColor: "var(--nav-pill-bg)",
                }}
              >
                <button
                  type="button"
                  onClick={() => setLocale("id")}
                  aria-pressed={locale === "id"}
                  className="min-h-[36px] rounded-l-[5px] px-2.5 transition-opacity hover:opacity-85"
                  style={
                    locale === "id"
                      ? {
                          backgroundColor: "var(--nav-pill-active-bg)",
                          color: "var(--nav-pill-active-text)",
                        }
                      : { color: "var(--nav-muted)" }
                  }
                >
                  ID
                </button>
                <button
                  type="button"
                  onClick={() => setLocale("en")}
                  aria-pressed={locale === "en"}
                  className="min-h-[36px] rounded-r-[5px] border-l px-2.5 transition-opacity hover:opacity-85"
                  style={
                    locale === "en"
                      ? {
                          borderLeftColor: "var(--nav-pill-border)",
                          backgroundColor: "var(--nav-pill-active-bg)",
                          color: "var(--nav-pill-active-text)",
                        }
                      : {
                          borderLeftColor: "var(--nav-pill-border)",
                          color: "var(--nav-muted)",
                        }
                  }
                >
                  EN
                </button>
              </div>
            )}

            {currentUser ? (
              <div className="hidden items-center gap-3 md:flex">
                <Link
                  href="/result"
                  className="inline-flex min-h-[44px] items-center text-sm font-semibold transition-opacity hover:opacity-80"
                  style={{ color: "var(--nav-ink)" }}
                >
                  {currentUser.name.split(" ")[0]}
                </Link>
                <button
                  type="button"
                  onClick={() => void logoutStudent()}
                  className="inline-flex min-h-[44px] items-center text-xs font-semibold transition-opacity hover:opacity-80"
                  style={{ color: "var(--nav-muted)" }}
                >
                  {copy.nav.signOut}
                </button>
              </div>
            ) : (
              <Link
                href={primaryCtaHref}
                className={`hidden min-h-[44px] items-center text-sm font-semibold transition-opacity hover:opacity-85 md:inline-flex ${
                  isHome
                    ? "underline underline-offset-4"
                    : "rounded-[8px] px-4"
                }`}
                style={
                  isHome
                    ? {
                        color: "var(--nav-cta)",
                        textDecorationColor: "var(--nav-cta-underline)",
                      }
                    : {
                        backgroundColor: "var(--nav-pill-active-bg)",
                        color: "var(--nav-pill-active-text)",
                      }
                }
              >
                {primaryCtaLabel}
              </Link>
            )}

            {/* Compact ID / EN switch on mobile */}
            <div
              role="group"
              aria-label="Language"
              className="inline-flex items-center font-mono text-xs md:hidden"
            >
              <button
                type="button"
                onClick={() => setLocale("id")}
                aria-pressed={locale === "id"}
                className={`min-h-[44px] min-w-[36px] px-1.5 ${
                  locale === "id" ? "font-semibold" : ""
                }`}
                style={{
                  color:
                    locale === "id" ? "var(--nav-brand)" : "var(--nav-muted)",
                }}
              >
                ID
              </button>
              <span style={{ color: "var(--nav-slash)" }}>/</span>
              <button
                type="button"
                onClick={() => setLocale("en")}
                aria-pressed={locale === "en"}
                className={`min-h-[44px] min-w-[36px] px-1.5 ${
                  locale === "en" ? "font-semibold" : ""
                }`}
                style={{
                  color:
                    locale === "en" ? "var(--nav-brand)" : "var(--nav-muted)",
                }}
              >
                EN
              </button>
            </div>
          </div>
        </div>

        {/* Navigation Drawer */}
        {menuOpen && (
          <nav
            id="legit-nav-drawer"
            data-lenis-prevent
            aria-label="Navigation menu"
            className={`border-t px-4 py-5 transition-colors duration-300 sm:px-6 ${
              isDarkDrawer
                ? "border-white/14 bg-[#071D12]/96 text-surface backdrop-blur-xl"
                : "border-hairline bg-paper text-ink"
            }`}
          >
            <div className="mx-auto flex max-w-[1200px] flex-col gap-4">
              <div
                className={`flex flex-col divide-y ${
                  isDarkDrawer ? "divide-white/12" : "divide-hairline"
                }`}
              >
                {navItems.map((item) => {
                  const active = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMenuOpenForPath(null)}
                      className={`flex min-h-[48px] items-center justify-between py-2 text-lg transition-colors ${
                        isDarkDrawer
                          ? active
                            ? "font-semibold text-brand-ink-muted"
                            : "text-surface hover:text-brand-ink-muted"
                          : active
                            ? "font-semibold text-brand"
                            : "text-ink hover:text-brand"
                      }`}
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </div>

              <div
                className={`flex flex-wrap items-center justify-between gap-3 border-t pt-4 ${
                  isDarkDrawer ? "border-white/12" : "border-hairline"
                }`}
              >
                <div
                  role="group"
                  aria-label="Language"
                  className={`inline-flex items-center rounded-[6px] border font-mono text-xs ${
                    isDarkDrawer
                      ? "border-dark-rule/50 bg-[#0A2B1B]"
                      : "border-border-control bg-surface"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setLocale("id")}
                    aria-pressed={locale === "id"}
                    className={`min-h-[44px] min-w-[44px] rounded-l-[5px] px-3 transition-colors ${
                      locale === "id"
                        ? isDarkDrawer
                          ? "bg-brand-ink-muted text-brand"
                          : "bg-brand text-surface"
                        : isDarkDrawer
                          ? "text-brand-ink-muted hover:text-surface"
                          : "text-ink-muted hover:text-ink"
                    }`}
                  >
                    ID
                  </button>
                  <button
                    type="button"
                    onClick={() => setLocale("en")}
                    aria-pressed={locale === "en"}
                    className={`min-h-[44px] min-w-[44px] rounded-r-[5px] border-l px-3 transition-colors ${
                      isDarkDrawer
                        ? "border-dark-rule/50"
                        : "border-border-control"
                    } ${
                      locale === "en"
                        ? isDarkDrawer
                          ? "bg-brand-ink-muted text-brand"
                          : "bg-brand text-surface"
                        : isDarkDrawer
                          ? "text-brand-ink-muted hover:text-surface"
                          : "text-ink-muted hover:text-ink"
                    }`}
                  >
                    EN
                  </button>
                </div>

                {currentUser ? (
                  <div className="flex items-center gap-3">
                    <span
                      className={`text-sm font-medium ${
                        isDarkDrawer ? "text-surface" : "text-ink"
                      }`}
                    >
                      {currentUser.name}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        void logoutStudent();
                        setMenuOpenForPath(null);
                      }}
                      className={`min-h-[44px] rounded-[8px] border-[1.5px] px-4 text-xs font-semibold transition-colors ${
                        isDarkDrawer
                          ? "border-dark-rule/60 bg-[#0A2B1B] text-brand-ink-muted hover:border-surface hover:text-surface"
                          : "border-border-control bg-surface text-accent hover:border-accent"
                      }`}
                    >
                      {copy.nav.signOut}
                    </button>
                  </div>
                ) : (
                  <Link
                    href="/auth"
                    onClick={() => setMenuOpenForPath(null)}
                    className={`inline-flex min-h-[44px] items-center justify-center rounded-[8px] px-5 text-sm font-semibold transition-colors ${
                      isDarkDrawer
                        ? "bg-brand-ink-muted text-brand hover:bg-surface"
                        : "bg-brand text-surface hover:bg-brand-hover"
                    }`}
                  >
                    {copy.nav.signIn}
                  </Link>
                )}
              </div>
            </div>
          </nav>
        )}
      </header>
      {!isHome && (
        <div
          aria-hidden="true"
          className={isQuiz ? "hidden sm:block sm:h-[68px]" : "h-[68px]"}
        />
      )}
    </>
  );
}
