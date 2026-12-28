"use client";

import { type FormEvent, type ReactNode, useEffect, useRef, useState } from "react";
import Image from "next/image";
import mascot from "@/assets/mascot.webp";
import { type BookingErrors, checkBooking, times } from "@/lib/booking";
import { services } from "@/lib/services";
import { SendButton } from "./send-button";
import styles from "./booking.module.css";

type Stage = "form" | "flying" | "done";

const FLIGHT_MS = 2100;

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: ReactNode }) {
  return (
    <div className={styles.field}>
      <label htmlFor={id}>{label}</label>
      {children}
      {error && (
        <p id={`${id}-error`} className={styles.error}>
          {error}
        </p>
      )}
    </div>
  );
}

/** The booking form. This is a demo: it checks the answers, then sends and saves nothing. */
export function Booking({ heading: Heading = "h2" }: { heading?: "h1" | "h2" }) {
  const [stage, setStage] = useState<Stage>("form");
  const [errors, setErrors] = useState<BookingErrors>({});
  const [ready, setReady] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const done = useRef<HTMLHeadingElement>(null);

  // Until the page is ready the button is off, so a browser can never submit the form by itself.
  useEffect(() => setReady(true), []);

  useEffect(() => {
    if (stage === "done" && done.current) {
      done.current.focus({ preventScroll: true });
      // The panel is shorter than the form was, so on phones the message may be off the screen.
      const { top, bottom } = done.current.getBoundingClientRect();
      if (top < 100 || bottom > innerHeight - 160) done.current.scrollIntoView({ block: "center" });
    }
    if (stage !== "flying") return;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = setTimeout(() => setStage("done"), calm ? 0 : FLIGHT_MS);
    return () => clearTimeout(timer);
  }, [stage]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (stage !== "form") return;
    const found = checkBooking(new FormData(event.currentTarget));
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) event.currentTarget.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
    else setStage("flying");
  }

  // A message goes away as soon as its answer changes.
  function forget(event: FormEvent<HTMLFormElement>) {
    const { name } = event.target as HTMLInputElement;
    if (name in errors) setErrors(({ [name as keyof BookingErrors]: _, ...rest }) => rest);
  }

  const hint = (name: keyof BookingErrors) => ({ "aria-invalid": !!errors[name], "aria-describedby": errors[name] ? `book-${name}-error` : undefined });

  return (
    <section id="book" className={`gutter ${styles.section}`} aria-labelledby="book-title" data-book data-stage={stage}>
      <div className={styles.light} aria-hidden />
      <div className={styles.wrap}>
        <div className={styles.copy}>
          <Heading id="book-title" className={styles.title}>
            Tell us when to ring.
          </Heading>
          <p className={styles.lead}>Your first session at home is free. We check the details with you on WhatsApp before anyone sets off.</p>
        </div>

        <div className={styles.buddy} aria-hidden>
          <Image src={mascot} alt="" sizes="(max-width: 820px) 60vw, 440px" />
          <p key={stage === "done" ? "bye" : "hi"} className={styles.bubble}>
            {stage === "done" ? "Aavjo! See you soon." : "It takes one minute."}
          </p>
        </div>

        <div className={styles.panel}>
          {stage === "done" ? (
            <div className={styles.done}>
              <h3 ref={done} tabIndex={-1}>
                Your bell is booked. Almost!
              </h3>
              <p>On the real website, the Fitness Buddy team would get this now and reply on WhatsApp to agree the day and time.</p>
              <p>
                <strong>This is a demo, so nothing was sent or saved.</strong>
              </p>
              <button type="button" className={styles.again} onClick={() => setStage("form")}>
                Fill it in again
              </button>
            </div>
          ) : (
            <form ref={form} onSubmit={submit} onInput={forget} noValidate autoComplete="on">
              <div className={styles.pair}>
                <Field id="book-name" label="Your name" error={errors.name}>
                  <input id="book-name" name="name" autoComplete="name" maxLength={60} required {...hint("name")} />
                </Field>
                <Field id="book-phone" label="WhatsApp number" error={errors.phone}>
                  <input id="book-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" maxLength={18} required {...hint("phone")} />
                </Field>
                <Field id="book-area" label="Your area in Ahmedabad" error={errors.area}>
                  <input id="book-area" name="area" autoComplete="address-level3" maxLength={60} required {...hint("area")} />
                </Field>
                <Field id="book-goal" label="Your goal" error={errors.goal}>
                  <select id="book-goal" name="goal" defaultValue="" required {...hint("goal")}>
                    <option value="" disabled>
                      Choose one
                    </option>
                    {services.map(({ id, title }) => (
                      <option key={id} value={id}>
                        {title}
                      </option>
                    ))}
                    <option value="not-sure">Not sure yet</option>
                  </select>
                </Field>
              </div>
              <fieldset className={styles.times} aria-describedby={errors.time ? "book-time-error" : undefined}>
                <legend>Best time of day</legend>
                <div>
                  {times.map((time) => (
                    <label key={time}>
                      <input type="radio" name="time" value={time} required />
                      <span>{time}</span>
                    </label>
                  ))}
                </div>
                {errors.time && (
                  <p id="book-time-error" className={styles.error}>
                    {errors.time}
                  </p>
                )}
              </fieldset>
              <label className={styles.tick}>
                <input type="checkbox" name="female-trainer" />
                <span>I&rsquo;d like a female trainer</span>
              </label>
              <SendButton label="Book my free session" sent={stage === "flying"} disabled={!ready} />
              <p className={styles.demo}>Demo form. Nothing you type is sent or saved.</p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
