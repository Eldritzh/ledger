# Into the Deep

Everything that happens below the stream: the long **Delve**, the quick **Descend**, the **raids** the whole chat swears into, the **Great Old Ones** when the stars are right, and the horrors on **the Miskatonic's Wanted**. What each one is, how it plays, and every tool, relic and piece of gear you can carry down. Some things down there are left for you to find. They're not on this page.

## How it fits together
All of it runs on the same things: **Madness** you stake, **Pacts** for boons, and the **materials** the dark drops, which the Gibbering Forge in Discord turns into tools, lures, keys, Wards and gear. What you win in one place helps in the next: a Descend drops the materials for a lure, the lure steers your next Delve, the Delve's Gatekeeper gives you the Sigil for better gear.

| | Who | How long | You risk | You can win |
|---|---|---|---|---|
| **The Delve** | you | a run that lasts between messages, as long as you dare | your stake and everything you found | Madness, materials, curios, Delver Rank |
| **Descend** | you | one fight | your stake | Madness and materials |
| **Raids** | everyone who swears in | one minute to join, one fight | your oath | Madness and materials |
| **The Stars Are Right** | the whole chat | about fifteen minutes | nothing | Madness, Ichor, Eldritch Pacts and Wards |
| **The Wanted** | the whole chat | a bounty filled over time, then one hunt | what you put on the bounty | XP, Madness, spoils, a Ward |

Everything here works in stream chat on Twitch and YouTube. The Delve and Descend also work in the Discord **#descent** channel, even while the stream is offline: it's the same run and the same satchel.

## The Delve
A run into the dark that lasts. Start with a stake, then **push** deeper five depths at a time and **surface** before the dark gets you. Each push is three rooms. The deeper you are, the harder the fights and the richer the chests.

- `!delve shallow 500` starts a run on the Shallows with 500 Madness. The dark takes 5% at the entrance.
- `!push` goes five depths deeper. It costs 1 **Lantern Oil**; you hold up to 8, and one comes back every 30 minutes.
- `!surface` climbs out with your stake and everything you found. `!delve` shows your run.
- **Three wounds and you fall.** The dark keeps your stake and your haul, and a fifth of it stays where you fell as a pack for the next delver to find.
- **Waystones**: every 10 depths you reach is yours forever. `!delve deep 2000 from 40` starts straight there.
- **The Bottom** waits at depth 100 on every ladder. Beat its lord and your haul is doubled.

### The ladders
There are three, and each opens when you reach depth 50 on the one before.

| Ladder | Opens | Fights won (depth 1 → 100) | Treasure (of what you carry) |
|---|---|---|---|
| **The Shallows** | always | 85% → 65% | 1% → 8% |
| **The Deep** | after depth 50 on the Shallows | 80% → 55% | 2.5% → 14% |
| **The Abyss** | after depth 50 on the Deep | 75% → 45% | 3.5% → 20% |

### The rooms
**Monsters** to fight (you win more often with a good weapon, a boon or rank), **traps** that cost a wound unless a Torch spots them, **treasure** chests (some locked), **dead ends** that need a Rope, **quiet rooms**, and now and then something **special**: a shrine that heals a wound for a tenth of your haul, or the Merchant from Leng's lost cart.

### Boons and spells
- `!push boon` spends 1 Pact on a boon for that push: **Steady**, **Greed**, **Aegis**, **Pathfinder** or **Second Wind**. It may also turn your weapon legendary or Golden for the rest of the run. A forge **Charm** names the boon instead: `!push charm:aegis`. `!delve boons` explains them.
- `!cast <spell> @user` casts on someone else in the Delve, for Pacts and Void Dust: the Hand takes a wound (never the last), Dim the Lantern steals oil, the Yellow Sign darkens their next push, Tsathoggua's Slumber heals one of their wounds, the Veil spares their next lost fight. `!cast @user` is a wild cast for 1 Pact: it might help them, it might hit you.

### Lures
Bring a lure (`!delve shallow 500 lure:grave`) and you meet mostly that family, find more of its materials, and its lord waits at the Bottom. Lures are forged from eight of a family's commons, or three lure fragments.

### The Gatekeepers and the branches
- At depth 50 every ladder has a **Gatekeeper**. Beat it for a **Gatekeeper's Sigil** and a lot of XP, or pay 1 oil to sneak past (`!delve around`) with nothing.
- Now and then a **Crack in the World** opens in the Deep or the Abyss: `!delve branch` takes it into thirty depths of the **Underworld**, the **Sunken Halls of Y'ha-nthlei** or the **Plateau of Leng**, with their own enemies, materials, curios and a boss at the end (the haul counts half again). Each wants its own tool, below. Leng only opens through a Dreamland quest that reaches it.

