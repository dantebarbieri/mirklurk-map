import { assert, assertEquals } from "./assert.ts";
import {
  atLeast,
  CHANNEL_LABELS,
  channelOf,
  CHANNELS,
  CHANNELS_TOOLTIP,
  detectVersion,
  type GameVersion,
  hasBeing,
  hasItem,
  NEWEST,
  overrideOf,
  sameRules,
  versionLabel,
  VERSIONS,
} from "../src/version.ts";
import { ownRules, switchOptions, versionNote, versionSwitch, versionTitle } from "../src/versionview.ts";
import { NO_VERSION, parsePlayer } from "../src/save.ts";
import { ITEMS } from "../src/itemdata.ts";
import { BEINGS } from "../src/bestiary.ts";
import { BEING_NAMES, ITEM_NAMES } from "../src/gamedata.ts";
import { addable } from "../src/editor/items.ts";
import { spawnable } from "../src/editor/beings.ts";

const OLD: GameVersion = "0.8.1.5", BETA: GameVersion = "0.8.9.9", REL: GameVersion = "0.9.0.0";
const FIX: GameVersion = "0.9.0.1", PATCH: GameVersion = "0.9.0.2";
const FLINT: GameVersion = "0.9.1.0", PREV: GameVersion = "0.9.1.2", BLOCK: GameVersion = "0.9.2.0";
const SHELL: GameVersion = "0.9.5.0", HOTFIX: GameVersion = "0.9.5.3", TERRAIN: GameVersion = "0.9.5.5";
const LANGUAGE: GameVersion = "0.9.5.6", NEW: GameVersion = "0.9.6.5";
const TESTER: GameVersion = "0.9.9.7";
const RELEASE: GameVersion = "1.0.0.0";
const PUBLIC: GameVersion = "1.0.1.0";
const POLISH: GameVersion = "1.0.1.5";
const AXE: GameVersion = "1.0.1.8";
const COOLDOWN: GameVersion = "1.0.2.0";
const LANTERN: GameVersion = "1.0.2.5";
const WEIGHT: GameVersion = "1.0.2.6";
const HARVEST: GameVersion = "1.0.2.7";
const EARLIER_YIELD: GameVersion = "1.0.2.8";
const BREWERY: GameVersion = "1.0.5.0";
const OIL: GameVersion = "1.0.5.1";
/** The branches before 0.9.0.0's release: 0.8.1.5 as Latest and the 0.8.9.9 beta. */
const BEFORE = { latest: OLD, beta: BETA };

