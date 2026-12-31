import { useCallback, useRef } from "react";
import { useNavigate } from "react-router-dom";
import type { EndlessResult, LyrikResult } from "../../account/dexo-results.js";
import type { CatalogueDef } from "../../catalogues/types";
import { DAILY_MAX } from "../../game/scoring";
import { IconClose } from "../../icons";
import { plural } from "../../lib/plural";
import { Button } from "../Button/Button";
import { Modal } from "../Modal/Modal";
import styles from "./SharedResult.module.css";

interface Props {
  result: LyrikResult | EndlessResult | null;
  catalogue: CatalogueDef;
}

/** How somebody else did, from the link they shared. */
export function SharedResult({ result, catalogue }: Props) {
  const navigate = useNavigate();
  const close = useCallback(() => navigate(`/${catalogue.id}`, { replace: true }), [navigate, catalogue.id]);
  // Keeps the last one on show while the box fades out.
  const last = useRef(result);
  if (result) last.current = result;
  const r = last.current;
  if (!r) return null;

  return (
    <Modal
      title={`${catalogue.name} ${r.endless ? "Endless" : `#${r.puzzle}`}`}
      open={Boolean(result)}
      onClose={close}
    >
      <div className={styles.score}>
        {r.endless ? r.solved : r.score}
        <small>{r.endless ? ` ${plural(r.solved, { one: "song", many: "songs" })}` : `/${DAILY_MAX}`}</small>
      </div>
      {r.endless ? (
        <p className={styles.facts}>
          {r.score} points, best streak {r.streak}
        </p>
      ) : (
        <ol className={styles.songs} aria-label="Words needed for each song">
          {r.songs.map((s, i) => (
            <li key={i} data-bucket={s?.words ?? "x"} className={s?.wrong ? styles.marked : undefined}>
              {s ? s.words : <IconClose size={26} aria-label="Missed" />}
              {s && s.wrong > 0 && (
                <span aria-label={`${s.wrong} wrong first`}>
                  {Array.from({ length: s.wrong }, (_, n) => (
                    <IconClose key={n} size={10} />
                  ))}
                </span>
              )}
            </li>
          ))}
        </ol>
      )}
      <Button
        size="lg"
        className={styles.play}
        onClick={() => navigate(`/${catalogue.id}/${r.endless ? "run" : "daily"}`, { replace: true })}
      >
        {r.endless ? "Play endless" : "Play today's"}
      </Button>
    </Modal>
  );
}
