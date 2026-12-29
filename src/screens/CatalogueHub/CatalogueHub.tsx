import { Link } from "react-router-dom";
import { CATALOGUES } from "../../catalogues";
import type { CatalogueDef } from "../../catalogues/types";
import { liveDailyStreak, playedToday } from "../../game/stats";
import { useStats } from "../../game/useStats";
import type { Library } from "../../game/songs";
import { MAX_WORDS, MIN_WORDS } from "../../game/scoring";
import { cx } from "../../lib/cx";
import styles from "./CatalogueHub.module.css";

/** The hero, laid out like a round: three words, then one you took as a hint.
    Never a real lyric. */
const HERO = ["stuck", "in", "your", "head"];

/** The front door. You pick a CATALOGUE; the modes live inside it. */
export function CatalogueHub({ library, onHelp }: { library: Library; onHelp: () => void }) {
  return (
    <main className={styles.main}>
      <section className={styles.hero}>
        <div className={styles.sample} aria-hidden>
          <i>…</i>
          {HERO.map((w) => (
            <span key={w}>{w}</span>
          ))}
          <i>…</i>
        </div>
        <h1>Guess the song</h1>
        <p>
          {MIN_WORDS} words from anywhere in a song, ignoring punctuation and line breaks. Stuck? Take one more from
          before or after, up to {MAX_WORDS}. The fewer you need, the higher you score.
        </p>
        <button onClick={onHelp}>How it works</button>
      </section>
      <section className={styles.shelf} aria-label="Catalogues">
        {CATALOGUES.map((cat) => (
          <Card key={cat.id} cat={cat} library={library} />
        ))}
      </section>
      <p className={styles.credits}>
        Lyrics fetched at build time from{" "}
        <a href="https://lrclib.net" target="_blank" rel="noopener noreferrer">
          LRCLIB
        </a>
        , never stored here
      </p>
    </main>
  );
}

function Card({ cat, library }: { cat: CatalogueDef; library: Library }) {
  const songs = library.sets.get(cat.id)?.songs.length ?? 0;
  const { daily } = useStats(cat.id);
  const streak = liveDailyStreak(daily);
  const inside = (
    <>
      <span className={styles.art}>
        <cat.Motif className={styles.motif} />
      </span>
      <span className={styles.body}>
        <b>{cat.name}</b>
        <span>
          {songs} songs{streak > 0 && `, ${streak} day streak`}
        </span>
        <span className={styles.cta}>
          {songs === 0 ? "Song data not built" : playedToday(daily) ? "Played today" : "Play"}
        </span>
      </span>
    </>
  );
  if (songs === 0) return <div className={cx(styles.card, styles.off, cat.theme.className)}>{inside}</div>;
  return (
    <Link to={`/${cat.id}`} className={cx(styles.card, cat.theme.className)}>
      {inside}
    </Link>
  );
}
