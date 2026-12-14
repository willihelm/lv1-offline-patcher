<script lang="ts">
  // The insert slots of one mixer layer, like LV1's rack view. A click on a plugin switches its
  // delay compensation, a click on a strip name does so for all plugins of that strip.
  import { stripColor } from "./colors";
  import { INSERTS, type RackColumn } from "./rack";
  import type { Plugin, Strip } from "./types";

  let {
    columns,
    delayComp,
    editable,
    ontoggle,
  }: {
    columns: RackColumn[];
    /** global plugin delay compensation; null if unknown */
    delayComp: boolean | null;
    editable: boolean;
    /** set "ignore latency" of `plugins` to `ignore` */
    ontoggle: (plugins: Plugin[], ignore: boolean, strip: Strip) => void;
  } = $props();

  const slots = Array.from({ length: INSERTS }, (_, i) => i);

  /** black or white text, whichever reads better on `hex` */
  function textOn(hex: string) {
    const n = parseInt(hex.slice(1), 16);
    const [r, g, b] = [n >> 16, (n >> 8) & 255, n & 255];
    return 0.299 * r + 0.587 * g + 0.114 * b > 140 ? "#000" : "#fff";
  }

  function plugTitle(p: Plugin) {
    const state = [p.disabled && "switched off", p.bypass && "bypassed"].filter(Boolean).join(", ");
    const comp = p.ignoreLatency ? "Latency ignored: not delay compensated" : "Delay compensated";
    return `${p.name} (${p.code})${state ? ` – ${state}` : ""}\n${comp}${editable ? "\nClick to switch" : ""}`;
  }

  function stripToggle(c: RackColumn) {
    const plugins = [...c.slots.values()];
    if (!plugins.length) return;
    // like a "select all" box: as long as one is compensated, all get ignored
    ontoggle(plugins, plugins.some((p) => !p.ignoreLatency), c.strip);
  }
</script>

<div class="rack" class:compoff={delayComp === false}>
  <table>
    <thead>
      <tr>
        <th class="corner"></th>
        {#each columns as c (`${c.strip.cluster}/${c.strip.index}`)}
          {@const color = stripColor(c.strip.color)}
          <th>
            <button
              class="strip"
              style:background={color}
              style:color={textOn(color)}
              disabled={!editable || !c.slots.size}
              title={`${c.strip.name}${c.slots.size && editable ? "\nClick to switch the delay compensation of all its plugins" : ""}`}
              onclick={() => stripToggle(c)}
            >
              <span class="num">{c.strip.index + 1}</span>
              <span class="sname">{c.strip.name}</span>
            </button>
          </th>
        {/each}
      </tr>
    </thead>
    <tbody>
      {#each slots as slot (slot)}
        <tr>
          <th class="slotlabel" scope="row">Insert {slot + 1}</th>
          {#each columns as c (`${c.strip.cluster}/${c.strip.index}`)}
            {@const p = c.slots.get(slot)}
            <td>
              {#if p}
                <button
                  class="plug"
                  class:bypass={p.bypass}
                  class:disabled={p.disabled}
                  class:ignored={p.ignoreLatency}
                  disabled={!editable}
                  title={plugTitle(p)}
                  onclick={() => ontoggle([p], !p.ignoreLatency, c.strip)}
                >
                  <span class="pname">{p.name}</span>
                  <span class="comp">{p.ignoreLatency ? "COMP OFF" : "COMP ON"}</span>
                </button>
              {:else}
                <div class="empty"></div>
              {/if}
            </td>
          {/each}
        </tr>
      {/each}
    </tbody>
  </table>
  {#if !columns.length}
    <div class="none">No plugins in this layer.</div>
  {/if}
</div>

<style>
  .rack {
    flex: 1;
    min-height: 0;
    overflow: auto;
    padding: 0 12px 12px;
  }
  table {
    border-collapse: separate;
    border-spacing: 4px;
  }
  thead th {
    position: sticky;
    top: 0;
    z-index: 2;
    background: var(--panel);
    padding: 4px 0 2px;
  }
  .corner,
  .slotlabel {
    position: sticky;
    left: 0;
    z-index: 1;
    background: var(--panel);
  }
  thead .corner {
    z-index: 3;
  }
  .slotlabel {
    min-width: 72px;
    padding-right: 6px;
    font-size: 12px;
    font-weight: 600;
    text-align: right;
    white-space: nowrap;
    color: var(--text-dim);
  }
  .strip {
    display: flex;
    flex-direction: column;
    align-items: center;
    width: 108px;
    padding: 3px 4px;
    border: 0;
    border-radius: 4px;
    line-height: 1.15;
  }
  .strip:disabled {
    opacity: 0.55;
  }
  .num {
    font-size: 10px;
    font-weight: 600;
    opacity: 0.75;
  }
  .sname,
  .pname {
    max-width: 100%;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  }
  .sname {
    font-size: 12px;
    font-weight: 700;
  }
  td {
    padding: 0;
  }
  .plug,
  .empty {
    width: 108px;
    height: 44px;
    box-sizing: border-box;
    border-radius: 5px;
  }
  .empty {
    background: #161617;
    border: 1px solid #333;
  }
  /* LV1: active plugins cyan, bypassed ones white, switched off ones dark in italics */
  .plug {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    align-items: stretch;
    padding: 0;
    overflow: hidden;
    border: 1px solid #2fb5ea;
    background: #2fb5ea;
    color: #000;
    font-size: 12.5px;
    font-weight: 700;
  }
  .plug:disabled {
    opacity: 1;
    cursor: default;
  }
  .plug.bypass {
    background: #ececec;
    border-color: #ececec;
  }
  .plug.disabled {
    background: #1d1d1f;
    border-color: #555;
    color: #ddd;
    font-style: italic;
  }
  .plug:hover:not(:disabled) {
    border-color: #fff;
  }
  .pname {
    flex: 1;
    display: grid;
    place-items: center;
    padding: 0 4px;
  }
  .comp {
    font-size: 9.5px;
    font-style: normal;
    font-weight: 700;
    letter-spacing: 0.06em;
    line-height: 14px;
    background: rgb(0 0 0 / 0.2);
    opacity: 0.8;
  }
  .plug.disabled .comp {
    background: rgb(255 255 255 / 0.08);
  }
  .plug.ignored .comp {
    background: #ff8a00;
    color: #000;
    opacity: 1;
  }
  /* compensation is off for the whole show: the per-plugin setting has no effect */
  .compoff .comp {
    text-decoration: line-through;
    opacity: 0.45;
  }
  .none {
    padding: 24px;
    color: var(--text-dim);
  }
</style>
