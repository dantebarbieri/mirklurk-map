import art from "../src/artdata.json" with { type: "json" };
import { entityUrl, inspectMark, markImage, picture } from "../src/inspect.ts";
import { gatherAt } from "../src/gather.ts";
import { markIcon } from "../src/mapview.ts";
import type { Mark } from "../src/objects.ts";
import { itemImage } from "../src/wiki.ts";
import { creatureView } from "../src/creature.ts";
import { parseHealth } from "../src/health.ts";
import type { GameVersion } from "../src/version.ts";
import { assert, assertEquals } from "./assert.ts";
import { parsePlayer } from "../src/save.ts";
import { skyPanel } from "../src/skyview.ts";

const raft: Mark = { layer: "rafts", kind: "raft", item: 171, name: "Raft", x: 344, y: 744 };

Deno.test("wiki link: Magus Clay in his realm and his carcass link to his boss page, the NPC to his own", () => {
  const boss = "https://mirklurk.wiki/w/Magus_Clay_(boss)";
  const clay: Mark = { layer: "npcs", kind: "magus", name: "Magus Clay", being: 41, x: 10, y: 10 };
  assertEquals(entityUrl(clay), boss);
  assertEquals(entityUrl({ ...clay, layer: "loot", kind: "carcass", name: "Carcass: Magus Clay" }), boss);
  assertEquals(entityUrl({ ...clay, being: 8 }), "https://mirklurk.wiki/w/Magus_Clay");
});

Deno.test("raft picture: finished and ridden rafts use world frame 1, bases keep their wiki picture", async () => {
  const image = markImage(raft);
  assert(image && "frame" in image);
  const strip = art.sprites.spr_placed_16x16_wider;
  assertEquals(image, { ...strip, frame: 1 });
  assertEquals(markImage({ ...raft, kind: "raft yours", detail: "you stand on it" }), image);
  assertEquals(markImage({ ...raft, kind: "raft base", item: 170, name: "Raft Base" }), itemImage(170));
  assert(itemImage(170));
  assertEquals(itemImage(171)?.source, "Finish_Raft_sprite_(cropped).png", "the wiki shows a finished raft as it looks in the world");
  assert(/^assets\/game\/[a-z0-9_]+\.[0-9a-f]{10}\.png$/.test(image.file));
  const bytes = await Deno.readFile(new URL(`../${image.file}`, import.meta.url));
  const hash = [...new Uint8Array(await crypto.subtle.digest("SHA-256", bytes))].slice(0, 5)
    .map((b) => b.toString(16).padStart(2, "0")).join("");
  assert(image.file.endsWith(`.${hash}.png`));
  const png = new DataView(bytes.buffer);
  assertEquals([png.getUint32(16), png.getUint32(20)], [image.w * image.frames, image.h]);
  assert(image.frame < image.frames);
});

class ElementStub {
  attrs: Record<string, string> = {};
  children: (ElementStub | string)[] = [];
  style = { cssText: "" };
  classList = { add: (_name: string) => {} };
  constructor(readonly tag: string) {}
  setAttribute(key: string, value: string) {
    this.attrs[key] = value;
  }
  append(child: ElementStub | string) {
    this.children.push(child);
  }
  addEventListener(_type: string, _handler: () => void) {}
  replaceChildren(...children: (ElementStub | string)[]) {
    this.children = children;
  }
  text(): string {
    return this.children.map((c) => typeof c === "string" ? c : c.text()).join("");
  }
}

Deno.test("Vile Bulb inspection: only latest spider caves omit revisit replenishment, without changing saved plants", () => {
  const original = Object.getOwnPropertyDescriptor(globalThis, "document");
  Object.defineProperty(globalThis, "document", {
    configurable: true,
    value: {
      createElement: (tag: string) => new ElementStub(tag),
      createElementNS: (_ns: string, tag: string) => new ElementStub(tag),
    },
  });
  try {
    const mark: Mark = { layer: "bulbs", kind: "gather bulb", name: "Vile Bulb", x: 1288, y: 1288, gather: gatherAt(148, "1.0.1.0")! };
    const before = structuredClone(mark);
    const render = (rules: GameVersion, areaType?: number) => {
      const panel = new ElementStub("section");
      inspectMark(panel as unknown as HTMLElement, mark, { rules, areaType });
      return panel.text();
    };
    const daily = "the cave grows one new Vile Bulb for every day";
    assert(render("1.0.1.0", 13).includes(daily));
    const latest = render("1.0.1.5", 13);
    assert(latest.includes("does not replenish Vile Bulbs") && !latest.includes(daily));
    for (const area of [10, 11, undefined]) assert(render("1.0.1.5", area).includes(daily), `${area}`);
    assertEquals(mark, before, "inspection never regrows, removes or rewrites saved nature");
  } finally {
    if (original) Object.defineProperty(globalThis, "document", original);
    else Reflect.deleteProperty(globalThis, "document");
  }
});

