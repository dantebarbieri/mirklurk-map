// Decoders for Mirklurk save files (gml_GlobalScript_scr_saveload).

import { TILES } from "./rules.ts";
import { containerInventory, type Inventory, isOffHandCopy, parseItemList } from "./inventory.ts";
import { type HealthGrid, parseHealth } from "./health.ts";
import type { Equipped } from "./armor.ts";
import { parseSky, type Sky } from "./weather.ts";
import { playerRecord, recordList } from "./save-record.ts";
import { finite, num } from "./values.ts";

/** save_datajson: UTF-8 JSON written with buffer_string, so it ends in one NUL byte. */
export function decodeJson(bytes: Uint8Array): unknown {
  let end = bytes.length;
  if (end > 0 && bytes[end - 1] === 0) end--;
  let start = 0;
  if (bytes[0] === 0xef && bytes[1] === 0xbb && bytes[2] === 0xbf) start = 3;
  const text = new TextDecoder("utf-8", { fatal: true }).decode(bytes.subarray(start, end));
  if (text.trim() === "") return [];
  return JSON.parse(text);
}

export interface Grid<T extends Uint32Array | Float32Array> {
  w: number;
  h: number;
  data: T;
}

function header(bytes: Uint8Array): [DataView, number, number] {
  if (bytes.length < 8) throw new Error("grid file is too short");
  const dv = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const w = dv.getUint32(0, true), h = dv.getUint32(4, true);
  if (w !== TILES || h !== TILES || bytes.length !== 8 + w * h * 4) {
    throw new Error(`unexpected grid size ${w}x${h} (${bytes.length} bytes)`);
  }
  return [dv, w, h];
}

/** save_layer: two u32 dimensions, then row-major u32 tile data. */
export function decodeTilemap(bytes: Uint8Array): Grid<Uint32Array> {
  const [dv, w, h] = header(bytes);
  const data = new Uint32Array(w * h);
  for (let i = 0; i < data.length; i++) data[i] = dv.getUint32(8 + i * 4, true);
  return { w, h, data };
}

/** save_grid (Ygrid.save): two u32 dimensions, then row-major f32 heights. */
export function decodeHeights(bytes: Uint8Array): Grid<Float32Array> {
  const [dv, w, h] = header(bytes);
  const data = new Float32Array(w * h);
  for (let i = 0; i < data.length; i++) data[i] = dv.getFloat32(8 + i * 4, true);
  return { w, h, data };
}

/** Area folder names are GameMaker's string() of an array: "[ 2,1 ]" or "[ 2,1,568,968 ]". */
export function parseAreaDir(name: string): number[] | null {
  const m = /^\[\s*(-?\d+(?:\s*,\s*-?\d+)*)\s*\]$/.exec(name);
  return m ? m[1].split(",").map((s) => Number(s.trim())) : null;
}

const pair = (v: unknown): [number, number] | null =>
  Array.isArray(v) && v.length >= 2 && typeof v[0] === "number" && typeof v[1] === "number" ? [v[0], v[1]] : null;

