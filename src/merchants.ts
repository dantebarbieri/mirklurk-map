// What the traders sell and how trading works, audited through Mirklurk 1.0.5.1 with historical stock and price rules
// (decompiled GML). References name the source entry.

import { type Coins, coinsView, priceCoins } from "./coins.ts";
import { h } from "./dom.ts";
import { ITEM_NAMES } from "./gamedata.ts";
import { picture, section, type SectionContext, wikiLink } from "./inspect.ts";
import { itemImage, itemWiki, wikiUrl } from "./wiki.ts";
import { atLeast, type GameVersion } from "./version.ts";

/** The traders, by being index (`BEING_NAMES`). */
export const Trader = { Clay: 8, Bhato: 12, Viend: 19, Tain: 20, Gurb: 26, Ihar: 33, Wilda: 34, Mother: 36 } as const;

/** The Magus' Shard, which Grand Mother adds to her wares from main-quest stage 30. */
export const MAGUS_SHARD = 262;

/**
 * Each trader's stock in 0.8.9.9, in the order `menu_add` (gml_GlobalScript_scr_menu_related, menu type 8) adds it: one new item
 * of each, rebuilt every time the trade window opens. See `stockOf` for historical removals and later additions.
 */
export const STOCK: Readonly<Record<number, readonly number[]>> = {
  [Trader.Clay]: [140, 32, 84, 85, 86, 27, 45, 14, 57, 44, 41, 275, 113, 115, 114, 112, 156],
  [Trader.Bhato]: [113, 115, 114, 144, 105, 106, 45, 46, 148, 153, 250, 249],
  [Trader.Viend]: [140, 32, 138, 84, 139, 85, 86, 45, 41, 275, 113, 115, 114, 112, 28, 156, 252],
  [Trader.Tain]: [252],
  [Trader.Gurb]: [138, 139, 86, 112, 172, 179, 206, 248, 251],
  [Trader.Ihar]: [55, 54, 56, 8, 10, 58, 189, 191, 187, 185],
  [Trader.Wilda]: [144, 32, 84, 85, 45, 174, 219, 212, 113, 115, 114],
  [Trader.Mother]: [127, 266, 272, 271, 270, 269, 268, 267, 274, 273, MAGUS_SHARD],
};

/** What 0.8.9.9 added to 0.8.1.5's stock: the Storage Chest, Viend's Steel Hand Axe, and Wilda and Grand Mother, new traders. */
const ADDED_IN_0899: Readonly<Record<number, readonly number[] | "all">> = {
  [Trader.Clay]: [275],
  [Trader.Viend]: [275, 28],
  [Trader.Wilda]: "all",
  [Trader.Mother]: "all",
};

/** A trader's stock under `rules`, in menu_add's order; empty for a being that does not trade then. */
export function stockOf(being: number, rules: GameVersion): readonly number[] {
  const stock = STOCK[being] ?? [];
  if (being === Trader.Ihar && atLeast(rules, "1.0.5.0")) return [...stock, 282];
  if (being === Trader.Gurb && atLeast(rules, "1.0.2.5")) return [...stock, 110];
  if (atLeast(rules, "0.8.9.9")) return stock;
  const added = ADDED_IN_0899[being];
  return added === "all" ? [] : added ? stock.filter((i) => !added.includes(i)) : stock;
}

/**
 * Every ware's itemDB entry (gml_Object_databank_Alarm_1): price in silver, size in inventory cells (its sprite's size ÷ 16)
 * and item type, as of 1.0.5.1 (`priceOf` has earlier prices). The databank's crafting-cost floor raises none of these prices.
 */
