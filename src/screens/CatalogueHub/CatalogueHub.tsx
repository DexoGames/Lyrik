import { look } from "../../look";
import type { Library } from "../../game/songs";
import { Sleeves } from "./looks/Sleeves";
import { Wall } from "./looks/Wall";
import { Cards } from "./looks/Cards";

const LOOKS: Record<string, typeof Sleeves> = { 1: Sleeves, 2: Wall, 3: Cards };

/** The front door. You pick a CATALOGUE; the modes live inside it. */
export function CatalogueHub(props: { library: Library; onHelp: () => void }) {
  const Look = LOOKS[look("hub") ?? "1"];
  return <Look {...props} />;
}
