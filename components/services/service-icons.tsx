import styles from "./service-icons.module.css";

/*
 * Six icons drawn for this site. Each one plays a short move when its card is hovered or comes into view.
 * --ink is the main colour and --pop is the accent. Both come from the card.
 */
const limb = { fill: "none", stroke: "var(--ink)", strokeWidth: 13, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export const ScaleIcon = () => (
  <svg viewBox="0 0 160 160" className={styles.icon} aria-hidden>
    <rect x="10" y="14" width="140" height="138" rx="34" fill="var(--ink)" />
    <path d="M34 78a46 46 0 0 1 92 0z" fill="#fff" />
    {[-60, -30, 0, 30, 60].map((a) => (
      <path key={a} d="M80 40v8" stroke="var(--ink)" strokeWidth="5" strokeLinecap="round" transform={`rotate(${a} 80 78)`} />
    ))}
    <g className={styles.needle}>
      <path d="M80 78V50" stroke="#7a2bf0" strokeWidth="7" strokeLinecap="round" />
    </g>
    <circle cx="80" cy="78" r="8" fill="#7a2bf0" />
    <path d="M52 98c-9 0-14 7-13 16s5 22 13 22 12-12 12-22-3-16-12-16zM108 98c9 0 14 7 13 16s-5 22-13 22-12-12-12-22 3-16 12-16z" fill="var(--pop)" />
  </svg>
);

export const DumbbellIcon = () => (
  <svg viewBox="0 0 160 160" className={styles.icon} aria-hidden>
    <g className={styles.lift}>
      <path d="M44 80h72" stroke="#fff" strokeWidth="14" />
      <rect x="28" y="38" width="25" height="84" rx="11" fill="var(--pop)" />
      <rect x="107" y="38" width="25" height="84" rx="11" fill="var(--pop)" />
      <rect x="10" y="54" width="17" height="52" rx="8" fill="#9a5bff" />
      <rect x="133" y="54" width="17" height="52" rx="8" fill="#9a5bff" />
    </g>
  </svg>
);

export const WomanIcon = () => (
  <svg viewBox="0 0 160 160" className={styles.icon} aria-hidden>
    <g className={styles.ponytail}>
      <path d="M68 24c-18-4-26 8-22 26" {...limb} strokeWidth="11" stroke="var(--color-deep)" />
    </g>
    <path d="M78 94l30 8 2 44h14M78 94l-22 26-30 20" {...limb} strokeWidth="15" stroke="var(--color-deep)" />
    <path d="M80 56v32" {...limb} strokeWidth="26" stroke="var(--pop)" />
    <g className={styles.arms}>
      <path d="M74 58l24 16 22-26M116 40l14 14" {...limb} strokeWidth="12" />
      <path d="M108 58l26-26" stroke="var(--color-deep)" strokeWidth="8" strokeLinecap="round" />
      <circle cx="105" cy="61" r="10" fill="var(--pop)" />
      <circle cx="137" cy="29" r="10" fill="var(--pop)" />
    </g>
    <circle cx="82" cy="28" r="17" fill="var(--ink)" />
    <path d="M65 27a17 17 0 0 1 32-8c-10 8-20 10-32 8z" fill="var(--color-deep)" />
  </svg>
);

export const YogaIcon = () => (
  <svg viewBox="0 0 160 160" className={styles.icon} aria-hidden>
    <rect x="8" y="134" width="144" height="14" rx="7" fill="var(--pop)" />
    <g className={styles.breathe}>
      <path d="M80 66v42" {...limb} strokeWidth="26" />
      <path d="M72 66l-30 20-12 26M88 66l30 20 12 26" {...limb} strokeWidth="11" />
      <circle cx="80" cy="34" r="16" fill="var(--ink)" />
    </g>
    <path d="M30 124c18-14 34-14 50-8 16-6 32-6 50 8" {...limb} strokeWidth="17" stroke="#7a2bf0" />
  </svg>
);

export const ChairIcon = () => (
  <svg viewBox="0 0 160 160" className={styles.icon} aria-hidden>
    <path d="M34 34v112M34 100h54v46" fill="none" stroke="var(--pop)" strokeWidth="13" strokeLinecap="round" strokeLinejoin="round" />
    <g className={styles.stand}>
      <path d="M66 50v36" {...limb} strokeWidth="24" />
      <path d="M70 56l34 12 20-6" {...limb} strokeWidth="11" />
      <circle cx="68" cy="22" r="15" fill="var(--ink)" />
    </g>
    <path d="M66 90h38v48h14" {...limb} strokeWidth="15" stroke="#7a2bf0" />
  </svg>
);

export const CoupleIcon = () => (
  <svg viewBox="0 0 240 160" className={styles.icon} aria-hidden>
    <g className={styles.left}>
      <path d="M72 96l-22 24-6 28M72 96l18 22 2 30" {...limb} />
      <path d="M72 58v38" {...limb} strokeWidth="25" stroke="var(--pop)" />
      <path d="M66 64L40 84M78 64l38-28" {...limb} strokeWidth="12" />
      <circle cx="70" cy="30" r="16" fill="var(--ink)" />
    </g>
    <g className={styles.right}>
      <path d="M168 96l22 24 6 28M168 96l-18 22-2 30" {...limb} />
      <path d="M168 58v38" {...limb} strokeWidth="25" stroke="#9a5bff" />
      <path d="M174 64l26 20M162 64l-38-28" {...limb} strokeWidth="12" />
      <circle cx="170" cy="30" r="16" fill="var(--ink)" />
    </g>
    <g className={styles.spark} stroke="var(--pop)" strokeWidth="7" strokeLinecap="round">
      <path d="M120 18V4M104 22L95 11M136 22l9-11" />
    </g>
  </svg>
);
