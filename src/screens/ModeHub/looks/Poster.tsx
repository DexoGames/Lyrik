import { Link } from "react-router-dom";
import { cx } from "../../../lib/cx";
import { Back, Records, useModes, type PageProps } from "./parts";
import styles from "./Poster.module.css";

/** A strip of the artist's colour across the top, the three modes under it. */
export function Poster({ catalogue, set }: PageProps) {
  return (
    <main>
      <header className={styles.band}>
        <div className={styles.inner}>
          <Back className={styles.back} />
          <div className={styles.text}>
            <h1>{catalogue.name}</h1>
            <p>{catalogue.copy.intro}</p>
            <b>{set.songs.length} songs in play</b>
          </div>
          <catalogue.Motif className={styles.motif} />
        </div>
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
        <Records catalogue={catalogue} className={styles.records} />
      </div>
    </main>
  );
}
