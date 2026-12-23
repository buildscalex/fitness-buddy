"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";
import { goals } from "./goals";
import styles from "./living-room.module.css";
import type { Room } from "./room-scene";

const DRAG = 0.005;
const SLOW_FRAME = 1 / 24;

/** Still pictures are enough for very light devices, data savers and people who prefer less motion. */
function wantsLive3D() {
  const nav = navigator as Navigator & { connection?: { saveData?: boolean }; deviceMemory?: number };
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  return !nav.connection?.saveData && (nav.deviceMemory ?? 8) > 2;
}

export function LivingRoom() {
  const [goal, setGoal] = useState(0);
  const [seen, setSeen] = useState([0]);
  const [live, setLive] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null);
  const room = useRef<Room | null>(null);
  const goalRef = useRef(0);
  const drag = useRef<{ x: number; yaw: number } | null>(null);
  const yaw = useRef(0);

  function choose(next: number) {
    goalRef.current = next;
    setGoal(next);
    setSeen((before) => (before.includes(next) ? before : [...before, next]));
    room.current?.setGoal(next);
  }

  useEffect(() => {
    const element = canvas.current;
    if (!element || !wantsLive3D()) return;

    let frame = 0;
    let last = 0;
    let visible = false;
    let stopped = false;
    let slow = 0;
    let ratio = Math.min(devicePixelRatio, 1.75);

    const size = () => room.current?.resize(element.clientWidth, element.clientHeight, ratio);
    const observer = new ResizeObserver(size);
    const watcher = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      run();
    });

    function giveUp() {
      stopped = true;
      setLive(false);
      cancelAnimationFrame(frame);
      room.current?.dispose();
      room.current = null;
    }

    function draw(time: number) {
      frame = 0;
      if (stopped || !visible || document.hidden || !room.current) return;
      const delta = last ? Math.min((time - last) / 1000, 0.1) : 0.016;
      last = time;
      frame = requestAnimationFrame(draw);
      if (element!.closest("[data-room=hidden]")) return; // Still outside the door: nothing to draw yet.
      room.current.render(time / 1000, delta);

      // Struggling device: first draw fewer pixels, then switch to the still pictures.
      slow = delta > SLOW_FRAME ? slow + 1 : Math.max(0, slow - 1);
      if (slow > 45) {
        slow = 0;
        if (ratio <= 1) return giveUp();
        ratio = 1;
        size();
      }
    }

    function run() {
      if (frame || !visible || document.hidden || !room.current) return;
      last = 0;
      frame = requestAnimationFrame(draw);
    }

    // The 3D code is only downloaded once the visitor starts scrolling.
    async function load() {
      if (window.scrollY < 40) return;
      window.removeEventListener("scroll", load);
      try {
        const { createRoom } = await import("./room-scene");
        if (stopped || !element) return;
        room.current = createRoom(element, { detail: element.clientWidth > 600 ? "high" : "low" });
        room.current.setGoal(goalRef.current);
        size();
        room.current.render(performance.now() / 1000, Infinity);
        setLive(true);
        observer.observe(element);
        watcher.observe(element);
        document.addEventListener("visibilitychange", run);
      } catch {
        giveUp(); // No WebGL or no connection: the still pictures stay.
      }
    }

    element.addEventListener("webglcontextlost", giveUp);
    window.addEventListener("scroll", load, { passive: true });
    load();

    return () => {
      stopped = true;
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", load);
      document.removeEventListener("visibilitychange", run);
      element.removeEventListener("webglcontextlost", giveUp);
      observer.disconnect();
      watcher.disconnect();
      room.current?.dispose();
      room.current = null;
    };
  }, []);

  return (
    <div className={`gutter ${styles.room}`}>
      <div className={styles.intro}>
        <h2 className={styles.title}>Your living room is the gym.</h2>
        <p className={styles.lead}>Pick a goal and see how your buddy trains you at home.</p>
      </div>

      <div className={styles.picker} role="group" aria-label="Your goal">
        {goals.map((item, i) => (
          <button key={item.id} type="button" aria-pressed={goal === i} onClick={() => choose(i)} className={styles.goal}>
            {item.label}
          </button>
        ))}
      </div>

      <div className={styles.about}>
        <p className={styles.text} aria-live="polite">
          {goals[goal].text}
        </p>
        <Link href={site.cta.href} className={`push-button ${styles.cta}`}>
          {site.cta.label}
        </Link>
      </div>

      <div
        className={styles.view}
        data-walk="view"
        onPointerDown={(e) => {
          drag.current = { x: e.clientX, yaw: yaw.current };
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (!drag.current) return;
          yaw.current = Math.max(-0.55, Math.min(0.55, drag.current.yaw + (e.clientX - drag.current.x) * DRAG));
          room.current?.setYaw(yaw.current);
        }}
        onPointerUp={() => (drag.current = null)}
        onPointerCancel={() => (drag.current = null)}
      >
        {seen.map((i) => (
          <Image
            key={goals[i].id}
            src={goals[i].still}
            alt={goal === i ? goals[i].alt : ""}
            aria-hidden={goal !== i}
            fill
            sizes="(max-width: 820px) 100vw, 58vw"
            draggable={false}
            className={styles.still}
            data-on={!live && goal === i}
          />
        ))}
        <canvas ref={canvas} className={styles.canvas} data-on={live} aria-hidden />
      </div>
    </div>
  );
}
