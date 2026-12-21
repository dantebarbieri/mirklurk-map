// Classifies saved objects into map markers.

import { BEING_NAMES, ITEM_NAMES, MAP_LABELS, NATURE_NAMES } from "./gamedata.ts";
import { spriteBox } from "./predict.ts";
import { centerpos, INTERIOR_NAMES, isOutside, isRiftDepths, LANDMARK_NAMES, MAGUS_REALM, NPC_MARKERS, SolidId } from "./rules.ts";
import { destination, type Placed, type PlayerSave, type Solid, type Tree } from "./save.ts";
import type { Interior, ZoneDetail } from "./world.ts";
import type { Inventory } from "./inventory.ts";
import type { HealthGrid } from "./health.ts";
import type { Gather } from "./gather.ts";
import { CHOP_TOOLS, formatAp, FRESHNESS, harvestCost, isTree, Nature, partLabel, trunkOf } from "./chop.ts";

export type Layer =
  | "exits"
  | "places"
  | "caves"
  | "ruins"
  | "rifts"
  | "you"
  | "npcs"
  | "creatures"
  | "loot"
  | "drops"
  | "camp"
  | "storage"
  | "rafts"
  | "boulders"
  | "rubble"
  | "rocks"
  | "trees"
  | "brambles"
  | "vines"
  | "sharp"
  | "calmia"
  | "turnips"
  | "cranberries"
  | "watercress"
  | "lilies"
  | "bulbs"
  | "nests"
  | "ferns";

export const LAYERS: { id: Layer; label: string; on: boolean }[] = [
  { id: "places", label: "Places", on: true },
  { id: "caves", label: "Caves", on: true },
  { id: "ruins", label: "Ruins", on: true },
  { id: "rifts", label: "Rifts", on: true },
  { id: "you", label: "You", on: true },
  { id: "npcs", label: "NPCs", on: true },
  { id: "loot", label: "Loot", on: true },
  { id: "drops", label: "Dropped items", on: true },
  { id: "camp", label: "Camp", on: true },
  { id: "storage", label: "Storage", on: true },
  { id: "rafts", label: "Rafts", on: true },
  { id: "boulders", label: "Boulders", on: true },
  { id: "rubble", label: "Rubble", on: true },
  { id: "creatures", label: "Creatures", on: false },
  { id: "rocks", label: "Small rocks", on: false },
  { id: "trees", label: "Trees", on: false },
  { id: "brambles", label: "Brambles", on: false },
  { id: "vines", label: "Rift Vines", on: false },
  { id: "sharp", label: "Sharp ground", on: false },
  { id: "calmia", label: "Calmia", on: false },
  { id: "turnips", label: "Turnips", on: false },
  { id: "cranberries", label: "Cranberries", on: false },
  { id: "watercress", label: "Watercress", on: false },
  { id: "lilies", label: "Water Lilies", on: false },
  { id: "bulbs", label: "Vile Bulbs", on: false },
  { id: "nests", label: "Bird nests", on: false },
  { id: "ferns", label: "Ferns", on: false },
];

export interface Mark {
  layer: Layer;
  /** CSS class for the marker style. */
  kind: string;
  x: number;
  y: number;
  box?: [number, number, number, number];
  /** Reach of an area effect around (x, y), in pixels. */
  radius?: number;
  label?: string;
  name: string;
  detail?: string;
  interior?: Interior;
  /** Entrance leading here: "explored" when the game has saved the interior. */
  explored?: boolean;
  inventory?: Inventory;
  tree?: Tree;
  /** A gatherable plant or bird nest: what it gives. */
  gather?: Gather;
  /** A neighbouring zone's marker, shifted by (ox, oy) into the shown zone's coordinates. */
  away?: { zone: string; ox: number; oy: number };
  /** The creature or NPC it is (or the creature a carcass was), by being index, for its picture. */
  being?: number;
  /** The item it is (a placed item such as a Hidden Hollow or a workstation), for its picture. */
  item?: number;
  /** A creature's or NPC's hit points at save time. */
  health?: HealthGrid;
  /** The player marker ("you" layer): the saved character. */
  player?: PlayerSave;
}