Deno.test("version: public 1.0.5.1 has distinct oil and price rules, preserving historical rules and aliases", () => {
  assertEquals(VERSIONS, [
    "0.8.1.5",
    "0.8.9.9",
    "0.9.0.0",
    "0.9.0.1",
    "0.9.0.2",
    "0.9.1.0",
    "0.9.1.2",
    "0.9.2.0",
    "0.9.5.0",
    "0.9.5.3",
    "0.9.5.5",
    "0.9.5.6",
    "0.9.6.5",
    "0.9.9.7",
    "1.0.0.0",
    "1.0.1.0",
    "1.0.1.5",
    "1.0.1.8",
    "1.0.2.0",
    "1.0.2.5",
    "1.0.2.6",
    "1.0.2.7",
    "1.0.2.8",
    "1.0.5.0",
    "1.0.5.1",
  ]);
  assertEquals(CHANNELS, { latest: OIL });
  assertEquals(CHANNEL_LABELS, { latest: "Latest", beta: "Beta" });
  assertEquals([
    channelOf(OLD),
    channelOf(BETA),
    channelOf(REL),
    channelOf(FIX),
    channelOf(PATCH),
    channelOf(FLINT),
    channelOf(PREV),
    channelOf(NEW),
  ], [
    undefined,
    undefined,
    undefined,
    undefined,
    undefined,
    undefined,
    undefined,
    undefined,
  ]);
  assertEquals([versionLabel(OLD), versionLabel(REL), versionLabel(FIX), versionLabel(PATCH), versionLabel(FLINT), versionLabel(NEW)], [
    "0.8.1.5",
    "0.9.0.0",
    "0.9.0.1",
    "0.9.0.2",
    "0.9.1.0",
    "0.9.6.5",
  ]);
  assertEquals(CHANNELS_TOOLTIP.split("\n"), [
    "Latest: Mirklurk 1.0.5.1, the game's Steam release",
  ]);
  assertEquals([channelOf(TERRAIN), versionLabel(TERRAIN)], [undefined, "0.9.5.5"]);
  assert(sameRules(TERRAIN, LANGUAGE) && !sameRules(NEW, TERRAIN));
  assertEquals([channelOf(SHELL), versionLabel(SHELL)], [undefined, "0.9.5.0"]);
  assert(sameRules(SHELL, LANGUAGE) && !sameRules(NEW, SHELL));
  assertEquals([channelOf(HOTFIX), versionLabel(HOTFIX)], [undefined, "0.9.5.3"]);
  assert(sameRules(HOTFIX, LANGUAGE) && !sameRules(NEW, HOTFIX));
  assertEquals([channelOf(LANGUAGE), versionLabel(LANGUAGE)], [undefined, "0.9.5.6"]);
  assertEquals(channelOf(BLOCK), undefined);
  assert(!sameRules(NEW, BLOCK) && atLeast(NEW, BLOCK));
  // The generated data (items, beings, art) is read from the newest version.
  assertEquals(NEWEST, OIL);
  assertEquals([channelOf(TESTER), versionLabel(TESTER)], [undefined, "0.9.9.7"]);
  assertEquals([channelOf(RELEASE), versionLabel(RELEASE)], [undefined, "1.0.0.0"]);
  assertEquals([channelOf(PUBLIC), versionLabel(PUBLIC)], [undefined, "1.0.1.0"]);
  assertEquals([channelOf(POLISH), versionLabel(POLISH)], [undefined, "1.0.1.5"]);
  assertEquals([channelOf(AXE), versionLabel(AXE)], [undefined, "1.0.1.8"]);
  assertEquals([channelOf(COOLDOWN), versionLabel(COOLDOWN)], [undefined, "1.0.2.0"]);
  assertEquals([channelOf(LANTERN), versionLabel(LANTERN)], [undefined, "1.0.2.5"]);
  assertEquals([channelOf(WEIGHT), versionLabel(WEIGHT)], [undefined, "1.0.2.6"]);
  assertEquals([channelOf(HARVEST), versionLabel(HARVEST)], [undefined, "1.0.2.7"]);
  assertEquals([channelOf(BREWERY), versionLabel(BREWERY)], [undefined, "1.0.5.0"]);
  assertEquals([channelOf(OIL), versionLabel(OIL)], ["latest", "Latest (1.0.5.1)"]);
  for (const earlier of VERSIONS.filter((v) => v !== OIL)) {
    assert(!sameRules(OIL, earlier) && !sameRules(earlier, OIL), `oil capacity and prices differ from ${earlier}`);
  }
  for (const index of Object.keys(ITEMS).map(Number)) assertEquals(hasItem(OIL, index), hasItem(BREWERY, index));
  for (const index of Object.keys(BEINGS).map(Number)) assertEquals(hasBeing(OIL, index), hasBeing(BREWERY, index));
  assertEquals([channelOf(EARLIER_YIELD), versionLabel(EARLIER_YIELD)], [undefined, "1.0.2.8"]);
  for (const earlier of VERSIONS.filter((v) => v !== BREWERY)) {
    assert(!sameRules(BREWERY, earlier), `items/merchant stock differ from ${earlier}`);
  }
  for (const earlier of VERSIONS.filter((v) => v !== EARLIER_YIELD)) {
    assert(!sameRules(EARLIER_YIELD, earlier) && !sameRules(earlier, EARLIER_YIELD), `turnip yields differ from ${earlier}`);
  }
  for (const index of Object.keys(ITEMS).map(Number)) assertEquals(hasItem(EARLIER_YIELD, index), hasItem(HARVEST, index));
  for (const index of Object.keys(BEINGS).map(Number)) assertEquals(hasBeing(EARLIER_YIELD, index), hasBeing(HARVEST, index));
  for (const earlier of VERSIONS.filter((v) => v !== HARVEST)) {
    assert(!sameRules(HARVEST, earlier) && !sameRules(earlier, HARVEST), `turnip yields differ from ${earlier}`);
  }
  for (const index of Object.keys(ITEMS).map(Number)) assertEquals(hasItem(HARVEST, index), hasItem(WEIGHT, index));
  for (const index of Object.keys(BEINGS).map(Number)) assertEquals(hasBeing(HARVEST, index), hasBeing(WEIGHT, index));
  assert(sameRules(WEIGHT, LANTERN) && sameRules(LANTERN, WEIGHT), "runtime-only weight and menu fixes");
  assert(!sameRules(WEIGHT, COOLDOWN));
  for (const index of Object.keys(ITEMS).map(Number)) assertEquals(hasItem(WEIGHT, index), hasItem(LANTERN, index));
  for (const index of Object.keys(BEINGS).map(Number)) assertEquals(hasBeing(WEIGHT, index), hasBeing(LANTERN, index));
  assert(!sameRules(COOLDOWN, LANTERN), "Gurb-Gurb's stock differs");
  for (const index of Object.keys(ITEMS).map(Number)) assertEquals(hasItem(LANTERN, index), hasItem(COOLDOWN, index));
  for (const index of Object.keys(BEINGS).map(Number)) assertEquals(hasBeing(LANTERN, index), hasBeing(COOLDOWN, index));
  assert(!sameRules(AXE, COOLDOWN), "the saved rain cooldown changes the existing forecast");
  for (const index of Object.keys(ITEMS).map(Number)) assertEquals(hasItem(COOLDOWN, index), hasItem(AXE, index));
  for (const index of Object.keys(BEINGS).map(Number)) assertEquals(hasBeing(COOLDOWN, index), hasBeing(AXE, index));
  assert(!sameRules(POLISH, AXE), "Flint Axe is new");
  assert(!hasItem(POLISH, 297) && hasItem(AXE, 297));
  assert(!sameRules(PUBLIC, POLISH) && !sameRules(POLISH, PUBLIC), "area 13 Vile Bulb advice differs");
  assert(!sameRules(RELEASE, POLISH) && !sameRules(TESTER, POLISH));
  assert(!sameRules(RELEASE, PUBLIC), "the three omitted shields only block after the patch");
  assert(!sameRules(TESTER, RELEASE), "area 13's dungeon classification changes in the release");
  assert(!sameRules(TESTER, NEW));
  assert(atLeast(NEW, OLD) && atLeast(NEW, BETA) && atLeast(BETA, OLD) && atLeast(OLD, OLD) && !atLeast(OLD, BETA) && !atLeast(BETA, NEW));
  assert(atLeast(NEW, FIX) && atLeast(FIX, REL) && !atLeast(REL, FIX) && !atLeast(FIX, NEW));
  assert(atLeast(NEW, PATCH) && atLeast(PATCH, FIX) && !atLeast(PATCH, NEW));
  assert(atLeast(NEW, FLINT) && atLeast(FLINT, PATCH) && !atLeast(FLINT, NEW) && !atLeast(PATCH, FLINT));
  // 0.9.0.0 released the 0.8.9.9 beta with bug fixes only, and 0.9.0.2 fixed bugs in 0.9.0.1: the same rules.
  assert(sameRules(REL, BETA) && sameRules(BETA, REL) && sameRules(OLD, OLD) && sameRules(PATCH, FIX) && sameRules(FIX, PATCH));
  // 0.9.0.1 changed orbs, Magus Clay's armor and a price; 0.9.1.0 added Flint (Large) and the Flint Dagger.
  assert(!sameRules(OLD, BETA) && !sameRules(NEW, OLD) && !sameRules(FIX, REL) && !sameRules(NEW, BETA));
  assert(!sameRules(NEW, PATCH) && !sameRules(NEW, FIX) && sameRules(NEW, NEW) && !sameRules(FLINT, PATCH));
  // 0.9.1.2 fixed scouting clicks and ranged targeting in 0.9.1.0: the same rules.
  assert(sameRules(PREV, FLINT) && sameRules(FLINT, PREV));
  assert(!sameRules(NEW, PREV) && !sameRules(NEW, FLINT));
});

