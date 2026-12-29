import type { CatalogueDef } from "./types";
import { DEFAULT_COPY } from "./types";
import { Musicals as Motif } from "../art";

export const MUSICALS: CatalogueDef = {
  id: "musicals",
  name: "Musicals",
  shortName: "Musicals",

  theme: {
    // House-tab red — velvet, not the accent magenta.
    className: "theme-musicals",
    themeColor: "#161211",
  },

  Motif,

  copy: {
    ...DEFAULT_COPY,
    tagline: " ",
    intro:
      "Guess lyrics from a wide range of musicals. Including Disney hits, broadway classics and more!",

    won: ["Bravo", "Showstopper", "Take a bow", "Encore"],
    lost: ["Missed", "Not this one", "Not quite"],

    // The ladder runs from the marquee down to the understudy's understudy.
    grades: [
      { min: 0.95, label: "Standing Ovation", blurb: "Not a word out of place." },
      { min: 0.8, label: "Showstopper", blurb: "You barely needed the words." },
      { min: 0.6, label: "Top Billing", blurb: "Solid. A reveal here and there." },
      { min: 0.4, label: "Understudy", blurb: "You got there. Eventually." },
      { min: 0.01, label: "Ensemble", blurb: "Back row, but you were on stage." },
      { min: 0, label: "Dress Rehearsal", blurb: "Tomorrow is another song." },
    ],
  },
};