const tile = (x: number, y: number) => `tile ${x >> 4},${y >> 4}`;

/** Which location layer an interior kind belongs to; named places are the default. */
export const locationLayer = (kind: number | null | undefined): Layer =>
  kind == null
    ? "places"
    : kind >= 10 && kind <= 13
    ? "caves"
    : kind === 20 || kind === 21
    ? "ruins"
    : isRiftDepths(kind)
    ? "rifts"
    : "places";

/** The player's inspection key: fixed, so an open card of them survives moving (live saves, estimates, other zones). */
export const PLAYER_KEY = "you";

export const markKey = (m: Mark) =>
  m.layer === "you" ? PLAYER_KEY : `${m.layer}:${m.x}:${m.y}:${m.name === "Unsearched remains" ? "Remains" : m.name}`;

/** The saved interior a transition leads to (folder "[ zx,zy,ex,ey ]", or RW1–RW3 for the rift depths). */
function interiorFor(tp: number[], interiors: Interior[]): Interior | undefined {
  if (isRiftDepths(tp[0])) return interiors.find((i) => i.at[0] === -1 && i.kind === tp[0]);
  return interiors.find((i) => i.at[0] === centerpos(tp[1]) && i.at[1] === centerpos(tp[2]));
}

/** Solids of a zone (current = undefined) or of an interior. */
export function solidMarks(solids: Solid[], interiors: Interior[], current?: Interior): Mark[] {
  const out: Mark[] = [];
  for (const s of solids) {
    const box = spriteBox(s.sprite, s.x, s.y);
    const tp = destination(s);
    const landmark = LANDMARK_NAMES[s.index];
    if (landmark) {
      const name = MAP_LABELS[s.index] ?? landmark;
      const leads = tp ? INTERIOR_NAMES[tp[0]] : undefined;
      const interior = tp ? interiorFor(tp, interiors) : undefined;
      out.push({
        layer: "places",
        kind: s.index === SolidId.Boat ? "boat" : "landmark",
        x: tp ? tp[1] : (box[0] + box[2]) / 2,
        y: tp ? tp[2] : box[3],
        box,
        // The game prints Fort Solid and Camp on its own map already; the Survivors' other huts stand beside Grand Mother's.
        label: s.index === SolidId.Boat || s.index === SolidId.SurvivorHut || MAP_LABELS[s.index] ? undefined : name,
        name,
        detail: leads && leads !== name ? `Leads to: ${leads}` : undefined,
        interior,
        explored: !!interior,
      });
      continue;
    }
    if (tp) {
      const up = isOutside(tp[0]) || (current?.parent != null && tp[0] === current.parent.kind);
      if (current && up) {
        out.push({ layer: "exits", kind: "exit", x: tp[1], y: tp[2], box, name: "Way out" });
        continue;
      }
      const name = INTERIOR_NAMES[tp[0]];
      if (name) {
        const interior = interiorFor(tp, interiors);
        out.push({
          layer: locationLayer(tp[0]),
          kind: interior ? "entrance explored" : "entrance",
          x: tp[1],
          y: tp[2],
          box,
          name: current ? `${name} (deeper)` : name,
          detail: interior ? "Explored" : "Not entered yet",
          interior,
          explored: !!interior,
        });
        continue;
      }
    }
    if (s.index === SolidId.LibraryShelf) {
      out.push({ layer: "loot", kind: "shelf", x: (box[0] + box[2]) / 2, y: (box[1] + box[3]) / 2, box, name: "Bookshelf" });
      continue;
    }
    const spr = s.sprite;
    let layer: Layer = "boulders", kind = "boulder", name = "Boulder";
    if (spr === "spr_boulders_128x128") [kind, name] = ["boulder big", "Large boulder"];
    else if (/^spr_ruins_(32x32|64x48)$/.test(spr)) [layer, kind, name] = ["rubble", "ruin", "Ruins"];
    else if (/^spr_(boulders_16x16|cavesolids_)/.test(spr)) [layer, kind, name] = ["rocks", "rock", "Rock"];
    else if (spr === "spr_ruins_16x16") [layer, kind, name] = ["rubble", "rock", "Ruin block"];
    else if (!/^spr_boulders_/.test(spr)) [layer, kind, name] = ["rocks", "rock", spr.replace(/^spr_/, "").replace(/_/g, " ")];
    out.push({ layer, kind, x: (box[0] + box[2]) / 2, y: (box[1] + box[3]) / 2, box, name });
  }
  return out;
}

