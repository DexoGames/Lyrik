/* The catalogue pictures. Preview: ?art=1|2 picks a set. Always drawn on the
   catalogue's own colour, in ink and cream with a little of the deeper shade. */
import type { ReactNode } from "react";
import { look } from "./look";

const INK = "var(--ink)";
const CREAM = "var(--cream)";
const DEEP = "var(--accent-deep)";
const ACCENT = "var(--accent)";

const picture = (one: () => ReactNode, two: () => ReactNode) =>
  function Motif({ className }: { className?: string }) {
    return (
      <svg className={className} viewBox="0 0 100 100" width={100} height={100} aria-hidden focusable="false">
        {look("art") === "2" ? two() : one()}
      </svg>
    );
  };

/* ---- The Beatles: an apple / a yellow submarine ---- */
export const Beatles = picture(
  () => (
    <>
      <path fill={INK} d="M50 35C41 26 27 25 18 34 7 45 9 64 18 79c8 13 18 18 27 14 3-1.3 7-1.3 10 0 9 4 19-1 27-14 9-15 11-34 0-45-9-9-23-8-32 1Z" />
      <path fill={INK} d="M46 38C44 26 47 15 55 6l8 5c-7 8-9 16-9 27Z" />
      <path fill={CREAM} d="M60 25C62 11 74 4 92 6 91 21 78 30 60 25Z" />
      <path fill="none" stroke={CREAM} strokeWidth="6.5" d="M22.5 63C20 52 24 44 33 41" />
    </>
  ),
  () => (
    <>
      <path fill="none" stroke={INK} strokeWidth="6" d="M48 34V12H36M61 34V19H72" />
      <path fill={INK} d="M82 53 98 38V88L82 73Z" />
      <path fill="var(--gold)" d="M38 46 42 28 68 27 73 46Z" />
      <path fill={INK} d="M41 33.5 70 32.5 71 38 40 39Z" />
      <path fill="var(--gold)" d="M2 64C3 49 22 41 48 41 72 41 86 49 90 62H2Z" />
      <path fill={INK} d="M2 64H90C87 79 72 87 47 87 21 87 3 79 2 64Z" />
      {[18, 38, 58, 77].map((x) => (
        <g key={x}>
          <circle cx={x} cy="62" r="8" fill={INK} />
          <circle cx={x} cy="62" r="4.5" fill={CREAM} />
        </g>
      ))}
    </>
  ),
);

/* ---- Musicals: the curtain going up / the two masks ---- */
export const Musicals = picture(
  () => (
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
    </>
  ),
  () => (
    <>
      <g transform="translate(12 3) rotate(16 66 44) scale(.87)">
        <path fill={INK} d="M42 10C56 15 76 15 90 10 94 40 88 68 66 78 44 68 38 40 42 10Z" />
        <path fill={ACCENT} d="M49 36C53 29 58 29 62 34L60 38C56 35 53 36 51 40ZM83 36C79 29 74 29 70 34L72 38C76 35 79 36 81 40ZM54 62C58 49 74 49 78 62 71 56 61 56 54 62Z" />
      </g>
      <g transform="translate(4 9) rotate(-9 34 50) scale(.9)">
        <path fill={INK} d="M4 20C22 27 46 27 64 20 70 58 62 86 34 97 6 86-2 58 4 20Z" />
        <path fill={CREAM} d="M9 26.500C24 31 44 31 59 26.5 63 58 56 81 34 91 12 81 5 58 9 26.500Z" />
        <path fill={INK} d="M14 48C17 39 26 39 29 48 24 45 19 45 14 48ZM39 48C42 39 51 39 54 48 49 45 44 45 39 48ZM15 58C27 63 41 63 53 58 51 75 43 82 34 82S17 75 15 58Z" />
      </g>
    </>
  ),
);

