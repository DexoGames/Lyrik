/* Preview only: ?hub= ?page= ?words= ?logo= pick between designs. */
const q = new URLSearchParams(location.search);
for (const k of ["hub", "page", "words", "logo"]) document.documentElement.dataset[k] = q.get(k) ?? "1";
export const look = (k: string) => document.documentElement.dataset[k];
