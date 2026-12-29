import { Link } from "react-router-dom";
import { cx } from "../../../lib/cx";
import { Back, Records, useModes, type PageProps } from "./parts";
import styles from "./Split.module.css";

/** The artist down one side, today's puzzle and the other modes on the other. */
export function Split({ catalogue, set }: PageProps) {
  return (
    <main className={styles.main}>
      <header className={styles.side}>
        <Back />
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
        <Records catalogue={catalogue} className={styles.records} />
      </div>
    </main>
  );
}
