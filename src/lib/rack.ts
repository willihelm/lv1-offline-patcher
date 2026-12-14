// The plugin rack: insert slots of the channels and busses, grouped like LV1's mixer layers.
import type { Plugin, ShowState, Strip } from "./types";

export interface RackGroup {
  key: string;
  label: string;
  clusters: number[];
}

export const RACK_GROUPS: RackGroup[] = [
  { key: "inputs", label: "Inputs", clusters: [0] },
  { key: "groups", label: "Groups", clusters: [1] },
  { key: "fx", label: "FX", clusters: [2] },
  { key: "mon", label: "Mon", clusters: [25] },
  { key: "mains", label: "Mains", clusters: [3, 4, 5] },
  { key: "matrix", label: "Matrix", clusters: [6] },
  { key: "other", label: "Cue &\nTalkback", clusters: [7, 8] },
];

/** LV1 shows 8 inserts; a 9th slot holds special plugins (Dugan, EMO-IEM) that LV1 doesn't show
 * in the rack, so they are left out here too */
export const INSERTS = 8;

/** the plugins LV1 shows in the rack */
export const rackPlugins = (show: ShowState) => show.plugins.filter((p) => p.slot < INSERTS);

export interface RackColumn {
  strip: Strip;
  /** plugin per slot */
  slots: Map<number, Plugin>;
}

const key = (cluster: number, index: number) => `${cluster}/${index}`;

/** The strips of `group` with their plugins, in mixer order. */
export function rackColumns(show: ShowState, group: RackGroup, usedOnly: boolean): RackColumn[] {
  const byStrip = new Map<string, Map<number, Plugin>>();
  for (const p of rackPlugins(show)) {
    const k = key(p.cluster, p.index);
    if (!byStrip.has(k)) byStrip.set(k, new Map());
    byStrip.get(k)!.set(p.slot, p);
  }
  // the talkback is only among the inputs; input channels are in both lists
  const seen = new Set<string>();
  const strips = [...show.inputs, ...show.sources].filter((s) => {
    const k = key(s.cluster, s.index);
    if (!group.clusters.includes(s.cluster) || seen.has(k)) return false;
    seen.add(k);
    return true;
  });
  strips.sort((a, b) => group.clusters.indexOf(a.cluster) - group.clusters.indexOf(b.cluster) || a.index - b.index);
  return strips
    .map((strip) => ({ strip, slots: byStrip.get(key(strip.cluster, strip.index)) ?? new Map() }))
    .filter((c) => !usedOnly || c.slots.size > 0);
}

/** groups that have strips in this show */
export const rackGroups = (show: ShowState) =>
  RACK_GROUPS.filter((g) => [...show.inputs, ...show.sources].some((s) => g.clusters.includes(s.cluster)));

/** number of plugins of `group` that are excluded from the delay compensation */
export const ignoredIn = (show: ShowState, group: RackGroup) =>
  rackPlugins(show).filter((p) => p.ignoreLatency && group.clusters.includes(p.cluster)).length;
