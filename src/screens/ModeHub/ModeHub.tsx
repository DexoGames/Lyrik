import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import type { CatalogueDef } from "../../catalogues/types";
import type { SongSet } from "../../game/songs";
import { useStats } from "../../game/useStats";
import { liveDailyStreak, playedToday } from "../../game/stats";
import { DAILY_MAX } from "../../game/scoring";
import { puzzleNumber } from "../../lib/rng";
import { cx } from "../../lib/cx";
import { IconCalendar, IconInfinity, IconLeft, IconNote } from "../../icons";
import styles from "./ModeHub.module.css";

/** Inside a catalogue: the artist down one side, today's puzzle and the other modes on the other. */
export function ModeHub({ catalogue, set }: { catalogue: CatalogueDef; set: SongSet }) {
  return (
    <main className={styles.main}>
      <header className={styles.side}>
        <Link to="/" state={{ showHub: true }} className={styles.back}>
          <IconLeft size={15} />
          All catalogues
        </Link>
        <h1>{catalogue.name}</h1>
        <catalogue.Motif className={styles.motif} />
        <p>{catalogue.copy.intro}</p>
        <b>{set.songs.length} songs in play</b>
      </header>
      <div className={styles.rest}>
        <section className={styles.modes} aria-label="Modes">
          {useModes(catalogue).map((m) => (
            <Link key={m.path} to={m.to} className={cx(styles.mode, m.tone)}>
              <span className={styles.name}>
                {m.name}
                <m.icon size={24} />
              </span>
              <b>{m.tag}</b>
              <span className={styles.blurb}>{m.blurb}</span>
              <span className={styles.cta}>{m.cta}</span>
            </Link>
          ))}
        </section>
        <Records catalogue={catalogue} />
      </div>
    </main>
  );
}

/**
 * Daily keeps the catalogue's own colour: it is the headline mode. Endless and
 * Practice take fixed ones, so they look the same whichever artist you are inside.
 */
function useModes(catalogue: CatalogueDef) {
  const { daily } = useStats(catalogue.id);
  const done = playedToday(daily);
  return [
    { path: "daily", icon: IconCalendar, name: "Daily", tone: styles.daily, cta: done ? "See today's result" : `Play #${puzzleNumber()}`, ...catalogue.copy.modes.daily },
    { path: "run", icon: IconInfinity, name: "Endless", tone: styles.endless, cta: "Play", ...catalogue.copy.modes.run },
    { path: "practice", icon: IconNote, name: "Practice", tone: styles.practice, cta: "Play", ...catalogue.copy.modes.practice },
  ].map((m) => ({ ...m, to: `/${catalogue.id}/${m.path}` }));
}

function Records({ catalogue }: { catalogue: CatalogueDef }) {
  const { daily, run } = useStats(catalogue.id);
  const fact = (n: ReactNode, label: string) => (
    <div>
      <dd>{n}</dd>
      <dt>{label}</dt>
    </div>
  );
  return (
    <dl className={styles.records}>
      {fact(daily.played, "Dailies")}
      {fact(liveDailyStreak(daily), "Streak")}
      {fact(daily.maxStreak, "Best streak")}
      {fact(`${daily.bestScore}/${DAILY_MAX}`, "Best daily")}
      {fact(run.bestScore, "Best run")}
    </dl>
  );
}
