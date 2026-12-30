import { useCallback, useEffect, useMemo, useReducer, useRef } from "react";
import type { SongSet } from "./songs";
import type { Mode, Song } from "./types";
import { count } from "../account/dexo-count.js";
import { docOf, saves } from "../account/saves";
import { ymd } from "../lib/rng";
import { recordDaily, recordRun } from "./stats";
import {
  makeReducer,
  startGame,
  summarise,
  type Action,
  type GameState,
} from "./engine";

/** A daily in progress survives a refresh, and carries on from another device. */
function restoreDaily(set: SongSet): GameState {
  const { t: _, ...saved } = saves.get<GameState>("today")[set.id] ?? {};
  if (
    "queue" in saved &&
    saved.dayKey === ymd() &&
    saved.catalogueId === set.id &&
    saved.queue.every((id) => set.byId.has(id))
  ) {
    // Infinity does not survive JSON; daily has no lives to restore anyway.
    return { ...saved, lives: Infinity };
  }
  return startGame("daily", set);
}

const untouched = ({ results, round }: GameState) =>
  !results.length && !round?.guesses.length && round?.snippet.len === round?.seed.len;

export interface Game {
  state: GameState;
  song: Song | null;
  dispatch: (a: Action) => void;
  reveal: (side: "before" | "after") => void;
  guess: (songId: string) => void;
  skip: () => void;
  next: () => void;
  restart: () => void;
}

export function useGame(mode: Mode, set: SongSet): Game {
  const reducer = useMemo(() => makeReducer(set), [set]);
  const [state, dispatch] = useReducer(
    reducer,
    null,
    () => (mode === "daily" ? restoreDaily(set) : startGame(mode, set)),
  );

  // Persist an in-progress daily after every move, unless it's been left open past midnight.
  const current = useRef(state);
  const recorded = useRef(false); // so it only happens once
  const moved = useRef(false); // whether they've done anything yet on this visit
  current.current = state;
  useEffect(() => {
    if (state.mode !== "daily" || state.dayKey !== ymd()) return;
    saves.put("today", state.catalogueId, state);
  }, [state]);

  // Pick up moves made on another device.
  useEffect(() => {
    if (mode !== "daily") return;
    return saves.onChange(() => {
      if (current.current.dayKey !== ymd()) return;
      const saved = restoreDaily(set);
      if (JSON.stringify(saved) === JSON.stringify(current.current)) return;
      recorded.current = false;
      dispatch({ type: "load", state: saved });
    });
  }, [mode, set]);

  // Record the finished game.
  useEffect(() => {
    if (state.phase !== "over" || recorded.current) return;
    recorded.current = true;
    const { results, score, solved } = summarise(state);
    if (moved.current) count("finish", docOf(state.catalogueId), state.mode, solved);
    if (state.mode === "daily" && state.dayKey) {
      recordDaily(state.catalogueId, state.dayKey, score, results);
    } else if (state.mode === "run") {
      recordRun(state.catalogueId, score, solved, state.bestStreak);
    }
  }, [state.phase, state.mode, state.dayKey, state.catalogueId]);

  const song = state.round ? (set.byId.get(state.round.songId) ?? null) : null;

  const move = useCallback((a: Action) => {
    if (!moved.current) count(untouched(current.current) ? "start" : "continue", docOf(set.id), mode);
    moved.current = true;
    dispatch(a);
  }, [mode, set]);
  const reveal = useCallback((side: "before" | "after") => move({ type: "reveal", side }), [move]);
  const guess = useCallback((songId: string) => move({ type: "guess", songId }), [move]);
  const skip = useCallback(() => move({ type: "skip" }), [move]);
  const next = useCallback(() => move({ type: "next" }), [move]);
  const restart = useCallback(() => {
    recorded.current = false;
    moved.current = false;
    dispatch({ type: "restart" });
  }, []);

  return { state, song, dispatch, reveal, guess, skip, next, restart };
}