Deno.test("version: a save's VERSION picks the newest rules no newer than it", () => {
  const cases: [string | undefined, GameVersion | undefined][] = [
    ["0.8.1.5", OLD],
    ["0.8.9.9", BETA],
    ["0.9.0.0", REL],
    [" 0.9.0.0 ", REL],
    ["0.9.0.1", FIX],
    ["0.9.0.2", PATCH],
    ["0.9.1.0", FLINT],
    ["0.9.1.2", PREV],
    ["0.9.2.0", BLOCK],
    ["0.9.5.0", SHELL],
    ["0.9.5.3", HOTFIX],
    ["0.9.5.5", TERRAIN],
    ["0.9.5.6", LANGUAGE],
    ["0.9.6.5", NEW],
    ["0.9.9.7", TESTER],
    ["1.0.0.0", RELEASE],
    ["1.0", RELEASE],
    ["1.0.1.0", PUBLIC],
    ["1.0.1", PUBLIC],
    ["1.0.1.4", PUBLIC],
    ["1.0.1.5", POLISH],
    ["1.0.1.6", POLISH],
    ["1.0.1.8", AXE],
    ["1.0.1.9", AXE],
    ["1.0.2.0", COOLDOWN],
    ["1.0.2.4", COOLDOWN],
    ["1.0.2.5", LANTERN],
    ["1.0.2.6", WEIGHT],
    ["1.0.2.7", HARVEST],
    ["1.0.2.8", EARLIER_YIELD],
    ["1.0.2.9", EARLIER_YIELD],
    ["1.0.4.9", EARLIER_YIELD],
    ["1.0.5.0", BREWERY],
    ["1.0.5", BREWERY],
    ["1.0.5.1", OIL],
    ["1.0.5.2", OIL],
    ["0.8.5", OLD],
    ["0.8.9.8", OLD],
    ["0.8.9.10", BETA],
    ["0.9", REL],
    ["0.9.0.0.5", REL],
    ["0.9.0.3", PATCH],
    ["0.9.0.99", PATCH],
    ["0.9.1", FLINT],
    ["0.9.1.1", FLINT],
    ["0.9.1.3", PREV],
    ["0.9.2.1", BLOCK],
    ["0.9.4.9", BLOCK],
    ["0.9.5.1", SHELL],
    ["0.9.5.2", SHELL],
    ["0.9.5.4", HOTFIX],
    ["0.9.5.7", LANGUAGE],
    ["0.9.6.0", LANGUAGE],
    ["0.9.6.6", NEW],
    ["9.0.0.0", OIL],
    // Older than any rules MirkMap has: the oldest.
    ["0.7.2.1", OLD],
    ["", undefined],
    ["beta", undefined],
    ["0.8.x", undefined],
    [undefined, undefined],
  ];
  for (const [saved, rules] of cases) assertEquals(detectVersion(saved), rules, `${saved}`);
});

