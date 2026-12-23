"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import mascot from "@/assets/mascot.webp";
import { site } from "@/lib/site";
import { Toran } from "./toran";
import styles from "./doorbell-hero.module.css";

type Phase = "closed" | "ringing" | "open";

const greetings = [
  ["Kem cho?", "Ready to sweat?"],
  ["Majama?", "Shoes on, let's go!"],
  ["Back again?", "One more set!"],
  ["Chalo!", "Warm-up first."],
];

const STREAKS = 14;
const AUTO_RING_MS = 2600;
const CLOSE_MS = 420;
const RING_MS = 750;

export function DoorbellHero() {
  const [phase, setPhase] = useState<Phase>("closed");
  const [visits, setVisits] = useState(0);
  const timers = useRef<number[]>([]);
  const stage = useRef<HTMLDivElement>(null);

  const later = (fn: () => void, ms: number) => timers.current.push(window.setTimeout(fn, ms));
  const clearTimers = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };

  function ring() {
    clearTimers();
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisits((n) => n + 1);
      setPhase("open");
      return;
    }
    const wait = phase === "open" ? CLOSE_MS : 0;
    setPhase("closed");
    later(() => setPhase("ringing"), wait + 20);
    later(() => {
      setVisits((n) => n + 1);
      setPhase("open");
    }, wait + RING_MS);
  }

  // If nobody presses the bell, the buddy rings it himself.
  useEffect(() => {
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    later(() => {
      if (!calm) setPhase("ringing");
      later(() => {
        setVisits(1);
        setPhase("open");
      }, calm ? 0 : RING_MS);
    }, calm ? 0 : AUTO_RING_MS);
    return clearTimers;
  }, []);

  // Anyone who starts walking before the bell has rung finds the door already open.
  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY < 60) return;
      window.removeEventListener("scroll", onScroll);
      clearTimers();
      setVisits((n) => n || 1);
      setPhase("open");
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // The buddy leans a little towards the mouse.
  function lean(event: React.PointerEvent) {
    if (event.pointerType !== "mouse" || !stage.current) return;
    const box = stage.current.getBoundingClientRect();
    const x = (event.clientX - box.left - box.width / 2) / window.innerWidth;
    const y = (event.clientY - box.top - box.height / 3) / window.innerHeight;
    stage.current.style.setProperty("--lean-x", x.toFixed(3));
    stage.current.style.setProperty("--lean-y", y.toFixed(3));
  }

  const [hello, line] = greetings[Math.max(0, visits - 1) % greetings.length];

  return (
    <section className={styles.hero} data-phase={phase} onPointerMove={lean}>
      <div className={styles.light} data-walk="light" aria-hidden>
        <div className={styles.rays} />
        <div className={styles.glow} />
        {Array.from({ length: STREAKS }, (_, i) => (
          <i key={i} className={styles.streak} style={{ "--angle": `${(360 / STREAKS) * i + 9}deg` } as React.CSSProperties} />
        ))}
      </div>
      <div className={styles.floor} data-walk="floor" aria-hidden />

      <div className={`gutter ${styles.grid}`}>
        <div className={styles.copy} data-walk="copy">
          <h1 className="text-hero leading-[0.88] tracking-[-0.025em]">Your gym just rang the doorbell.</h1>
          <p className="mt-5 mb-7 max-w-[34ch] text-lead font-medium">
            A personal trainer comes to your home in {site.city}. No traffic. No waiting for machines.
          </p>
          <Link href={site.cta.href} className="push-button">
            {site.cta.label}
          </Link>
        </div>

        <div className={styles.stage} ref={stage} data-walk="door">
          <div className={styles.frame} />
          <div className={styles.inside} data-walk="opening">
            <div className={styles.aside}>
              <div className={styles.buddy}>
                <Image src={mascot} alt="The Fitness Buddy mascot, winking with a thumbs up" sizes="(max-width: 820px) 60vw, 420px" loading="eager" />
              </div>
            </div>
          </div>
          <div className={`${styles.panel} ${styles.top}`}>
            <span className={styles.plate} lang="gu" aria-hidden>
              તમારું ઘર
            </span>
            <i className={styles.knob} />
          </div>
          <div className={styles.lower}>
            <div className={`${styles.panel} ${styles.bottom}`} />
            <div className={styles.sill} />
          </div>
          <Toran />
          <p className={styles.bubble} role="status">
            {phase === "open" && (
              <>
                {hello}
                <br />
                {line}
              </>
            )}
          </p>
          <button type="button" className={styles.bell} onClick={ring} aria-label="Ring me, the doorbell">
            <i />
            <span className={styles.hint} aria-hidden>Ring me</span>
          </button>
          <div className={styles.mat} aria-hidden />
        </div>
      </div>
      <p className={styles.comeIn} aria-hidden>
        Scroll to come in
      </p>
    </section>
  );
}