export const bgr = (c: number) => `rgb(${c & 255},${(c >> 8) & 255},${(c >> 16) & 255})`;
/** Whether a GameMaker BGR colour looks light: WCAG relative luminance above 0.18 (≈ CIE L* 50). */
export function isLight(c: number): boolean {
  const lin = (v: number) => (v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  return 0.2126 * lin(c & 255) + 0.7152 * lin((c >> 8) & 255) + 0.0722 * lin((c >> 16) & 255) > 0.18;
}

export interface PlayerSave {
  version: string;
  grid: number[][]; // [y][x], as grid_to_array writes it
  lastVisit: ([number, number] | null)[][];
  area: { x: number; y: number; type: number };
  pos: [number, number];
  entrance: [number, number];
  mainQuest: number;
  day: number;
  daysAlive: number;
  rangerCamp: [number, number] | null;
  libraryArea: [number, number] | null;
  riftQuestArea: [number, number] | null;
  gurbsHut: boolean;
  shipWreck: boolean;
  /** Wilda's camp exists (camp, global.createdCamp; absent before 0.8.9.9). */
  camp: boolean;
  /** The camp's quest (campQ, global.campQUESTstage): −1 not offered, 0 asked to slay The Terror, 1 slain, 2 trusted. */
  campQuest: number;
  /** Hair colour as CSS, from hairBlend (GameMaker colours are 0xBBGGRR). */
  hair?: string;
  /** Hair colour is perceived as light (outline goes dark). */
  hairLight?: boolean;
  inventory?: Inventory;
  /** What `inventory`'s top-level items are worn in (the same item objects), in slot order; empty when not saved. */
  equipment: Equipped[];
  /** Hit points at save time (hpgrid / statusgrid). */
  health?: HealthGrid;
  /** Wellbeing and the four stats it depends on, each 0–1; absent if any is missing from the save. */
  vitals?: Vitals;
  /** Active conditions (aeList): indices into UI.ini [AEs], such as 17–19 for sickness or 24–26 for overburdened. */
  effects: number[];
  level: number;
  xp: number;
  skillPoints: number;
  /** Fighter skill 4, used for shield blocking; absent when the save does not record it. */
  shieldSavant?: number;
  /** Survivor skills 1 and 3; 0.9.5.0 uses these for hunger and temperature wellbeing penalties. */
  slowMetabolism?: number;
  bodyWarmth?: number;
  /** New hit points from levelling up that are not placed on the grid yet (hpAddPoints). */
  newHitPoints: number;
  /** Turns of sickness left (sickTime). */
  sickTime: number;
  /** Turns left of being warm to the core (warmthTime) and well rested (restedTime); each adds 1% wellbeing per turn. */
  warmthTime: number;
  restedTime: number;
  /** Turns left of being well fed (fedTime) and of a stamina boost (staminaBoostTime). */
  fedTime: number;
  staminaBoostTime: number;
  /** Dark Vision's optional timer, introduced in 1.0.5.0. */
  darksightTime?: number;
  /** Clothing wetness per body part, 0–1 (wetness). */
  wetness: number[];
  /** global.GAMEDIFF (myDiff): 3 is Hard, where beings aim one intelligence level better. */
  difficulty?: number;
  /** The world's clock and weather (manager_day's MD* keys); absent if the save has no clock. */
  sky?: Sky;
  /** Standing on a raft (ensureRaft): the game saves it with you, not with the zone, and makes it under you again on load. */
  onRaft: boolean;
}

/** obj_player's haelth, focus, energy, hunger and warmth, as the circle bar shows them (gml_Object_UI_Draw_64). */
export interface Vitals {
  wellbeing: number;
  focus: number;
  stamina: number;
  satiation: number;
  /** 0 freezing to 1 overheating; 0.4–0.6 is comfortable (global.warmthLoseLow / warmthLoseHigh). */
  warmth: number;
}

/**
 * myEquips lists every equipment slot in order, -4 when empty, with `actives` saying which weapon set is in hand. A two-handed
 * melee weapon is also saved in its off-hand slot (the loader in scr_saveload skips that copy), so an off hand identical to its
 * main hand is dropped.
 */
function parseEquipment(rawEquips: unknown, rawActives: unknown): { inventory: Inventory; equipment: Equipped[] } {
  if (!Array.isArray(rawEquips)) return { inventory: parseItemList(rawEquips), equipment: [] };
  const kept = rawEquips.flatMap((v, slot) => v === -4 || isOffHandCopy(rawEquips, slot) ? [] : [{ v, slot }]);
  const inventory = parseItemList(kept.map((k) => k.v));
  const actives = Array.isArray(rawActives) ? rawActives : [];
  const equipment = inventory.state === "saved"
    ? inventory.items.map((item, i) => ({ slot: kept[i].slot, active: actives[kept[i].slot] !== false, item }))
    : [];
  return { inventory, equipment };
}

/** PlayerSave.version of a save without VERSION. */
export const NO_VERSION = "?";

export function parsePlayer(raw: unknown): PlayerSave {
  const p = playerRecord(raw);
  const grid = p.worldGrid;
  if (!Array.isArray(grid) || grid.length !== 5 || grid.some((r) => !Array.isArray(r) || r.length !== 5)) {
    throw new Error("Player.save has no 5×5 worldGrid");
  }
  const mem = Array.isArray(p.worldGridMem) ? (p.worldGridMem as unknown[][]) : [];
  const { inventory, equipment } = parseEquipment(p.myEquips, p.actives);
  return {
    version: typeof p.VERSION === "string" ? p.VERSION : NO_VERSION,
    grid: (grid as unknown[][]).map((r) => r.map((v) => num(v, -4))),
    lastVisit: [0, 1, 2, 3, 4].map((y) => [0, 1, 2, 3, 4].map((x) => pair(mem[y]?.[x]))),
    area: { x: num(p.areaX), y: num(p.areaY), type: num(p.areaType) },
    pos: [num(p.xx), num(p.yy)],
    entrance: [num(p.entranceX), num(p.entranceY)],
    mainQuest: num(p.mainQ),
    day: num(p.MDday),
    daysAlive: num(p.daysAlive),
    rangerCamp: pair(p.rangerCamp),
    libraryArea: pair(p.libraryArea),
    riftQuestArea: pair(p.riftQuestArea),
    gurbsHut: p.gurbsHut === true,
    shipWreck: p.shipWreck === true,
    camp: p.camp === true,
    campQuest: num(p.campQ, -1),
    hair: typeof p.hairBlend === "number" ? bgr(p.hairBlend) : undefined,
    hairLight: typeof p.hairBlend === "number" ? isLight(p.hairBlend) : undefined,
    inventory,
    equipment,
    health: parseHealth(p.hpgrid, p.statusgrid),
    vitals: [p.haelth, p.focus, p.energy, p.hunger, p.warmth].every(finite)
      ? { wellbeing: num(p.haelth), focus: num(p.focus), stamina: num(p.energy), satiation: num(p.hunger), warmth: num(p.warmth) }
      : undefined,
    effects: Array.isArray(p.aeList) ? p.aeList.filter((v): v is number => typeof v === "number" && Number.isInteger(v)) : [],
    level: num(p.level, 1),
    xp: num(p.xp),
    skillPoints: num(p.skillPoints),
    shieldSavant: Array.isArray(p.fighterSkills) && finite(p.fighterSkills[4]) ? p.fighterSkills[4] : undefined,
    slowMetabolism: Array.isArray(p.survivorSkills) && finite(p.survivorSkills[1]) ? p.survivorSkills[1] : undefined,
    bodyWarmth: Array.isArray(p.survivorSkills) && finite(p.survivorSkills[3]) ? p.survivorSkills[3] : undefined,
    newHitPoints: num(p.hpAddPoints),
    sickTime: num(p.sickTime),
    warmthTime: num(p.warmthTime),
    restedTime: num(p.restedTime),
    fedTime: num(p.fedTime),
    staminaBoostTime: num(p.staminaBoostTime),
    darksightTime: num(p.darksightTime),
    wetness: Array.isArray(p.wetness) ? p.wetness.map((v) => num(v)) : [],
    difficulty: typeof p.myDiff === "number" && Number.isInteger(p.myDiff) ? p.myDiff : undefined,
    sky: parseSky(p),
    onRaft: p.ensureRaft === true,
  };
}

export interface Solid {
  sprite: string;
  pic: number;
  index: number;
  x: number;
  y: number;
  transPoint: number[] | null;
}

/** Where a solid leads, as its transPoint says ([area type, x, y]); null when it leads nowhere. */
export const destination = (s: Solid): number[] | null => (s.transPoint && s.transPoint.length >= 3 ? s.transPoint : null);

export interface Being {
  index: number;
  state: number;
  x: number;
  y: number;
  /** Its hit points at save time; undefined when not saved or unreadable. */
  health?: HealthGrid;
}

export interface Placed {
  sprite: string;
  pic: number;
  index: number;
  status: number;
  x: number;
  y: number;
  /** Mirrored when −1 (image_xscale): decorations, and since 0.8.9.9 the stations and containers you can flip as you place them. */
  xscale?: number;
  object?: string;
  inventory?: Inventory;
}

export interface Tree {
  index: number;
  x: number;
  y: number;
  /** Saved procedural branch geometry, in obj_tree's partArray layout. */
  parts?: number[][];
}

const str = (v: unknown) => (typeof v === "string" ? v : "");

export const parseSolids = (raw: unknown): Solid[] =>
  recordList(raw).map((s) => ({
    sprite: str(s.sprite),
    pic: Math.floor(num(s.pic)),
    index: num(s.index, -4),
    x: num(s.x),
    y: num(s.y),
    transPoint: Array.isArray(s.transPoint) ? (s.transPoint as unknown[]).map((v) => num(v)) : null,
  }));

export const parseBeings = (raw: unknown): Being[] =>
  recordList(raw).map((b) => ({
    index: num(b.index, -1),
    state: num(b.state),
    x: num(b.x),
    y: num(b.y),
    health: parseHealth(b.hpgrid, b.statusgrid),
  }));

/** Containers, stations, interactables and decorations share this shape. */
export const parsePlaced = (raw: unknown): Placed[] =>
  recordList(raw).map((c) => ({
    sprite: str(c.sprite),
    pic: Math.floor(num(c.pic)),
    index: num(c.index, -4),
    status: num(c.status, -200),
    x: num(c.x),
    y: num(c.y),
    ...(finite(c.xscale) && c.xscale !== 1 ? { xscale: c.xscale } : {}),
    object: typeof c.object === "string" ? c.object : undefined,
  }));

/** Validation is strict unless the display loader supplies a per-inventory warning handler. */
export const parseContainers = (raw: unknown, warn?: (message: string) => void): Placed[] => {
  if (!Array.isArray(raw)) throw new Error("Invalid containers list");
  const placed = parsePlaced(raw);
  return placed.map((c, i) => {
    try {
      return { ...c, inventory: containerInventory(raw[i]) };
    } catch (e) {
      if (!warn) throw e;
      const reason = `Container ${i + 1} at ${c.x},${c.y}: ${(e as Error).message}`;
      warn(reason);
      return { ...c, inventory: { state: "unavailable", reason } };
    }
  });
};

export const parseTrees = (raw: unknown): Tree[] =>
  recordList(raw).map((t) => {
    if (
      t.partArray !== undefined && (!Array.isArray(t.partArray) ||
        t.partArray.some((p) => !Array.isArray(p) || p.length < 25 || p.some((v) => !finite(v))))
    ) {
      throw new Error("Invalid saved tree branch geometry");
    }
    return { index: num(t.index, -1), x: num(t.x), y: num(t.y), parts: t.partArray as number[][] | undefined };
  });
