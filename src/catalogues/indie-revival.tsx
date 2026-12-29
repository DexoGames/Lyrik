import type { CatalogueDef } from "./types";
import { DEFAULT_COPY } from "./types";
import { Indie as Motif } from "../art";

export const INDIE_REVIVAL: CatalogueDef = {
  id: "indie-revival",
  name: "Indie Revival",
  shortName: "Indie",

  theme: {
    // Photocopied-flyer orange, stapled to a lamppost outside the venue.
    className: "theme-indie-revival",
    themeColor: "#161211",
  },

  Motif,

  copy: {
    ...DEFAULT_COPY,
    tagline: " ",
    intro:
      "Fontaines D.C., Wunderhorse, Inhaler and the rest of the new wave of Irish and UK guitar bands. Joshua Wilcox this is for you pooks x",

    // A bad guess costs a pint, which is what a wasted round out costs.
    life: { one: "pint", many: "pints" },
    skip: "Do one",
    loading: "Feedback building…",

    won: ["Big Shot", "Front row", "Nailed it", "Encore"],
    lost: ["Flat pint", "Missed the pit", "Not this one"],
    runOver: "Last orders",

    // The ladder runs from the headline slot down to an empty room.
    grades: [
      { min: 0.95, label: "Headliner", blurb: "Every word landed!" },
      { min: 0.8, label: "Main Support", blurb: "You barely needed the words!" },
      { min: 0.6, label: "Word of Mouth", blurb: "Solid. A reveal here and there" },
      { min: 0.4, label: "Open Mic", blurb: "You got there, eventually" },
      { min: 0.01, label: "Soundcheck", blurb: "Rough night at the venue" },
      { min: 0, label: "Empty Venue", blurb: "Kinda embarrasing mate" },
    ],

    modes: {
      daily: {
        tag: "5 songs",
        blurb: "Come back every day and compare with friends!",
      },
      run: {
        tag: "3 pints",
        blurb: "A never-ending set.",
      },
      practice: {
        tag: "no stakes",
        blurb: "Tuning up.",
      },
    },

    emptyStats: "Nothing played yet. Go name one.",
  },
};
