import { cx } from "../lib/cx";
import { toDay } from "./rows";
import { docOf, type Day } from "./saves";
import { useFriendsToday } from "./useAccount";
import styles from "./Account.module.css";

interface Props {
  catalogueId: string;
  dayKey: string;
  mine: Day;
}

/** Everyone's score on the same daily, best first. Only shown once yours is finished. */
export function FriendsToday({ catalogueId, dayKey, mine }: Props) {
  const today = useFriendsToday("lyrik", docOf(catalogueId), dayKey);
  if (!today) return null;
  const everyone = [
    { id: "me", name: "You", src: today.src, day: mine },
    ...today.friends.map(({ result, ...f }) => ({ ...f, day: toDay(result) })),
  ].sort((a, b) => b.day.score - a.day.score);

  return (
    <ol className={styles.today} aria-label="Friends today">
      {everyone.map(({ id, name, src, day }) => (
        <li key={id} className={cx(id === "me" && styles.me)}>
          <img src={src} alt="" />
          <span className={styles.name}>{name}</span>
          <span className={styles.pips} aria-hidden>
            {day.words.map((n, i) => (
              <i key={i} data-bucket={n || "x"} />
            ))}
          </span>
          <b>{day.score}</b>
        </li>
      ))}
    </ol>
  );
}