Deno.test("version: a pick overrides only another version than the save's, also after a reload changes the save's", () => {
  assertEquals(overrideOf(NEW, OLD), NEW);
  assertEquals(overrideOf(OLD, NEW), OLD);
  assertEquals(overrideOf(NEW, undefined), NEW);
  assertEquals(overrideOf(undefined, OLD), undefined);
  // Latest picked on a 0.8.1.5 save, which the game then saves as 0.9.6.5: the pick is dropped, so the save is followed.
  const pick = overrideOf(NEW, OLD);
  assertEquals(overrideOf(pick, detectVersion("0.9.6.5")), undefined);
});

Deno.test("version: 0.8.1.5's game has no items from 258 or beings from 36; 0.8.9.9 added those, 0.9.1.0 items 276 and 277", () => {
  const items = Object.keys(ITEMS).map(Number);
  assert(items.some((i) => i >= 258) && items.some((i) => i < 258));
  assertEquals([ITEM_NAMES[276], ITEM_NAMES[277]], ["Flint (Large)", "Flint Dagger"]);
  for (const i of items) {
    const flint = i === 276 || i === 277;
    const shell = i >= 278;
    assertEquals(hasItem(NEW, i), i < 280 || (i >= 284 && i <= 286), `${ITEM_NAMES[i]} in Latest`);
    assertEquals(hasItem(TESTER, i), i < 297, `${ITEM_NAMES[i]} in historical tester`);
    assertEquals(hasItem(FLINT, i), !shell);
    for (const v of [PATCH, FIX, REL, BETA]) assertEquals(hasItem(v, i), !flint && !shell, `${i} ${ITEM_NAMES[i]} in ${v}`);
    assertEquals(hasItem(OLD, i), i < 258, `${i} ${ITEM_NAMES[i]}`);
  }
  for (const i of Object.keys(BEINGS).map(Number)) {
    assert(hasBeing(NEW, i), `${BEING_NAMES[i]} in Latest`);
    for (const v of [FLINT, BLOCK, PATCH, FIX, REL, BETA]) assertEquals(hasBeing(v, i), i < 42, `${i} in ${v}`);
    // 35 (a Survivor since 0.8.9.9) was already in 0.8.1.5's beingDB, as a guard never placed.
    assertEquals(hasBeing(OLD, i), i <= 35, `${i} ${BEING_NAMES[i]}`);
  }
  // What the save editor offers under each: the Storage Chest and the magic weapons, and the Mirkfangs, only since 0.8.9.9; Flint
  // (Large) and the Flint Dagger only since 0.9.1.0.
  const offered = (v: GameVersion) => items.filter((i) => addable(i) && hasItem(v, i));
  assertEquals(offered(PATCH), offered(BETA));
  assertEquals(offered(BLOCK), offered(FLINT));
  assertEquals(offered(NEW).filter((i) => !offered(PATCH).includes(i)), [276, 277, 278, 279, 284, 285, 286]);
  assertEquals(offered(NEW).filter((i) => !offered(BLOCK).includes(i)), [278, 279, 284, 285, 286]);
  assertEquals(offered(NEW).filter((i) => !offered(LANGUAGE).includes(i)), [284, 285, 286]);
  assertEquals(offered(LANGUAGE), offered(SHELL), "older hotfixes add no items");
  for (const i of [280, 281, 282, 283]) assert(addable(i) && !offered(NEW).includes(i), `beta-only ${i}`);
  assert(!addable(287), "webbed treasure is not gear");
  assertEquals(offered(TESTER).filter((i) => !offered(NEW).includes(i)), [280, 281, 282, 283, 288, 289, 290, 291, 292, 293, 294, 295, 296]);
  assertEquals(offered(RELEASE), offered(TESTER), "release ships the same thirteen items without changing older availability");
  assertEquals(offered(PUBLIC), offered(RELEASE));
  assertEquals(offered(POLISH), offered(PUBLIC));
  assertEquals(offered(AXE).filter((i) => !offered(POLISH).includes(i)), [297]);
  assertEquals(offered(BREWERY).filter((i) => !offered(EARLIER_YIELD).includes(i)), [
    298,
    299,
    300,
    302,
    303,
    304,
    305,
    306,
    307,
    308,
    309,
  ]);
  assert(!ITEMS[301] && !ITEM_NAMES[301] && !addable(301), "Ancient Brewery is a saved station, not an item");
  assertEquals(
    offered(PATCH).filter((i) => !offered(OLD).includes(i)).length,
    items.filter((i) => i >= 258 && i <= 275 && addable(i)).length,
  );
  assert(offered(NEW).includes(275) && !offered(OLD).includes(275), "Storage Chest");
  const spawns = (v: GameVersion) => Object.keys(BEINGS).map(Number).filter((i) => spawnable(i) && hasBeing(v, i));
  assertEquals(spawns(BLOCK), spawns(BETA));
  assertEquals(spawns(NEW).filter((i) => !spawns(OLD).includes(i)), [37, 38, 39, 42, 43, 45, 46]);
  assertEquals(spawns(NEW).filter((i) => !spawns(LANGUAGE).includes(i)), [45, 46]);
  assert(!spawnable(44), "unused huge-spider art is not a defined being");
});

