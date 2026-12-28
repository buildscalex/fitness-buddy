"use client";

import { type ReactNode, useEffect, useRef } from "react";

/**
 * Tilts its child towards the mouse with a soft spring.
 * Also marks itself with data-arrived the first time it is seen.
 * Sets --rx, --ry (degrees), --px, --py (light position) and --on (0 or 1).
 * Adapted from ProfileCard by React Bits (MIT + Commons Clause). See THIRD-PARTY-NOTICES.md.
 */
export function Tilt({ children, className }: { children: ReactNode; className?: string }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const arrive = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.dataset.arrived = "";
        arrive.disconnect();
      },
      { threshold: 0.35 },
    );
    arrive.observe(el);
    return () => arrive.disconnect();
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const x = { at: 0, speed: 0, goal: 0 };
    const y = { at: 0, speed: 0, goal: 0 };
    let frame = 0;
    let last = 0;

    const tick = (now: number) => {
      const dt = Math.min(0.032, (now - last) / 1000);
      last = now;
      for (const axis of [x, y]) {
        axis.speed += (120 * (axis.goal - axis.at) - 13 * axis.speed) * dt;
        axis.at += axis.speed * dt;
      }
      el.style.setProperty("--ry", `${(x.at * 9).toFixed(2)}deg`);
      el.style.setProperty("--rx", `${(-y.at * 7).toFixed(2)}deg`);
      el.style.setProperty("--px", `${((x.at + 1) * 50).toFixed(1)}%`);
      el.style.setProperty("--py", `${((y.at + 1) * 50).toFixed(1)}%`);
      const moving = [x, y].some((a) => Math.abs(a.goal - a.at) > 0.001 || Math.abs(a.speed) > 0.001);
      frame = moving ? requestAnimationFrame(tick) : 0;
    };
    const wake = () => {
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const box = el.getBoundingClientRect();
      x.goal = ((event.clientX - box.left) / box.width) * 2 - 1;
      y.goal = ((event.clientY - box.top) / box.height) * 2 - 1;
      el.style.setProperty("--on", "1");
      wake();
    };
    const leave = () => {
      x.goal = y.goal = 0;
      el.style.setProperty("--on", "0");
      wake();
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div ref={root} className={className}>
      {children}
    </div>
  );
}
