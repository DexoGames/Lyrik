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
      "From lovable mop-tops to jaded rockstars, can you identify lyrics from all eras of The Fab Four??",

    won: ["Fab", "Got it", "Spot on", "Nailed it"],
    lost: ["Missed", "Not this one", "Not quite"],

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
  },
};
