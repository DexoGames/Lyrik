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

    // You get three curtain calls, and a bad guess burns one.
    life: { one: "curtain call", many: "curtain calls" },
    skip: "Drop the curtain",
    loading: "Taking places…",

    won: ["Bravo", "Showstopper", "Take a bow", "Encore"],
    lost: ["Dried up", "Line!", "Missed your cue"],
    runOver: "Curtain",

    // The ladder runs from the marquee down to the understudy's understudy.
    grades: [
      { min: 0.95, label: "Standing Ovation", blurb: "Not a word out of place." },
      { min: 0.8, label: "Showstopper", blurb: "You barely needed the words." },
      { min: 0.6, label: "Top Billing", blurb: "Solid. A reveal here and there." },
      { min: 0.4, label: "Understudy", blurb: "You got there. Eventually." },
      { min: 0.01, label: "Ensemble", blurb: "Back row, but you were on stage." },
      { min: 0, label: "Dress Rehearsal", blurb: "Tomorrow is another song." },
    ],

    modes: {
      daily: {
        tag: "5 songs",
        blurb: "Come back every day and compare with friends!",
      },
      run: {
        tag: "3 curtain calls",
        blurb: "Don't stop dancing.",
      },
      practice: {
        tag: "no stakes",
        blurb: "The dress rehearsal.",
      },
    },

    emptyStats: "Nothing played yet. Go name one.",
  },
};
