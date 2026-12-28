const line = { fill: "none", stroke: "currentColor", strokeWidth: 7, strokeLinecap: "round", strokeLinejoin: "round" } as const;

/** A phone with the booking form on it. */
export const BookArt = () => (
  <svg viewBox="0 0 120 120" aria-hidden>
    <rect x="32" y="10" width="56" height="100" rx="13" fill="#fff" />
    <rect x="42" y="24" width="36" height="9" rx="4.5" fill="#d5c4fb" />
    <rect x="42" y="40" width="36" height="9" rx="4.5" fill="#d5c4fb" />
    <rect x="42" y="56" width="24" height="9" rx="4.5" fill="#d5c4fb" />
    <rect x="42" y="78" width="36" height="17" rx="7" fill="#b9f51d" />
    <path d="M54 86.5l4.5 4 8-8" {...line} stroke="#24064f" strokeWidth="4" />
  </svg>
);

/** Two chat bubbles. */
export const ChatArt = () => (
  <svg viewBox="0 0 120 120" aria-hidden>
    <path d="M24 20h54a12 12 0 0 1 12 12v18a12 12 0 0 1-12 12H40L24 74V62a12 12 0 0 1-12-12V32a12 12 0 0 1 12-12z" fill="#5a14c8" />
    <path d="M28 35h46M28 48h28" {...line} stroke="#fff" />
    <path d="M58 70h38a12 12 0 0 1 12 12v8a12 12 0 0 1-12 12v11L83 102H58a12 12 0 0 1-12-12v-8a12 12 0 0 1 12-12z" fill="#fff" />
    <path d="M64 86l7 7 16-14" {...line} stroke="#5a14c8" />
  </svg>
);

/** The front door, open. */
export const DoorArt = () => (
  <svg viewBox="0 0 120 120" aria-hidden>
    <path d="M30 108V28a14 14 0 0 1 14-14h32a14 14 0 0 1 14 14v80z" fill="#b9f51d" />
    <path d="M40 108V32a8 8 0 0 1 8-8h24a8 8 0 0 1 8 8v76z" fill="#fff" />
    <path d="M80 24l24 10v78l-24-4z" fill="#7a2bf0" />
    <circle cx="97" cy="72" r="4" fill="#b9f51d" />
    <rect x="18" y="106" width="78" height="8" rx="4" fill="#9a5bff" />
    <rect x="10" y="50" width="14" height="22" rx="5" fill="#fff" />
    <circle cx="17" cy="61" r="4" fill="#5a14c8" />
  </svg>
);