Deno.test("Turnip inspection: growth and nonempty bonus advice follow the selected rules without changing saved plants", () => {
  const original = Object.getOwnPropertyDescriptor(globalThis, "document");
  Object.defineProperty(globalThis, "document", {
    configurable: true,
    value: {
      createElement: (tag: string) => new ElementStub(tag),
      createElementNS: (_ns: string, tag: string) => new ElementStub(tag),
    },
  });
  try {
    const mark: Mark = { layer: "turnips", kind: "gather turnip", name: "Turnip", x: 8, y: 8, gather: gatherAt(150, "1.0.2.6")! };
    const before = structuredClone(mark);
    const render = (rules: GameVersion) => {
      const panel = new ElementStub("section");
      inspectMark(panel as unknown as HTMLElement, mark, { rules });
      return panel.text();
    };
    assert(render("1.0.2.6").includes("From stage 4 a turnip gives two instead of one."));
    const latest = render("1.0.2.7");
    assert(latest.includes("No turnips at stages 1 and 2, one at stages 3 and 4, and two when full grown."));
    assert(!latest.includes("From stage 4 a turnip gives two instead of one."));
    assert(latest.includes("Green Fingers can add one more to a nonempty harvest."));
    const next = render("1.0.2.8");
    assert(next.includes("No turnips at stage 1, one at stages 2 and 3, and two at stages 4 and 5."));
    assert(!next.includes("No turnips at stages 1 and 2"));
    assert(next.includes("Green Fingers can add one more to a nonempty harvest."));
    assertEquals(mark, before);
  } finally {
    if (original) Object.defineProperty(globalThis, "document", original);
    else Reflect.deleteProperty(globalThis, "document");
  }
});

Deno.test("sky panel: rain forecast follows saved or selected rules without changing saved weather", () => {
  const original = Object.getOwnPropertyDescriptor(globalThis, "document");
  Object.defineProperty(globalThis, "document", {
    configurable: true,
    value: {
      createElement: (tag: string) => new ElementStub(tag),
      createElementNS: (_ns: string, tag: string) => new ElementStub(tag),
    },
  });
  try {
    const p = parsePlayer([{
      VERSION: "1.0.1.5",
      worldGrid: Array.from({ length: 5 }, () => Array(5).fill(1)),
      MDminute: 416,
      MDday: 30,
      MDweather: 2,
      MDcloud: 1,
      MDrain: 0.9,
      MDrainBalance: 1,
    }]);
    const before = structuredClone(p);
    const text = (rules?: GameVersion) => (skyPanel(p, rules) as unknown as ElementStub).text();
    assert(text().includes("50% eases to cloud"), "the default follows the saved version");
    assert(text("1.0.1.8").includes("55% eases to cloud"), "the selected rules reach the forecast");
    assert(text("1.0.1.5").includes("50% eases to cloud"));
    assertEquals(p, before);
    const cloudy = parsePlayer([{
      VERSION: "1.0.2.0",
      worldGrid: Array.from({ length: 5 }, () => Array(5).fill(1)),
      MDminute: 416,
      MDday: 30,
      daysAlive: 30,
      MDweather: 1,
      MDcloud: 1,
      MDrainCooldown: 2,
    }]);
    const cloudyBefore = structuredClone(cloudy);
    const forecast = (rules?: GameVersion) => (skyPanel(cloudy, rules) as unknown as ElementStub).text();
    assert(forecast().includes("no rain (saved rain cooldown)"));
    assert(!forecast("1.0.1.8").includes("saved rain cooldown"));
    assert(!forecast().includes("first two days"), "cooldown has a distinct explanation");
    assertEquals(cloudy, cloudyBefore);
  } finally {
    if (original) Object.defineProperty(globalThis, "document", original);
    else Reflect.deleteProperty(globalThis, "document");
  }
});