Deno.test("version switch: a choice only where the rules differ; notes say whether the rules follow the save", () => {
  type Channels = { latest: GameVersion; beta?: GameVersion };
  const labels = (detected?: GameVersion, channels: Channels = { latest: NEW }) =>
    switchOptions({ detected, rules: detected ?? NEW }, channels).map((o) => [o.label, o.version]);
  // An older save keeps a button for its own version, oldest first.
  assertEquals(labels(OLD), [["0.8.1.5", OLD], ["Latest", NEW]]);
  assertEquals(
    switchOptions({ detected: OLD, rules: OLD })[0].title,
    "Mirklurk 0.8.1.5, on no Steam branch now; this save's version",
  );
  // 0.9.0.0 and the 0.8.9.9 beta share rules that are not Latest's, so their saves get a switch, named after the save's version.
  assertEquals(labels(REL), [["0.9.0.0", REL], ["Latest", NEW]]);
  assertEquals(labels(BETA), [["0.8.9.9", BETA], ["Latest", NEW]]);
  // So do 0.9.0.2 and 0.9.0.1 saves (the same rules), whose game has no Flint (Large) or Flint Dagger.
  assertEquals(labels(PATCH), [["0.9.0.2", PATCH], ["Latest", NEW]]);
  assertEquals(labels(FIX), [["0.9.0.1", FIX], ["Latest", NEW]]);
  // All older saves get a switch now, including 0.9.2.0.
  assertEquals(labels(BLOCK), [["0.9.2.0", BLOCK], ["Latest", NEW]]);
  assertEquals(labels(NEW), [["Latest", NEW]]);
  for (const v of [SHELL, HOTFIX, TERRAIN, LANGUAGE]) assertEquals(labels(v), [[v, v], ["Latest", NEW]]);
  assertEquals(labels(FLINT), [["0.9.1.0", FLINT], ["Latest", NEW]]);
  assertEquals(labels(PREV), [["0.9.1.2", PREV], ["Latest", NEW]]);
  assertEquals(labels(undefined), [["Latest", NEW]]);
  // While a beta is out, as before 0.9.0.0: Latest and Beta, and a later save on the beta's rules adds none.
  assertEquals(labels(OLD, BEFORE), [["Latest", OLD], ["Beta", BETA]]);
  assertEquals(labels(REL, BEFORE), [["Latest", OLD], ["Beta", BETA]]);
  assertEquals(labels(undefined, BEFORE), [["Latest", OLD], ["Beta", BETA]]);
  // A beta with Latest's rules is one button.
  assertEquals(labels(OLD, { latest: PATCH, beta: FIX }), [["0.8.1.5", OLD], ["Latest", PATCH]]);
  assertEquals(versionNote({ detected: NEW, rules: NEW, saved: "0.9.6.5" }), "from this save (0.9.6.5)");
  assertEquals(versionNote({ detected: LANGUAGE, rules: LANGUAGE, saved: "0.9.5.6" }), "from this save (0.9.5.6)");
  assertEquals(versionNote({ detected: TERRAIN, rules: TERRAIN, saved: "0.9.5.5" }), "from this save (0.9.5.5)");
  assertEquals(versionNote({ detected: HOTFIX, rules: HOTFIX, saved: "0.9.5.3" }), "from this save (0.9.5.3)");
  assertEquals(versionNote({ detected: SHELL, rules: SHELL, saved: "0.9.5.0" }), "from this save (0.9.5.0)");
  assertEquals(versionNote({ detected: OLD, rules: OLD, saved: "0.8.5.0" }), "from this save (0.8.5.0, so 0.8.1.5's rules)");
  assertEquals(versionNote({ detected: OLD, rules: NEW, saved: "0.8.1.5" }), "chosen; this save is 0.8.1.5");
  assertEquals(versionNote({ rules: OIL }), "this save names no version");
  assertEquals(versionNote({ rules: OLD }), "chosen; this save names no version");
  assertEquals(versionNote({ rules: OIL, saved: "beta" }), "this save's version, beta, is unreadable");
  // A Player.save without VERSION parses to NO_VERSION, which names none.
  const grid = [0, 1, 2, 3, 4].map(() => [1, 1, 1, 1, 1]);
  const bare = parsePlayer([{ worldGrid: grid }]);
  assertEquals(bare.version, NO_VERSION);
  assertEquals(detectVersion(bare.version), undefined);
  assertEquals(versionNote({ rules: OIL, saved: bare.version }), "this save names no version");
  assertEquals(versionNote({ rules: OLD, saved: bare.version }), "chosen; this save names no version");
  assertEquals(parsePlayer([{ worldGrid: grid, VERSION: "0.9.6.5" }]).version, NEW);
  assertEquals([ownRules({ rules: OLD }), ownRules({ detected: OLD, rules: NEW })], [CHANNELS.latest, OLD]);
  const title = versionTitle({ detected: OLD, rules: OLD }, "Editor note.");
  assert(title.startsWith(CHANNELS_TOOLTIP) && title.endsWith("\n\nEditor note."), title);
  assert(versionTitle({ rules: NEW }).includes("names no version"));
});

