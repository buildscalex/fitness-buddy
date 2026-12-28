/*
 * From Uiverse.io by marcelodolza - https://uiverse.io/marcelodolza/fat-zebra-11
 * MIT License, Copyright (c) marcelodolza (Marcelo Dolza)
 * Changed: our colours and shape, and "Sent" follows the form instead of keyboard focus.
 */
import styles from "./send-button.module.css";

const letters = (text: string) =>
  [...text].map((letter, i) => (
    <span key={i} style={{ "--i": i } as React.CSSProperties}>
      {letter === " " ? "\u00a0" : letter}
    </span>
  ));

export function SendButton({ label, sent, disabled }: { label: string; sent: boolean; disabled: boolean }) {
  return (
    <button type="submit" className={`push-button ${styles.button}`} data-sent={sent} disabled={disabled} aria-label={sent ? "Sent" : label}>
      <span className={styles.ready} aria-hidden>
        <span className={styles.plane}>
          <svg viewBox="0 0 24 24">
            <path d="M21.200 8.300l-2.800 8.500c-2.500 7.500-5.900 7.500-8.400 0l-.700-2.200-2.200-.700c-7.500-2.500-7.500-5.900 0-8.400l8.500-2.800c4.200-1.400 7 1.400 5.600 5.600z" fill="none" stroke="currentColor" strokeWidth="2.200" strokeLinejoin="round" />
            <path d="M10.200 13.700l3.500-3.600" stroke="currentColor" strokeWidth="2.200" strokeLinecap="round" />
          </svg>
        </span>
        <span className={styles.letters}>{letters(label)}</span>
      </span>
      {sent && (
        <span className={styles.sent} aria-hidden>
          <svg viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="10" fill="currentColor" />
            <path d="M7.500 12.500l3 3 6-6.500" fill="none" stroke="#b9f51d" strokeWidth="2.600" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className={styles.letters}>{letters("Sent")}</span>
        </span>
      )}
    </button>
  );
}