const CHEST: Record<number, string> = { 149: "Chest", 150: "Chest (better loot)", 151: "Chest (best loot)" };

/** The map icon of each creature (by being index): kinds that look alike in the game share one. */
export const CREATURE_ICON: Record<number, string> = {
  1: "fly", // Dreadfly
  2: "fly", // Giant Gnat
  25: "fly", // Deathfly
  27: "louse", // Firelouse
  13: "sceetler",
  7: "crab", // Boulder Crab
  30: "crab", // Titanspine Crab
  28: "nightmare",
  4: "snake", // Mire Serpent
  10: "snake", // Viper
  23: "snake", // Red Fang
  0: "slug", // Giant Slug
  17: "fish", // Mudfin
  24: "fish", // Razorfin
  11: "rodent", // Mirk Runner
  29: "rodent", // Mirk Mauler
  3: "troll", // Swamp Troll
  18: "troll", // Cave Troll
  21: "toad", // Toadkin
  42: "toad", // Toadkin Shaman
  43: "snail", // Giant Snail
  45: "spider", // Mirk Lurker
  46: "spider", // Deathlob
  14: "scaalmyr", // Grunt
  15: "scaalmyr", // Warrior
  16: "scaalmyr", // Geomancer
  22: "scaal",
  31: "unwanted", // Raving Unwanted
  32: "unwanted", // Mutated Unwanted
  37: "bat", // Mirkfang Matriarch
  38: "bat", // Mirkfang
  39: "bat", // Giant Mirkfang
  40: "terror", // The Terror, a boss with its own sprite (spr_bat_dreadfang)
  41: "magus", // Magus Clay, in his realm
};

/** Placed items that keep their contents safe, as storage rather than loot: a Hidden Hollow and the Storage Chest. */
const STORAGE_ITEMS = new Set([108, 275]);

