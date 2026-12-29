import { CATALOGUES } from "../../../catalogues";
import type { CatalogueDef } from "../../../catalogues/types";
import type { Library } from "../../../game/songs";
import { BLURB, CardLink, Credits, Sample, useCard, type HubProps } from "./parts";
import styles from "./Wall.module.css";

/** One screen of solid colour: the game on the left, the catalogues beside it. */
export function Wall({ library, onHelp }: HubProps) {
  return (
    <main className={styles.main}>
      <section className={styles.hero}>
        <Sample className={styles.sample} />
        <h1>Guess the song</h1>
        <p>{BLURB}</p>
        <button onClick={onHelp}>How it works</button>
        <Credits className={styles.credits} />
      </section>
      <section className={styles.wall} aria-label="Catalogues">
        {CATALOGUES.map((cat) => (
          <Block key={cat.id} cat={cat} library={library} />
        ))}
      </section>
    </main>
  );
}

function Block({ cat, library }: { cat: CatalogueDef; library: Library }) {
  const { songs, ready, streak, cta } = useCard(cat, library);
  return (
    <CardLink cat={cat} ready={ready} className={styles.block}>
      <h2>{cat.name}</h2>
      <span className={styles.songs}>
        {songs} songs{streak > 0 && `, ${streak} day streak`}
      </span>
      <span className={styles.cta}>{cta}</span>
      <cat.Motif className={styles.motif} />
    </CardLink>
  );
}
