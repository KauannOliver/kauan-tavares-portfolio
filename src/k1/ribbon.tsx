"use client";

import { useEffect, useRef } from "react";

export function Ribbon() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (!canvas.current) return;
    const element: HTMLCanvasElement = canvas.current;
    const supported = matchMedia("(min-width: 900px) and (hover: hover) and (prefers-reduced-motion: no-preference)");
    let stop: (() => void) | undefined;
    let pending = false;
    let disposed = false;
    let inView = false;
    const root = document.documentElement;

    async function update() {
      if (disposed) return;
      if (!supported.matches || root.dataset.motion === "off" || !inView) {
        stop?.();
        stop = undefined;
        return;
      }
      if (stop || pending) return;
      pending = true;
      try {
        const { mountRibbon } = await import("./ribbon-scene");
        if (!disposed && inView && supported.matches && root.dataset.motion !== "off") stop = mountRibbon(element);
      } catch {
        // The original K1 artwork stays visible when WebGL is unavailable.
      } finally {
        pending = false;
      }
    }

    const visibility = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      void update();
    });
    const settings = new MutationObserver(() => void update());
    visibility.observe(element);
    settings.observe(root, { attributeFilter: ["data-motion"] });
    supported.addEventListener("change", update);

    return () => {
      disposed = true;
      visibility.disconnect();
      settings.disconnect();
      supported.removeEventListener("change", update);
      stop?.();
    };
  }, []);
  return <canvas ref={canvas} className="ribbon-canvas" aria-hidden="true" />;
}