export function detailMarks(d: ZoneDetail): Mark[] {
  const out: Mark[] = [];
  for (const b of d.beings) {
    if (b.state === 1) continue;
    const name = BEING_NAMES[b.index] ?? `Being ${b.index}`;
    const npc = NPC_MARKERS.has(b.index);
    // Soldiers and Survivors come in numbers, so only the named NPCs are labelled.
    const label = npc && b.index !== 5 && b.index !== 35 ? name : undefined;
    const icon = CREATURE_ICON[b.index];
    out.push({
      layer: npc ? "npcs" : "creatures",
      kind: npc ? "npc" : icon ? `creature ${icon}` : "creature",
      x: b.x,
      y: b.y,
      name,
      label,
      being: b.index,
      health: b.health,
    });
  }
  for (const c of d.containers) {
    const at = {
      x: c.x,
      y: c.y,
      inventory: c.inventory ?? { state: "unavailable" as const, reason: "Contents were not recorded in this save." },
    };
    // Containers that are items (a placed Hidden Hollow, say) are pictured as that item.
    const item = ITEM_NAMES[c.index] ? c.index : undefined;
    if (c.index === 287) out.push({ layer: "loot", kind: "loot", ...at, name: "Webbed treasure" });
    else if (c.index === 152) out.push({ layer: "loot", kind: "loot", ...at, name: c.status === -214 ? "Unsearched remains" : "Remains" });
    // Treasure chests stay after looting and can hold your items, unlike remains, so they count as storage.
    else if (CHEST[c.index]) out.push({ layer: "storage", kind: "storage chest", ...at, name: CHEST[c.index] });
    else if (c.status === -215) out.push({ layer: "loot", kind: "loot", ...at, name: "Supplies" });
    // -212: seen on Magus Clay's storage chest in one save, presumably before he lets you use it. A Storage Chest you place is the
    // same chest (index 275, -207 like other placed items), its contents as safe from damp and loss (container_get_stats).
    else if (c.status === -211 || c.status === -212 || STORAGE_ITEMS.has(c.index)) {
      out.push({
        layer: "storage",
        kind: "storage",
        ...at,
        name: STORAGE_ITEMS.has(c.index) ? ITEM_NAMES[c.index] ?? "Storage chest" : "Storage chest",
        detail: c.status === -212 ? "not usable yet when saved" : undefined,
        item,
      });
    } else if (c.status === -209 || c.status === -216) {
      out.push({ layer: "loot", kind: "carcass", ...at, name: `Carcass: ${BEING_NAMES[c.index] ?? "creature"}`, being: c.index });
    } else if (c.status === -205) {
      // Items on the ground (yours, or wood from a felled tree) get their own layer: chopping leaves many.
      out.push({ layer: "drops", kind: "drop", ...at, name: "Dropped items" });
    } else out.push({ layer: "loot", kind: "loot", ...at, name: ITEM_NAMES[c.index] ?? "Container", item });
  }
  for (const loot of d.groundLoot ?? []) {
    out.push({
      layer: "drops",
      kind: "drop",
      name: "Ground loot",
      ...loot,
      detail: `Separate LOOT-${loot.x}_${loot.y}.save record; not merged with containers at this tile`,
    });
  }
  for (const s of d.stations) out.push(stationMark(s));
  for (const i of d.interactables) {
    const [l, t, r, b] = spriteBox(i.sprite, i.x, i.y);
    if (i.object === "obj_rift") {
      const radius = riftRadius(i.sprite);
      const detail = radius ? `harms anything within ${radius} px (${radius / 16} tiles)` : "dead, harmless";
      out.push({ layer: "rifts", kind: "rift", x: (l + r) / 2, y: (t + b) / 2, radius: radius || undefined, name: "Rift", detail });
    } else if (i.object === "obj_interactable") {
      out.push({ layer: "loot", kind: "loot", x: i.x, y: i.y, name: "Something to examine" });
    }
  }
  return out;
}

/** Poison radius around a rift's sprite centre; dead rifts do nothing (obj_rift Alarm_0: poisonRadius = 24 * baseRad). */
export const riftRadius = (sprite: string) => sprite.endsWith("_dead") ? 0 : 24 * (sprite === "spr_rift_16x16" ? 2.5 : 8);

/** Raft Base, which a raft is finished at (it becomes the raft), and the finished raft (Finish Raft's index). */
const RAFT_BASE = 170, RAFT = 171;

function stationMark(s: Placed): Mark {
  if (s.index === RAFT || s.index === RAFT_BASE) {
    const base = s.index === RAFT_BASE;
    return { layer: "rafts", kind: base ? "raft base" : "raft", x: s.x, y: s.y, name: base ? "Raft Base" : "Raft", item: s.index };
  }
  const brewery = s.index === 301;
  const name = brewery ? "Ancient Brewery" : ITEM_NAMES[s.index] ?? "Workstation";
  const detail = brewery
    ? "Eight recipes while active; saved in a ruin or ruin cellar, not a portable item"
    : s.index === 298 || s.index === 299
    ? "Saved station; the game's local-map marker depends on placement and an existing map"
    : undefined;
  return { layer: "camp", kind: "camp", x: s.x, y: s.y, name, detail, item: !brewery && ITEM_NAMES[s.index] ? s.index : undefined };
}