const WARE_DATA: Readonly<Record<number, readonly [price: number, w: number, h: number, type: number]>> = {
  8: [20, 1, 4, 16], // Steel Longsword
  10: [5, 1, 3, 16], // Steel Shortsword
  14: [3.5, 2, 2, 7], // Medium Backpack
  27: [2.5, 1, 3, 16], // Iron Hand Axe
  28: [7.5, 1, 3, 16], // Steel Hand Axe
  32: [0.6, 1, 1, 20], // Lesser Wound Salve
  41: [0.2, 1, 3, 23], // Torch
  44: [2.2, 2, 3, 17], // Shortbow (Willow)
  45: [0.06, 1, 3, 24], // Iron Arrow
  46: [0.12, 1, 3, 24], // Steel Arrow
  54: [10, 2, 2, 1], // Steel Bascinet
  55: [15, 2, 3, 4], // Steel Chestplate
  56: [12, 2, 3, 10], // Steel Legplates
  57: [3, 2, 2, 12], // Sturdy Leather Boots
  58: [12.5, 2, 3, 15], // Steel Shield
  84: [0.3, 1, 1, 20], // Minor Antidote
  85: [0.45, 1, 2, 13], // Sickness Remedy
  86: [2, 1, 2, 13], // Sickness Cure
  105: [6.5, 2, 4, 17], // Longbow (Cypress)
  106: [10, 2, 4, 17], // Longbow (Yew)
  110: [5, 1, 2, 21], // Lantern
  112: [5, 1, 2, 27], // Lamp Oil
  113: [0.75, 2, 1, 27], // Cloth Repair Kit
  114: [0.45, 1, 2, 27], // Wood Repair Kit
  115: [1, 1, 2, 27], // Metal Repair Kit
  127: [20, 1, 1, 29], // Summoning Stone
  138: [1.5, 1, 2, 20], // Wound Salve
  139: [1, 1, 2, 20], // Antidote
  140: [0.25, 1, 1, 20], // Minor Wound Salve
  144: [0.25, 2, 1, 20], // Bandage
  148: [5.5, 2, 2, 7], // Ranger's Backpack
  153: [2.5, 3, 1, 22], // Decent Bedroll
  156: [5, 2, 1, 13], // Map Drawing Kit
  172: [20, 2, 3, 22], // Survivor's Field Kit
  174: [0.08, 1, 3, 24], // Poison Arrow
  179: [16.5, 2, 3, 17], // Gurb's Expertimental Bow
  185: [30, 2, 4, 17], // Steel Greatsword
  187: [30, 2, 4, 17], // Steel Warhammer
  189: [30, 2, 4, 17], // Steel Battleaxe
  191: [11.5, 1, 3, 16], // Steel Mace
  206: [20, 2, 4, 17], // Thorns of Wackah
  212: [0.08, 1, 3, 23], // Improvised Enduring Torch
  219: [0.25, 1, 3, 24], // Poison Arrow II
  248: [1, 2, 2, 22], // Jar of Fireflies
  249: [5, 1, 5, 22], // Canopy (2x2 tiles)
  250: [15, 2, 5, 22], // Canopy (3x3 tiles)
  251: [3.5, 1, 2, 29], // Gurb's Flask of Vileness
  252: [10, 1, 2, 28], // Map Ledger
  262: [50, 1, 2, 29], // Magus' Shard
  266: [22.5, 1, 4, 17], // Staff of The Fire Eater
  267: [10, 2, 2, 16], // Orb of Poison
  268: [32.5, 2, 2, 16], // Orb of Greater Poison
  269: [10, 2, 2, 16], // Orb of Fire
  270: [30, 2, 2, 16], // Orb of Greater Fire
  271: [10, 2, 2, 16], // Orb of Iron Essence
  272: [20, 2, 2, 16], // Orb of Steel Essence
  273: [8, 2, 2, 16], // Orb of Wind
  274: [25, 2, 2, 16], // Orb of Storm
  275: [15, 3, 3, 22], // Storage Chest
  282: [4, 2, 2, 15], // Steel Buckler
};

/** What each ware costs in the latest game, in silver (1 gold = 10 silver = 1000 copper). */
export const PRICES: Readonly<Record<number, number>> = Object.fromEntries(
  Object.entries(WARE_DATA).map(([index, [price]]) => [index, price]),
);

/** Prices before 0.9.0.1, which raised Poison Arrow II's from 12 to 25 copper. */
const PRICES_BEFORE_0901: Readonly<Record<number, number>> = { 219: 0.12 };
/** Before 1.0.5.1, a Lantern cost 3.5 silver and Lamp Oil 10. */
const PRICES_BEFORE_1051: Readonly<Record<number, number>> = { 110: 3.5, 112: 10 };

/** What ware `index` costs under `rules`, in silver. */
export const priceOf = (index: number, rules: GameVersion): number =>
  (!atLeast(rules, "0.9.0.1") ? PRICES_BEFORE_0901[index] : undefined) ??
    (!atLeast(rules, "1.0.5.1") ? PRICES_BEFORE_1051[index] : undefined) ?? PRICES[index];

/** How far inventory_sort (gml_GlobalScript_scr_basic_useful) pushes some item types back, by type. */
const TYPE_SHIFT: Readonly<Record<number, number>> = { 25: 500, 24: 450, 20: 400, 14: 300, 18: 200, 22: 100, 26: 50, 27: 40, 23: 30 };

/** inventory_sort's priority: larger first, then cheaper, with arrows, medicine, camp gear, repair kits and torches further back. */
export function sortWeight(index: number, rules: GameVersion): number {
  const [, w, h, type] = WARE_DATA[index];
  return w * h * 1000 - priceOf(index, rules) - (TYPE_SHIFT[type] ?? 0);
}

/**
 * Stock as the trade window lists it after inventory_sort, highest priority first. Equal priorities (Ihar's three 30-silver
 * two-handers) keep the stock order here; the game breaks such ties by where they lay in the grid, which is not modelled.
 */
