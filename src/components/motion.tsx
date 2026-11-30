"use client";

import { useEffect } from "react";

export function ScrollMotion() {
  useEffect(() => {
    if (
      !("IntersectionObserver" in window) ||
      matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("has-entered");
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.12 },
    );

    document
      .querySelectorAll("[data-reveal]")
      .forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return null;
}

export function PrintButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      className="print-button mono"
      onClick={() => window.print()}
    >
      {label}
    </button>
  );
}
