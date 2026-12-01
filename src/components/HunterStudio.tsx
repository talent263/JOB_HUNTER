"use client";

import { useEffect, useRef } from "react";
import hunterMarkup from "@/lib/hunter-markup";

declare global {
  interface Window {
    lucide?: { createIcons: () => void };
    bootJobHunter?: () => void;
  }
}

function loadScript(src: string, id: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const existing = document.getElementById(id) as HTMLScriptElement | null;
    if (existing) {
      if (existing.dataset.loaded === "true") {
        resolve();
        return;
      }
      existing.addEventListener("load", () => resolve(), { once: true });
      existing.addEventListener(
        "error",
        () => reject(new Error(`Failed to load ${src}`)),
        { once: true },
      );
      return;
    }

    const script = document.createElement("script");
    script.id = id;
    script.src = src;
    script.async = false;
    script.onload = () => {
      script.dataset.loaded = "true";
      resolve();
    };
    script.onerror = () => reject(new Error(`Failed to load ${src}`));
    document.body.appendChild(script);
  });
}

export default function HunterStudio() {
  const rootRef = useRef<HTMLDivElement>(null);
  const bootedRef = useRef(false);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || bootedRef.current) return;
    bootedRef.current = true;

    let cancelled = false;

    async function mount() {
      root!.innerHTML = hunterMarkup;

      await loadScript(
        "https://unpkg.com/lucide@0.468.0/dist/umd/lucide.min.js",
        "lucide-umd",
      );
      if (cancelled) return;

      await loadScript("/hunter-engine.js", "hunter-engine");
      if (cancelled) return;

      window.bootJobHunter?.();
      window.lucide?.createIcons();
    }

    void mount().catch((err) => {
      console.error("JobHunter failed to mount:", err);
    });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className="contents"
      suppressHydrationWarning
    />
  );
}
