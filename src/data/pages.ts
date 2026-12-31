export const SITE = "https://lyrik.dexo.games";
export const HOME_TITLE = "Lyrik | Guess the Song from Three Words";

/** How each catalogue is described to search engines, by its id. */
export const SEARCH: Record<string, { name: string; description: string }> = {
  "the-beatles": {
    name: "Beatles",
    description: "Guess Beatles songs from three words of their lyrics, from the lovable mop-tops to the jaded rockstars.",
  },
  musicals: {
    name: "Musicals",
    description: "Guess songs from musicals from three words of their lyrics, including Disney hits, Broadway classics and more.",
  },
  abba: {
    name: "ABBA",
    description: "Everyone loves ABBA, right? See how many of their songs you can name from three words of the lyrics.",
  },
  "indie-revival": {
    name: "Indie",
    description: "Guess songs by Fontaines D.C., Wunderhorse, Inhaler and more Irish and UK guitar bands from three words of their lyrics.",
  },
};

interface Page {
  path: string;
  title: string;
  description: string;
  /** Its link preview, drawn by Accounts/share/previews. */
  image: string;
  alt: string;
  /** The page search engines should show. Endless and practice point at their catalogue. */
  canonical: string;
}

/** Every page besides the shelf. The build writes a real HTML file for each. */
export const PAGES: Page[] = Object.entries(SEARCH).flatMap(([id, { name, description }]) => {
  const home = `/${id}`;
  const picture = { image: `/og-${id}.png`, alt: `Lyrik: guess the lyrics, ${name}` };
  return [
    { path: home, title: `${name} Lyrics Game | Lyrik`, description: `${description} Free daily, endless and practice modes.`, canonical: home, ...picture },
    { path: `${home}/daily`, title: `Daily ${name} Lyrics Game | Lyrik`, description: `${description} Five new songs every day, the same for everyone.`, canonical: `${home}/daily`, ...picture },
    { path: `${home}/run`, title: `Endless ${name} Lyrics Game | Lyrik`, description, canonical: home, ...picture },
    { path: `${home}/practice`, title: `${name} Lyrics Practice | Lyrik`, description, canonical: home, ...picture },
  ];
});

export const titleFor = (path: string) =>
  PAGES.find((p) => p.path === path.replace(/\/$/, ""))?.title ?? HOME_TITLE;
