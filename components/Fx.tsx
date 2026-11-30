"use client";
import { useEffect } from "react";

/**
 * Light page effects:
 *  - `.card`        cursor spotlight glow (CSS vars --mx/--my)
 *  - `[data-tilt]`  gentle 3D tilt toward the cursor (desktop only)
 *  - `[data-count]` count up from 0 when it scrolls into view
 *  - top scroll progress bar
 */
export default function Fx() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const cleanups: (() => void)[] = [];

    const onMove = (e: PointerEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>(".card,[data-tilt]");
      if (!el) return;
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      el.style.setProperty("--mx", `${x}px`);
      el.style.setProperty("--my", `${y}px`);
      if (el.hasAttribute("data-tilt") && fine && !reduce && document.documentElement.dataset.theme !== "clarity") {
        const rx = (y / r.height - 0.5) * -6, ry = (x / r.width - 0.5) * 6;
        el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
      }
    };
    const onOut = (e: PointerEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>("[data-tilt]");
      if (el && !el.contains(e.relatedTarget as Node)) el.style.transform = "";
    };
    document.addEventListener("pointermove", onMove);
    document.addEventListener("pointerout", onOut);
    cleanups.push(() => {
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerout", onOut);
    });

    const cntIo = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target as HTMLElement;
          cntIo.unobserve(el);
          const m = (el.dataset.count ?? "").match(/^(\D*)(\d+(?:\.\d+)?)(.*)$/);
          if (!m || reduce) return;
          const [, pre, num, post] = m, target = parseFloat(num), dec = (num.split(".")[1] ?? "").length;
          const t0 = performance.now(), dur = 1200;
          const step = (t: number) => {
            const k = Math.min(1, (t - t0) / dur), eased = 1 - Math.pow(1 - k, 3);
            el.textContent = pre + (target * eased).toFixed(dec) + post;
            if (k < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }),
      { threshold: 0.6 }
    );
    document.querySelectorAll("[data-count]").forEach((el) => cntIo.observe(el));
    cleanups.push(() => cntIo.disconnect());

    const bar = document.getElementById("scroll-progress");
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      if (bar) bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    cleanups.push(() => window.removeEventListener("scroll", onScroll));

    return () => cleanups.forEach((c) => c());
  }, []);

  return (
    <div
      id="scroll-progress"
      aria-hidden
      className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left scale-x-0 bg-gradient-to-r from-accent to-accent-2"
    />
  );
}