### Delver Rank
Every run earns Delve XP: more per push the deeper the ladder, and a big share for the depth you reach when you surface alive (if you fall, the dark keeps half of it). Subscribers and members earn a little more, and a happy hour multiplies it. Each rank gives a little more luck in every fight, and every four ranks you pick a **perk** (`!delve perk`, `!delve perk about <name>` says what one does); `!delve respec` gives them all back for an Eldritch Pact. Beware the toad: while nobody has fed **Tsathoggua** this stream, he licks a tenth of the XP off every surfacing.

| Perk | From Delver Rank | What it does |
|---|---|---|
| **Deft Fingers** | 5 | 20% chance a Lockpick survives the chest |
| **Lamplighter** | 5 | +1 max Lantern Oil |
| **Light Step** | 5 | traps cost no wound 25% of the time |
| **Scavenger** | 5 | +1 common material when you surface alive |
| **Torchbearer** | 5 | 20% chance a Torch isn't used up |
| **Angler's Kin** | 10 | surfacing alive, 15% chance of a bait for the waters |
| **Cache Sense** | 10 | you find fallen packs twice as far ahead |
| **Field Medic** | 10 | Salves heal 1 extra wound 25% of the time |
| **Lantern-Keeper** | 10 | Lantern Oil comes back a third faster |
| **Ropewise** | 10 | 20% chance a dead end doesn't use up the Rope |
| **Cult Initiate** | 15 | +5% haul when you surface, while you belong to a cult |
| **Grave Robber** | 15 | fallen packs you find hold 25% more Madness |
| **Shrine-Kneeler** | 15 | shrines heal 1 extra wound |
| **Waywise** | 15 | waystone starts cost 1 less oil (min 1) |
| **Bonebreaker** | 20 | +3 odds against bosses (the Gatekeeper, Lords, a branch's end) |
| **Curio Hunter** | 20 | curio drops x1.5 |
| **Deep Lungs** | 20 | Gill-Draughts last 2 pushes longer |
| **Tinkerer** | 20 | gear loses durability 25% less often |
| **Hardy** | 25 | a 4th wound slot |
| **Tsathoggua's Indifference** | 25 | Tsathoggua's XP tax on you is halved |
| **Sure-Footed** | 30 | 15% chance a lost fight costs no wound |
| **Last Breath** | 35 | once per run, a death becomes a forced surface at half haul |
| **Hoarder** | 40 | a death keeps 25% of the haul, even without a Waystone Shard |
| **Long Memory** | 45 | a death costs half as much XP |
| **Kadath-Walker** | 50 | bosses at the Bottom and a branch's end drop one more boss material |

### Delve Dares
Every Monday three **Dares** are drawn: an easy one, a middling one and a hard one, like *surface with twice your stake* or *win five fights in one run*. Meet one when a run ends and it pays once that week. `!delve dares` shows them.

## Descend
One fight, alone. `!descend 500 deep` stakes 500 Madness against whatever waits at that depth, and the dark answers a few seconds later. You can descend again after half an hour (a Silver Key skips the wait: `!key descend`).

| Depth | You win about | A win pays |
|---|---|---|
| **Shallow** | 65% | your stake back and 40% on top |
| **Deep** | 45% | your stake back and 100% on top |
| **Abyss** | 20% | your stake back and 320% on top |

- **A boon** (`!descend 500 deep boon`, 1 Pact) rolls one of **Steady** (better odds), **Greed** (worse odds, a bigger win), **Glimpse** (see the foe first and walk away for a small fee), **Second Wind** (a lost fight may get a second try) or **Twin Shadows** (a much bigger win at much worse odds). The edge shrinks on very big stakes. A **Charm** picks the boon yourself: `!descend 500 deep charm:steady`. Lose three boon descents in a row and the stars owe you: the next one gets a little extra.
- **Omens**: now and then a descent happens under a Blood Moon (pays more, harder), an Eclipse (legends walk), Fog, a lit torch, or with a family asleep or stirring. More of them after midnight.
- **A lure** (`lure:grave`) makes that family certain, costs a little luck, and brings half again as many of its materials.
- **Legendaries**: now and then fate hands you a legendary weapon, or a boon gilds yours Golden. In the deep and the abyss, legendary horrors lurk: harder to beat, better paid.
- **Nemeses**: lose to the wrong thing and it may remember you, and hunt you on later descents. A forged **Bane** helps against it.
- **Vaults**: a **Gate Key** opens a boss fight against a family's lord (`!vault grave 2000`). The Gate Key of the Treasure Goblins opens the **Treasure Realm** (`!vault hoard`).

`!descend boons` shows the boon table. In Discord #descent a boon costs Madness instead of a Pact.

## Raids
When Dave or a mod calls `!summon`, a horror stirs and the whole chat has a minute to swear in: `!oath 500` (or `!rally 500`). Your solo cooldown doesn't count. Every oath makes the raid stronger, and when the time runs out the horror breaches.

| | Base odds | A win pays |
|---|---|---|
| **A Deep raid** | 40%, more with every oath | your oath back and 80% on top |
| **An Abyss raid** | 15%, more with every oath | your oath back and 150% on top |

- Every summoning comes under an **aura** for the whole raid: a **Hymn of the Deep** or **Bleak Stars** (better or worse odds), a **Feast** or a **Famine** (more or less pay), a **Gathering** (every oath counts more), a **Blood Tide** (pays half again, much harder), **Martyrdom** (part of a lost oath comes back), a **Tithe**, the **Sacrifice** (one oath is torn away at the breach, the rest fight better), or a **Quiet Night**. Read the summon line before you swear.
- An oath with a boon (1 Pact) makes you a **Banner** (for the whole raid), a **Vanguard** (a bigger share if it wins) or a **Shieldbearer** (keep some of your oath if it falls).
- **Offerings**: `!offer grave 3` offers lure fragments (or a legend lure) to the next raid. The most-offered family decides what comes. `!offering` shows it.

## The Stars Are Right
Now and then a **Great Old One** rises, and a hype train always wakes the next one. Everything the chat does hurts it:

- every chat message, every banished Being, Madness fed to Tsathoggua, won descents, the Wanted's hunts,
- bits and subs (hard),
- `!strike 500` (Madness) or `!strike pact` (a Pact hits harder).

Its might grows with the number of people chatting, and there's about a quarter of an hour to bring it down. If the chat does, every fighter gets Madness and Ichor, and the three who hurt it most also get an Eldritch Pact and two Wards. `!stars` shows how much might it has left. When an **Elite Being** comes through, every message is a blow too: `!banished` lists the ones you helped drive back.

## The Miskatonic's Wanted
Miskatonic University posts one WANTED horror at a time, from the cultists and Ghouls of the Shallows down to the Outer Gods, in seven **Threats**: I the Shallows, II the Deep, III the Delve's branches, IV legendary horrors, V the Lords, VI raid bosses, VII the Abyss.

1. **Fill the bounty together.** `!wanted pay 500` puts Madness on it, at most 5,000 a day each, so it takes all of us. Bits and subs add to it in the giver's name. `!wanted` shows the poster and how far the bounty is, `!wanted next` the next three.
2. **The hunt.** When the bounty is paid, Dave calls the hunt when the moment is right. Then **every chat message is a blow** from you, at most one every five seconds however much you type, so there's no need to spam. Bits and subs hit harder, and your occupation and lineage may be good or bad against that kind of horror.
3. **Brought in:** everyone who fought gets XP, Madness and the horror's spoils for the forge; the fiercest hunter gets a Ward and the rare spoil (a Lord's own trophy at Threat V). Paid but missed the hunt? You still get half the XP. If it gets away, the bounty stands and the hunt goes on another time.

