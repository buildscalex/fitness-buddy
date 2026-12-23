"use client";

import { useEffect, useRef } from "react";
import { DoorbellHero } from "@/components/hero/doorbell-hero";
import { LivingRoom } from "@/components/living-room/living-room";
import styles from "./walk-in.module.css";

/** Must match the media query in walk-in.module.css. */
const CAN_WALK = "(prefers-reduced-motion: no-preference) and (min-height: 540px)";

const clamp = (v: number) => Math.min(1, Math.max(0, v));
/** How far v has travelled between a and b, from 0 to 1. */
const span = (v: number, a: number, b: number) => clamp((v - a) / (b - a));
const smooth = (v: number) => v * v * (3 - 2 * v);

/** Scrolling walks the visitor through the front door and into the living room. */
export function WalkIn() {
  const track = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const outside = useRef<HTMLDivElement>(null);
  const inside = useRef<HTMLDivElement>(null);
  const scene = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const trackEl = track.current;
    const stageEl = stage.current;
    const outsideEl = outside.current;
    const insideEl = inside.current;
    const sceneEl = scene.current;
    const view = sceneEl?.querySelector<HTMLElement>("[data-walk=view]");
    const part = (name: string) => outsideEl?.querySelector<HTMLElement>(`[data-walk="${name}"]`);
    const door = part("door");
    const opening = part("opening");
    const copy = part("copy");
    const floor = part("floor");
    const light = part("light");
    if (!trackEl || !stageEl || !outsideEl || !insideEl || !sceneEl || !view || !door || !opening || !copy || !floor || !light) return;

    const allowed = matchMedia(CAN_WALK);
    let frame = 0;
    let progress = -1;
    let last = 0;
    let box = { x: 0, y: 0, w: 0, h: 0, dx: 0, dy: 0, zoom: 4, stageW: 0, stageH: 0, viewX: 0, viewY: 0 };

    const target = () => {
      const distance = trackEl.offsetHeight - stageEl.offsetHeight;
      return distance > 0 ? clamp(-trackEl.getBoundingClientRect().top / distance) : 0;
    };

    // offsetLeft and offsetTop ignore transforms, so this is safe to run in the middle of the walk.
    function centreOf(element: HTMLElement) {
      let x = element.offsetWidth / 2;
      let y = element.offsetHeight / 2;
      for (let el: HTMLElement | null = element; el && el !== stageEl; el = el.offsetParent as HTMLElement | null) {
        x += el.offsetLeft;
        y += el.offsetTop;
      }
      return { x, y };
    }

    function measure() {
      const { x, y } = centreOf(opening!);
      const seen = centreOf(view!);
      const w = stageEl!.offsetWidth;
      const h = stageEl!.offsetHeight;
      box = {
        x,
        y,
        w: opening!.offsetWidth,
        h: opening!.offsetHeight,
        dx: w / 2 - x,
        dy: h / 2 - y,
        zoom: 1.2 * Math.max(w / opening!.offsetWidth, h / opening!.offsetHeight),
        stageW: w,
        stageH: h,
        viewX: seen.x,
        viewY: seen.y,
      };
      door!.style.transformOrigin = `${opening!.offsetLeft + opening!.offsetWidth / 2}px ${opening!.offsetTop + opening!.offsetHeight / 2}px`;
      floor!.style.transformOrigin = `${x - floor!.offsetLeft}px ${y - floor!.offsetTop}px`;
    }

    function paint(p: number) {
      const walk = smooth(span(p, 0, 0.74));
      const scale = Math.pow(box.zoom, walk);
      const centre = smooth(span(p, 0, 0.5));
      const move = `translate(${box.dx * centre}px, ${box.dy * centre}px) scale(${scale})`;
      door!.style.transform = move;
      floor!.style.transform = move;

      const away = span(p, 0, 0.11);
      copy!.style.transform = `translateY(${-28 * away}px)`;
      copy!.style.opacity = String(1 - away);
      light!.style.opacity = String(1 - span(p, 0.1, 0.42));

      outsideEl!.style.setProperty("--step-aside", smooth(span(p, 0.04, 0.2)).toFixed(3));
      outsideEl!.style.setProperty("--lower-door", smooth(span(p, 0.1, 0.29)).toFixed(3));

      // The room is drawn on top of the door, cut to the exact shape of the doorway.
      const appear = span(p, 0.27, 0.37);
      const arrived = p >= 0.74;
      const cx = box.x + box.dx * centre;
      const cy = box.y + box.dy * centre;
      const halfW = (box.w * scale) / 2;
      const halfH = (box.h * scale) / 2;
      const edge = (v: number) => `${Math.max(0, v).toFixed(1)}px`;
      const round = `${(14 * scale).toFixed(1)}px`;
      insideEl!.style.opacity = String(appear);
      insideEl!.style.clipPath = arrived
        ? "none"
        : `inset(${edge(cy - halfH)} ${edge(box.stageW - cx - halfW)} ${edge(box.stageH - cy - halfH)} ${edge(cx - halfW)} round ${cy > halfH ? `${round} ${round} 0 0` : "0"})`;
      insideEl!.style.pointerEvents = arrived ? "" : "none";
      outsideEl!.style.setProperty("--garland", String(1 - span(p, 0.2, 0.28)));

      // Seen from outside, the 3D room sits in the middle of the doorway. It settles into the page as we arrive.
      const settle = smooth(span(p, 0.3, 0.86));
      const from = Math.min(0.62, (box.w * 1.9) / view!.offsetWidth);
      const size = from + (1 - from) * settle;
      const x = (cx - box.viewX) * (1 - settle);
      const y = (cy - box.viewY) * (1 - settle);
      sceneEl!.style.transformOrigin = `${box.viewX}px ${box.viewY}px`;
      sceneEl!.style.transform = `translate(${x}px, ${y}px) scale(${size})`;
      sceneEl!.style.setProperty("--words", span(p, 0.7, 0.84).toFixed(3));
      stageEl!.dataset.room = appear > 0 ? "shown" : "hidden";
      stageEl!.dataset.walking = String(p > 0.01);
    }

    function tick(time: number) {
      frame = 0;
      const delta = last ? Math.min((time - last) / 1000, 0.1) : 0.016;
      last = time;
      const to = target();
      progress = progress < 0 || Math.abs(to - progress) < 0.0006 ? to : progress + (to - progress) * (1 - Math.exp(-delta * 12));
      paint(progress);
      if (progress !== to) frame = requestAnimationFrame(tick);
      else last = 0;
    }

    const wake = () => {
      if (allowed.matches && !frame) frame = requestAnimationFrame(tick);
    };

    function reset() {
      cancelAnimationFrame(frame);
      frame = 0;
      progress = -1;
      for (const el of [door!, floor!, copy!, light!, outsideEl!, insideEl!, sceneEl!]) el.removeAttribute("style");
      delete stageEl!.dataset.walking;
      delete stageEl!.dataset.room;
      if (allowed.matches) {
        measure();
        wake();
      }
    }

    // Keyboard users: moving focus into the room, or back to the door, scrolls there too.
    function follow(event: FocusEvent) {
      if (!allowed.matches || !(event.target as HTMLElement).matches(":focus-visible")) return;
      const top = trackEl!.getBoundingClientRect().top + window.scrollY;
      if (insideEl!.contains(event.target as Node) && target() < 0.9) window.scrollTo(0, top + trackEl!.offsetHeight - stageEl!.offsetHeight);
      if (outsideEl!.contains(event.target as Node) && target() > 0.05) window.scrollTo(0, top);
    }

    const resized = new ResizeObserver(reset);
    resized.observe(stageEl);
    allowed.addEventListener("change", reset);
    window.addEventListener("scroll", wake, { passive: true });
    stageEl.addEventListener("focusin", follow);
    return () => {
      cancelAnimationFrame(frame);
      resized.disconnect();
      allowed.removeEventListener("change", reset);
      window.removeEventListener("scroll", wake);
      stageEl.removeEventListener("focusin", follow);
    };
  }, []);

  return (
    <>
      <div ref={track} className={styles.track}>
        <div ref={stage} className={styles.stage}>
          <div ref={outside} className={styles.outside}>
            <DoorbellHero />
          </div>
          <section ref={inside} className={styles.inside} aria-label="Training at home">
            <div ref={scene} className={styles.scene}>
              <LivingRoom />
            </div>
          </section>
        </div>
      </div>
      <div data-book-bar-from />
    </>
  );
}
