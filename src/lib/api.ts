import { invoke, isTauri } from "@tauri-apps/api/core";
import type { PatchOp, ShowState } from "./types";
import * as mock from "./mock";

/** In a plain browser (vite dev without Tauri) a mock backend with demo data is used. */
const call = <T>(cmd: string, args: Record<string, unknown> = {}): Promise<T> =>
  isTauri() ? invoke<T>(cmd, args) : mock.invoke<T>(cmd, args);

/** An opened showfile; `id` addresses it in all commands below. */
export interface Session {
  id: number;
  show: ShowState;
}

/** null if the file is already open: its tab (maybe in another window) is activated instead */
export const openShow = (path: string) => call<Session | null>("open_show", { path });
export const windowSessions = () => call<Session[]>("window_sessions");
export const closeSession = (id: number) => call<void>("close_session", { id });
export const newWindow = () => call<void>("new_window");
/** move a tab into the window with label `target`, or into a new window if null */
export const moveSession = (id: number, target: string | null) => call<void>("move_session", { id, target });

export const patch = (id: number, ops: PatchOp[]) => call<ShowState>("patch", { id, ops });
export const undo = (id: number) => call<ShowState>("undo", { id });
export const redo = (id: number) => call<ShowState>("redo", { id });
export const setTap = (id: number, cluster: number, index: number, tap: number) =>
  call<ShowState>("set_tap", { id, cluster, index, tap });
export const setName = (id: number, cluster: number, index: number, name: string) =>
  call<ShowState>("set_name", { id, cluster, index, name });
export const setDeviceName = (id: number, idx: number, name: string) =>
  call<ShowState>("set_device_name", { id, idx, name });
export const setDriverChannels = (id: number, idx: number, count: number) =>
  call<ShowState>("set_driver_channels", { id, idx, count });
export const setPreamp = (id: number, idx: number, channel: number, gain: number | null, phantom: boolean | null) =>
  call<ShowState>("set_preamp", { id, idx, channel, gain, phantom });
/** exclude plugins from (`ignore`) or include them in the plugin delay compensation */
export const setIgnoreLatency = (id: number, plugs: number[], ignore: boolean) =>
  call<ShowState>("set_ignore_latency", { id, plugs, ignore });
/** `backup`: copy the opened file to `<file>.bak-<timestamp>` before overwriting it */
export const save = (id: number, path: string | null, force: boolean, backup: boolean) =>
  call<{ show: ShowState; backup: string | null }>("save", { id, path, force, backup });
export const exportText = (path: string, contents: string) => call<void>("export_text", { path, contents });
/** modification time (ms since the epoch) per path, null if the file can't be read */
export const modifiedTimes = (paths: string[]) => call<(number | null)[]>("modified_times", { paths });
/** per session of this window: file changed by another program (LV1) since it was read, LV1 has it open */
export const fileStatus = () => call<{ id: number; changed: boolean; lv1Open: boolean }[]>("file_status");
/** read the file again, dropping unsaved edits */
export const reload = (id: number) => call<ShowState>("reload", { id });
/** read the file again only if there are no unsaved edits; null if there are */
export const reloadIfClean = (id: number) => call<ShowState | null>("reload_if_clean", { id });
/** stop reporting the current change of the file */
export const ignoreChange = (id: number) => call<void>("ignore_change", { id });
/** open the showfile in LV1 (macOS) */
export const openInLv1 = (id: number) => call<void>("open_in_lv1", { id });
/** print the window in landscape; the browser prints with its own dialog. `title` becomes the
 * default file name when saving as PDF */
export function printLandscape(title: string): Promise<void> {
  if (isTauri()) return invoke<void>("print_landscape", { title });
  const old = document.title;
  document.title = title;
  window.print();
  document.title = old;
  return Promise.resolve();
}

/** a newer release on GitHub */
export interface AvailableUpdate {
  version: string;
  /** the version running now */
  current: string;
  /** release notes (Markdown) */
  notes: string | null;
}
/** null if up to date (always in a development build and the browser). The first check is shared by
 * all windows; `force` asks GitHub again. */
export const checkForUpdate = (force = false) =>
  isTauri() ? invoke<AvailableUpdate | null>("check_for_update", { force }) : Promise.resolve(null);
/** download and install the update the last check found, then restart; resolves only on failure */
export const installUpdate = () => invoke<void>("install_update");
