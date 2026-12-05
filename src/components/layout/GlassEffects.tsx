"use client";

import * as React from "react";

/**
 * Delegated pointer-tracking specular glint for all `.glass` surfaces,
 * including dynamically rendered React results and modals.
 */
export function GlassEffects() {
  React.useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!finePointer.matches) return;

    let activeEl: HTMLElement | null = null;
    let frame = 0;
    let clientX = 0;
    let clientY = 0;

    function updateLight() {
      frame = 0;
      if (!activeEl) return;
      const bounds = activeEl.getBoundingClientRect();
      activeEl.style.setProperty("--light-x", `${clientX - bounds.left}px`);
      activeEl.style.setProperty("--light-y", `${clientY - bounds.top}px`);
      activeEl.classList.add("is-lit");
    }

    function onPointerMove(event: PointerEvent) {
      if (event.pointerType === "touch" || reduced.matches) return;
      const target =
        event.target instanceof Element ? event.target.closest<HTMLElement>(".glass") : null;

      if (activeEl && activeEl !== target) {
        activeEl.classList.remove("is-lit");
      }
      activeEl = target;
      if (!activeEl) return;

      clientX = event.clientX;
      clientY = event.clientY;
      if (!frame) {
        frame = window.requestAnimationFrame(updateLight);
      }
    }

    function onPointerLeave() {
      if (frame) {
        window.cancelAnimationFrame(frame);
        frame = 0;
      }
      if (activeEl) {
        activeEl.classList.remove("is-lit");
        activeEl = null;
      }
    }

    document.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("blur", onPointerLeave);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      document.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("blur", onPointerLeave);
    };
  }, []);

  return null;
}
