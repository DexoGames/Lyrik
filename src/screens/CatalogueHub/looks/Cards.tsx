import { CATALOGUES } from "../../../catalogues";
import type { CatalogueDef } from "../../../catalogues/types";
import type { Library } from "../../../game/songs";
import { BLURB, CardLink, Credits, Sample, useCard, type HubProps } from "./parts";
import styles from "./Cards.module.css";

/** The page as it was, in the new style. */
export function Cards({ library, onHelp }: HubProps) {
  return (
    <main className={styles.main}>
      <section className={styles.hero}>
        <Sample />
        <h1>Guess the song</h1>
        <p>{BLURB}</p>
        <button onClick={onHelp}>How it works</button>
      </section>
      <section className={styles.shelf} aria-label="Catalogues">
        {CATALOGUES.map((cat) => (
          <Card key={cat.id} cat={cat} library={library} />
        ))}
      </section>
      <Credits className={styles.credits} />
    </main>
  );
}

function Card({ cat, library }: { cat: CatalogueDef; library: Library }) {
  const { songs, ready, streak, cta } = useCard(cat, library);
  return (
    <CardLink cat={cat} ready={ready} className={styles.card}>
      <span className={styles.art}>
        <cat.Motif className={styles.motif} />
      </span>
      <span className={styles.body}>
        <b>{cat.name}</b>
        <span>
          {songs} songs{streak > 0 && `, ${streak} day streak`}
        </span>
        <span className={styles.cta}>{cta}</span>
      </span>
    </CardLink>
  );
}
