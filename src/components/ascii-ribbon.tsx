"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { drawRibbon } from "./ascii-ribbon-frame";

const still = drawRibbon(0);
const reducedMotionQuery = "(prefers-reduced-motion: reduce)";
const frameInterval = 1000 / 24;

function subscribeMotion(onChange: () => void) {
  const media = window.matchMedia(reducedMotionQuery);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

function reducedMotion() {
  return window.matchMedia(reducedMotionQuery).matches;
}

function serverReducedMotion() {
  return true;
}

export function AsciiRibbon({
  pauseLabel,
  playLabel,
}: {
  pauseLabel: string;
  playLabel: string;
}) {
  const motionReduced = useSyncExternalStore(
    subscribeMotion,
    reducedMotion,
    serverReducedMotion,
  );
  const [paused, setPaused] = useState(false);
  const art = useRef<HTMLDivElement>(null);
  const elapsed = useRef(0);

  useEffect(() => {
    const element = art.current;
    if (!element || paused || motionReduced) return;

    const layers = element.querySelectorAll("pre");
    let frame = 0;
    let previousTick: number | null = null;
    let lastPaint = -Infinity;
    let inView = !("IntersectionObserver" in window);

    function tick(now: number) {
      if (previousTick !== null) elapsed.current += now - previousTick;
      previousTick = now;

      if (now - lastPaint >= frameInterval) {
        drawRibbon(elapsed.current).forEach((text, index) => {
          layers[index].textContent = text;
        });
        lastPaint = now;
      }

      frame = requestAnimationFrame(tick);
    }

    function syncPlayback() {
      if (inView && !document.hidden) {
        if (!frame) frame = requestAnimationFrame(tick);
      } else {
        cancelAnimationFrame(frame);
        frame = 0;
        previousTick = null;
      }
    }

    const observer = inView
      ? null
      : new IntersectionObserver(([entry]) => {
          inView = entry.isIntersecting;
          syncPlayback();
        });

    observer?.observe(element);
    document.addEventListener("visibilitychange", syncPlayback);
    syncPlayback();

    return () => {
      cancelAnimationFrame(frame);
      observer?.disconnect();
      document.removeEventListener("visibilitychange", syncPlayback);
    };
  }, [motionReduced, paused]);

  return (
    <div className="ascii-ribbon">
      <div className="ascii-ribbon-art" aria-hidden="true" ref={art}>
        {still.map((layer, index) => (
          <pre
            key={index}
            className={`ascii-ribbon-layer ascii-ribbon-layer--${index}`}
          >
            {layer}
          </pre>
        ))}
      </div>
      {!motionReduced && (
        <button
          type="button"
          className="ascii-ribbon-control"
          aria-label={paused ? playLabel : pauseLabel}
          title={paused ? playLabel : pauseLabel}
          data-paused={paused}
          onClick={() => setPaused((previous) => !previous)}
        >
          <span aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
