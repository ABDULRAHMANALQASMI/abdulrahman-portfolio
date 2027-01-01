"use client";

import { useEffect, type RefObject } from "react";

/**
 * Lightweight, progressive motion. No scroll hijacking, no layout-altering
 * animation. All content is visible before hydration and with motion disabled.
 */
export function usePortfolioMotion(
  root: RefObject<HTMLDivElement | null>,
  enabled: boolean,
) {
  useEffect(() => {
    const el = root.current;
    if (!el || !enabled) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    let frame = 0;
    let observer: IntersectionObserver | null = null;
    let navObserver: IntersectionObserver | null = null;
    let animations = new Set<Animation>();
    let hover: HTMLElement | null = null;
    const depthItems = Array.from(el.querySelectorAll<HTMLElement>("[data-depth]"));
    const reveal = Array.from(el.querySelectorAll<HTMLElement>("[data-reveal]"));
    const navLinks = Array.from(el.querySelectorAll<HTMLAnchorElement>(".navigation a"));
    const sections = Array.from(el.querySelectorAll<HTMLElement>("main section[id]"));

    function reset() {
      cancelAnimationFrame(frame);
      frame = 0;
      animations.forEach(a => a.cancel());
      animations.clear();
      observer?.disconnect();
      navObserver?.disconnect();
      observer = null;
      navObserver = null;
      depthItems.forEach(item => {
        item.style.removeProperty("--depth-y");
        item.style.removeProperty("--depth-rotate");
        item.style.removeProperty("--tilt-x");
        item.style.removeProperty("--tilt-y");
      });
      el!.style.removeProperty("--hero-shift");
      el!.removeAttribute("data-motion");
      hover = null;
    }

    function measure() {
      frame = 0;
      if (preference.matches) return;
      const viewport = window.innerHeight;
      const travel = Math.max(1, document.documentElement.scrollHeight - viewport);
      el!.style.setProperty("--scroll-progress", String(Math.min(1, window.scrollY / travel)));
      // Render only near the viewport. A tiny perspective shift creates
      // dimensional separation without movement that fights reading.
      for (const item of depthItems) {
        const rect = item.getBoundingClientRect();
        if (rect.bottom < -80 || rect.top > viewport + 80) continue;
        const offset = Math.max(-1, Math.min(1, (rect.top + rect.height/2 - viewport/2) / viewport));
        item.style.setProperty("--depth-y", (offset * -10).toFixed(2) + "px");
        item.style.setProperty("--depth-rotate", (offset * 2.6).toFixed(2) + "deg");
      }
      el!.style.setProperty("--hero-shift", Math.min(window.scrollY * 0.065, 44).toFixed(2) + "px");
    }
    function schedule() {
      if (!frame && !preference.matches) frame = requestAnimationFrame(measure);
    }
    function pointer(e: PointerEvent) {
      if (!finePointer.matches || preference.matches || e.pointerType === "touch") return;
      const item = (e.target as Element | null)?.closest<HTMLElement>("[data-depth]");
      if (hover && hover !== item) {
        hover.style.setProperty("--tilt-x", "0deg");
        hover.style.setProperty("--tilt-y", "0deg");
      }
      hover = item ?? null;
      if (!item) return;
      const r = item.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const x = Math.max(-.5, Math.min(.5, (e.clientX-r.left)/r.width-.5));
      const y = Math.max(-.5, Math.min(.5, (e.clientY-r.top)/r.height-.5));
      item.style.setProperty("--tilt-x", (-y*7).toFixed(2)+"deg");
      item.style.setProperty("--tilt-y", (x*7).toFixed(2)+"deg");
    }
    function leave() {
      if (hover) {
        hover.style.setProperty("--tilt-x", "0deg");
        hover.style.setProperty("--tilt-y", "0deg");
      }
      hover = null;
    }
    function start() {
      reset();
      if (preference.matches) return;
      el!.setAttribute("data-motion", "on");
      if ("IntersectionObserver" in window) {
        observer = new IntersectionObserver(entries => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            observer?.unobserve(entry.target);
            const item = entry.target as HTMLElement;
            if (item.dataset.revealed) continue;
            item.dataset.revealed = "true";
            if (!item.animate) continue;
            const animation = item.animate(
              [
                { transform: "perspective(1200px) translate3d(0,30px,-35px) rotateX(3deg)", opacity: .68 },
                { transform: "perspective(1200px) translate3d(0,0,0) rotateX(0deg)", opacity: 1 },
              ],
              { duration: 720, easing: "cubic-bezier(.2,.75,.25,1)", fill: "none" }
            );
            animations.add(animation);
            animation.finished.then(() => animations.delete(animation), () => animations.delete(animation));
          }
        }, { threshold: 0.12, rootMargin: "0px 0px -4% 0px" });
        reveal.forEach(item => observer?.observe(item));
        navObserver = new IntersectionObserver(entries => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            navLinks.forEach(link => {
              if (link.hash === "#" + entry.target.id) link.setAttribute("aria-current", "location");
              else link.removeAttribute("aria-current");
            });
          }
        }, { rootMargin: "-20% 0px -60% 0px" });
        sections.forEach(section => navObserver?.observe(section));
      }
      schedule();
    }
    start();
    preference.addEventListener("change", start);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    el.addEventListener("pointermove", pointer, { passive: true });
    el.addEventListener("pointerleave", leave, { passive: true });
    return () => {
      reset();
      preference.removeEventListener("change", start);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      el.removeEventListener("pointermove", pointer);
      el.removeEventListener("pointerleave", leave);
      navLinks.forEach(link => link.removeAttribute("aria-current"));
    };
  }, [root, enabled]);
}
