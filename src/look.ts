/* Preview only: ?hub= ?page= ?words= ?logo= pick between designs. */
const root = typeof document === "undefined" ? null : document.documentElement;
if (root) {
  const q = new URLSearchParams(location.search);
  for (const k of ["hub", "page", "words", "logo"]) root.dataset[k] = q.get(k) ?? "1";
}
export const look = (k: string) => root?.dataset[k];
