/* The catalogue pictures. Always drawn on the catalogue's own colour, flat, in
   ink and cream with a little of the deeper shade. */
import { useId, type ReactNode } from "react";

const INK = "var(--ink)";
const CREAM = "var(--cream)";
const DEEP = "var(--accent-deep)";
const ACCENT = "var(--accent)";

type P = { className?: string };

const picture = (art: ReactNode) =>
  function Motif({ className }: P) {
    return (
      <svg className={className} viewBox="0 0 100 100" width={100} height={100} aria-hidden focusable="false">
        {art}
      </svg>
    );
  };

/* The Beatles: an apple */
export const Beatles = picture(
  <>
    <path fill={INK} d="M50 35C41 26 27 25 18 34 7 45 9 64 18 79c8 13 18 18 27 14 3-1.3 7-1.3 10 0 9 4 19-1 27-14 9-15 11-34 0-45-9-9-23-8-32 1Z" />
    <path fill={INK} d="M46 38C44 26 47 15 55 6l8 5c-7 8-9 16-9 27Z" />
    <path fill={CREAM} d="M60 25C62 11 74 4 92 6 91 21 78 30 60 25Z" />
    <path fill="none" stroke={CREAM} strokeWidth="6.5" d="M22.5 63C20 52 24 44 33 41" />
  </>,
);

/* Musicals: the curtain going up */
export const Musicals = picture(
  <>
    <path fill={CREAM} d="M16 16H84V88H16Z" />
    <path fill={DEEP} d="M50 24 76 88H24Z" opacity=".35" />
    <path fill={INK} d="m50 42 4.9 11.6 12.5 1-9.6 8.1 3 12.300L50 68.4 39.2 75l3-12.3-9.6-8.1 12.5-1Z" />
    <path fill={INK} d="M6 14H42C41 36 34 50 21 57 27 66 30 77 30 90H6Z" />
    <path fill={INK} d="M94 14H58C59 36 66 50 79 57 73 66 70 77 70 90H94Z" />
    <path fill="none" stroke={ACCENT} strokeWidth="2.6" d="M29 26C27 39 22 48 14 54M16 26C15 36 13 44 10 50M12 62C15 70 17 79 17 88M71 26C73 39 78 48 86 54M84 26C85 36 87 44 90 50M88 62C85 70 83 79 83 88" />
    <path fill={CREAM} d="M6 55 23 53 24 60 6 62ZM94 55 77 53 76 60 94 62Z" />
    <path fill={INK} stroke={ACCENT} strokeWidth="2" d="M3 4H97V20C92 30 82 30 78 21 74 31 63 31 59.5 21 56 31 44 31 40.5 21 37 31 26 31 22 21 18 30 8 30 3 20Z" />
    <path fill={INK} d="M2 88H98V97H2Z" />
  </>,
);

/* ABBA: a flat disco ball. C is a cream tile; the rest show the sleeve colour. */
const TILES = [".C..C", "C..C.", "..C..", ".C..C", "C..C."];
const TILE = 13.7;
const STEP = 15.8;

export function Abba({ className }: P) {
  const clip = `ball${useId().replace(/:/g, "")}`;
  return (
    <svg className={className} viewBox="0 0 100 100" width={100} height={100} aria-hidden focusable="false">
      <path fill={INK} d="M47 0H53V13H59V21H41V13H47Z" />
      <circle cx="50" cy="58" r="41" fill={INK} />
      <clipPath id={clip}>
        <circle cx="50" cy="58" r="38" />
      </clipPath>
      <g clipPath={`url(#${clip})`}>
        {TILES.flatMap((row, r) =>
          [...row].map((t, c) => (
            <rect
              key={`${r}${c}`}
              x={50 - TILE / 2 + (c - 2) * STEP}
              y={58 - TILE / 2 + (r - 2) * STEP}
              width={TILE}
              height={TILE}
              fill={t === "C" ? CREAM : ACCENT}
            />
          )),
        )}
      </g>
    </svg>
  );
}

/* Indie Revival: an electric guitar */
export const Indie = picture(
  <g transform="translate(9 9) rotate(38 45 45) scale(.82)">
    <path fill={INK} d="M45.5-2H54.500V50H45.500Z" />
    <path fill={INK} d="M43-17 57-19 59-1H44Z" />
    <path fill="none" stroke={CREAM} strokeWidth="1.8" d="M45.5 6H54.500M45.5 14H54.500M45.5 22H54.500M45.5 30H54.5" />
    <path fill={INK} d="M42 44C36 45 35 35 28 36 18 38 20 52 25 60 28 66 21 70 19 79 15 97 30 111 50 111S86 98 82 80C80 71 72 68 74 61 77 52 78 42 70 41 63 41 62 48 56 46Z" />
    <path fill={CREAM} d="M57 51C63 53 66 49 69 50 71 53 66 60 66 65 66 73 74 76 73 86 71 93 62 92 58 86L56 78H44V62H56Z" />
    <path fill={INK} d="M43 64H57V69H43ZM43 73H57V78H43Z" />
    <path fill={CREAM} d="M41 90H59V95H41Z" />
  </g>,
);