The [Winners & Events](/pages/winners) page shows the poster, its bounty and who brought in the last ones.

## Tools for the Delve
Forged in Discord (`/forge craft`, category Delve), bought from the Merchant from Leng when he visits (`!wares`, `!buy`), or found in chests. Most are used by themselves at the right moment; `!delve use salve`, `!delve use balm` and `!delve use oil` are yours to call.

| Tool | What it does | Where from |
|---|---|---|
| **Torch** | The next push's traps are spotted and skipped. Used by itself when a trap shows up (`!delve keep torch` stops that). | forge: 3 any common + 1 Void Dust |
| **Rope** | Gets you past one dead end. Without one, a dead end ends your run and you surface. Used by itself. | forge: 2 any common |
| **Salve** | Heals 1 wound between pushes. `!delve use salve`, or the Salve button. | forge: 1 any rare + 3 any common |
| **Smoke** | The next lost fight costs no wound. Used by itself. | forge: 2 Void Dust + 3 any common |
| **Lockpick** | Opens one locked chest. Used by itself. | forge: 2 any common + 1 Void Dust |
| **Oil Flask** | +4 Lantern Oil. `!delve use oil`. | forge: 1 any rare |
| **Onyx Lamp-Oil** | Black oil pressed in Inquanok. Fills your lantern to the brim at once, whatever it holds. `!delve use lampoil`. | the Merchant's stall at the Onyx Fair |
| **Waystone Shard** | If you die, you keep half the haul. Used by itself. | forge: 1 any boss material + 2 any rare |
| **Night-Gaunt Waystone** | A waystone a night-gaunt carried down from Kadath. If you die, a night-gaunt carries everything you found back up: the whole haul and every find. Used by itself, before a Waystone Shard (`!delve keep gaunt` holds it back). | the Merchant's rare-goods shelf at the Onyx Fair |
| **Kadath Memory-Stone** | A grey stone from the slopes of Kadath that remembers for you. The next time you die in the Delve you keep all the run's XP. Used by itself (`!delve keep memory` holds it back). | the Merchant's rare-goods shelf at the Onyx Fair |
| **Onyx Whetstone** | A whetstone cut from the onyx of Inquanok. Mends every worn piece of your Delve gear to full at once, no materials: `!delve repair whetstone`. | the Merchant's stall at the Onyx Fair |
| **Inquanok Balm** | An onyx-green salve from the fair at Inquanok. Heals every wound at once between pushes. `!delve use balm`. | the Merchant's rare-goods shelf at the Onyx Fair |
| **Shantak Quill** | A flight feather of the horse-headed Shantak-birds of Leng, good for three flights. In the Delve it is used by itself on a boss (the Gatekeeper, a Lord, a branch's boss): +12 odds. While a Great Old One is down from the stars: `!delve use quill` strikes it for 60 might. Each use, the bird's screech gutters your lantern (-3 oil). | the Merchant's rare-goods shelf at the Onyx Fair |
| **Bone Lantern** | Carried into the Underworld (a branch off the Deep). Ghasts fear its light; without one they ambush you (-10% in every fight). Used up on entry. | forge: 4 Grave Dust + 1 Gnawed Femur + 1 Oil Flask |
| **Gill-Draught** | Drunk in the Sunken Halls of Y'ha-nthlei, it lets you breathe for 3 pushes. Without one the water takes a wound every push. Used by itself. | forge: 3 Brine Scale + 1 Pearl of Y'ha-nthlei |
| **Woven Rope of Leng** | Carried onto the Plateau of Leng. Without it no Rope helps you: a dead end ends the run. Used up on entry. | forge: 2 Nightgaunt Hide + 2 Zoog Whisker + 1 Shantak Egg |

## Gear
A **weapon**, a piece of **garb** and a **trinket**, forged in Discord (`/forge craft`, Delve Gear) and worn with `!delve equip <name>`. Gear wears out over runs; a broken piece is mended with half its commons (`!delve repair` shows the cost first, `!delve repair yes` mends), never lost. Each cult has its own pieces, at full strength only for its members. The **Gatekeeper's Sigil** goes into the Gatekeeper gear, the Otherworld's materials into its own, and the boss of each branch gives up what its piece needs. `!delve gear` shows what you wear; `!delve gear <name>` tells what any piece does. A fishing rod is gear too: see the [Angler's Guide](/pages/anglers-guide).

- **☠ Cursed gear** is stronger than the rest, and every cursed piece has a price that fits it. `!delve cleanse <slot>` cleanses the piece you wear for **5 Silver Keys**: its curse drops to a quarter of its strength, for good, and the piece keeps its full power. A broken piece does nothing, good or bad. Outside its cult a cult piece works at half strength, but its curse never does.
- **Found in the dark.** Now and then a fight below the Shallows turns up a **piece** of some gear, more often against a boss or in a branch, and very rarely a whole piece. Raids, Sunken Coffers and Reliquaries of Leng can hold them too. Three pieces of the same gear make the whole thing at the forge.
- A cursed weapon's edge, its extra against its foes included, isn't held back by the usual limit on what gear and Delver Rank add to your odds together.

| Gear | Slot | What it does | Who |
|---|---|---|---|
| **Cudgel of Bog Oak** | weapon | +2% in every fight (replaces the random weapon) | anyone |
| **Gravedigger's Spade** | weapon | +2% in every fight, +3% against Ghouls and Burrowers | anyone |
| **Whaler's Harpoon** | weapon | +2% in every fight, +3% against Deep Ones and Star-spawn | anyone |
| **Gug Elder's Maul** | weapon | +4% in every fight, +2% more against bosses (the Gatekeeper, a Lord, a branch's end). ☠ Lumbering: more dead ends | anyone; ☠ cursed |
| **Sigil-Stone Blade** | weapon | +5% in every fight. ☠ Daedric Bargain: every lost fight costs one more wound | anyone; ☠ cursed |
| **Warchief's Cleaver** | weapon | +3% in every fight, +4% against Orcs and Trolls. ☠ Bloodlust: more of the rooms you walk into hold a monster | anyone; ☠ cursed |
| **Warden's Glaive** | weapon | +3% in every fight (lasts 25 runs) | Gatekeeper gear: needs a Gatekeeper's Sigil |
| **Key-Blade of the Gate** | weapon | +2% in every fight, +3% against the Hounds of Tindalos and Sorcerers | Yog-Sothoth cult gear, full strength only for its cult |
| **Piper's Bone Flute** | weapon | +2% in every fight, +3% against the Outer Court and the Otherworld; 1% per fight a rare of a random type | Azathoth cult gear, full strength only for its cult |
| **The King's Sceptre** | weapon | +2% in every fight, +3% against the Yellow Court and Cultists | Hastur cult gear, full strength only for its cult |
| **Thornbranch Staff** | weapon | +2% in every fight, +3% against the Black Goat and the Mi-Go | Shub-Niggurath cult gear, full strength only for its cult |
| **Tidecaller's Trident** | weapon | +2% in every fight, +3% against Deep Ones and Star-spawn | Cthulhu cult gear, full strength only for its cult |
| **Toad-Idol Club** | weapon | +2% in every fight, +3% against N'kai and Shoggoths | Tsathoggua cult gear, full strength only for its cult |
| **Elephant-God's Tusk** | weapon | +4% in every fight, and a won fight heals a wound 10% of the time. ☠ It Hungers: each push it drinks 1% of your haul | Chaugnar Faugn cult gear, full strength only for its cult; ☠ cursed |
| **Thousand-Faced Dagger** | weapon | +4% in every fight. ☠ The Messenger's Cut: 10% of won fights pay you nothing | Nyarlathotep cult gear, full strength only for its cult; ☠ cursed |
| **Oilskin Coat** | garb | Traps are skipped 15% of the time | anyone |
| **Padded Gambeson** | garb | 15% chance a lost fight costs no wound | anyone |
| **Warg-Pelt Cloak** | garb | Traps are skipped 20% of the time | anyone |
| **Dragonscale Cuirass** | garb | A fourth wound slot (not together with Hardy), and traps are skipped 10% of the time. ☠ Heavy: a waystone start burns 1 more oil | anyone; ☠ cursed |
| **Scale-Mail of Dagon** | garb | A fourth wound slot (not together with Hardy), and the Sunken Halls' water never takes a wound. ☠ Kin of the Deep: Deep Ones and Star-spawn drop nothing for you | anyone; ☠ cursed |
| **Gatekeeper's Mantle** | garb | A fourth wound slot while worn (not together with Hardy) | Gatekeeper gear: needs a Gatekeeper's Sigil |
| **Black Goat's Hide Cloak** | garb | Salves heal 2 wounds | Shub-Niggurath cult gear, full strength only for its cult |
| **Black Pharaoh's Wrappings** | garb | Traps are skipped 15% of the time, and dead ends are 10% rarer | Nyarlathotep cult gear, full strength only for its cult |
| **Hill-Feeder's Rags** | garb | 20% chance a lost fight costs no wound | Chaugnar Faugn cult gear, full strength only for its cult |
| **Kelp-Woven Robes** | garb | Gill-Draughts last 2 pushes longer, and traps are skipped 10% of the time | Cthulhu cult gear, full strength only for its cult |
| **Tattered Yellow Mantle** | garb | Traps are skipped 25% of the time; a skipped trap sometimes leaves a Yellow Tatter | Hastur cult gear, full strength only for its cult |
| **Cloak of Angles** | garb | Dead ends never stop you. ☠ The Hounds Have Your Scent: Hounds of Tindalos come more often, and you fight them at -3% | Yog-Sothoth cult gear, full strength only for its cult; ☠ cursed |
| **Motley of the Court** | garb | A lost fight is fought again at random odds 20% of the time. ☠ Mindless Chaos: a won fight is too, 10% of the time | Azathoth cult gear, full strength only for its cult; ☠ cursed |
| **Sleeper's Robe** | garb | Lantern Oil comes back 50% faster. ☠ Drowsy: -2% in every fight | Tsathoggua cult gear, full strength only for its cult; ☠ cursed |
| **Brass Compass** | trinket | Dead ends are 20% rarer | anyone |
| **Prospector's Satchel** | trinket | +1 material from every treasure room that holds materials | anyone |
| **Barrow-King's Signet** | trinket | A death keeps 25% of your haul (the better of this and Hoarder). ☠ Grave-Cold: 1 less Lantern Oil at most | anyone; ☠ cursed |
| **Goblin-Stitched Purse** | trinket | +15% Madness found. ☠ Goblin's Itch: each push, 10% chance a goblin's fingers take one thing you found | anyone; ☠ cursed |
| **Moon-Beast's Whip** | trinket | The Plateau of Leng never swallows your path (no Woven Rope needed) and +1 Lantern Oil at most. ☠ Cruelty Remembered: shrines won't heal you | anyone; ☠ cursed |
| **Gatekeeper's Lantern** | trinket | +1 material every time you surface alive | Gatekeeper gear: needs a Gatekeeper's Sigil |
| **Fertile Charm** | trinket | Fights drop 25% more materials | Shub-Niggurath cult gear, full strength only for its cult |
| **Key of Angles** | trinket | Once a day a waystone start costs no extra oil | Yog-Sothoth cult gear, full strength only for its cult |
| **Mask of a Thousand Faces** | trinket | Once per run a lost fight becomes a draw: no wound, no reward | Nyarlathotep cult gear, full strength only for its cult |
| **Prism of the Colour** | trinket | Curios turn up 50% more often, and 1 Void Dust every time you surface alive | Azathoth cult gear, full strength only for its cult |
| **Proboscis Charm** | trinket | +1 Ichor every time you surface alive | Chaugnar Faugn cult gear, full strength only for its cult |
| **Toad-Stone Amulet** | trinket | Tsathoggua's XP tax is paid in Madness instead of memories | Tsathoggua cult gear, full strength only for its cult |
| **Dreaming Idol** | trinket | +10% Delve XP. ☠ He Dreams of You: a death costs 10% more of the run's XP | Cthulhu cult gear, full strength only for its cult; ☠ cursed |
| **The Pallid Visage** | trinket | +15% Madness found. ☠ Not Who You Were: in the Delve's lines you are only "the Stranger" | Hastur cult gear, full strength only for its cult; ☠ cursed |

## Relics, boons and the forge's basics
These work across the stream, not only below it. Relics you forge arrive in your stream points within a minute.

| Item | What it's for | How to get it |
|---|---|---|
| **Ward** | Softens a lost gamble or duel by itself; carried into the Delve, it drags you out of a death with your whole stake | forge: 1 any rare + 10 any common; or `!ward buy` (1 Pact) |
| **Lesser Ward** | A smaller Ward: in the Delve it gets you out with half your stake | forge: 6 any common + 2 Void Dust; or `!craft` (5 Ichor), `!ward buy lesser` (1 Pact for 3) |
| **Elder Sign** | Turns aside curses, binds and hostile spells by itself | forge: 1 any boss material + 3 any rare |
| **Ritual Candle** | Lit in rites and rituals on stream | forge: 3 Black Wax + 2 any common |
| **Charm** | A boon you name yourself, no Pact needed: `!descend 500 deep charm:steady`, `!push charm:aegis` | forge: 4 Void Dust + 4 any common |
| **Golden Infusion** | Your next duel weapon is Golden (+4%): `!infuse golden` | forge: 6 Void Dust + 1 any rare |
| **Eldritch Infusion** | Your next duel weapon is Eldritch (+5%): `!infuse eldritch` | forge: 12 Void Dust + 1 any boss material |
| **Bane** | Forged for one throat: +6% the next time a nemesis blocks your descent (used by itself) | forge: 2 any rare + 6 Void Dust |
| **Void Dust** | Goes into Charms, Infusions, Banes, Gate Keys, bait and spells | settles on those who linger in chat; duels shed it; the Merchant sells it |
| **Black Wax** | Goes into Ritual Candles and Shoggoth Jelly | Cultists drop it now and then; the Merchant sells it |

## The families and their materials
Every enemy below belongs to a **family**. Each family drops its commons, a rare, and from its lord a boss material; twelve commons press into one rare at the forge. Its **lure** steers the Delve and Descend toward it, and its **Gate Key** (forged from three of its rares, ten of its commons and five Void Dust) opens its lord's vault. Legendary horrors have families of their own. The [Bestiary](/pages/bestiary) lists every enemy, the depth it lurks at and exactly what it drops.

| Family | From | Commons | Rare | Its lord (vaults) | Lure |
|---|---|---|---|---|---|
| **Deep Ones** | Mythos | Brine Scale, Barnacled Coin | Pearl of Y'ha-nthlei | Mother Hydra | Brine Lure |
| **Star-spawn** | Mythos | Star-stone, Polyp Coral | Elder Fragment | Zoth-Ommog, risen | Coral Lure |
| **Ghouls** | Mythos | Grave Dust, Coffin Nail | Gnawed Femur | The Ghoul King | Grave Lure |
| **Mi-Go** | Mythos | Fungal Spore, Mi-Go Wing Membrane | Brain Cylinder | The Mi-Go Overseer | Spore Lure |
| **Hounds of Tindalos** | Mythos | Angle Shard, Folded Corner | Blue Ichor | The First Hound of Tindalos | Angled Lure |
| **Shoggoths** | Mythos | Protoplasm, Shoggoth Slough | Shoggoth Eye | The Primordial Shoggoth | Slime Lure |
| **Cultists** | Mythos | Torn Robe, Melted Taper | Ritual Dagger | The High Priest of the Starry Wisdom | Censer Lure |
| **Sorcerers** | Mythos | Whippoorwill Feather, Witch-Bottle Shard | Rat-Thing Skull | Joseph Curwen | Sigil Lure |
| **Dreamlands** | Mythos | Nightgaunt Hide, Zoog Whisker | Shantak Egg | The High Priest Not to Be Described | Moon Lure |
| **The Yellow Court** | Mythos | Yellow Tatter, Carcosan Dust | Pallid Mask | The Phantom of Truth | Saffron Lure |
| **The Black Goat** | Mythos | Black Bark, Goat-Hair Twine | Dark Young Hoof | The Eldest of the Dark Young | Thorn Lure |
| **Flame and Frost** | Mythos | Ashen Cinder, Frostburnt Ash | Windwalker Ice | Fthaggua | Ember Lure |
| **Burrowers** | Mythos | G'harne Grit, Burrow-Glass | Chthonian Egg | Shudde M'ell | Tremor Lure |
| **N'kai** | Mythos | Formless Ooze, N'kai Silt | Valusian Idol | Zvilpogghua | Ooze Lure |
| **Severn Valley** | Mythos | Severn Silt, Dead Servant's Nail | Glaaki Spine | Glaaki | Spine Lure |
| **The Outer Court** | Mythos | Piper's Reed, Hollow Starlight | Shard of the Colour | The Daemon Piper | Void Lure |
| **Orcs and Trolls** | the Otherworld | Orc Tusk | Troll Hide | The Orc Warchief | Warhorn Lure |
| **The Restless Dead** | the Otherworld | Barrow Linen | Wight's Ring | The Dragon Priest | Barrow Lure |
| **Dragons** | the Otherworld | Dragon Scale | Dragon Bone | The Ancient Wyrm | Wyrmbait Lure |
| **Daedra** | the Otherworld | Daedra Ash | Daedra Heart | The Dremora Valkynaz | Daedric Lure |
| **Beasts and Fey** | the Otherworld | Warg Pelt | Hagraven Feather | The Wolf Queen | Howl Lure |
| **Treasure Goblins** | the Otherworld | Stolen Coin | Portal Scrap | The Hoard-Queen of Greed | Gilded Lure |

## Curios and coffers
**Curios** are collectibles in sets. They have no use at the forge; collecting a whole set is the point. Each set turns up in its own places, and finishing one gives you a title and a small lasting perk.

| Curio set | Pieces | Turns up in | The whole set |
|---|---|---|---|
| **Pickman's Lost Sketches** | 6 | Pickman's jobs, the Underworld, the Vale of Pnath | *the Patron of the Arts*: Pickman's snack tax is 5 points lower for you. |
| **Fragments of the Pnakotic Manuscripts** | 6 | the Abyss, Leng, Kadath, the Vale of Pnath | *the Pnakotic Scholar*: Dead ends are turned aside 10% of the time (old maps). |
| **Whateley Family Heirlooms** | 5 | the Shallows, the Gatekeepers | *Kin of Dunwich*: +1 Witch-Bottle Shard at every Bottom you reach. |
| **Marsh Family Regalia** | 5 | the Sunken Halls, Dylath-Leen, the Deep | *Innsmouth Blood*: A Gill-Draught lasts 4 pushes instead of 3. |
| **Tapestries of Leng** | 5 | Leng, Dylath-Leen | *the Weaver of Leng*: On the Plateau of Leng, a quarter of dead ends are turned aside. |
| **Relics of the Miskatonic** | 6 | anywhere | *the Miskatonic Alumnus*: +1 max Lantern Oil. |
| **Cats of Ulthar Trinkets** | 5 | Ulthar, Celephaïs, the Enchanted Wood | *the Friend of Cats*: The cats guide your dreamers: quests in Ulthar, Celephaïs and the Enchanted Wood roll +5. |
| **Relics of the Esoteric Order** | 6 | anywhere (members of the Esoteric Order only) | *the Keeper of the Charter*: +5% Delve XP (inside the Order's XP cap), and your own dreams take the safe path when nobody answers. |
| **Relics of R'lyeh** | 6 | the Stars Are Right, the Sunken Halls, the Abyss | *Who Dreams Beside Him*: +3% Delve XP (inside the Order's XP cap). Something under the sea approves. |
| **The King in Yellow** | 5 | Elite Beings, Leng, Kadath | *the Pallid Masked*: Curios turn up 15% more often in the Delve. |
| **Mi-Go Instruments** | 5 | the Abyss, Elite Beings, Kadath | *the Brain in the Jar*: +1 max Lantern Oil. The fungal lamp never quite goes out. |
| **The Effects of Herbert West** | 5 | the Shallows, the Deep, Pickman's jobs | *the Reanimator*: +0.5 fight odds in the Delve (inside its cap). You know where the weak points are. |
| **The Starry Wisdom Church** | 5 | Elite Beings, the Stars Are Right, the Gatekeepers | *the Haunter of the Dark*: +2% Delve XP (inside the Order's XP cap) and curios 5% more often. |
| **The Archives of Pnakotus** | 5 | the Vale of Pnath, the Abyss, Kadath | *the Mind-Swapped*: +4% Delve XP (inside the Order's XP cap). You remember things you never learned. |
| **The Lake Expedition** | 5 | the Deep, the Abyss, Kadath | *Survivor of the Lake Camp*: +1 max Lantern Oil. You've learned to ration light in the cold. |
| **The Witch House** | 5 | the Shallows, the Gatekeepers, Elite Beings | *Tenant of the Witch House*: +0.5 fight odds in the Delve (inside its cap). You've learned to step around the corners. |
| **Through the Angles** | 5 | the Gatekeepers, Leng, the Stars Are Right | *Who Fears No Angles*: Curios turn up 10% more often in the Delve. The Hounds can't find you; things can. |
| **Curiosities of Azeroth** | 5 | Elite Beings, the Stars Are Right | *the Old God Botherer*: Curios turn up 5% more often in the Delve. Something whispers that you will die. It's lying, probably. |
| **Oddities of Tamriel** | 5 | Elite Beings, the Stars Are Right, Kadath | *the Arrow-Kneed*: +2% Delve XP (inside the Order's XP cap). Hermaeus Mora is watching your reading habits. |
| **Hunter's Souvenirs** | 5 | Elite Beings, the Deep, the Shallows | *the Lamplit Hunter*: +0.5 fight odds in the Delve (inside its cap). You've hunted worse. |
| **The Court of Kuranes** | 4 | Celephaïs, Serannian, Galley Nights | *Guest of Kuranes*: Kuranes knows your face: dreams in Celephaïs and Serannian roll a little better and bring back 10% more Madness. |

**Coffers** are sealed boxes in three grades. They come from level-ups, fishing derbies, Delve Dares, giveaways and the Merchant. `!coffer` shows yours; in Discord, `/coffer`.

| Coffer | What's inside | Open it |
|---|---|---|
| **Bundle of Wrack** | common: bait, Delve tools, scraps; rarely a candle, a ward, a shard or a Pact | `!coffer open wrack` |
| **Sunken Coffer** | rare: better bait and kit, rare materials; a fair chance of a relic, shard or Pact | `!coffer open sunken` |
| **Reliquary of Leng** | the rarest: the deep bait, boss materials, relics, shards, Pacts, rarely an Eldritch Pact | `!coffer open leng` |
