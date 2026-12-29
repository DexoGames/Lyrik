import { CATALOGUES } from "../catalogues";
import type { CatalogueDef } from "../catalogues/types";
import { DAILY_MAX, DAILY_ROUNDS, MAX_WORDS, MIN_WORDS } from "../game/scoring";
import { dailyStatsFrom, liveDailyStreak, readDailyStats, type DailyStats } from "../game/stats";
import type { Friend } from "./dexo-account.js";
import { docOf, saves, type Day } from "./saves";
import { loadAccount } from "./useAccount";
import styles from "./Account.module.css";

function make(tag: string, className: string, text = "") {
  const el = document.createElement(tag);
  el.className = className;
  el.textContent = text;
  return el;
}

/** A catalogue's name and a line about it, over a bar split into parts. */
function row(cat: CatalogueDef, text: string, parts: { win?: number; draw?: number; loss?: number }) {
  const el = make("div", `${styles.row} ${cat.theme.className}`);
  const bar = make("div", styles.bar);
  for (const part of ["win", "draw", "loss"] as const) {
    const piece = make("i", styles[part]);
    piece.style.flexGrow = String(parts[part] ?? 0);
    bar.append(piece);
  }
  el.append(make("span", "", cat.name), make("span", styles.count, text), bar);
  return el;
}

/** The bar is the average score out of 500. */
function recordRow(cat: CatalogueDef, s: DailyStats) {
  const average = Math.round(s.totalScore / s.played);
  const streak = liveDailyStreak(s);
  const text = `${average} average` + (streak > 1 ? `, ${streak} day streak` : "");
  return row(cat, text, { win: average, loss: Math.max(0, DAILY_MAX - average) });
}

/** The account panel's part for this site: how each catalogue's dailies are going. */
export function fillRecord(box: HTMLElement) {
  for (const cat of CATALOGUES) {
    const s = readDailyStats(cat.id);
    if (s.played) box.append(recordRow(cat, s));
  }
}

/** A friend's result comes from their browser, so it's checked before use. */
export function toDay(raw: unknown): Day {
  const { score, words } = (raw ?? {}) as Partial<Day>;
  const list = Array.isArray(words) ? words : [];
  return {
    score: Math.min(DAILY_MAX, Math.max(0, Math.round(Number(score)) || 0)),
    words: Array.from({ length: DAILY_ROUNDS }, (_, i) => {
      const n = Number(list[i]);
      return n >= MIN_WORDS && n <= MAX_WORDS ? Math.round(n) : 0;
    }),
  };
}

/** A friend's page: the dailies we've both finished, then their own record. */
export async function fillFriend(friend: Friend, box: HTMLElement) {
  try {
    const { rpc } = await loadAccount();
    const theirs = await rpc<Record<string, Record<string, unknown>>>("daily_against", {
      friend: friend.id,
      app_name: "lyrik",
    });
    const against: HTMLElement[] = [];
    const record: HTMLElement[] = [];
    for (const cat of CATALOGUES) {
      const mine = saves.get<Day>(docOf(cat.id));
      const days = Object.fromEntries(
        Object.entries(theirs[docOf(cat.id)] ?? {}).map(([k, v]) => [k, toDay(v)]),
      );
      const gaps = Object.keys(days).filter((k) => mine[k]).map((k) => mine[k].score - days[k].score);
      const win = gaps.filter((g) => g > 0).length;
      const loss = gaps.filter((g) => g < 0).length;
      const draw = gaps.length - win - loss;
      if (gaps.length) {
        const text = `${win} won, ${loss} lost` + (draw ? `, ${draw} drawn` : "");
        against.push(row(cat, text, { win, draw, loss }));
      }
      const s = dailyStatsFrom(days);
      if (s.played) record.push(recordRow(cat, s));
    }
    if (!record.length) return box.append(make("p", styles.none, "No dailies finished yet"));
    if (against.length) box.append(make("h3", styles.heading, "You against them"), ...against);
    box.append(make("h3", styles.heading, "Their record"), ...record);
  } catch {
    box.append(make("p", styles.none, "Couldn't load their dailies"));
  }
}
