import { CATALOGUES } from "../../../catalogues";
import type { CatalogueDef } from "../../../catalogues/types";
import type { Library } from "../../../game/songs";
import { BLURB, CardLink, Credits, Sample, useCard, type HubProps } from "./parts";
import styles from "./Sleeves.module.css";

/** Each catalogue is a record: a sleeve with the disc peeking out. */
export function Sleeves({ library, onHelp }: HubProps) {
  return (
    <main className={styles.main}>
      <section className={styles.hero}>
        <div>
          <h1>Guess the song</h1>
          <p>{BLURB}</p>
          <button onClick={onHelp}>How it works</button>
        </div>
        <Sample className={styles.sample} />
      </section>

      <section className={styles.shelf} aria-label="Catalogues">
        {CATALOGUES.map((cat) => (
          <Record key={cat.id} cat={cat} library={library} />
        ))}
      </section>

      <footer className={styles.foot}>
        <span>More catalogues to come</span>
        <Credits />
      </footer>
    </main>
  );
}

function Record({ cat, library }: { cat: CatalogueDef; library: Library }) {
  const { songs, ready, streak, cta } = useCard(cat, library);
  return (
    <CardLink cat={cat} ready={ready} className={styles.record}>
      <span className={styles.art}>
        <span className={styles.disc} />
        <span className={styles.sleeve}>
          <b>{cat.name}</b>
          <cat.Motif className={styles.motif} />
        </span>
      </span>
      <span className={styles.info}>
        <span className={styles.cta}>{cta}</span>
        <span>{streak > 0 ? `${streak} day streak` : `${songs} songs`}</span>
      </span>
    </CardLink>
  );
}
