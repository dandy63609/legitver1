"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import React, { useRef } from "react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface SplitBlurTextProps {
  lines: ReadonlyArray<React.ReactNode>;
  className?: string;
  lineClassName?: string;
  triggerOnScroll?: boolean;
  delay?: number;
  stagger?: number;
}

/**
 * Masked split-line blur-wipe reveal matching busybox.io's `--m: 100 -> 0` + `blur(10px) -> blur(0px)`.
 */
export function SplitBlurText({
  lines,
  className = "",
  lineClassName = "",
  triggerOnScroll = true,
  delay = 0,
  stagger = 0.14,
}: SplitBlurTextProps) {
  const wrapRef = useRef<HTMLSpanElement | null>(null);

  useGSAP(
    () => {
      const wrap = wrapRef.current;
      if (!wrap) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const lineEls = wrap.querySelectorAll<HTMLElement>(".split-blur-line");
        if (!lineEls.length) return;

        gsap.fromTo(
          lineEls,
          {
            "--m": 100,
            opacity: 0,
            filter: "blur(10px)",
            y: 8,
          },
          {
            "--m": 0,
            opacity: 1,
            filter: "blur(0px)",
            y: 0,
            duration: 1.25,
            delay,
            stagger,
            ease: "power2.out",
            clearProps: "filter,transform",
            ...(triggerOnScroll
              ? {
                  scrollTrigger: {
                    trigger: wrap,
                    start: "top 88%",
                    once: true,
                  },
                }
              : {}),
          }
        );
      });

      return () => mm.revert();
    },
    { scope: wrapRef, dependencies: [delay, stagger, triggerOnScroll] }
  );

  return (
    <span ref={wrapRef} className={`inline-block ${className}`}>
      {lines.map((line, idx) => (
        <span
          key={idx}
          className={`split-blur-line block ${lineClassName}`}
        >
          {line}
        </span>
      ))}
    </span>
  );
}
