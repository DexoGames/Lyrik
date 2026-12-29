import { look } from "../../look";
import type { CatalogueDef } from "../../catalogues/types";
import type { SongSet } from "../../game/songs";
import { Poster } from "./looks/Poster";
import { Split } from "./looks/Split";
import { TrackList } from "./looks/TrackList";

const LOOKS: Record<string, typeof Poster> = { 1: Poster, 2: Split, 3: TrackList };

/** Inside a catalogue: its own wording, its own colour, then the three modes. */
export function ModeHub(props: { catalogue: CatalogueDef; set: SongSet }) {
  const Look = LOOKS[look("page") ?? "1"];
  return <Look {...props} />;
}