export const tradeOrder = (stock: readonly number[], rules: GameVersion) =>
  [...stock].sort((a, b) => sortWeight(b, rules) - sortWeight(a, rules));

/** A trader's wares under `rules` in display order. Commander Tain's single ware skips the sort, as in menu_add. */
export function waresIn(being: number, rules: GameVersion): readonly number[] {
  const stock = stockOf(being, rules);
  return being === Trader.Tain ? stock : tradeOrder(stock, rules);
}

/** Whether a being trades with the player under `rules`. */
export const sells = (being: number, rules: GameVersion): boolean => stockOf(being, rules).length > 0;

export interface Ware {
  index: number;
  name: string;
  /** In silver. */
  price: number;
  coins: Coins;
  /** When the trader offers it only some of the time. */
  note?: string;
}

/** Wares a trader adds only part of the time (menu_add). */
const WARE_NOTES: Readonly<Record<number, string>> = { [MAGUS_SHARD]: "from main quest stage 30" };

export const waresOf = (being: number, rules: GameVersion): Ware[] =>
  waresIn(being, rules).map((index) => ({
    index,
    name: ITEM_NAMES[index] ?? `Item ${index}`,
    price: priceOf(index, rules),
    coins: priceCoins(priceOf(index, rules)),
    ...(WARE_NOTES[index] ? { note: WARE_NOTES[index] } : {}),
  }));

/**
 * When each trader offers Trade in conversation (the NPC dialogue options in gml_Object_UI_Draw_64), with the gist of what
 * they say about it (Bestiary.ini).
 */
export const WHEN: Readonly<Record<number, string>> = {
  [Trader.Clay]: "Offers Trade in his everyday conversation once you have met him, though not while he has story to tell.",
  [Trader.Bhato]: "Offers Trade in his everyday conversation; if Captain Eir sent you, hear him out first.",
  [Trader.Viend]: "Only trades once Clay has fled the fort and Captain Eir has put Viend in charge of trading (main quest stage 27).",
  [Trader.Tain]: "Sells nothing but Map Ledgers and sends you to Clay for supplies. Not while he has story to tell.",
  [Trader.Gurb]: "Trades from your first meeting. His Survivor's Field Kit needs fuel you bring yourself.",
  [Trader.Ihar]: "Trades once he has introduced himself: arms and armour salvaged from the cargo ship he claimed.",
  [Trader.Wilda]:
    "Trades in her everyday conversation once she has introduced herself at the Survivors' camp, though she has little to offer.",
  [Trader.Mother]:
    "Trades in her everyday conversation once she has blessed you, which gives you a skill point; you reach her hut only once Wilda trusts you. Her magic weapons drain one of your stats with each use, and the Magus' Shard opens a portal into a hidden Magus realm.",
};

const wareRow = (ware: Ware) => {
  const url = itemWiki(ware.name);
  const icon = itemImage(ware.index);
  return h(
    "li",
    {},
    h(
      "span",
      { class: "ware-name" },
      icon ? picture(icon, "", "item-icon", 24, 20, true) : null,
      url ? wikiLink(url, ware.name) : ware.name,
      ware.note ? h("span", { class: "muted" }, ` (${ware.note})`) : null,
    ),
    coinsView(ware.coins, { cls: "coins ware-price" }),
  );
};

/** Inspection sections for a merchant: its wares and their prices, then how trading works. */
export function merchantView(being: number, ctx: SectionContext): HTMLElement[] {
  const wares = waresOf(being, ctx.rules);
  if (!wares.length) return [];
  return [
    section(
      ctx,
      "wares",
      "Wares (price each)",
      true,
      h("ul", { class: "wares", "aria-label": "Wares and their prices each" }, wares.map(wareRow)),
      WHEN[being] ? h("p", { class: "muted" }, WHEN[being]) : null,
    ),
    section(
      ctx,
      "trading",
      "How trading works",
      false,
      h(
        "ul",
        { class: "trade-rules" },
        h("li", {}, "Stock never runs out: each time you open the trade window it is refilled with new, full-condition wares."),
        h(
          "li",
          {},
          "You pay the listed prices, with no markup. They buy anything but quest items at the same list price, scaled by condition: ",
          "durability left (at least 10%), or fuel left for light sources (at least 25%).",
        ),
        h(
          "li",
          {},
          "Coins are goods too: mark them, or use Balance Trade with Coins to add whole stacks from your open bags. The trade goes ",
          "through once your goods cover the cost, and the difference comes back as gold, silver and copper.",
        ),
      ),
      h(
        "p",
        { class: "trade-guides" },
        wikiLink(wikiUrl("Merchants"), "Merchants"),
        " · ",
        wikiLink(wikiUrl("Currency and trading"), "Currency and trading"),
      ),
    ),
  ];
}