class Stub {
  attrs: Record<string, string> = {};
  children: (Stub | string)[] = [];
  listeners: Record<string, () => void> = {};
  constructor(readonly tag: string) {}
  setAttribute(key: string, value: string) {
    this.attrs[key] = value;
  }
  addEventListener(type: string, f: () => void) {
    this.listeners[type] = f;
  }
  append(child: Stub | string) {
    this.children.push(child);
  }
  text(): string {
    return this.children.map((c) => (typeof c === "string" ? c : c.text())).join("");
  }
}

Deno.test("version switch: the save's version and Latest, the one in use pressed; hidden when there is no choice", () => {
  const original = Object.getOwnPropertyDescriptor(globalThis, "document");
  Object.defineProperty(globalThis, "document", { configurable: true, value: { createElement: (tag: string) => new Stub(tag) } });
  try {
    const picks: (GameVersion | undefined)[] = [];
    const render = (
      detected: GameVersion | undefined,
      rules: GameVersion,
      channels: { latest: GameVersion; beta?: GameVersion } = { latest: NEW },
    ) => {
      const root = versionSwitch({ detected, rules, saved: detected }, (v) => picks.push(v), undefined, channels) as unknown as Stub;
      const group = root.children[0] as Stub;
      return { root, group, buttons: group.children as Stub[], note: root.children[1] as Stub };
    };
    // Nothing to pick for the newest save or one that names no version.
    for (const detected of [NEW, undefined]) {
      assertEquals(
        versionSwitch({ detected, rules: detected ?? NEW }, (v) => picks.push(v), undefined, { latest: NEW }),
        null,
        `${detected}`,
      );
    }
    // A 0.9.0.2 save's switch: its own version, and Latest with the new flint.
    const patch = render(PATCH, PATCH);
    assertEquals(patch.buttons.map((b) => [b.text(), b.attrs["aria-pressed"]]), [["0.9.0.2", "true"], ["Latest", "false"]]);
    assertEquals(patch.note.text(), "from this save (0.9.0.2)");
    const old = render(OLD, OLD);
    assertEquals(old.group.attrs.role, "group");
    assertEquals(old.buttons.map((b) => [b.text(), b.attrs["aria-pressed"]]), [["0.8.1.5", "true"], ["Latest", "false"]]);
    assertEquals(old.buttons.map((b) => b.attrs.title), [
      "Mirklurk 0.8.1.5, on no Steam branch now; this save's version",
      "Mirklurk 0.9.6.5, the game's Steam release",
    ]);
    assertEquals([old.note.text(), old.note.attrs.class], ["from this save (0.8.1.5)", "muted version-note"]);
    assert(old.root.attrs.title.startsWith(CHANNELS_TOOLTIP));
    old.buttons[0].listeners.click();
    old.buttons[1].listeners.click();
    // Latest picked over the save: Latest pressed, and the save's own goes back to following the save.
    const chosen = render(OLD, NEW);
    assertEquals(chosen.buttons.map((b) => b.attrs["aria-pressed"]), ["false", "true"]);
    assertEquals([chosen.note.text(), chosen.note.attrs.class], ["chosen; this save is 0.8.1.5", "version-note chosen"]);
    chosen.buttons[0].listeners.click();
    assertEquals(picks, [NEW, undefined]);
    // While a beta is out, Latest and Beta buttons; picking Latest again on a save with no version follows the save.
    picks.length = 0;
    const before = render(OLD, OLD, BEFORE);
    assertEquals(before.buttons.map((b) => [b.text(), b.attrs["aria-pressed"]]), [["Latest", "true"], ["Beta", "false"]]);
    assertEquals(before.buttons[1].attrs.title, "Mirklurk 0.8.9.9, the opt-in Steam beta (next_version_tester)");
    before.buttons[1].listeners.click();
    render(undefined, BETA, BEFORE).buttons[0].listeners.click();
    assertEquals(picks, [BETA, undefined]);
  } finally {
    if (original) Object.defineProperty(globalThis, "document", original);
    else Reflect.deleteProperty(globalThis, "document");
  }
});

Deno.test("version switch: 1.0.5.1 hides the switch; earlier releases retain their own rules", () => {
  for (
    const detected of [
      NEW,
      TESTER,
      RELEASE,
      PUBLIC,
      POLISH,
      AXE,
      COOLDOWN,
      LANTERN,
      WEIGHT,
      HARVEST,
      EARLIER_YIELD,
      BREWERY,
      OIL,
      undefined,
    ]
  ) {
    const rules = detected ?? OIL;
    assertEquals(ownRules({ detected, rules }), rules);
    assertEquals(
      switchOptions({ detected, rules }).map((o) => [o.label, o.version]),
      detected && !sameRules(detected, OIL) ? [[detected, detected], ["Latest", OIL]] : [["Latest", OIL]],
    );
  }
  assertEquals(versionSwitch({ detected: OIL, rules: OIL }, () => {}), null);
  assertEquals(versionSwitch({ rules: OIL }, () => {}), null);
  assertEquals(overrideOf(TESTER, TESTER), undefined);
  assertEquals(overrideOf(NEW, TESTER), NEW);
  assertEquals(versionNote({ detected: TESTER, rules: TESTER, saved: TESTER }), "from this save (0.9.9.7)");
});
