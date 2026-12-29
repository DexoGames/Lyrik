import type { CatalogueDef } from "./types";
import { DEFAULT_COPY } from "./types";
import { Abba as Motif } from "../art";

export const ABBA: CatalogueDef = {
  id: "abba",
  name: "ABBA",
  shortName: "ABBA",

  theme: {
    // Sweden blue, lit like a mirrorball.
    className: "theme-abba",
    themeColor: "#161211",
  },

  Motif,

  copy: {
    ...DEFAULT_COPY,
    tagline: " ",
    intro:
      "Everyone loves ABBA, right? But do you love them enough??",

    won: ["Super Trouper", "Got it", "Spot on", "Nailed it"],
    lost: ["Mamma Mia!", "Missed", "Not quite"],

    // The ladder runs from the spotlight down to the idiom Waterloo actually
    // means, whatever the song itself sounds like.
    grades: [
      { min: 0.95, label: "Super Trouper", blurb: "You are that someone in the crowd!" },
      { min: 0.8, label: "Dancing Queen", blurb: "You could dance and jive" },
      { min: 0.6, label: "Take a Chance on Me", blurb: "An impressive effort" },
      { min: 0.4, label: "Knowing Me, Knowing You", blurb: "Is that the best you can do?" },
      { min: 0.01, label: "S.O.S.", blurb: "Distress signal sent" },
      { min: 0, label: "Waterloo", blurb: "You were defeated" },
    ],
  },
};