/**
 * The raft you stand on, in zone (zx, zy): the game saves it with you (ensureRaft) rather than in the zone's stations, and makes
 * it under you again when it loads the save.
 */
export function yourRaftMarks(p: PlayerSave, zx: number, zy: number): Mark[] {
  if (!p.onRaft || !isOutside(p.area.type) || p.area.x !== zx || p.area.y !== zy) return [];
  const [x, y] = [centerpos(p.pos[0]), centerpos(p.pos[1])];
  return [{ layer: "rafts", kind: "raft yours", x, y, name: "Raft", detail: "you stand on it", item: RAFT }];
}

/** Saved interiors whose entrance no longer exists (so they get a marker of their own), and the Magus realm, which has none. */
export const sealedMarks = (interiors: Interior[]): Mark[] =>
  interiors.filter((i) => i.sealed && !i.parent && i.at[0] >= 0).map((i) => ({
    layer: locationLayer(i.kind),
    kind: "entrance explored",
    x: i.at[0],
    y: i.at[1],
    name: i.kind !== null ? INTERIOR_NAMES[i.kind] ?? "Interior" : "Interior",
    detail: i.kind === MAGUS_REALM ? "entered through a Magus' Shard's portal, which closes once you are back" : "entrance is gone",
    interior: i,
    explored: true,
  }));

const SPECIES: Record<number, string> = {
  [Nature.Willow]: "willow",
  [Nature.Cypress]: "cypress",
  [Nature.Trollgnarl]: "trollgnarl",
  [Nature.Elderwort]: "elderwort",
};

/** Real trees only (wood for fires and rafts); brambles and rift vines go to `brambleMarks`. */
export const treeMarks = (trees: Tree[], tool?: number): Mark[] =>
  trees.filter((t) => isTree(t.index)).map((t) => {
    const trunk = trunkOf(t);
    return {
      layer: "trees",
      kind: ["tree", SPECIES[t.index], trunk && `f${trunk.freshness}`].filter(Boolean).join(" "),
      x: t.x,
      y: t.y,
      name: NATURE_NAMES[t.index] ?? "Tree",
      detail: treeDetail(t, tool),
      tree: t,
    };
  });

/** Thorny plants that hinder walking: Brambles and Rift Vines. */
export const brambleMarks = (trees: Tree[]): Mark[] =>
  trees.filter((t) => t.index === Nature.Brambles || t.index === Nature.RiftVine).map((t) => ({
    layer: t.index === Nature.RiftVine ? "vines" : "brambles",
    kind: t.index === Nature.RiftVine ? "bramble vine" : "bramble",
    x: t.x,
    y: t.y,
    name: NATURE_NAMES[t.index] ?? "Brambles",
    detail: t.index === Nature.RiftVine ? "thorny, slows walking more than brambles" : "thorny, slows walking",
    tree: t,
  }));

/** "Half Dead (48% alive), trunk 4.2 AP" — the trunk's liveliness and its harvest cost with the tool. */
export function treeDetail(t: Tree, tool?: number): string | undefined {
  const trunk = trunkOf(t);
  if (!trunk) return undefined;
  const life = `${FRESHNESS[trunk.freshness]} (${Math.round(trunk.life * 100)}% alive)`;
  if (tool === undefined) return life;
  const cost = harvestCost(t.index, trunk.part, CHOP_TOOLS[tool] ?? 1);
  return `${life}, ${partLabel(t.index, trunk.part).toLowerCase()} ${formatAp(cost)} AP`;
}

export const describe = (m: Mark) =>
  `${m.name}${m.detail ? ` — ${m.detail}` : ""} (${m.away ? `${m.away.zone}, ` : ""}${
    tile(m.x - (m.away?.ox ?? 0), m.y - (m.away?.oy ?? 0))
  })`;
