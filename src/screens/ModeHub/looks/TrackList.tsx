import { Link } from "react-router-dom";
import { cx } from "../../../lib/cx";
import { Back, Records, useModes, type PageProps } from "./parts";
import styles from "./TrackList.module.css";

/** The record taken off the shelf: sleeve on one side, its track list on the other. */
export function TrackList({ catalogue, set }: PageProps) {
  return (
    <main className={styles.main}>
      <Back className={styles.back} />
      <div className={styles.album}>
        <div className={styles.art} aria-hidden>
          <span className={styles.disc} />
          <span className={styles.sleeve}>
            <catalogue.Motif className={styles.motif} />
          </span>
        </div>
        <div className={styles.text}>
          <h1>{catalogue.name}</h1>
          <p>{catalogue.copy.intro}</p>
          <b>{set.songs.length} songs in play</b>
        </div>
      </div>
      <section className={styles.tracks} aria-label="Modes">
        {useModes(catalogue).map((m) => (
          <Link key={m.path} to={m.to} className={cx(styles.track, m.tone)}>
            <span className={styles.name}>{m.name}</span>
            <span className={styles.blurb}>{m.blurb}</span>
            <b>{m.tag}</b>
            <span className={styles.cta}>{m.cta}</span>
          </Link>
        ))}
      </section>
      <Records catalogue={catalogue} className={styles.records} />
    </main>
  );
}
