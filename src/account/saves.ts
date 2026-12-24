import { CATALOGUES } from "../catalogues";
import type { GameState } from "../game/engine";
import type { DailyStats, RunStats } from "../game/stats";
import { ymd } from "../lib/rng";
import { keysFrom, load, remove } from "../lib/storage";
import { createSaves } from "./dexo-saves.js";

/** One finished daily, saved under its catalogue and UTC day. */
export interface Day {
  score: number;
  /** Words showing when each song was named, or 0 if it was missed. */
  words: number[];
}

/** The account's name for a catalogue's dailies, which only allows letters. */
export const docOf = (catalogueId: string) => catalogueId.replace(/[^a-z]/g, "");

/** How far through a daily someone is, so the furthest along wins between devices. */
export function progress(s: GameState): number {
  const day = Number((s.dayKey ?? "0").replace(/-/g, ""));
  const round = s.phase === "playing" && s.round ? s.round.snippet.len + s.round.guesses.length : 0;
  return day * 1000 + s.results.length * 20 + (s.phase === "over" ? 15 : round);
}

/**
 * Everything worth keeping: in this browser, and in the player's account when
 * they're signed in. `past` holds the daily totals from before days were saved
 * one by one, and `runs` the endless records.
 */
export const saves = createSaves({
  app: "lyrik",
  docs: [...CATALOGUES.map((c) => docOf(c.id)), "today", "past", "runs"],
  rank: { today: progress },
});

/** Brings over what older versions of the site saved. */
function moveOld() {
  const day = ymd();
  for (const { id } of CATALOGUES) {
    const daily = load<DailyStats | null>(`stats:daily:${id}`, null);
    if (daily) saves.put("past", saves.mine(id), daily);
    const run = load<RunStats | null>(`stats:run:${id}`, null);
    if (run) saves.put("runs", saves.mine(id), run);
    const today = load<GameState | null>(`daily:${id}:${day}`, null);
    if (today) saves.put("today", id, today);
  }
  for (const old of ["stats:", "daily:"]) keysFrom(old).forEach(remove);
}

moveOld();
void saves.start();
