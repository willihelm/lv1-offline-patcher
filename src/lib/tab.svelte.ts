import type { OutputTab, PatchView } from "./grid";
import type { BoxFace } from "./panels";
import type { ShowState } from "./types";

let nextKey = 0;

/** A tab of the window: an opened showfile (`id` addresses its backend session) or, without
 * one, the welcome page. Keeps its own view so switching tabs returns to where you were. */
export class Tab {
  readonly key = ++nextKey;
  id = $state<number | null>(null);
  show = $state<ShowState | null>(null);
  view = $state<PatchView>("input");
  section = $state(0);
  outputTab = $state<OutputTab>("direct");
  listPart = $state<"all" | "inputs" | "outputs">("all");
  boxFace = $state<BoxFace>("both");
  /** cluster shown in the plugin rack (see RACK_GROUPS) */
  rackGroup = $state("inputs");
  /** the plugin rack leaves out strips without plugins */
  rackUsedOnly = $state(true);
  devIdx = $state(-1);
  srcDevIdx = $state(-1);
  selected = $state(new Set<number>());
  message = $state("");
  /** the file was changed by another program (LV1) since it was read */
  changed = $state(false);

  constructor(session?: { id: number; show: ShowState }) {
    if (session) this.load(session);
  }

  load(session: { id: number; show: ShowState }) {
    this.id = session.id;
    this.show = session.show;
  }
}
