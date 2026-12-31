import type { CatalogueDef } from "../catalogues/types";
import type { RoundResult } from "../game/types";
import { bucketOf, type Bucket } from "../game/stats";
import { DAILY_MAX } from "../game/scoring";
import { SHARE, endlessPath, lyrikPath } from "../account/dexo-results.js";

/** A link that shows the result wherever it's pasted. */
const link = (path: string | null, catalogue: CatalogueDef) =>
  path ? `${SHARE}/${path}` : `https://lyrik.dexo.games/${catalogue.id}`;

/** Word count → square. Three words is green; seven is scraping home. */
const SQUARE: Record<Bucket, string> = {
  "3": "🟩",
  "4": "🟨",
  "5": "🟧",
  "6": "🟥",
  "7": "🟪",
  x: "⬛",
};

function cell(r: RoundResult): string {
  const b = bucketOf(r);
  return b === "x" ? `${SQUARE.x}—` : `${SQUARE[b]}${b}`;
}

/** Spoiler-free result: word counts only, never a title or a lyric. */
export function buildDailyShare(
  catalogue: CatalogueDef,
  puzzleNo: number,
  score: number,
  results: RoundResult[],
): string {
  const grid = results.map(cell).join(" ");
  const songs = results.map((r) => (r.won ? { words: r.words, wrong: r.wrongGuesses } : null));
  const path = lyrikPath({ catalogue: catalogue.id, puzzle: puzzleNo, score, songs });
  return (
    `Lyrik · ${catalogue.name} #${puzzleNo} - ${score}/${DAILY_MAX}\n` +
    `${grid}\n` +
    link(path, catalogue)
  );
}

export function buildRunShare(
  catalogue: CatalogueDef,
  score: number,
  solved: number,
  bestStreak: number,
): string {
  return (
    `Lyrik · ${catalogue.name} - endless\n` +
    `${solved} song${solved === 1 ? "" : "s"} · ${score} pts · best streak ${bestStreak}\n` +
    link(endlessPath({ catalogue: catalogue.id, solved, score, streak: bestStreak }), catalogue)
  );
}

/** Native share sheet on mobile, clipboard everywhere else. */
export async function shareText(text: string): Promise<"shared" | "copied" | "failed"> {
  const canShare =
    typeof navigator !== "undefined" &&
    typeof navigator.share === "function" &&
    // Desktop Chrome exposes share() but routes it oddly; prefer the clipboard there.
    /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  if (canShare) {
    try {
      await navigator.share({ text });
      return "shared";
    } catch (err) {
      // User dismissed the sheet — don't fall through to a surprise copy.
      if (err instanceof Error && err.name === "AbortError") return "failed";
    }
  }
  try {
    await navigator.clipboard.writeText(text);
    return "copied";
  } catch {
    return "failed";
  }
}
