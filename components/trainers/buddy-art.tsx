import type { ReactNode } from "react";

type Look = { skin: string; shade: string; shirt: string; band: string; back?: ReactNode; hair: ReactNode; beard?: ReactNode };

const HAIR = "#2a1712";

/** Drawn stand-ins for trainer photos. They are not real people. */
const looks = {
  strength: {
    skin: "#c98a5e",
    shade: "#b0713f",
    shirt: "#b9f51d",
    band: "#24064f",
    hair: <path d="M66 92c-6-46 22-68 58-68 34 0 58 20 52 66-6-10-10-16-14-20-26 6-56 6-82 0-6 6-10 12-14 22z" fill={HAIR} />,
    beard: <path d="M70 112c2 44 22 64 51 64s49-20 51-64c-6 14-12 20-20 21-10-8-52-8-62 0-8-1-14-7-20-21z" fill={HAIR} />,
  },
  women: {
    skin: "#d79b6c",
    shade: "#bd7f4f",
    shirt: "#5a14c8",
    band: "#7a2bf0",
    back: <path d="M168 60c40-8 58 24 48 62-6 24-4 38 8 50-34 6-52-18-48-50 2-22-2-36-14-44z" fill={HAIR} />,
    hair: <path d="M66 104c-8-52 16-80 56-80s62 28 54 80c-6-20-16-36-34-46-20 14-50 20-64 18-6 8-10 16-12 28z" fill={HAIR} />,
  },
  yoga: {
    skin: "#b97a4e",
    shade: "#9d6138",
    shirt: "#f1ebff",
    band: "#b9f51d",
    back: <circle cx="127" cy="19" r="22" fill={HAIR} />,
    hair: <path d="M66 104c-8-50 16-78 55-78s63 28 55 78c-4-22-20-38-55-48-35 10-51 26-55 48z" fill={HAIR} />,
  },
  senior: {
    skin: "#c98a5e",
    shade: "#ad7043",
    shirt: "#7a2bf0",
    band: "#5a14c8",
    hair: <path d="M66 94C56 44 84 20 118 24c26-14 66 6 58 70-4-12-8-20-14-26-14 6-30 4-42-6-10 10-26 12-40 8-6 6-12 14-14 24z" fill={HAIR} />,
  },
} satisfies Record<string, Look>;

export type BuddyLook = keyof typeof looks;

export function BuddyArt({ look }: { look: BuddyLook }) {
  const { skin, shade, shirt, band, back, hair, beard }: Look = looks[look];
  return (
    <svg viewBox="0 0 240 250" aria-hidden>
      {back}
      <path d="M12 262c0-46 30-62 66-68l43-6 43 6c36 6 66 22 66 68z" fill={shirt} />
      <path d="M94 160h54v32c0 14-12 24-27 24s-27-10-27-24z" fill={shade} />
      <ellipse cx="65" cy="112" rx="13" ry="17" fill={shade} />
      <ellipse cx="177" cy="112" rx="13" ry="17" fill={shade} />
      <path d="M68 90c0-32 22-52 53-52s53 20 53 52v28c0 34-24 56-53 56s-53-22-53-56z" fill={skin} />
      <path d="M68 90c0-32 22-54 53-54s53 22 53 54z" fill={HAIR} />
      {beard}
      {hair}
      <path d="M66 74c30 12 80 12 110 0l1 19c-32 12-80 12-112 0z" fill={band} />
      <g fill="none" stroke={HAIR} strokeWidth="5" strokeLinecap="round">
        <path d="M86 105c5-4 12-4 17-1M139 104c5-3 12-3 17 1" />
      </g>
      <ellipse cx="96" cy="119" rx="5.5" ry="7" fill={HAIR} />
      <ellipse cx="146" cy="119" rx="5.5" ry="7" fill={HAIR} />
      <circle cx="98" cy="116.500" r="1.900" fill="#fff" />
      <circle cx="148" cy="116.500" r="1.900" fill="#fff" />
      <path d="M121 122c-3 7-5 10-1 12h4" fill="none" stroke={shade} strokeWidth="4.500" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M100 143c12 5 30 5 42 0-1 14-10 21-21 21s-20-7-21-21z" fill="#fff" stroke="#6e2a1e" strokeWidth="3" strokeLinejoin="round" />
    </svg>
  );
}