/* ---- ABBA: a mirrorball / a platform boot ---- */
const TILES = (() => {
  const rows = 8;
  const out: { d: string; c: string }[] = [];
  const at = (lat: number, lon: number) => {
    const y = Math.sin(lat) * 36;
    const x = Math.cos(lat) * Math.sin(lon) * 36;
    return `${(50 + x).toFixed(1)} ${(58 + y).toFixed(1)}`;
  };
  const rad = Math.PI / 180;
  for (let r = 0; r < rows; r++) {
    const a = (-90 + (180 / rows) * r + 1.6) * rad;
    const b = (-90 + (180 / rows) * (r + 1) - 1.6) * rad;
    for (let c = 0; c < 7; c++) {
      const e = Math.min(9, 1.7 / Math.max(0.2, Math.cos((a + b) / 2)));
      const l = (-90 + (180 / 7) * c + e) * rad;
      const m = (-90 + (180 / 7) * (c + 1) - e) * rad;
      const k = (r * 5 + c * 3) % 11;
      out.push({
        d: `M${at(a, l)}L${at(a, m)}L${at(b, m)}L${at(b, l)}Z`,
        c: k === 0 || k === 4 ? CREAM : k === 7 ? ACCENT : "",
      });
    }
  }
  return out;
})();

export const Abba = picture(
  () => (
    <>
      <path fill={INK} d="M47.5 0h5v18h6v7h-17v-7h6Z" />
      <circle cx="50" cy="58" r="38" fill={INK} />
      <g transform="rotate(-10 50 58)">
        {TILES.map((t) => (
          <path key={t.d} d={t.d} fill={t.c || DEEP} />
        ))}
      </g>
      <path fill={CREAM} d="m86 8 3.6 10.400L100 22 89.6 25.6 86 36 82.4 25.6 72 22 82.4 18.400ZM11 74l2.5 7.500L21 84 13.5 86.5 11 94 8.5 86.5 1 84 8.5 81.500Z" />
    </>
  ),
  () => (
    <>
      <path fill={INK} d="M42 3 80 1C81 22 76 36 77 52 78 62 82 68 82 77H15C11 65 20 57 33 54 43 51 47 42 46 28Z" />
      <path fill={CREAM} d="M13 79H83L79 99H62L58 91H10Z" />
      <path fill={INK} d="M13 84.500H82L81.2 88H11.600Z" />
      <path fill={CREAM} d="m61.5 17 3.3 8 8.7.7-6.7 5.6 2.1 8.5-7.4-4.6-7.5 4.6 2.2-8.5-6.7-5.6 8.7-.700Z" />
      <path fill="none" stroke={CREAM} strokeWidth="4" d="M24 68C28 63 34 61 41 60" />
    </>
  ),
);

/* ---- Indie Revival: a plectrum / a guitar ---- */
export const Indie = picture(
  () => (
    <g transform="rotate(-9 50 50)">
      <path fill={INK} d="M50 97C38 97 9 51 5 30 2 12 25 5 50 5S98 12 95 30C91 51 62 97 50 97Z" />
      <path fill={CREAM} d="M60 15 29 52 46 53 38 83 71 43 54 42Z" />
    </g>
  ),
  () => (
    <g transform="translate(9 9) rotate(38 45 45) scale(.82)">
      <path fill={INK} d="M45.5-2H54.500V50H45.500Z" />
      <path fill={INK} d="M43-17 57-19 59-1H44Z" />
      <path fill="none" stroke={CREAM} strokeWidth="1.8" d="M45.5 6H54.500M45.5 14H54.500M45.5 22H54.500M45.5 30H54.5" />
      <path fill={INK} d="M42 44C36 45 35 35 28 36 18 38 20 52 25 60 28 66 21 70 19 79 15 97 30 111 50 111S86 98 82 80C80 71 72 68 74 61 77 52 78 42 70 41 63 41 62 48 56 46Z" />
      <path fill={CREAM} d="M57 51C63 53 66 49 69 50 71 53 66 60 66 65 66 73 74 76 73 86 71 93 62 92 58 86L56 78H44V62H56Z" />
      <path fill={INK} d="M43 64H57V69H43ZM43 73H57V78H43Z" />
      <path fill={CREAM} d="M41 90H59V95H41Z" />
    </g>
  ),
);
