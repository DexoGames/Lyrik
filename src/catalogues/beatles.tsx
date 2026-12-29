import type { CatalogueDef } from "./types";
import { DEFAULT_COPY } from "./types";
import { Beatles as Motif } from "../art";

export const BEATLES: CatalogueDef = {
  id: "the-beatles",
  name: "The Beatles",
  shortName: "Beatles",

  theme: {
    // Granny Smith apple green.
    className: "theme-beatles",
    themeColor: "#161211",
  },

  Motif,

  copy: {
    ...DEFAULT_COPY,
    tagline: " ",
    intro:
      "From the lovable mop-tops, to the colourful pioneers, to the jaded rockstars. The Beatles are arguably the band with the biggest range in such a short time. Can you identify lyrics from all eras of The Fab Four??",

    // A bad guess costs you a take, which is what it would have cost them.
    life: { one: "take", many: "takes" },
    skip: "Let it be",
    loading: "Counting in…",

    won: ["Fab", "Toppermost", "Got it", "Spot on"],
    lost: ["Missed", "Not this one", "Another take"],
    runOver: "The end",

    // Grades borrow their names from the records. The ladder still reads as a
    // ladder if you have never heard of any of them.
    grades: [
      { min: 0.95, label: "No. 1", blurb: "George Martin would be proud" },
      { min: 0.8, label: "Na Na Na Na", blurb: "You took a sad song and made it better!" },
      { min: 0.6, label: "Getting Better", blurb: "Doing the best you can" },
      { min: 0.4, label: "Help!", blurb: "It seems like you need somebody" },
      { min: 0.01, label: "Act Naturally", blurb: "A sad and lonely score" },
      { min: 0, label: "Misery", blurb: "" },
    ],

    modes: {
      daily: {
        tag: "5 songs",
        blurb: "A different challenge from Yesterday to today.",
      },
      run: {
        tag: "3 takes",
        blurb: "Get to the bottom and go back to the top of the slide.",
      },
      practice: {
        tag: "no stakes",
        blurb: "Hone your craft like the good ol' musty days in Hamburg.",
      },
    },

    emptyStats: "Nothing played yet. Go name one.",
  },
};
