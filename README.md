# MirkMap · Mirklurk World Viewer

**MirkMap** is a small browser-based viewer for **Mirklurk 1.0.5.1**, retaining earlier save support from 0.8.1.5 onward, published at
**https://map.mirklurk.danteb.com**. Open a character's save folder and it shows:

- the 5×5 world with every zone under its in-game name (`UI.ini [LocTitles]`) and coordinate (`A,1`–`E,5`), each explored zone drawn with
  the map the game itself made for it (`Maps/x_y.png`);
- where **Fort Solid, Ranger Bhato, the Library, Scaal, Gurb-Gurb, Ihar and Wilda** (the Survivors' camp) are — or, where the game has not
  placed them yet, where its own placement rules can still put them, with probabilities;
- per zone, from the saved objects: entrances (caves, ruin cellars, quest buildings) and whether you have been inside, NPCs, unsearched
  loot, dropped items (their own layer, as felling trees leaves many), storage (treasure chests, which stay after looting, your Hidden
  Hollows and Storage Chests, the Camp stash and Clay's and Bhato's storage), camp items, rafts (placed ones, Raft Bases, and the one you
  stand on), rifts, large boulders and ruin rubble. Creatures, small rocks, trees, brambles, rift vines, sharp ground, a water overlay and
  gatherables (Calmia, Turnips, Cranberries, Watercress, Water Lilies, Vile Bulbs, bird nests and ferns) can be switched on. Click an
  explored entrance to see the inside, or a creature, NPC or your own marker to see hit points, attacks, a merchant's wares or your
  wellbeing, inventory and journal.

It follows **Latest**, Mirklurk 1.0.5.1, building on what the 0.8.9.9 beta brought: the Survivors' camp in a Savage Mirk (Wilda, her
Survivors and Grand Mother's hut) and its side quest, the Mirkfangs and The Terror, Grand Mother's magic wares, the hidden Magus realm a
Magus' Shard opens and Magus Clay's end in it, the Storage Chest, and placeables you can flip as you place them. 0.9.1.0 added large flint
and the Flint Dagger made from it. Each save names the version that wrote it, and MirkMap and the save editor follow it, so a 0.8.1.5 save
keeps 0.8.1.5's rules and a 0.9.0.2 save 0.9.0.2's; for such a save a version switch beside Realistic shows Latest's rules instead. See
[Game versions](#game-versions).

Save processing happens in the browser tab. Files stay local unless you add a world to your library to sync or share it. Realistic mode and
the pictures in inspections load bundled art from the same site, never a third party. There is no world seed to type in — the game does not
have a reusable one (see below).

MirkMap only reads saves. Its companion page, the [save editor](#save-editor), changes them; worlds it changed carry a permanent **C**
(Cheated) badge in MirkMap.

## Using it

Save and quit to the menu, then pick `…\steamapps\common\Mirklurk Every Step Matters\Saves\<character>` with **Open save folder**, drop that
folder on the page, or open a `.zip` of it. Picking the whole `Saves` folder offers a character list. `Player.save` alone also works; zone
maps and objects then stay empty.

Malformed saved object lists produce a warning rather than silently disappearing or turning into default objects. Missing optional area
files still leave their layers empty. In the editor, an unreadable creature or station list disables movement and creature changes in that
area and identifies the file. Other areas and pending edits remain available.

Map controls: wheel, two-finger pinch, or `+`/`−` to zoom; drag to pan; `⟲` to reset; **World** to fit the whole 5×5 world. The crosshair
below them does the opposite and locates your character: it zooms in on them wherever they are, opening the interior they are inside (a
building, cave or dungeon level) or their zone, and their marker pulses a moment (it also turns the You layer back on). Pinching also pans
around the fingers' midpoint. Tap a marker to inspect it, or hover for its name and tile; click a list entry to find it on the map. Markers
keep their small size at any zoom, so a tap that misses every marker's symbol picks the nearest one within a fingertip's reach. Touch
gestures inside the map control the map, while outside it normal page scrolling and browser zoom remain available. Controls and panels adapt
to narrow phone screens.

The corner button above `+` shows the map full screen, the easiest way to use it on a phone. It stays full screen while you pan into other
zones, look inside entrances and come back, switch Realistic mode, or a live or shared save refreshes; the button, Escape or the browser's
Back return to the page. Full screen fills the whole window, landscape or portrait, showing more of the world along the longer side. The
zone's title, the way back from an interior and the shaded-area note float on the map, and tapping a marker opens its details in a card
beside it that follows it as you pan (×, Escape, Back or a tap on empty map closes it; the next Back leaves full screen). On a narrow
screen, such as a phone held upright, the details open instead in a sheet along the bottom of the screen, and the map glides to keep the
marker in sight above it, as it also does when you switch to full screen with details already open. Drag the sheet up by its grabber or its
contents to see more and down to close it (once its contents are scrolled to the top), or tap the grabber to switch between half and nearly
full height. Browsers without a Fullscreen API for pages, such as Safari on iPhone, get the same layout over the page; on Android, where
Back first leaves the browser's own full screen, that Back closes an open card and the map stays over the page.

Whenever the map is at least 600 pixels wide, and always in full screen, a translucent legend floats in its corner: each layer's map symbol,
tapped to show or hide it (a group's title switches the whole group), and Realistic mode. It mirrors the layer chips below the map, which
still offer everything, and collapses to its title; it starts collapsed on small screens.

The zone map continues into its neighbours, with their maps, the markers of the enabled layers and the ground overlays (brambles, rift
vines, sharp ground, water and ferns), each loaded as its zone first comes into view. Pan into a neighbour and the selection follows: once
it fills two thirds of the map along the way you are panning, the grid, the title and the map's gold outline move to it, and its details
open in place when you let go, keeping the view and any open inspection. Peeking over a border, or hovering on one, never flips the
selection back and forth. Zoomed out beyond about one and a half zones the map is a survey: it keeps the selection but hides the gold
outline; zoom into a zone to select it, or click a neighbouring zone to jump to it.

### My worlds, sync and sharing (opt-in)

Expand **My worlds & sync**. Your browser keeps a private **library** of uploaded worlds: it is created and remembered automatically, and
its key is never shown. Open a save and click **Add _character_ to my worlds** to upload only the selected character. A world is identified
by its character name and zone layout, so adding a world that is already in your library **updates** it instead of adding a copy; the button
then reads **Update _character_ in my worlds**. While **Live saves** runs, **Keep it updated while Live saves runs** (on by default) sends
each settled change of a world that is already in your library, at most once every 30 seconds. Worlds you never added are never uploaded.

Each world has **Open**, **Share...**, **Download** and **Delete**. **Open** follows it: the map refreshes every 30 seconds while the page
is visible, unchanged versions are not downloaded, and inspection state is kept unless **Follow saved location** moves to another area. A
browser reopens the world it followed last when nothing else is on screen, so a phone that syncs your library shows your latest world on its
own. **Delete** removes the world from every synced device and stops its share link; copies already downloaded cannot be revoked.
**Download** saves it as a save you can play (below).

There are two kinds of link, each with its own key and QR code:

- **Sync another device...** is for your own devices. Scan the QR code with your phone, or open the link on another PC. After confirming
  (the prompt shows that library's name and worlds), that browser joins the same library: it sees, adds, updates and deletes the same
  worlds. If it already had a library with worlds (or a name), that library is kept under **Other libraries saved in this browser** to
  switch back to later. The link removes itself from the address bar. Anyone with it has full access to your library, and whoever made a
  sync link receives everything you add or update after joining it, so only use links you made on your own devices. Name the library (for
  example "Dante's PCs") to tell libraries apart. The card also shows a **one-time sync code** such as `K7M2-9QXR`: type it under **Sync
  code or link** on the other device, which then joins after the same confirmation. That is the way into an app added to an iPhone's Home
  Screen, which keeps its own storage apart from Safari and never receives links (scanning the QR code opens Safari instead). A code works
  once, for 10 minutes, and stops when the card is closed; case, spaces and the dash don't matter, and O, I and L are read as 0, 1 and 1.
  The same box also takes a whole pasted sync or share link.
- **Share...** on a world is for other people. It opens that one world read-only and follows its updates. A share key is derived one-way
  from the library key, so it can never be turned into a sync key; opening it does not change the viewer's own library. **Reset link** on
  the share card stops the old link working.

The server stores only hashes of library and share keys, never the keys themselves. Keys travel in `Authorization` headers, never in API
URLs, and links keep them in the URL fragment, which browsers do not send to the server. A sync code never reaches the server either: the
browser showing it encrypts the sync key (AES-GCM) with a key derived from the code and uploads only that ciphertext under the code's
SHA-256 hash. The server keeps it in memory only, hands it out once to whoever sends that hash, and forgets it after 10 minutes, when the
card closes, when the library makes a new code, or on restart. Clearing site data forgets the library on that browser; sync it again from
another device to get it back. Links from the earlier seven-day sharing system no longer work.

QR codes use the most compact encoding the link allows. A QR code can mix numeric (3.3 bits per digit), alphanumeric (5.5 bits per
character, capitals only) and byte (8 bits) segments, and the encoder picks the cheapest mix. Links therefore write keys as 78 digits (`#s=`
to sync, `#v=` to view), and QR codes spell the case-insensitive scheme and host in capitals (`HTTPS://MAP.MIRKLURK.DANTEB.COM/`). A sync or
share code is 33×33 modules instead of the 37×37 that the same link would need in byte mode, so each module prints larger and the code scans
more easily.

Limits:

| Limit           | Default                                                                                                                   |
| --------------- | ------------------------------------------------------------------------------------------------------------------------- |
| Worlds          | Five per library. Updating a world that is already in the library never counts; adding a sixth is refused                 |
| Retention       | A world is deleted 30 days after its last update                                                                          |
| Save package    | One character, at most 4,096 files and 256 MiB including manifest; sent and stored gzip-compressed, at most 64 MiB        |
| Updates         | At most once per 30 seconds per world; only one upload body processed at a time globally                                  |
| Per network     | Ten stored worlds, ten new worlds per rolling 24 hours (deleted ones count), ten named libraries; IPv6 /64s share a quota |
| API requests    | 60/minute per IP, plus nginx request/connection limits                                                                    |
| Storage         | 128 worlds and 1 GiB in total; 2,048 named libraries (clearing a name frees it)                                           |
| Sync codes      | One open code per library, ten per network and 1,024 in total; 20 wrong codes per network per hour                        |
| Upload duration | 60 seconds                                                                                                                |

Refusals are shown in the panel: a full library, a too-early update, an update of a world that was deleted on another device (it is not
quietly re-added), or an upload that claims to update a world but is a different world (the server recomputes the world from the uploaded
`Player.save` and changes nothing). Requests for expired worlds fail immediately; a minute-based sweep removes their files (or startup
cleanup after downtime). Salted IP hashes are stored instead of raw IP addresses, and daily quotas survive restarts. The in-memory
short-term request limiter resets on restart. Shared networks/NATs share the same quota. These are abuse guardrails, not protection against
a distributed attack; keep reverse-proxy bandwidth and resource limits in place. The package manifest is capped at 1 MiB, and `Player.save`
at 4 MiB before JSON parsing, to bound validation memory use. A compressed package is inflated into a buffer of the size its gzip trailer
declares, refused above 256 MiB before inflating and rejected if the stream disagrees, so a small upload cannot expand without bound.
Packages from older clients, sent uncompressed, are still accepted up to 64 MiB.

### Downloading a world to play it

**Download** saves a world as a `.zip` you can play, for example to move a character between PCs. **Download save**, next to **Stop
following**, does the same for the world you are following or viewing from a share link (the version on screen). The ZIP holds the
character's folder, byte-for-byte as it was added: every `.save`, `.tmap`, `.ini` and map `.png` the game wrote, with their saved times, and
MirkMap's own `MirkMap.json`. Put that folder (for example `Hero`) into the game's `Saves` folder, so that `Saves\Hero\Player.save` exists,
and load it in the game. Open the ZIP in Explorer and drag the folder in, or use **Extract All...** with `Saves` itself as the destination
(Explorer suggests a new folder named after the ZIP). MirkMap can also open the ZIP directly with **Open .zip**.

The game names a character after its folder, so the folder is the character's name. If `Saves` already has a folder of that name, move the
old one out first: extracting over it would mix two versions, and files the newer save no longer has (the game deletes the file of an item
pile when you pick it up) would bring those items back.

A world downloaded from a **share link** is someone else's: its ZIP is named `Hero (From Share).zip` and keeps the folder name `Hero`.
Before it downloads, a dialog warns that putting it into a `Saves` folder that already has a character called Hero overwrites that
character; to keep both, rename one of the two folders first. **Download** goes ahead; **Cancel**, Escape or a click outside the dialog
backs out, and focus returns to **Download save**. The download carries `"fromShare": true` in a hidden `MirkMap.json` next to
`Player.save`, so MirkMap shows the world as **Hero (From Share)** with an **S** badge, both when the folder or ZIP is opened and in a
library it is added to. The game never reads, lists or removes that file, so it survives playing; delete it (or its `fromShare` entry) to
drop the badge. Downloads from your own library are not marked, but keep any `MirkMap.json` the world already had.

`MirkMap.json` is MirkMap's own notes about a world: one JSON object (UTF-8) that any MirkMap feature can add keys to, keeping the others.
It is JSON rather than INI because Chrome and Edge on Windows refuse `.ini` files in the File System Access API that Live saves and the save
editor use (Safe Browsing lists `.ini` as a dangerous file type there). Downloads give it the Windows hidden attribute, which Explorer
applies when extracting. Downloads are built in the browser from the package MirkMap already fetches to show the world, so they add no
server storage or new endpoint, and the server records only a `fromShare` flag (from the uploaded `MirkMap.json`, read again on every
upload) in the world's small metadata record. The ZIP is deflated to 12-18% of the world's size (a new character's 2 MB to about 250 KB, a
58 MB world to 8.5 MB, built in about a second), much as the gzip-compressed package it comes from.

### As an app, and offline

MirkMap can be installed: **Add to Home Screen** in Safari's share menu on iPhone or iPad, **Install app** / **Add to Home screen** in
Chrome or Edge (Android, Windows, macOS). It then opens in its own window under its own name and icon. After the first visit a service
worker keeps the page, its script and stylesheet, the save editor's page, the icons and all bundled game art (about 0.6 MiB), so MirkMap
opens at once and works without a connection: saves you open (folders, `.zip` files, Live saves) are read in the browser anyway, and
Realistic mode and inspection pictures come from that copy. Worlds in your library and shared worlds need the connection; while offline the
panel says so, and they come back when the connection does. Each new release replaces the kept copy as a whole, reusing unchanged art. Pages
always try the network first (waiting up to 3 seconds) so an online visit gets the newest release; the sharing API is never cached.

An app on an iPhone's Home Screen has its own storage, separate from Safari, so it needs its own library: use a sync code (above) to join
your library. Safari may clear a website's storage after seven days of use without a visit, but not a Home Screen app's; installed apps also
ask the browser to keep their storage.

### Live saves (opt-in)

Click **Live saves...** in desktop Chrome or Edge on HTTPS (or localhost), then grant **read-only** access to a character folder or the
whole `Saves` folder. The site polls every 1.5 seconds, discovers added/deleted files, and refreshes after writes have settled. Nothing is
uploaded, written to the game, or installed. **Stop live saves** stops polling and retains the last displayed snapshot. Opening a folder,
ZIP, or dropped save manually also stops monitoring. Access is requested again when restarting live mode. The folder is kept in this browser
only to hand it to the save editor and back (see [Save editor](#save-editor)): following **Save editor** while Live saves runs, and coming
back, watches the same folder again without asking for it. Browsers without the directory picker retain manual import.

**This follows saved locations, not live movement.** The game saves before area transitions, on new-area generation, after normal sleep, at
some story checkpoints, and when saving to the menu. Because a transition save is written while you still stand at the border or door, live
mode (and following a world from your library or a share link) **estimates** where you went: a save within the travel strip at a zone edge,
or within 3 tiles of an entrance, way out or stairs, moves you to the spot the game puts you on the other side (see _Where you are_ below).
Estimates are labelled (est.), and hovering the person shows the basis and the true saved position. Manual imports, and stopping live saves,
always show the saved position only. **Follow saved location** selects the player's (estimated) zone/interior on refresh; turn it off to
keep inspecting another area. Zoom, inspection selection and expanded sections are retained on same-area refreshes. The snapshot label shows
`Player.save`'s timestamp when available; ZIP imports do not currently expose one.

The game writes a save over 19 game steps: player first, containers last. Live mode waits for at least 1.5 seconds of unchanged metadata,
checks that the current area's container file is at least as recent as the player file, validates newly read data, then rechecks the
directory before publishing immutable file contents. Interrupted writes or lost permissions leave the previous snapshot visible with an
error/retry notice. This is a best-effort coherent disk snapshot, not a game-provided atomic transaction. When monitoring several characters
together, an incomplete character save delays the folder snapshot; choose a single character folder to isolate it.

### Time and weather

Under the summary line, three rows show the sky as saved. **Time**: the clock in your browser's own format (12- or 24-hour, as your locale
prefers), the game's own label for that hour (Dawn, Sunrise, Morning, Midday, Afternoon, Sunset, Dusk or Night) and the turns until the next
label and until Dusk (by day, when sleeping until sunrise becomes possible) or Sunrise (by night), the countdown the game's day-cycle dial
shows on hover. **Weather**: Clear, Cloudy, Light rain, Rain or Heavy rain, or Rain easing off / Clearing while rain fades out; the
temperature word from the game's thermometer; and the odds that it changes at the next hour, the only time it can. **Rain balance**: the
game's counter that keeps it from raining or staying dry for ever. After a dry spell clouds and rain come more readily, after a wet one rain
starts less often and stops sooner; a bar shows where it stands and which way it is moving, with the turns until it is even again if the
weather holds. On the full-screen map the zone's floating title adds the clock and weather icons. Icons were designed by Astra (GPT-6
Astra).

**Weather is global, not per zone.** The game keeps one clock and one sky for the whole world, saved once per character in `Player.save`;
where you stand only decides how much of it reaches you. Every zone of the 5×5 world is outdoors and gets the rain and its wetness. In the
fort, Bhato's hideout, Gurb-Gurb's hut, the shipwreck and Grand Mother's hut the light follows the day but no rain falls on you; a Magus
realm keeps a light of its own. Underground (caves, ruin interiors and cellars, the Undercroft, the Library and Scaal's depths) the dial
reads _Unknown Time_, no weather reaches you and the air is always Cold. Everything is the state at save time; see _Time and weather_ below
for the rules.

### Inventory, containers and wiki

Expand **Saved equipment & inventory** to see equipped items and what their bags hold, stack quantities and each item's condition as the
game's tooltip shows it: durability out of its maximum (portions left for bread, oil left for Lamp Oil), fuel for torches and lanterns
(turns of burning left out of a full one's) and wetness, with a quarter or less left highlighted. All of this sits under a roll-up of every
coin you carry (see [the player](#creatures-merchants-and-you)). Click a container/corpse/drop marker or list entry to inspect its saved
contents. Reopened chests, empty containers, wood drops and separate `LOOT-x_y.save` ground-loot records are included.

A bag kept inside another bag or a chest shows as empty, because that is how the game loads it: `load_player` and `load_containers` give
every such container a new, empty inventory (`item_recreate_grid`), and `save_player` refreshes only worn containers' grids. Its saved grid
is a leftover from when it was last worn, written as those items are now wherever they went, sometimes with `null` for one the game freed;
MirkMap ignores it, as the game does. The game itself only lets an empty container be put inside another (`item_fits`).

Ground-loot files remain separate, labeled entries even when a container occupies the same tile; the two records may describe different
contents or save times. If one container inventory is malformed during manual import, its marker remains with unavailable contents and a
warning, without hiding other containers. Live mode instead rejects malformed updates, including invalid saved tree geometry, and keeps the
last accepted snapshot.

- **Not rolled when saved:** unopened treasure chests and placed remains; the game rolls their contents on first opening.
- **Empty when saved:** a recorded inventory with no items.
- **Unavailable:** the save does not contain the inventory data, or the record cannot be read.

Creature corpse loot is rolled at death but is only visible here after saving. Some ground-loot records are written independently when a
loot window closes, so their age can differ from the player snapshot. Unsaved changes, future rolls, and later item decay cannot be
inferred. The viewer never rolls loot itself.

Item names, the titles of inspected markers and the zone's title (dotted like other links) open verified pages on `mirklurk.wiki` in a
separate tab; the lists under the map keep a **Wiki** link beside each name, since clicking the name finds it on the map. Unrolled loot
links to its source guide; entities without a dedicated known page use a relevant guide instead of a guessed article URL. The bundled
public-title catalog is verified at development time, not by sending save data to the wiki; pages can change after verification.

Inspecting a creature or NPC (or a carcass) shows the wiki's picture of it, NPCs as they look in the world, which matters because the map
draws NPCs only as dots. Placed items such as Hidden Hollows and workstations, and Bhato's hideout, Gurb-Gurb's hut and Ihar's shipwreck,
show theirs too, and inventory rows show each item's icon. Treasure chests, remains and the Camp stash have no wiki picture yet. Magus Clay
in his realm links to his boss page rather than his NPC page. The pictures are downloaded from the wiki at development time
(`deno task wiki`) and bundled with the site; it never contacts the wiki itself.

Rafts use SVG symbols drawn by Astra (GPT-6 Astra) from the game's world sprite: the Raft Base's two lashed crossbars, and the finished
raft's log deck and paddle. The map, legend and list rows share these symbols. The raft you stand on peeks out below your person marker
without changing its saved tile. A finished raft has no inventory picture: its inspection shows frame 1 of the game's bundled
`spr_placed_16x16_wider` strip, credited to the game and Edym Pixels, rather than to the wiki. Raft Bases keep the wiki's picture. The game
strip is same-origin, content-hashed and kept offline with the other bundled art.

**Realistic mode** is off by default; enable it with the **Realistic** toggle. It reconstructs explored zones and interiors from saved
`.tmap` layers using the game's own tilesets, including animated-tile first frames, atlas borders, mirroring and rotation. Buildings, rocks,
placed objects and procedural trees use their saved sprites/geometry. NPCs, creatures and carcasses remain markers; this is a static
daylight-like view, not a simulation of the game's lighting, weather, animation or camera-dependent roof fading. Layer chips control
informational markers, grouped as **Locations** (Places, Caves, Ruins, Rifts; indoor "Way out" exits always show), **Entities** (You, NPCs,
Creatures), **Items** (Loot, Dropped items, Camp, Storage, Rafts), **Terrain** (including Water), **Nature** and **Gatherables**; each
group's header checkbox (and the master **All**) toggles all its layers and shows a partial state when only some are on, and **Reset to
defaults** restores the initial selection. They do not affect the scenery baked into the realistic map, which draws the gatherable plants
too. Switch **Realistic** off to return to the original overview.

Zoom in uses nearest-neighbour sampling at native resolution and above. Zoom out uses a mip pyramid built with successive 2×2 area averages,
followed by filtered resampling, so small details do not flicker or disappear as they do with nearest-neighbour reduction. Only four
full-resolution areas are retained, alongside small world previews. Switching realistic mode off cancels pending terrain work and releases
its caches; switching it back on rebuilds them. Unexplored or missing terrain is labelled rather than invented: import the full character
folder or ZIP for realistic terrain (`Player.save` or map PNGs alone are insufficient).

### Creatures, merchants and you

Switch on **Creatures** to draw each living creature as a small red silhouette of its kind: flies (Dreadfly, Giant Gnat, Deathfly), the
Firelouse, the Sceetler, crabs (Boulder and Titanspine Crab), the Nightmare, snakes (Mire Serpent, Viper, Red Fang), the Giant Slug, fish
(Mudfin, Razorfin), rats (Mirk Runner, Mirk Mauler), trolls (Swamp and Cave Troll), spiders (Mirk Lurker and Deathlob, sharing a two-segment
body with a narrow waist), the Toadkin, the Scaalmyr (Grunt, Warrior, Geomancer), the Scaal, the Unwanted (Raving and Mutated), bats
(Mirkfang, Giant Mirkfang and Mirkfang Matriarch), The Terror, a larger bat with tufted ears and ragged wings, and Magus Clay in his realm,
a hooded figure with folded arms. Kinds that look alike in the game share a shape, so hover or tap one for its exact name. Map markers, the
legend and the **Creatures when saved** list share the same hand-drawn shapes; NPCs keep their gold dot, and so do Wilda's Survivors and
Grand Mother, who like the NPCs never target you, and the Dead Unwanted (Viend before he is revived).

Click a living creature or NPC to see what the game's own examine card does, plus its saved hit points. **Hit points** draws the grid saved
in `Beings.save` square by square (armor as a bronze, silver or gold shield, larger for each of 1–3 layers; lost and burned points, poison
stacks and bleeding with the way it spreads) and compares it with a freshly spawned one ("Full health: 8 hit points, 4 armor; down 2 hit
points and 2 armor"); a being saved without one shows that fresh shape instead. **Attack** draws its attack pattern with each cell's damage
("2", or "1–2" for one to two) under a badge in the colour of its damage class (Sharp, Blunt, Force, Piercing, Poison, Fire, Leeching or
Weak) with what that class does, then the total, its reach in tiles, its AP cost and its intelligence for the save's difficulty. The
Mirkfangs leech: each hit point they destroy heals one of their own. The Sceetler, Scaalmyr Geomancer, Scaal, Soldier, Magus Clay (at the
fort and in his realm), Ranger Bhato and Wilda also shoot, with another pattern, class and reach: a **Melee / Ranged** toggle switches
between the two and stays on your choice for the next being. **Behaviour** lists movement, hostility, dodge, block and attack-of-opportunity
chances and the XP for the kill. Commander Tain, Grand Mother and the Dead Unwanted never attack, and NPCs and Wilda's Survivors never
target you.

A merchant (Magus Clay, Ranger Bhato, Viend, Commander Tain, Gurb-Gurb, Ihar, Wilda or Grand Mother) leads with **Wares**, since you trade
with them rather than fight them: each ware's icon, its name linked to the wiki and the price of one in gold, silver and copper, in the
order the game's trade window lists them, with a note on when that merchant offers to trade. Clay and Viend also sell the Storage Chest, a
chest you place whose contents never get damp or go missing, like Clay's and Bhato's own; Grand Mother sells the Summoning Stone, the magic
orbs and the Staff of The Fire Eater, and from main quest stage 30 the Magus' Shard. Under 1.0.2.5 and later rules, Gurb-Gurb also sells the
existing Lantern, shown at its 3 silver, 50 copper base price; earlier saves keep his previous stock. **How trading works** sums up the
rules (see below), and their hit points and attacks stay one click away under **Hit points and attacks**.

Click your own marker (**You**) to inspect your character as saved. While you are inside a building, cave or ruin, your marker sits on its
entrance (labelled below it so the building's name stays readable) and leads inside, where clicking it inspects you. **Hit points** draws
your grid with burned and lost (wounded) hit points, armor layers, poison stacks and bleeding, and says when new hit points from levelling
up are not placed yet. Under it, **Armor** totals your equipment's armor as the game's equipment screen does and says how many armor points
you will distribute on your hit points when the next combat starts (the total rounded down, at most 3 layers on each living hit point), with
**Armor by item** showing what each worn piece gives at its current durability and each shield's base block chance. **Block** shows the
active off-hand shield's chance plus Shield Savant (or says when its rank was not saved). **Wellbeing** shows wellbeing and its four stats,
Focus, Stamina, Satiation and Warmth (the game's word for body temperature; its bar marks the comfortable 40–60% band), each with what it
does to wellbeing per turn, plus warm-to-the-core, well rested, sickness and overburdened bonuses or penalties and the net change.
**Conditions and level** lists the active effects (sickness, well fed, well rested, stamina boost, overburdened, shelter, tired and so on)
with turns left where the save records them, wet clothing, level, XP to the next level and unspent skill points. **Inventory** lists
equipped items and bag contents like a container, each worn or held item marked **E** (with its slot on hover; dashed for the weapon set not
in hand, since worn vests, pants and belts have pockets too), under a roll-up of every coin carried, bags included: **True coins** shows
them as they are, **Minimum coins** the same value in the fewest coins (100 copper make a silver, 10 silver a gold). The choice is kept for
the session and applies to every roll-up, including the one in **Saved equipment & inventory**. **Journal** shows your journal (see below).
Everything is the state at save time; the game keeps changing it every turn.

### Journal

Expand **Journal** under the map, or inspect yourself, to read your character's journal as the game lists it after loading the save, in the
game's own words. The newest entry, the one the game opens the journal on, comes first, and **Earlier entries** lists the rest from Entry 1.
MirkMap adds a short title to each entry (the game shows only "Entry 12"), and the panel's title names the newest entry, so it shows your
progress even when closed. Where the game fills in a place, MirkMap fills it in the same way: the direction of Bhato's zone from Fort Solid
in the entry that sends you to him, and the map coordinates of the Library's and Scaal's zones in the entries that send you there. Only
entries you have reached are shown; the wiki's _Quests and journal_ link covers the rest of the story, spoilers included.

The people and places an entry mentions are links that show them on the map, as clicking them in the lists under the map does: Captain Eir,
Magus Clay (in his realm, once he has fled there), Ranger Bhato, Viend, the commander (Commander Tain) and Scaal; Fort Solid, the Camp, your
ship, the Undercroft, Bhato's zone and hideout, the ruin cellar, the Library and its zone, Scaal's zone or lair and its depths, and the rift
beside the Camp, where Clay's rift samples come from. A link opens the zone centred on the marker, or the interior it is in, and inspects
it, switching its layer on if needed. Someone the save has no trace of (Clay after he disappears, Scaal before you reach him) leads to where
they live, a place not entered yet to its entrance, and a building not placed yet to its zone. In the save editor, the preview's links open
the **Full map** there.

The game keeps no journal text in the save, only the main quest's stage (`mainQ` in `Player.save`), and rebuilds the journal from it on
loading (`journal_update` in `gml_GlobalScript_scr_basic_useful`). Entry 1 is the same for everyone (`UI.ini [Journal] First`), and each
stage from 0 up to the saved one adds the entry `[Journal]` has for it. Stages −10 to −6 are the opening tutorial and −5 means it is over or
was skipped, so the journal holds only Entry 1 until stage 0. Stages 14 (Viend reaches Captain Eir), 21 and 22 (the talk with Commander Tain
and the blast that ends it) and 27 (Eir hands over the Summoning Stone) have no text, so they add no entry; MirkMap says what such a stage
means under the newest entry. Since 0.8.9.9 the story goes on: at stage 30 Eir tells of magi's hidden realms, Grand Mother sells the Magus'
Shard that opens one, and Magus Clay's death there (31) and the talk with Eir after it (32) each add an entry. The journal's text is copied
from `UI.ini` into `src/gamedata.ts` by `tools/gamedata.ts` (see [Development](#development)), with the developer's permission. The save
editor's preview and its **Full map** show the same journal, which edits do not change.

The Survivors' side quest at Wilda's camp has no journal entries: the game keeps only its stage (`campQ` in `Player.save`, −1 until Wilda
asks you to slay The Terror, 0 once she has, 1 once The Terror is dead and 2 once Wilda trusts you, which opens Grand Mother's hut and lets
you summon Wilda). From stage 0 the journal adds MirkMap's own summary of where it stands, with Wilda, The Terror, the camp and Grand Mother
linked, marked as MirkMap's rather than the game's.

### Trees: trunk liveliness and chopping cost

Switch on **Trees** to draw each real tree (Willow, Cypress, Trollgnarl, Elderwort Shrub) as a small silhouette of its species, coloured by
how alive its trunk is, from green (_Very Fresh_) through yellow (_Half Dead_) to red (_Dead_), using the game's own five freshness labels.
Willows have hanging crowns, cypresses have pointed, uneven boughs, Trollgnarls have bare twisted forks, and Elderwort Shrubs have three
flower clusters. Map markers and list icons share the same hand-drawn shapes. Freshness colours the foliage (or the bare Trollgnarl); the
pale stems on the other species are just a visual anchor, not a second health indicator. No wiki images are loaded for these icons.
**Trunks** hides all but the drier trees (Half Dead, Mostly Dead or Dead only), which are much cheaper to fell for logs. **Chop with**,
beside a clicked tree's harvest cost, picks the tool used for costs among those the game version in use has (the Flint Dagger only since
0.9.1.0); it defaults to the best chopping tool your character carries (equipped or in a bag), else bare hands, and a manual pick resets to
that default once the carried tools change. Hovering a tree shows its freshness, % alive and trunk harvest cost; clicking it shows the cost
with the chosen tool and every other tool, the logs the felled trunk drops, and a link to the wiki's _Tree health and chopping_ guide.
**Trees, deadest first** lists the zone's trees (respecting the filter), and the choices are kept across zones and characters.

Costs are the action points the game's harvest menu shows, at save time; trees keep growing and drying after that. The game refuses a chop
that costs more than the player's maximum of 8 AP (`actionPointsMax` in `gml_Object_obj_player_Create_0`), and the inspector says so;
outside combat a cheaper chop still goes through with fewer AP left, and the shortfall comes off the next turn. Trunk life never recovers:
it only drops during the growth the game catches up on when you return to a zone (mostly on high ground and low inner branches) and near
live rifts, so many lowland trees stay fresh.

**Brambles**, **Rift Vines** and **Sharp ground** are separate layers. Brambles (brown) and Rift Vines (pink) give no firewood but hinder
walking: each plant gets a thorn marker and the ground tiles the game saved under it (`NatureData.tmap` 1 and 3) are shaded. Sharp ground
(`NatureData.tmap` 2, pale) has no plant: the game lays it as the ring of debris around Fort Solid's clearing
(`gml_Object_manager_area_Alarm_2`) and as sharp floor patches in caves (`dungeonlike_areas` in `gml_GlobalScript_scr_mapcreations`; cave
interiors are not shaded here). A step's AP cost is divided by the tile's footing, which brambles cut by 0.4, rift vines by 0.6 and sharp
ground by 1.0 (`tile_get_moment` in `gml_GlobalScript_scr_tiles_movement`), and each step there also costs wellbeing and gear durability.
**Boulders** and **Rubble** (ruin footprints and blocks you cannot enter) are separate from the enterable **Ruins** under Locations.

**Rifts** are drawn with a dashed circle showing how far they reach: 24 × a base radius of 8 (192 px, 12 tiles) for the large rift or 2.5
(60 px) for the small one, measured from the sprite centre. Within it a rift withers tree parts, spreads rift grass and poisons you; a rift
that hits you in your sleep takes up to half a health point, less further out. Dead rifts do nothing (`gml_Object_obj_rift_Alarm_0`).

### Gatherables

The **Gatherables** layers mark what you can pick or search for food and crafting, each kind with its own small symbol in the colours of
what it gives: **Calmia** (pink flowers over an orange root; Calmia Root), **Turnips**, **Cranberries** (red berries on a teal shrub; young
shrubs without berries are drawn bare), **Watercress** and **Water Lilies** (only flowering lilypads give lilies) in shallow water, **Vile
Bulbs** (Mushrooms), which grow only in caves, and **Bird nests** (Feathers and Eggs; a searched nest is drawn empty). Each plant is one
marker on its tile. Hovering one shows what harvesting it gives at its growth stage, such as "Cranberries x3–6 (grown)"; clicking it adds
the item's picture, how the amount grows over the plant's five stages, how the kind comes back, and a link to the wiki's _Plant harvesting_
guide. Lists under the map give each shown kind, the most to take first. Plants you harvested but did not empty say so: the game keeps what
you left on the ground (the **Ground loot** marker on the same tile), and harvesting again gives you that instead of a new roll. A searched
nest shows about how many days are left until it refills.

**Ferns** (Plant Fiber) grow on hundreds of tiles in every zone, so instead of markers that layer shades the ground they cover, green and
deeper the bigger the fern: one harvest gives 1–2 fibers from the smallest up to 5–10 from the biggest. Like Sharp ground, it shades the
selected zone only.

Mirklurk 0.8.9.9 has no tomatoes. Bramble Berries, Riftvine Berries and Elderwort Berries are not picked from the ground: they fall, by
chance, from the stems you cut on the **Brambles**, **Rift Vines** and Elderwort Shrubs (**Trees**). The layers show the plants as saved;
they keep growing, spreading and dying back as turns pass and when you come back to a zone.

## Save editor

**MirkMap Editor**, at `/edit/` (https://map.mirklurk.danteb.com/edit/, linked as **Save editor** from the map), changes a character's save
files. It is a separate page built from the same code as the map, which itself never writes your files. Save and quit to the game's main
menu, and stay at the menu until you have saved your edits: the game keeps your character in memory and would overwrite them.

The map and the editor share what is open, so a save is opened once. **Save editor** opens the editor on the save and character the map
shows, and the editor's **Back to MirkMap** hands it back the same way:

- **A folder watched with Live saves** goes over as the folder itself (a folder handle, kept in this browser's IndexedDB, the only place a
  browser can keep one). The editor reads it at once; its first save asks your browser once for permission to change the files. Back on the
  map, Live saves watches it again.
- **A world followed from My worlds** opens from the library, and the map follows it again afterwards.
- **A folder, `.zip` or dropped save opened as a snapshot** goes over as a copy of the character's files, read once (only that character: a
  whole `Saves` folder can be hundreds of megabytes).
- A world from someone's share link is theirs: the editor opens on its own.

The editor opens the same kinds of save itself: **Open save folder...** (in desktop Chrome and Edge it asks for write access to a character
folder or the whole `Saves` folder; elsewhere the folder is read as a copy), **Open .zip**, a folder or `.zip` dropped on the page, and
**Edit from My worlds...**, which lists your library. Loaded on its own, the editor opens the folder or library world it had open last (a
folder after a click, if the browser has forgotten that it may read it). Where saving goes depends on where the save came from:

| Opened from                            | **Save** bar                                                                                                     |
| -------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| A folder (write access)                | **Save to game files** writes the files in place                                                                 |
| My worlds                              | **Save to My worlds** updates the world for every synced device; **Download .zip** gives a save to play          |
| A copy (`.zip`, dropped, or the map's) | **Save to game files...** asks for the folder (Chrome and Edge); **Download .zip** gives the edited save to play |

Saving a copy into the game's folder looks for the same world (the character's name and zone layout) in the folder you choose, the
character's own folder or the whole `Saves` folder, and runs your unsaved changes again on the save it holds, as **Reload save** does
(below), so nothing the game saved since is lost. If every change still does what it did on the copy, it saves at once; otherwise it shows
what they do now, and drops any that no longer apply, for you to check before saving. From then on the editor works on that folder. A
download leaves the changes unsaved where they came from, carries the Cheated mark in its `MirkMap.json`, and holds the whole character
folder, as the map's own downloads do (see [Downloading a world to play it](#downloading-a-world-to-play-it)). So editing needs no
particular browser: on a phone, edit a world from My worlds and save it back there, or download it. My worlds takes one update of a world
every 30 seconds; a save refused for that keeps its changes, to save again a moment later.

**Edit this character...** first explains that saving any edit marks the world as **Cheated, permanently**, and edit mode starts only once
you confirm. Then the character's preview becomes the editor: drag a vital bar, click a hit point, pick a condition. Every change takes
effect at once, with no Apply button, since the bar at the bottom can undo it; dragging the same slider or retyping the same field again
replaces that change rather than adding another. A change that leaves earlier ones nothing to do drops them, named on its card: setting a
field again later, or **Heal all wounds** after poisoning hit points, keeps one change where there were several, and none at all when it
only puts back what the save had. Number fields show the smallest and largest value they take. Each edit is written the way the game itself
writes it (decompiled entries in brackets):

- **Level**: each level-up grants a skill point, and every third level a hit point to place (`obj_player` Step_1), so changing the level
  grants or takes back unspent ones (never below zero), and XP stays under the new level's threshold.
- **Skill points** to spend, and **new hit points** to place.
- **Hit points and their statuses**: your grid, as the preview draws it, where clicking a hit point picks it to make it **Healthy**,
  **Lost** or **Burned** (a lost or burned one healed back to 1 hit point), and set its **poison** and **bleeding** stacks and the way the
  bleed spreads, as `attack_lands` leaves them: one `statusgrid` entry per stack, a cell's bleeding all spreading one way. Only living hit
  points take them (healthy, armored or not), as in the game; lost and burned ones are greyed out. At the end of each turn
  `delayed_effects_check` takes a poisoned or bleeding hit point, armor or not, and moves its other stacks on: poison to a random living
  neighbour, bleeding to the next hit point its way. **Stun** makes you miss your next turn (`apply_stunned` puts it on the grid's first
  cell; the turn's end takes it away), a box turned on and off. **Heal all wounds** heals lost and burned hit points and clears poison,
  bleeding and stun; armor stays.
- **Conditions**: **Sickness** None, I, II or III and its turns, and the turns left of **Warm to the core**, **Well fed**, **Well rested**
  and **Stamina boost**; 0 turns removes one. Each is written as the game gives it: its `aeList` entry (`UI.ini` [AEs] 17–22 and 29) with
  its timer (`sickTime`, `warmthTime`, `fedTime`, `restedTime`, `staminaBoostTime`), which `player_endturn` counts down by one a turn,
  dropping the entry at 0. A new sickness level replaces the old one as `player_get_sickness` does, and curing sickness clears `sickTime`
  too: the game reads a `sickTime` left without a level as a 16% wellbeing gain each turn. Warm to the core, well fed and well rested go up
  to 35 turns (`global.COREMAX`, `FEDMAX`, `RESTEDMAX`; 36 for warm to the core, as a hot drink leaves it); sickness and stamina boosts add
  up without a cap, so the editor stops at 999. Only the ones you change are written. Tiredness, overburdening, wading, shelter and the
  other conditions are left out: the game sets them again every step from your stats, load and surroundings. **Wet clothes** says what is
  wet, with the same **Dry all** as under Items. **Dark Vision**, added in 1.0.5.0, is shown read-only with its saved `darksightTime`
  rounded up, like the game's icon. Other condition edits preserve that timer and its effect without adding the key to older records.
- **Wellbeing, satiation, focus, stamina and temperature**: each set by dragging its bar in the preview, 0 to 100%, along with the target it
  eases towards. The game recomputes wellbeing from its 25×25 wellbeing grid every second (`obj_player` Step_0), so every cell of that grid
  is set as well.
- **Time and weather**: day, time, Clear, Cloudy or Rain with its strength, and air temperature; only the ones you change are written. Cloud
  and rain are written as `player_endturn` leaves them, and days alive move with the day. The game eases the air temperature back toward the
  hour's usual value, and going back in time stops regrowth in zones visited later until the clock catches up.
- **Items and coins**: added to the bags you carry exactly as picking them up would (`item_pickup`, `item_stack`, `item_add`). Stacks are
  topped up first, then each new stack goes in the first free spot, column by column, written in every cell it covers. Torches top up only
  when fuel and durability match exactly, and stack to three since 0.9.2.0. Since 0.9.5.0, Wear it equips just one torch, keeping the
  remaining carried stack and its condition in the bag. What finds no room upright anywhere is then turned sideways (`sideflipped`, covering
  height × width), as you could turn it in the game; nothing already in your bags is rearranged. New items glow gold in the game until you
  look at them. Whatever does not fit is reported, never dropped. Sizes, stack limits and durability come from the game's item database
  (`src/itemdata.ts`). Every item you can carry can be added, including ones the game keeps out of random treasure (`NONLOOTABLE`): quest
  items, seeds, Water Lilies and things you place, such as a Campfire, a Storage Chest or a Raft Base (place it in deep water, then finish
  the raft at it). Only Unarmed (your bare hands) and Finish Raft (the recipe that turns a placed Raft Base into the raft, never an item)
  are left out, and items the game version in use does not have (see [Game versions](#game-versions)).
- **Removing items**: **What you wear and carry** lists every worn item by slot, with what its containers hold, and each container's size
  and free cells (a bag kept inside another holds nothing, as above). **Remove** takes all of an item, or as many of a stack as you say, out
  of the save: every grid cell it covered is emptied, every copy of the containers it was in is kept the same (the game saves a copy of an
  item in each cell it covers), and a two-handed weapon's off-hand copy goes with it. A container takes its contents with it, after asking.
  Items unsaved changes added or changed are tagged **unsaved**.
- **Moving and wearing items**: **Wear it** puts a new item on instead of in a bag, so a character with no bag (a new one, or one whose gear
  was removed) can put on a backpack, vest or pouch and then carry things. **Move to** beside an item lists only the containers you wear
  that have room for it (its first free spot, column by column as `item_add` scans, upright first, then turned sideways) and a free slot it
  fits; a worn item can be taken off into one of them. A container moves only when empty, and never into itself, as `item_fits` allows: the
  game would empty it otherwise. So to swap a small backpack for a large one, move what it holds into another bag you wear, remove it, and
  put the large one on with **Wear it**. Each slot takes what the game lets into it (`takes` in `gml_Object_obj_player_Create_0`,
  `item_fits_slot`): main hands take weapons (types 16, 17 and 23), off hands types 15, 23 and 24, and the rest their own type; a two-handed
  melee weapon (type 17 that is not a bow, `weapon_is_ranged`) also needs the off hand beside it and is saved there too. The game rebuilds
  worn containers, weights and looks from the save when it loads.
- **Durability, fuel and wetness**: every item in **What you wear and carry** shows its condition, current and maximum (see _Item condition_
  below). **Repair all** sets every worn or carried item's durability to its maximum, as repair kits do; food portions and lamp oil are used
  up rather than worn, so they stay. **Refuel all** fills every torch's and lantern's burn time and every Lamp Oil flask. **Dry all** dries
  every item and the clothes on your body (`wetness`, which the preview lists as wet clothes). Each says how many items it would change, and
  is greyed out when none. **Condition** under an item opens to set its durability, fuel or wetness to any value the game allows, lower too:
  durability, portions and oil above 0, since the game breaks or uses up an item at 0 (`item_durloss`, `items_bonus_apply`), fuel from 0 (a
  lit torch or lantern at 0 goes out, as one that burns down does), and wetness only on items that can get wet. Every copy the save keeps of
  the item (each cell it covers, a two-handed weapon's off-hand copy) changes with it. Each item's row shows its stack against the most a
  stack holds (`×7 / 20`), and the item picker says how many of the chosen item stack.
- **Where you stand**: a tile of a zone or interior you have explored that is not a wall, a pit or something already standing there (a
  creature, a placed raft), picked on the area's map or on the full map. Ground moves you at once. Water and rafts ask first, never refuse:
  - The question says how deep the water is (`tile_get_height`): shallow, chest-deep, or deep, where you swim, using stamina every turn, and
    drown once it runs out (`player_set_ae_water`). Pointing at a tile on the zone's map says so too, and whether a raft floats there
    (`rafting_possible_here`: the ground below the water threshold, no reeds or low hinderances).
  - Off a raft, into water a raft floats on: **Bring your raft** (the nearest one you left, taken out of its zone), **Make a raft there**,
    or **Go without a raft**. Into shallower water: **Go into the water**.
  - On your raft, into water it floats on: **Bring your raft**, or **Leave your raft here** and go without it.
  - On your raft, onto land or into shallows: **Dock your raft at that shore**, or **Leave your raft where it is**. Docking moves it
    straight towards you, over any other island and its shallows (only dry ground, joined side by side or corner to corner, makes your
    land), until its way first reaches your land, and puts it on the nearest free raft water reached through the water from there, so it
    never ends up on the far side of your land.

  The game saves the raft you stand on with you, not with its zone (`ensureRaft` in `Player.save`; `player_raft_ensure` makes it under you
  on load), so bringing it only keeps that flag. A raft you leave or dock is written to that zone's `Stations.save` as Finish Raft leaves it
  (station 171, unflipped), and one you bring from a zone is taken out of it. A move that changes several files is one change: the bar lists
  it as one line, and Undo, or a reload where it no longer applies (you are on a raft now, or no longer where you left it), takes all of it
  back.

  Moving inside a cave, ruin cellar, quest room, Scaal's depths or a Magus realm, or into one, works the same way, without rafts: a raft
  never goes inside, so from your raft you leave it where it is (or, where it cannot stay, lose it). The game names the area you are in by
  `areaX`/`areaY`, `areaType` and the entrance it was entered by (`entranceX`/`entranceY`), and loads the folder `[ x,y,ex,ey ]` they name,
  or `RW1`–`RW3` for Scaal's depths and `MagusRealm` for a Magus realm by type alone (`savearea` in `gml_GlobalScript_scr_saveload`); a move
  inside writes all of them, taking the type from the entrance or stairs leading there (their `transPoint`), or your saved one when you are
  already inside. An interior no saved entrance or stairs lead to any more (the Fort interior and Undercroft once Fort Solid is gone) has
  only a guessed type, so you can move inside it only when you are already there. Inside, only the floor that its way out (and any stairs)
  can be walked to from, past walls and pits, is offered: quest rooms stand in open ground the game never lets you reach. The game loads an
  area only when its folder has `Ygrid.save` (`manager_area` Alarm_2) and makes a new one otherwise, so an area without it is refused.
  Arriving this way is not walking in: what the game does on entering through a door (quest steps on reaching the Library or Scaal's depths,
  regrowth since your last visit) waits for the next time you do.
- **Creatures**: spawn any creature the game version in use has, except quest characters, on a free tile of a zone or interior where it can
  live, with the hit points and armor of a fresh one, or remove creatures. Removing a quest character (NPCs, Wilda's Survivors and Grand
  Mother, the Dead Unwanted who becomes Viend, Scaal, The Terror and Magus Clay in his realm) asks first. Where a creature can live is the
  game's own rule (`tile_meets_classneeds`), which it checks wherever a creature spawns or moves. It also checks it whenever you enter an
  area other than straight from the menu: it then moves each creature to a random tile within 8 that suits it, and removes one that finds
  none. Flyers (Dreadfly, Giant Gnat, Deathfly and the Mirkfangs) go anywhere. Swimmers need water: a Mire Serpent where the ground
  (`Ygrid.save`) lies at or below the water threshold (−0.3), a Mudfin or Razorfin below −0.25. Walkers wade, but not where the ground lies
  at or below −0.4 (−0.3 for small ones such as a Mirk Runner, `size` 0), unless reeds or a raised floor lift them out of the water. A Giant
  Slug keeps out of the second water layer, and only flyers go on brambles, sharp ground or rift vines. The creature list marks swimmers and
  flyers. With the Spawn tool, tiles the chosen creature cannot use are darkened, and pointing at one says why. The game's wildlife spawner
  puts Mudfins on any water, so some saved ones sit in shallows too shallow for them until they move.

**Full map**, beside **Editor** at the top, shows the character in MirkMap's own map, as saving would leave it: every zone, caves and
interiors, rifts, landmarks, NPCs and creatures, loot, the layer switches and Realistic mode, before or during edit mode. In edit mode,
**Move yourself** makes the next click on ground or water in an explored zone or interior move you there, with the same checks and questions
as the area's map in the editor; it then turns itself off (Escape turns it off too, and cancelling a question keeps it on). Switching back
to **Editor** opens the zone or interior the map was showing.

Edits stay in the tab, shown in the map's own player inspection as they will be saved, until they are saved. The bar at the bottom lists
them; **Undo** beside one takes back just that change. The later changes to the same file run again on the file as it was read (each edit is
kept as a step that can be replayed, its line written anew), and any that no longer applies, such as removing a creature whose spawn was
undone, is dropped and named. **Discard changes** drops them all. Saving refuses if the game wrote the folder since it was read, or if the
world in My worlds was updated since (from another device, or by Live saves keeping it updated). It keeps the files it replaces in this
browser (the last 10 saves of each world; **Restore** writes them back, also when the world was opened from somewhere else since), then
writes the Cheated mark first, `Player.save`, the other changed files and the current area's `Containers.save` last, in the game's own
order, so Live saves accepts the result. A save to My worlds is one upload of the whole character, dated in that order.

The page can stay open while you play. Save and quit to the game's menu, then choose **Reload save** (at the top, in edit mode): it reads
the whole save again (the character, its world and zone maps, creatures and the Cheated mark; from the folder, or from My worlds after
another device updated it) and runs the unsaved changes again on the newest save, in order, the same way Undo replays them, so they can be
saved. Each change keeps what you asked for (skill points set to 5, 10 arrows added, the weather made Clear) and its line is written anew
from the new save (`Skill points 2 → 5`). A change that now does nothing, such as wellbeing set to 100% when the game already has it there,
or that no longer applies, such as removing a creature that has since moved or an item you dropped in the game, is dropped and named.
Wellbeing and stats, and time and weather, change only the values you changed, so a reload keeps the game's newer clock and stats. If the
folder now holds a different world for that character, loading it drops the unsaved changes, after asking.

### The Cheated mark

- `MirkMap.json` in the character folder gets `"cheated": { "since": …, "edits": … }` (the first saved edit's time and the number of saved
  edits), next to MirkMap's other notes such as `fromShare`. The game never reads or removes it, and uploads include it.
- This browser remembers every world it saved edits to, so the map still shows the mark if the file is removed, and puts it back into the
  world when it is added to your library.
- The upload server remembers, for good, each library world that was ever uploaded with the mark (`cheated.json` beside the stored worlds,
  not subject to the 30-day retention). A later upload of it without `MirkMap.json` gets the file back before it is stored, so every synced
  copy, share and download carries it. Another library's copy of the same world is its own, so someone who edits a world downloaded from
  your share link marks only their copy.
- MirkMap shows the world with a **C** badge and "(Cheated)" after its name, both for the open world and in **My worlds**.

Restoring a backup undoes edits, not the mark. On a computer that never saved edits to a world and never uploaded it, deleting
`MirkMap.json` does remove the mark; everywhere else it stays.

## Game versions

**Latest is public Mirklurk 1.0.5.1**, Steam build 27592320, announced on 22 December 2026 at 08:36:35 UTC (Steam news 1852363463750557). It
follows 1.0.5.0 (build 27564846), announced on 21 December 2026 at 08:06:14 UTC (Steam news 1852363463746759), which follows 1.0.2.8 (build
27311110), whose UTC release date remains unknown: no Steam news announcement naming it was found; installation and discovery timestamps are
not release dates. That follows 1.0.2.7 (build 27287517), announced on 10 December 2026 at 12:35:11 UTC, which follows 1.0.2.6 (build
27254498, announced on 9 December 2026 at 09:17:53 UTC), which follows 1.0.2.5 (build 27226369, announced on 8 December 2026 at 08:59:23
UTC), which follows 1.0.2.0 (build 27110335, announced on 3 December 2026 at 08:52:59 UTC), which follows 1.0.1.8 (build 27081425, announced
on 2 December 2026 at 08:07:33 UTC), which follows 1.0.1.5 (build 26967583), announced on 27 November 2026 at 08:15:26 UTC, and 1.0.1.0
(build 26946940), announced on 26 November 2026 at 11:50:32 UTC. That follows public 1.0.0.0 (build 26915460), announced as **Patch 1.0 -
Leaving Early Access!** on 25 November 2026 at 08:02:15 UTC. That announcement names 1.0; its installed build and save writer name 1.0.0.0.
There is no active Beta channel.

The previous public release was Mirklurk 0.9.6.5 (Steam build 26778843), named in the patch announcement of 19 November 2026 UTC. The
cumulative comparison against 0.9.5.6 adds three defined items, two creatures, changed Geomancer stats and latent spider-cave content;
MirkMap has distinct rules for it. The intervening 0.9.6.0 (16 November), 0.9.6.1 (17 November) and 0.9.6.2 (18 November) announcements
describe language and UI fixes, not individually installed or analyzed intermediate binaries. It follows 0.9.5.6 (Steam build 26612189),
associated with the unversioned Simplified Chinese announcement of 12 November 2026 UTC, not an exact binary-release timestamp. It adds
packaged Chinese text/font coverage and fixes audio cleanup without changing the modeled rules. It follows 0.9.5.5, released on 11 November
2026 (Steam build 26586914), which changes Rift-depth and fort-nature generation and fixes status processing, placement, sleeping, wetness
and inventory UI. It follows 0.9.5.3 (6 November, build 26484105), which fixes equipment swaps, fire eligibility, resting/sleeping Focus
recovery, raw Wakebug's Focus effect and carried-light catch-up timing. It follows 0.9.5.0 (5 November, build 26457137), which adds death
options, two creatures and two functional items, changes travel and skill rules, and fixes inventory/crafting/weather bugs. It follows
0.9.2.0 (29 October), which changed torch stacking and blocking, and fixed inventory and combat bugs in 0.9.1.2 (22 October), which fixed
bugs in 0.9.1.0 (21 October). That added large flint and the Flint Dagger to 0.9.0.2 (16 October), which fixed bugs in 0.9.0.1, which
changed orbs, Magus Clay's armor and a price of 0.9.0.0, released on 14 October 2026 from the 0.8.9.9 beta (`next_version_tester`), which is
gone. MirkMap has the rules of each of them (0.9.0.0's are the beta's, 0.9.0.2's 0.9.0.1's, 0.9.1.2's 0.9.1.0's and
0.9.5.3's/0.9.5.5's/0.9.5.6's 0.9.5.0's, and 1.0.2.6's 1.0.2.5's) and of 0.8.1.5, the release before the beta. `src/version.ts` maps
**Latest** to a version (`CHANNELS`), and **Beta** while Steam has an opt-in beta: when a version is released, pointing Latest at it is the
one line to change.

- **Which rules apply.** A save names the version that wrote it (`VERSION` in `Player.save`, from `save_player`). MirkMap uses the newest
  rules it has that are no newer than that, so a later build gets 1.0.5.1's and an older one 0.8.1.5's; a save that names no version gets
  Latest's. For an older save whose version's rules differ from Latest's, a version switch, beside Realistic and in the save editor under
  the character's name, offers the save's own version and **Latest**: pick Latest to see the world as it will be once the current game loads
  and saves it. A 1.0.5.1 save, or one that names no version, shows no switch; all earlier saves, including 1.0.5.0, retain their own item,
  trader and harvest rules and offer **Latest**. Older 0.9.5.x saves get a switch, although those older versions still share their own
  modeled rules. The pick lasts for that character while the page is open, through live reloads; another character follows its own save, and
  picking the save's own version follows the save again.
- **What 0.8.1.5's rules change.** Harvests give `a` to `a+b−1` (`loot_amountchances`), so Cranberries 2–5, 3–8 and 4–11, Watercress up to
  5–12 and Plant Fiber up to 5–14. There is no Survivors' camp, so no guess where it will be (a camp the save already holds still shows).
  Blunt blows stun 12% of the time. Clay and Viend sell no Storage Chest, Viend no Steel Hand Axe, and Wilda and Grand Mother do not trade.
  The save editor offers no item from 258 on (the Storage Chest, the magic weapons and Grand Mother's wares) and spawns no Mirkfangs:
  0.8.1.5's item and being databases end at 257 and 35, and a save holding a newer one does not load there. It also refuses to save or
  download changes that add one, as when they were made with Latest picked; what the save already holds is left alone. A raft it leaves has
  no `xscale`, as 0.8.1.5's `save_stations` wrote none.
- **What follows the save whatever the switch says.** Where you probably went (`src/estimate.ts`) reads what the build that saved did:
  0.8.1.5 also saved on first entering a quest room.
- **What 0.9.0.0 changed.** Nothing MirkMap reads or writes: its items, beings, texts and art are the beta's, so a 0.8.9.9 save gets the
  same rules. The release fixed bugs (`save_start_save`): in 0.8.9.9, saving on a raft and saving again in the same zone after stepping off
  it left the raft out of `Stations.save` and kept `ensureRaft`, so loading made the raft again under you (which is where MirkMap shows it);
  0.9.0.0 clears both on every save. Character names are now made safe for folder names, and menus, tooltips and sounds were touched up.
  Saves name `VERSION` 0.9.0.0 and have the same keys.
- **What 0.9.0.1 changed.** Grand Mother's eight orbs wear: a new one has 30 durability, each cast costs 1 and the tooltip shows it, so
  their condition shows and the save editor makes, repairs and sets them to 30; before, they had 1, which no tooltip shows. Magus Clay has
  49 armor, one layer on each of his 7×7 hit points, where he had none. Poison Arrow II costs 25 copper at Wilda's, not 12 (its place in her
  list is the same). Clays' Magus Hood is now Clay's Magus Hood, under every version. Loading a save from before 0.9.0.1 sets the orbs worn,
  or in a worn container's grid, to full (`manager_area_Step_0`); MirkMap does not, so other orbs from such a save show 1/30 under Latest
  until the game has loaded and saved it. 0.9.0.1 also changed what MirkMap does not show: orbs' drains on their wielder, how containers
  wear orbs, what orbs sell for, Poison Arrow III's price (no merchant sells it), Butchery and the menu music. Saves name `VERSION` 0.9.0.1
  and have the same keys.
- **What 0.9.0.2 changed.** Nothing MirkMap reads or writes, so a 0.9.0.1 save gets the same rules: it fixed the weight after throwing from
  a stack, outdoor torches' light at night, and the main menu's music and particles. Saves name `VERSION` 0.9.0.2 and have the same keys.
- **What 0.9.1.0 changed.** Two items: **Flint (Large)** (276), a striking stone that stacks five to a cell (the forage spots that give
  Flint give one 2.5% of the time), and the **Flint Dagger** (277), crafted from one for 8 AP: a one-handed dagger with 20 durability that
  chops with a tool bonus of ×1.2, and that random treasure can now hold. MirkMap names them and the save editor makes them; the dagger's
  condition shows out of 20, and a clicked tree lists it among the chopping tools. Under an earlier version's rules neither exists: the
  editor offers neither and refuses to save or download changes that add one, as under 0.8.1.5's (0.9.0.2's item database ends at 275), and
  trees list no Flint Dagger. The rest of 0.9.1.0 changes nothing MirkMap shows. Coins and gems trade at full price whatever their
  durability and no longer wear in containers outside; MirkMap already counts coins at face value and shows no coin durability (no save we
  have holds a worn one). Forager's, Explorer's and Expedition Vests lose the armor icon and the skill discount on worn armor's weight, but
  their armor still counts in the total MirkMap shows. Planting seeds costs 6 AP instead of 8, and crafting most of them less. Zones
  generated from now on get no rifts in Vast Waters, the shipwreck puts you a tile lower inside, and the camp clears what stood where its
  huts go, all of which MirkMap reads from the save. It also fixed ground containers' weight, and added Balanced Zoom, farther scouting, an
  on-screen keyboard and fixes to menus, sounds and the cursor at dark doors. Saves name `VERSION` 0.9.1.0 and have the same keys.
- **What 0.9.1.2 changed.** Nothing MirkMap reads or writes, so a 0.9.1.0 save gets the same rules. It fixed two bugs in what the game lets
  you click: while scouting, the cursor is no longer pulled back toward you on a tile you can see (`cursor_Step_1`; `scoutRange` 240 → 512
  in `obj_player_Create_0`), and a ranged weapon or orb can target a visible being within its range and line of sight even where the ranged
  tiles were not yet updated (`tile_is_in_rangedarray`, `cursor_resolve_highlight`). It also fades the main menu's particles out and blanks
  the unused `spr_logo`; no item, being, trader, loot, world-generation, text or map art changed. Saves name `VERSION` 0.9.1.2 and have the
  same keys.
- **What 0.9.2.0 changed.** The three torches (Torch, Improvised Torch and Improvised Enduring Torch) stack up to three, only with exactly
  matching `burnTimeLeft` and `durability` (`item_stack_match` in `scr_items`, `databank_Alarm_1`). The editor's Add and Wear it use that
  limit; adding new torches tops up only full-fuel, full-durability torches. Older rules still allow only one. Shields gain base block
  chances: Wood and Iron Bucklers 8%, Improvised Shield 10%, Steel Shield and Large Scaalmyr Husk 12%. The character card shows the active
  off-hand shield's base plus 2.5 percentage points per Shield Savant rank (`player_get_block` in `scr_basic_useful`); armor is unchanged.
  Successful blocks now wear the shield by 1 durability (75%) or 2 (25%); MirkMap displays saved durability, not simulated attacks. Creature
  cards show block chances (`databank_Alarm_3`, `being_blocks_attack` in `scr_ai_related`): Raving Unwanted 5%, Scaalmyr Geomancer 7.5%,
  Scaalmyr Warrior, Cave Troll, Soldier and Ranger Bhato 10%, Captain Eir 15%, Survivor 20%, all others zero. Scaalmyr Warrior's dodge is
  now 10% instead of 12%. Older rules retain zero creature block, skill-only shield block and the old dodge. The game fixes
  load/equipped-item carry-weight accounting, adds automatic rotation to permitted pickup/stack/sort paths and clears removed inventory
  items by reference across the whole grid (`scr_saveload`, `scr_items`, `scr_basic_useful`). MirkMap does not calculate carry weight; its
  editor already tries upright then sideways, clears all serialized copies by origin and lets the game rebuild weights. It does not simulate
  AI reactions to distant attacks or thrown containers' water depth/transparency. Unlit torches now attack as blunt while lit ones remain
  fire (`obj_player_Step_0`); MirkMap does not show player weapon damage, and no static damage class was changed. Saves name `VERSION`
  0.9.2.0 and add optional container `alpha` (`save_containers`, read only when present in `load_containers`), which the editor preserves
  without adding it to older records. No items, creatures, recipes, loot, merchants, world generation or map art changed. The menu's hover
  sound and unused logo changed; removed QUICKMODE starter gear was dev-only.
- **What 0.9.5.0 changed.** The editor offers **Snail Shell Shard** (278, 1×2, stacks five) and **Intact Snail Shell** (279, 2×2, durability
  16), and spawns **Toadkin Shaman** (42) and **Giant Snail** (43) with their exact fresh HP grids and habitat checks (`databank_Alarm_1/3`,
  `being_initiate` in `scr_basic_useful`, `tile_meets_classneeds` in `scr_tiles_finders`). Earlier rules offer none and refuse to save added
  ones. The Shaman has 13 HP cells, five with two armor layers; the Snail has five, four with one layer. Their cards show attacks, AP, dodge
  and block; Toadkin's block becomes 10%, preserving zero before this version. The shell gives 1.6 armor scaled by durability and 9% base
  block plus Shield Savant; in the active off hand it restores 0.3 durability per turn, capped at 16 (`player_endturn`). MirkMap shows saved
  condition, not simulated regeneration. Wood Buckler is now **Wooden Buckler** in every version. Item titles 280–283 are reserved, without
  itemDB definitions: they are not offered as functional equipment. Carried torches still stack three, but Wear it now equips one and leaves
  the rest in the bag (`UI_Draw_64`). Existing item `DEVID` and unknown fields survive edits/export; new items omit IDs for the game to
  assign, including a new torch split from an existing stack. The original remainder keeps its ID. New saves name `VERSION` 0.9.5.0 and add
  optional `deathOption` (0 Crawl to Safety, 1 Load Latest, 2 Permadeath); old saves without it still default to 1 in the game. The editor
  preserves all three modes without adding a field to old saves, and continues preserving optional container `alpha`. Wellbeing now uses a
  1.5% maximum hunger penalty (previously 1%), reduced by 15% for each three Slow Metabolism ranks; Body Warmth likewise reduces the
  existing 3% hot/cold penalty (`player_get_stat_changes`). These use the selected version and saved skill ranks; missing relevant ranks are
  explicitly unavailable, not guessed. MirkMap does not calculate carry weight, repair-material eligibility, travel AP, crafting
  ingredient/AP consumption or creature loot: the bedroll's effective weight is now 2, Flint Dagger loses metal repair, Pack Mule gains
  `floor(rank/3)` kg, and crafting uses adjacent containers within 24 pixels (including diagonals), excluding corpses. Travel AP now selects
  the land **or** water penalty grid; pathfinding still sums both. The new Snail loot is nonuniform (Shard counts 1/2/3: 11/18, 5/18, 1/9;
  shell 15%, durability 9–15), not a uniform 1–3 roll. The Shaman heals up to five lost team-6 HP cells every third own turn; the Snail
  restores only its four designated armor cells from 1 to 2, never lost HP. These specials, new spawn substitution/companion rolls, death
  recovery/deletion, rain wetting, waterproof storage, fire/crafting fixes, advice, audio and game-menu presentation are not simulated.
  World-layout routines are unchanged, but encounter initialization/repopulation consumes different RNG; this is not full seed-output
  equivalence. Generated map art is unchanged. The post-publication wiki refresh bundles links and cropped pictures for both new items and
  creatures, their loot-page titles and Version 0.9.5.0, plus Wooden Buckler's canonical article and renamed icon. The old Wood Buckler
  article remains a redirect; no game rules change with the wiki refresh.
- **What 0.9.5.3 changed.** MirkMap recognizes the new save version and names it Latest; its modeled rules are still 0.9.5.0's. The direct
  0.9.5.0-to-0.9.5.3 comparison has no new entities, recipes, loot, prices, stats, English text, world-layout or encounter-generation
  changes. In the game, same-kind nonstackable equipment now swaps rather than entering the stack-merge path; stackable items still merge,
  and torches retain their single-equipped-item handling (`UI_Draw_64`). MirkMap's editor only wears items into free slots and does not
  simulate occupied-slot swaps or equip AP. Fire starting now needs tinder and either both spark components or a positive existing-flame
  contribution, retaining wetness/skill effects; MirkMap does not simulate fire attempts. Raw **Wakebug** (241) now grants +3 percentage
  points Focus, not Grilled Wakebug (244); **Bursthopper** (243) keeps +15 points Stamina, because its former later Focus branch was
  unreachable (`player_item_consume` in `scr_basic_useful`). MirkMap does not consume food or apply its effects. Rest/sleep ticks now wait
  for both alarms to be below zero and the player's turn, and Focus interpolation clamps at its target and resets its difference; nominal
  recovery amounts are unchanged (`obj_player_Step_0`). MirkMap reads/edits saved vitals and calculates wellbeing, not rest ticks or Focus
  interpolation. Entering a previously visited area no longer charges held weapon/offhand lights historical elapsed-area time
  (`station_turnpass` in `scr_smartones`, `obj_screenfader_Step_0`); ordinary turns still consume held fuel, while placed lights still catch
  up. MirkMap reads/edits fuel, not its passage over time. The equip-tooltip AP icon scales with its text; Russian/Chinese font routing,
  seven removed Iron Cudgel animation pixels and a QUICKMODE-only rest trace do not affect MirkMap. The added unused Huge Spider sprite has
  no being definition or code reference and is not new released content. Regenerated names/item data and map art are unchanged apart from
  the art version stamp. Saves advance `VERSION` to 0.9.5.3 without other schema changes; edits preserve version, optional `deathOption`,
  `DEVID`, container `alpha` and unknown fields. This comparison does not assign individual fixes to intermediate 0.9.5.1/0.9.5.2 builds.
  The post-publication wiki refresh adds the verified Version 0.9.5.3 page to the bundled catalog; all 312 bundled pictures are unchanged.
  It changes no game rules or save fields.
- **What 0.9.5.5 changed.** MirkMap recognizes the new save version and names it Latest; its modeled rules remain 0.9.5.0's, not because the
  game's generation is unchanged. `dungeonlike_areas` (`scr_mapcreations`) removes 24 pit walks, each 4–16 steps, only in area types 24/25
  (RW1/RW2); RW3's separate branch is unchanged. Removing those random draws shifts later exit placement too: merely hiding pits cannot
  reproduce the new generation. `nature_can_grow` (`scr_nature`) expands Fort Solid Shorehold's exclusion circle from 104 to 164 pixels,
  centered at the fort's `bbx(), y + 104`. Natural/default callers, including the unchanged grass/fern/crop generation in `manager_area`
  Alarm_2, retain the 90% exclusion check after quest stage 22. Explicit player placement skips that late-quest random gate, but still uses
  the expanded circle at earlier stages. **MirkMap does not generate terrain, nature or dungeons from seeds**: it draws saved `.tmap` layers
  (`terrain.ts`), calculates landmark distributions from saved terrain (`predict.ts`), and checks saved Data/Water1 for editor movement
  (`editor/ground.ts`). Those placement lattices did not change. Existing saved pits and fort plants remain authoritative; MirkMap neither
  filters them out nor repairs old saves, and claims no old/new seed-output equivalence. The game's rectangular poison/bleed scan now uses
  grid height; MirkMap already scans every saved row and does not simulate turn processing. Opportunity attacks refresh the being's attack
  geometry; displayed attack patterns/stats are unchanged. Right-click half stacks now round down (a single item still uses whole pickup);
  editor moves/removals use whole stacks or explicit amounts, not that UI. Mirrored canopy footprint/shade and object-placement checks
  change, with general placement range 40→56 pixels; the editor does not place canopies or plants, and its raft placement follows separate
  unchanged water/depth rules. Crafting tooltip bounds, missing fire-tool bonuses, occupied sleep-entry tiles, death-option labels after
  deletion and Crawl-to-Safety's conditional recovery of 1–3 distinct burnt cells are game-only paths, not MirkMap's explicit health edits.
  Sleep now processes wetness; sleeper rain is multiplied by `1 − waterproof/2`, and bag/item wetness exchange is halved in both directions.
  MirkMap reads/edits saved wetness, not its evolution. Unicode filename sanitizing in the game now preserves Unicode; MirkMap already
  preserves it through folders and UTF-8 ZIPs. Localization, Chinese wrapping/key labels, menu/audio cleanup and seven changed art frames
  (flags, container buttons and an Iron Cudgel animation) do not change the bundled map art or inventory icons. All static item/nature/being
  records, recipes, loot, prices and English content used here are unchanged; named-only items remain unavailable. Items/UI/Bestiary and the
  new Keys.ini were refreshed on launch; Nature.ini is retained unchanged because this build removes its writer, not because it has new
  translations. Saves name VERSION 0.9.5.5 with no schema migration; unknown fields, optional death options, item IDs and container alpha
  remain untouched. Generated data and map art are unchanged except their audit stamp. The post-publication wiki refresh adds the verified
  Version 0.9.5.5 page to the bundled catalog; all 312 bundled pictures are unchanged. This direct 0.9.5.3→0.9.5.5 audit does not attribute
  fixes to an unexamined 0.9.5.4.
- **What 0.9.5.6 changed.** MirkMap recognizes the save version and names it Latest, sharing the same modeled rules as 0.9.5.5 and 0.9.5.0.
  The associated 12 November UTC announcement, “Simplified Chinese now available!”, does not name this version; its date is not proof of the
  binary's exact release time. Four Chinese INIs (Bestiary, Items, Keys and UI) are packaged, not generated by the title-screen launch; no
  Chinese Nature.ini is present. `obj_menu_Draw_64` now displays both existing language flags, and the existing SimSun font gains seven
  glyphs, not a new font or verified translation completeness. `obj_being_Destroy_0` and `obj_tree_Destroy_0` free allocated audio emitters
  after muting them inside the existing sentinel guard; MirkMap does not run that audio lifecycle. Embedded `spr_achievements` grows from
  five 48×48 frames to nine 64×64 frames without new unlock logic in the source diff; this is not evidence of four new live achievements.
  All relevant gameplay, generation, static definitions, English text and editor rules are unchanged from 0.9.5.5; the changed native
  executable hash alone is not evidence of a seed-rule change. MirkMap still reads authoritative saved terrain and does not generate from a
  seed. Regenerated names/items/map art remain identical except the audit stamp; no item or creature icon sweep is needed.
  `scr_saveload::save_player`, `obj_menu_Create_0` and `obj_menu_Step_0` advance the version markers to 0.9.5.6 without a schema migration.
  Edits preserve older versions, unknown fields, optional death options, item IDs and container alpha. English Items/UI/Bestiary/Keys were
  refreshed with unchanged content; English Nature is retained unchanged, not freshly generated. The post-publication wiki refresh adds the
  verified Version 0.9.5.6 page to the bundled catalog; all 312 bundled pictures are unchanged.
- **What 0.9.6.5 changed.** The direct cumulative comparison against 0.9.5.6 adds **Spider Meat** (284), **Grilled Spider Meat** (285) and
  **Spider Silk** (286), and **Mirk Lurker** (45) and **Deathlob** (46). Generated names and inventory definitions include them; the editor
  offers them only under 0.9.6.5 or Latest. Meat occupies 1×3 cells and stacks six, silk 2×1 and stacks twenty. Grilled meat has recipe
  metadata, but the complete Campfire menu does not add it: normal crafting access is unconfirmed. Named equipment 280–283 and being 44
  remain undefined and are not offered. Container 287 is webbed treasure, not a usable item; its saved contents appear as loot.
  `databank_Alarm_3` changes Scaalmyr Geomancer's XP 300→200, armor 15→20, fresh grid 5×3→5×4, hostility range 7→10, ranged reach 8→10 and
  ranged center cell 0–1→1–2. Creature cards and newly spawned editor creatures follow the selected rules; existing saved health is never
  resized or repaired. Spiders' exact fresh grids come from `scr_basic_useful::being_initiate`. Their base attack is Blunt; the attack
  becomes Poison when the saved turn counter reaches two (Mirk Lurker) or three (Deathlob), then resets. The counter advances per creature
  turn, not per attack, so the card does not claim alternating strikes. `scr_tiles_finders` allows these walkers through brambles, sharp
  ground and rift vines, but neither wades at or below the water threshold unless lifted above water.
  `scr_map_and_weather::area_is_cavelike` includes saved area 13; its entrances, cave layers and web tiles now render correctly. The game
  has a substantial area-13 generator and a special cave sprite transition in `scr_mapcreations`, but no normal generator assignment to that
  sprite was found: ordinary spider-cave discoverability and normal spider drops remain unconfirmed. `manager_area_Alarm_2` does evaluate an
  empty `chance(0.333)` for valid normal cave candidates, consuming RNG without making a special cave. Treasure selection also expands its
  random bound from 283 to 287. These can change game generation, but MirkMap reads saved terrain and landmark distributions, not a seed/RNG
  generator; it adds no RNG fork or speculative cave placement. Web movement penalties and web breaking are game behavior, not an AP/path
  simulator in MirkMap; webs are not editor walls. Re-exported environment art adds the special cave, web tiles and webbed-treasure frames.
  Existing nature definitions and all earlier item fields are unchanged. Borderless/resolution settings, nearby fuel search, fire-menu
  guards and scrolling, popup coalescing, one-tile attack gating, rest-path interruption, Ihar exit avoidance, creation autosaves, boat
  bobbing and menu layout remain game-side behavior, not new MirkMap simulation. Empty JSON saves already decode as empty arrays; saves
  still use the same schema and VERSION marker. Edits retain older versions, optional fields, unknown keys and untouched saved grids.
  Startup restores English Nature writing; all five English INIs were freshly regenerated. Four packaged language folders now include
  English, Chinese, Spanish and Portuguese (Brazil), with limited missing-Borderless-key migration rather than full translation
  regeneration. Added font glyphs and achievement frames do not establish translation completeness or new unlockable achievements. The
  post-publication wiki refresh adds verified links and cropped pictures for the three items and two spiders, their loot pages, webbed
  treasure and Version 0.9.6.5. Branch (Elderwort), Shabby Leather Leg Armor, Steel Shield and Grilled Bat Meat use the wiki's
  version-qualified 0.9.6.5 replacement crops; earlier wiki files and attribution remain intact. The other 308 bundled pictures are
  unchanged. Published definitions and pictures do not establish normal spider-cave discovery or Grilled Spider Meat crafting access. A
  later catalog-only refresh adds the wiki's separate Version 0.9.6.0, 0.9.6.1 and 0.9.6.2 history pages; all pictures and game rules remain
  unchanged; Latest at that point named 0.9.6.5.
- **What public 1.0 changes.** Compared with 0.9.6.5, the release includes thirteen additional defined items: Iron Shield, Iron Chestplate,
  Steel Buckler and Wooden Shield (280–283), plus Battle Hammer, Halfmoon Axe, War Mace, Well Tailored Socks, Laughable Socks, Well Tailored
  Shirt, Well Tailored Pants, Hand Sickle and Sturdy Shortbow (288–296). Generated dimensions, single-item stacks, durability and waterproof
  fields follow `databank_Alarm_1`. Latest offers these items; 0.9.6.5 and earlier pickers and writes reject additions, while an existing
  save's unknown fields remain untouched. Equipping the Sturdy Shortbow leaves the off hand for ammunition, whether new or taken from a bag,
  as `weapon_is_ranged` specifies. The new shields' defined base block chances are 12%, 8% and 12%; the game only recognizes them as
  blocking shields in 1.0.1.0, when Shield Savant is additive. Saved gear uses its durability-scaled armor. Halfmoon Axe, War Mace and Hand
  Sickle join the chopping choices with bonuses ×3, ×1.25 and ×1.6 under 1.0 and compatible historical rules. `manager_area_Alarm_2` assigns
  the already-defined special cave sprite to eligible selected normal cave candidates after the existing 0.333 chance; this is not a
  one-third chance per area. Existing saved areas load without regeneration. Saved area 13 entrances, grids, webs and treasure remain
  authoritative; MirkMap adds no generator, placement prediction or walking AP simulator. All 46 creature definitions, including the spiders
  and Geomancer's rebalance, are unchanged. The release's underground classification does not change cave tiles or saved grids.
  `obj_player_Create` exposes the Sturdy Shortbow recipe (2 Twine, 2 Trollgnarl branches and 10 Spider Silk); `menu_psynch` adds Grilled
  Spider Meat to a burning Campfire. Completed rafts gain source-defined push/pull actions costing 6 AP, including failed pushes; motion
  destinations are not saved. The editor moves saved rafts as before, not by simulating those game actions. Honey replenishment attempts are
  less frequent, and off-view dead trees can be removed with conditional log placement, not guaranteed logs. Log scattering and fern revisit
  growth, rendering/settings fixes, sickness-without-level handling and missing foreign language keys are game behavior; MirkMap does not
  advance time or regrow terrain. Its wellbeing view already omits sickness with no saved level. No merchant stock or guaranteed treasure
  drops are inferred from new definitions. The audited release has 282 items, 19 nature kinds and 46 beings. Existing canonical item pages
  and cropped icons remain available; publishing their art does not change older saves' item availability. New item names use the captured
  English INIs. All 74 environment PNGs are unchanged; attribution is preserved and the audited environment-data stamp becomes 1.0.0.0. The
  accepted release wiki refresh adds Achievements, Chestplate, Shortbow and Version 1.0.0.0 to the bundled catalog. The legacy Version
  0.9.9.7 title remains a wiki redirect to the public release, not a separate current release. Existing item and creature pictures remain
  unchanged; their verification date advances without changing attribution. `scr_map_and_weather::area_is_dungeonlike` now includes
  cave-like area 13: MirkMap's time/weather note reports its underground classification and constant 0.35 air temperature only under 1.0
  rules. Historical 0.9.6.5 and 0.9.9.7 saves retain sheltered exposure. The game also uses the predicate for warmth and container drying,
  but MirkMap does not simulate those transitions or change saved warmth/wetness. Saved cave tiles, entrances, initial spiders and old
  Geomancer hit-point grids remain authoritative and unchanged. No new creature population or fallback distribution is inferred from the
  predicate. The official release ends Early Access and adds fourteen guarded Steam achievement IDs, German language support, map-title font
  and menu refresh fixes, crafting XP rounding (`ceil(RAP/2)` instead of `round`), a combat track, audio/branding changes and further
  jump/poison-display fixes. These are game behavior, not a new achievement backend, crafting/AP simulator or RNG generator in MirkMap.
  `save_player` changes only VERSION to 1.0.0.0, not save encoding or serialized fields. Synthetic release tests cover
  parser/export/edit/undo compatibility; the preserved real tester fixture still names 0.9.9.7, not a claimed real 1.0 save.
- **What 1.0.1.0 changes.** `scr_items::item_is_shield` now includes Iron Shield (280), Steel Buckler (282) and Wooden Shield (283), not
  Iron Chestplate (281). MirkMap's equipment card reports their effective base block chances of 12%, 8% and 12%, plus 2.5 percentage points
  per Shield Savant rank only under 1.0.1.0 rules. Under 1.0.0.0 and 0.9.9.7 they do not block despite their definition-level values; saved
  armor and durability remain authoritative. The patch changes no item, nature or being fields (282/19/46), saved grids, cave
  classification, creature distribution or spider icons. Generated names and environment PNGs remain unchanged; the audited art stamp
  advances. Russian adds a sixth language folder (30 INIs total) and female-specific text overrides only where a corresponding key exists.
  Chinese gains one glyph; the main font gains 16 Polish characters, not a shipped Polish translation. Russian changes font family, and the
  equipment menu gets a conditional long-label backdrop. English tooltip/item-description and packaged Chinese/German wording fixes do not
  alter generated names or journal text. These fonts, language selection, female text, debug-only damage and game-menu changes are not
  simulated by MirkMap. `save_player` changes only VERSION to 1.0.1.0; synthetic export/edit/undo tests preserve unknown fields and
  historical versions. Existing real save coverage remains historical, not a claimed real 1.0.1 fixture. The accepted 1.0.1 wiki refresh
  adds Version 1.0.1.0 to the bundled catalog and re-verifies links and image metadata on 26 November 2026; all pictures and their
  attribution remain unchanged, including the shared two-segment spider marker. The legacy Version 0.9.9.7 redirect still leads to Version
  1.0.0.0 rather than presenting a separate current beta.
- **What 1.0.1.5 changes.** The game adds Polish as its seventh language (35 packaged/runtime INIs); its font glyphs already existed in
  1.0.1.0. Russian and Polish female-specific text uses an override only when the key exists, otherwise the base text
  (`scr_text_related::textf_get_text`). MirkMap's generated English names and journal remain unchanged; it does not add a translation UI.
  The new eating-sounds option replaces food bites with an existing UI thud when disabled, not silence or a universal consumption mute.
  Completing raft 171 now initializes its shared interaction menu (`UI_Draw_64`); the existing `player_interact`/`menu_psynch` routes
  provide Push/Pull/Board without a reload. MirkMap's saved-raft editor does not simulate that live menu or game AP. A separate saved-area
  catch-up caller, `obj_screenfader_Step_0`, changes area 13 revisit replenishment: 1.0.1.0 used the ordinary cave pool (Mirk Runner 11,
  Mirk Mauler 29, Cave Troll 18, Firelouse 27, weights 15:5:5:5) behind the elapsed-time/population repeat gate. In 1.0.1.5, area 13 instead
  makes one weighted Mirk Lurker 45/Deathlob 46 placement call (15:1) per eligible catch-up evaluation, outside that repeat gate. It need
  not be cleared, have positive elapsed days or be below four occupants; a call can fail its placement scan, so this is not a guaranteed
  spawn or daily rate. Area 13 also stops that caller's ordinary cave nature-16 regrowth; other caves keep it. This is distinct from the
  unchanged `manager_area_Alarm_4` early return for area 13: that return never proved that all other replenishment callers were absent.
  Initial spider placement is unchanged, and old saved nonspider inhabitants are not purged. MirkMap reads actual saved occupants and
  nature, not catch-up RNG, and neither replaces a mixed cave population nor adds regrowth/placement simulation. Its Vile Bulb inspection
  note now says returning to area 13 does not replenish those plants under 1.0.1.5 rules; the historical note and other caves remain
  unchanged. This displayed advice keeps 1.0.1.5's rules distinct while retaining 1.0.1.0 shield recognition and the 1.0 underground
  classification; synthetic save/export/edit/undo tests retain VERSION, unknown fields, mixed cave beings and saved nature byte-exact. No
  real 1.0.1.5 gameplay fixture is claimed. All 282 item, 19 nature and 46 being definitions, fonts, generated names and 404 bundled PNGs
  are unchanged. Only the game's Polish flag frame changes; that selector is not map art. The environment-data audit stamp advances without
  changing imagery, attribution or the selected two-segment spider marker. `save_player` changes VERSION to 1.0.1.5 with no grid/field
  migration. The accepted post-publication wiki refresh adds Version 1.0.1.5 to the bundled catalog and re-verifies links and image metadata
  on 29 November 2026; all pictures, attribution and game rules remain unchanged.
- **What 1.0.1.8 changes.** MirkMap recognizes the new save version and the Flint Axe (297): a 1×3, 35-durability one-handed weapon. The
  editor offers it only under 1.0.1.8 and later rules, including sideways pickup where needed; chopping uses its 2.2 tool bonus
  (`databank_Alarm_1`, `scr_items`, `UI_Draw_64`). The game crafts it personally from 2 Twine, 1 Branch (Willow) and 1 Flint (Large), with
  base cost 8 AP and no learning gate. Its effective normalized weight is 0.43, not raw databank weight 1; damage class is Force, attack AP
  6, aggregate damage 1–3 and base price 0.4 silver. MirkMap does not simulate crafting, damage or carry weight. Serpent Fang's base price
  falls from 20 to 12.5 silver (1 gold, 2 silver, 50 copper), but it is not stocked in the trader panel, so that panel's prices are
  unchanged. No general item-price surface is added. The remaining changes are outside modeled behavior: empty Hidden Hollows can return 4
  Twine, 10 Twig (Willow), not Grass, and 2 Branch (Willow); temporary harvest loot no longer supplies nearby crafting requirements;
  container/reference cleanup, stale fire menus, torch particles, tool/Codex scrolling and load camera synchronization are fixed. The game
  recalculates bag contents by item anchor, retaining Clay's Magus Hood's exception. MirkMap already clears serialized item copies by origin
  and leaves weight rebuilding to the game; it adds no deconstruction or ingredient-consumption simulator. Raft travel becomes 1.4 AP
  cardinal/2.0 diagonal and sand penalty 6→2; MirkMap does not estimate travel AP. Its existing hourly weather outlook now follows the
  selected rules: the rain-to-cloud transition changes from `max(.01,.25*(1+rainBalance))` to `max(.02,.275*(1+rainBalance))` in 1.0.1.8,
  with the unchanged clear roll applied only if that transition fails. Historical forecasts keep the old formula; saved weather is
  untouched. Simple Shelters can upgrade weak tree shade; saved terrain remains authoritative. The post-Scaal change rejects team-5
  candidates unconditionally at main-quest stage ≥29 only in eligible `manager_area_Alarm_4` ambient evaluations, not all enemies
  everywhere; initial generation, saved inhabitants and 1.0.1.5's separate spider-cave revisit rules stay intact. Toadkin Shaman's existing
  random treasure is dropped separately from corpse meat; mode 5 cannot roll the 1×3 axe. There are no other old item, nature or being stat
  changes. English item names are regenerated; Spanish/grammar and Deconstruct-label changes add no localization controls. Map environment
  art, the 404 accepted PNGs, attribution, shield gates and selected spider geometry are unchanged. The post-publication wiki refresh adds
  verified Flint Axe and Version 1.0.1.8 links and the axe's cropped inventory picture on 2 December 2026; all 404 earlier bundled PNGs
  remain unchanged. `save_player` writes VERSION 1.0.1.8 with unchanged grid/field schema; synthetic export/edit/undo tests are not a
  claimed real 1.0.1.8 gameplay fixture.
- **What 1.0.2.0 changes.** The existing hourly weather outlook reads optional `MDrainCooldown` and, under 1.0.2.0 rules, blocks the
  cloudy-to-rain roll only if the saved counter is still positive after decrementing through the next hour's turn
  (`scr_basic_useful::player_endturn`). Older rules ignore it; older saves without it default to zero. The game sets 70–220 end-turns
  (9h20–29h20 at eight minutes each) when rain finishes fading to zero, not on every assignment of zero rain; hourly rolls can extend the
  dry interval. MirkMap does not invent an unsaved fade rate or simulate a new random cooldown. The 1.0.1.8 rain-ending odds stay.
  `save_player` writes VERSION 1.0.2.0 and adds seven optional `[X,Y,locked]` arrays: `equipSETS`, `statSETS`, `craftingSETS`, `fireSETS`,
  `campfireSETS`, `journalSETS` and `largeTTSETS`; `load_player` checks each key before restoring it. The editor preserves these fields, the
  cooldown and dynamically saved inventory `locked` state without adding them to older saves or exposing new menu controls. The game's lock
  buttons apply to eligible player inventories/equipment/stats, skip the configured Close-key sweep, and do not lock dragging or prevent the
  direct X close; linked menus inherit the lock. Other stored menus mainly gain position persistence. Raft node guards fix
  missing/non-struct node access without changing 1.4 cardinal/2.0 diagonal AP; MirkMap does not calculate travel AP. More tree-shadow
  samples, faster cursor reevaluation after menu close and the plant-search interactable guard change no saved terrain, loot, yields or
  generation here. UI lock/tooltip art and removal of `ost_final` add no map/entity artwork, ordinary HUD or ending claim. All 283 item
  definitions, 19 nature records, 46 beings, recipes, merchants and existing entity icons remain 1.0.1.8's. Synthetic new save-field
  export/edit/undo tests establish preservation, not a real 1.0.2.0 gameplay fixture. The accepted post-publication catalog refresh adds the
  verified Version 1.0.2.0 link and re-verifies 559 public titles and unchanged image mappings on 3 December 2026.
- **What 1.0.2.5 changes.** Gurb-Gurb (being 26) now sells the existing Lantern (item 110), appended by `scr_menu_related::menu_add` and
  shown in the trade window's size/price order, with base price 3.5 silver and its existing picture. Earlier rules keep his old stock; other
  traders, all 283 item/19 nature/46 being definitions, recipes, loot and world generation are unchanged. `save_player` writes VERSION
  1.0.2.5 with the same schema; the editor retains the optional 1.0.2.0 menu, inventory-lock and rain-cooldown fields. No saved world is
  regenerated or repaired. The remaining changes are outside MirkMap's modeled actions. The default Drop control (D/controller Down)
  transfers the whole hovered carried-inventory item/stack, with no explicit added AP charge; the chosen ground cell may be the player's own
  tile or an ordinary ground-loot pile. Keyboard held repeats are UI-alarm throttled; controller uses a press. Defaults/runtime use
  `DropItem`, but the keyboard display reads `DropItems` and neither new binding row has a writer case, so reliable persisted rebinding is
  not claimed for 1.0.2.5 or 1.0.2.6 (fixed in 1.0.2.7; `scr_startups`, cursor Step, UI Draw, `scr_mapcreations`, `scr_items`). Holding
  Highlight (default Left Shift/controller right shoulder) while burning fuel caps the batch by inventory footprint: area 1–2 → 6 units, 3 →
  4, 4 → 3, 5+ → 2, also limited by stack size. Attempt AP is 1 + 0.4 per additional unit (1–3 AP), not a new success probability; the
  existing player-target torch-lighting path exits before normal fuel-stack consumption. Crawl to Safety relaxes its distance requirement at
  attempt 64 and falls back to the original position at attempt 128; it does not guarantee relocation. Its new 0.01 wellbeing initialization
  is not a hit-point count (`obj_menu_Draw_64`). Explicit-instance nearest-free helpers and the controller `Pad/StrictMove` read fix change
  no world-generation rules. Help arrays add two entries but retain 35 visible Codex categories; seven UI.ini files each add three keys,
  without wholesale translation replacement. All retained art/audio is unchanged; the sole added, unreferenced `spr_soundtrack` graphic
  establishes no new gameplay UI and is not map art. The audited binary SHA256 is
  `F8049A73E598EE0EEA3000D0D5858049D07CC48A0904C8C2E451D66100789488`. These are source-confirmed facts, not gameplay reproductions. The
  accepted post-publication catalog refresh adds the verified Version 1.0.2.5 link and re-verifies 560 public titles and unchanged image
  mappings on 8 December 2026.
- **What 1.0.2.6 changes.** MirkMap recognizes the new save version and keeps 1.0.2.5's rules, including Gurb-Gurb's Lantern. The game fixes
  carried-weight accounting after burning several fuel units, without changing the batch caps or AP cost. It also fixes stacking, splitting,
  transferring and consuming items in Clay's Magus Hood's 3×3 magic pocket: the contents weigh nothing, while the hood's own base weight
  remains 0.6. MirkMap does not calculate carry weight or simulate burning; the editor preserves inventory fields and leaves weight
  reconstruction to the game's loader (`scr_items`, `scr_saveload`, UI Draw). Closing an emptied temporary stash no longer closes another
  inventory through the container's Destroy event (`menu_close`, `obj_container`); this is a runtime menu fix, not a new saved field.
  `save_player` writes VERSION 1.0.2.6 with the same schema, retaining the optional menu, inventory-lock and rain-cooldown fields. Item,
  nature and being definitions, prices, merchant stock, recipes, loot, world generation, all 35 language files and artwork are unchanged.
  The Drop-key rebinding caveat remains in 1.0.2.6, then is fixed in 1.0.2.7. The accepted post-publication catalog refresh adds the
  verified Version 1.0.2.6 link and re-verifies 561 public titles and unchanged image mappings on 9 December 2026.
- **What 1.0.2.7 changes.** Turnip markers and inspection follow the selected version's harvest rules: in both five-stage looks, the base
  yield is now 0, 0, 1, 1, 2 rather than 1, 1, 1, 2, 2. Stages 1 and 2 show no turnips yet, and stage 4 now gives one rather than two. Green
  Fingers still requires a nonempty base harvest. The entire shared Creepy-Crawlies bonus block now requires one too, for plant loot cases
  1067, 63, 1069, 1065, 1064, 1068 and 57; its conditional rolls are unchanged (`scr_items::loot_generate`). MirkMap shows base yields, not
  skill-bonus rolls or a predicted wait for growth. Earlier saves keep their old yields unless Latest is selected. The game also restores
  search/harvest selection beneath ordinary interactables while retaining the status -208 container exception and existing visibility, being
  and AP checks (`obj_player` Step, `scr_smartones::player_interact`). Keyboard and controller Drop Item rebinding now reads and persists
  the singular `DropItem` key (`scr_startups`), fixing the previous caveat without changing default D/controller Down or the drop action.
  These interaction/input actions are not simulated by MirkMap. `save_player` writes VERSION 1.0.2.7 with the same schema; optional fields
  and saved grids remain intact. Databases, merchant stock/prices, world generation, unrelated loot, all 35 language files and artwork are
  unchanged. The accepted post-publication catalog refresh adds the verified Version 1.0.2.7 link and re-verifies 562 public titles and
  unchanged image mappings on 10 December 2026.
- **What 1.0.2.8 changes.** Turnip markers and inspection follow the selected version's base yields: 0, 1, 1, 2, 2 across both five-stage
  looks, rather than 1.0.2.7's 0, 0, 1, 1, 2 or earlier versions' 1, 1, 1, 2, 2 (`scr_items::loot_generate`, case 1067). Stages 2 and 4 now
  give one and two turnips respectively. The game no longer classifies the first-stage tiles 150 and 155 as ordinarily harvestable, but the
  earlier unconditional NatureData 1/3 thorny-ground overrides remain (`scr_tiles_autotiling::tile_is_harvestable`). MirkMap keeps saved
  sprouts visible as unripe, with no turnips yet; it does not simulate cursor selection, harvest/search AP or actions, so these markers are
  not a harvestability predicate and do not override the thorny-ground paths. Growth timing, plant distribution, skill-bonus rolls,
  databases, merchants and world generation are unchanged. The game adds five packaged Turkish language files, a Turkish menu flag and six
  default-font glyphs; that does not translate MirkMap or establish complete Turkish coverage. The flag-frame swap is outside the bundled
  map art. Clay's English dialogue key 216 changes a pronoun, not quest logic or an item. `save_player` writes VERSION 1.0.2.8 with the same
  schema; existing optional fields and saved grids remain intact. The accepted post-publication catalog refresh adds the verified Version
  1.0.2.8 link and re-verifies 563 public titles and unchanged image mappings on 16 December 2026.
- **What 1.0.5.0 changes.** Latest adds the eleven carried items 298–300 and 302–309 with their actual footprints, stack limits and
  condition defaults; older rules keep them out of the editor. They are Simple Cairn, Distinct Cairn, Ancient Energy, Flask of Ancient
  Flames, Time Bender's Brew, Ancient Antidote, Potion of Silt Blood, Poison Arrow IV, Sight of the Scaalmyr, Intact Bat Eye and Salve of
  Wonders. Saved cairns and station 301 **Ancient Brewery** are named on the Camp layer, and Realistic mode uses the extended placed-sprite
  strip. Station 301 has no itemDB entry and is never offered as a portable item. Ihar now offers Steel Buckler, at the existing shared
  four-silver purchase price; other traders and earlier versions keep their stock (`scr_menu_related::menu_add`). Player inspection
  recognizes **Dark Vision**, effect 32, and the optional `darksightTime` added by `save_player`/guarded `load_player`. Turns round up; the
  game subtracts at most one at turn end and removes the effect at zero. Its view-radius floor in darkness is 72 pixels (4.5 tiles), not a
  replacement for brighter light or every visibility rule (`scr_basic_useful::player_get_viewradius`). Other edits preserve the timer and
  unknown fields and do not synthesize it in older saves. **Generation is not unchanged:** only newly generated ruin/ruin-cellar areas 20/21
  can roll a brewery, with probability 0.375 in the branch where the active stage-8 quest is not being handled. That new roll, position
  retries and subsequent encounter rolls change RNG consumption; an active stage-8 quest takes the other branch. Saved areas are not
  retrofitted. A lit brewery offers eight recipes. MirkMap renders saved interiors/stations and landmark distributions; it does not generate
  dungeons or claim old/new seed-output parity (`scr_mapcreations::dungeonlike_areas`). Cairns update an already-existing local-map sprite
  on placement: Simple Cairn requires height at least 0.425, Distinct Cairn has no elevation test. MirkMap shows saved cairns/maps without
  inventing placement, dismantling or marker rebuilding (`scr_smartones::area_map_add_special/area_map_remove_special`). Unmodeled gameplay
  changes include the new recipes/consumable effects, Mirkfang and Giant Mirkfang eye drops (0/1/2 with probabilities 11/18, 5/18, 1/9, not
  uniform), and treasure candidates 0–309 instead of 0–297. Undefined 301, `NONLOOTABLE` and loot-type filters still apply: this does not
  put all new potions into treasure. Startup processing keeps Flask of Fire's weight at 0.35 instead of the previous derived 0.17; seed IDs
  227–234 remain exempt from ingredient-derived weights/prices. MirkMap neither rolls loot nor computes crafting weights or inventory carry
  weight (`scr_items`, `databank_Alarm_1`, `obj_being_Alarm_0`). Ancient Energy adds 40 stamina-boost turns; Time Bender's Brew gains up to
  8 AP under the existing cap and costs 12% wellbeing; the new remedies remove poison, bleeding or burned hit points respectively, not every
  wound. These are not simulated by adding an item in the editor. Controller inventory snapping, the gamepad search prompt, bleed sounds,
  interior load/path recovery and minimized-window camera recovery are game-only changes; matching recovery code is not an in-game
  reproduction. The announced quick-key persistence fix has no new matching code delta against 1.0.2.8. Turkish Bestiary coverage and new
  localized item/effect labels do not translate MirkMap. Item names/metadata and map art are regenerated from this build; the Campfire
  inventory icon belongs to the separate wiki-art refresh.
- **What 1.0.5.1 changes.** Lamp Oil's capacity rises from 150 to 220 units (`databank_Alarm_1`). The viewer's oil gauge, newly added
  bottles, per-item oil edits and **Refuel all** use 220 under Latest and keep 150 under every earlier version's rules. Merely viewing or
  loading a saved bottle does not top it up: 150 saved units become 150/220 under Latest. Merchant purchase prices also change: Lamp Oil
  drops from ten to five silver, and Lantern rises from 3.5 to five; historical prices, stock and display order remain intact. Lantern and
  Masterwork Lantern still hold 100 and 120 fuel turns, and the game's compatible refill action still transfers at most ten units per
  application (`scr_items::items_bonus_apply`); MirkMap's explicit **Refuel all** fills to capacity rather than simulating that action. The
  new persisted `Settings.ini` option `GridSnap`, default off, makes controller inventory snapping optional; the `InventorySnap` label,
  reset-button layout and hover sounds are game UI only. It is not a new `Player.save` field, and MirkMap does not read or edit game
  settings. `save_player` changes only VERSION to 1.0.5.1; Dark Vision and unknown fields remain untouched. The inherited oil-loot upper
  bound rises from 82 to 121 (nearest-even rounding), and treasure price-budget eligibility sees the new prices, but MirkMap does not roll
  loot, compute oil weight or simulate sale-condition values. No item IDs, recipes, names, terrain or generation algorithms change; this is
  not a claim that price-filtered loot draws stay identical. Regenerated item metadata changes only Lamp Oil capacity; names, map art and
  bundled wiki pictures are unchanged by the game patch. The accepted combined post-publication wiki refresh verifies 580 public titles on
  27 December 2026, including both version pages, the new consumables and Ancient Brewery. It bundles cropped icons for the eleven new
  carried items and the version-qualified Campfire replacement; older game rules still exclude the new items. Ancient Brewery remains a
  saved station with game map art, not a portable inventory item.
- **What is 0.8.9.9's in all.** Names, pictures and the other unchanged databank values. 0.8.9.9 also changed a few that MirkMap does not
  show (some foods' AP costs, two battleaxes' patterns, a glove's bonus, how much Wilda wanders), named being 35 a Survivor (0.8.1.5's
  unused "Unwanted Guard") and redrew four tiles (Hinderance 122 and 132, Ruin 23 and 24), which realistic mode draws as 0.8.9.9 does. The
  save formats are otherwise the same: 0.8.9.9 only added keys (`camp`, `campQ` and `isTTon` in `Player.save`, `xscale` on stations and
  containers) that it reads as absent in older saves and that 0.8.1.5 ignores.

## How the guesses work

All rules below were read from the decompiled game (UndertaleModCli, public 1.0.5.1, binary SHA256
`2BD48042216356B70DA6882A9C640FABE82347C1B3222E925F37308CE9086F57`, compared against 1.0.5.0, then 1.0.2.8, 1.0.2.7, 1.0.2.6, 1.0.2.5,
1.0.2.0, 1.0.1.8 and 1.0.1.5, then 1.0.1.0 and 1.0.0.0, which was compared against both 0.9.9.7 and 0.9.6.5, with earlier comparisons
against 0.9.5.6's, 0.9.5.5's, 0.9.5.3's, 0.9.5.0's, 0.9.2.0's, 0.9.1.2's, 0.9.1.0's, 0.9.0.2's, 0.9.0.1's, 0.9.0.0's, 0.8.9.9's and
0.8.1.5's); the entry names are given so they can be re-checked after an update. Where 0.8.1.5's differ, [Game versions](#game-versions)
says how.

Historical save rules remain versioned; the release never regenerates a saved world.

**The world layout is fixed at new game** (`gml_Object_obj_menu_Alarm_8`) and saved in `Player.save`: the grid, and the zones of Bhato
(`rangerCamp`), the Library (`libraryArea`) and Scaal (`riftQuestArea`, the fort mirrored through the centre). The random stream is only
`randomize()`d at startup; `manager_area` draws a `seed` but nothing uses it (the `scr_seeds` helpers have no callers). So no seed can
reproduce a world — the save is the only source.

**Buildings are placed when a zone is first generated** (`gml_Object_manager_area_Alarm_2`). Until you enter the zone, the viewer shades
every spot the rule allows (door tile of the building):

| Landmark        | Rule (x and y alike)                         | Spots                     |
| --------------- | -------------------------------------------- | ------------------------- |
| Bhato's hideout | `gridpos(1280 + irandom_range(-16,16) × 16)` | 1,089, equally likely     |
| Library         | `gridpos(1280 + irandom_range(-16,16) × 32)` | 1,089, equally likely     |
| Scaal's lair    | `gridpos(1280 + irandom_range(-16,16) × 10)` | 441, some twice as likely |

**Gurb-Gurb, Ihar and Wilda's camp are created later** (`gml_Object_manager_area_Alarm_6`, run 20 steps after entering any zone, new or
revisited, including when a save is loaded):

- _Gurb-Gurb's hut_ appears the first time you enter a **Drowned Fen** (a Savage Mirk only if the world has no Drowned Fen, which normal
  generation never produces). It re-rolls a spot until the hut's outline touches a rock, ruin or creature (or a tree near the camera —
  others are deactivated then), so on a generated zone the viewer shades the spots that pass that test.
- _Ihar's shipwreck_ is tried each time you enter a **Broken Fen** until it succeeds: up to 1,280 random spots with land at the spot, water
  just west of it, sand above it and land 8 tiles east. For a Broken Fen you have seen, the viewer runs that exact test on the saved tiles,
  giving the valid spots and the per-visit chance `1 − (1 − p)^1280`. For unseen ones it assumes 99% (the one generated Broken Fen sampled
  had 138 valid spots: 99.998%).
- _The Survivors' camp_ (`camp` in `Player.save`, absent and so false in saves from before 0.8.9.9) appears the first time you enter a
  **Savage Mirk**, explored before or not: Grand Mother's hut with two campfires, two more huts, Wilda and three Survivors. The hut stands
  at `centerpos(irandom_range(512, 2048))` less 8 across and 40 down, so at least 32 tiles from every edge; rifts within 20 tiles die. The
  game re-rolls the spot only while the rift nearest it and the player are both within 320 of `manager_area` rather than of the spot, so the
  viewer shades every spot the rule allows. Its ladder stays locked until Wilda trusts you, you may not build within 420 of the hut, and
  nothing spawns within 256 of it (`spot_is_private`); once Wilda has asked for her head, The Terror may spawn elsewhere in that Savage Mirk
  at night (`manager_area` Alarm_4).

The zone percentages assume you head for a random candidate zone each time (one that failed can be picked again): each zone's share is its
per-visit chance divided by the sum of all of them (equal shares for Gurb-Gurb and the camp). If you are standing in a candidate zone,
loading the save tries there first.

**Tree liveliness and harvest cost** (`src/chop.ts`). Each saved tree part has a life value from 1 to 0 that drops as it grows (`tree_grow`
in `gml_GlobalScript_scr_nature`); below `global.NATDEAD` = 0.33 (`gml_Room_rm_int_Create`) it loses its leaves and stops growing. The trunk
is the root part. The harvest menu (`gml_Object_UI_Draw_64`) shows freshness `round(4 − 4 × life)` (Very Fresh … Dead) and charges
`24 × size ÷ (round(max(0.1, 1 − life) × 10) × 0.5)` AP, so a dead trunk costs a tenth of a living one. Trunks are then multiplied by
`1.33 + size` (Elderwort uses `8 × size` for its stem and `4 × size` for branches instead). The cost is capped at 32, multiplied by 1.2 for
Cypress and 2 for Trollgnarl, divided by the tool's `chopMod` (`gml_Object_databank_Alarm_1`; e.g. Iron Hand Axe 3, Steel Felling Axe 4.2,
0.9.1.0's Flint Dagger 1.2, 1.0.1.8's Flint Axe 2.2, bare hands 1), and rounded to 0.2 AP (at least 0.2). A felled trunk drops
`ceil(size × trunk sprite height ÷ 16) + 1` logs, or branches when its size is under 0.2 (`gml_Object_obj_tree_Step_0`). The wood is wet by
`life − 0.5`, so dead wood is dry.

**Gatherables** (`src/gather.ts`). They are tiles of the saved `Hinderance` layer, which `tile_is_harvestable`
(`gml_GlobalScript_scr_tiles_autotiling`) and `tile_to_enum` (`gml_GlobalScript_scr_tiles_finders`) read: 147 Calmia, 148 Vile Bulb, 150–159
Turnip and 170–179 Watercress (two looks of five growth stages each), 160–164 Cranberry, the flowering lilypads 73–74 and 78–79, and bird
nests, 146 full and 145 searched; ferns are 80–89. Harvesting rolls `loot_generate` (`gml_GlobalScript_scr_items`): Calmia Root 1–3, Vile
Bulbs 1–2, Turnips 0, 1, 1, 2, 2 across stages 1–5 since 1.0.2.8 (1.0.2.7: 0, 0, 1, 1, 2; before: 1, 1, 1, 2, 2), Cranberries `(n, 2n)` with
n = 2, 3 or 4 from stage 3 (none before), Watercress `(n, round(1.5n))` with n = stage (rounded half to even), Plant Fiber `(n, 2n)` with n
= the fern's stage, one or two Water Lilies at stages 4 and 5, and from a nest 1–7 Feathers with a 40% chance of 1–3 Eggs. Ranges are
`loot_amountchances(a, b)`, which since 0.8.9.9 picks one of `a…a`, `a…a+1`, …, `a…b` (`b` raised to `a` when smaller), so `a` to `b` with
low counts likelier (before, `a` to `a+b−1`); Green Fingers adds one with a chance only when the base harvest is nonempty. Since 1.0.2.7,
the shared Creepy-Crawlies bonus-insect rolls also require a nonempty base harvest; their chances and conditional replacements are
unchanged. These skill bonuses are not included in MirkMap's base amounts. Since 1.0.2.8, turnip sprouts 150/155 fail ordinary
`tile_is_harvestable`; earlier NatureData 1/3 overrides still return true. Map markers show saved plants, including unripe ones, rather than
simulating this action predicate or search costs. Picking everything clears the tile; leaving some sets `LootData` 99 and saves the rest to
`LOOT-x_y.save` (`gml_GlobalScript_scr_menu_related`). Emptying a nest turns it into 145 with `LootData` 4–12, days that count down each
midnight and by the days you were away, after which it refills (`gml_Object_manager_area_Step_0`). New zones other than the Rift Mire get
8–32 Calmia, 5–13 Turnips and 10–26 Cranberry plants spread into patches, by area type, and every new zone up to 320 fern patches of 8–64
steps each (64 in the Rift Mire, 196 in the Withered Mire) (`gml_Object_manager_area_Alarm_2`); on each return two Calmia sprout outdoors
(again not in the Rift Mire), and one Vile Bulb in a cave, per day or part of a day you were away (`gml_Object_obj_screenfader_Step_0`).
From 1.0.1.5, that revisit replenishment excludes area 13 (spider caves); earlier versions and other caves retain it. Inspection advice
follows the selected rules and saved area type, without changing saved plants. Plants grow and spread with every turn's growth ticks
(`nature_grow` in `gml_GlobalScript_scr_nature`).

**Hit-point grids** (`src/health.ts`). `Player.save` and each being in `Beings.save` store `hpgrid` and `statusgrid` row by row. In
`hpgrid`, −4 is no hit point, −1 burned (fire destroyed it; it cannot heal until treated), 0 lost, 1 healthy and 2–4 healthy under 1–3 armor
layers (`attack_lands` in `gml_GlobalScript_scr_basic_useful`, `hpcell_draw` in `gml_GlobalScript_scr_gui_general`). Each `statusgrid` cell
lists stacks: 2 is poison, 10–13 bleeding that spreads up, right, down or left once the hit point is lost, 23 stunned; the other values are
hit and miss flashes that fade within a second and are ignored.

**Creature stats and fresh hit points** (`src/bestiary.ts`). The numbers are `global.beingDB` (`gml_Object_databank_Alarm_3`), shown as the
examine card shows them (case 11 in `gml_Object_UI_Draw_64`): reach, movement and hostile distance in whole tiles, and a ranged attack only
when `rangedDist > 0`. Since 0.9.2.0, `being_blocks_attack` checks the being's `blockChance` before applying an attack, including
projectiles; older rules give non-player beings zero block. Toadkin gains 10% block only in 0.9.5.0; the new Shaman has 15%. Scaalmyr
Warrior's dodge is 10% since 0.9.2.0, 12% before. A pattern cell `a.b` deals `a` to `b` damage (`floor` and `round(frac × 10)`, as
`attack_draw` in `gml_GlobalScript_scr_gui_general` prints it), and the total adds up every cell as the databank does. A being shoots only
when you are out of its melee reach, within range and in its line of sight; on Hard (`myDiff` 3 in `Player.save`) it aims one intelligence
level better, up to Highest; Sharp blows and High or better intelligence may land the pattern turned by quarter turns
(`gml_Object_manager_area_Step_0`, `being_get_attack_xy` in `gml_GlobalScript_scr_ai_related`). Each turn a being sees a target within its
hostile distance it turns on it with its hostility chance; teams 0 (the NPCs and the Dead Unwanted) and 10 (Wilda, her Survivors and Grand
Mother) never pick you (`being_get_target`), and from main quest stage 27 Captain Eir and Magus Clay turn on each other. A fresh being's
grid (`being_initiate` in `gml_GlobalScript_scr_basic_useful`) starts as all healthy hit points with the species' holes and extra layers
(Sceetler, Deathfly, Nightmare, Toadkin, Scaal by distance from its centre, Mirk Mauler, Wilda, Survivor, the Mirkfangs, the Shaman's
armored cross, the Snail's four armored cells, and the Matriarch's and The Terror's armored bodies), then its `armor` is laid one layer at a
time, row by row, on hit points with fewer than 3 layers (Magus Clay's 49 since 0.9.0.1); every unhurt being in the sampled saves matches it
cell for cell. The damage-class effects paraphrase `[TTgen]` in `UI.ini`, `attack_lands` and `attack_aftermath`: since 0.8.9.9 Blunt blows
stun 10% of the time, not 12%, and Leeching (the Mirkfangs') heals the attacker a hit point for each it destroys, poison included. A Giant
Mirkfang that spawns may turn out a Mirkfang Matriarch (4%), and Mirkfangs come out at night, and by day in caves.

**Merchants' wares** (`src/merchants.ts`). Every time you open a trade window the game stocks it afresh with one new, full-condition item of
each ware (`menu_add` in `gml_GlobalScript_scr_menu_related`), so wares never run out, then sorts them with `inventory_sort`
(`gml_GlobalScript_scr_basic_useful`): larger items first (width × height × 1,000), then cheaper ones, with arrows, medicine, camp gear,
repair kits, lamp oil and torches pushed back by their type. Commander Tain's Map Ledgers skip the sort. Equal ranks (Ihar's three 30-silver
two-handers) keep the stock order here; the game breaks such ties by grid position. Prices are the item database's, in silver
(`gml_Object_databank_Alarm_1`: a copper coin is 0.01, a silver 1 and a gold 10). The trade window (`gml_Object_UI_Draw_64`) charges exactly
that, with no markup, and pays the same price for your goods scaled by condition (`item_get_price` in `gml_GlobalScript_scr_items`:
durability left, at least 10%, except for coins and gems since 0.9.1.0, or fuel left for light sources, at least 25%); quest items cannot be
sold. Coins count at face value (before 0.9.1.0 a coin worn by lying in a container outside counted for less), the trade goes through once
your goods cover the cost, and the difference comes back in coins. When each merchant offers **Trade** comes from the NPC dialogue options
in `gml_Object_UI_Draw_64`: most in their everyday conversation, Viend only from main-quest stage 27, once Clay has fled the fort, and Grand
Mother only once Wilda trusts you, since her hut is locked until then. Grand Mother adds the Magus' Shard from main quest stage 30.

**Wellbeing per turn** (`src/player.ts`). The circle bar (`gml_Object_UI_Draw_64`) shows `haelth` as wellbeing and `focus`, `energy`
(Stamina), `hunger` (Satiation) and `warmth` as percentages. `player_get_stat_changes` in `gml_GlobalScript_scr_basic_useful` scores each
stat against the thresholds in `gml_Room_rm_int_Create`: satiation, focus and stamina add 0.5%, 0.2% and 0.2% at 50% or more, and below 20%
take up to 1.5%, 0.5% and 0.5% (in proportion to how far below, the most at 0%; satiation was 1% before 0.9.5.0); warmth costs nothing from
40% to 60% and up to 3% towards 0% or 100%. Since 0.9.5.0, the satiation and temperature penalties are multiplied by
`1 - floor(rank/3)*0.15` for Slow Metabolism (`survivorSkills[1]`) and Body Warmth (`survivorSkills[3]`), respectively, before rounding to
0.1%. Missing relevant saved ranks make the effect/net change unavailable while the saved bars remain visible and editable. Older rules
ignore those ranks. `player_get_combined_wellbeing` adds 1% each while warm to the core (`warmthTime`) and well rested (`restedTime`), takes
1–3% for sickness I–III while `sickTime` lasts and 1% or 2% when very or extremely overburdened (aeList 25 or 26). The end of a turn adds
the sum to wellbeing, which stays between 0 and 100% (`gml_Object_obj_player_Step_1`); at 33% or less and falling the game flags it as
dangerously low (`gml_Object_obj_player_Step_0`). Temperature words are `temperature_get_label` (`gml_GlobalScript_scr_map_and_weather`). XP
to the next level is `xp_to_lvl`: ⌊28 × 1.2^level ÷ 5⌋ × 5, up to level 60, with a new hit point every third level
(`gml_Object_obj_player_Step_1`). Conditions are the saved `aeList`, indices into `UI.ini` [AEs], given short names here; sickness I–III,
warm to the core, well fed, well rested and stamina boost show the turns left on their saved timers, as their icons do
(`gml_Object_UI_Draw_64`). The coin roll-up counts every coin in your equipment and bags; **Minimum coins** converts by value as
`item_draw_cost` (`gml_GlobalScript_scr_items`) splits a price: 1 gold = 10 silver = 1,000 copper.

**Time and weather** (`src/weather.ts`). `manager_day` holds one clock and one sky for the whole world; `Player.save` stores them as
`MDminute`, `MDday`, `MDtemperature`, `MDweather`, `MDcloud`, `MDrain`, `MDrainBalance` and optional `MDrainCooldown` since 1.0.2.0
(`gml_GlobalScript_scr_saveload`), with no zone of their own. Every turn `player_endturn` (`gml_GlobalScript_scr_basic_useful`) adds 8
minutes; a new game starts at 07:00 (`gml_Object_manager_day_Create_0`), and at hour 24 `gml_Object_manager_day_Step_0` sets the minute to 0
and starts a new day, dropping day 1's leftover 4 minutes, so from day 2 every minute is a multiple of 8. The labels are the dial tooltip's
(`gml_Object_UI_Draw_64`, `UI.ini [Time]`): Dawn from 04:00, Sunrise 06:00, Morning 08:00, Midday 11:00, Afternoon 14:00, Sunset 17:00, Dusk
20:00 and Night 22:00, or _Unknown Time_ in `area_is_dungeonlike` areas. Its countdown is to Dusk from 06:00 to 20:00 and to Sunrise
otherwise; the game rounds minutes ÷ 8 down, so on day 1 it reads one turn short, and the viewer counts the turns it really takes. "Sleep
until Sunrise" is offered from 20:00 to 06:00 (`gml_GlobalScript_scr_menu_related`). `localWeather` is 0 clear, 1 cloudy or 2 rain, with
`cloudPower` 1 while cloudy or raining. Each turn the rain balance rises by 1/180 while `rainPower > 0` and falls by 1/360 otherwise, within
−1…1, so it settles where about a third of turns are rainy. Only when the hour ticks over may the weather change, with `b` that balance:
Clear turns Cloudy with max(2%, 12% × (1 − b)); Cloudy clears with max(2%, 10% × (1 + b)), else rain starts with max(2%, 30% × (1 − b)) at a
strength of 0.08–1 (never while `daysAlive` is under 2 on Easy or Medium, or under 1.0.2.0 rules while the saved cooldown remains positive
after that turn's decrement); Rain eases back to Cloudy with max(2%, 27.5% × (1 + b)) under 1.0.1.8 and later rules, or max(1%, 25% × (1 +
b)) under earlier rules, else clears at once with max(1%, 5% × (1 + b)), else its strength drifts by up to ±0.1. Leaving Rain fades the rain
out over a few turns (`rainFadePower`, which is not saved: a save made mid-fade keeps that drizzle until the weather next changes). The odds
shown use the balance as it will be at that hour's turn. Rain is called light up to 0.2 (the soft rain sound) and heavy from 0.725 (the
largest splashes, `gml_Object_manager_day_Step_0`). Rain only wets you, and your containers' contents, in `area_is_outside` areas
(`player_rained_upon`, `gml_Object_obj_container_Alarm_1`; `gml_GlobalScript_scr_map_and_weather`); the temperature word is
`temperature_get_label` on `MDtemperature`, and the thermometer's colour is the game's frame `floor(6.99 × temperature)`; underground the
air is always 0.35, Cold (`player_gets_all_wet`). Spider cave area 13 joins `area_is_dungeonlike` only in public 1.0; 0.9.6.5 and 0.9.9.7
rules retain sheltered exposure. The viewer's explanatory note follows the selected rules without replacing saved time, weather, warmth or
wetness.

**Armor and equipment** (`src/armor.ts`). `Player.save` lists the 16 equipment slots of `myEquips` in order (two weapon sets of main and off
hand, then helmet, hood, shirt, vest, backpack, belt, pants, leg armor, gloves, cloak, socks and footwear;
`gml_Object_obj_player_Create_0`), with `actives` naming the weapon set in hand. A two-handed melee weapon is saved in its off-hand slot as
well and the loader skips that copy, so the viewer drops it too. `player_update_gearstats` (`gml_GlobalScript_scr_basic_useful`) adds up the
`armor` of every slot's item, both weapon sets included, each scaled by durability left and rounded to 0.01 (`item_durfix_value` in
`gml_GlobalScript_scr_items`), and rounds the total to 0.1: the **Total Armor** of the equipment screen. When combat starts,
`player_real_combat_check` gives `min(floor(totalArmor), being_get_armor_max)` armor points to distribute, the cap being 3 layers on each
living hit point (`gml_GlobalScript_scr_ai_related`); when it ends, the layers are removed. Armor values and maximum durability are the item
database's (`gml_Object_databank_Alarm_1`). Blocking is separate: `player_get_block` checks only the active off-hand shield, adds its base
`blockChance` (zero before 0.9.2.0) to Fighter skill 4 (`fighterSkills[4]`) times 0.025, and gives zero without a shield. Iron Shield, Steel
Buckler and Wooden Shield only satisfy `item_is_shield` since 1.0.1.0, so their effective block is zero in earlier versions. The Intact
Snail Shell (since 0.9.5.0) gives 1.6 armor at durability 16, 9% base block, and restores 0.3 durability per turn only in the active off
hand. The game now suppresses Add Armor below one total armor; the viewer already shows zero points in that case.

**Item condition** (`src/condition.ts`). An item's tooltip (`item_draw_info` in `gml_GlobalScript_scr_items`) shows its saved `durability`
out of the item database's `durabilityMax` when that is over 1 (the orbs' 30 since 0.9.0.1), except on materials, coins, gems and quest
items (types 14, 25 and 26): as _Portions left_ for food, medicine and remedies (types 19, 20 and 13; only the Loaf of Bread has more than
one), as _Oil left_ for Lamp Oil, else as _Durability_. A new item starts full (the `item` constructor), and one not saved counts as full.
Torches and lanterns (`item_is_lightsource`) also keep `burnTimeLeft`, the turns they burn while lit, which starts at the database's
`burnTime`; a Lamp Oil flask pours up to 10 of its oil into a lantern at a time (`items_bonus_apply`). `wet` runs from 0 to 1 and shows when
above 0, to 0.1% (`textf_floatpercent`). Only items with a `waterproof` value ever get wet: worn gear in the rain, what a worn bag or a
chest holds (`wet_inventory`, `gml_Object_obj_container_Alarm_1`), and wood from a tree, wet by its trunk's life above 0.5
(`gml_Object_obj_tree_Step_0`).

**Where you are** (`src/estimate.ts`). You are drawn as a head-and-shoulders pictogram filled with your character's hair colour (`hairBlend`
in `Player.save`), outlined dark or light by its perceived lightness, on the world grid and on the zone or interior map. The game offers
border travel at x ≤ 16, x ≥ 2544, y ≤ 48 or y ≥ 2512 (`gml_Object_UI_Draw_64`) and saves when you click it; you arrive at x = 8 / 2552 at
the same y, or at the same x with y = 56 / 2552 (`sendX`/`sendY` there plus `manager_area` Alarm_2's +16). Using an entrance (targetAction 4
in `gml_Object_obj_player_Step_0`) saves too, then `obj_screenfader` Step_0 places you at its `transPoint` 3–4 inside; a way out returns you
to the entrance's interaction point, 16 below. The save the game makes on arriving in a newly generated area (`manager_area` Alarm_2) is
recognised and not read as another departure; since 0.8.9.9 first entering a quest room (Alarm_3) no longer saves, so a save on a quest
room's arrival spot reads as arriving when 0.8.1.5 wrote it and as leaving when 0.8.9.9 did.

## What the zone map shows

The base is the game's own map (land, water, slopes, big boulders; drawn when the zone was generated, so later changes such as the hut are
overlays). Markers come from the zone folder: `Solids.save` (buildings, entrances with their `transPoint`, boulders and ruins with real
sprite bounds), `Beings.save`, `Containers.save`, `Stations.save` (camp items, and rafts: a finished raft is station 171, a Raft Base 170),
`Interactables.save` (rifts), `Trees.save` (loaded only when trees, brambles or rift vines are switched on), `NatureData.tmap` for thorny
ground, `Hinderance.tmap` and `LootData.tmap` for gatherables (loaded only when one is switched on, in interiors too; `Hinderance.tmap`
alone for the fern overlay) and `Water1.tmap` / `Ygrid.save` for the water overlay. The raft you stand on is not in `Stations.save`: saving
marks it `destroyOnSave` and sets `ensureRaft` in `Player.save`, and loading makes it under you again (`player_raft_ensure`), so the map
draws it where you were saved. Since 0.8.9.9 stations and containers save `xscale`, flipped when you flipped them as you placed them, and
the realistic map draws them so. Interiors (`[ x,y,ex,ey ]` folders, `RW1`–`RW3` for Scaal's depths) are linked to the entrance whose door
is at `ex,ey` and drawn from their `Data`/`Lower`/`OnLower`/`Water1` layers. A Magus realm (`MagusRealm`) has no zone in its name and no
door: the portal that leads there closes once you are back, so the map places the realm where its portal opened, in your zone while you are
inside it, and afterwards only when its way out names a zone type that one zone alone has.

## Development

Needs only [Deno](https://deno.com) 2.x; there are no dependencies. See [CONTRIBUTING.md](CONTRIBUTING.md) for the standards, the checks
every pull request must pass and how merging works.

```powershell
deno task dev      # http://127.0.0.1:8123 — also serves ../Saves read-only, so /?dev=<Character>&zone=C2 loads one
                   # /edit/?dev=<Character> copies that save into the browser's private storage and edits the copy (&fresh starts over)
deno task test     # unit tests, plus checks against real saves in ../Saves (or $env:MIRKLURK_SAVES) when present
deno task check    # type-check
deno task fmt      # format (deno task lint lints)
deno task coverage # tests with coverage; fails below the thresholds in deno.json
deno task ci       # what CI runs: format check, lint, type-check, coverage and build
deno task build    # dist/: index.html and edit/index.html with hashed app.*.js, edit.*.js, style.*.css and editor.*.css, art, manifest.webmanifest, icons/ and sw.js
deno task icons    # regenerate icons/ (favicon.svg, favicon-32.png, app icons) from the pixel art in tools/icons.ts
deno task wiki     # refresh src/wikidata.json and the bundled pictures (assets/wiki/, src/wikiart.json) from the public wiki; no saves or game data are sent
```

To exercise sharing locally, set `$env:ENABLE_UPLOADS = "true"` before `deno task dev`. Uploads are stored in the ignored `.uploads/`
directory, never in `dist/`. The dev server otherwise leaves uploads disabled. It serves no service worker, so every reload is fresh; to try
offline use, run the built `dist/` (for example with `docker compose`, below).

The icons are pixel art drawn from the game's own "Map of area" item and the colours of the Mirklurk logo: a folded parchment map with green
land, the logo's purple outline and an amber waypoint. `tools/icons.ts` holds them as text rows and writes the SVG favicon and every PNG
size deterministically, without dependencies.

`src/gamedata.ts` holds the game's names, the journal's text and sprite bounds. After a game update, regenerate it:

```powershell
$env:MIRKLURK_META_OUT = "$env:TEMP\mirklurk-meta"
& "C:\Program Files (x86)\UTMT_CLI\UndertaleModCli.exe" load "..\data.win" -s tools\dump_meta.csx
deno run -R -W --allow-run tools/gamedata.ts ".." "$env:TEMP\mirklurk-meta"
```

Then re-check the rules above in the decompiled entries (`UndertaleModCli dump ..\data.win -c UMT_DUMP_ALL`). The save editor's item table
`src/itemdata.ts` comes from the same decompiled entries:

```powershell
deno run -R -W --allow-run tools/itemdata.ts "<decompiled CodeEntries folder>"
```

To regenerate the permitted map art, run from this repository's root:

```powershell
& "C:\Program Files (x86)\UTMT_CLI\UndertaleModCli.exe" load "D:\SteamLibrary\steamapps\common\Mirklurk Every Step Matters\data.win" -s tools\dump_art.csx
```

This reads the game without modifying it and writes only selected environment sprite strips, visual tilesets and layer metadata to
`assets/game/` and `src/artdata.json`. Images have content-hashed filenames; the build includes them in `dist/assets/game/`. No game
executables, decompiled code, full texture pages, audio or save files are shipped. Builds copy only images referenced by the manifest, so
obsolete hashes from earlier exports are not shipped. Set `MIRKLURK_SAVES` to the installed game's `Saves` directory when using
`deno task dev` from a worktree.

## Deploying

`dist/` remains a standalone static viewer without sharing. The default Docker image (`web` target) builds it with Deno and serves it with
unprivileged nginx (the `nginx/nginx-unprivileged` stable branch; `tools/smoke.sh` enforces a minimum patched version) on port 8080 over
IPv4 and IPv6 (`deploy/nginx.conf`: strict Content-Security-Policy, which allows only same-origin manifests and service workers, immutable
caching for hashed assets, `/healthz`). `index.html`, `sw.js`, `manifest.webmanifest` (served as `application/manifest+json`) and `icons/`
revalidate on every request, so a release reaches installed apps on their next visit. It runs with a read-only root filesystem, only `/tmp`
writable and no capabilities. HSTS and TLS are left to the reverse proxy.

Sharing adds a second service built from the Dockerfile's **`uploads` target**, on private port **8081**, with a persistent volume at
**`/data`** owned by the image's `deno` user. `compose.yaml` is a complete local example. The web container forwards `/api/` to
`uploads:8081` using Docker DNS; without that service only sharing is unavailable. The upload container needs no outbound network access,
serves no public directory listing, and should never have a published host port. Use one upload-service instance per data volume; the
atomic-file store and quota lock are intentionally single-process, not a distributed database. Do not back up save payloads if the 30-day
retention promise must include backups. Upgrading from the seven-day sharing format deletes its old uploads on startup.

**Homeserver wiring is required for sharing.** Keep the existing web service, add the upload-target service and volume on a private network,
and give that service the network alias `uploads`. `TRUST_UPLOAD_PROXY=true` accepts `X-Upload-IP` from the web container, which always
overwrites that header. Only enable it on a network where callers cannot bypass that web container.

When nginx is behind the homeserver's TLS reverse proxy, configure nginx's real-IP module to trust **only that proxy's exact address or
dedicated subnet**, for example in the nginx `server` block:

```nginx
set_real_ip_from 172.30.0.2; # Replace with the actual, trusted reverse proxy address.
real_ip_header X-Forwarded-For;
real_ip_recursive on;
```

The TLS proxy must overwrite or correctly append the actual client IP, not trust arbitrary client-supplied forwarding headers. Never use
`set_real_ip_from 0.0.0.0/0`. Without this configuration all visitors behind the proxy share one per-network quota (safe but restrictive).
Verify two distinct external client IPs are accounted separately before enabling public uploads. API access logs are disabled in the bundled
nginx. Library and share keys are sent in `Authorization` headers, never in API URLs; do not log request headers in upstream proxies. The
default CSP now permits same-origin API connections only. Keep a disk quota on the volume and the example CPU/memory limits.

The homeserver (`dantebarbieri/homeserver`, service `mirklurk-map`) builds this repository from a pinned commit on `main`, so a release is:
push to `main`, wait for CI (`.github/workflows/ci.yml`: tests, then `tools/smoke.sh`, which builds the image and checks that contract),
then bump the pinned commit in the homeserver. Keep pinned commits on `main`, never rewrite them, and keep CI green: the server's nightly
update builds every service and stops at the first failure.

For a local check where Docker is available: `docker compose up --build -d` (http://127.0.0.1:8098) or `bash tools/smoke.sh`. The build
context is an allowlist (`.dockerignore`), so game files and saves cannot end up in the image.

Unofficial fan tool. Mirklurk and the game art are by Edym Pixels. Selected game art, including the pictures of creatures, NPCs, items and
quest buildings taken from mirklurk.wiki and the MirkMap icons drawn from the "Map of area" item and the logo's colours, and the journal's
text are used on this site with the developer's permission; they remain the developer's copyrighted material and are not relicensed as part
of the viewer's source code.
