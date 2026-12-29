import { docOf, saves, type Day } from "../account/saves";
import { load, save } from "../lib/storage";
import { previousYmd, ymd } from "../lib/rng";
import { MAX_WORDS, MIN_WORDS } from "./scoring";
import type { RoundResult } from "./types";

/** Histogram buckets: how many words it took, or "x" for a round not solved. */
export type Bucket = "3" | "4" | "5" | "6" | "7" | "x";
export const BUCKETS: Bucket[] = ["3", "4", "5", "6", "7", "x"];

export function bucketOf(r: RoundResult): Bucket {
  if (!r.won) return "x";
  return String(Math.min(Math.max(r.words, MIN_WORDS), MAX_WORDS)) as Bucket;
}

export interface DailyStats {
  /** dailies finished */
  played: number;
  currentStreak: number;
  maxStreak: number;
  bestScore: number;
  totalScore: number;
  /** rounds solved across all dailies */
  solved: number;
  rounds: number;
  lastYmd: string | null;
  dist: Record<Bucket, number>;
}

export interface RunStats {
  runs: number;
  bestScore: number;
  bestStreak: number;
  totalSolved: number;
}

const EMPTY_DAILY: DailyStats = {
  played: 0,
  currentStreak: 0,
  maxStreak: 0,
  bestScore: 0,
  totalScore: 0,
  solved: 0,
  rounds: 0,
  lastYmd: null,
  dist: { "3": 0, "4": 0, "5": 0, "6": 0, "7": 0, x: 0 },
};

const EMPTY_RUN: RunStats = { runs: 0, bestScore: 0, bestStreak: 0, totalSolved: 0 };

/** Works out the record from each finished daily, on top of any older totals. */
export function dailyStatsFrom(days: Record<string, Day>, past: DailyStats[] = []): DailyStats {
  const s: DailyStats = { ...EMPTY_DAILY, dist: { ...EMPTY_DAILY.dist } };
  for (const p of past) {
    s.played += p.played;
    s.totalScore += p.totalScore;
    s.solved += p.solved;
    s.rounds += p.rounds;
    s.bestScore = Math.max(s.bestScore, p.bestScore);
    s.maxStreak = Math.max(s.maxStreak, p.maxStreak);
    for (const b of BUCKETS) s.dist[b] += p.dist?.[b] ?? 0;
    // The streak carries on from whichever device played last.
    if (p.lastYmd && p.lastYmd >= (s.lastYmd ?? "")) {
      s.currentStreak = p.lastYmd === s.lastYmd ? Math.max(s.currentStreak, p.currentStreak) : p.currentStreak;
      s.lastYmd = p.lastYmd;
    }
  }
  for (const day of Object.keys(days).sort()) {
    const { score, words } = days[day];
    s.played += 1;
    s.totalScore += score;
    s.bestScore = Math.max(s.bestScore, score);
    s.rounds += words.length;
    s.solved += words.filter(Boolean).length;
    for (const n of words) s.dist[n ? (String(n) as Bucket) : "x"] += 1;
    if (day > (s.lastYmd ?? "")) {
      s.currentStreak = s.lastYmd === previousYmd(day) ? s.currentStreak + 1 : 1;
      s.lastYmd = day;
    }
    s.maxStreak = Math.max(s.maxStreak, s.currentStreak);
  }
  return s;
}

/* Records are per catalogue: a Beatles streak has nothing to say about anyone else's. */

export function readDailyStats(catalogueId: string): DailyStats {
  return dailyStatsFrom(
    saves.get<Day>(docOf(catalogueId)),
    saves.everyDevice<DailyStats>("past", catalogueId),
  );
}

export function readRunStats(catalogueId: string): RunStats {
  const s = { ...EMPTY_RUN };
  for (const r of saves.everyDevice<RunStats>("runs", catalogueId)) {
    s.runs += r.runs;
    s.bestScore = Math.max(s.bestScore, r.bestScore);
    s.bestStreak = Math.max(s.bestStreak, r.bestStreak);
    s.totalSolved += r.totalSolved;
  }
  return s;
}

export const toDay = (score: number, results: RoundResult[]): Day => ({
  score,
  words: results.map((r) => (r.won ? Number(bucketOf(r)) : 0)),
});

/** Record a finished daily. Replaying today won't double-count. */
export function recordDaily(
  catalogueId: string,
  dayKey: string,
  score: number,
  results: RoundResult[],
): void {
  if (saves.get(docOf(catalogueId))[dayKey]) return;
  if (saves.everyDevice<DailyStats>("past", catalogueId).some((p) => p.lastYmd === dayKey)) return;
  saves.put(docOf(catalogueId), dayKey, toDay(score, results));
}

/** A daily streak survives only while today's or yesterday's puzzle is the last one played. */
export function liveDailyStreak(s: DailyStats, today = ymd()): number {
  if (!s.lastYmd) return 0;
  if (s.lastYmd === today || s.lastYmd === previousYmd(today)) return s.currentStreak;
  return 0;
}

/** True once today's daily for this catalogue has been finished. */
export function playedToday(s: DailyStats, today = ymd()): boolean {
  return s.lastYmd === today;
}

export function recordRun(
  catalogueId: string,
  score: number,
  solved: number,
  bestStreak: number,
): void {
  // This browser's own total. readRunStats adds up the rest.
  const key = saves.mine(catalogueId);
  const s: RunStats = saves.get<RunStats>("runs")[key] ?? EMPTY_RUN;
  saves.put("runs", key, {
    runs: s.runs + 1,
    bestScore: Math.max(s.bestScore, score),
    bestStreak: Math.max(s.bestStreak, bestStreak),
    totalSolved: s.totalSolved + solved,
  });
}

const LAST_CATALOGUE_KEY = "last-catalogue";

/** Remembers the last catalogue actually visited, so a return trip can skip the shelf. */
export function readLastCatalogue(): string | null {
  return load<string | null>(LAST_CATALOGUE_KEY, null);
}

export function recordLastCatalogue(catalogueId: string): void {
  save(LAST_CATALOGUE_KEY, catalogueId);
}
