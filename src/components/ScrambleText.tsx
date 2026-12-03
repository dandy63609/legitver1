"use client";

import React, { useEffect, useRef } from "react";

interface ScrambleTextProps {
  text: string;
  className?: string;
  mode?: "phrase" | "word";
  durationSec?: number;
}

const LOWER = "abcdefghijklmnopqrstuvwxyz";
const UPPER = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const DIGITS = "0123456789";

const poolCache = new Map<string, Record<string, string[]>>();

function getWidthMatchedPool(fontSpec: string): Record<string, string[]> {
  const cached = poolCache.get(fontSpec);
  if (cached) return cached;

  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx) return {};

  ctx.font = fontSpec;
  const widths: Record<string, number> = {};
  const all = LOWER + UPPER + DIGITS;
  for (let i = 0; i < all.length; i += 1) {
    const ch = all[i];
    widths[ch] = ctx.measureText(ch).width;
  }

  const map: Record<string, string[]> = {};
  for (const group of [LOWER, UPPER, DIGITS]) {
    for (let i = 0; i < group.length; i += 1) {
      const ch = group[i];
      const w = widths[ch] || 1;
      const matches = group
        .split("")
        .filter((cand) => cand !== ch && Math.abs(widths[cand] - w) <= w * 0.18);
      map[ch] = matches.length ? matches : [ch];
    }
  }

  poolCache.set(fontSpec, map);
  return map;
}

function pickSimilar(ch: string, pool: Record<string, string[]>): string {
  const list = pool[ch];
  if (!list || list.length === 0) return ch;
  return list[Math.floor(Math.random() * list.length)];
}

export function ScrambleText({
  text,
  className = "",
  mode = "phrase",
  durationSec = 0.5,
}: ScrambleTextProps) {
  const containerRef = useRef<HTMLSpanElement | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!finePointer || reducedMotion) return;

    let lastWordKey: string | null = null;
    const activeWords = new Set<HTMLElement>();

    const scrambleElements = (
      targets: Array<{ node: HTMLElement; original: string; from: number }>,
      totalChars: number,
      originPos: number,
      dur: number,
      onDone?: () => void
    ) => {
      if (!targets.length) return;
      const cs = getComputedStyle(targets[0].node);
      const pool = getWidthMatchedPool(
        `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`
      );

      const maxDist = Math.max(originPos, totalChars - 1 - originPos) + 1;
      const stepDelay = Math.min(0.035, (dur * 0.55) / maxDist);
      const settleWindow = dur - stepDelay * maxDist;
      const startTime = performance.now();
      let lastSwap = 0;

      const frame = (now: number) => {
        const elapsed = (now - startTime) / 1000;
        const canSwap = now - lastSwap > 45;
        if (canSwap) lastSwap = now;

        let allDone = true;
        for (const item of targets) {
          let nextText = "";
          for (let i = 0; i < item.original.length; i += 1) {
            const ch = item.original[i];
            if (!/[A-Za-z0-9]/.test(ch)) {
              nextText += ch;
              continue;
            }
            const offset = Math.abs(item.from + i - originPos) * stepDelay;
            if (elapsed >= offset + settleWindow) {
              nextText += ch;
            } else {
              allDone = false;
              if (elapsed < offset) {
                nextText += ch;
              } else if (canSwap) {
                nextText += pickSimilar(ch, pool);
              } else {
                nextText += item.node.textContent?.[i] ?? ch;
              }
            }
          }
          if (item.node.textContent !== nextText) {
            item.node.textContent = nextText;
          }
        }

        if (!allDone) {
          rafRef.current = requestAnimationFrame(frame);
        } else {
          for (const item of targets) {
            item.node.textContent = item.original;
          }
          onDone?.();
        }
      };

      rafRef.current = requestAnimationFrame(frame);
    };

    if (mode === "phrase") {
      let running = false;
      const onEnter = (e: PointerEvent) => {
        if (running) return;
        const wordNodes = Array.from(
          el.querySelectorAll<HTMLElement>("[data-scr-word]")
        );
        if (!wordNodes.length) return;

        running = true;
        let offset = 0;
        let closestNode = wordNodes[0];
        let minDist = Infinity;

        const targets = wordNodes.map((node) => {
          const rect = node.getBoundingClientRect();
          const dx = Math.max(rect.left - e.clientX, 0, e.clientX - rect.right);
          const dy = Math.max(rect.top - e.clientY, 0, e.clientY - rect.bottom);
          const dist = dx * dx + dy * dy;
          if (dist < minDist) {
            minDist = dist;
            closestNode = node;
          }
          const original = node.dataset.scrWord ?? node.textContent ?? "";
          const entry = { node, original, from: offset };
          offset += original.length;
          return entry;
        });

        const originTarget =
          targets.find((tItem) => tItem.node === closestNode) ?? targets[0];
        const originPos =
          originTarget.from + (originTarget.original.length - 1) / 2;

        scrambleElements(targets, offset, originPos, durationSec, () => {
          running = false;
        });
      };

      el.addEventListener("pointerenter", onEnter);
      return () => {
        el.removeEventListener("pointerenter", onEnter);
        if (rafRef.current) cancelAnimationFrame(rafRef.current);
      };
    }

    // Word-by-word scramble mode for large CTA headlines (busybox.io .cta__title pattern)
    const onMove = (e: PointerEvent) => {
      const hovered = document.elementFromPoint(e.clientX, e.clientY);
      const wordEl = hovered?.closest<HTMLElement>("[data-scr-word]");
      if (!wordEl || !el.contains(wordEl)) {
        lastWordKey = null;
        return;
      }

      const key = wordEl.dataset.scrIdx ?? null;
      if (!key || key === lastWordKey || activeWords.has(wordEl)) return;

      lastWordKey = key;
      activeWords.add(wordEl);
      const original = wordEl.dataset.scrWord ?? wordEl.textContent ?? "";
      scrambleElements(
        [{ node: wordEl, original, from: 0 }],
        original.length,
        0,
        durationSec,
        () => {
          activeWords.delete(wordEl);
        }
      );
    };

    el.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      el.removeEventListener("pointermove", onMove);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [text, mode, durationSec]);

  const tokens = text.split(/(\s+)/);

  return (
    <span ref={containerRef} className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {tokens.map((tok, idx) => {
          if (!tok) return null;
          if (/^\s+$/.test(tok) || !/[A-Za-z0-9]/.test(tok)) {
            return <React.Fragment key={idx}>{tok}</React.Fragment>;
          }
          return (
            <span
              key={idx}
              data-scr-word={tok}
              data-scr-idx={String(idx)}
              className="inline-block"
            >
              {tok}
            </span>
          );
        })}
      </span>
    </span>
  );
}