Deno.test("sky panel: release cave exposure follows selected rules without changing saved time or temperature", () => {
  const original = Object.getOwnPropertyDescriptor(globalThis, "document");
  Object.defineProperty(globalThis, "document", {
    configurable: true,
    value: {
      createElement: (tag: string) => new ElementStub(tag),
      createElementNS: (_ns: string, tag: string) => new ElementStub(tag),
    },
  });
  try {
    const p = parsePlayer([{
      VERSION: "0.9.9.7",
      worldGrid: Array.from({ length: 5 }, () => Array(5).fill(1)),
      areaType: 13,
      MDminute: 420,
      MDday: 1,
      MDtemperature: 0.9,
    }]);
    const before = structuredClone(p);
    const text = (rules?: GameVersion) => (skyPanel(p, rules) as unknown as ElementStub).text();
    assert(text().includes("Indoors no rain"), "default follows the actual tester save, not newest rules");
    assert(text("0.9.6.5").includes("Indoors no rain"));
    assert(text("1.0.0.0").includes("Underground the game's dial reads Unknown Time"));
    assert(text("1.0.0.0").includes("no weather reaches you and it is always Cold"));
    assertEquals(p, before, "saved sky and player fields remain authoritative");
  } finally {
    if (original) Object.defineProperty(globalThis, "document", original);
    else Reflect.deleteProperty(globalThis, "document");
  }
});

Deno.test("creature cards use selected Geomancer stats, retain saved health and qualify spider attacks", () => {
  const original = Object.getOwnPropertyDescriptor(globalThis, "document");
  Object.defineProperty(globalThis, "document", {
    configurable: true,
    value: {
      createElement: (tag: string) => new ElementStub(tag),
      createElementNS: (_ns: string, tag: string) => new ElementStub(tag),
    },
  });
  try {
    const saved = parseHealth([[2, 1, 1, 1, 1], [1, 1, 1, 1, 1], [1, 1, 1, 1, 1]])!;
    const render = (being: number, rules: GameVersion) =>
      (creatureView(being, saved, { key: "test", rules }) as unknown as ElementStub[]).map((el) => el.text()).join(" ");
    assert(render(16, "0.9.5.6").includes("300 XP"));
    const latest = render(16, "0.9.6.5");
    assert(latest.includes("200 XP") && latest.includes("within 10 tiles"));
    assert(latest.includes("A fresh one has 20 hit points, 20 armor"));
    assertEquals([saved.w, saved.h, saved.cells[0][0].hp], [5, 3, 2], "existing grid stays unchanged");
    for (const i of [45, 46]) {
      const text = render(i, "0.9.6.5");
      assert(text.includes("Blunt") && text.includes("uses Poison"));
      assert(text.includes(`counter reaches ${i === 45 ? 2 : 3}`) && text.includes("per creature turn, not per attack"));
    }
  } finally {
    if (original) Object.defineProperty(globalThis, "document", original);
    else Reflect.deleteProperty(globalThis, "document");
  }
});

Deno.test("raft rendering: distinct shared SVG symbols and a cropped, game-credited world picture", () => {
  const original = Object.getOwnPropertyDescriptor(globalThis, "document");
  const made: ElementStub[] = [];
  const create = (tag: string) => {
    const element = new ElementStub(tag);
    made.push(element);
    return element;
  };
  Object.defineProperty(globalThis, "document", {
    configurable: true,
    value: { createElement: create, createElementNS: (_ns: string, tag: string) => create(tag) },
  });
  try {
    const parts = (kind: string) => {
      made.length = 0;
      markIcon(kind);
      assert(made.some((e) => e.tag === "svg" && e.attrs.viewBox === "-8 -8 16 16"));
      return made.filter((e) => e.tag === "path").map((e) => e.attrs.class);
    };
    assertEquals(parts("raft"), ["raft-deck", "raft-bars", "raft-rope", "raft-paddle"]);
    assertEquals(parts("raft yours"), parts("raft"));
    assertEquals(parts("raft base"), ["raft-bars", "raft-rope"]);
    made.length = 0;
    picture(markImage(raft)!, "Raft", "portrait", 112, 88);
    const root = made.find((e) => e.tag === "svg")!;
    assertEquals(root.attrs.viewBox, "24 0 24 24");
    assertEquals([root.attrs.width, root.attrs.height, root.attrs.overflow, root.attrs.role], ["72", "72", "hidden", "img"]);
    assertEquals(root.attrs["aria-label"], "Raft");
    assertEquals(made.find((e) => e.tag === "title")?.children, ["Raft (picture from the game; art by Edym Pixels)"]);
    assertEquals(made.find((e) => e.tag === "image")?.attrs, {
      href: art.sprites.spr_placed_16x16_wider.file,
      width: "144",
      height: "24",
    });
    made.length = 0;
    picture(itemImage(170)!, "Raft Base", "portrait", 112, 88);
    assertEquals(made.find((e) => e.tag === "img")?.attrs.title, "Raft Base (picture from the wiki)");
  } finally {
    if (original) Object.defineProperty(globalThis, "document", original);
    else Reflect.deleteProperty(globalThis, "document");
  }
});
