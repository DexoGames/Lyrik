import { describe, expect, it } from "vitest";
import { dailyStatsFrom, type DailyStats } from "./stats";

const day = (score: number, ...words: number[]) => ({ score, words });
const past = (more: Partial<DailyStats>): DailyStats => ({
  played: 0, currentStreak: 0, maxStreak: 0, bestScore: 0, totalScore: 0, solved: 0, rounds: 0, lastYmd: null,
  dist: { "3": 0, "4": 0, "5": 0, "6": 0, "7": 0, x: 0 }, ...more,
});

describe("dailyStatsFrom", () => {
  it("counts streaks across months and restarts them after a gap", () => {
    const s = dailyStatsFrom({
      "2026-12-01": day(300, 3, 3, 3, 0, 0),
      "2026-11-30": day(100, 3, 0, 0, 0, 0),
      "2026-12-04": day(200, 4, 5, 6, 7, 0),
    });
    expect(s).toMatchObject({ played: 3, currentStreak: 1, maxStreak: 2, bestScore: 300, totalScore: 600, solved: 8, rounds: 15, lastYmd: "2026-12-04" });
    expect(s.dist).toEqual({ "3": 4, "4": 1, "5": 1, "6": 1, "7": 1, x: 7 });
  });
  it("carries on a streak from the older totals", () => {
    const old = past({ played: 9, currentStreak: 9, maxStreak: 9, bestScore: 450, lastYmd: "2026-12-23" });
    const older = past({ played: 2, currentStreak: 2, maxStreak: 2, lastYmd: "2026-10-02" });
    const s = dailyStatsFrom({ "2026-12-24": day(100, 3, 0, 0, 0, 0) }, [old, older]);
    expect(s).toMatchObject({ played: 12, currentStreak: 10, maxStreak: 10, bestScore: 450 });
  });
  it("reads totals saved before a seventh word was possible", () => {
    const old = past({ played: 1, dist: { "3": 2, "4": 0, "5": 0, "6": 1, x: 2 } as DailyStats["dist"] });
    expect(dailyStatsFrom({ "2026-12-24": day(30, 7, 0, 0, 0, 0) }, [old]).dist).toEqual({ "3": 2, "4": 0, "5": 0, "6": 1, "7": 1, x: 6 });
  });
});
