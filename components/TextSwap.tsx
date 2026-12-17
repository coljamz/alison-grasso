"use client";

import { useEffect, useMemo, useRef, useState } from "react";

interface TextSwapProps {
  texts: string[];
  interval?: number;
  className?: string;
}

const SWAP_DURATION_MS = 150;

export default function TextSwap({
  texts,
  interval = 5000,
  className = "",
}: TextSwapProps) {
  const [index, setIndex] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [entering, setEntering] = useState(false);
  const spanRef = useRef<HTMLSpanElement>(null);

  const sizingText = useMemo(
    () => texts.reduce((a, b) => (a.length >= b.length ? a : b), ""),
    [texts]
  );

  useEffect(() => {
    if (texts.length < 2) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const swap = () => {
      if (reducedMotion) {
        setIndex((current) => (current + 1) % texts.length);
        return;
      }

      setExiting(true);

      window.setTimeout(() => {
        setIndex((current) => (current + 1) % texts.length);
        setExiting(false);
        setEntering(true);

        requestAnimationFrame(() => {
          spanRef.current?.getBoundingClientRect();
          requestAnimationFrame(() => {
            setEntering(false);
          });
        });
      }, SWAP_DURATION_MS);
    };

    const timer = window.setInterval(swap, interval);
    return () => window.clearInterval(timer);
  }, [texts.length, interval]);

  if (texts.length === 0) return null;
  if (texts.length === 1) {
    return <span className={className}>{texts[0]}</span>;
  }

  const stateClass = exiting
    ? "is-exit"
    : entering
      ? "is-enter-start"
      : "";

  return (
    <span className="relative inline-grid">
      <span
        ref={spanRef}
        className={`t-text-swap ${stateClass} ${className}`.trim()}
        style={{ gridArea: "1 / 1" }}
        aria-hidden
      >
        {texts[index]}
      </span>
      <span
        className="invisible whitespace-nowrap"
        style={{ gridArea: "1 / 1" }}
        aria-hidden
      >
        {sizingText}
      </span>
      <span className="sr-only">{texts.join(" — ")}</span>
    </span>
  );
}
