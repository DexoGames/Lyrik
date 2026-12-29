import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import type { CatalogueDef } from "../../../catalogues/types";
import type { SongSet } from "../../../game/songs";
import { useStats } from "../../../game/useStats";
import { liveDailyStreak, playedToday } from "../../../game/stats";
import { DAILY_MAX } from "../../../game/scoring";
import { puzzleNumber } from "../../../lib/rng";
import { cx } from "../../../lib/cx";
import { IconCalendar, IconInfinity, IconLeft, IconNote } from "../../../icons";
import styles from "./parts.module.css";

export interface PageProps {
  catalogue: CatalogueDef;
  set: SongSet;
}

export function Back({ className }: { className?: string }) {
  return (
    <Link to="/" state={{ showHub: true }} className={cx(styles.back, className)}>
      <IconLeft size={15} />
      All catalogues
    </Link>
  );
}

/**
 * Daily keeps the catalogue's own colour: it is the headline mode. Endless and
 * Practice take fixed ones, so they look the same whichever artist you are inside.
 */
export function useModes(catalogue: CatalogueDef) {
  const { daily } = useStats(catalogue.id);
  const done = playedToday(daily);
  return [
    { path: "daily", icon: IconCalendar, name: "Daily", tone: styles.daily, cta: done ? "See today's result" : `Play #${puzzleNumber()}`, ...catalogue.copy.modes.daily },
    { path: "run", icon: IconInfinity, name: "Endless", tone: styles.endless, cta: "Play", ...catalogue.copy.modes.run },
    { path: "practice", icon: IconNote, name: "Practice", tone: styles.practice, cta: "Play", ...catalogue.copy.modes.practice },
  ].map((m) => ({ ...m, to: `/${catalogue.id}/${m.path}` }));
}

export function Records({ catalogue, className }: { catalogue: CatalogueDef; className?: string }) {
  const { daily, run } = useStats(catalogue.id);
  const fact = (n: ReactNode, label: string) => (
    <div>
      <dd>{n}</dd>
      <dt>{label}</dt>
    </div>
  );
  return (
    <dl className={cx(styles.records, className)}>
      {fact(daily.played, "Dailies")}
      {fact(liveDailyStreak(daily), "Streak")}
      {fact(daily.maxStreak, "Best streak")}
      {fact(`${daily.bestScore}/${DAILY_MAX}`, "Best daily")}
      {fact(run.bestScore, "Best run")}
    </dl>
  );
}
