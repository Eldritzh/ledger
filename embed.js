/* =====================================================================================
   ⛧ THE ELDRITCH LEDGER — embed.js
   Draws the Eldritzh community pages inside any page (Fourthwall Custom HTML sections).

   Fourthwall section (paste once, never again):
     <div data-eldr-page="story"></div>
     <script src="https://ledger.eldritzh.com/embed.js" defer></script>

   Pages: hub · story · commands · pacts · circles · codex · partners · charity (or causes) · sounds · bestiary · congregation ·
          order (or esorder) · remembrance · rift · investigator (or talents, lineages, occupations) · covenant · fishing · fair ·
          winners (or events) · patchnotes · about · aboutme (About Dave: about-eldritzh) · voice · deep (the Delve, Descend, raids, the Stars, the Wanted) · angling (fishing guide) · wall (the Wall of the Fallen)
   Options on the div:
     data-eldr-game="hunt-showdown"   pacts: open on this game (default: the game on the wheel now)
     data-eldr-refresh="5"            minutes between quiet re-checks while the page is open (0 = off)
     data-eldr-title="0"              hide the page's own header
     data-eldr-nav="0"                hide the row of links to the other pages (nav.json, from website\nav.txt)
     data-eldr-discord="https://discord.gg/…"   the Discord invite the pages link to (default: the "discord" line of nav.txt)

   Data comes from ./data/ next to this file. Streamer.bot's "Website :: Publish" action
   commits it to GitHub; GitHub Pages serves it. Nothing here needs editing for new data.
   ===================================================================================== */
(function () {
  'use strict';

  if (window.__eldrLedger) { window.__eldrLedger.scan(); return; }

  var me = document.currentScript;
  var BASE = (me && me.src) ? me.src.replace(/[^\/]*(\?.*)?$/, '') : 'https://ledger.eldritzh.com/';
  var VERSION = '1.89.0';   // 1.89.0 (2 Jan 2027): the Archive dashboard's Start and Stop (playback and the broadcast), with what would keep it from playing or being seen. 1.88.0 (1 Jan 2027): the Archive dashboard's Services (restart the player, the helper, Moments, the forge; update), Eldritzh only; settings marked Eldritzh only (the mode, the dry and test runs, the copies' size and bitrate, low power) are locked for others; mods get in by their sign-in (Who gets in says how); Forge admin's Update view can restart each service. 1.87.0 (1 Jan 2027): the Archive dashboard's Working on (Now and Player views): what's encoding right now (the helper's and komodo's, from what, how far, how long left), the download so far (original or new, MB/s), then Next to encode (in order, who does it, from what) and Next to download (in order, new or original). 1.86.1 (1 Jan 2027): the Archive dashboard's Quick Sync helper line names how it encodes (Quick Sync, or Quick Sync (low power)). 1.86.0 (1 Jan 2027): the Archive dashboard shows each copy's size and how it was made (1080p60 \u00b7 5.9 Mbit/s \u00b7 Quick Sync \u00b7 from the 1440p original), filters the library by size and by what still waits for the current size, and the Player view has Copies and the helper (sizes, waiting, the Quick Sync helper). 1.85.0 (1 Jan 2027): the Archive dashboard's Series & shows view lists the scheduled shows (a series, a game, a recording or random on set days at a set time) with when each is next, and adds and removes them. 1.84.0 (31 Dec): the Archive dashboard's Not ready yet leaves out hidden recordings, like Discord's archivelib. 1.83.0 (30 Dec): the Archive dashboard's library: Needs a game (the recordings without one), tick recordings and set their game, hide or show them at once; the Player view downloads every broken Twitch video again in one go. 1.82.0 (30 Dec): Forge admin's Streamer.bot view: the code steps that differ from the repo (which file to paste) and the actions Streamer.bot lacks (which install guide), from the forge's check of Forge :: Bridge's code hashes; the count on the Overview. 1.81.0 (30 Dec): favourites on the Archive: \u2665 This moment on the Archive page (with a few words), Your favourites there (unearth one, forget a moment), Loved moments (several people), and on the dashboard Loved moments with the Twitch video at that time and, in the library's Edit, each recording's kept moments; the dashboard's game box suggests Twitch's categories as you type. 1.80.0 (30 Dec): the Archive's series and games: the Archive page lists each series with its parts in order (Keep going, From here) and the games (any of their streams, Random), and shows a series part as such in Playing now and the vote; the Archive dashboard's Series view makes and edits series (from a game, or by hand with codes), names parts and their Previously: line, takes parts out, plays from a part next, and ends a block. 1.79.0 (29 Dec): Twitch's player and chat on the Archive dashboard and Stream night load after a click (Twitch's cookies; kept on this browser), and a column too narrow for Twitch's 400x300 gets a link instead; the Partner portal opens with an overview (one line, four tiles, the commitment as progress bars with its due date, impressions or what was raised per stream as a chart, the latest stream with its recordings), every number below it. 1.78.1 (29 Dec): Stream night looks again every 15 s only while live or counting down, once a minute otherwise. 1.78.0 (29 Dec): Stream night's Starting soon view (the countdown: start, +1, +5, -1, pause, stop, set, the line at zero, the mottos under the numbers and how long each shows) and its pill in the bar. 1.77.0 (29 Dec): the Archive dashboard deletes, downloads again and looks again at Twitch videos (the Player's list, the library's Edit, a 'can't be aired' alert); deleting is Eldritzh's alone; 'Asked from here' shows the player's answers. 1.76.0 (29 Dec): the stream-manager layout on more pages: the Partner portal (the totals as stat tiles, each partnership and All together as views), Auditions (what's due in the bar; Overdue, This week, Later, Done and Add as views), the Staff Handbook (a status bar with the search; the chapters styled as the rail), Stream night (page stream-night, Dave and the people he names: the format, happy hour, the vote, the giveaway and Tonight's board, with buttons that send the same commands as chat; chat on the page, the video behind a switch; the forge's /web/stream), and Forge admin (page forge-admin, Dave only: the forge, updates, the catalog, the status message, files to the stream PC, which systems are off, the Archive in short; the forge's /web/admin). 1.75.0 (29 Dec): the Archive's dashboard and the Moderation page in a stream-manager layout (a status bar, a rail of views, panels, quick-action tiles and stat tiles; Dave: "more like Twitch's creator dashboard, but with all the functionality we have"); nothing taken away, the Archive's player and chat still load once, the Moderation page's status bar keeps itself up to date. 1.74.3 (29 Dec): Mark done on the Archive dashboard's open alerts (control; quiet for a day). 1.74.2 (29 Dec): the Archive dashboard's alerts newest first, the ones fixed this week ticked. 1.74.1 (29 Dec): the Archive dashboard's player and chat load once (they reloaded with every 30 s refresh); the dashboard refreshes every minute. 1.74.0 (29 Dec): the Archive's dashboard (page archive-dash): Dave and the people he names (view or control), by the site's sign-in: what's playing with the channel's player and chat, skip / pause / play next, the library (edit, hide), the player (downloads, preparing, disk, alerts), the numbers (by hour, week by week, what holds viewers), the moderation, the settings, who gets in. 1.73.0 (28 Dec): the Moderation page's Archive tab (the 24/7 channel's weekly numbers and moderation, counts only); the media kit's Archive card (hidden until ticked in the editor). 1.72.1 (28 Dec): the Archive page's Watch on YouTube, while the YouTube copy is on. 1.72.0 (28 Dec): the Archive page votes and unearths with the sign-in. 1.71.0 (28 Dec): the Archive page (data-eldr-page="archive"): the 24/7 channel's library with codes, what's playing and the vote. 1.70.1 (28 Dec): the Staff Handbook on phones: the chapters no longer stick over the page, they fold out under "Chapters". 1.70.0 (28 Dec): on phones the top bar says "Sign in" (or who you are); a device with an old /shard key still offers the sign-in; "Member" on the sign-in when a membership is linked; the members' page signs in the whole site. 1.69.0 (26 Dec): My character is the personal hub: its sections in the Ledger's index, grouped (You, Your things, Your standing, Membership, Your account), your chat record and a new Account and data section inside it; the old addresses (shards, mydelve, my-record …) open their section; 1.68.0 (26 Dec): Tonight's board on Winners & Special Events (every open challenge for Dave: bounties, Tormentor bounties, Hourglass challenges, pacts, banned items, the Wanted, from the forge's /web/tonight); Chosen and remembered on Winners & Special Events (the Herald's Chosen and the Remembrance beside the giveaways, from winners.json draws); This week on Winners & Special Events: each stream day of the week with its game, format, the events we host that day and the contests, from the forge's /web/whatson; 1.67.0 (26 Dec): Your chat record (page my-record, also record): a signed-in viewer's own strikes, notes, warnings and timeouts with the reasons, linked from the sign-in box; Moderation (page moderation, also mod-log): for staff only, the forge's mod log: who is timed out or permitted now and who is one step from a timeout, everyone warned and for what (a person's whole record, with Undo, Timeout, Permit, Clear, a mod note and, for Dave, Forget), stats (by day, top reasons, who acted, what the filters caught), and the settings and files (rules, reasons, filters, allowed links, blocked phrases, languages) that Dave edits on the page; any chat command can be sent from it; staff may use their site sign-in instead of a /modkey key (the handbook, the Commands page's staff part, the editable pages); 1.66.0 (25 Dec): Named in the deep: the monsters chat has named (family, where they turn up, who named them, how many delvers they've taken) on the Wall of the Fallen and the Bestiary, from the forge's /web/wall; 1.65.0 (25 Dec): the media kit's stream numbers (chat per hour, people per stream, how long they stay, returning viewers, follows) as 30- and 90-day averages from the Codex, each switched on or off in the editor; saving says plainly whether the kit is published; 1.64.0 (25 Dec): the media kit (page mediakit, also media-kit): who Eldritzh is, followers per platform (Twitch and YouTube live from the forge), the numbers Dave picks, audience, games, how partners are shown, what he's available for, a card of example rates (each one negotiable), worked with and causes from partners.json, contact; edited on the page with Dave's key; prints as a one-page PDF; 1.63.0 (25 Dec): a switched-off part of a merged page (the Pyramid in the Delve, the Angler's Guide, Circles, the fallen) or of My character (a tab) is left out; 1.62.0 (25 Dec): a page of a part Dave has switched off (data/systems.json) says it's resting, and leaves the index; 1.61.0 (25 Dec): Past patrons' cards have no link any more (only the running patrons link out); 1.60.0 (25 Dec): Past patrons show every one's tag, Ad included (Partner, Affiliate, Ad: from its file's label or type); 1.59.0 (23 Dec): Auditions (page auditions): Dave's own list of voice auditions with due dates, only with his staff key (nobody else sees anything, not even that it exists): overdue, this week, later, done; add, edit, change status and remove on the page; 1.58.0 (23 Dec): the calendar (page advent, also calendar): every running calendar's doors from the forge; signed in, today's door opens with a click and shows its gift, a missed day stays locked, the same doors as /advent in Discord; a running partner campaign's own chat commands on its card; 1.57.0 (23 Dec): the Partner portal's link clicks from a place it has no name for count as 'elsewhere'; 1.56.0 (23 Dec): Book a call: a button on About Eldritzh and the voice page (unless it names its own booking page), and in the Partners and Charity pages' contact lines (site.json bookingUrl, else https://book.eldritzh.com); 1.55.0 (23 Dec): sign in with Discord too (a Discord linked to a stream name; an unlinked one is told to /link first); 1.54.0 (24 Dec): the Privacy Policy and Terms of Service pages (privacy.md, terms.md); the sign-in box says that signing in agrees to them (and to YouTube's terms); 1.53.0 (22 Dec): What members get (page perks): every tier's weekly and monthly gifts and the other perks, from the live settings; signed in: your tier, your own arrival greeting (tier 2 and up) and this month's chosen Rift Shard; 1.52.0 (22 Dec): Sign in with Twitch or YouTube at the top of the index (the forge's /web/auth): the sign-in becomes the page's key, so the Codex, the Rift, the Fair and the rest know you; Sign out; 1.51.0 (20 Dec): 1.51.0 (20 Dec): the Links page (page links, also referrals): every place to find Eldritzh in groups, from nav.txt's "Links: …" lines and the Work with me pages, with the referral links; the tentacles come from bar.js on every page of the shop when it draws them (the Ledger's own layer steps aside); 1.50.0 (20 Dec): 1.50.0 (20 Dec): Dave's tentacles rise faintly from the bottom of the window behind every Ledger page (img/tentacle-*.webp; data-eldr-tentacles="0" turns them off); 1.49.0 (20 Dec): the Commands page's parts link the page that explains them; its own row of section links gives way to the index's On this page; 1.48.0 (20 Dec): The Congregation with Wall of the Fallen (the fallen, the Pyramid's week, bounties) as one page; the Onyx Fair in the index only while it runs; 1.47.0 (20 Dec): Play merged: The Delve (Into the Deep + the Black Pyramid), Night Fishing (+ the Angler's Guide), Pacts and Circles; the old addresses open the merged page at their part; 1.46.0 (20 Dec): My character: the Investigator, the Codex, the Order, your shards and your Delve as one page with tabs (the old addresses open their tab, #tab-<name> too); the members' page unchanged; 1.45.0 (20 Dec): The Ledger is Start here: what this is, find yourself, on now and next (live, events, the stream days), how to start, then every page by group (guide.md: Hub: start, Hub: streams); 1.44.0 (20 Dec): the index on the left of every page (nav.txt's groups and pages, a find box for pages, this page's parts and viewers, "On this page" under the page you're on, marked as you scroll); on phones one bar opens it as a drawer; pages with the group Footer go under the page; it replaces the row of links; 1.43.0 (20 Dec): the About Dave page (aboutme: who Dave is, quick facts, links to Voice, Charity, Partners and the media kit, Worked with and Causes from partners.json, edited on the page with Dave's key like the voice page); Past patrons show what we did together (the game), Past causes from before the system show what was raised and link the fundraiser; 1.42.0 (18 Dec): the voice acting page (?page=voice): demos, what I voice, credits, stream clips, about, studio, kind words, booking and email on every section; edited on the page itself with Dave's staff key (Edit page), uploads to the forge; 1.41.0 (18 Dec): Your shards: your collection (sets and how far along), your wishlist, the market (sell a shard for Madness, Pacts or another shard; buy one; take yours back) and offers to one person (accept, decline, take back); the Rift page: the congregation's stall and Most wished for; 1.40.0 (18 Dec): Past patrons on the Partners page (every partner, affiliate and ad from before, under the contact line, newest first, with their dates and link); the Charity page's Past causes under its contact line, a cause that raised nothing included; 1.39.0 (16 Dec): the Rift page shows the drop odds, the Rift in numbers (stats), Dave's Dare, seasonal effects; Your shards has auto-fuse and your shard history; and where to get shards (the shop's packs arrive opened, the members' page); Bound shards (bought in the shop) are bound to an effect in 'Your shards'; the members' page (member.html?page=shards) buys shards with Pacts; nav.txt lines shardshop / myshards are links, not menu entries; 1.38.0 (16 Dec): the Staff Handbook (page handbook): chapters from staff.md's {handbook} sections with a chapter list, search and tick boxes, admin-only parts marked (the forge sends them only to admins); the Commands page's staff part shows the command lists and links the handbook; numbered lists; 1.37.0 (16 Dec): link clicks in the Partner portal (by month, stream and where the link was posted), a line on them in About this portal; 1.36.0 (16 Dec): the Partner portal's YouTube half (lines, impressions, viewers, views), each stream's YouTube video and Twitch VOD (links in the table and the CSV), days on the site and with a banner, streams in the credits and with the link pinned; 1.35.0 (16 Dec): the members' page says how many visits are kept for a member who hasn't linked yet (paid as XP on the link); 1.34.0 (16 Dec): dates and a ticking time left on the Partners and Charity pages (deals, codes, the partner's own end), and each goes the moment it's over; 1.33.0 (13 Dec): the Partner portal's 'All together' for a key that sees several partnerships (a supplier like Player Found), your role in each deal, 'via' on the Partners page and the portal; 1.32.0 (13 Dec): the Black Pyramid: its guide page (page pyramid, pyramid.md) and its week on the Wall of the Fallen (it replaced the weekly trial); 1.31.0 (12 Dec): the Feats on the Codex page (who claimed each, or the three closest by how far along); where your XP came from and the supporter mark on the members' talent page; 1.30.0 (10 Dec): the Wall of the Fallen (page wall: epitaphs, the week's Delve trial, bounties); 1.29.0 (9 Dec, one release): the Rift page shows the week's Rift Omen (1.28.0 in its own PR); Your Delve (page mydelve, member.html?page=mydelve): your own bestiary and companions when signed in; the deepest board shows the three new ladders; 1.27.2 (9 Dec): bars fill up from 0 when a page opens; 1.27.1 (9 Dec): a staff key (/shard key) works on the members' page too, and is remembered there; 1.27.0 (5 Dec): a talent build or a pick from the site is in effect at once (the forge's pending picks): the page reloads your character straight away, says when the stream side still has to catch up, and shows a note when a change didn't take; 1.26.0 (4 Dec): the giveaway on the members' page (member.html?page=giveaway): enter, boost, withdraw and claim, the same giveaway as stream chat and Discord; 1.25.0 (3 Dec): the Rift page's 'Lately in the rift' (the forge's history, newest first) and a line on trading up shards; 1.24.0 (3 Dec): the Partner portal (page portal): a partner's own numbers with a /partnerkey key, CSV downloads (a cause's donations and amounts raised by month and stream); 1.23.0 (3 Dec): the Patrons page without "paid", a running deal on its partner's card; 1.22.2 (2 Dec): no Kick on the pages (the Codex intro, sounds, shards, the members' link line); 1.22.1 (2 Dec): the Fair page names every way to a ticket (Discord, the site), the Discord commands and all the fair-only goods; the Partners page's contact line in the blue-green; 1.22.0 (2 Dec): Rift effects that only work in some games say so, and turn red ("not in this game") outside them; 1.21.2 (2 Dec): the stall's Madness button; the rare goods aren't held back by the day's trades; 1.21.1 (2 Dec): the Fair's summary line names the daily Discord and site tickets; 1.21.0 (2 Dec): developers' notes on the patch notes in the blue-green; 1.20.1 (2 Dec): the Fair page says Discord chat and signing in here earn a ticket a day; 1.20.0 (29 Nov): two guide pages from the repo's markdown, deep (Into the Deep) and angling (the Angler's Guide); links to eldritzh.com open in the same tab; 1.19.0 (26 Nov): the Charity page (the running cause and the ones before), charities off the Patrons page, member.html ?page=lineages / occupations; 1.18.0 (26 Nov): the Miskatonic's Wanted on the Winners & Events page; 1.17.0 (25 Nov): Covenant pledge cards (what it opens, the next vote, Most pledged), the fair's standing and rare-goods shelf; 1.16.0: the Skills panel

  // ------------------------------------------------------------------ tiny helpers
  // 12 Nov: a lineage's or occupation's words carry its boons, then "Bane: ..." / "Banes: ...". Shown as two lines.
  function boonBane(text) {
    var t = String(text || ''), m = t.split(/[.,;:]?\s*\bBanes?:\s*/);
    if (m.length < 2) return el('div', { class: 'eldr-small', text: t });
    var good = m[0].replace(/[.,;\s]+$/, ''), bad = m.slice(1).join(' ').replace(/[.\s]+$/, '');
    return el('div', { class: 'eldr-small' }, [
      el('div', null, [el('strong', { text: 'Good at: ' }), good.charAt(0).toUpperCase() + good.slice(1) + '.']),
      el('div', { class: 'eldr-muted' }, [el('strong', { text: 'Bad at: ' }), bad.charAt(0).toUpperCase() + bad.slice(1) + '.'])]);
  }

  function el(tag, attrs, kids) {
    var n = document.createElement(tag);
    if (attrs) for (var k in attrs) {
      if (!attrs.hasOwnProperty(k) || attrs[k] == null || attrs[k] === false) continue;
      if (k === 'text') n.textContent = attrs[k];
      else if (k === 'html') n.innerHTML = attrs[k];
      else if (k === 'class') n.className = attrs[k];
      else if (k.slice(0, 2) === 'on') n.addEventListener(k.slice(2), attrs[k]);
      else if (k === 'style' && typeof attrs[k] === 'object') { for (var s in attrs[k]) n.style[s] = attrs[k][s]; }
      else n.setAttribute(k, attrs[k] === true ? '' : attrs[k]);
    }
    if (kids != null) (Array.isArray(kids) ? kids : [kids]).forEach(function (c) {
      if (c == null || c === false) return;
      n.appendChild(typeof c === 'string' || typeof c === 'number' ? document.createTextNode(String(c)) : c);
    });
    return n;
  }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function num(n) { return Number(n || 0).toLocaleString('en-US'); }
  function kfmt(n) { n = Number(n || 0); return n >= 1e6 ? (n / 1e6).toFixed(n % 1e6 ? 1 : 0) + 'M' : n >= 1e4 ? Math.round(n / 1e3) + 'k' : num(n); }
  function hm(min) { min = Math.max(0, Math.round(min || 0)); return min < 60 ? min + 'm' : Math.floor(min / 60) + 'h' + (min % 60 ? ' ' + (min % 60) + 'm' : ''); }
  function slug(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, ''); }
  function toDate(v) { if (v == null || v === '') return null; var d = typeof v === 'number' ? new Date(v < 1e12 ? v * 1000 : v) : new Date(v); return isNaN(d) ? null : d; }
  function day(v) { var d = toDate(v); return d ? d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : ''; }
  function ago(v) {
    var d = toDate(v); if (!d) return '';
    var s = Math.round((Date.now() - d.getTime()) / 1000);
    if (s < 90) return 'just now';
    if (s < 5400) return Math.round(s / 60) + ' minutes ago';
    if (s < 129600) return Math.round(s / 3600) + ' hours ago';
    if (s < 1209600) return Math.round(s / 86400) + ' days ago';
    return 'on ' + day(d);
  }
  function left(unix) {
    if (!unix) return '';
    var s = unix - Date.now() / 1000;
    if (s <= 0) return 'due now';
    return s >= 86400 ? Math.floor(s / 86400) + ' days left' : Math.max(1, Math.floor(s / 3600)) + ' hours left';
  }
  function pct(a, b) { return b > 0 ? Math.max(0, Math.min(100, a * 100 / b)) : 0; }
  // 1.27.2 (9 Dec): bars fill up from 0 when a page first opens (not on its later refreshes, which would refill them)
  var GROW_UNTIL = Date.now() + 6000;
  function bar(p, cls) { return el('div', { class: 'eldr-bar' + (cls ? ' ' + cls : '') + (Date.now() < GROW_UNTIL ? ' eldr-grow' : '') }, el('i', { style: { width: p.toFixed(1) + '%' } })); }

  // ------------------------------------------------------------------ data
  var cache = {};
  function bucket() { return Math.floor(Date.now() / 60000); }   // new URL once a minute: fresh enough, kind to the CDN
  function load(file, asText) {
    var key = file + '@' + bucket();
    if (cache[key]) return cache[key];
    var p = fetch(BASE + 'data/' + file + '?v=' + bucket(), { cache: 'no-store' })
      .then(function (r) { if (!r.ok) throw new Error(file + ': ' + r.status); return asText ? r.text() : r.json(); });
    cache[key] = p;
    p.catch(function () { delete cache[key]; });
    return p;
  }
  function loadOpt(file, asText) { return load(file, asText).catch(function () { return null; }); }

  // ------------------------------------------------------------------ styles (scoped to .eldr-site)
  function injectStyles() {
    if (document.getElementById('eldr-style')) return;
    var f = document.createElement('link');
    f.rel = 'stylesheet';
    f.href = 'https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@700&family=Cinzel:wght@500;700&family=IM+Fell+English:ital@0;1&family=Montserrat:wght@300;400;600&display=swap';
    document.head.appendChild(f);
    var st = document.createElement('style');
    st.id = 'eldr-style';
    st.textContent = CSS;
    document.head.appendChild(st);
  }

  var CSS = [
    '.eldr-site{--gold:#D4AF37;--gold-dim:#8f7624;--green:#52B788;--teal:#2fb3a8;--seal:#7a2a24;--bg:#07080a;--panel:#0e1013;--panel2:#14171b;--line:#1f2328;--text:#d9d6cc;--muted:#9a968b;',
    '  all:initial;display:block;box-sizing:border-box;width:100%;background:radial-gradient(ellipse at top,#10161a 0%,var(--bg) 60%);color:var(--text);',
    '  font-family:Montserrat,system-ui,sans-serif;font-weight:300;font-size:16px;line-height:1.6;padding:44px 16px 56px;border-radius:12px;text-align:left}',
    '.eldr-site *,.eldr-site *::before,.eldr-site *::after{box-sizing:border-box}',
    /* neutralise the host theme's element styles (zero-specificity list, so every rule below still wins) */
    '.eldr-site :where(h1,h2,h3,p,ul,ol,li,table,thead,tbody,tr,th,td,section,article,header,footer,nav,details,summary,div,span,a,button,input,select,img,code,strong,em,b,i){margin:0;padding:0;border:0;background:none;box-shadow:none;text-shadow:none;text-transform:none;letter-spacing:normal;font:inherit;color:inherit;line-height:inherit;text-decoration:none;float:none;min-height:0;max-width:none}',
    '.eldr-site ul{padding-left:1.3em;margin:0 0 1em;list-style:disc}',
    '.eldr-site li{margin:0 0 .3em}',
    '.eldr-site .eldr-wrap{max-width:960px;margin:0 auto}',
    '.eldr-site a{color:var(--green);text-decoration:underline;text-underline-offset:3px}',
    '.eldr-site a:hover{color:var(--gold)}',
    '.eldr-site p{margin:0 0 1em}',
    '.eldr-site header.eldr-head{text-align:center;margin:0 0 32px}',
    '.eldr-site .eldr-tag{font-size:12px;letter-spacing:.3em;text-transform:uppercase;color:var(--green);margin:0 0 14px}',
    '.eldr-site h1{font-family:"Cinzel Decorative",Georgia,serif;font-weight:700;color:var(--gold);font-size:clamp(28px,5vw,46px);line-height:1.1;margin:0 0 14px;letter-spacing:.02em;text-shadow:0 0 24px rgba(212,175,55,.25)}',
    '.eldr-site .eldr-intro{max-width:660px;margin:0 auto;color:var(--muted);font-style:italic}',
    '.eldr-site .eldr-upd{font-size:12px;color:var(--gold-dim);margin-top:10px;letter-spacing:.05em}',
    '.eldr-site h2{font-family:Cinzel,Georgia,serif;font-weight:700;color:var(--gold);font-size:21px;line-height:1.3;margin:0 0 14px;letter-spacing:.04em}',
    '.eldr-site h3{font-family:Cinzel,Georgia,serif;font-weight:700;color:var(--text);font-size:16px;margin:18px 0 8px;letter-spacing:.04em}',
    '.eldr-site section.eldr-card{background:var(--panel);border:1px solid var(--line);border-top:2px solid var(--gold-dim);border-radius:10px;padding:22px 22px 16px;margin:0 0 22px;scroll-margin-top:90px}',
    '.eldr-site table{width:100%;border-collapse:collapse;font-size:15px;margin:0 0 8px}',
    '.eldr-site th{text-align:left;font-weight:600;font-size:11px;letter-spacing:.2em;text-transform:uppercase;color:var(--green);padding:0 10px 10px;border-bottom:1px solid var(--line)}',
    '.eldr-site td{padding:10px;border-bottom:1px solid var(--line);vertical-align:top}',
    '.eldr-site tr:last-child td{border-bottom:none}',
    '.eldr-site td.num,.eldr-site th.num{text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}',
    '.eldr-site code{font-family:ui-monospace,Consolas,monospace;font-size:13px;color:var(--gold);background:rgba(212,175,55,.08);border:1px solid rgba(212,175,55,.2);border-radius:4px;padding:1px 6px;white-space:nowrap;display:inline-block;margin:1px 0}',
    '.eldr-site strong{color:#f0ead6;font-weight:600}',
    '.eldr-site em{font-style:italic}',
    '.eldr-site .ep{color:var(--teal);font-weight:600}',
    '.eldr-site p.pn-dev{margin:12px 0 16px;padding:10px 14px;border-left:2px solid var(--teal);background:rgba(47,179,168,.07);border-radius:0 6px 6px 0;color:#9fd8d0}',
    '.eldr-site p.pn-dev strong,.eldr-site p.pn-dev b{color:var(--teal)}',
    '.eldr-site .eldr-note{margin:14px 0 4px;padding:12px 14px;border-left:2px solid var(--green);background:rgba(82,183,136,.06);border-radius:0 6px 6px 0;font-size:14px}',
    '.eldr-site .eldr-note.eldr-ask{border:1px solid rgba(82,183,136,.6);border-radius:6px;background:rgba(82,183,136,.12);color:var(--green);font-weight:600;letter-spacing:.04em}',
    '.eldr-site .eldr-note.eldr-ask a{color:var(--green);text-decoration:underline}',
    '.eldr-site .eldr-muted{color:var(--muted)}',
    '.eldr-site .eldr-small{font-size:13px}',
    '.eldr-site .eldr-chips{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:0 0 28px}',
    '.eldr-site .eldr-chip{font:inherit;font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:var(--text);border:1px solid var(--line);border-radius:999px;padding:6px 12px;background:var(--panel);cursor:pointer;text-decoration:none;transition:border-color .2s,color .2s}',
    '.eldr-site .eldr-chip:hover,.eldr-site .eldr-chip:focus-visible{border-color:var(--gold);color:var(--gold);outline:none}',
    '.eldr-site .eldr-chip[aria-pressed="true"]{border-color:var(--gold);color:#111;background:var(--gold);font-weight:600}',
    '.eldr-site input.eldr-search,.eldr-site select.eldr-select{font:inherit;font-size:15px;color:var(--text);background:var(--panel2);border:1px solid var(--line);border-radius:8px;padding:9px 12px;min-width:0}',
    '.eldr-site select.eldr-jump{display:none;width:100%;max-width:420px;margin:0 auto 12px;cursor:pointer}',
    '.eldr-site input.eldr-search{display:block;width:100%;max-width:420px;margin:0 auto 18px}',
    '.eldr-site input.eldr-search:focus,.eldr-site select.eldr-select:focus{outline:2px solid var(--green);outline-offset:1px}',
    '.eldr-site .eldr-bar{height:8px;border-radius:4px;background:rgba(230,220,195,.08);overflow:hidden;margin:6px 0}',
    '.eldr-site .eldr-bar i{display:block;height:100%;background:linear-gradient(90deg,#2f6b4a,var(--green));box-shadow:0 0 8px rgba(82,183,136,.5);transition:width .6s ease}',
    '@keyframes eldr-grow{from{width:0}}',
    '@media (prefers-reduced-motion:no-preference){.eldr-site .eldr-bar.eldr-grow i{animation:eldr-grow 1.6s cubic-bezier(.25,.8,.25,1)}}',
    '.eldr-site .eldr-bar.gold i{background:linear-gradient(90deg,var(--gold-dim),var(--gold));box-shadow:0 0 8px rgba(212,175,55,.45)}',
    '.eldr-site .eldr-badge{display:inline-block;font-size:11px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;border:1px solid var(--line);border-radius:999px;padding:2px 9px;color:var(--muted);white-space:nowrap}',
    '.eldr-site .eldr-badge.gold{color:var(--gold);border-color:rgba(212,175,55,.45)}',
    '.eldr-site .eldr-badge.green{color:var(--green);border-color:rgba(82,183,136,.45)}',
    '.eldr-site .eldr-badge.teal{color:var(--teal);border-color:rgba(47,179,168,.5)}',
    '.eldr-site .eldr-badge.red{color:#d9776f;border-color:rgba(122,42,36,.8)}',
    /* 12 Nov: switched off right now: a red row with a tag, a whole system folded to its red name bar */
    '.eldr-site .eldr-offtag{color:#f2a59c;background:rgba(122,42,36,.38);border-color:rgba(176,64,56,.9);font-size:10px;margin:0 0 0 8px;vertical-align:middle}',
    '.eldr-site tr.eldr-offrow>td{background:rgba(122,42,36,.16)}',
    '.eldr-site tr.eldr-offrow>td:first-child{box-shadow:inset 3px 0 0 #a23b33}',
    '.eldr-site tr.eldr-offrow code{color:#e0948b;background:rgba(122,42,36,.18);border-color:rgba(176,64,56,.4)}',
    '.eldr-site section.eldr-card.eldr-off{border-color:rgba(162,59,51,.55);border-top-color:#a23b33;background:linear-gradient(180deg,rgba(122,42,36,.24),rgba(122,42,36,.07) 120px),var(--panel)}',
    '.eldr-site section.eldr-off>h2{margin:0}',
    '.eldr-site section.eldr-off.eldr-open>h2,.eldr-site section.eldr-off.eldr-peek>h2{margin:0 0 14px}',
    '.eldr-site section.eldr-off:not(.eldr-open):not(.eldr-peek){padding-bottom:20px}',
    '.eldr-site section.eldr-off:not(.eldr-open):not(.eldr-peek)>:not(h2){display:none !important}',
    '.eldr-site .eldr-offtoggle{all:unset;box-sizing:border-box;display:flex;align-items:center;flex-wrap:wrap;gap:6px 0;width:100%;cursor:pointer;color:#d9877e}',
    '.eldr-site .eldr-offtoggle:focus-visible{outline:2px solid #a23b33;outline-offset:4px;border-radius:4px}',
    '.eldr-site .eldr-offtoggle .eldr-chev{margin-left:auto;padding-left:12px;font-size:14px;color:var(--muted);transition:transform .2s}',
    '.eldr-site .eldr-open .eldr-offtoggle .eldr-chev{transform:rotate(180deg)}',
    '.eldr-site .eldr-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:16px}',
    '.eldr-site .eldr-stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:12px;margin:0 0 22px}',
    '.eldr-site .eldr-stat{background:var(--panel);border:1px solid var(--line);border-radius:10px;padding:14px;text-align:center}',
    '.eldr-site .eldr-stat b{display:block;font-family:Cinzel,Georgia,serif;font-size:24px;color:var(--gold);font-weight:700;font-variant-numeric:tabular-nums}',
    '.eldr-site .eldr-stat span{font-size:11px;letter-spacing:.18em;text-transform:uppercase;color:var(--muted)}',
    '.eldr-site .eldr-row{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:baseline;justify-content:space-between}',
    '.eldr-site .eldr-empty{text-align:center;color:var(--muted);font-style:italic;padding:28px 10px}',
    '.eldr-site .eldr-loading{text-align:center;color:var(--muted);font-style:italic;padding:40px 10px;letter-spacing:.06em}',
    '.eldr-site .eldr-foot{text-align:center;margin-top:34px;color:var(--muted);font-style:italic;font-size:14px}',
    '.eldr-site .eldr-foot .sig{display:block;margin-top:12px;font-style:normal;letter-spacing:.3em;text-transform:uppercase;font-size:11px;color:var(--green)}',
    '.eldr-site details{border-top:1px solid var(--line)}',
    '.eldr-site details:first-of-type{border-top:none}',
    '.eldr-site summary{cursor:pointer;list-style:none;padding:12px 2px;display:flex;justify-content:space-between;gap:10px;align-items:baseline;font-family:Cinzel,Georgia,serif;font-weight:700;color:var(--text);letter-spacing:.04em}',
    '.eldr-site summary::-webkit-details-marker{display:none}',
    '.eldr-site summary::before{content:"\\2726";color:var(--gold-dim);margin-right:8px;transition:transform .2s}',
    '.eldr-site details[open] summary::before{transform:rotate(45deg);color:var(--gold)}',
    '.eldr-site summary span.t{flex:1}',
    '.eldr-site summary:focus-visible{outline:2px solid var(--green);outline-offset:2px}',
    /* story */
    '.eldr-site.eldr-story{font-family:"IM Fell English",Georgia,serif;font-weight:400}',
    '.eldr-site .st-entries{list-style:none;margin:0;padding:0}',
    '.eldr-site .st-entry{display:grid;grid-template-columns:3.4rem 1fr;gap:1.2rem;padding:2.2rem 0;border-bottom:1px solid rgba(212,175,55,.14)}',
    '.eldr-site .st-num{font:700 1.05rem/1.9 Cinzel,Georgia,serif;color:var(--gold);text-align:right;letter-spacing:.06em}',
    '.eldr-site .st-entry h2{font-size:clamp(1.2rem,3.4vw,1.55rem);color:#f0ead6;margin:0 0 .7rem}',
    '.eldr-site .st-text p{font-size:1.15rem;line-height:1.7;margin:0 0 1em}',
    '.eldr-site .st-text p:first-child{display:flow-root}',
    '.eldr-site .st-text p:first-child::first-letter{font-family:"Cinzel Decorative",Georgia,serif;font-size:3.1em;float:left;line-height:.9;padding:.06em .12em 0 0;color:var(--gold)}',
    '.eldr-site .st-entry.sealed .st-num,.eldr-site .st-entry.sealed h2{color:var(--muted)}',
    '.eldr-site .st-ghost{display:grid;gap:.55rem;padding:.3rem 0 .8rem;filter:blur(3px);opacity:.5;user-select:none}',
    '.eldr-site .st-ghost span{height:.7rem;border-radius:2px;background:linear-gradient(90deg,rgba(230,220,195,.22),rgba(230,220,195,.06))}',
    '.eldr-site .st-goal{padding:.9rem 1rem;background:var(--panel2);border:1px solid rgba(122,42,36,.55);border-radius:6px}',
    '.eldr-site .st-goal .h::before{content:"\\2726";color:var(--seal);margin-right:.45rem}',
    '.eldr-site .st-goal .n{font:700 .82rem/1 Cinzel,Georgia,serif;color:var(--muted);letter-spacing:.06em;font-variant-numeric:tabular-nums}',
    '.eldr-site .st-goal .st-part{margin-top:.35rem;font-size:.95rem;color:var(--muted)}',
    '.eldr-site .st-goal .st-part.done{color:var(--green,#52B788)}',
    '.eldr-site .st-goal .st-wait{margin-top:.5rem;font-style:italic;font-size:.95rem;color:var(--gold,#D4AF37)}',
    '.eldr-site .st-count{font:700 .82rem/1 Cinzel,Georgia,serif;letter-spacing:.2em;text-transform:uppercase;margin:18px 0 0}',
    '.eldr-site .st-count b{color:var(--gold)}',
    /* pacts */
    '.eldr-site .pa-list{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:10px}',
    '.eldr-site .pa-item{background:var(--panel2);border:1px solid var(--line);border-radius:8px;padding:10px 12px}',
    '.eldr-site .pa-item .nm{font-weight:600;color:#f0ead6}',
    '.eldr-site .pa-item .ds{font-size:14px;color:var(--muted);margin-top:4px}',
    '.eldr-site .pa-item.on{border-color:rgba(212,175,55,.5)}',
    '.eldr-site .pa-slot{display:flex;gap:10px;align-items:baseline;padding:8px 0;border-bottom:1px solid var(--line)}',
    '.eldr-site .pa-slot:last-child{border-bottom:none}',
    '.eldr-site .pa-slot .id{font-family:Cinzel,Georgia,serif;color:var(--gold-dim);min-width:2.4em}',
    '.eldr-site .pa-slot .tx{flex:1}',
    '.eldr-site .pa-slot.done .tx{text-decoration:line-through;color:var(--muted)}',
    '.eldr-site .pa-tools{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin:0 0 20px}',
    '.eldr-site .pa-tools .eldr-search{margin:0;flex:1 1 220px}',
    /* circles */
    '.eldr-site .ci{background:var(--panel2);border:1px solid var(--line);border-radius:10px;padding:16px}',
    '.eldr-site .ci.bound{border-color:rgba(212,175,55,.45)}',
    '.eldr-site .ci.active{box-shadow:0 0 0 1px var(--green),0 0 22px rgba(82,183,136,.25)}',
    '.eldr-site .ci h3{margin:0 0 6px;font-size:17px;color:#f0ead6}',
    '.eldr-site .ci .id{color:var(--gold-dim);font-family:Cinzel,Georgia,serif;margin-right:6px}',
    /* codex */
    '.eldr-site .cx-ach{display:grid;grid-template-columns:1fr auto;gap:2px 12px;padding:10px 2px;border-top:1px solid var(--line)}',
    '.eldr-site .cx-ach:first-child{border-top:none}',
    '.eldr-site .cx-ach .nm{font-weight:600;color:#f0ead6}',
    '.eldr-site .cx-ach .ds{grid-column:1/-1;font-size:14px;color:var(--muted)}',
    '.eldr-site .cx-ach .fl{grid-column:1/-1;font-size:13px;color:var(--gold-dim);font-style:italic}',
    '.eldr-site .cx-ach.secret .nm{color:var(--muted);letter-spacing:.3em}',
    '.eldr-site .cx-top td:first-child{width:3em;font-family:Cinzel,Georgia,serif;color:var(--gold-dim)}',
    '.eldr-site .cx-top tr:nth-child(1) td:first-child{color:var(--gold)}',
    '.eldr-site .cx-controls{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin:0 0 14px}',
    /* partners */
    '.eldr-site .pt{background:var(--panel2);border:1px solid var(--line);border-radius:10px;padding:18px;display:flex;flex-direction:column;gap:8px}',
    '.eldr-site .pt-plate{display:flex;align-items:center;justify-content:center;height:96px;margin:-4px -4px 4px;padding:12px 16px;background:var(--panel);border:1px solid var(--line);border-radius:8px}',
    '.eldr-site .pt-plate img{display:block;max-width:100%;max-height:100%;width:auto;height:auto;object-fit:contain}',
    '.eldr-site .pt-plate.art{height:140px;padding:0;overflow:hidden}',
    '.eldr-site .pt-plate.art img{width:100%;height:100%;object-fit:cover}',
    /* 16 Dec: dates, countdowns, and things that go when they're over */
    '.eldr-site .pt-dates,.eldr-site .pt-camp{display:flex;flex-wrap:wrap;gap:4px 8px;align-items:center}',
    '.eldr-site .pt-left{font-size:12px;letter-spacing:.06em;color:var(--green,#52B788);font-variant-numeric:tabular-nums;white-space:nowrap}',
    '.eldr-site .pt-left::before{content:"\\00b7  ";color:var(--muted)}',
    '.eldr-site .pt-left.soon{color:var(--gold)}',
    '.eldr-site .pt-gone{opacity:0;transform:scale(.98);transition:opacity .5s,transform .5s}',
    /* 26 Nov: the Charity page */
    '.eldr-site .ch-point{display:flex;flex-wrap:wrap;gap:.4rem;align-items:baseline;justify-content:center;text-align:center;border-color:rgba(82,183,136,.45)}',
    '.eldr-site .ch-now{border-color:rgba(82,183,136,.55)}',
    '.eldr-site .ch-plate{height:120px;margin:0 0 12px}',
    '.eldr-site .ch-goal{margin:14px 0 18px}',
    '.eldr-site .ch-goal .eldr-bar i{background:linear-gradient(90deg,#2f7a58,var(--green,#52B788))}',
    '.eldr-site .ch-goal .n{font:700 .9rem/1 Cinzel,Georgia,serif;color:var(--green,#52B788)}',
    '.eldr-site .ch-act{display:flex;flex-wrap:wrap;gap:12px;align-items:center;margin-top:12px}',
    '.eldr-site .ch-past .pt h3{margin:.2rem 0}',
    '.eldr-site .pt-pastcard{margin-top:24px}',
    '.eldr-site .pt-past .pt{opacity:.85}',
    '.eldr-site .pt-past .pt-plate{height:72px;filter:grayscale(.35)}',
    '.eldr-site .pt-past .pt h3{margin:.2rem 0;font-size:1rem}',
    '.eldr-site .pt-plate .nm{font-family:Cinzel,Georgia,serif;font-weight:700;font-size:22px;color:var(--gold);text-align:center;line-height:1.15}',
    '.eldr-site .pt-cos{display:flex;flex-wrap:wrap;align-items:stretch;gap:0;margin:0 0 2px;border:1px solid var(--line);border-radius:8px;background:var(--panel)}',
    '.eldr-site .pt-co{flex:1 1 0;min-width:96px;display:grid;grid-template-rows:56px auto;justify-items:center;align-items:center;gap:6px;padding:10px 12px}',
    '.eldr-site .pt-co + .pt-co{border-left:1px solid var(--line)}',
    '.eldr-site .pt-co img{max-width:100%;max-height:56px;object-fit:contain}',
    '.eldr-site .pt-co .nm{font-family:Cinzel,Georgia,serif;font-weight:700;font-size:15px;color:#f0ead6;text-align:center;line-height:1.15}',
    '.eldr-site .pt-co .rl{font-size:10px;font-weight:600;letter-spacing:.2em;text-transform:uppercase;color:var(--muted);text-align:center}',
    '.eldr-site .pt h3{margin:0;font-size:18px;color:#f0ead6}',
    '.eldr-site .pt .cd{display:flex;flex-wrap:wrap;gap:6px;align-items:center}',
    '.eldr-site details.eldr-about{border:1px solid rgba(82,183,136,.25);border-radius:8px;background:rgba(82,183,136,.04);margin:0 0 14px;padding:0 12px}',
    '.eldr-site details.eldr-about summary{font-family:Montserrat,system-ui,sans-serif;font-weight:600;font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:var(--green);padding:10px 0}',
    '.eldr-site details.eldr-about .ab{padding:0 0 10px;font-size:15px}',
    '.eldr-site details.eldr-about .ab p{margin:0 0 .7em}',
    '.eldr-site .eldr-intro p{margin:0 0 .6em}',
    '.eldr-site .eldr-intro p:last-child{margin:0}',
    '.eldr-site details .ab{padding:4px 2px 14px}',
    '.eldr-site .eldr-staffbar{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;background:rgba(122,42,36,.25);border:1px solid rgba(122,42,36,.8);border-radius:10px;padding:10px 14px;margin:0 0 22px;font-size:14px}',
    '.eldr-site .eldr-staffbar.off{justify-content:center;color:var(--muted)}',
    '.eldr-site .mod-bar{display:inline-block;height:10px;border-radius:5px;background:linear-gradient(90deg,#7a2a24,#c9a45c);margin:0 10px;vertical-align:middle}',
    '.eldr-site textarea.mod-file{width:100%;box-sizing:border-box;font:13px/1.45 ui-monospace,Menlo,Consolas,monospace;background:var(--panel);color:var(--text);border:1px solid var(--line);border-radius:8px;padding:10px;margin:6px 0 10px;white-space:pre;overflow:auto}',
    '.eldr-site .eldr-signin{margin-top:22px}',
    '.eldr-site .eldr-keyrow{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin:10px 0 0}',
    '.eldr-site .rm-row{display:flex;flex-wrap:wrap;gap:6px 12px;align-items:center;padding:8px 0;border-bottom:1px solid var(--line)}',
    '.eldr-site .rm-row > span:first-child{flex:1 1 240px}',
    '.eldr-site .rm-row.wished{background:rgba(212,175,55,.06)}',
    '.eldr-site .rm-set{margin:10px 0}',
    '.eldr-site .rm-set .n{color:var(--gold)}',
    '.eldr-site .rm-set.done .eldr-bar i{background:linear-gradient(90deg,#8a6d1f,var(--gold))}',
    '.eldr-site .rm-wish{display:flex;flex-wrap:wrap;gap:6px}',
    '.eldr-site .vo-hero{display:flex;gap:24px;align-items:center;flex-wrap:wrap;padding:28px}',
    '.eldr-site .vo-hero h1{margin:.1em 0 .2em;font-size:clamp(1.8rem,4vw,2.6rem)}',
    '.eldr-site .vo-photo{width:180px;height:180px;object-fit:cover;border-radius:50%;border:2px solid var(--gold)}',
    '.eldr-site .vo-id{flex:1 1 300px}',
    '.eldr-site .vo-tag{font-size:1.15rem;margin:.2em 0 .8em}',
    '.eldr-site .vo-chips{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}',
    '.eldr-site .vo-cta{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-top:12px}',
    '.eldr-site .eldr-btn{display:inline-block;font:inherit;font-weight:700;letter-spacing:.04em;color:#140f1c;background:var(--gold);border:1px solid var(--gold);border-radius:999px;padding:10px 22px;cursor:pointer;text-decoration:none;transition:filter .2s}',
    '.eldr-site .eldr-btn:hover,.eldr-site .eldr-btn:focus-visible{filter:brightness(1.12)}',
    '.eldr-site .eldr-btn[disabled]{opacity:.5;cursor:wait}',
    '.eldr-site .eldr-btn.ghost{background:transparent;border:1px solid var(--gold);color:var(--gold)}',
    '.eldr-site .vo-sticky:not(.on){visibility:hidden;height:0;padding:0;margin:0;border:0;overflow:hidden}',
    '.eldr-site .vo-field textarea.eldr-search{background:var(--panel);color:var(--text);border:1px solid var(--line);border-radius:10px;padding:10px 12px;font-family:inherit;font-size:inherit;line-height:1.5;resize:vertical}',
    '.eldr-site .vo-sticky{position:sticky;top:0;z-index:5;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;padding:8px 14px;margin:0 0 12px;background:rgba(10,8,14,.92);border:1px solid var(--line);border-radius:10px;backdrop-filter:blur(6px)}',
    '.eldr-site .vo-sticky .vo-cta{margin:0}',
    '.eldr-site .vo-demo{padding:12px 0;border-bottom:1px solid var(--line)}',
    '.eldr-site .vo-demo audio{width:100%;margin-top:8px}',
    '.eldr-site .vo-quote{margin:12px 0;padding:8px 14px;border-left:3px solid var(--gold)}',
    '.eldr-site .vo-quote cite{display:block;font-size:.9em;opacity:.75;margin-top:4px}',
    '.eldr-site .vo-end{text-align:center}',
    '.eldr-site .ab-facts{display:flex;flex-wrap:wrap;gap:8px 22px;margin:6px 0 4px}',
    '.eldr-site .ab-facts dt{font-size:.75rem;letter-spacing:.08em;text-transform:uppercase;opacity:.65}',
    '.eldr-site .ab-facts dd{margin:0;font-weight:600}',
    '.eldr-site .ab-pages{grid-template-columns:repeat(auto-fill,minmax(220px,1fr))}',
    '.eldr-site .ab-page{display:flex;flex-direction:column;gap:4px;padding:14px 16px;background:var(--panel2);border:1px solid var(--line);border-radius:10px;text-decoration:none;transition:border-color .2s,transform .2s}',
    '.eldr-site .ab-page:hover,.eldr-site .ab-page:focus-visible{border-color:var(--gold);transform:translateY(-1px)}',
    '.eldr-site .ab-page strong{color:var(--gold)}',
    '.eldr-site .ab-worked{grid-template-columns:repeat(auto-fill,minmax(170px,1fr))}',
    '.eldr-site a.ab-co{text-decoration:none;color:inherit;transition:border-color .2s}',
    '.eldr-site a.ab-co:hover,.eldr-site a.ab-co:focus-visible{border-color:var(--gold)}',
    '.eldr-site .ab-causes{margin:.4em 0;padding-left:1.2em}',
    '.eldr-site .ab-causes li{margin:.3em 0}',
    '.eldr-site .ab-links{justify-content:center}',
    '.eldr-site .vo-end .vo-cta,.eldr-site .vo-end .vo-chips{justify-content:center}',
    '.eldr-site .vo-field{display:flex;flex-wrap:wrap;gap:6px 10px;align-items:center;margin:8px 0}',
    '.eldr-site .vo-field .vo-lab{flex:0 0 200px;font-size:.9em;opacity:.85}',
    '.eldr-site .vo-field .eldr-search{flex:1 1 300px;margin:0;max-width:none}',
    '.eldr-site .vo-item{border:1px solid var(--line);border-radius:8px;padding:6px 10px;margin:8px 0}',
    '.eldr-site .vo-itembtns{display:flex;gap:6px;justify-content:flex-end}',
    '.eldr-site .vo-pub{display:flex;gap:6px;align-items:center}',
    '.eldr-site .rm-form .eldr-search{margin:0;flex:1 1 150px;max-width:none;width:auto}',
    '.eldr-site .rm-form .eldr-search.sm{flex:0 0 90px}',
    '.eldr-site .rm-trade h4{margin:18px 0 6px}',
    '.eldr-site .eldr-keyrow input.eldr-keyin{flex:1 1 220px;margin:0;max-width:420px}',
    '.eldr-site .eldr-keymsg{color:#e08a7f;font-size:14px;margin:8px 0 0}',
    '.eldr-site .eldr-keymsg:empty{display:none}',
    '.eldr-site .pp-block{margin:18px 0 0}',
    '.eldr-site .pp-block .eldr-row{align-items:center;gap:10px}',
    '.eldr-site section.eldr-staff{border-top-color:#a8433a;background:linear-gradient(180deg,rgba(122,42,36,.16),var(--panel) 120px)}',
    '.eldr-site section.eldr-staff h2{color:#e08a7f}',
    // 1.38.0: the Staff Handbook
    '.eldr-site .hb-wrap{display:grid;grid-template-columns:240px minmax(0,1fr);gap:14px;align-items:start}',
    '.eldr-site .mgr-status .hb-find{margin:0;flex:1 1 220px;max-width:420px;padding:6px 12px;font-size:13.5px}',
    /* 1.44.0 (20 Dec): the index on the left, the Staff Handbook's pattern for the whole site */
    '.eldr-site .eldr-shell{display:grid;grid-template-columns:214px minmax(0,1fr);gap:28px;align-items:start;max-width:1240px;margin:0 auto}',
    '.eldr-site .eldr-shell .eldr-wrap{max-width:960px}',
    '.eldr-site div.eldr-idx{display:block;position:sticky;top:12px;max-height:calc(100vh - 24px);overflow:auto;padding:4px 6px 12px 0;font-size:13.5px;scrollbar-width:thin}',
    '.eldr-site .eldr-sign{margin:0 0 12px;padding:9px 10px;background:var(--panel);border:1px solid var(--line);border-radius:8px;font-size:12.5px;line-height:1.4}',
    '.eldr-site .eldr-sign b{color:#ece8dc;font-weight:600}',
    '.eldr-site .eldr-sign-member{display:inline-block;margin-left:6px;padding:1px 7px;border-radius:999px;border:1px solid var(--gold);color:var(--gold);font-size:11px;font-weight:600}',
    '.eldr-site .eldr-idx-bar-sign{display:none}',
    '.eldr-site .eldr-sign-terms{margin-top:6px;font-size:11px;color:var(--muted)}',
    '.eldr-site .eldr-sign .eldr-sign-terms a{display:inline;padding:0;margin:0;border:0;background:none;font:inherit;color:inherit;text-decoration:underline}',
    '.eldr-site .eldr-sign .row{display:flex;gap:6px;margin-top:6px;flex-wrap:wrap}',
    '.eldr-site .eldr-sign a.btn,.eldr-site .eldr-sign button{flex:1;display:inline-flex;align-items:center;justify-content:center;gap:5px;padding:5px 8px;border-radius:6px;border:1px solid var(--line);background:var(--panel2);color:var(--text);font:600 12px/1.2 Montserrat,system-ui,sans-serif;text-decoration:none;cursor:pointer}',
    '.eldr-site .eldr-sign a.tw{border-color:#9146FF;color:#c9b6ff}',
    '.eldr-site .eldr-sign a.yt{border-color:#FF0033;color:#ff9aa9}',
    '.eldr-site .eldr-sign a.dc{border-color:#5865F2;color:#b3baff}',
    '.eldr-site .eldr-sign a.btn:hover,.eldr-site .eldr-sign button:hover{background:#171b20}',
    '.eldr-site .eldr-idx-find{display:block;width:100%;margin:0 0 14px;padding:7px 10px;font-size:13px;background:var(--panel);border:1px solid var(--line);border-radius:8px;color:var(--text)}',
    '.eldr-site .eldr-idx-find:focus{outline:none;border-color:var(--gold-dim)}',
    '.eldr-site .eldr-idx-grp{margin:0 0 14px}',
    '.eldr-site .eldr-idx-gname{font-size:10.5px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:var(--muted);margin:0 0 4px 10px}',
    '.eldr-site .eldr-idx-grp.work .eldr-idx-gname::before{content:"";display:inline-block;width:8px;height:8px;border-radius:2px;background:#A78BFA;margin-right:6px;vertical-align:1px}',
    '.eldr-site div.eldr-idx .eldr-idx-grp.work a.eldr-idx-page[aria-current="page"]{color:#A78BFA;background:rgba(167,139,250,.1);border-left-color:#A78BFA}',
    '.eldr-site div.eldr-idx a{display:block;color:var(--text);background:none;text-decoration:none;text-transform:none;letter-spacing:normal;font-size:13.5px;font-weight:400;border:0;border-left:2px solid transparent;border-radius:0;padding:4px 10px;transition:color .15s,border-color .15s,background .15s}',
    '.eldr-site div.eldr-idx a.eldr-idx-page{border-radius:0 6px 6px 0}',
    '.eldr-site div.eldr-idx a.eldr-idx-page:hover,.eldr-site div.eldr-idx a.eldr-idx-page:focus-visible{background:var(--panel2);color:#fff;outline:none}',
    '.eldr-site div.eldr-idx a.eldr-idx-page[aria-current="page"]{color:var(--gold);background:rgba(212,175,55,.08);font-weight:600;border-left-color:var(--gold)}',
    '.eldr-site .eldr-idx-secs{margin:2px 0 6px 10px;border-left:1px solid var(--line)}',
    '.eldr-site div.eldr-idx .eldr-idx-secs a{padding:2px 10px;font-size:12.5px;color:var(--muted);margin-left:-1px}',
    '.eldr-site div.eldr-idx .eldr-idx-secs a:hover{color:var(--text);background:none}',
    '.eldr-site div.eldr-idx .eldr-idx-secs a.on{color:var(--text);border-left-color:var(--gold-dim)}',
    '.eldr-site div.eldr-idx .eldr-idx-hits a{padding:5px 10px;border-radius:6px}',
    '.eldr-site div.eldr-idx .eldr-idx-hits a:hover{background:var(--panel2)}',
    '.eldr-site div.eldr-idx .eldr-idx-hits a.eldr-idx-sec{color:var(--muted);font-size:12.5px}',
    '.eldr-site div.eldr-idx .eldr-idx-hits a.eldr-idx-who{color:var(--gold)}',
    '.eldr-site .eldr-idx-none{padding:5px 10px;color:var(--muted);font-size:12.5px}',
    '.eldr-site .eldr-idx-bar,.eldr-site .eldr-idx-scrim{display:none}',
    '.eldr-site .mc-tabs{margin:-8px 0 22px}',
    '.eldr-site .mc-part{margin:0 0 18px}.eldr-site .mc-part h2{margin:0 0 4px}',
    '.eldr-site .eldr-idx-hub .eldr-idx-hubg{font-size:.72em;letter-spacing:.08em;text-transform:uppercase;opacity:.6;margin:10px 0 2px}',
    '.eldr-site .eldr-idx-hub .eldr-idx-hubg:first-child{margin-top:2px}',
    '.eldr-site.eldr-has-tent>*:not(.eldr-tent){position:relative;z-index:1}',
    '.eldr-site.eldr-tent-global{background:radial-gradient(ellipse at top,rgba(16,22,26,.82) 0%,rgba(7,8,10,.5) 60%)}',
    '.eldr-site .lk-group{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:10px}',
    '.eldr-site a.lk{position:relative;display:flex;align-items:center;gap:12px;padding:12px 14px;background:var(--panel2);border:1px solid var(--line);border-left:3px solid var(--lk,var(--gold));border-radius:10px;text-decoration:none;color:var(--text);transition:border-color .2s,transform .2s,background .2s}',
    '.eldr-site a.lk:hover,.eldr-site a.lk:focus-visible{border-color:var(--lk,var(--gold));background:#171b20;transform:translateY(-1px);outline:none}',
    '.eldr-site a.lk .lk-mark{flex:none;width:34px;height:34px;border-radius:8px;display:flex;align-items:center;justify-content:center;font:700 13px/1 Cinzel,serif;color:var(--lk-ink,#07080a);background:var(--lk,var(--gold))}',
    // 1.58.0: the calendar's doors
    // 1.59.0: Auditions (Dave only)
    '.eldr-site .aud-sec{margin:0 0 22px}',
    '.eldr-site .aud-sec h3{margin:0 0 8px;font-size:15px;letter-spacing:.08em;text-transform:uppercase;color:var(--gold)}',
    '.eldr-site .aud-sec.over h3{color:#e46b5d}',
    '.eldr-site .aud{display:grid;grid-template-columns:1fr auto;gap:4px 14px;align-items:start;padding:12px 14px;margin:0 0 8px;border:1px solid rgba(212,175,55,.22);border-left:4px solid var(--gold);border-radius:10px;background:rgba(255,255,255,.025)}',
    '.eldr-site .aud.over{border-left-color:#e46b5d;background:rgba(228,107,93,.07)}',
    '.eldr-site .aud.done{opacity:.6;border-left-color:#52B788}',
    '.eldr-site .aud .t{font-weight:700;font-size:16px}',
    '.eldr-site .aud .t small{font-weight:400;opacity:.75;margin-left:6px}',
    '.eldr-site .aud .due{font-variant-numeric:tabular-nums;text-align:right;white-space:nowrap}',
    '.eldr-site .aud .due b{display:block;font-size:13px;color:#e8b07a}',
    '.eldr-site .aud.over .due b{color:#e46b5d}',
    '.eldr-site .aud .meta{grid-column:1/-1;font-size:13px;opacity:.85;display:flex;flex-wrap:wrap;gap:6px 14px;align-items:center}',
    '.eldr-site .aud .notes{grid-column:1/-1;font-size:13px;white-space:pre-wrap;opacity:.8;margin:2px 0 0}',
    '.eldr-site .aud select,.eldr-site .aud-form input,.eldr-site .aud-form select,.eldr-site .aud-form textarea{font:inherit;color:inherit;background:rgba(0,0,0,.35);border:1px solid rgba(212,175,55,.35);border-radius:8px;padding:6px 8px}',
    '.eldr-site .aud-form{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;margin:10px 0 0}',
    '.eldr-site .aud-form label{display:flex;flex-direction:column;gap:4px;font-size:13px}',
    '.eldr-site .aud-form .wide{grid-column:1/-1}',
    '.eldr-site .aud-mini{font:inherit;font-size:12px;background:none;border:0;color:var(--gold);cursor:pointer;padding:0;text-decoration:underline}',
    '.eldr-site .eldr-advent{display:grid;grid-template-columns:repeat(auto-fill,minmax(92px,1fr));gap:10px;margin:12px 0}',
    '.eldr-site .eldr-door{font:inherit;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;min-height:92px;padding:8px;border:1px solid var(--line);border-radius:12px;background:var(--panel);color:var(--muted);cursor:default;text-align:center}',
    '.eldr-site .eldr-door .eldr-door-n{font-size:22px;font-weight:700;color:var(--text)}',
    '.eldr-site .eldr-door .eldr-door-g{font-size:11px;line-height:1.3;color:var(--text)}',
    '.eldr-site .eldr-door.today{border-color:#7C3AED;box-shadow:0 0 14px rgba(124,58,237,.45);cursor:pointer;color:var(--text)}',
    '.eldr-site .eldr-door.today:hover{background:rgba(124,58,237,.18)}',
    '.eldr-site .eldr-door.opened{border-color:var(--line);opacity:.95}',
    '.eldr-site .eldr-door.missed,.eldr-site .eldr-door.later{opacity:.5}',
    '.eldr-site .eldr-door.bonus .eldr-door-n{font-size:13px}',
    '.eldr-site .eldr-codes{margin:12px 0 0;padding:0;list-style:none;display:flex;flex-direction:column;gap:6px}',
    '.eldr-site .eldr-codes li{display:flex;flex-wrap:wrap;align-items:center;gap:8px}',
    '.eldr-site .eldr-codes code{font:600 15px/1.2 ui-monospace,Menlo,Consolas,monospace;letter-spacing:.06em;padding:4px 8px;border:1px dashed #D4AF37;border-radius:8px;color:#D4AF37;user-select:all}',
    '.eldr-site textarea.pk-greet{display:block;width:100%;box-sizing:border-box;margin:6px 0 10px;background:var(--panel);color:var(--text);border:1px solid var(--line);border-radius:10px;padding:10px 12px;font:inherit;line-height:1.5;resize:vertical}',
    '.eldr-site a.lk .lk-t{display:flex;flex-direction:column;flex:1;min-width:0;white-space:normal}',
    '.eldr-site a.lk .lk-t span{white-space:normal;overflow-wrap:anywhere}',
    '.eldr-site a.lk strong{color:#ece8dc;font-weight:600;letter-spacing:.02em}',
    '.eldr-site a.lk span.eldr-small{line-height:1.35}',
    '.eldr-site a.lk .lk-go{margin-left:auto;color:var(--muted);flex:none}',
    '.eldr-site .lk-sec>p.eldr-small{margin-top:-4px}',
    '.eldr-site .eldr-tent{position:sticky;bottom:0;height:0;z-index:0;pointer-events:none;margin:0 -16px;clip-path:inset(-120vh 0 0 0)}',
    '.eldr-site .eldr-tent i{position:absolute;bottom:0;display:block;opacity:.17;background:var(--green);-webkit-mask-image:var(--tent),linear-gradient(to top,#000 0%,#000 25%,transparent 92%);mask-image:var(--tent),linear-gradient(to top,#000 0%,#000 25%,transparent 92%);-webkit-mask-composite:source-in;mask-composite:intersect;-webkit-mask-size:100% 100%;mask-size:100% 100%;-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat}',
    '.eldr-site .eldr-tent i.t1{left:-3%;height:min(62vh,600px);aspect-ratio:282/489;transform:translateY(16%)}',
    '.eldr-site .eldr-tent i.t2{left:58%;height:min(74vh,720px);aspect-ratio:161/524;background:var(--gold);opacity:.13;transform:translateY(20%)}',
    '.eldr-site .eldr-tent i.t3{right:-2%;height:min(56vh,540px);aspect-ratio:235/441;transform:translateY(14%) scaleX(-1)}',
    '@media (max-width:700px){.eldr-site .eldr-tent i.t2{display:none}.eldr-site .eldr-tent i{opacity:.12}.eldr-site .eldr-tent i.t1{height:42vh}.eldr-site .eldr-tent i.t3{height:38vh}}',
    '.eldr-site .eldr-shell nav.eldr-chips[aria-label="Sections"],.eldr-site .eldr-shell select.eldr-jump{display:none !important}',
    '.eldr-site p.cmd-guide{margin:-4px 0 10px}',
    '.eldr-site h2.mg-part{margin:44px 0 18px;padding:14px 0 0;border-top:1px solid var(--line);text-align:center;font-family:"Cinzel Decorative",Cinzel,serif;font-size:1.6em;color:var(--gold)}',
    '.eldr-site .hub-now ul.hub-events{list-style:none;margin:8px 0}',
    '.eldr-site .hub-now ul.hub-events li{margin:4px 0}',
    '.eldr-site .hub-live{color:#e05252}',
    '.eldr-site .hub-start ol{margin:4px 0 0 1.2em}',
    '.eldr-site .hub-start li{margin:6px 0}',
    '.eldr-site a.hub-card.work{border-color:rgba(167,139,250,.35)}',
    '.eldr-site .eldr-idx-foot{display:flex;justify-content:center;gap:18px;margin:26px 0 0;font-size:12.5px}',
    '.eldr-site div.eldr-idx-foot a{color:var(--muted);background:none;border:0;padding:0;font-size:12.5px;text-transform:none;letter-spacing:normal;text-decoration:underline;text-underline-offset:3px}',
    '@media (max-width:900px){',
    '  .eldr-site .eldr-shell{display:block}',
    '  .eldr-site .eldr-idx-bar{display:flex;gap:2px;align-items:center;width:100%;margin:-14px 0 20px;padding:10px 14px;background:var(--panel);border:1px solid var(--line);border-radius:10px;color:var(--text);font:inherit;font-size:14px;font-weight:600;text-align:left;cursor:pointer}',
    '  .eldr-site .eldr-idx-bar-here{color:var(--gold);font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
    '  .eldr-site .eldr-idx-bar-sign{display:inline-block;margin-left:auto;flex:none;padding:3px 10px;border-radius:999px;border:1px solid #9146FF;color:#c9b6ff;font-size:12.5px;font-weight:600;white-space:nowrap}',
    '  .eldr-site .eldr-idx-bar-sign.in{border-color:var(--line);color:var(--muted);font-weight:500}',
    '  .eldr-site div.eldr-idx{position:fixed;z-index:2147483000;top:0;left:0;bottom:0;width:min(300px,86vw);max-height:none;padding:16px 14px 24px;background:var(--bg);border-right:1px solid var(--line);transform:translateX(-102%);transition:transform .22s ease;box-shadow:none}',
    '  .eldr-site .eldr-shell.idx-open .eldr-idx{transform:none;box-shadow:0 0 40px rgba(0,0,0,.6)}',
    '  .eldr-site .eldr-shell.idx-open .eldr-idx-scrim{display:block;position:fixed;inset:0;z-index:2147482999;background:rgba(0,0,0,.5)}',
    '  .eldr-site div.eldr-idx a.eldr-idx-page{padding:7px 10px}',
    '}',
    '.eldr-site .hb-nav{position:sticky;top:66px;display:flex;flex-direction:column;gap:2px;background:var(--panel);border:1px solid var(--line);border-radius:10px;padding:6px}',
    '.eldr-site .hb-nav a{display:block;padding:8px 10px;border-radius:7px;color:var(--muted);text-decoration:none;font:600 13.5px/1.35 Montserrat,system-ui,sans-serif}',
    '.eldr-site .hb-nav a:hover{background:var(--panel2);color:var(--text)}',
    '.eldr-site .hb-nav a[aria-current="true"]{background:rgba(212,175,55,.12);color:var(--gold);box-shadow:inset 3px 0 0 var(--gold)}',
    '.eldr-site .hb-nav .hb-grp{margin:10px 4px 2px;font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:var(--muted)}',
    '.eldr-site .hb-toggle{display:none}',
    // 1.70.1 (28 Dec, Dave's phone): this came before the rule above, so the chapters stayed sticky and covered the page;
    // on phones they're now a fold-out ("Chapters · The schedule") under the search
    '@media (max-width:760px){.eldr-site .hb-wrap{grid-template-columns:1fr;gap:12px}.eldr-site .hb-nav{position:static;display:none}' +
      '.eldr-site .hb-wrap.hb-open .hb-nav{display:flex}' +
      '.eldr-site .hb-toggle{display:flex;gap:6px;align-items:center;width:100%;padding:10px 14px;background:var(--panel);border:1px solid rgba(122,42,36,.6);border-radius:10px;color:var(--text);font:600 14px/1.3 Montserrat,system-ui,sans-serif;text-align:left;cursor:pointer}' +
      '.eldr-site .hb-toggle span{color:var(--gold);font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}}',
    '.eldr-site .hb-badge{display:inline-block;margin-left:8px;padding:1px 7px;border-radius:999px;font-size:11px;background:#5a3a10;color:#f3d48a;vertical-align:middle}',
    '.eldr-site ul.eldr-checks{list-style:none;padding-left:0}',
    '.eldr-site li.eldr-check label{display:flex;gap:10px;align-items:flex-start;cursor:pointer}',
    '.eldr-site li.eldr-check input{margin-top:4px;accent-color:#a8433a;flex:none}',
    '.eldr-site li.eldr-check input:checked+span{opacity:.55;text-decoration:line-through}',
    '.eldr-site .eldr-adminblock{border-left:3px solid #c9902f;background:rgba(201,144,47,.08);padding:4px 12px;margin:10px 0;border-radius:0 8px 8px 0}',
    '.eldr-site .hb-hits li{margin:6px 0}.eldr-site .hb-hits small{color:var(--muted)}',
    /* 11 Nov: the menu, the hub, dots for ranks, the look-up card */
    '.eldr-site nav.eldr-nav{display:flex;flex-wrap:wrap;gap:8px;align-items:center;justify-content:center;margin:-18px 0 30px;padding:0 0 16px;border-bottom:1px solid var(--line)}',
    '.eldr-site nav.eldr-nav .eldr-chip{font-size:11px;padding:5px 11px}',
    '.eldr-site nav.eldr-nav .eldr-chip.hub{color:var(--gold);border-color:rgba(212,175,55,.45)}',
    '.eldr-site nav.eldr-nav .eldr-chip[aria-current="page"]{border-color:var(--gold);color:#111;background:var(--gold);font-weight:600}',
    '.eldr-site nav.eldr-nav select.eldr-select{font-size:12px;padding:5px 8px;border-radius:999px;cursor:pointer;max-width:170px}',
    '.eldr-site a.hub-card{display:block;color:var(--text);text-decoration:none;transition:border-color .2s,transform .2s}',
    '.eldr-site a.hub-card h3{margin:0 0 6px;color:var(--gold)}',
    '.eldr-site a.hub-card:hover,.eldr-site a.hub-card:focus-visible{border-color:var(--gold);color:var(--text);outline:none;transform:translateY(-2px)}',
    '.eldr-site .eldr-pips{display:inline-flex;gap:4px;align-items:center;vertical-align:middle;white-space:nowrap}',
    '.eldr-site .eldr-pips i{display:block;width:9px;height:9px;border-radius:50%;border:1px solid var(--gold-dim);background:none}',
    '.eldr-site .eldr-pips i.on{background:var(--gold);border-color:var(--gold);box-shadow:0 0 6px rgba(212,175,55,.5)}',
    '.eldr-site .lk-card{max-width:620px;margin:6px auto 8px}',
    '.eldr-site .lk-card h3{margin:14px 0 6px}',
    '.eldr-site .lk-card .eldr-row h3{margin:0;font-size:19px}',
    '.eldr-site .lk-tal{display:flex;flex-wrap:wrap;gap:6px 16px;font-size:14px}',
    '.eldr-site .lk-t{white-space:nowrap}',
    // 25 Nov: the Skills panel, one colour per kind of levelling so it never reads as the Investigator level (gold)
    '.eldr-site .lk-skills{display:grid;gap:8px;margin-top:2px}',
    '.eldr-site .lk-sk{--sk:#2fb8a6;border-left:3px solid var(--sk);padding:4px 0 4px 10px;font-size:14px}',
    '.eldr-site .lk-sk b{color:var(--sk);font-weight:600;letter-spacing:.02em;margin-right:6px}',
    '.eldr-site .lk-sk .lk-bar{height:5px;border-radius:3px;background:rgba(255,255,255,.09);margin-top:5px;overflow:hidden}',
    '.eldr-site .lk-sk .lk-bar i{display:block;height:100%;background:var(--sk)}',
    '.eldr-site .lk-sk.fish{--sk:#2fb8a6}.eldr-site .lk-sk.delve{--sk:#e0803a}.eldr-site .lk-sk.discord{--sk:#8a8ff0}.eldr-site .lk-sk.fair{--sk:#c59cf2}',
    '.eldr-site ol.cg-stars{margin:0 0 1em;padding-left:1.6em;columns:2;column-gap:28px}',
    '.eldr-site ol.cg-stars li{break-inside:avoid;margin:0 0 .3em}',
    /* 11 Nov: the talent tree */
    '.eldr-site .tt-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:22px;margin:0 0 6px}',
    '.eldr-site .tt-grid section.eldr-card{margin:0;padding:18px 14px 6px;background:radial-gradient(ellipse at 50% 0%,#141a1c 0%,var(--panel) 62%)}',
    '.eldr-site .tt-tree.has{border-top-color:var(--gold)}',
    '.eldr-site .tt-stage{position:relative;margin:6px 0 0}',
    '.eldr-site .tt-lines{position:absolute;inset:0;pointer-events:none}',
    '.eldr-site .tt-lines svg{display:block;width:100%;height:100%;overflow:visible}',
    '.eldr-site .tt-lines path{fill:none;stroke:#2b3037;stroke-width:2;stroke-dasharray:3 5;transition:stroke .25s}',
    '.eldr-site .tt-lines path.on{stroke:var(--gold);stroke-dasharray:none;filter:drop-shadow(0 0 3px rgba(212,175,55,.45))}',
    '.eldr-site .tt-cell{position:absolute;transform:translateX(-50%);width:104px;display:flex;flex-direction:column;align-items:center;text-align:center}',
    '.eldr-site .tt-name{display:block;position:relative;z-index:1;margin-top:7px;padding:1px 5px;border-radius:4px;background:rgba(14,16,19,.92);font-size:12px;line-height:1.25;color:var(--muted);max-width:104px}',
    '.eldr-site .tt-node{z-index:1}',
    '.eldr-site .tt-gate{position:absolute;top:-42px;left:50%;transform:translateX(-50%);white-space:nowrap;font-size:10px;letter-spacing:.14em;text-transform:uppercase;color:var(--muted);border-top:1px dashed #2b3037;padding-top:5px;min-width:190px}',
    '.eldr-site .tt-gate.on{color:var(--gold);border-top-color:var(--gold-dim)}',
    '.eldr-site button.tt-node{all:unset;box-sizing:border-box;position:relative;width:56px;height:56px;cursor:pointer;display:block;border-radius:50%;-webkit-tap-highlight-color:transparent}',
    '.eldr-site .tt-ring{position:absolute;inset:0;border-radius:50%;border:2px solid var(--gold-dim);background:radial-gradient(circle at 50% 35%,#1b2023 0%,#0b0d0f 75%);color:var(--gold-dim);display:flex;align-items:center;justify-content:center;transition:border-color .2s,box-shadow .2s,color .2s,background .2s,transform .15s}',
    '.eldr-site .tt-ring svg{width:30px;height:30px;display:block}',
    '.eldr-site .tt-rank{position:absolute;right:-12px;bottom:-5px;font-size:10px;font-weight:600;line-height:1;padding:3px 6px;border-radius:999px;background:#0b0d0f;border:1px solid var(--line);color:var(--muted);white-space:nowrap}',
    '.eldr-site .tt-node:hover .tt-ring,.eldr-site .tt-node:focus-visible .tt-ring{transform:scale(1.07);box-shadow:0 0 0 3px rgba(212,175,55,.14),0 0 16px rgba(212,175,55,.3)}',
    '.eldr-site .tt-node:focus-visible .tt-ring{outline:2px solid var(--green);outline-offset:3px}',
    '.eldr-site .tt-node.open .tt-ring{border-color:var(--gold-dim);color:#b9982f}',
    '.eldr-site .tt-node.some .tt-ring{border-color:var(--gold);color:var(--gold);box-shadow:0 0 12px rgba(212,175,55,.28)}',
    '.eldr-site .tt-node.some .tt-rank{color:var(--gold);border-color:var(--gold-dim)}',
    '.eldr-site .tt-node.full .tt-ring{border-color:#f0d36b;color:#15120a;background:radial-gradient(circle at 50% 30%,#f3d977 0%,var(--gold) 55%,#8f7624 100%);box-shadow:0 0 18px rgba(212,175,55,.5)}',
    '.eldr-site .tt-node.full .tt-rank{color:#15120a;background:var(--gold);border-color:#f0d36b}',
    '.eldr-site .tt-node.locked{cursor:not-allowed}',
    '.eldr-site .tt-node.locked .tt-ring{border-color:#2b3037;color:#3a4048;background:#0b0d0f}',
    '.eldr-site .tt-node.locked:hover .tt-ring{transform:none;box-shadow:none}',
    '.eldr-site .tt-node.soon{cursor:default}',
    '.eldr-site .tt-node.soon .tt-ring{border-style:dashed;border-color:#2b3037;color:#3a4048}',
    '.eldr-site .tt-node.soon:hover .tt-ring{transform:none;box-shadow:none}',
    '.eldr-site .tt-node.ro{cursor:help}',
    '.eldr-site .tt-node.mine .tt-ring{box-shadow:0 0 0 3px rgba(47,179,168,.6),0 0 14px rgba(47,179,168,.35)}',
    '.eldr-site .tt-node.ballot .tt-ring{animation:eldr-ballot 2.4s ease-in-out infinite}',
    '.eldr-site li.eldr-here{color:var(--gold)}',
    '.eldr-site .cv-facts{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}',
    '.eldr-site .cv-cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:10px;margin-top:8px}',
    '.eldr-site .cv-card{all:unset;box-sizing:border-box;cursor:pointer;display:flex;flex-direction:column;gap:5px;padding:10px 12px;border:1px solid rgba(212,175,55,.22);border-radius:10px;background:rgba(255,255,255,.02);color:inherit;font:inherit}',
    '.eldr-site .cv-card:hover,.eldr-site .cv-card:focus-visible,.eldr-site .cv-card.sel{border-color:rgba(212,175,55,.6);background:rgba(212,175,55,.05)}',
    '.eldr-site .cv-card-h{display:flex;justify-content:space-between;gap:8px;align-items:baseline}',
    '.eldr-site .cv-card .cv-n{color:var(--teal);font-size:12px;font-weight:600}',
    '.eldr-site .cv-card .eldr-badge{align-self:flex-start;white-space:normal;max-width:100%;box-sizing:border-box;letter-spacing:.06em;line-height:1.35}',
    '@keyframes eldr-ballot{0%,100%{box-shadow:0 0 0 2px rgba(82,183,136,.25)}50%{box-shadow:0 0 0 5px rgba(82,183,136,.55),0 0 18px rgba(82,183,136,.4)}}',
    '.eldr-site .cv-pl{position:absolute;left:-12px;top:-6px;font-size:10px;font-weight:600;line-height:1;padding:3px 6px;border-radius:999px;background:#0b0d0f;border:1px solid rgba(47,179,168,.55);color:var(--teal);white-space:nowrap}',
    '.eldr-site section.cv-vote{border-top-color:var(--green)}',
    '.eldr-site .cv-opts{display:flex;flex-wrap:wrap;gap:8px;margin:6px 0 4px}',
    '.eldr-site .tt-node.ro:hover .tt-ring{transform:none}',
    '.eldr-site .tt-node.sel .tt-ring{box-shadow:0 0 0 3px rgba(82,183,136,.55),0 0 16px rgba(212,175,55,.25)}',
    '.eldr-site .tt-node.cap{width:68px;height:68px}',
    '.eldr-site .tt-node.cap .tt-ring{border-radius:16px;transform:rotate(45deg);border-width:2px;outline:1px solid rgba(212,175,55,.25);outline-offset:4px}',
    '.eldr-site .tt-node.cap .tt-ring svg{transform:rotate(-45deg);width:34px;height:34px}',
    '.eldr-site .tt-node.cap:hover .tt-ring,.eldr-site .tt-node.cap:focus-visible .tt-ring{transform:rotate(45deg) scale(1.06)}',
    '.eldr-site .tt-node.cap.locked:hover .tt-ring{transform:rotate(45deg)}',
    '.eldr-site .tt-node.cap .tt-rank{right:-16px;bottom:-9px}',
    '.eldr-site .tt-node.cap + .tt-name{margin-top:16px;color:var(--text)}',
    '.eldr-site .tt-node.shake{animation:eldr-shake .32s}',
    '@keyframes eldr-shake{0%,100%{transform:translateX(0)}25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}',
    '.eldr-site section.tt-sum{position:sticky;top:8px;z-index:5;padding:10px 16px;margin-bottom:14px;box-shadow:0 10px 24px rgba(0,0,0,.55)}',
    '.eldr-site .tt-total{font-family:Cinzel,Georgia,serif;font-size:19px;color:var(--gold);font-weight:700}',
    '.eldr-site .tt-acts{display:flex;gap:8px;flex-wrap:wrap}',
    '.eldr-site section.tt-cmd{margin-top:22px;border-top-color:var(--gold)}',
    '.eldr-site .tt-cmdrow{display:flex;gap:10px;align-items:center;margin:6px 0}',
    '.eldr-site .tt-save{background:var(--gold);color:#15120a;border-color:var(--gold);font-weight:600}',
    '.eldr-site .tt-save:hover{background:#f0d36b;color:#15120a}',
    '.eldr-site .tt-save[disabled]{opacity:.55;cursor:wait}',
    '.eldr-site .tt-acct{border-color:var(--gold-dim)}',
    '.eldr-site .tt-cmdrow code{flex:1;min-width:0;display:block;padding:9px 12px;font-size:13px;white-space:nowrap;overflow-x:auto;user-select:all}',
    '.eldr-site button.tt-link{all:unset;cursor:pointer;color:var(--green);text-decoration:underline;text-underline-offset:3px;font-size:inherit}',
    '.eldr-site section.tt-pick{padding:16px 18px;margin-bottom:22px;min-height:118px}',
    '.eldr-site .tt-detail h3{margin:0 0 2px;font-size:18px}',
    '.eldr-site .tt-detail p{margin:10px 0 6px}',
    '.eldr-site .tt-detail.idle p{margin:8px 0}',
    '.eldr-site .tt-step{display:flex;align-items:center;gap:12px}',
    '.eldr-site button.tt-btn{all:unset;box-sizing:border-box;width:34px;height:34px;border-radius:50%;border:1px solid var(--gold-dim);color:var(--gold);font-size:20px;line-height:1;display:flex;align-items:center;justify-content:center;cursor:pointer}',
    '.eldr-site button.tt-btn:hover,.eldr-site button.tt-btn:focus-visible{border-color:var(--gold);background:rgba(212,175,55,.12)}',
    '.eldr-site button.tt-btn[disabled]{opacity:.3;cursor:not-allowed;background:none}',
    '.eldr-site .tt-need{color:#c98a52}',
    '.eldr-site .tt-met{color:var(--green)}',
    '.eldr-site .tt-msg{color:#e0a15f;margin-top:4px}',
    '@media (max-width:860px){.eldr-site .tt-grid{grid-template-columns:1fr}}',
    '@media (prefers-reduced-motion:reduce){.eldr-site .tt-node.shake{animation:none}.eldr-site .tt-ring{transition:none}}',
    /* 1.75.0 (29 Dec): the stream-manager layout (the Archive's dashboard and the Moderation page): a status bar, a rail of
       sections, panels, tiles and stat tiles, in the Ledger's own black, gold and blue-green */
    '.eldr-site .eldr-wrap:has(.mgr),.eldr-site .eldr-shell .eldr-wrap:has(.mgr){max-width:none}',
    '.eldr-site .eldr-shell:has(.mgr){max-width:1680px}',
    '.eldr-site .eldr-sr{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}',
    '.eldr-site .mgr-ico{width:18px;height:18px;flex:none;stroke:currentColor;fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;display:block}',
    '.eldr-site .mgr-status{position:sticky;top:0;z-index:6;display:flex;flex-wrap:wrap;align-items:center;gap:8px 16px;background:rgba(14,16,19,.96);border:1px solid var(--line);border-bottom:2px solid var(--gold-dim);border-radius:10px;padding:10px 14px;margin:0 0 14px;font-size:13.5px}',
    '.eldr-site .mgr-title{font-family:Cinzel,Georgia,serif;font-weight:700;color:var(--gold);letter-spacing:.04em;font-size:15px}',
    '.eldr-site .mgr-pill{display:inline-flex;align-items:center;gap:6px;padding:3px 11px;border-radius:999px;border:1px solid var(--line);background:var(--panel2);font-weight:600;font-size:12.5px;color:var(--text);line-height:1.5}',
    '.eldr-site .mgr-pill .mgr-ico{width:14px;height:14px}',
    '.eldr-site button.mgr-pill{cursor:pointer}',
    '.eldr-site .mgr-pill.on{border-color:rgba(82,183,136,.7);color:#8fe0b8;background:rgba(82,183,136,.12)}',
    '.eldr-site .mgr-pill.on::before{content:"";width:8px;height:8px;border-radius:50%;background:var(--green);animation:mgrPulse 2s infinite}',
    '.eldr-site .mgr-pill.warn{border-color:rgba(224,161,95,.7);color:#f0c08a;background:rgba(224,161,95,.12)}',
    '.eldr-site .mgr-pill.bad{border-color:rgba(200,80,70,.8);color:#f0a097;background:rgba(200,80,70,.14)}',
    '.eldr-site .mgr-pill.gold{border-color:var(--gold-dim);color:var(--gold);background:rgba(212,175,55,.08)}',
    '.eldr-site .mgr-info{display:inline-flex;gap:6px;align-items:center;color:var(--muted)}',
    '.eldr-site .mgr-info b{color:#ece8dc;font-weight:600}',
    '.eldr-site .mgr-info.bad,.eldr-site .mgr-info.bad b{color:#f0a097}',
    '.eldr-site .mgr-end{margin-left:auto;display:flex;flex-wrap:wrap;gap:8px;align-items:center}',
    '.eldr-site .mgr-end a{font-size:12.5px}',
    '.eldr-site .mgr-body{display:grid;grid-template-columns:172px minmax(0,1fr);gap:14px;align-items:start}',
    '.eldr-site .mgr-rail{position:sticky;top:66px;display:flex;flex-direction:column;gap:2px;background:var(--panel);border:1px solid var(--line);border-radius:10px;padding:6px}',
    '.eldr-site .mgr-nav{display:flex;align-items:center;gap:10px;width:100%;padding:9px 10px;border-radius:7px;color:var(--muted);font:600 13.5px/1.3 Montserrat,system-ui,sans-serif;cursor:pointer;text-align:left}',
    '.eldr-site .mgr-nav:hover{background:var(--panel2);color:var(--text)}',
    '.eldr-site .mgr-nav:focus-visible,.eldr-site .mgr-tile:focus-visible{outline:2px solid var(--gold);outline-offset:1px}',
    '.eldr-site .mgr-nav[aria-current="page"]{background:rgba(212,175,55,.12);color:var(--gold);box-shadow:inset 3px 0 0 var(--gold)}',
    '.eldr-site .mgr-badge{margin-left:auto;min-width:20px;padding:0 6px;border-radius:999px;background:#c0703a;color:#1a0f08;font-size:11.5px;font-weight:700;text-align:center;line-height:18px}',
    '.eldr-site .mgr-stage{min-width:0}',
    '.eldr-site .mgr-stage>.eldr-note,.eldr-site .mgr-stage>.eldr-keymsg,.eldr-site .mgr-stage>.eldr-staffbar{margin:0 0 14px}',
    '.eldr-site .mgr-grid{display:grid;grid-template-columns:minmax(0,1.9fr) minmax(300px,1fr);gap:14px;align-items:start}',
    '.eldr-site .mgr-cols{display:grid;grid-template-columns:repeat(auto-fill,minmax(360px,1fr));gap:14px;align-items:start}',
    '.eldr-site .mgr-col{display:flex;flex-direction:column;gap:14px;min-width:0}',
    '.eldr-site .mgr-stage>div>.mgr-panel,.eldr-site .mgr-stage>div>.mgr-stats,.eldr-site .mgr-stage>div>.mgr-grid,.eldr-site .mgr-stage>div>.mgr-cols,.eldr-site .mgr-stage>div>.mgr-tools,.eldr-site .mgr-stage>div>.eldr-note{margin:0 0 14px}',
    '.eldr-site .mgr-stage>div>:last-child{margin-bottom:0}',
    '.eldr-site .mgr-panel{background:var(--panel);border:1px solid var(--line);border-radius:10px;padding:12px 14px;min-width:0}',
    '.eldr-site .mgr-ph{display:flex;align-items:center;gap:8px;margin:0 0 10px;color:var(--gold)}',
    '.eldr-site .mgr-ph h2{font:700 12.5px/1.3 Montserrat,system-ui,sans-serif;letter-spacing:.16em;text-transform:uppercase;margin:0;color:var(--gold)}',
    '.eldr-site .mgr-meta{margin-left:auto;font-size:12px;color:var(--muted);font-weight:400;letter-spacing:0;text-transform:none}',
    '.eldr-site .mgr-panel.warn{border-color:rgba(224,161,95,.55);box-shadow:inset 3px 0 0 #e0a15f}',
    '.eldr-site .mgr-panel.staff{border-color:rgba(168,67,58,.6);box-shadow:inset 3px 0 0 #a8433a}',
    '.eldr-site .mgr-panel.flush{padding:0;overflow:hidden}',
    '.eldr-site .mgr-panel.flush>.mgr-ph{padding:10px 14px 0}',
    '.eldr-site .mgr-panel h3{margin:14px 0 6px;font-size:14px}',
    '.eldr-site .mgr-panel p:last-child,.eldr-site .mgr-panel table:last-child{margin-bottom:0}',
    '.eldr-site .mgr-tiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:10px}',
    '.eldr-site .mgr-tile{display:flex;flex-direction:column;align-items:flex-start;gap:8px;padding:12px;border-radius:9px;border:1px solid var(--line);background:var(--panel2);color:var(--text);font:600 13.5px/1.3 Montserrat,system-ui,sans-serif;cursor:pointer;text-align:left;min-height:80px}',
    '.eldr-site .mgr-tile .mgr-ico{width:22px;height:22px;color:var(--gold)}',
    '.eldr-site .mgr-tile:hover{border-color:var(--gold-dim);background:#191d22}',
    '.eldr-site .mgr-tile.on{border-color:rgba(82,183,136,.7);background:rgba(82,183,136,.08)}',
    '.eldr-site .mgr-tile.on .mgr-ico{color:var(--green)}',
    '.eldr-site .mgr-tile.danger .mgr-ico{color:#e08a7f}',
    '.eldr-site .mgr-tile.danger:hover{border-color:#a8433a}',
    '.eldr-site .mgr-tile small{font-weight:400;color:var(--muted);font-size:11.5px}',
    '.eldr-site .mgr-stats{display:grid;grid-template-columns:repeat(auto-fill,minmax(128px,1fr));gap:10px}',
    '.eldr-site .mgr-stat{background:var(--panel2);border:1px solid var(--line);border-radius:9px;padding:10px 12px;min-width:0}',
    '.eldr-site .mgr-stat span{display:block;font-size:10.5px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:var(--muted)}',
    '.eldr-site .mgr-stat b{display:block;font-size:24px;font-weight:600;color:#ece8dc;line-height:1.3;overflow-wrap:anywhere}',
    '.eldr-site .mgr-stat b.sm{font-size:15px;line-height:1.5}',
    '.eldr-site .mgr-stat i{display:block;font-style:normal;font-size:12px;color:var(--muted)}',
    '.eldr-site .mgr-stat.warn{border-color:rgba(224,161,95,.55)}',
    '.eldr-site .mgr-prog{height:5px;background:#1b1f24;border-radius:3px;overflow:hidden;margin:6px 0 0}',
    '.eldr-site .mgr-prog>i{display:block;height:100%;background:linear-gradient(90deg,var(--green),var(--teal));border-radius:3px}',
    '.eldr-site .mgr-prog.gold>i{background:linear-gradient(90deg,var(--gold-dim),var(--gold))}',
    /* 1.79.0 (29 Dec): the Partner portal's overview */
    '.eldr-site .pt-over h2{margin:0}',
    '.eldr-site .pt-lede{font-size:16px;color:var(--text);margin:6px 0 14px}',
    '.eldr-site .pt-lede b{color:var(--gold)}',
    '.eldr-site .pt-more{font-size:13px;color:var(--muted);margin-top:10px}',
    '.eldr-site .pt-commit .pt-meter{margin:12px 0 0}',
    '.eldr-site .pt-meter .eldr-row{font-size:14px}',
    '.eldr-site .pt-meter .mgr-prog{height:10px;border-radius:5px}',
    '.eldr-site .pt-meter .mgr-prog>i{border-radius:5px}',
    '.eldr-site .pt-chart{position:relative;margin-top:6px}',
    '.eldr-site .pt-chart svg{display:block;width:100%;max-width:760px;height:auto;overflow:visible;margin:0 auto}',
    '.eldr-site .pt-over .mgr-stats{grid-template-columns:repeat(auto-fit,minmax(130px,1fr))}',
    '.eldr-site .pt-chart .tip{position:absolute;top:0;transform:translate(-50%,-100%);background:var(--panel2);border:1px solid var(--line);border-radius:6px;padding:6px 9px;font-size:12.5px;color:var(--text);white-space:nowrap;pointer-events:none;box-shadow:0 4px 14px rgba(0,0,0,.5)}',
    '.eldr-site .pt-chart .tip b{color:var(--gold)}',
    '.eldr-site .pt-last{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:10px;margin-top:10px}',
    '.eldr-site .pt-last div b{display:block;font:700 18px/1.2 Cinzel,Georgia,serif;color:var(--text)}',
    '.eldr-site .pt-last div span{font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:var(--muted)}',
    '.eldr-site .pt-goalbig{font:700 clamp(26px,4vw,38px)/1.1 Cinzel,Georgia,serif;color:var(--gold);margin:4px 0}',
    '.eldr-site .mgr-row{display:flex;align-items:center;flex-wrap:wrap;gap:4px 10px;padding:8px 0;border-bottom:1px solid var(--line);font-size:14px;min-width:0}',
    '.eldr-site .mgr-row:last-child{border-bottom:none}',
    '.eldr-site .mgr-row>.mgr-grow{flex:1 1 220px;min-width:0}',
    '.eldr-site .mgr-row .mgr-r{margin-left:auto;display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:flex-end}',
    '.eldr-site .mgr-row .mgr-sub{display:block;font-size:12px;color:var(--muted)}',
    '.eldr-site .mgr-row.done{opacity:.7}',
    '.eldr-site .mgr-row.done .mgr-what{text-decoration:line-through}',
    '.eldr-site .mgr-row .mgr-ico{color:var(--muted)}',
    '.eldr-site .mgr-row.open .mgr-ico{color:#e0a15f}',
    '.eldr-site .mgr-row.done .mgr-ico{color:var(--green)}',
    '.eldr-site .mgr-tag{display:inline-block;font-size:11px;font-weight:600;padding:1px 8px;border-radius:999px;border:1px solid var(--line);color:var(--muted);white-space:nowrap;line-height:1.6}',
    '.eldr-site .mgr-tag.ok{border-color:rgba(82,183,136,.6);color:#8fe0b8}',
    '.eldr-site .mgr-tag.gold{border-color:var(--gold-dim);color:var(--gold)}',
    '.eldr-site .mgr-tag.warn{border-color:rgba(224,161,95,.6);color:#f0c08a}',
    '.eldr-site .mgr-tag.bad{border-color:rgba(200,80,70,.7);color:#f0a097}',
    '.eldr-site .mgr-frame{display:block;width:100%;border:0;background:#000}',
    '.eldr-site .mgr-twgate{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;text-align:center;padding:28px 18px;min-height:180px;color:var(--muted);font-size:14px}',
    '.eldr-site .mgr-twgate p{margin:0;max-width:420px}',
    '.eldr-site .mgr-twlink{display:flex;align-items:center;justify-content:center;min-height:120px;padding:18px;text-align:center;color:var(--gold);font-weight:600;text-decoration:none;background:#000}',
    '.eldr-site .mgr-video{aspect-ratio:16/9}',
    '.eldr-site .mgr-chat{height:620px}',
    '.eldr-site .mgr-np{padding:10px 14px 12px;border-top:1px solid var(--line)}',
    '.eldr-site .mgr-np b{font-size:16px;color:#ece8dc;font-weight:600}',
    '.eldr-site .mgr-vote{margin:0 0 10px}',
    '.eldr-site .mgr-vote .mgr-row{border:none;padding:0}',
    '.eldr-site .mgr-tools{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:0 0 10px}',
    '.eldr-site .mgr-tools .eldr-search{margin:0;flex:1 1 220px;max-width:none}',
    '.eldr-site .mgr-edit{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:8px 0 2px;padding:8px;background:var(--panel2);border-radius:8px;width:100%}',
    '.eldr-site .mgr-edit input{flex:1 1 160px;min-width:0}',
    '.eldr-site .mgr-panel .eldr-bars{margin:0 0 8px}',
    '@keyframes mgrPulse{0%,100%{opacity:1}50%{opacity:.3}}',
    '@media (max-width:1180px){.eldr-site .mgr-grid{grid-template-columns:minmax(0,1fr)}.eldr-site .mgr-chat{height:480px}}',
    '@media (max-width:760px){.eldr-site .mgr-body{grid-template-columns:minmax(0,1fr)}.eldr-site .mgr-rail{position:static;flex-direction:row;overflow-x:auto;padding:4px;scrollbar-width:thin}.eldr-site .mgr-nav{width:auto;white-space:nowrap;flex:none}.eldr-site .mgr-nav[aria-current="page"]{box-shadow:inset 0 -2px 0 var(--gold)}.eldr-site .mgr-status{position:static}.eldr-site .mgr-chat{height:420px}.eldr-site .mgr-tiles{grid-template-columns:repeat(2,minmax(0,1fr))}.eldr-site .mgr-cols{grid-template-columns:minmax(0,1fr)}.eldr-site .mgr-stats{grid-template-columns:repeat(2,minmax(0,1fr))}}',
    '@media (max-width:620px){',
    '  .eldr-site{padding:30px 12px 44px;border-radius:0}',
    '  .eldr-site section.eldr-card{padding:16px 14px 10px}',
    '  .eldr-site table.stack thead{display:none}',
    '  .eldr-site table.stack tr{display:block;padding:10px 0;border-bottom:1px solid var(--line)}',
    '  .eldr-site table.stack tr:last-child{border-bottom:none}',
    '  .eldr-site table.stack td{display:block;width:100% !important;border:none;padding:2px 0}',
    '  .eldr-site table.stack td:first-child{margin-bottom:4px}',
    '  .eldr-site table.stack tr.eldr-offrow{background:rgba(122,42,36,.16);box-shadow:inset 3px 0 0 #a23b33;padding-left:12px;padding-right:8px}',
    '  .eldr-site table.stack tr.eldr-offrow>td{background:none;box-shadow:none}',
    '  .eldr-site code{white-space:normal}',
    '  .eldr-site nav.eldr-chips{display:none}',
    '  .eldr-site nav.eldr-nav .eldr-chip.near{display:none}',
    '  .eldr-site nav.eldr-nav{margin-top:-8px}',
    '  .eldr-site .tt-cell{width:84px}',
    '  .eldr-site .tt-name{font-size:11px;max-width:84px}',
    '  .eldr-site .tt-cmdrow{flex-wrap:wrap}',
    '  .eldr-site .tt-cmdrow code{flex-basis:100%}',
    '  .eldr-site ol.cg-stars{columns:1}',
    '  .eldr-site select.eldr-jump{display:block}',
    '  .eldr-site .st-entry{grid-template-columns:1fr;gap:.4rem}',
    '  .eldr-site .st-num{text-align:left}',
    '}',
    '@media (prefers-reduced-motion:reduce){.eldr-site *{transition:none !important;animation:none !important}}'
  ].join('\n');

  // ------------------------------------------------------------------ page frame
  function head(opts, title, tag, intro) {
    if (opts.noTitle) return null;
    return el('header', { class: 'eldr-head' }, [
      el('p', { class: 'eldr-tag', text: tag || 'Embrace the Tentacle' }),
      el('h1', { text: title }),
      intro ? el('p', { class: 'eldr-intro', text: intro }) : null
    ]);
  }
  function foot(updated, extra) {
    return el('footer', { class: 'eldr-foot' }, [
      extra || null,
      updated ? el('div', { class: 'eldr-upd', text: 'Last written ' + ago(updated) }) : null,
      el('span', { class: 'sig', text: 'The Tentacle Union' })
    ]);
  }
  function empty(t) { return el('div', { class: 'eldr-empty', text: t }); }
  function failed() { return empty('The Ledger could not be read just now. Try again in a moment.'); }

  // ================================================================== STORY
  function roman(n) { var v = [[50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']], r = ''; v.forEach(function (p) { while (n >= p[0]) { r += p[1]; n -= p[0]; } }); return r; }
  function story(ctx) {
    return Promise.all([load('story_chapters.json'), loadOpt('story_state.json')]).then(function (r) {
      var chapters = Array.isArray(r[0]) ? r[0] : (r[0] && r[0].chapters) || [];
      var state = r[1] || { unlocked: [], counters: {} };
      var unlocked = state.unlocked || [], counters = state.counters || {};
      ctx.root.classList.add('eldr-story');
      var open = 0;
      var list = el('ol', { class: 'st-entries' });
      chapters.forEach(function (ch, i) {
        var isOpen = !ch.unlock || unlocked.indexOf(ch.id) >= 0;
        if (isOpen) open++;
        var body = el('div', { class: 'st-body' });
        body.appendChild(el('h2', { text: isOpen ? ch.title : 'A sealed page' }));
        if (isOpen) {
          var t = el('div', { class: 'st-text' });
          String(ch.text || '').split(/\n\s*\n/).forEach(function (para) { if (para.trim()) t.appendChild(el('p', { text: para.trim() })); });
          body.appendChild(t);
        } else {
          var g = el('div', { class: 'st-ghost', 'aria-hidden': 'true' });
          [96, 88, 92, 61].forEach(function (w) { g.appendChild(el('span', { style: { width: w + '%' } })); });
          body.appendChild(g);
          var have = Number(counters[ch.unlock.counter] || 0), need = Number(ch.unlock.value || 1);
          var pr = (state.progress || {})[ch.id], parts = pr && pr.parts && pr.parts.length ? pr.parts : null;
          if (parts && parts.length === 1) { have = Number(parts[0].have); need = Number(parts[0].need); }
          var p100 = pr && pr.pct != null ? Math.min(100, Number(pr.pct)) : pct(have, need);
          var goalKids = [el('div', { class: 'eldr-row' }, [
            el('span', { class: 'h', text: ch.unlock.hint || ('Reach ' + num(need) + ' ' + ch.unlock.counter) }),
            el('span', { class: 'n', text: parts && parts.length > 1 ? Math.floor(p100) + '%' : num(Math.min(have, need)) + ' / ' + num(need) })
          ])];
          if (parts && parts.length > 1) parts.forEach(function (p) {
            goalKids.push(el('div', { class: 'eldr-row st-part' + (p.have >= p.need ? ' done' : '') }, [el('span', { text: p.label }), el('span', { class: 'n', text: num(p.have) + ' / ' + num(p.need) })]));
          });
          goalKids.push(bar(p100));
          if (pr && pr.wait) goalKids.push(el('div', { class: 'st-wait', text: pr.wait.charAt(0).toUpperCase() + pr.wait.slice(1) }));
          body.appendChild(el('div', { class: 'st-goal' }, goalKids));
        }
        list.appendChild(el('li', { class: 'st-entry' + (isOpen ? '' : ' sealed') }, [el('div', { class: 'st-num', text: roman(i + 1) }), body]));
      });
      var h = head(ctx.opts, 'The Eldritch Ledger', "The congregation's story",
        'Every soul who speaks on stream signs the Ledger. As the congregation banishes, feeds, chants and dies together, new pages are revealed.');
      if (h) h.appendChild(el('p', { class: 'st-count', html: '<b>' + open + '</b> of <b>' + chapters.length + '</b> pages revealed' }));
      return [h, chapters.length ? list : empty('The Ledger is still blank.'), foot(state.updated, el('div', { text: 'Pages unlock live on stream. Type !story in chat to see the next goal.' }))];
    });
  }

  // ================================================================== SWITCHED OFF (12 Nov)
  // What is off right now comes from the publisher (sounds.json / fx.json "off" and "enabled", {off} in commands.md).
  // One thing off: its row turns red with a tag. A whole system off: its card folds to the red name bar; click to open.
  function offTag(word) { return el('span', { class: 'eldr-badge red eldr-offtag', text: word }); }
  function offRow(tr, word) {
    tr.classList.add('eldr-offrow');
    var td = tr.firstChild; if (td && word) td.appendChild(offTag(word));
    return tr;
  }
  function foldOff(section, word, open) {
    var h2 = section.querySelector('h2'); if (!h2) return section;
    section.classList.add('eldr-off');
    if (open) section.classList.add('eldr-open');
    var btn = el('button', { class: 'eldr-offtoggle', type: 'button', 'aria-expanded': String(!!open) });
    while (h2.firstChild) btn.appendChild(h2.firstChild);
    btn.appendChild(offTag(word));
    btn.appendChild(el('span', { class: 'eldr-chev', 'aria-hidden': 'true', text: '\u25BE' }));
    btn.addEventListener('click', function () { var o = section.classList.toggle('eldr-open'); btn.setAttribute('aria-expanded', String(o)); });
    h2.appendChild(btn);
    return section;
  }

  // ================================================================== COMMANDS (from commands.md)
  function inline(s) {
    var out = esc(s);
    out = out.replace(/`([^`]+)`/g, function (_, c) { return '<code>' + c + '</code>'; });
    out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    out = out.replace(/(^|[^*\w])\*([^*\n]+)\*(?!\w)/g, '$1<em>$2</em>');
    out = out.replace(/\[([^\]]+)\]\(((?:https?:\/\/|\/)[^)\s]+)\)/g, function (_, t, u) {   // 1.20.0: our own pages open in the same tab
      var own = u.charAt(0) === '/' || /^https?:\/\/([a-z0-9-]+\.)?eldritzh\.com(\/|$)/i.test(u);
      return '<a href="' + u + '"' + (own ? '' : ' target="_blank" rel="noopener"') + '>' + t + '</a>';
    });
    out = out.replace(/Eldritch Pacts?/g, function (m) { return '<span class="ep">' + m + '</span>'; });
    return out;
  }
  function cells(line) {
    // split on | but not on \| (an escaped pipe inside a cell, e.g. `on\|off`)
    return line.trim().replace(/^\|/, '').replace(/([^\\])\|$/, '$1').replace(/\\\|/g, '\u0000').split('|')
      .map(function (c) { return c.replace(/\u0000/g, '|').trim(); });
  }
  function parseMd(md) {
    // 1.38.0: <!-- admin --> … <!-- /admin --> (only in an admin's copy: the forge leaves them out for others) become an
    // admin block; every other HTML comment is left out
    md = String(md || '').replace(/\r/g, '').replace(/^[ \t]*<!--\s*admin\s*-->[ \t]*$/gim, '\u0001admin').replace(/^[ \t]*<!--\s*\/admin\s*-->[ \t]*$/gim, '\u0001/admin')
      .replace(/<!--[\s\S]*?-->/g, '');
    var lines = md.split('\n'), inAdmin = false;
    var doc = { title: '', intro: [], sections: [] }, cur = null, para = [];
    function flush() {
      if (!para.length) return;
      var t = para.join(' ').trim(); para = [];
      if (!t || /^\(Master copy/i.test(t)) return;
      (cur ? cur.blocks : doc.intro).push({ type: 'p', text: t });
    }
    for (var i = 0; i < lines.length; i++) {
      var ln = lines[i];
      if (/^#\s+/.test(ln)) { flush(); doc.title = ln.replace(/^#\s+/, '').replace(/[⛧✦☩✠]/g, '').trim(); continue; }
      if (ln === '\u0001admin' || ln === '\u0001/admin') { flush(); inAdmin = ln === '\u0001admin'; (cur ? cur.blocks : doc.intro).push({ type: inAdmin ? 'adminStart' : 'adminEnd' }); continue; }
      if (/^##\s+/.test(ln)) {
        flush();
        var ttl = ln.replace(/^##\s+/, '').trim(), offH = /\s*\{off\}\s*$/.test(ttl);   // {off}: the whole system is switched off
        var hb = /\{handbook\}/.test(ttl), adm = /\{admin\}/.test(ttl);                   // 1.38.0: a handbook chapter, admin only
        ttl = ttl.replace(/\s*\{(handbook|admin)\}/g, '');
        cur = { title: ttl.replace(/\s*\{off\}\s*$/, ''), off: offH, handbook: hb, admin: adm, blocks: [] }; doc.sections.push(cur); continue;
      }
      if (/^###\s+/.test(ln)) { flush(); (cur ? cur.blocks : doc.intro).push({ type: 'h3', text: ln.replace(/^###\s+/, '') }); continue; }
      if (/^\s*(-{3,}|\*{3,})\s*$/.test(ln)) { flush(); continue; }
      if (/^\s*\|/.test(ln)) {
        flush();
        var rows = [];
        while (i < lines.length && /^\s*\|/.test(lines[i])) { rows.push(lines[i]); i++; }
        i--;
        var hdr = cells(rows[0]), body = rows.slice(1).filter(function (r) { return !/^\s*\|?\s*:?-{2,}/.test(r); }).map(cells);
        body.forEach(function (r) { if (/^\{off\}\s*/.test(r[0] || '')) { r[0] = r[0].replace(/^\{off\}\s*/, ''); r.off = true; } });   // {off}: this one is switched off
        (cur ? cur.blocks : doc.intro).push({ type: 'table', head: hdr, rows: body });
        continue;
      }
      if (/^\s*\d+[.)]\s+/.test(ln)) {   // 1.38.0: numbered lists
        flush();
        var oi = [];
        while (i < lines.length && /^\s*\d+[.)]\s+/.test(lines[i])) { oi.push(lines[i].replace(/^\s*\d+[.)]\s+/, '')); i++; }
        i--;
        (cur ? cur.blocks : doc.intro).push({ type: 'ol', items: oi });
        continue;
      }
      if (/^\s*[-*]\s+/.test(ln)) {
        flush();
        var items = [];
        while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) { items.push(lines[i].replace(/^\s*[-*]\s+/, '')); i++; }
        i--;
        (cur ? cur.blocks : doc.intro).push({ type: 'ul', items: items });
        continue;
      }
      if (!ln.trim()) { flush(); continue; }
      para.push(ln.trim());
    }
    flush();
    return doc;
  }
  function blockNode(b, offWord, offAll) {
    if (b.type === 'p') return el('p', { class: 'eldr-note', html: inline(b.text) });
    if (b.type === 'h3') return el('h3', { html: inline(b.text) });
    if (b.type === 'adminStart' || b.type === 'adminEnd') return el('span', { class: 'eldr-admark', 'data-admin': b.type === 'adminStart' ? '1' : '0' });
    if (b.type === 'ol') return el('ol', null, b.items.map(function (t) { return el('li', { html: inline(t) }); }));
    if (b.type === 'ul') return el('ul', { class: b.items.some(function (t) { return /^\[( |x)\]\s/i.test(t); }) ? 'eldr-checks' : null }, b.items.map(function (t) {
      var m = t.match(/^\[( |x)\]\s+/i);   // 1.38.0: "- [ ] …" is a tick box (kept in this browser by the handbook)
      if (!m) return el('li', { html: inline(t) });
      var rest = t.slice(m[0].length);
      return el('li', { class: 'eldr-check' }, [el('label', null, [el('input', { type: 'checkbox', 'data-ck': slug(rest).slice(0, 60) }), el('span', { html: inline(rest) })])]);
    }));
    var t = el('table', { class: 'stack' });
    t.appendChild(el('thead', null, el('tr', null, b.head.map(function (h) { return el('th', { html: inline(h) }); }))));
    var tb = el('tbody');
    b.rows.forEach(function (r) {
      var tr = el('tr', null, r.map(function (c, j) { return el('td', { html: inline(c), style: j === 0 ? { width: '36%' } : null }); }));
      tb.appendChild(r.off || offAll ? offRow(tr, offWord || 'sealed') : tr);
    });
    t.appendChild(tb);
    return t;
  }
  // 1.49.0 (20 Dec, step 6 of the page review): the Commands page's parts link to the page that explains them
  var CMD_GUIDES = [[/your ledger/i, 'investigator', ''], [/the delve|the stars are right|pickman/i, 'deep', ''], [/night fishing/i, 'fishing', ''],
    [/pact wheel/i, 'pacts', ''], [/summoning circles/i, 'pacts', '#part-circles'], [/^\W*sounds/i, 'sounds', ''], [/effects, support/i, 'rift', ''],
    [/esoteric order/i, 'investigator', '#tab-order'], [/the cults|nemeses|feed tsathoggua/i, 'congregation', ''], [/miskatonic|treasure goblins/i, 'winners', ''],
    [/remembrance/i, 'remembrance', ''], [/the merchant from leng/i, 'fair', '']];
  function cmdGuide(ctx, title) {
    for (var i = 0; i < CMD_GUIDES.length; i++) {
      if (!CMD_GUIDES[i][0].test(title)) continue;
      var p = navPages(ctx).filter(function (x) { return x.page === CMD_GUIDES[i][1]; })[0];
      if (!p) return null;
      return el('p', { class: 'eldr-small cmd-guide' }, [el('a', { href: navHref(p) + CMD_GUIDES[i][2], text: 'How it works: ' + p.label + ' →' })]);
    }
    return null;
  }
  function commands(ctx) {
    return load('commands.md', true).then(function (md) {
      var doc = parseMd(md);
      var nodes = [];
      var h = head(ctx.opts, doc.title || 'The Eldritch Ledger', 'Embrace the Tentacle', '');
      if (h) {
        var introP = h.querySelector('.eldr-intro');
        doc.intro.forEach(function (b) { if (b.type === 'p' && !introP) h.appendChild(introP = el('p', { class: 'eldr-intro', html: inline(b.text.replace(/^\*|\*$/g, '')) })); });
      }
      nodes.push(h);
      var secs = doc.sections.map(function (s) {
        var id = 'eldr-' + slug(s.title.replace(/^[^\w]+/, ''));
        var gl = cmdGuide(ctx, s.title);   // 1.49.0: each part links its own page on the Ledger
        var node = el('section', { class: 'eldr-card', id: id }, [el('h2', { html: inline(s.title) }), gl, aboutBox(guideFor(ctx, s.title))]
          .concat(s.blocks.map(function (b) { return blockNode(b, 'sealed', s.off); })));
        if (s.off) foldOff(node, 'sealed');
        return { s: s, id: id, node: node };
      });
      var search = el('input', { class: 'eldr-search', type: 'search', placeholder: 'Find a command…', 'aria-label': 'Find a command' });
      var nav = el('nav', { class: 'eldr-chips', 'aria-label': 'Sections' }, secs.map(function (x) {
        return el('a', { class: 'eldr-chip', href: '#' + x.id, text: x.s.title.replace(/^[^\w]+/, '').trim(),
          onclick: function (e) { e.preventDefault(); goTo(x); } });
      }));
      // Phones: 29 chips in a sideways strip were unreachable (the swipe gets eaten by the shop page), so show a picker instead.
      var jump = el('select', { class: 'eldr-select eldr-jump', 'aria-label': 'Jump to a section',
        onchange: function () { var x = secs[+jump.value]; jump.selectedIndex = 0; if (x) goTo(x); } },
        [el('option', { value: '', text: 'Jump to a section…' })].concat(secs.map(function (x, i) {
          return el('option', { value: String(i), text: x.s.title.replace(/^[^\w]+/, '').replace(/\*/g, '').trim() });
        })));
      function goTo(x) {
        if (search.value) { search.value = ''; search.dispatchEvent(new Event('input')); }
        if (x.s.off && !x.node.classList.contains('eldr-open')) { var tg = x.node.querySelector('.eldr-offtoggle'); if (tg) tg.click(); }
        x.node.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      search.addEventListener('input', function () {
        var q = search.value.trim().toLowerCase();
        secs.forEach(function (x) {
          var any = false;
          x.node.querySelectorAll('tbody tr').forEach(function (tr) { var hit = !q || tr.textContent.toLowerCase().indexOf(q) >= 0; tr.style.display = hit ? '' : 'none'; if (hit) any = true; });
          var title = x.s.title.toLowerCase().indexOf(q) >= 0;
          if (title && q) x.node.querySelectorAll('tbody tr').forEach(function (tr) { tr.style.display = ''; });
          x.node.style.display = (!q || any || title) ? '' : 'none';
          x.node.classList.toggle('eldr-peek', !!q && (any || title));   // a folded (switched-off) section opens while it matches
        });
      });
      nodes.push(el('div', { class: 'eldr-jumpbox' }, [nav, jump]), search);
      secs.forEach(function (x) { nodes.push(x.node); });
      nodes.push(foot(ctx.site && ctx.site.files && ctx.site.files['commands.md']));
      return staffSections(ctx).then(function (staff) {
        if (staff.length) nodes.splice(1, 0, staff[0]); if (staff.length > 1) nodes.splice(4, 0, el('div', null, staff.slice(1)));
        if (!staffCan() && ctx.site && ctx.site.staffApi) nodes.push(staffSignIn());
        return nodes;
      });
    });
  }

  // ================================================================== PACTS (wheel lists + what is sealed now)
  function pacts(ctx) {
    return load('pacts.json').then(function (d) {
      var games = (d.games || []).filter(function (g) { return g.items && g.items.length; });
      var wheel = d.wheel || null;
      var current = d.current || '';
      var st = ctx.state;
      if (!st.game) st.game = ctx.opts.game || current || (games[0] && games[0].slug) || '';
      var out = [head(ctx.opts, 'The Pact Wheel', 'Spend a Pact, bind a challenge',
        'Every game has its own list of Pacts. !pact spins the wheel over the list of the game being played, and the challenge it lands on is sealed until Dave pulls it off.')];

      // sealed now
      if (wheel && wheel.entries && wheel.entries.length) {
        var open = wheel.entries.filter(function (e) { return e.status === 'open' || e.status === 'done'; });
        var sec = el('section', { class: 'eldr-card' }, [
          el('div', { class: 'eldr-row' }, [
            el('h2', { text: 'Sealed right now' + (wheel.game ? ' · ' + wheel.game : '') }),
            el('span', { class: 'eldr-badge gold', text: 'Pool ' + num(wheel.pool) + ' Madness' })
          ])
        ]);
        if (!wheel.enabled) sec.appendChild(el('p', { class: 'eldr-muted', text: 'The wheel is closed between streams. These are the last sealed Pacts.' }));
        if (!open.length) sec.appendChild(empty('Nothing is sealed yet. Spin with !pact in chat.'));
        open.forEach(function (e) {
          var tx = e.display || e.text;
          sec.appendChild(el('div', { class: 'pa-slot' + (e.status === 'done' ? ' done' : '') }, [
            el('span', { class: 'id', text: '#' + e.id }),
            el('span', { class: 'tx', text: tx }),
            e.kind === 'eldritch' ? el('span', { class: 'eldr-badge teal', text: 'Eldritch' }) : null,
            e.status === 'done' ? el('span', { class: 'eldr-badge green', text: 'Done' }) : null,
            e.user ? el('span', { class: 'eldr-muted eldr-small', text: e.user }) : null
          ]));
        });
        out.push(sec);
      }

      if (!games.length) { out.push(empty('No game lists have been written yet.')); return out.concat(foot(d.updated)); }

      var g = games.filter(function (x) { return x.slug === st.game; })[0] || games[0];
      var tools = el('div', { class: 'pa-tools' });
      var pick = el('select', { class: 'eldr-select', 'aria-label': 'Game' }, games.map(function (x) {
        return el('option', { value: x.slug, text: x.name + ' (' + x.items.length + ')' + (x.slug === current ? ' · live' : ''), selected: x.slug === g.slug });
      }));
      var search = el('input', { class: 'eldr-search', type: 'search', placeholder: 'Find a Pact…', 'aria-label': 'Find a Pact', value: st.q || '' });
      tools.appendChild(pick); tools.appendChild(search);

      var listSec = el('section', { class: 'eldr-card' });
      function draw() {
        var game = games.filter(function (x) { return x.slug === st.game; })[0] || games[0];
        var q = (st.q || '').toLowerCase();
        listSec.innerHTML = '';
        listSec.appendChild(el('div', { class: 'eldr-row' }, [
          el('h2', { text: game.name }),
          el('span', { class: 'eldr-badge' + (game.slug === current ? ' green' : ''), text: game.items.length + ' Pacts' + (game.slug === current ? ' · on the wheel' : '') })
        ]));
        var sealed = {};
        if (wheel && wheel.entries && game.slug === current) wheel.entries.forEach(function (e) { if (e.status === 'open') sealed[(e.text || '').toLowerCase()] = 1; });
        var ul = el('ul', { class: 'pa-list' });
        game.items.forEach(function (it) {
          var hay = (it.name + ' ' + (it.note || '')).toLowerCase();
          if (q && hay.indexOf(q) < 0) return;
          var on = sealed[it.name.toLowerCase()];
          ul.appendChild(el('li', { class: 'pa-item' + (on ? ' on' : '') }, [
            el('div', { class: 'eldr-row' }, [
              el('span', { class: 'nm', text: it.name }),
              it.target ? el('span', { class: 'eldr-badge gold', text: '× ' + it.target }) : null,
              on ? el('span', { class: 'eldr-badge green', text: 'sealed' }) : null
            ]),
            it.note ? el('div', { class: 'ds', text: it.note }) : null
          ]));
        });
        listSec.appendChild(ul.childNodes.length ? ul : empty('No Pact matches that.'));
        listSec.appendChild(el('p', { class: 'eldr-note eldr-small', html: 'A number like <strong>× 5</strong> means it counts: five of them before it is done. Add your own with <code>!pactadd &lt;text&gt; [count]</code> (free while a list is short).' }));
      }
      pick.addEventListener('change', function () { st.game = pick.value; draw(); });
      search.addEventListener('input', function () { st.q = search.value; draw(); });
      draw();
      out.push(tools, listSec, foot(d.updated));
      return out;
    });
  }

  // ================================================================== CIRCLES (summonings)
  function circles(ctx) {
    return load('circles.json').then(function (d) {
      var out = [head(ctx.opts, 'Summoning Circles', 'Feed the circle, choose the game',
        'Pledge Madness, Pacts or real offerings to a game. When a circle is bound, Dave owes it time in that game before its deadline. Miss it, and every offering comes back with interest.')];
      var s = d.stats || {};
      out.push(el('div', { class: 'eldr-stats' }, [
        el('div', { class: 'eldr-stat' }, [el('b', { text: (s.keptPct != null ? s.keptPct : 100) + '%' }), el('span', { text: 'Circles kept' })]),
        el('div', { class: 'eldr-stat' }, [el('b', { text: num(s.fulfilled) }), el('span', { text: 'Fulfilled' })]),
        el('div', { class: 'eldr-stat' }, [el('b', { text: s.avgDays ? Number(s.avgDays).toFixed(1) : '-' }), el('span', { text: 'Days to fulfil' })]),
        el('div', { class: 'eldr-stat' }, [el('b', { text: '€' + num(Math.round((s.centsFulfilled || 0) / 100)) }), el('span', { text: 'Offered by the faithful' })])
      ]));
      var cs = (d.circles || []).filter(function (c) { return c.status !== 'proposed'; });
      var prop = (d.circles || []).filter(function (c) { return c.status === 'proposed'; });
      var grid = el('div', { class: 'eldr-grid' });
      cs.forEach(function (c) {
        var bound = c.status === 'bound';
        var p = bound ? pct(c.min, c.reqMin) : pct(c.raised, c.target);
        grid.appendChild(el('article', { class: 'ci' + (bound ? ' bound' : '') + (c.active ? ' active' : '') }, [
          el('div', { class: 'eldr-row' }, [
            el('h3', null, [el('span', { class: 'id', text: '#' + c.id }), c.game]),
            c.kind === 'sponsored' ? el('span', { class: 'eldr-badge teal', text: 'Pact with ' + (c.sponsor || 'a partner') })
              : el('span', { class: 'eldr-badge ' + (bound ? 'gold' : 'green'), text: bound ? 'Bound' : 'Gathering' })
          ]),
          bar(p, bound ? 'gold' : ''),
          el('div', { class: 'eldr-row eldr-small' }, [
            el('span', { text: bound ? hm(c.min) + ' of ' + hm(c.reqMin) + ' given' : kfmt(c.raised) + ' / ' + kfmt(c.target) + ' Essence' }),
            el('span', { class: 'eldr-muted', text: bound ? left(c.deadline) : (c.reqMin ? 'then ' + hm(c.reqMin) + ' of stream' : '') })
          ]),
          c.sessionsNeed ? el('div', { class: 'eldr-small eldr-muted', text: c.sessions + ' of ' + c.sessionsNeed + ' streams done' }) : null,
          el('div', { class: 'eldr-small eldr-muted', text: (c.summoners || 0) + (c.summoners === 1 ? ' summoner' : ' summoners') + (c.cents ? ' · €' + (c.cents / 100).toFixed(2) + ' offered' : '') }),
          c.active ? el('div', { class: 'eldr-small', style: { color: 'var(--green)' }, text: 'Dave stands in this circle right now.' }) : null,
          el('div', { class: 'eldr-small' }, [el('code', { text: '!circle ' + c.id + ' 500' }), ' or cheer with ', el('code', { text: 'circle' + c.id })])
        ]));
      });
      out.push(el('section', { class: 'eldr-card' }, [el('h2', { text: 'Burning now' }), cs.length ? grid : empty('No circle burns right now. Propose one with !circle propose <game>.')]));
      if (prop.length) out.push(el('section', { class: 'eldr-card' }, [el('h2', { text: 'Proposed' }),
        el('p', { text: prop.map(function (c) { return '#' + c.id + ' ' + c.game; }).join(' · ') }),
        el('p', { class: 'eldr-muted eldr-small', text: 'Staff approve a proposal and set its target.' })]));
      var hist = d.history || [];
      if (hist.length) {
        var t = el('table', { class: 'stack' });
        t.appendChild(el('thead', null, el('tr', null, ['Circle', 'Outcome', 'Time given', 'Summoners', 'Closed'].map(function (x, i) { return el('th', { text: x, class: i > 1 ? 'num' : null }); }))));
        var tb = el('tbody');
        hist.forEach(function (h) {
          var ok = h.status === 'fulfilled', why = String(h.status || '').replace('broken:', '');
          tb.appendChild(el('tr', null, [
            el('td', null, [el('span', { class: 'eldr-muted', text: '#' + h.id + ' ' }), h.game, h.sponsor ? el('span', { class: 'eldr-muted', text: ' · ' + h.sponsor }) : null]),
            el('td', null, el('span', { class: 'eldr-badge ' + (ok ? 'green' : 'red'), text: ok ? 'Fulfilled' : (why === 'faded' ? 'Faded' : why === 'expired' ? 'Expired' : 'Broken') })),
            el('td', { class: 'num', text: h.reqMin ? hm(h.min) + ' / ' + hm(h.reqMin) : hm(h.min) }),
            el('td', { class: 'num', text: num(h.summoners) + (h.top ? ' · ' + h.top : '') }),
            el('td', { class: 'num', text: day(h.ended) })
          ]));
        });
        t.appendChild(tb);
        out.push(el('section', { class: 'eldr-card' }, [el('h2', { text: 'The record' }), t]));
      }
      out.push(foot(d.now ? d.now : null));
      return out;
    });
  }

  // ================================================================== CODEX (achievements + leaderboards)
  function codex(ctx) {
    return load('codex.json').then(function (d) {
      var st = ctx.state;
      var out = [head(ctx.opts, 'The Codex', 'Revelations of the Tentacle Union',
        'Achievements earned on stream, across Twitch and YouTube. Link your accounts with !link so they count together. !codex hide keeps you off this page.')];
      var boards = (d.leaderboards || []).filter(function (b) { return (b.allTime && b.allTime.length) || (b.month && b.month.length); });
      if (boards.length) {
        if (!st.board) st.board = boards[0].stat;
        if (!st.period) st.period = 'allTime';
        var sec = el('section', { class: 'eldr-card' });
        var pick = el('select', { class: 'eldr-select', 'aria-label': 'Leaderboard' }, boards.map(function (b) { return el('option', { value: b.stat, text: b.label || b.stat, selected: b.stat === st.board }); }));
        var per = el('div', { class: 'eldr-chips', style: { margin: '0', justifyContent: 'flex-start' } });
        var tableBox = el('div');
        function drawBoard() {
          var b = boards.filter(function (x) { return x.stat === st.board; })[0] || boards[0];
          per.innerHTML = '';
          [['allTime', 'All time'], ['month', 'This month']].forEach(function (p) {
            if (p[0] === 'month' && !b.month) return;
            per.appendChild(el('button', { class: 'eldr-chip', type: 'button', 'aria-pressed': String(st.period === p[0]), text: p[1], onclick: function () { st.period = p[0]; drawBoard(); } }));
          });
          var rows = b[st.period] || b.allTime || [];
          tableBox.innerHTML = '';
          if (!rows.length) { tableBox.appendChild(empty('Nobody yet. Be the first.')); return; }
          var t = el('table', { class: 'cx-top' });
          var tb = el('tbody');
          rows.forEach(function (r) { tb.appendChild(el('tr', null, [el('td', { text: '#' + r.rank }), el('td', { text: r.name }), el('td', { class: 'num', text: num(r.value) })])); });
          t.appendChild(tb); tableBox.appendChild(t);
        }
        pick.addEventListener('change', function () { st.board = pick.value; drawBoard(); });
        sec.appendChild(el('h2', { text: 'The Ledger of Names' }));
        sec.appendChild(el('div', { class: 'cx-controls' }, [pick, per]));
        sec.appendChild(tableBox);
        drawBoard();
        out.push(sec);
      }
      // 12 Dec: the Feats: only the very first to get there holds one; the rest show the three closest
      var feats = (d.achievements || []).filter(function (a) { return a.feat; });
      if (feats.length) {
        var fs = el('section', { class: 'eldr-card' }, [el('div', { class: 'eldr-row' }, [el('h2', { text: 'The Feats' }),
          el('span', { class: 'eldr-badge gold', text: feats.filter(function (a) { return a.holder; }).length + ' of ' + feats.length + ' claimed' })]),
          el('p', { class: 'eldr-small eldr-muted', text: 'Only the very first to get there holds a Feat and its title. Everyone else still gets the achievements on the way.' })]);
        feats.forEach(function (a) {
          var who = a.holder ? el('span', { class: 'ds', html: 'Claimed by <b>' + esc(a.holder) + '</b>' + (a.title ? ' · title: ' + esc(a.title) : '') })
            : el('span', { class: 'ds', text: 'Unclaimed' + (a.title ? ' · title: ' + a.title : '') + ((a.closest || []).length ? ' · closest: ' + a.closest.map(function (c) { return c.name + ' (' + c.pct + '%)'; }).join(', ') : '') });
          fs.appendChild(el('div', { class: 'cx-ach' }, [el('span', { class: 'nm', text: a.name }),
            el('span', { class: 'eldr-badge' + (a.holder ? ' gold' : ''), text: a.holder ? 'Claimed' : 'Open' }),
            a.desc ? el('span', { class: 'ds', text: a.desc }) : null, who, a.flavor ? el('span', { class: 'fl', text: a.flavor }) : null]));
        });
        out.push(fs);
      }
      var achs = (d.achievements || []).filter(function (a) { return !a.feat; });
      if (achs.length) {
        var catName = {}, catOrder = [];
        (d.categories || []).forEach(function (c) { catName[c.id] = c.name; catOrder.push(c.id); });
        var byCat = {};
        achs.forEach(function (a) { var k = a.category || 'other'; (byCat[k] = byCat[k] || []).push(a); if (catOrder.indexOf(k) < 0) catOrder.push(k); });
        var total = achs.length, unlockedAny = achs.filter(function (a) { return a.unlocked > 0; }).length;
        var sec2 = el('section', { class: 'eldr-card' }, [el('div', { class: 'eldr-row' }, [el('h2', { text: 'Revelations' }), el('span', { class: 'eldr-badge gold', text: unlockedAny + ' of ' + total + ' found by someone' })])]);
        var search = el('input', { class: 'eldr-search', type: 'search', placeholder: 'Find a Revelation…', 'aria-label': 'Find an achievement', style: { margin: '0 0 12px', maxWidth: 'none' } });
        sec2.appendChild(search);
        var groups = [];
        catOrder.forEach(function (k) {
          var list = byCat[k]; if (!list) return;
          list.sort(function (a, b) { return (a.tier || 0) - (b.tier || 0) || (b.unlocked || 0) - (a.unlocked || 0); });
          var found = list.filter(function (a) { return a.unlocked > 0; }).length;
          var det = el('details', null, [el('summary', null, [el('span', { class: 't', text: catName[k] || k }), el('span', { class: 'eldr-small eldr-muted', text: found + ' / ' + list.length })])]);
          var box = el('div');
          list.forEach(function (a) {
            var node = el('div', { class: 'cx-ach' + (a.hidden ? ' secret' : '') }, [
              el('span', { class: 'nm', text: a.name }),
              el('span', { class: 'eldr-badge' + (a.tier >= 9 ? ' teal' : a.tier >= 6 ? ' gold' : ''), text: a.tierName || ('Tier ' + a.tier) }),
              a.desc ? el('span', { class: 'ds', text: a.desc }) : null,
              el('span', { class: 'ds', text: (a.unlocked ? num(a.unlocked) + (a.unlocked === 1 ? ' soul' : ' souls') + ' · ' + a.percent + '%' : 'Nobody yet') + (a.title ? ' · title: ' + a.title : '') + (a.platform && a.platform !== 'any' ? ' · ' + a.platform + ' only' : '') }),
              a.flavor ? el('span', { class: 'fl', text: a.flavor }) : null
            ]);
            node.__hay = (a.name + ' ' + (a.desc || '') + ' ' + (a.title || '')).toLowerCase();
            box.appendChild(node);
          });
          det.appendChild(box);
          groups.push({ det: det, box: box });
          sec2.appendChild(det);
        });
        search.addEventListener('input', function () {
          var q = search.value.trim().toLowerCase();
          groups.forEach(function (g) {
            var any = false;
            Array.prototype.forEach.call(g.box.children, function (n) { var hit = !q || n.__hay.indexOf(q) >= 0; n.style.display = hit ? '' : 'none'; if (hit) any = true; });
            g.det.style.display = any ? '' : 'none';
            if (q) g.det.open = any;
          });
        });
        out.push(sec2);
      }
      var rec = d.recent || [];
      if (rec.length) {
        var t = el('table');
        var tb = el('tbody');
        rec.forEach(function (r) { tb.appendChild(el('tr', null, [el('td', { text: r.name }), el('td', { text: r.achievement }), el('td', { class: 'num eldr-muted', text: ago(r.at) })])); });
        t.appendChild(tb);
        out.push(el('section', { class: 'eldr-card' }, [el('h2', { text: 'Lately revealed' }), t]));
      }
      if (!boards.length && !achs.length) out.push(empty('The Codex has not been written yet.'));
      out.push(foot(d.generatedAt));
      return out;
    });
  }

  // ================================================================== PARTNERS
  // a partner logo: an https URL, or logos/<file> that Website :: Publish uploaded next to partners.json
  function logoUrl(v) {
    v = String(v || '').trim();
    if (/^https:\/\//i.test(v)) return v;
    if (/^logos\/[A-Za-z0-9._-]+$/.test(v) && v.indexOf('..') < 0) return BASE + 'data/' + v;
    return '';
  }
  // the image; if it fails to load, the alt text's name in Cinzel takes its place
  function logoImg(src, alt) {
    var img = el('img', { src: src, alt: alt, loading: 'lazy', decoding: 'async' });
    img.addEventListener('error', function () {
      var n = el('span', { class: 'nm', text: String(alt || '').replace(/ logo$/, '') });
      if (img.parentNode) img.parentNode.replaceChild(n, img);
    });
    return img;
  }
  // 18 Nov: the Discord invite: data-eldr-discord on the div, or the "discord" line of website\nav.txt (nav.json)
  function discordUrl(ctx) {
    var u = (ctx.opts && ctx.opts.discord) || '';
    if (!u) { var n = ((ctx.nav && ctx.nav.pages) || []).filter(function (p) { return p && p.page === 'discord'; })[0]; u = n ? n.url : ''; }
    return /^https:\/\//.test(u || '') ? u : '';
  }
  function discordLink(ctx, text) {
    var u = discordUrl(ctx);
    return u ? el('a', { href: u, target: '_blank', rel: 'noopener', text: text }) : text;
  }
  // 16 Dec: dates and timers on the Partners page, like the banner (bar.js). The stream's calendar runs on Stockholm time:
  // a plain date ends at the midnight after it. ?eldrnow=2026-12-20T17:00 (Stockholm) sets the clock for a check.
  function sthlmOffset(ms) {
    try {
      var p = {};
      new Intl.DateTimeFormat('en-US', { timeZone: 'Europe/Stockholm', hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit' })
        .formatToParts(new Date(ms)).forEach(function (x) { p[x.type] = x.value; });
      return Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour % 24, +p.minute, +p.second) - Math.floor(ms / 1000) * 1000;
    } catch (e) { return 3600000; }
  }
  function sthlmMs(v, endOfDay) {
    if (typeof v === 'number') return v > 0 ? (v < 1e12 ? v * 1000 : v) : 0;
    var m = String(v || '').match(/^(\d{4})-(\d{2})-(\d{2})(?:[ T](\d{2}):(\d{2}))?/);
    if (!m) return 0;
    var utc = Date.UTC(+m[1], +m[2] - 1, +m[3] + (endOfDay && !m[4] ? 1 : 0), m[4] ? +m[4] : 0, m[5] ? +m[5] : 0);
    return utc - sthlmOffset(utc);
  }
  function nowMs() {
    var t = (location.search.match(/[?&]eldrnow=(\d{4}-\d{2}-\d{2}(?:T\d{2}:\d{2})?)/) || [])[1];
    return t ? sthlmMs(t, false) + (Date.now() - T_OPEN) : Date.now();
  }
  var T_OPEN = Date.now();
  function dayS(s) {   // "2026-12-20" as 20 Dec 2026, the same day for every visitor
    var m = String(s || '').match(/^\d{4}-\d{2}-\d{2}/);
    return m ? new Date(m[0] + 'T12:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }) : '';
  }
  function datesText(start, end) {
    var a = dayS(start), b = dayS(end);
    return a && b ? (a === b ? 'On ' + a : a + ' – ' + b) : a ? 'Since ' + a : b ? 'Until ' + b : '';
  }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function leftText(ms) {
    var s = Math.max(0, Math.floor(ms / 1000)), d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60);
    if (d >= 2) return d + ' days';
    if (d === 1) return '1 day ' + h + 'h';
    if (h) return h + 'h ' + pad2(m) + 'm';
    return m + 'm ' + pad2(s % 60) + 's';
  }
  // things that end: their countdown ticks every second, and each goes away (fades) the moment it's over
  function ptClock(root, items, onEmpty) {
    function tick() {
      var now = nowMs();
      items.forEach(function (it) {
        if (it.gone) return;
        var left = it.ends - now;
        if (left <= 0) {
          it.gone = true;
          if (it.node && it.node.parentNode) { it.node.classList.add('pt-gone'); setTimeout(function () { if (it.node.parentNode) it.node.parentNode.removeChild(it.node); if (onEmpty) onEmpty(); }, 600); }
          return;
        }
        if (it.timer) {
          it.timer.textContent = (it.verb || 'ends in') + ' ' + leftText(left);
          it.timer.classList.toggle('soon', left < 864e5);
        }
      });
    }
    tick();
    var born = Date.now(), iv = setInterval(function () {
      if (!document.documentElement.contains(root) && Date.now() - born > 10000) { clearInterval(iv); return; }
      tick();
    }, 1000);
  }
  // a partner's own end, its running deal's and each code's: the moment each is over (0 = no end)
  function ptEnds(p) { return p.endsAt ? sthlmMs(Number(p.endsAt)) : p.end ? sthlmMs(p.end, true) : 0; }
  function campEnds(c) { return c.endsAt ? sthlmMs(Number(c.endsAt)) : c.end ? sthlmMs(c.end, true) : 0; }
  function codeEnds(c) { return c.expiresAt ? sthlmMs(Number(c.expiresAt)) : c.expires ? sthlmMs(c.expires, true) : 0; }
  function ptOn(p, now) {
    var st = p.startsAt ? sthlmMs(Number(p.startsAt)) : p.start ? sthlmMs(p.start, false) : 0, en = ptEnds(p);
    return !(st && now < st) && !(en && now >= en);
  }

  // 18 Nov: partners first, then affiliates, then ads (Partners :: Core sends rank; older files fall back on the label)
  function ptRank(p) {
    if (typeof p.rank === 'number') return p.rank;
    var l = String(p.label || p.type || '').toLowerCase();
    return /^partner/.test(l) ? 0 : /^affiliate/.test(l) ? 1 : 2;
  }
  // 18 Dec: the partners, affiliates and ads from before (partners.json past[], newest first, no limit): name, logo,
  // the days they ran. A partner can ask to stay off it ("showPast": false in its file). 25 Dec: no link on a past card.
  // 25 Dec: each shows its tag (its file's "label", else its "type": Partner, Affiliate or Ad), Ad too.
  function ptPast(list) {
    list = list.filter(function (p) { return p && p.name; });
    if (!list.length) return null;
    return el('section', { class: 'eldr-card pt-pastcard' }, [
      el('div', { class: 'eldr-row' }, [el('h2', { text: 'Past patrons' }),
        el('span', { class: 'eldr-badge', text: list.length + (list.length === 1 ? ' patron' : ' patrons') })]),
      el('p', { class: 'eldr-small eldr-muted', text: 'Brands and partners that signed the Ledger before. Thank you.' }),
      el('div', { class: 'eldr-grid pt-past' }, list.map(function (p) {
        var u = logoUrl(p.logo), when = datesText(p.first, p.last);
        var cos = (p.partners || []).filter(function (m) { return m && m.name; }).map(function (m) { return m.name; });
        return el('article', { class: 'pt' }, [
          u ? el('div', { class: 'pt-plate' }, logoImg(u, p.name + ' logo')) : null,
          el('div', { class: 'eldr-row' }, [el('h3', { text: p.name }),
            p.label ? el('span', { class: 'eldr-badge', text: p.label }) : null]),   // 1.60.0: every tag shows, Ad too (Dave)
          cos.length ? el('div', { class: 'eldr-small eldr-muted', text: 'With ' + cos.join(', ') }) : null,
          p.note ? el('div', { class: 'eldr-small', text: p.note }) : null,
          p.via ? el('div', { class: 'eldr-small eldr-muted', text: 'via ' + p.via }) : null,
          when ? el('div', { class: 'eldr-small eldr-muted', text: when }) : null]);   // 1.61.0: no link once a patron is past (Dave)
      }))]);
  }
  function partners(ctx) {
    return load('partners.json').then(function (d) {
      // 26 Nov: causes have their own page (charity); here only a pointer to it
      var now = nowMs(), timed = [];
      var causes = (d.partners || []).filter(isCause).filter(function (p) { return ptOn(p, now); });
      var list = (d.partners || []).filter(function (p) { return !isCause(p) && ptOn(p, now); }).map(function (p, i) { return { p: p, i: i }; })
        .sort(function (a, b) { return ptRank(a.p) - ptRank(b.p) || a.i - b.i; }).map(function (x) { return x.p; });
      var out = [head(ctx.opts, 'Patrons of the Ledger', 'Brands that signed the book',
        'The brands and partners behind the stream. Using their links and codes supports the channel.')];
      if (causes.length) {
        var cp = pageLink(ctx, 'charity');
        out.push(el('section', { class: 'eldr-card ch-point' }, [
          el('span', { text: 'We’re raising for ' + causes.map(function (c) { return c.name; }).join(' and ') + '. ' }),
          cp ? el('a', { href: cp, text: 'See how far we are →' }) : el('span', { class: 'eldr-muted', html: 'Type <code>!charity</code> in chat.' })]));
      }
      var inquiry = el('p', { class: 'eldr-note eldr-small eldr-ask', style: { textAlign: 'center', marginTop: '24px' } }, [
        'Want to be seen here? Contact Eldritzh at ', el('a', { href: 'mailto:dave@eldritzh.com', text: 'dave@eldritzh.com' }),
        ', ', discordLink(ctx, 'on Discord'), ' or ', bookLink(ctx), '.']);
      var none = empty('No patrons have signed the Ledger yet.');
      var past = ptPast(d.past || []);   // 18 Dec: everyone from before, under the contact line
      if (!list.length) { out.push(none, inquiry); if (past) out.push(past); return out.concat(foot(d.updated)); }
      var grid = el('div', { class: 'eldr-grid' });
      list.forEach(function (p) {
        var cos = (p.partners || []).filter(function (m) { return m && m.name; });
        var art = cos.length > 0;                    // a deal: its own logo is the game's key art, the companies follow
        var src = logoUrl(p.logo);
        var plate = src ? el('div', { class: 'pt-plate' + (art ? ' art' : '') }, logoImg(src, p.name + (art ? '' : ' logo')))
                        : (art ? null : el('div', { class: 'pt-plate' }, el('span', { class: 'nm', text: p.name })));
        var row = art ? el('div', { class: 'pt-cos' }, cos.map(function (m) {
          var u = logoUrl(m.logo);
          return el('div', { class: 'pt-co', title: m.name + (m.role ? ' (' + m.role + ')' : '') }, [
            u ? logoImg(u, m.name + ' logo') : el('span', { class: 'nm', text: m.name }),
            el('span', { class: 'rl', text: m.role || '' })
          ]);
        })) : null;
        // 16 Dec: dates on everything that has them; a countdown on everything that ends; gone the moment it's over
        var pEnd = ptEnds(p), dTxt = datesText(p.start, p.end), dTimer = pEnd ? el('span', { class: 'pt-left' }) : null;
        var dates = dTxt || dTimer ? el('div', { class: 'pt-dates eldr-small' }, [dTxt ? el('span', { class: 'eldr-muted', text: dTxt }) : null, dTimer]) : null;
        var c0 = p.campaign && p.campaign.name ? p.campaign : null, cEnd = c0 ? campEnds(c0) : 0, camp = null;
        if (c0 && !(cEnd && now >= cEnd)) {
          var cTimer = cEnd ? el('span', { class: 'pt-left' }) : null, cTxt = datesText(c0.start, c0.end);
          var cCmds = (c0.commands || []).filter(Boolean);   // 1.58.0: the campaign's own chat commands, while it runs
          camp = el('div', { class: 'pt-camp' }, [el('span', { class: 'eldr-badge red', text: c0.name }), cTxt ? el('span', { class: 'eldr-small eldr-muted', text: cTxt }) : null, cTimer,
            cCmds.length ? el('span', { class: 'eldr-small' }, ['In chat: '].concat(cCmds.map(function (w, i) { return el('code', { text: (i ? ' ' : '') + w }); }))) : null]);
          if (cEnd) timed.push({ ends: cEnd, node: camp, timer: cTimer });
        }
        var codes = (p.codes || []).filter(function (c) { var e = codeEnds(c); return c && c.code && !(e && now >= e); }).map(function (c) {
          var e = codeEnds(c), t = e ? el('span', { class: 'pt-left' }) : null;
          var n = el('span', null, [el('code', { text: c.code }), c.text ? ' ' + c.text : '', c.expires ? el('span', { class: 'eldr-muted eldr-small', text: ' until ' + dayS(c.expires) }) : null, t ? ' ' : null, t]);
          if (e) timed.push({ ends: e, node: n, timer: t });
          return n;
        });
        var card = grid.appendChild(el('article', { class: 'pt' }, [
          plate,
          row,
          el('div', { class: 'eldr-row' }, [
            el('h3', { text: p.name }),
            el('div', { style: { display: 'flex', gap: '6px', flexWrap: 'wrap' } }, [
              p.label && p.label.trim().toLowerCase() !== 'ad' ? el('span', { class: 'eldr-badge gold', text: p.label }) : null,
              el('span', { class: 'eldr-badge', text: 'Ad' })
            ])
          ]),
          p.via ? el('p', { class: 'eldr-small eldr-muted', text: 'via ' + p.via, style: { margin: 0 } }) : null,   // 13 Dec: the supplier who brought it
          dates,                                                                                                    // 16 Dec: its dates and time left
          camp,                                                                                                     // 3 Dec: a running deal
          p.blurb ? el('p', { text: p.blurb, style: { margin: 0 } }) : null,
          codes.length ? el('div', { class: 'cd' }, codes) : null,
          (p.commands || []).length ? el('div', { class: 'eldr-small eldr-muted' }, ['In chat: '].concat(p.commands.map(function (c) { return el('code', { text: c }); }))) : null,
          /^https?:\/\//i.test(p.link || '') ? el('a', { href: p.link, target: '_blank', rel: 'sponsored noopener', text: 'Visit ' + p.name + ' →' }) : null
        ]));
        if (pEnd) timed.push({ ends: pEnd, node: card, timer: dTimer });
      });
      out.push(grid, inquiry);
      if (past) out.push(past);
      out.push(foot(d.updated));
      if (timed.length) ptClock(grid, timed, function () { if (!grid.querySelector('article.pt') && grid.parentNode) grid.parentNode.replaceChild(none, grid); });
      return out;
    });
  }

  // ================================================================== 3 Dec: THE PARTNER PORTAL (a /partnerkey key, checked by the forge)
  // The key comes in the link's #eldr-pkey=… (never sent to a server), is kept for this visit only (sessionStorage) and
  // goes to the forge's public port in a header. The forge answers with that partner's numbers and nothing else.
  var PKEY = 'eldr_partner_key';
  function pkeyGet() { try { return sessionStorage.getItem(PKEY); } catch (e) { return null; } }
  function pkeySet(v) { try { if (v) sessionStorage.setItem(PKEY, v); else sessionStorage.removeItem(PKEY); } catch (e) {} }
  function pkeyFromUrl() {
    var h = location.hash || '', m = h.match(/(?:^#|&)eldr-pkey=(eldp_[A-Za-z0-9_\-]+)/);
    if (!m) return;
    pkeySet(m[1]);
    h = h.replace(m[0], '').replace(/^#&/, '#'); if (h === '#') h = '';
    try { history.replaceState(null, '', location.pathname + location.search + h); } catch (e) {}
  }
  // 1.36.0: a cell can be a link, { text, href }: a link on the page, the address in the CSV
  function cellText(v) { return v && typeof v === 'object' ? (v.href || v.text || '') : v; }
  function csvCell(v) { v = cellText(v); v = v == null ? '' : String(v); return /[",\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }
  function csvButton(name, head, rows) {
    return el('button', { class: 'eldr-chip', type: 'button', text: 'Download CSV', onclick: function () {
      var txt = [head].concat(rows).map(function (r) { return r.map(csvCell).join(','); }).join('\r\n');
      var a = el('a', { href: URL.createObjectURL(new Blob(['﻿' + txt], { type: 'text/csv;charset=utf-8' })), download: name });
      document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
    } });
  }
  function ptTable(title, file, head, rows, note) {
    if (!rows.length) return null;
    var t = el('table', { class: 'stack' });
    t.appendChild(el('thead', null, el('tr', null, head.map(function (h) { return el('th', { text: h }); }))));
    t.appendChild(el('tbody', null, rows.map(function (r) { return el('tr', null, r.map(function (c) {
      if (c && typeof c === 'object') return el('td', null, c.href ? el('a', { href: c.href, target: '_blank', rel: 'noopener', text: c.text || 'link' }) : el('span', { class: 'eldr-muted', text: c.text || '' }));
      return el('td', { text: c == null ? '' : String(c) }); })); })));
    return el('div', { class: 'pp-block' }, [
      el('div', { class: 'eldr-row' }, [el('h3', { text: title }), csvButton(file, head, rows)]),
      note ? el('p', { class: 'eldr-muted eldr-small', text: note }) : null,
      el('div', { style: { overflowX: 'auto' } }, t)]);
  }
  function hrs(sec) { return (Number(sec || 0) / 3600).toFixed(1); }
  function mins(sec) { return Math.round(Number(sec || 0) / 60); }
  function avg(a, b) { return b > 0 ? Math.round(a / b) : ''; }
  function unixDay(u) { return u ? new Date(u * 1000).toLocaleString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', timeZone: 'Europe/Stockholm' }) : ''; }

  // 1.79.0 (29 Dec): the Partner portal's overview (Dave: "what would look good and be easy to see quickly"; the overview and
  // the commitment first): one line, four tiles, the commitment as bars, reach per stream as a chart, the latest stream.
  // Every number stays in the tables under it (Every number).
  var SVGNS = 'http://www.w3.org/2000/svg';
  function svg(tag, attrs, kids) {
    var n = document.createElementNS(SVGNS, tag);
    for (var k in attrs || {}) if (attrs[k] != null) n.setAttribute(k, attrs[k]);
    (kids || []).forEach(function (c) { if (c) n.appendChild(c); });
    return n;
  }
  function ptMoney(v) {
    var t = String(v == null ? '' : v).replace(/[^0-9.,-]/g, '');
    if (/,\d{1,2}$/.test(t)) t = t.replace(/\./g, '').replace(',', '.'); else t = t.replace(/,/g, '');
    var n = parseFloat(t); return isFinite(n) ? n : 0;
  }
  function ptShortDay(u) { return u ? new Date(u * 1000).toLocaleString('en-GB', { day: 'numeric', month: 'short', timeZone: 'Europe/Stockholm' }) : ''; }
  // one series of bars (the last 12 streams, oldest on the left), the best one labelled, a tooltip on each
  function ptChart(items, what, fmt) {
    items = items.slice(-12);
    var W = (window.innerWidth || 1000) < 640 ? 340 : 600, H = W < 600 ? 170 : 190, L = 6, R = 6, T = 26, B = 26, n = items.length;   // a phone: a narrower drawing, so the text stays readable
    var max = Math.max.apply(null, items.map(function (i) { return i.v; }).concat([0])) || 1;
    var cw = (W - L - R) / n, bw = Math.max(6, Math.min(44, cw - 2)), base = H - B, best = 0;
    items.forEach(function (it, i) { if (it.v > items[best].v) best = i; });
    var tip = el('div', { class: 'tip', style: { display: 'none' } });
    var kids = [svg('line', { x1: L, x2: W - R, y1: base + 0.5, y2: base + 0.5, stroke: '#2a2f36', 'stroke-width': 1 })];
    items.forEach(function (it, i) {
      var h = Math.round((it.v / max) * (base - T)), x = L + i * cw + (cw - bw) / 2, y = base - h, r = Math.min(4, bw / 2, h);
      if (h > 0) kids.push(svg('path', { d: 'M' + x + ',' + base + 'V' + (y + r) + 'Q' + x + ',' + y + ' ' + (x + r) + ',' + y + 'H' + (x + bw - r) + 'Q' + (x + bw) + ',' + y + ' ' + (x + bw) + ',' + (y + r) + 'V' + base + 'Z',
        fill: i === best ? '#D4AF37' : '#8f7624' }));
      if (i === best && it.v > 0) kids.push(svg('text', { x: x + bw / 2, y: y - 7, 'text-anchor': 'middle', fill: '#d9d6cc', 'font-size': 13, 'font-weight': 600 }, [document.createTextNode(fmt(it.v))]));
      if (i === 0 || i === n - 1 || i === best) kids.push(svg('text', { x: x + bw / 2, y: H - 8, 'text-anchor': 'middle', fill: '#9a968b', 'font-size': 12 }, [document.createTextNode(it.label)]));
      var hit = svg('rect', { x: L + i * cw, y: 0, width: cw, height: base, fill: 'transparent' });
      hit.addEventListener('mouseenter', function () {
        tip.innerHTML = ''; tip.appendChild(el('b', { text: fmt(it.v) + ' ' + what })); tip.appendChild(document.createTextNode(' \u00b7 ' + it.label + (it.sub ? ' \u00b7 ' + it.sub : '')));
        tip.style.left = ((L + i * cw + cw / 2) / W * 100) + '%'; tip.style.display = '';
      });
      hit.addEventListener('mouseleave', function () { tip.style.display = 'none'; });
      kids.push(hit);
    });
    return el('div', { class: 'pt-chart' }, [svg('svg', { viewBox: '0 0 ' + W + ' ' + H, role: 'img', 'aria-label': what + ' per stream, the last ' + n + ' streams; the best ' + fmt(items[best].v) + ' on ' + items[best].label + '. Every number is in By stream below.' }, kids), tip]);
  }
  function ptMeter(label, done, need, fmt, gold) {
    var pct = need > 0 ? Math.min(100, done / need * 100) : 0;
    return el('div', { class: 'pt-meter' }, [el('div', { class: 'eldr-row' }, [el('span', { text: label }), el('span', null, [el('b', { text: fmt(done) }), ' of ' + fmt(need)])]), mgrBar(pct, gold)]);
  }
  function ptHm(min) { min = Math.round(min || 0); var h = Math.floor(min / 60), m = min % 60; return h ? h + ' h' + (m ? ' ' + m + ' min' : '') : m + ' min'; }
  // the commitment: the deal's promise, and the open (or newest) sponsored circle's progress
  function ptCommit(e) {
    var k = e.commitment;
    if (!k || !(k.hours || k.streams)) return null;
    var cs = (e.circles || []).filter(function (c) { return Number(c.reqMin) > 0; }).sort(function (a, b) { return (b.first || 0) - (a.first || 0); });
    var c = cs.filter(function (x) { return !x.ended; })[0] || cs[0];
    var promise = (k.hours ? k.hours + ' hours' : '') + (k.streams ? (k.hours ? ' over ' : '') + k.streams + ' streams' + (k.streamMin ? ' of at least ' + k.streamMin + ' min' : '') : '') + (k.game ? ' in ' + k.game : '') + (k.repeat === 'monthly' ? ', every month' : '');
    var kids = [el('p', { class: 'eldr-small eldr-muted', text: 'Promised: ' + promise + '.' })], pill = null;
    if (c) {
      var done = Number(c.min) >= Number(c.reqMin) && (!Number(c.sessionsNeed) || Number(c.sessions) >= Number(c.sessionsNeed));
      kids.push(ptMeter('Hours in ' + (c.game || k.game || 'the game'), Number(c.min) || 0, Number(c.reqMin) || 0, ptHm, true));
      if (Number(c.sessionsNeed)) kids.push(ptMeter('Streams', Number(c.sessions) || 0, Number(c.sessionsNeed), function (x) { return String(x); }));
      var left = c.deadline ? Math.ceil((c.deadline - Date.now() / 1000) / 86400) : null;
      pill = done ? mgrPill('Delivered', 'on', 'check') : left == null ? null : left >= 0 ? mgrPill(left === 0 ? 'Due today' : left + (left === 1 ? ' day left' : ' days left'), 'gold', 'clock') : mgrPill('Past its date', 'bad', 'clock');
      if (c.deadline) kids.push(el('p', { class: 'eldr-small eldr-muted', style: { marginTop: '10px' }, text: (done ? 'Done' : 'Due') + ' by ' + unixDay(c.deadline) + (k.repeat === 'monthly' ? ' (this month\u2019s)' : '') + '.' }));
    } else kids.push(el('p', { class: 'eldr-small', text: 'Counting starts with the first stream in ' + (k.game || 'your game') + '.' }));
    return el('section', { class: 'mgr-panel pt-commit', style: { marginTop: '14px' } }, [el('div', { class: 'eldr-row' }, [el('h2', { text: 'The commitment' }), pill])].concat(kids));
  }
  function ptLatest(r, charity) {
    if (!r) return null;
    var tw = r.twUrl && !(r.twUntil && r.twUntil < Date.now() / 1000) ? r.twUrl : '';
    var cell = function (v, l) { return el('div', null, [el('b', { text: v }), el('span', { text: l })]); };
    return el('section', { class: 'mgr-panel', style: { marginTop: '14px' } }, [
      el('div', { class: 'eldr-row' }, [el('h2', { text: 'The latest stream' }), el('span', { class: 'eldr-small eldr-muted', text: unixDay(r.start) })]),
      r.games ? el('p', { class: 'eldr-small eldr-muted', text: r.games }) : null,
      el('div', { class: 'pt-last' }, [cell(ptHm(((r.end || 0) - (r.start || 0)) / 60), 'Length'), cell(ptHm((r.air || 0) / 60), 'With you on screen'),
        cell(num(ptReach(r)), 'Impressions'), cell(num(r.clicks || 0), 'Link clicks'), charity ? cell(r.raised || num(r.don || 0), charity ? 'Raised' : '') : cell(num(r.shows || 0), 'Overlay shows')]),
      tw || r.ytUrl ? el('p', { class: 'eldr-small', style: { marginTop: '10px' } }, [tw ? el('a', { href: tw, target: '_blank', rel: 'noopener', text: 'Watch it on Twitch' }) : null, tw && r.ytUrl ? ' \u00b7 ' : null,
        r.ytUrl ? el('a', { href: r.ytUrl, target: '_blank', rel: 'noopener', text: 'Watch it on YouTube' }) : null]) : null]);
  }
  function ptReach(r) { return (Number(r.imp) || 0) + (Number(r.ytImp) || 0); }
  function ptOverview(e, tot) {
    var streams = e.streams || [], cause = e.type === 'charity' || !!e.charity, c = e.charity || {};
    var first = streams.length ? streams[0].start : 0, kids = [];
    kids.push(el('div', { class: 'eldr-row' }, [el('h2', { text: e.name }), el('span', { class: 'eldr-badge gold', text: e.type === 'deal' ? 'Deal' : cause ? 'Cause' : 'Partner' })]));
    kids.push(el('p', { class: 'eldr-muted eldr-small', text: e._meta }));
    if (cause) {
      kids.push(el('div', { class: 'pt-goalbig', text: (c.raised || '0') + ' raised' }));
      if (c.goal) kids.push(ptMeter('The goal', ptMoney(c.raised), ptMoney(c.goal), function (x) { return x === ptMoney(c.raised) ? (c.raised || '0') : c.goal; }, true));
    }
    var lede = streams.length ? ['Since ' + ptShortDay(first) + ': ', el('b', { text: num(streams.length) }), streams.length === 1 ? ' stream' : ' streams',
      tot.airSec ? [' with you on screen for ', el('b', { text: hrs(tot.airSec) + ' h' })] : null, ', ', el('b', { text: num(tot.impressions + tot.ytImpressions) }), ' impressions in chat',
      tot.clicks ? [' and ', el('b', { text: num(tot.clicks) }), ' link clicks'] : null, '.'] : ['Nothing counted yet. Your numbers appear after the first stream.'];
    kids.push(el('p', { class: 'pt-lede' }, [].concat.apply([], lede.map(function (x) { return Array.isArray(x) ? x : [x]; }))));
    var biggest = 0, bigTxt = '';
    Object.keys(e.months || {}).forEach(function (m) { var b = (e.months[m] || {}).biggest; if (b && ptMoney(b) > biggest) { biggest = ptMoney(b); bigTxt = b; } });
    var tiles = cause ? [mgrStat('Donations', num(c.donations || 0), num(c.donors || 0) + ' donors'), mgrStat('Biggest gift', bigTxt || '\u2013'), mgrStat('Streams', num(streams.length), hrs(tot.airSec) + ' h with you on screen'),
        c.matched ? mgrStat('Matched', c.matched) : mgrStat('Impressions', num(tot.impressions + tot.ytImpressions))]
      : [mgrStat('Impressions', num(tot.impressions + tot.ytImpressions), tot.ytImpressions ? num(tot.ytImpressions) + ' of them on YouTube' : 'chat lines \u00d7 viewers'),
        mgrStat('Streams', num(streams.length), hrs(tot.airSec) + ' h with you on screen'), mgrStat('Link clicks', num(tot.clicks)), mgrStat('Overlay shows', num(tot.overlayShows), mins(tot.overlaySeconds) + ' min on screen')];
    kids.push(el('div', { class: 'mgr-stats' }, tiles));
    var more = [tot.posts ? num(tot.posts) + ' chat lines' : '', tot.commandUses ? num(tot.commandUses) + ' command uses' : '', tot.gwEntrants ? num(tot.gwEntrants) + ' giveaway entrants' : ''].filter(Boolean);
    if (more.length && !cause) kids.push(el('p', { class: 'pt-more', text: 'Also: ' + more.join(' \u00b7 ') + '.' }));
    var out = [el('section', { class: 'mgr-panel pt-over' }, kids), ptCommit(e)];
    if (streams.length > 1) {
      var money = cause && streams.some(function (r) { return ptMoney(r.raised) > 0; }), cur = (String(c.raised || '').match(/^[^\d\s.,-]+/) || [''])[0];
      var items = streams.map(function (r) { return { v: cause ? (money ? ptMoney(r.raised) : Number(r.don) || 0) : ptReach(r), label: ptShortDay(r.start), sub: (r.games || '').split(',')[0] }; });
      out.push(el('section', { class: 'mgr-panel', style: { marginTop: '14px' } }, [el('h2', { text: cause ? (money ? 'Raised per stream' : 'Donations per stream') : 'Impressions per stream' }),
        ptChart(items, cause ? (money ? 'raised' : 'donations') : 'impressions', function (v) { return money ? cur + v.toLocaleString('en-US', { maximumFractionDigits: 2 }) : num(v); })]));
    }
    out.push(ptLatest(streams[streams.length - 1], cause));
    return out;
  }
  function portalEntry(e) {
    var id = e.id || 'partner', out = [];
    var meta = [e.label, e.start || e.end ? (e.start ? day(e.start) : '…') + ' – ' + (e.end ? day(e.end) : 'ongoing') : 'ongoing'];
    if (e.partners) meta.push(e.partners);
    if (e.via) meta.push('via ' + e.via);
    if (e.yourRole) meta.push('your part: ' + e.yourRole);
    if (e.ended) meta.push('ended');
    e._meta = meta.filter(Boolean).join(' · ');                    // 1.79.0: shown in the overview
    out.push(el('div', { class: 'eldr-row' }, [el('h2', { text: 'Every number' }), el('span', { class: 'eldr-small eldr-muted', text: 'month by month and stream by stream; each table downloads as CSV' })]));
    if (e.charity) {
      var c = e.charity;
      out.push(el('p', null, [el('b', { text: c.raised || '0' }), c.goal ? ' raised of ' + c.goal + (c.pct >= 0 ? ' (' + c.pct + '%)' : '') : ' raised',
        ' · ' + num(c.donations) + ' donations from ' + num(c.donors) + ' donors' + (c.matched ? ' · ' + c.matched + ' matched' : '')]));
    }
    // 1.36.0: how long the partner has been on show: the site, a banner, the credits, the pinned link
    var sh = e.shown || {};
    if (sh.siteDays || sh.creditStreams || sh.pinnedStreams || e.autopin) {
      var bits = [];
      if (sh.siteDays) bits.push(['On the site ', el('b', { text: num(sh.siteDays) + (sh.siteDays === 1 ? ' day' : ' days') }), sh.siteFirst ? ' since ' + day(sh.siteFirst) : '', sh.siteNow === false && sh.siteLast ? ' (until ' + day(sh.siteLast) + ')' : '']);
      if (sh.bannerDays) bits.push([el('b', { text: num(sh.bannerDays) }), sh.bannerDays === 1 ? ' day with a banner' : ' days with a banner']);
      if (sh.creditStreams) bits.push(['in the credits of ', el('b', { text: num(sh.creditStreams) }), sh.creditStreams === 1 ? ' stream' : ' streams']);
      if (sh.pinnedStreams || e.autopin) bits.push(['your link pinned in chat in ', el('b', { text: num(sh.pinnedStreams || 0) }), (sh.pinnedStreams === 1 ? ' stream' : ' streams') + (e.autopin === 'all' ? ' (every stream while you run)' : e.autopin ? ' (' + e.autopin + ' agreed)' : '')]);
      var line = [];
      bits.forEach(function (b, i) { if (i) line.push(' · '); line = line.concat(b); });
      out.push(el('p', { class: 'eldr-small' }, line));
    }
    // 1.37.0: clicks on your link, by where it was posted
    var cs = e.clickSources || {}, csKeys = Object.keys(cs).sort(function (a, b) { return cs[b] - cs[a]; });
    if (csKeys.length) {
      var srcName = { pin: 'pinned in chat', twitch: 'Twitch chat', youtube: 'YouTube chat', site: 'the site', banner: 'the site banner', qr: 'the QR code on stream', discord: 'Discord', other: 'elsewhere' };
      var total = csKeys.reduce(function (t, k) { return t + cs[k]; }, 0);
      out.push(el('p', { class: 'eldr-small' }, [el('b', { text: num(total) }), total === 1 ? ' click on your link: ' : ' clicks on your link: ', csKeys.map(function (k) { return (srcName[k] || 'elsewhere') + ' ' + num(cs[k]); }).join(' · ')]));
    }
    var months = Object.keys(e.months || {}).sort().reverse();
    var mHead = ['Month', 'Chat lines', 'Impressions', 'Avg viewers per line', 'Pinned', 'Overlay shows', 'Overlay min', 'Avg viewers on overlay', 'Command uses', 'On-brand hours', 'Streams', 'Circle hours', 'Giveaways', 'Giveaway entrants'];
    var mRows = months.map(function (m) { var s = e.months[m] || {};
      return [m, s.posts || 0, s.impressions || 0, avg(s.impressions, s.postViewerSamples), s.pins || 0, s.overlayShows || 0, mins(s.overlaySeconds), avg(s.overlayViewers, s.overlayViewerSamples),
              s.commandUses || 0, hrs(s.airSec), s.streams || 0, hrs(s.circleSec), s.giveaways || 0, s.gwEntrants || 0,
              s.ytPosts || 0, s.ytImpressions || 0, avg(s.ytImpressions, s.ytPostSamples), avg(s.ytOverlayViewers, s.ytOverlayViewerSamples), s.siteDays || 0, s.bannerDays || 0, s.creditStreams || 0, s.pinnedStreams || 0, s.clicks || 0]; });
    mHead = mHead.concat(['YouTube chat lines', 'YouTube impressions', 'Avg YouTube viewers per line', 'Avg YouTube viewers on overlay', 'Days on the site', 'Days with a banner', 'Streams in the credits', 'Streams with your link pinned', 'Link clicks']);
    if (e.type === 'charity' || months.some(function (m) { return (e.months[m] || {}).chDonations; })) {   // a cause: what was raised each month
      mHead = mHead.concat(['Donations', 'Donors', 'Raised', 'Biggest gift', 'Matched']);
      mRows = mRows.map(function (r, i) { var s = e.months[months[i]] || {}; return r.concat([s.chDonations || 0, s.chDonors || 0, s.raised || '', s.biggest || '', s.matched || '']); });
    }
    out.push(ptTable('By month', id + '-months.csv', mHead, mRows, 'Impressions: each chat line counted once per viewer watching at that moment, on Twitch and on YouTube apart. A day on the site counts once, whatever the hour.'));
    var cHead = ['Campaign', 'Start', 'End', 'Chat lines', 'Impressions', 'YouTube impressions', 'Overlay shows', 'Command uses', 'On-brand hours', 'Streams', 'Giveaway entrants', 'Days on the site', 'Days with a banner'];
    var cRows = (e.campaigns || []).map(function (c) { return [c.name, c.start, c.end, c.posts || 0, c.impressions || 0, c.ytImpressions || 0, c.overlayShows || 0, c.commandUses || 0, hrs(c.airSec), c.streams || 0, c.gwEntrants || 0, c.siteDays || 0, c.bannerDays || 0]; }).reverse();
    out.push(ptTable('Campaigns', id + '-campaigns.csv', cHead, cRows));
    var sHead = ['Stream start', 'Length (min)', 'Games', 'On-brand min', 'Counted', 'Chat lines', 'Impressions', 'Avg viewers per line', 'Pinned', 'Overlay shows', 'Overlay min', 'Command uses', 'Circle min', 'Giveaway entrants', 'Campaign'];
    var nowS = Date.now() / 1000;
    var sRows = (e.streams || []).slice().reverse().map(function (r) {
      // 1.36.0: where it was live, the YouTube half, the credits, and the recordings (Twitch keeps its VODs only for a while)
      var tw = r.twUrl ? (r.twUntil && r.twUntil < nowS ? { text: 'expired' } : { text: 'Twitch VOD', href: r.twUrl }) : '';
      return [unixDay(r.start), mins((r.end || 0) - (r.start || 0)), r.games || '', (r.plat || '').split(',').filter(Boolean).map(function (p) { return p === 'youtube' ? 'YouTube' : p === 'twitch' ? 'Twitch' : p; }).join(' + '),
        mins(r.air), r.counted ? 'yes' : 'no', r.lines || 0, r.imp || 0, r.avgLine || '', r.ytLines || 0, r.ytImp || 0, r.ytPeak || '', r.ytAvg || '', r.ytViews || '',
        r.pins || 0, r.pinned ? 'yes' : 'no', r.shows || 0, mins(r.ovSec), r.cmds || 0, mins(r.circleSec), r.gw || 0, r.credits ? 'yes' : 'no', r.campaign || '',
        r.clicks || 0, r.ytUrl ? { text: 'YouTube', href: r.ytUrl } : '', tw].concat(e.type === 'charity' ? [r.don || 0, r.raised || ''] : []); });
    sHead = ['Stream start', 'Length (min)', 'Games', 'Live on', 'On-brand min', 'Counted', 'Chat lines', 'Impressions', 'Avg viewers per line', 'YouTube chat lines', 'YouTube impressions',
      'YouTube peak viewers', 'YouTube avg viewers', 'YouTube views', 'Pinned', 'Link pinned all stream', 'Overlay shows', 'Overlay min', 'Command uses', 'Circle min', 'Giveaway entrants', 'In the credits', 'Campaign', 'Link clicks', 'YouTube video', 'Twitch VOD'];
    if (e.type === 'charity') sHead = sHead.concat(['Donations', 'Raised']);
    out.push(ptTable('By stream', id + '-streams.csv', sHead, sRows, 'A stream counts for you when it had enough minutes in your game or category. YouTube views are counted again for 30 days after the stream. Twitch keeps its recordings only for a while; the YouTube video stays.'));
    var ciHead = ['Circle', 'Game', 'Status', 'Minutes', 'Owed (min)', 'Streams', 'Streams owed', 'Due'];
    var ciRows = (e.circles || []).map(function (c) { return ['#' + c.id, c.game, c.status, c.min != null ? c.min : '', c.reqMin != null ? c.reqMin : '', c.sessions != null ? c.sessions : '', c.sessionsNeed || '', c.deadline ? unixDay(c.deadline) : '']; });
    out.push(ptTable('Sponsored circles', id + '-circles.csv', ciHead, ciRows));
    if (!mRows.length && !cRows.length && !sRows.length && !ciRows.length && !e.charity) out.push(el('p', { class: 'eldr-muted', text: 'Nothing counted yet. The numbers appear after the first stream.' }));
    // 1.76.0 (29 Dec): the stream-manager layout: the totals as stat tiles above the tables
    var tot = {};
    ['posts', 'impressions', 'ytImpressions', 'overlayShows', 'overlaySeconds', 'airSec', 'streams', 'clicks', 'gwEntrants', 'commandUses'].forEach(function (k) { tot[k] = 0; });
    months.forEach(function (m) { var x = e.months[m] || {}; Object.keys(tot).forEach(function (k) { tot[k] += Number(x[k]) || 0; }); });
    // 1.79.0 (29 Dec): the overview first (one line, four tiles, the commitment, the chart, the latest stream), every number below
    return el('div', null, ptOverview(e, tot).concat([el('section', { class: 'mgr-panel', style: { marginTop: '14px' } }, out)]));
  }
  // 13 Dec: every partnership this key sees, added up (one row each, all months), for a supplier with many deals
  function portalSummary(sm) {
    var head = ['Partnership', 'Your part', 'Status', 'Start', 'End', 'Chat lines', 'Impressions', 'YouTube impressions', 'Overlay shows', 'Overlay min', 'Command uses', 'On-brand hours', 'Streams', 'Circle hours', 'Giveaways', 'Giveaway entrants', 'Days on the site', 'Streams in the credits', 'Link clicks'];
    var row = function (r, name, status) { return [name, r.role || '', status, r.start || '', r.end || '', r.posts || 0, r.impressions || 0, r.ytImpressions || 0, r.overlayShows || 0, mins(r.overlaySeconds),
      r.commandUses || 0, hrs(r.airSec), r.streams || 0, hrs(r.circleSec), r.giveaways || 0, r.gwEntrants || 0, r.siteDays || 0, r.creditStreams || 0, r.clicks || 0]; };
    var rows = (sm.rows || []).map(function (r) { return row(r, r.name, r.active ? 'running' : 'ended'); });
    rows.push(row(sm.total || {}, 'All together', sm.running + ' of ' + sm.count + ' running'));
    var t = sm.total || {};
    return el('div', null, [el('div', { class: 'mgr-stats' }, [mgrStat('Partnerships', sm.count, sm.running + ' running'), mgrStat('Chat lines', num(t.posts || 0)), mgrStat('Impressions', num(t.impressions || 0)),
      mgrStat('Overlay shows', num(t.overlayShows || 0)), mgrStat('On-brand hours', hrs(t.airSec)), mgrStat('Giveaway entrants', num(t.gwEntrants || 0))]),
      el('section', { class: 'mgr-panel', style: { marginTop: '14px' } }, [
      el('div', { class: 'eldr-row' }, [el('h2', { text: 'All together' }), el('span', { class: 'eldr-badge gold', text: sm.count + ' partnerships' })]),
      el('p', null, [el('b', { text: num(t.posts || 0) }), ' chat lines · ', el('b', { text: num(t.impressions || 0) }), ' impressions · ',
        el('b', { text: num(t.overlayShows || 0) }), ' overlay shows · ', el('b', { text: hrs(t.airSec) }), ' on-brand hours · ',
        el('b', { text: num(t.gwEntrants || 0) }), ' giveaway entrants']),
      ptTable('Each partnership, all months', 'all-partnerships.csv', head, rows, 'Streams are counted per partnership, so one stream with two of them counts twice in the total.')
    ])]);
  }
  function portalAbout(ctx) {
    return el('details', { class: 'eldr-about', open: !pkeyGet() }, [el('summary', null, el('span', { class: 't', text: 'About this portal' })), el('div', { class: 'ab' }, [
      el('p', { text: 'Brands, partners and causes that work with the stream can read their own numbers here: chat lines, impressions, overlay time, command uses, on-brand time and streams, campaigns, sponsored circles and giveaway entrants, and for causes the totals raised. Twitch and YouTube are counted apart, each stream links its YouTube video and Twitch recording, and you can see how many days you were on the site and in how many streams you were in the credits.' }),
      el('p', { text: 'Link clicks: your links on stream, in Discord and on the site go through our own short link, which counts the click and sends the visitor straight on to you. We count clicks only, per day and per place the link was posted. The link is the same for everyone, sets no cookie, and nothing about the person clicking is stored. Link previews by bots and the same person clicking again within a minute aren\'t counted.' }),
      el('p', { text: 'Never here: the names of viewers or donors, or anything about other partners.' }),
      el('p', { text: 'Access is by a personal key that Eldritzh sends you. It works while the partnership runs and for 90 days after it ends, then it stops by itself. We keep only a fingerprint of it, not the key. This browser keeps it for this visit only.' }),
      el('p', null, ['To have a key switched off right away, or to ask about your numbers, mail ', el('a', { href: 'mailto:dave@eldritzh.com', text: 'dave@eldritzh.com' }), ' or reach out ', discordLink(ctx, 'on Discord'), '.']),
      el('p', { class: 'eldr-muted eldr-small', text: 'The numbers are updated after every stream.' })])]);
  }
  function portal(ctx) {
    pkeyFromUrl();
    var api = ctx.site && ctx.site.staffApi ? String(ctx.site.staffApi).replace(/\/+$/, '') : '';
    var out = [head(ctx.opts, 'Partner portal', 'Patrons of the Ledger', 'Your numbers from the stream, for the brands and causes we work with.')];
    function signIn(note) {
      var input = el('input', { class: 'eldr-search eldr-keyin', type: 'password', autocomplete: 'off', spellcheck: 'false', placeholder: 'eldp_… or the link you were sent', 'aria-label': 'Access key' });
      var msg = el('p', { class: 'eldr-keymsg', text: note || '' });
      return el('section', { class: 'eldr-card' }, [el('h2', { text: 'Sign in' }),
        el('form', { onsubmit: function (ev) { ev.preventDefault(); var m = (input.value || '').match(/eldp_[A-Za-z0-9_\-]+/);
          if (!m || m[0].length > 80) { msg.textContent = 'That doesn\'t look like a portal key. It starts with eldp_.'; return; }
          pkeySet(m[0]); render(ctx.root, false); } },
          [el('div', { class: 'eldr-keyrow' }, [input, el('button', { class: 'eldr-chip', type: 'submit', text: 'Show my numbers' })]), msg])]);
    }
    if (!api) { out.push(empty('The portal is closed right now.'), portalAbout(ctx)); return out; }
    var key = pkeyGet();
    if (!key) { out.push(signIn(), portalAbout(ctx)); return out; }
    return fetch(api + '/web/partner', { headers: { 'X-Partner-Key': key }, cache: 'no-store', credentials: 'omit' })
      .then(function (r) { return r.json().then(function (j) { return { status: r.status, j: j }; }); })
      .then(function (res) {
        if (res.status === 401) { pkeySet(null); out.push(signIn('That key has expired or was switched off. Ask Eldritzh for a new one.'), portalAbout(ctx)); return out; }
        if (!res.j || !res.j.ok) { out.push(signIn((res.j && res.j.error) || 'The portal could not be read just now.'), portalAbout(ctx)); return out; }
        var j = res.j;
        // 1.76.0 (29 Dec): the stream-manager layout: who you are and the key in the bar, each partnership a view on the rail
        var entries = j.entries || [], views = [];
        if (j.summary && j.summary.count > 1) views.push(['all', 'All together', 'stats']);   // 13 Dec: a supplier's deals together
        entries.forEach(function (e, i) { views.push(['p' + i, e.name || 'Partnership', e.type === 'charity' ? 'check' : 'stats']); });
        views.push(['about', 'About this portal', 'book']);
        var first = (location.hash || '').replace('#', '');
        var stage = el('div');
        var m = mgrShell({ title: 'Partner portal', views: views, view: views.some(function (v) { return v[0] === first; }) ? first : views[0][0], onView: show });
        function show(id) {
          stage.innerHTML = '';
          if (id === 'all') stage.appendChild(portalSummary(j.summary));
          else if (id === 'about') { var ab = portalAbout(ctx); ab.open = true; stage.appendChild(mgrPanel('About this portal', [ab], { icon: 'book' })); }
          else { var e = entries[Number(id.slice(1))]; if (e) stage.appendChild(portalEntry(e)); }
        }
        var running = entries.filter(function (e) { return !e.ended; }).length;
        m.setStatus([el('span', { class: 'mgr-title', text: (j.partner && j.partner.name) || 'Partner' }),
          entries.length ? mgrPill(running ? running + ' running' : 'Ended', running ? 'on' : '') : null,
          j.label ? mgrPill(j.label, 'gold') : null,
          mgrInfo('clock', 'Your key', j.validUntil ? 'works until ' + day(j.validUntil) : 'works while it runs, then ' + (j.days || 90) + ' days'),
          el('span', { class: 'mgr-end' }, [el('button', { class: 'eldr-chip', type: 'button', text: 'Sign out', onclick: function () { pkeySet(null); render(ctx.root, false); } })])]);
        m.stage.appendChild(stage);
        show(m.view);
        out.push(m.root, foot(j.updated ? new Date(j.updated * 1000).toISOString() : ''));
        return out;
      })
      .catch(function () { out.push(empty('The portal is out of reach right now. Try again in a moment.'), portalAbout(ctx)); return out; });
  }

  // ================================================================== 26 Nov: CHARITY (partners.json: type "charity" + causes)
  // Partners :: Core writes the running causes into partners[] (type charity, with a charity block of totals) and the ones
  // before into causes[] (ended, switched off or archived). Totals only: no donor names ever reach this file.
  function isCause(p) { return p && (p.type === 'charity' || p.charity); }
  function pageLink(ctx, page) {
    var p = navPages(ctx).filter(function (x) { return x.page === page; })[0];
    return p ? navHref(p) : (PREVIEW ? '?page=' + page : '');
  }
  // ======================================================================= 1.42.0 (18 Dec): the voice acting page
  // Content comes from the forge (GET /web/voice, voiceweb.py) and is edited right here: with Dave's staff key (an admin's,
  // the same check as the handbook's admin chapters) the page shows "Edit page". Everything is shown as plain text.
  // Until "published" is ticked, only that key sees it (a preview); everyone else gets "opening soon".
  function voice(ctx) {
    var api = ctx.site && ctx.site.staffApi;
    if (!api) return Promise.resolve([empty('The voice page is not set up yet.')]);
    var base = api.replace(/\/+$/, ''), key = stored(STAFF_KEY);
    var root = el('div', { class: 'vo' });
    function media(u) { return /^\/web\/voice\/media\//.test(u || '') ? base + u : u; }
    function load() {
      return fetch(base + '/web/voice', { headers: staffHdr(), cache: 'no-store', credentials: 'omit' })
        .then(function (r) { return r.json(); });
    }
    function show(d) {
      root.innerHTML = '';
      if (!d || !d.ok) { root.appendChild(empty('The voice page could not be loaded right now.')); return; }
      if (!d.published && !d.admin) {
        root.appendChild(el('section', { class: 'eldr-card vo-soon' }, [el('h2', { text: 'Voice acting' }),
          el('p', { class: 'eldr-muted', text: 'This page opens soon. Until then, reach me at dave@eldritzh.com.' })]));
        return;
      }
      if (d.admin) {
        root.appendChild(el('div', { class: 'eldr-staffbar' }, [
          el('span', { text: d.published ? 'You can edit this page (only your key sees the button).' : 'Preview: only your key sees this page until you tick "Published".' }),
          el('button', { class: 'eldr-btn', type: 'button', text: 'Edit page', onclick: function () { edit(d); } })]));
      }
      page(d).forEach(function (n) { if (n) root.appendChild(n); });
    }
    function cta(d, small) {
      var b = d.book || {}, kids = [];
      b = { url: b.url || bookUrl(ctx), label: b.label, email: b.email };   // 1.56.0: the booking page unless the page names another
      if (b.url) kids.push(el('a', { class: 'eldr-btn', href: b.url, target: '_blank', rel: 'noopener', text: b.label || 'Book a session' }));
      if (b.email) kids.push(el('a', { class: small ? 'eldr-chip' : 'eldr-btn ghost', href: 'mailto:' + b.email, text: small ? b.email : 'Email ' + b.email }));
      return kids.length ? el('div', { class: 'vo-cta' }, kids) : null;
    }
    function sec(title, kids, d) {
      return el('section', { class: 'eldr-card vo-sec' }, [el('h2', { text: title })].concat(kids));
    }
    function page(d) {
      var out = [];
      var who = [d.name, d.handle].filter(Boolean).join(' · ');
      out.push(el('section', { class: 'eldr-card vo-hero' }, [
        d.photo ? el('img', { class: 'vo-photo', src: media(d.photo), alt: who, loading: 'lazy' }) : null,
        el('div', { class: 'vo-id' }, [
          el('div', { class: 'eldr-small eldr-muted', text: d.title || 'Voice actor' }),
          el('h1', { text: who || 'Voice acting' }),
          d.tagline ? el('p', { class: 'vo-tag', text: d.tagline }) : null,
          (d.languages || []).length ? el('div', { class: 'vo-chips' }, d.languages.map(function (l) { return el('span', { class: 'eldr-badge', text: l }); })) : null,
          cta(d)])]));
      // the bar that stays at the top: only once the big buttons have scrolled away
      var bar = el('div', { class: 'vo-sticky' }, [el('strong', { text: who }), cta(d, true)]);
      out.push(bar);
      setTimeout(function () {
        var hero = root.querySelector('.vo-hero');
        if (!hero || !window.IntersectionObserver) { bar.classList.add('on'); return; }
        new IntersectionObserver(function (es) { bar.classList.toggle('on', !es[0].isIntersecting); }).observe(hero);
      }, 0);
      if ((d.demos || []).length) out.push(el('section', { class: 'eldr-card vo-sec', id: 'demos' }, [el('h2', { text: 'Demos' })].concat(d.demos.map(function (x) {
        return el('div', { class: 'vo-demo' }, [el('div', { class: 'eldr-row' }, [el('strong', { text: x.title }), x.kind ? el('span', { class: 'eldr-badge', text: x.kind }) : null]),
          x.file ? el('audio', { controls: true, preload: 'none', src: media(x.file) }) : el('p', { class: 'eldr-small eldr-muted', text: 'Coming soon.' }),
          x.note ? el('p', { class: 'eldr-small eldr-muted', text: x.note }) : null]);
      })).concat([cta(d, true)])));
      if ((d.voices || []).length) out.push(sec('What I voice', [el('div', { class: 'vo-chips' }, d.voices.map(function (v) { return el('span', { class: 'eldr-chip', text: v }); }))], d));
      if ((d.credits || []).length) out.push(sec('Credits', [el('table', { class: 'stack vo-credits' }, [el('thead', null, el('tr', null, ['Project', 'Role', 'Type', 'Year'].map(function (h) { return el('th', { text: h }); }))),
        el('tbody', null, d.credits.map(function (c) {
          return el('tr', null, [el('td', null, c.link ? el('a', { href: c.link, target: '_blank', rel: 'noopener', text: c.title }) : c.title), el('td', { text: c.role }), el('td', { text: c.kind }), el('td', { text: c.year })]);
        }))])], d));
      if ((d.clips || []).length) out.push(sec('Live on stream', [el('p', { class: 'eldr-small eldr-muted', text: 'Voices done live, directed by chat.' }),
        el('ul', { class: 'vo-clips' }, d.clips.map(function (c) { return el('li', null, el('a', { href: c.url, target: '_blank', rel: 'noopener', text: c.title || c.url })); }))], d));
      if (d.about) out.push(sec('About', d.about.split(/\n\s*\n/).map(function (p) { return el('p', { text: p.trim() }); }), d));
      var st = d.studio || {};
      if (st.intro || (st.gear || []).length || (st.remote || []).length || st.turnaround) out.push(sec('Studio', [
        st.intro ? el('p', { text: st.intro }) : null,
        (st.gear || []).length ? el('div', null, [el('h3', { text: 'Gear' }), el('ul', null, st.gear.map(function (g) { return el('li', { text: g }); }))]) : null,
        (st.remote || []).length ? el('div', null, [el('h3', { text: 'Directed sessions' }), el('ul', null, st.remote.map(function (g) { return el('li', { text: g }); }))]) : null,
        st.turnaround ? el('p', null, [el('strong', { text: 'Turnaround: ' }), st.turnaround]) : null], d));
      if ((d.quotes || []).length) out.push(sec('Kind words', d.quotes.map(function (q) {
        return el('blockquote', { class: 'vo-quote' }, [el('p', { text: '“' + q.text + '”' }), q.who ? el('cite', { text: q.who }) : null]);
      }), d));
      out.push(el('section', { class: 'eldr-card vo-sec vo-end' }, [el('h2', { text: 'Working together' }),
        el('p', { text: 'Tell me about your project: the characters, the length, when you need it. I\'ll get back to you quickly.' }), cta(d),
        (d.links || []).length ? el('div', { class: 'vo-chips' }, d.links.map(function (l) { return el('a', { class: 'eldr-chip', href: l.url, target: '_blank', rel: 'noopener', text: l.label }); })) : null]));
      return out;
    }
    // ---------------------------------------------------------------- the editor (Dave's key only)
    function edit(d) {
      var w = JSON.parse(JSON.stringify(d)), note = el('p', { class: 'eldr-keymsg' });
      ['ok', 'admin', 'media', 'updated'].forEach(function (k) { delete w[k]; });
      w.book = w.book || {}; w.studio = w.studio || {};
      function input(obj, k, label, opt) {
        opt = opt || {};
        var i = el(opt.area ? 'textarea' : 'input', { class: 'eldr-search', placeholder: opt.ph || '', rows: opt.area ? (opt.rows || 5) : null });
        i.value = obj[k] == null ? '' : (opt.lines ? (obj[k] || []).join('\n') : obj[k]);
        i.addEventListener('input', function () { obj[k] = opt.lines ? i.value.split('\n').map(function (s) { return s.trim(); }).filter(Boolean) : i.value; });
        var row = [el('span', { class: 'vo-lab', text: label }), i];
        if (opt.upload) row.push(upBtn(opt.upload, function (url) { obj[k] = url; i.value = url; }));
        return el('label', { class: 'vo-field' }, row);
      }
      function upBtn(accept, done) {
        var f = el('input', { type: 'file', accept: accept, style: { display: 'none' } });
        var b = el('button', { class: 'eldr-chip', type: 'button', text: 'Upload…', onclick: function () { f.click(); } });
        f.addEventListener('change', function () {
          var file = f.files && f.files[0]; if (!file) return;
          b.disabled = true; b.textContent = 'Uploading…';
          fetch(base + '/web/voice/upload?name=' + encodeURIComponent(file.name), { method: 'POST', headers: staffHdr(), body: file, credentials: 'omit' })
            .then(function (r) { return r.json(); })
            .then(function (j) { b.disabled = false; b.textContent = 'Upload…'; if (!j.ok) { note.textContent = j.error || 'Upload failed.'; return; } done(j.url); note.textContent = 'Uploaded. Remember to Save.'; })
            .catch(function () { b.disabled = false; b.textContent = 'Upload…'; note.textContent = 'Upload failed.'; });
        });
        return el('span', null, [b, f]);
      }
      function list(arr, fields, title, blank) {
        var box = el('div', { class: 'vo-list' });
        function draw() {
          box.innerHTML = '';
          arr.forEach(function (it, i) {
            var row = el('div', { class: 'vo-item' }, fields.map(function (f) { return input(it, f.k, f.label, f); }));
            row.appendChild(el('div', { class: 'vo-itembtns' }, [
              i > 0 ? el('button', { class: 'eldr-chip', type: 'button', text: '↑', title: 'Move up', onclick: function () { arr.splice(i - 1, 0, arr.splice(i, 1)[0]); draw(); } }) : null,
              el('button', { class: 'eldr-chip', type: 'button', text: 'Remove', onclick: function () { arr.splice(i, 1); draw(); } })]));
            box.appendChild(row);
          });
          box.appendChild(el('button', { class: 'eldr-chip', type: 'button', text: '+ Add', onclick: function () { arr.push(JSON.parse(JSON.stringify(blank))); draw(); } }));
        }
        draw();
        return el('details', { class: 'eldr-about', open: true }, [el('summary', null, el('span', { class: 't', text: title })), el('div', { class: 'ab' }, box)]);
      }
      ['demos', 'credits', 'clips', 'quotes', 'links', 'languages', 'voices'].forEach(function (k) { w[k] = w[k] || []; });
      ['gear', 'remote'].forEach(function (k) { w.studio[k] = w.studio[k] || []; });
      var pub = el('input', { type: 'checkbox' }); pub.checked = !!w.published;
      pub.addEventListener('change', function () { w.published = pub.checked; });
      var save = el('button', { class: 'eldr-btn', type: 'button', text: 'Save', onclick: function () {
        save.disabled = true; note.textContent = 'Saving…';
        fetch(base + '/web/voice', { method: 'POST', headers: staffHdr({ 'Content-Type': 'application/json' }), body: JSON.stringify({ data: w }), credentials: 'omit' })
          .then(function (r) { return r.json(); })
          .then(function (j) { save.disabled = false; if (!j.ok) { note.textContent = j.error || 'Not saved.'; return; } show(j); window.scrollTo(0, 0); })
          .catch(function () { save.disabled = false; note.textContent = 'Not saved: the forge didn\'t answer.'; });
      } });
      root.innerHTML = '';
      root.appendChild(el('section', { class: 'eldr-card vo-edit' }, [
        el('div', { class: 'eldr-row' }, [el('h2', { text: 'Edit the voice page' }), el('label', { class: 'vo-pub' }, [pub, ' Published (everyone can see it)'])]),
        el('p', { class: 'eldr-small eldr-muted', text: 'Plain text only. Links must start with https://. Upload audio (mp3, m4a, ogg, wav) and pictures (jpg, png, webp); files stay on the forge. Empty sections are left off the page.' }),
        input(w, 'name', 'Name'), input(w, 'handle', 'Also known as'), input(w, 'title', 'Title', { ph: 'Voice actor' }),
        input(w, 'tagline', 'Tagline'), input(w, 'photo', 'Photo', { ph: 'https://… or upload', upload: 'image/jpeg,image/png,image/webp' }),
        input(w, 'languages', 'Languages (one a line)', { area: true, rows: 3, lines: true }),
        input(w, 'voices', 'What I voice (one a line)', { area: true, rows: 4, lines: true }),
        input(w.book, 'url', 'Booking page', { ph: 'https://book.eldritzh.com/…' }), input(w.book, 'label', 'Booking button', { ph: 'Book a session' }),
        input(w.book, 'email', 'Email'),
        list(w.demos, [{ k: 'title', label: 'Title', ph: 'Character / Games' }, { k: 'kind', label: 'Kind', ph: 'Character' },
          { k: 'file', label: 'Audio', ph: 'https://… or upload', upload: 'audio/*' }, { k: 'note', label: 'Note' }], 'Demos', { title: '', kind: '', file: '', note: '' }),
        list(w.credits, [{ k: 'title', label: 'Project' }, { k: 'role', label: 'Role' }, { k: 'kind', label: 'Type', ph: 'Game, audiobook, ad…' },
          { k: 'year', label: 'Year' }, { k: 'link', label: 'Link', ph: 'https://…' }], 'Credits', { title: '', role: '', kind: '', year: '', link: '' }),
        list(w.clips, [{ k: 'title', label: 'Title' }, { k: 'url', label: 'Link', ph: 'https://www.twitch.tv/eldritzh/clip/…' }], 'Live on stream (clips)', { title: '', url: '' }),
        input(w, 'about', 'About (blank line = new paragraph)', { area: true, rows: 7 }),
        input(w.studio, 'intro', 'Studio: intro', { area: true, rows: 2 }),
        input(w.studio, 'gear', 'Studio: gear (one a line)', { area: true, rows: 4, lines: true }),
        input(w.studio, 'remote', 'Studio: directed sessions (one a line)', { area: true, rows: 3, lines: true }),
        input(w.studio, 'turnaround', 'Studio: turnaround', { ph: 'Usually within 48 hours' }),
        list(w.quotes, [{ k: 'text', label: 'Quote', area: true, rows: 2 }, { k: 'who', label: 'Who' }], 'Kind words', { text: '', who: '' }),
        list(w.links, [{ k: 'label', label: 'Label' }, { k: 'url', label: 'Link', ph: 'https://…' }], 'Links', { label: '', url: '' }),
        el('div', { class: 'eldr-keyrow' }, [save, el('button', { class: 'eldr-chip', type: 'button', text: 'Cancel', onclick: function () { show(d); } })]), note]));
    }
    return load().then(function (d) { show(d); return [root]; }).catch(function () { return [empty('The voice page could not be loaded right now.')]; });
  }

  // ======================================================================= 1.43.0 (20 Dec): the About Dave page
  // Content from the forge (GET /web/about, aboutweb.py), edited right here with Dave's staff key like the voice page.
  // "Worked with" and "Causes" come from partners.json (the running ones and every one before), so they keep themselves
  // up to date. Everything is plain text; until "published" is ticked only Dave's key sees the page.
  // 1.51.0 (20 Dec): the Links page. Dave: the old Links page (a column of gold buttons) and Referrals as one page that's
  // easy to find things on. nav.txt lines with the group "Links: <section>" are its links, in their order; the Work with
  // me section also takes nav.txt's Work with me pages that have an address. bar.js's LIVE tags land on these links too.
  // 1.53.0 (22 Dec): What members get (perks.py's /web/perks, /web/perks/me, /web/perks/greeting)
  // 1.58.0 (23 Dec): calendars of doors (the forge's advent.py): every running calendar as a grid of doors; signed in,
  // today's door opens with a click and shows what was inside; a missed day stays locked. The same doors as /advent in Discord.
  // ======================================================================= 1.59.0 (23 Dec): Auditions (Dave only)
  // GET/POST /web/auditions (auditions.py): answers only to an admin's staff key; to anyone else the page is "not here".
  function auditionsPage(ctx) {
    var api = ctx.site && ctx.site.staffApi, key = stored(STAFF_KEY);
    if (!api) return Promise.resolve([empty('Not here.')]);
    var base = api.replace(/\/+$/, '');
    var root = el('div', { class: 'aud-page' });
    if (!staffCan()) return Promise.resolve([el('section', { class: 'eldr-card' }, [el('h2', { text: 'Nothing here' }),
      el('p', { class: 'eldr-muted', text: 'This page is private.' }), staffSignIn()])]);
    var STAT = {}, editing = null;
    function call(method, body) {
      return fetch(base + '/web/auditions', { method: method, headers: method === 'POST' ? staffHdr({ 'Content-Type': 'application/json' }) : staffHdr(),
        body: body ? JSON.stringify(body) : undefined, cache: 'no-store', credentials: 'omit' }).then(function (r) { return r.json(); });
    }
    function rel(due, now) {
      var d = due - now, h = Math.round(Math.abs(d) / 3600), days = Math.round(Math.abs(d) / 86400);
      var t = Math.abs(d) < 3600 ? Math.max(1, Math.round(Math.abs(d) / 60)) + ' min' : Math.abs(d) < 48 * 3600 ? h + ' h' : days + ' days';
      return d < 0 ? t + ' ago' : 'in ' + t;
    }
    function localInput(ts, hasTime) {
      if (!ts) return '';
      var d = new Date(ts * 1000), p = function (n) { return ('0' + n).slice(-2); };
      return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + (hasTime === false ? '' : 'T' + p(d.getHours()) + ':' + p(d.getMinutes()));
    }
    function form(it, done) {
      it = it || {};
      var f = {};
      function inp(k, label, o) {
        o = o || {};
        var x = o.area ? el('textarea', { rows: 3 }) : o.sel ? el('select', null, Object.keys(STAT).map(function (s) { return el('option', { value: s, text: STAT[s] }); }))
          : el('input', { type: o.type || 'text', placeholder: o.ph || '' });
        x.value = o.val != null ? o.val : (it[k] || (o.sel ? 'todo' : ''));
        f[k] = x;
        return el('label', { class: o.wide ? 'wide' : '' }, [label, x]);
      }
      var msg = el('p', { class: 'eldr-keymsg' });
      var box = el('div', { class: 'aud-form' }, [
        inp('title', 'Project or character'), inp('role', 'Role'), inp('where', 'Where (site or client)'),
        inp('due', 'Due (Stockholm time)', { type: 'datetime-local', val: localInput(it.due, it.dueTime) }),
        inp('status', 'Status', { sel: true }), inp('pay', 'Pay'), inp('link', 'Link', { ph: 'https://…', wide: true }),
        inp('notes', 'Notes (script, direction, files)', { area: true, wide: true }),
        el('div', { class: 'wide' }, [
          el('button', { class: 'eldr-btn', type: 'button', text: it.id ? 'Save' : 'Add audition', onclick: function () {
            var item = {};
            Object.keys(f).forEach(function (k) { item[k] = (f[k].value || '').trim(); });
            item.due = item.due.replace('T', ' ');
            call('POST', it.id ? { op: 'edit', id: it.id, item: item } : { op: 'add', item: item }).then(function (d) {
              if (!d.ok) { msg.textContent = d.error || 'Not saved.'; return; }
              editing = null; last = d; if (!it.id && m.view === 'add') m.pick('open'); else show(d);
            }).catch(function () { msg.textContent = 'The forge did not answer. Try again.'; });
          } }), ' ',
          it.id ? el('button', { class: 'aud-mini', type: 'button', text: 'Cancel', onclick: function () { editing = null; load(); } }) : null,
          msg])]);
      return box;
    }
    function card(it, now) {
      if (editing === it.id) return el('div', { class: 'aud' }, [el('div', { class: 't', text: 'Editing: ' + it.title }), el('div'), el('div', { style: { gridColumn: '1/-1' } }, form(it))]);
      var sel = el('select', { 'aria-label': 'Status' }, Object.keys(STAT).map(function (s) { return el('option', { value: s, text: STAT[s] }); }));
      sel.value = it.status;
      sel.addEventListener('change', function () { call('POST', { op: 'edit', id: it.id, item: { status: sel.value } }).then(show); });
      var link = /^https?:\/\//.test(it.link || '') ? el('a', { href: it.link, target: '_blank', rel: 'noopener', text: 'Open casting' }) : null;
      return el('div', { class: 'aud' + (it.overdue ? ' over' : '') + (it.open ? '' : ' done') }, [
        el('div', { class: 't' }, [it.title, it.role ? el('small', { text: it.role }) : null]),
        el('div', { class: 'due' }, [it.due ? el('b', { text: rel(it.due, now) }) : null, it.dueText]),
        el('div', { class: 'meta' }, [sel, it.where ? el('span', { text: it.where }) : null, it.pay ? el('span', { text: 'Pay: ' + it.pay }) : null, link,
          el('button', { class: 'aud-mini', type: 'button', text: 'Edit', onclick: function () { editing = it.id; load(); } }),
          el('button', { class: 'aud-mini', type: 'button', text: 'Remove', onclick: function () {
            if (window.confirm('Remove "' + it.title + '" from the list?')) call('POST', { op: 'remove', id: it.id }).then(show);
          } })]),
        it.notes ? el('p', { class: 'notes', text: it.notes }) : null]);
    }
    // 1.76.0 (29 Dec): the stream-manager layout: what's due in the bar, the groups as views on the rail
    var GROUPS = [['open', 'All open', 'list', function (x) { return x.open; }],
      ['overdue', 'Overdue', 'warn', function (x) { return x.overdue; }],
      ['week', 'This week', 'clock', function (x, now) { return x.open && !x.overdue && x.due && x.due < now + 7 * 86400; }],
      ['later', 'Later', 'history', function (x, now) { return x.open && !x.overdue && (!x.due || x.due >= now + 7 * 86400); }],
      ['done', 'Sent, booked, finished', 'check', function (x) { return !x.open; }],
      ['add', 'Add an audition', 'send', null]];
    var first = (location.hash || '').replace('#', '');
    var m = mgrShell({ title: 'Auditions', views: GROUPS.map(function (g) { return [g[0], g[1], g[2]]; }), view: GROUPS.some(function (g) { return g[0] === first; }) ? first : 'open', onView: function () { show(last); } });
    var last = null;
    function show(d) {
      last = d;
      root.innerHTML = '';
      if (!d || !d.ok) { root.appendChild(el('section', { class: 'eldr-card' }, [el('h2', { text: 'Nothing here' }), el('p', { class: 'eldr-muted', text: 'This page is private.' })])); return; }
      STAT = d.statuses || STAT;
      var now = d.now || Date.now() / 1000, c = d.counts || {}, items = d.items || [];
      root.appendChild(m.root);
      m.setStatus([el('span', { class: 'mgr-title', text: 'Auditions' }), mgrPill((c.open || 0) + ' open', ''),
        c.overdue ? mgrPill(c.overdue + ' overdue', 'bad', 'warn', function () { m.pick('overdue'); }) : null,
        c.week ? mgrPill(c.week + ' due this week', 'warn', 'clock', function () { m.pick('week'); }) : mgrPill('Nothing due this week', 'on'),
        el('span', { class: 'mgr-end' }, [el('span', { class: 'eldr-small eldr-muted', text: 'Only your key sees this page. Reminders come by Discord DM.' })])]);
      GROUPS.forEach(function (g) { if (g[3]) m.badge(g[0], g[0] === 'overdue' ? items.filter(function (x) { return g[3](x, now); }).length : 0); });
      m.stage.innerHTML = '';
      if (m.view === 'add' || !items.length) { m.stage.appendChild(mgrPanel('Add an audition', [form(null)], { icon: 'send' })); if (m.view === 'add') return; }
      var g = GROUPS.filter(function (x) { return x[0] === m.view; })[0] || GROUPS[0];
      var mine = items.filter(function (x) { return g[3](x, now); });
      m.stage.appendChild(el('div', { class: 'mgr-tiles', style: { marginBottom: '14px' } }, [mgrTile('send', 'Add an audition', function () { m.pick('add'); })]));
      if (g[0] === 'open') {   // the open ones, grouped as before
        [['Overdue', 'overdue', 'warn'], ['This week', 'week', 'clock'], ['Later', 'later', 'history']].forEach(function (x) {
          var gg = GROUPS.filter(function (y) { return y[0] === x[1]; })[0], list = items.filter(function (it) { return gg[3](it, now); });
          if (list.length) m.stage.appendChild(mgrPanel(x[0] + ' (' + list.length + ')', list.map(function (it) { return card(it, now); }), { icon: x[2], cls: x[1] === 'overdue' ? 'warn' : '' }));
        });
        if (!mine.length) m.stage.appendChild(mgrPanel('All open', [empty('Nothing open. Add one when the next casting comes in.')], { icon: 'list' }));
        return;
      }
      m.stage.appendChild(mgrPanel(g[1] + ' (' + mine.length + ')', mine.length ? mine.map(function (it) { return card(it, now); }) : [empty('Nothing here.')], { icon: g[2], cls: g[0] === 'overdue' && mine.length ? 'warn' : '' }));
    }
    function load() { return call('GET').then(show).catch(function () { show(null); }); }
    return load().then(function () { return [root]; });
  }

  // ================================================================== 1.76.0 (29 Dec): FORGE ADMIN (Dave only)
  // What /forgeadmin does in Discord, on a page Dave can open on his phone (the forge's adminweb.py, GET/POST /web/admin):
  // the forge (commit, up since, Discord, Streamer.bot), updates, the catalog and the status message, files to the stream
  // PC, which systems are off, the Archive in short. Anyone who isn't an admin gets "Nothing here", as with Auditions.
  function forgeAdmin(ctx) {
    var api = ctx.site && ctx.site.staffApi;
    if (!api) return [empty('Not here.')];
    if (!staffCan()) return [el('section', { class: 'eldr-card' }, [el('h2', { text: 'Nothing here' }), el('p', { class: 'eldr-muted', text: 'This page is private.' }), staffSignIn()])];
    var base = api.replace(/\/+$/, '');
    var VIEWS = [['now', 'Overview', 'now'], ['installs', 'Streamer.bot', 'pulse'], ['update', 'Updates', 'download'], ['files', 'Files to the PC', 'disk'], ['systems', 'Systems', 'settings'], ['archive', 'The Archive', 'archive']];
    var first = (location.hash || '').replace('#', '');
    var st = { data: null, timer: null };
    var m = mgrShell({ title: 'Forge admin', views: VIEWS, view: VIEWS.some(function (v) { return v[0] === first; }) ? first : 'now', onView: function () { draw(); } });
    var note = el('p', { class: 'eldr-note', style: 'display:none', 'aria-live': 'polite' }), main = el('div');
    m.stage.appendChild(note); m.stage.appendChild(main);
    var root = el('div', null, [m.root]);
    function say(t, bad) { note.textContent = t || ''; note.style.display = t ? '' : 'none'; note.style.borderColor = bad ? 'rgba(200,80,70,.7)' : ''; }
    function since(t) { var s = Math.max(0, Math.round(Date.now() / 1000 - t)); return s < 90 ? s + ' s' : s < 5400 ? Math.round(s / 60) + ' min' : s < 172800 ? Math.round(s / 3600) + ' h' : Math.round(s / 86400) + ' days'; }
    function call(method, body) {
      return fetch(base + '/web/admin', { method: method, headers: method === 'POST' ? staffHdr({ 'Content-Type': 'application/json' }) : staffHdr(), body: body ? JSON.stringify(body) : undefined, cache: 'no-store', credentials: 'omit' })
        .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { status: r.status, j: j || {} }; }); });
    }
    function act(body, sure) {
      if (sure && !window.confirm(sure)) return;
      say('Sending…');
      call('POST', body).then(function (res) { if (!res.j.ok) { say(res.j.error || 'That didn\u2019t work.', true); return; } say(res.j.said || 'Done.'); setTimeout(load, 1500); })
        .catch(function () { say('The forge is out of reach right now.', true); });
    }
    var UPD = { queued: 'waiting for komodo', running: 'running', done: 'done' };
    function updState(u) {
      if (!u || !u.state) return mgrPill('No update asked yet', '');
      if (u.state !== 'done') return mgrPill((u.mode || 'update') + ': ' + (u.phase || UPD[u.state] || u.state), 'warn', 'download');
      return mgrPill('Last ' + (u.mode || 'update') + ': ' + (u.ok ? (u.mode === 'check' && u.code === 10 ? 'an update is waiting' : 'ok') : 'failed') + (u.ended ? ', ' + since(u.ended) + ' ago' : ''), u.ok ? (u.mode === 'check' && u.code === 10 ? 'gold' : 'on') : 'bad', u.ok ? 'check' : 'warn');
    }
    function status(d) {
      var f = d.forge || {};
      m.setStatus([el('span', { class: 'mgr-title', text: 'Forge admin' }), mgrPill('The forge is up', 'on'),
        mgrInfo('clock', 'Up for', since(f.started)), f.commit ? mgrInfo('history', 'Repo', f.commit) : null,
        mgrPill(f.discord ? 'Discord connected' : 'Discord not connected', f.discord ? '' : 'bad', 'chat'),
        f.streamerbot == null ? null : mgrPill(f.streamerbot ? 'Streamer.bot on' : 'Streamer.bot asleep', f.streamerbot ? '' : 'warn', 'pulse'),
        el('span', { class: 'mgr-end' }, [updState(d.update)])]);
    }
    function updLines(u) { return (u.lines || []).length ? el('pre', { class: 'mod-file', style: { whiteSpace: 'pre-wrap', maxHeight: '320px', overflow: 'auto', margin: '10px 0 0' }, text: u.lines.join('\n') }) : null; }
    function drawNow(d) {
      var f = d.forge || {}, u = d.update || {}, fl = d.files || {}, sy = d.systems || {};
      main.appendChild(el('div', { class: 'mgr-stats' }, [mgrStat('Up for', since(f.started), 'since ' + new Date(f.started * 1000).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })),
        mgrStat('Repo', f.commit || '\u2013', 'the clone on komodo'), d.catalog ? mgrStat('Catalog', d.catalog.items, d.catalog.recipes + ' recipes') : null,
        fl ? mgrStat('Files to the PC', fl.count || 0, 'on the sync list') : null, d.installs ? mgrStat('Streamer.bot', installsTodo(d.installs) ? installsTodo(d.installs) + ' to install' : 'up to date', 'code against the repo', { cls: installsTodo(d.installs) ? 'warn' : '' }) : null, mgrStat('Systems off', (sy.off || []).length, (sy.off || []).join(', ') || 'all on', { cls: (sy.off || []).length ? 'warn' : '' })]));
      main.appendChild(mgrPanel('Quick actions', [el('div', { class: 'mgr-tiles' }, [
        mgrTile('download', 'Check for an update', function () { act({ act: 'update', mode: 'check' }); }, { sub: 'nothing changes' }),
        mgrTile('download', 'Update the forge', function () { act({ act: 'update', mode: 'update' }, 'Update the forge now? It restarts if something changed (Discord and the site pause for a minute).'); }, { sub: 'restarts if needed', cls: 'danger' }),
        mgrTile('history', 'Reload the catalog', function () { act({ act: 'reload' }); }, { sub: 'catalog.json' }),
        mgrTile('pulse', 'Refresh the status message', function () { act({ act: 'status' }); }, { sub: 'and the boards' }),
        d.files ? mgrTile('disk', 'Check files', function () { act({ act: 'files-check' }); }, { sub: 'what would change on the PC' }) : null])], { icon: 'play' }));
      if (u.state) main.appendChild(mgrPanel('The last update', [updState(u), updLines(u)], { icon: 'download', meta: el('a', { href: '#update', text: 'Updates', onclick: function (ev) { ev.preventDefault(); m.pick('update'); } }) }));
    }
    function drawUpdate(d) {
      var u = d.update || {};
      main.appendChild(mgrPanel('Update the forge', [el('p', { class: 'eldr-small eldr-muted', text: 'The same as /forgeadmin update: komodo pulls the repo and rebuilds. The forge restarts on an update, so this page and Discord pause for a minute. The outcome also comes by Discord DM.' }),
        el('div', { class: 'mgr-tiles' }, [
          mgrTile('download', 'Check', function () { act({ act: 'update', mode: 'check' }); }, { sub: 'is anything new?' }),
          mgrTile('download', 'Update', function () { act({ act: 'update', mode: 'update' }, 'Update the forge now? It restarts if something changed.'); }, { sub: 'only if something changed' }),
          mgrTile('settings', 'Force a rebuild', function () { act({ act: 'update', mode: 'force' }, 'Rebuild the forge even if nothing changed? It restarts.'); }, { sub: 'after an .env change', cls: 'danger' }),
          mgrTile('history', 'Roll back', function () { act({ act: 'update', mode: 'rollback' }, 'Go back to the previous forge image? It restarts.'); }, { sub: 'the previous image', cls: 'danger' })])], { icon: 'download' }));
      // 1.88.0 (1 Jan 2027): restart a service as it is (update.sh --restart), the same as /forgeadmin update restart-...
      main.appendChild(mgrPanel('Restart a service', [el('p', { class: 'eldr-small eldr-muted', text: 'Restarts what runs now; pulls and builds nothing. The player or the helper starts its encode in progress over.' }),
        el('div', { class: 'mgr-tiles' }, [['restart-archive', 'The Archive\u2019s player'], ['restart-helper', 'The Quick Sync helper'], ['restart-moments', 'Moments'], ['restart-forge', 'The forge'], ['restart-all', 'Everything']].map(function (x) {
          return mgrTile('history', x[1], function () { act({ act: 'update', mode: x[0] }, 'Restart ' + x[1].replace(/^The /, 'the ') + '?'); }, { sub: x[0] === 'restart-all' ? 'player, Moments, helper, forge' : 'restart', cls: x[0] === 'restart-forge' || x[0] === 'restart-all' ? 'danger' : '' });
        }))], { icon: 'history' }));
      main.appendChild(mgrPanel('The last one', u.state ? [updState(u), updLines(u)] : [el('p', { class: 'eldr-muted', text: 'Nothing asked yet.' })], { icon: 'history', meta: u.busy ? 'refreshes by itself' : '' }));
    }
    function drawFiles(d) {
      var fl = d.files;
      if (!fl) { main.appendChild(empty('No files to sync here: the repo isn\u2019t mounted (FILES_REPO).')); return; }
      var take = el('input', { class: 'eldr-search', type: 'text', placeholder: 'Take as well: names from the report, comma-separated, or all', 'aria-label': 'Take' });
      main.appendChild(mgrPanel('Files to the stream PC', [el('p', { class: 'eldr-small eldr-muted', text: 'The same as /forgeadmin files: Streamer.bot compares the ' + fl.count + ' files on the sync list (repo ' + fl.commit + ') with the stream PC. Sync writes the repo\u2019s newer ones and keeps a backup; your own changed files wait until you take them.' }),
        el('div', { class: 'mgr-tiles', style: { marginBottom: '12px' } }, [mgrTile('disk', 'Check', function () { act({ act: 'files-check' }); }, { sub: 'nothing is written' }),
          mgrTile('download', 'Sync', function () { act({ act: 'files-sync', take: take.value.trim() }, 'Write the newer files to the stream PC' + (take.value.trim() ? ', taking ' + take.value.trim() : '') + '?'); }, { sub: 'with the names below, if any' })]),
        el('div', { class: 'mgr-tools' }, [take])], { icon: 'disk' }));
      var rec = fl.recent || [];
      main.appendChild(mgrPanel('The last runs', rec.length ? rec.map(function (r, i) {
        return el('div', null, [mgrRow([el('span', { class: 'mgr-grow' }, [el('strong', { text: '#' + r.id + ' ' + r.mode }), r.take ? ' (take ' + r.take + ')' : '',
          el('span', { class: 'mgr-sub', text: [r.by, r.created ? since(r.created) + ' ago' : '', r.summary].filter(Boolean).join(' \u00b7 ') })]),
          el('span', { class: 'mgr-r' }, [mgrTag(!r.answered ? 'waiting for Streamer.bot' : r.ok ? 'done' : 'failed', !r.answered ? 'warn' : r.ok ? 'ok' : 'bad')])]),
          i === 0 && r.report ? el('pre', { class: 'mod-file', style: { whiteSpace: 'pre-wrap', maxHeight: '360px', overflow: 'auto' }, text: r.report }) : null]);
      }) : [el('p', { class: 'eldr-muted', text: 'Nothing run yet.' })], { icon: 'history' }));
    }
    function drawSystems(d) {
      var sy = d.systems || {}, off = sy.off || [];
      main.appendChild(mgrPanel('Systems', [el('p', { class: 'eldr-small eldr-muted', text: 'Which parts are switched off. Switch them in stream chat with !sys off <id> and !sys on <id> (an off system is hidden everywhere; what people earned is kept).' })].concat(
        (sy.known || []).map(function (s) { var isOff = off.indexOf(s.id) >= 0;
          return mgrRow([el('span', { class: 'mgr-grow' }, [el('strong', { text: s.name }), el('span', { class: 'mgr-sub', text: s.id + (s.core ? ' \u00b7 core, always on' : '') })]),
            el('span', { class: 'mgr-r' }, [mgrTag(isOff ? 'off' : 'on', isOff ? 'bad' : 'ok')])]); })), { icon: 'settings', meta: off.length + ' off' }));
    }
    // 1.82.0 (30 Dec): what Streamer.bot is behind on (the forge's sbcheck.py: Forge :: Bridge's code hashes against the repo)
    function installsTodo(i) { return i ? (i.outdated || []).length + (i.missing || []).length : 0; }
    function drawInstalls(d) {
      var i = d.installs;
      if (!i) { main.appendChild(mgrPanel('Streamer.bot', [el('p', { class: 'eldr-muted', text: 'Streamer.bot hasn\u2019t sent its actions yet. Paste the newest Forge_Bridge.cs into Forge :: Bridge once (Compile), then wait up to 5 minutes.' })], { icon: 'pulse' })); return; }
      var n = installsTodo(i);
      main.appendChild(el('div', { class: 'mgr-stats' }, [mgrStat('Up to date', i.ok || 0, 'code steps that match the repo'),
        mgrStat('To paste', (i.outdated || []).length, 'code that differs', { cls: (i.outdated || []).length ? 'warn' : '' }),
        mgrStat('To import', (i.missing || []).length, 'actions Streamer.bot lacks', { cls: (i.missing || []).length ? 'warn' : '' }),
        mgrStat('Checked', i.age == null ? '\u2013' : since(Math.round(Date.now() / 1000) - i.age) + ' ago', i.counted + ' actions in Streamer.bot')]));
      if (!n) { main.appendChild(mgrPanel('Streamer.bot', [el('p', { text: 'Everything matches the repo. Nothing to install.' })], { icon: 'pulse' })); return; }
      if ((i.outdated || []).length) main.appendChild(mgrPanel('Code to paste', [el('p', { class: 'eldr-small eldr-muted', text: 'Open the action, its C# step, replace all the code with the file from the repo, Compile.' })].concat(i.outdated.map(function (o) {
        return mgrRow([el('span', { class: 'mgr-grow' }, [el('strong', { text: o.action + (o.steps > 1 ? ' (code step ' + (o.step + 1) + ')' : '') }), el('span', { class: 'mgr-sub', text: 'master/' + o.file })]),
          el('span', { class: 'mgr-r' }, [mgrTag(o.enabled === false ? 'switched off' : o.why || 'different code', 'warn')])]); })), { icon: 'download', meta: i.outdated.length + '' }));
      if ((i.missing || []).length) main.appendChild(mgrPanel('Actions to import', [el('p', { class: 'eldr-small eldr-muted', text: 'Streamer.bot doesn\u2019t have these. The install guide says which import brings them.' })].concat(i.missing.map(function (x) {
        return mgrRow([el('span', { class: 'mgr-grow' }, [el('strong', { text: x.action }), el('span', { class: 'mgr-sub', text: x.guide || 'no guide named' })])]); })), { icon: 'disk', meta: i.missing.length + '' }));
    }
    function drawArchive(d) {
      var a = d.archive;
      if (!a) { main.appendChild(empty('The Archive isn\u2019t running here.')); return; }
      main.appendChild(mgrPanel(a.title.replace(/^\W+\s*/, ''), (a.lines || []).map(function (l) { return el('p', { class: 'eldr-small', style: { margin: '0 0 6px' }, html: inline(l) }); })
        .concat([el('p', null, [el('a', { class: 'eldr-chip', href: '/pages/archive-dash', text: 'Open the Archive dashboard' })])]), { icon: 'archive' }));
    }
    function draw() {
      var d = st.data;
      if (!d) return;
      status(d);
      main.innerHTML = '';
      ({ installs: drawInstalls, update: drawUpdate, files: drawFiles, systems: drawSystems, archive: drawArchive }[m.view] || drawNow)(d);
    }
    function load() {
      return call('GET').then(function (res) {
        if (!res.j.ok) { root.innerHTML = ''; root.appendChild(el('section', { class: 'eldr-card' }, [el('h2', { text: 'Nothing here' }), el('p', { class: 'eldr-muted', text: 'This page is private.' })])); return; }
        var typing = document.activeElement && main.contains(document.activeElement) && /INPUT|TEXTAREA/.test(document.activeElement.tagName);
        st.data = res.j;
        if (typing) status(res.j); else draw();
        if (st.timer) clearTimeout(st.timer);
        st.timer = setTimeout(function () { if (document.body.contains(root)) { if (document.visibilityState === 'hidden') st.timer = setTimeout(load, 60000); else load(); } }, res.j.update && res.j.update.busy ? 4000 : 60000);
      }).catch(function () { say('The forge is out of reach right now (it may be restarting after an update).', true); if (st.timer) clearTimeout(st.timer); st.timer = setTimeout(load, 10000); });
    }
    return load().then(function () { return [root]; });
  }

  // ================================================================== 1.76.0 (29 Dec): STREAM NIGHT (Dave + people he names)
  // The control page for Eldritzh's own stream nights (the forge's streamnight.py, fed by Stream Night :: Core): the
  // format, happy hour, the vote, the giveaway and Tonight's board, with buttons that send the same commands a mod types
  // in chat (only those); chat on the page, the video behind a switch (off unless turned on, remembered here).
  // Dave picked: him plus people he names (view or control), phone and second screen.
  var SN_VIDEO = 'eldr_sn_video';
  // 1.79.0 (29 Dec): Twitch's player and chat load only after a click: they set Twitch's cookies, and Fourthwall's cookie
  // banner doesn't cover our code. The choice is kept on this browser (eldr_twitch_ok, the same as bar.js's live panel).
  // A player too small for Twitch's minimum (400x300; at 16:9 that's 534 px wide) is a link to Twitch instead.
  var TW_OK = 'eldr_twitch_ok', TW_MIN_W = 534;
  function twitchOk() { return stored(TW_OK) === '1'; }
  function twitchGate(what, onOk) {
    return el('div', { class: 'mgr-twgate' }, [mgrIcon('chat'), el('p', { text: what + ' come from Twitch, which sets its own cookies when they load. Load them here, on this browser from now on?' }),
      el('button', { class: 'eldr-chip', type: 'button', text: 'Load Twitch here', onclick: function () { store(TW_OK, '1'); onOk(); } })]);
  }
  function twitchPlayer(channel, title, autoplay) {
    var host = location.hostname || 'eldritzh.com', url = 'https://www.twitch.tv/' + encodeURIComponent(channel), fr = null;
    var link = el('a', { class: 'mgr-twlink', href: url, target: '_blank', rel: 'noopener', text: 'Watch on Twitch (the player needs a wider window here)' });
    var w = el('div', { class: 'mgr-tw' });
    function fit() {
      if (!w.isConnected) return;
      var big = w.clientWidth >= TW_MIN_W;
      if (big && !fr) {
        fr = el('iframe', { class: 'mgr-frame mgr-video', src: 'https://player.twitch.tv/?channel=' + encodeURIComponent(channel) + '&parent=' + encodeURIComponent(host) + '&muted=true&autoplay=' + (autoplay ? 'true' : 'false'), title: title, allowfullscreen: 'true' });
        w.innerHTML = ''; w.appendChild(fr);
      } else if (!big && (fr || !link.parentNode)) { fr = null; w.innerHTML = ''; w.appendChild(link); }
    }
    w.appendChild(link);
    setTimeout(fit, 0);
    var t = null;
    window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(fit, 250); });
    return w;
  }
  function twitchChat(channel, title) {
    var host = location.hostname || 'eldritzh.com';
    return el('iframe', { class: 'mgr-frame mgr-chat', src: 'https://www.twitch.tv/embed/' + encodeURIComponent(channel) + '/chat?parent=' + encodeURIComponent(host) + '&darkpopout', title: title });
  }

  function streamNight(ctx) {
    var api = ctx.site && ctx.site.staffApi ? String(ctx.site.staffApi).replace(/\/+$/, '') : '';
    var out = [head(ctx.opts, 'Stream night', 'At the altar', 'What runs tonight, and the switches for it.')];
    var box = el('div');
    out.push(box);
    var key = stored(RIFT_KEY) || '';
    if (!api) { box.appendChild(empty('The forge can\u2019t be reached right now.')); return out; }
    if (key.indexOf('sas_') !== 0) { box.appendChild(empty('Sign in at the top first: this page is for Eldritzh and the people he names.')); return out; }
    var VIEWS = [['now', 'Now', 'now'], ['soon', 'Starting soon', 'timer'], ['format', 'Format', 'list'], ['hh', 'Happy hour', 'clock'], ['vote', 'The vote', 'vote'], ['gw', 'Giveaway', 'people'], ['tonight', 'Tonight\u2019s board', 'book'], ['access', 'Who gets in', 'access']];
    var first = (location.hash || '').replace('#', '');
    var st = { data: null, timer: null, video: stored(SN_VIDEO) === '1' };
    var m = mgrShell({ title: 'Stream night', views: VIEWS.slice(0, 7), view: VIEWS.some(function (v) { return v[0] === first; }) ? first : 'now', onView: function () { say(''); draw(); } });
    var note = el('p', { class: 'eldr-note', style: 'display:none', 'aria-live': 'polite' });
    // like the Archive dashboard: the chat (and the video, when switched on) are made once and never moved, so Twitch doesn't reload them
    var videoPanel = el('section', { class: 'mgr-panel flush', style: { display: 'none' } });
    var chatPanel = el('section', { class: 'mgr-panel flush' });
    var nowL = el('div', { class: 'mgr-col' }), nowR = el('div', { class: 'mgr-col' });
    var nowWrap = el('div', { class: 'mgr-grid' }, [el('div', { class: 'mgr-col' }, [videoPanel, nowL]), el('div', { class: 'mgr-col' }, [chatPanel, nowR])]);
    var main = el('div');
    m.stage.appendChild(note); m.stage.appendChild(nowWrap); m.stage.appendChild(main);
    box.appendChild(m.root);
    var host = location.hostname || 'eldritzh.com';
    function frames(d) {
      if (!chatPanel.firstChild || (chatPanel._gate && twitchOk())) {
        chatPanel.innerHTML = ''; chatPanel._gate = !twitchOk();
        chatPanel.appendChild(el('div', { class: 'mgr-ph' }, [mgrIcon('chat'), el('h2', { text: 'Chat' }), el('span', { class: 'mgr-meta' }, [el('a', { href: 'https://www.twitch.tv/' + encodeURIComponent(d.channel), text: 'twitch.tv/' + d.channel })])]));
        chatPanel.appendChild(chatPanel._gate ? twitchGate('The chat and the video', function () { draw(); }) : twitchChat(d.channel, 'Chat'));   // 1.79.0
      }
      var vid = st.video && twitchOk();
      if (vid && !videoPanel.firstChild) videoPanel.appendChild(twitchPlayer(d.channel, 'The stream', true));
      videoPanel.style.display = vid ? '' : 'none';
    }
    function say(t, bad) { note.textContent = t || ''; note.style.display = t ? '' : 'none'; note.style.borderColor = bad ? 'rgba(200,80,70,.7)' : ''; }
    function dur(s) { s = Math.max(0, Math.round(s)); var h = Math.floor(s / 3600), mi = Math.round((s % 3600) / 60); return h ? h + ' h ' + mi + ' min' : mi + ' min'; }
    function call(method, path, body) {
      return fetch(api + path, { method: method, headers: { 'Content-Type': 'application/json', 'X-Rift-Key': key }, body: body ? JSON.stringify(body) : undefined, cache: 'no-store', credentials: 'omit' })
        .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { status: r.status, j: j || {} }; }); });
    }
    function can() { return st.data && (st.data.level === 'owner' || st.data.level === 'control'); }
    function send(cmd, sure) {
      if (!can()) { say('You can look, not change things (ask Eldritzh for control).', true); return; }
      if (sure && !window.confirm(sure)) return;
      say('Sending ' + cmd + '\u2026');
      call('POST', '/web/stream/act', { act: 'op', op: cmd }).then(function (res) {
        if (!res.j.ok) { say(res.j.error || 'That didn\u2019t work.', true); return; }
        say(res.j.said || 'Sent.');
        var tries = 0;
        (function poll() {
          call('GET', '/web/stream/op?id=' + res.j.id).then(function (r) {
            if (r.j.done) { say('\u2713 ' + (r.j.answer || 'Done.')); setTimeout(load, 1500); return; }
            if (++tries > 30) return;
            setTimeout(poll, 2000);
          }).catch(function () { setTimeout(poll, 3000); });
        })();
      }).catch(function () { say('The forge can\u2019t be reached right now.', true); });
    }
    function act(body, done) {
      call('POST', '/web/stream/act', body).then(function (res) { if (!res.j.ok) { say(res.j.error || 'That didn\u2019t work.', true); return; } say(done || 'Done.'); load(); });
    }
    function btn(text, fn, quiet) { return el('button', { class: 'eldr-chip', type: 'button', text: text, onclick: fn, style: quiet ? { opacity: '.85' } : null }); }
    function status(d) {
      var s = d.state || {}, now = Date.now() / 1000, g = d.giveaway || {}, v = s.vote, hh = s.hh || {};
      var vbtn = mgrPill(st.video ? 'Video on' : 'Video off', st.video ? 'gold' : '', 'eye', function () { st.video = !st.video; store(SN_VIDEO, st.video ? '1' : null); draw(); });
      vbtn.setAttribute('aria-pressed', String(st.video));
      m.setStatus([el('span', { class: 'mgr-title', text: 'Stream night' }),
        s.live ? mgrPill('Live ' + dur(now - s.liveSince), 'on') : mgrPill('Offline', ''),
        s.countdown && s.countdown.running ? mgrPill((s.countdown.left > 0 ? 'Starting in ' + clock(s.countdown.left) : 'Countdown at zero') + (s.countdown.paused ? ' (paused)' : ''), 'gold', 'timer', function () { m.pick('soon'); }) : null,
        s.format ? mgrPill(s.format.name, 'gold', 'list', function () { m.pick('format'); }) : null,
        hh.on ? mgrPill('Happy hour ' + (hh.minutesLeft ? hh.minutesLeft + ' min' : ''), 'warn', 'clock', function () { m.pick('hh'); }) : null,
        v ? mgrPill('Vote open', 'warn', 'vote', function () { m.pick('vote'); }) : null,
        g.running ? mgrPill('Giveaway ' + (g.status === 'locked' ? 'locked' : 'open') + ' \u00b7 ' + g.entrants, 'gold', 'people', function () { m.pick('gw'); }) : null,
        d.sbAway ? mgrPill('Streamer.bot away', 'bad', 'pulse') : null,
        el('span', { class: 'mgr-end' }, [vbtn])]);
    }
    function clock(sec) { sec = Math.max(0, Math.round(sec)); return Math.floor(sec / 60) + ':' + ('0' + sec % 60).slice(-2); }
    // 1.78.0 (29 Dec): the Starting Soon countdown (Countdown :: Core, !soon)
    function drawSoon(d) {
      var cd = (d.state || {}).countdown || {};
      main.appendChild(el('div', { class: 'mgr-stats' }, [mgrStat('Countdown', cd.running ? (cd.left > 0 ? clock(cd.left) : '0:00') : 'Off', cd.running ? (cd.paused ? 'paused' : cd.left > 0 ? 'running' : 'at zero: the line shows') : 'not running', { cls: cd.running ? 'warn' : '' })]));
      var mi = el('input', { type: 'text', value: '7:30', 'aria-label': 'Minutes (or m:ss)', style: { width: '6em' } });
      var ln = el('input', { class: 'eldr-search', type: 'text', placeholder: 'The line at zero (empty: the usual one)', 'aria-label': 'The line at zero' });
      var mo = el('textarea', { class: 'mod-file', rows: 3, placeholder: 'Under the numbers, one motto a line: they take turns (empty: Embrace the Strange)', 'aria-label': 'The mottos' });
      mo.value = (cd.mottos || []).join('\n');
      var ev = el('input', { type: 'number', min: '3', max: '3600', value: String(cd.every || 20), 'aria-label': 'Seconds each', style: { width: '6em' } });
      main.appendChild(mgrPanel('Starting soon', can() ? [el('p', { class: 'eldr-small eldr-muted', text: 'The countdown on the Starting Soon scene (countdown.html). Changes roll smoothly on stream. The same as !soon in chat.' }),
        el('div', { class: 'mgr-tiles' }, [
          mgrTile('play', cd.running ? 'Start again' : 'Start', function () { send('!soon start'); }, { sub: 'your usual time' }),
          mgrTile('timer', '+1 min', function () { send('!soon +1'); }), mgrTile('timer', '+5 min', function () { send('!soon +5'); }),
          mgrTile('timer', '\u22121 min', function () { send('!soon -1'); }),
          cd.paused ? mgrTile('play', 'Resume', function () { send('!soon resume'); }, { cls: 'on' }) : mgrTile('pause', 'Pause', function () { send('!soon pause'); }),
          mgrTile('clear', 'Stop', function () { send('!soon stop'); }, { cls: 'danger' })]),
        el('div', { class: 'mgr-edit', style: { marginTop: '10px' } }, [el('label', null, ['Set to ', mi, ' minutes']), btn('Set', function () {
          var v = (mi.value || '').trim();
          if (!/^\d{1,3}(:\d{2})?$/.test(v)) { say('Minutes, or minutes:seconds (4:30).', true); return; }
          send('!soon ' + v);
        })]),
        el('div', { class: 'mgr-edit' }, [ln, btn('Set the line', function () { send(('!soon line ' + (ln.value || '').replace(/\|/g, '/').slice(0, 120)).trim()); })]),
        el('h3', { text: 'Mottos' }), mo,
        el('div', { class: 'mgr-edit' }, [btn('Save the mottos', function () {
          var list = (mo.value || '').split('\n').map(function (x) { return x.trim().replace(/[|;]/g, '/'); }).filter(Boolean).slice(0, 12);
          send(('!soon motto ' + list.join(' ; ')).slice(0, 310).trim());
        }), el('label', null, [' each for ', ev, ' seconds ']), btn('Set', function () { send('!soon motto every ' + Math.max(3, Math.round(+ev.value || 20))); }, true)])]
        : [el('p', { class: 'eldr-muted', text: 'View only.' })], { icon: 'timer' }));
    }
    function boardRows(items, limit) {
      var KIND = { bounty: ['Bounty', 'gold'], nemesis: ['Tormentor', 'bad'], hourglass: ['Hourglass', 'warn'], pact: ['Pact', 'ok'], banned: ['Banned', 'bad'], wanted: ['Wanted', 'gold'] };
      return (items || []).slice(0, limit || 99).map(function (it) {
        var k = KIND[it.kind] || [it.kind, ''];
        var extra = it.pool ? num(it.pool) + ' Madness' : it.need ? (it.have || 0) + ' of ' + it.need : it.left ? it.left + ' left' : it.pct ? it.pct + '%' : '';
        return mgrRow([mgrTag(k[0], k[1]), el('span', { class: 'mgr-grow' }, [it.text, it.by ? el('span', { class: 'mgr-sub', text: 'by ' + it.by }) : null]),
          el('span', { class: 'mgr-r eldr-small eldr-muted', text: extra })]);
      });
    }
    function voteRows(v) {
      var total = (v.options || []).reduce(function (t, o) { return t + o.votes; }, 0);
      return (v.options || []).map(function (o, i) {
        return el('div', { class: 'mgr-vote' }, [mgrRow([el('span', { class: 'mgr-grow', text: (i + 1) + '. ' + o.text }), el('span', { class: 'mgr-r', text: o.votes + ' vote' + (o.votes === 1 ? '' : 's') })]), mgrBar(total ? 100 * o.votes / total : 0, i > 0)]);
      });
    }
    function drawNow(d) {
      var s = d.state || {}, g = d.giveaway || {}, hh = s.hh || {}, items = (d.tonight || {}).items || [];
      nowL.innerHTML = ''; nowR.innerHTML = '';
      nowL.appendChild(mgrPanel('Quick actions', can() ? [el('div', { class: 'mgr-tiles' }, [
        s.format ? mgrTile('clear', 'End the format', function () { send('!format end', 'End ' + s.format.name + '?'); }, { sub: s.format.name }) : mgrTile('list', 'Start a format', function () { m.pick('format'); }, { sub: 'pick one' }),
        hh.on ? mgrTile('clear', 'Stop happy hour', function () { send('!hh off'); }, { cls: 'on', sub: hh.text || '' }) : mgrTile('clock', 'Happy hour', function () { send('!hh'); }, { sub: 'with your usual settings' }),
        s.countdown && s.countdown.running && s.countdown.left > 0 ? mgrTile('timer', '+1 min', function () { send('!soon +1'); }, { sub: 'Starting in ' + clock(s.countdown.left) })
          : mgrTile('timer', 'Starting soon', function () { m.pick('soon'); }, { sub: 'the countdown' }),
        s.vote ? mgrTile('vote', 'End the vote', function () { send('!vote end'); }, { cls: 'on', sub: s.vote.question }) : mgrTile('vote', 'Open a vote', function () { m.pick('vote'); }),
        g.running ? (g.status === 'locked' ? mgrTile('people', 'Pick a winner', function () { send('!giveaway pick', 'Draw a winner now?'); }, { sub: g.entrants + ' entrants' })
          : mgrTile('lock', 'Lock entries', function () { send('!giveaway lock'); }, { sub: g.entrants + ' entrants' })) : mgrTile('people', 'Start a giveaway', function () { m.pick('gw'); })])]
        : [el('p', { class: 'eldr-muted', text: 'You can see everything here; Eldritzh can give you control.' })], { icon: 'play' }));
      if (s.vote) nowL.appendChild(mgrPanel(s.vote.question, voteRows(s.vote), { icon: 'vote', meta: s.vote.ends ? 'ends in ' + dur(s.vote.ends - Date.now() / 1000) : '' }));
      nowL.appendChild(mgrPanel('Tonight\u2019s board', items.length ? boardRows(items, 8).concat(items.length > 8 ? [el('p', null, [el('a', { href: '#tonight', text: 'All ' + items.length, onclick: function (ev) { ev.preventDefault(); m.pick('tonight'); } })])] : []) : [el('p', { class: 'eldr-muted', text: 'Nothing open tonight.' })], { icon: 'book', meta: items.length ? String(items.length) : '' }));
      nowR.appendChild(mgrPanel('Sent from here', (d.ops || []).length ? d.ops.map(function (o) {
        return mgrRow([el('span', { class: 'mgr-grow' }, [el('code', { text: o.op }), el('span', { class: 'mgr-sub', text: o.by + (o.answer ? ' \u00b7 ' + o.answer : '') })]),
          el('span', { class: 'mgr-r' }, [mgrTag(o.done ? 'done' : o.taken ? 'running' : 'waiting', o.done ? 'ok' : 'warn')])]);
      }) : [el('p', { class: 'eldr-muted', text: 'Nothing yet.' })], { icon: 'history' }));
    }
    function drawFormat(d) {
      var s = d.state || {}, fs = s.formats || [];
      main.appendChild(mgrPanel('Tonight\u2019s format', [s.format ? el('p', null, [el('strong', { text: s.format.name }), el('span', { class: 'eldr-muted', text: s.format.started ? ' \u00b7 since ' + dur(Date.now() / 1000 - s.format.started) : '' })]) : el('p', { class: 'eldr-muted', text: 'No format running.' }),
        s.format && can() ? btn('End it', function () { send('!format end', 'End ' + s.format.name + '?'); }) : null], { icon: 'list' }));
      main.appendChild(mgrPanel('Start one', fs.length ? fs.map(function (f) {
        return mgrRow([el('span', { class: 'mgr-grow' }, [el('strong', { text: f.name }), el('span', { class: 'mgr-sub', text: f.id })]),
          el('span', { class: 'mgr-r' }, [s.format && s.format.id === f.id ? mgrTag('running', 'ok') : can() ? btn('Start', function () { send('!format start ' + f.id, 'Start ' + f.name + (s.format ? ' (ends ' + s.format.name + ')' : '') + '?'); }) : null])]);
      }) : [el('p', { class: 'eldr-muted', text: 'Streamer.bot hasn\u2019t sent the formats yet.' })], { icon: 'list' }));
    }
    function drawHH(d) {
      var hh = (d.state || {}).hh || {};
      main.appendChild(el('div', { class: 'mgr-stats' }, [mgrStat('Happy hour', hh.on ? 'On' : 'Off', hh.text || null, { cls: hh.on ? 'warn' : '' }), mgrStat('Minutes left', hh.on ? hh.minutesLeft : '\u2013'),
        mgrStat('Multiplier', hh.on ? '\u00d7' + (hh.multPct / 100) : '\u2013'), mgrStat('Discount', hh.on ? hh.discount + '%' : '\u2013'), mgrStat('Leading', hh.source || '\u2013')]));
      var mi = el('input', { type: 'number', min: '0', max: '600', value: '60', 'aria-label': 'Minutes', style: { width: '6em' } });
      var mu = el('input', { type: 'number', min: '1', max: '10', step: '0.5', value: '2', 'aria-label': 'Multiplier', style: { width: '5em' } });
      var di = el('input', { type: 'number', min: '0', max: '100', value: '50', 'aria-label': 'Discount', style: { width: '5em' } });
      main.appendChild(mgrPanel('Your happy hour', can() ? [el('p', { class: 'eldr-small eldr-muted', text: 'The same as !hh: its own layer beside a ritual\u2019s or a hype train\u2019s. 0 minutes = until you stop it.' }),
        el('div', { class: 'mgr-edit' }, [el('label', null, ['Minutes ', mi]), el('label', null, ['\u00d7 ', mu]), el('label', null, ['% off ', di]),
          btn('Start', function () { send('!hh ' + Math.round(+mi.value || 0) + ' ' + (+mu.value || 2) + ' ' + Math.round(+di.value || 0)); })]),
        el('div', { class: 'mgr-tiles', style: { marginTop: '10px' } }, [mgrTile('clear', 'Stop yours', function () { send('!hh off'); }), mgrTile('clear', 'Stop every happy hour', function () { send('!hh off all', 'End every happy hour, rituals and hype trains too?'); }, { cls: 'danger' })])]
        : [el('p', { class: 'eldr-muted', text: 'View only.' })], { icon: 'clock' }));
    }
    function drawVote(d) {
      var v = (d.state || {}).vote;
      if (v) main.appendChild(mgrPanel(v.question, voteRows(v).concat(can() ? [el('p', null, [btn('End it now', function () { send('!vote end'); }), ' ', btn('Call it off', function () { send('!vote cancel', 'Call the vote off?'); }, true)])] : []),
        { icon: 'vote', meta: v.ends ? 'ends in ' + dur(v.ends - Date.now() / 1000) : '' }));
      var q = el('input', { class: 'eldr-search', type: 'text', placeholder: 'A preset, or the question', 'aria-label': 'Question' });
      var o = el('textarea', { class: 'mod-file', rows: 4, placeholder: 'One answer a line (leave empty for a preset)', 'aria-label': 'Answers' });
      main.appendChild(mgrPanel('Open a vote', can() ? [el('p', { class: 'eldr-small eldr-muted', text: 'The same as !vote open: a preset\u2019s name, or a question with its answers. Chat votes with 1, 2, 3 \u2026; Discord gets buttons.' }),
        el('div', { class: 'mgr-tools' }, [q]), o, el('p', null, [btn('Open it', function () {
          var opts = (o.value || '').split('\n').map(function (x) { return x.trim().replace(/\|/g, '/'); }).filter(Boolean);
          var qq = (q.value || '').trim().replace(/\|/g, '/');
          if (!qq) { say('Give a preset or a question.', true); return; }
          if (opts.length === 1) { say('Give at least two answers, or none for a preset.', true); return; }
          send('!vote open ' + qq + (opts.length ? ' | ' + opts.join(' | ') : ''));
        })])] : [el('p', { class: 'eldr-muted', text: 'View only.' })], { icon: 'send' }));
    }
    function drawGW(d) {
      var g = d.giveaway || {};
      if (g.running || g.status) {
        main.appendChild(el('div', { class: 'mgr-stats' }, [mgrStat('Giveaway', g.name || '\u2013', g.status), mgrStat('Entrants', g.entrants), mgrStat('Tickets', g.tickets), mgrStat('Cost', g.cost, 'Madness a ticket' + (g.max ? ', ' + g.max + ' at most' : ''))]));
        main.appendChild(mgrPanel('Run it', can() ? [el('div', { class: 'mgr-tiles' }, [
          g.status === 'open' ? mgrTile('lock', 'Lock entries', function () { send('!giveaway lock'); }) : mgrTile('unlock', 'Reopen entries', function () { send('!giveaway unlock'); }),
          mgrTile('people', 'Pick a winner', function () { send('!giveaway pick', 'Draw a winner now?'); }, { sub: 'locks first if open' }),
          mgrTile('check', 'End it', function () { send('!giveaway end', 'Close the giveaway for good?'); }),
          mgrTile('clear', 'Cancel and refund', function () { send('!giveaway cancel', 'Cancel the giveaway and refund everyone?'); }, { cls: 'danger' })])].concat((g.winners || []).length ? [el('h3', { text: 'Winners' })].concat(g.winners.map(function (w) { return mgrRow([el('strong', { class: 'mgr-grow', text: w.name }), mgrTag(w.state, w.state === 'claimed' ? 'ok' : 'warn')]); })) : [])
          : [el('p', { class: 'eldr-muted', text: 'View only.' })], { icon: 'people' }));
      }
      if (!g.running && can()) {
        var nm = el('input', { type: 'text', placeholder: 'Prize name', 'aria-label': 'Prize name' }), tg = el('input', { type: 'text', placeholder: 'tag word', 'aria-label': 'Tag', style: { maxWidth: '9em' } });
        var co = el('input', { type: 'number', min: '1', value: '500', 'aria-label': 'Cost', style: { width: '7em' } }), mx = el('input', { type: 'number', min: '0', value: '10', 'aria-label': 'Most tickets', style: { width: '6em' } });
        main.appendChild(mgrPanel('Start a giveaway', [el('p', { class: 'eldr-small eldr-muted', text: 'The same as !giveaway "name" tag cost max: the tag is the word viewers type to enter; cost in Madness a ticket.' }),
          el('div', { class: 'mgr-edit' }, [nm, tg, el('label', null, ['Cost ', co]), el('label', null, ['Max ', mx]), btn('Start', function () {
            var n = (nm.value || '').replace(/"/g, '').trim(), t = (tg.value || '').toLowerCase().replace(/[^a-z0-9]/g, '');
            if (!n || !t) { say('Give the prize a name and a tag word.', true); return; }
            send('!giveaway "' + n + '" ' + t + ' ' + Math.max(1, Math.round(+co.value || 1)) + (+mx.value ? ' ' + Math.round(+mx.value) : ''), 'Start the giveaway "' + n + '"?');
          })])], { icon: 'send' }));
      }
      if (!g.running && !g.status && !can()) main.appendChild(empty('No giveaway running.'));
    }
    function drawTonight(d) {
      var items = (d.tonight || {}).items || [];
      main.appendChild(mgrPanel('Tonight\u2019s board', items.length ? boardRows(items) : [el('p', { class: 'eldr-muted', text: 'Nothing open tonight.' })], { icon: 'book', meta: items.length + ' open' }));
    }
    function drawAccess(d) {
      var login = el('input', { type: 'text', placeholder: 'Twitch name', 'aria-label': 'Twitch name' });
      var lvl = el('select', { 'aria-label': 'What they can do' }, [el('option', { value: 'view', text: 'View: sees everything' }), el('option', { value: 'control', text: 'Control: also uses the buttons' })]);
      main.appendChild(mgrPanel('Who gets in', [el('p', { class: 'eldr-small eldr-muted', text: 'You always have everything. Others sign in on the site with their Twitch (or an account linked to it).' })].concat(
        (d.access || []).length ? d.access.map(function (a) {
          return mgrRow([el('strong', { class: 'mgr-grow', text: a.login }), mgrTag(a.level === 'control' ? 'Control' : 'View', a.level === 'control' ? 'gold' : ''), el('span', { class: 'mgr-r' }, [
            btn(a.level === 'control' ? 'Make view only' : 'Give control', function () { act({ act: 'access', login: a.login, level: a.level === 'control' ? 'view' : 'control' }, 'Changed.'); }, true),
            btn('Remove', function () { act({ act: 'access', login: a.login, level: 'none' }, a.login + ' removed.'); }, true)])]);
        }) : [el('p', { class: 'eldr-muted', text: 'Only you, so far.' })]).concat([el('div', { class: 'mgr-edit' }, [login, lvl, btn('Add', function () { act({ act: 'access', login: login.value, level: lvl.value }, login.value + ' added.'); })])]), { icon: 'access' }));
    }
    function draw() {
      var d = st.data;
      if (!d) return;
      m.views(d.level === 'owner' ? VIEWS : VIEWS.slice(0, 7));
      status(d);
      var isNow = m.view === 'now';
      nowWrap.style.display = isNow ? '' : 'none'; main.style.display = isNow ? 'none' : '';
      main.innerHTML = '';
      if (isNow) { frames(d); drawNow(d); return; }
      ({ soon: drawSoon, format: drawFormat, hh: drawHH, vote: drawVote, gw: drawGW, tonight: drawTonight, access: drawAccess }[m.view] || drawTonight)(d);
    }
    function load() {
      return call('GET', '/web/stream').then(function (res) {
        if (!res.j.ok) { box.innerHTML = ''; box.appendChild(empty(res.j.error || 'Stream night can\u2019t be read right now.')); return; }
        var typing = m.view !== 'now' && document.activeElement && main.contains(document.activeElement) && /INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName);
        st.data = res.j; st.at = Date.now();
        if (typing) status(res.j); else draw();
      }).catch(function () { say('The forge can\u2019t be reached right now.', true); });
    }
    load();
    // 1.78.1 (29 Dec): every 15 s while live or counting down, once a minute otherwise
    st.timer = setInterval(function () {
      if (document.visibilityState === 'hidden' || !document.body.contains(m.root)) return;
      var s = (st.data && st.data.state) || {};
      if (s.live || (s.countdown && s.countdown.running) || Date.now() - (st.at || 0) >= 60000) load();
    }, 15000);
    return out;
  }

  function adventPage(ctx) {
    var api = ctx.site && ctx.site.staffApi ? String(ctx.site.staffApi).replace(/\/+$/, '') : '';
    var out = [head(ctx.opts, 'Calendar', 'The calendar', 'One door a day, opened by you alone: opening yours never opens it for anyone else. A missed day stays locked. The same doors as /advent in Discord.')];
    var box = el('div', null, [el('p', { class: 'eldr-muted', text: 'Loading\u2026' })]);
    out.push(box);
    if (!api) { box.innerHTML = ''; box.appendChild(empty('The calendar can\u2019t be read right now.')); return out; }
    var ICON = { opened: '\u2705', today: '\ud83c\udf81', live: '\ud83d\udcfa', later: '\ud83d\udd12', missed: '\u2716' };
    var WHAT = { opened: 'opened', today: 'open today', live: 'opens while the stream is live', later: 'opens later', missed: 'missed: locked' };
    function draw(o, note) {
      box.innerHTML = '';
      if (note) box.appendChild(el('p', { class: 'eldr-keymsg', text: note }));
      if (!o || !o.ok) { box.appendChild(empty('The calendar can\u2019t be read right now.')); return; }
      if (!o.calendars || !o.calendars.length) { box.appendChild(empty('No calendar is running right now.')); return; }
      o.calendars.forEach(function (c) {
        var grid = el('div', { class: 'eldr-advent' });
        c.list.forEach(function (d) {
          var can = o.signedIn && d.state === 'today';
          var b = el('button', { type: 'button', class: 'eldr-door ' + d.state + (d.bonus ? ' bonus' : ''), title: (d.name ? d.name + ' \u00b7 ' : '') + d.date + ' \u00b7 ' + (WHAT[d.state] || '') },
            [el('span', { class: 'eldr-door-n', text: d.bonus ? d.name : String(d.n) }), el('span', { class: 'eldr-door-i', text: ICON[d.state] || '' }),
              d.gift ? el('span', { class: 'eldr-door-g', text: d.gift }) : null]);
          b.disabled = !can;
          if (can) b.addEventListener('click', function () { openDoor(c.id, d.door, b); });
          grid.appendChild(b);
        });
        // 23 Dec: shop codes from your doors (only ever sent to you, signed in): copy and use at checkout on eldritzh.com
        var codes = [];
        c.list.forEach(function (d) {
          (d.codes || []).forEach(function (x) {
            var lab = d.bonus ? d.name : 'Door ' + d.n;
            if (x.state === 'ready' && x.code) {
              var btn = el('button', { type: 'button', class: 'eldr-btn', text: 'Copy' });
              btn.addEventListener('click', function () { copyText(x.code, btn); });
              codes.push(el('li', null, [el('span', { text: lab + ': ' + x.what }), el('code', { text: x.code }), btn]));
            } else {
              codes.push(el('li', null, [el('span', { text: lab + ': ' + x.what + (x.state === 'pending' ? ' (being made: look again in a minute)' : ' (the shop wouldn\u2019t make it: tell Dave)') })]));
            }
          });
        });
        if (c.list.some(function (d) { return (d.codes || []).some(function (x) { return x.state === 'pending'; }); }) && !box._again) {
          box._again = setTimeout(function () { box._again = null; load(); }, 20000);   // a code still being made: look again once
        }
        var codeBox = codes.length ? el('div', null, [el('h3', { text: 'Your shop codes' }),
          el('p', { class: 'eldr-small eldr-muted', text: 'One use each, at checkout on eldritzh.com. Only you can see them.' }), el('ul', { class: 'eldr-codes' }, codes)]) : null;
        box.appendChild(el('section', { class: 'eldr-card' }, [el('h2', { text: c.name }), c.intro ? el('p', { text: c.intro }) : null, grid, codeBox,
          el('p', { class: 'eldr-small eldr-muted', text: o.signedIn ? '\ud83c\udf81 open today \u00b7 \ud83d\udcfa opens while the stream is live \u00b7 \ud83d\udd12 later \u00b7 \u2716 missed'
            : 'Sign in at the top of the page (Twitch, YouTube or Discord) to open your doors.' })]));
      });
    }
    function copyText(text, btn) {
      function done() { var old = btn.textContent; btn.textContent = 'Copied'; setTimeout(function () { btn.textContent = old; }, 1400); }
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, function () {});
      else { var ta = el('textarea', { style: { position: 'fixed', opacity: '0' } }); ta.value = text; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); done(); } catch (e) {} document.body.removeChild(ta); }
    }
    function load(note) {
      var key = stored(RIFT_KEY);
      fetch(api + '/web/advent', { headers: key ? { 'X-Rift-Key': key } : {}, cache: 'no-store', credentials: 'omit' })
        .then(function (r) { return r.json(); }).then(function (o) { draw(o, note); })
        .catch(function () { draw(null); });
    }
    function openDoor(cal, door, btn) {
      btn.disabled = true;
      fetch(api + '/web/advent/open', { method: 'POST', headers: { 'X-Rift-Key': stored(RIFT_KEY) || '', 'Content-Type': 'application/json' },
        body: JSON.stringify({ calendar: cal, door: door, nonce: nonce() }), credentials: 'omit' })
        .then(function (r) { return r.json(); }).then(function (j) {
          if (j && j.calendars) draw({ ok: true, signedIn: true, calendars: j.calendars }, j.ok ? j.text + (j.codes ? ' ' + j.codes : '') : (j.error || 'That didn\u2019t work. Try again.'));
          else load((j && j.error) || 'That didn\u2019t work. Try again.');
        }).catch(function () { btn.disabled = false; load('That didn\u2019t work. Try again.'); });
    }
    load();
    return out;
  }
  function perksPage(ctx) {
    var api = ctx.site && ctx.site.staffApi ? String(ctx.site.staffApi).replace(/\/+$/, '') : '';
    var out = [head(ctx.opts, 'Perks', 'What members get', 'Every eldritzh.com membership and every sub tier gets something each week, and tier 2 and up a bit more. The numbers below are read from the live settings.')];
    var mine = el('section', { class: 'eldr-card', hidden: true }), tiers = el('div', null, [el('p', { class: 'eldr-muted', text: 'Loading…' })]);
    out.push(mine, tiers);
    if (!api) { tiers.innerHTML = ''; tiers.appendChild(empty('The perks can\u2019t be read right now.')); return out; }
    function gifts(p, b, be) {
      var w = [], m = [];
      if (p.weekPacts) w.push(p.weekPacts + ' Pact' + (p.weekPacts === 1 ? '' : 's'));
      if (p.weekShards) w.push(p.weekShards + ' sealed Rift Shard' + (p.weekShards === 1 ? '' : 's'));
      if (p.monthPacts) m.push(p.monthPacts + ' Pact' + (p.monthPacts === 1 ? '' : 's'));
      if (p.monthEldritch) m.push(p.monthEldritch + ' Eldritch Pact' + (p.monthEldritch === 1 ? '' : 's'));
      if (b) m.push(b + ' chosen Rift Shard' + (b === 1 ? '' : 's'));
      if (be) m.push(be + ' chosen Eldritch Rift Shard' + (be === 1 ? '' : 's'));
      return [w.join(' + ') || '\u2014', m.join(' + ') || '\u2014'];
    }
    function table(title, intro, rows, lead) {
      var t = el('table', { class: 'stack' }, [el('thead', null, el('tr', null, [el('th', { text: lead }), el('th', { text: 'Every week' }), el('th', { text: 'Every month' })]))]);
      var tb = el('tbody'); rows.forEach(function (r) { tb.appendChild(el('tr', null, [el('td', null, r[0]), el('td', { text: r[1] }), el('td', { text: r[2] })])); });
      t.appendChild(tb);
      return el('section', { class: 'eldr-card' }, [el('h2', { text: title }), intro ? el('p', { class: 'eldr-small eldr-muted', text: intro }) : null, t]);
    }
    fetch(api + '/web/perks', { cache: 'no-store', credentials: 'omit' }).then(function (r) { return r.json(); }).then(function (o) {
      tiers.innerHTML = '';
      if (!o || !o.ok) { tiers.appendChild(empty('The perks can\u2019t be read right now.')); return; }
      tiers.appendChild(table('eldritzh.com memberships', 'Paid every week by the forge, whether you come to a stream or not.', o.members.map(function (m) {
        var g = gifts(m.benison, o.boundOn ? m.bound : 0, o.boundOn ? m.boundEld : 0);
        return [[el('strong', { text: m.name }), el('span', { class: 'eldr-muted', text: ' \u00b7 ' + m.eur + ' EUR' })], g[0], g[1]];
      }), 'Tier'));
      tiers.appendChild(table('Twitch subs and YouTube members', 'Paid on the first stream day of the week you\u2019re here. Both a sub and a membership: the higher of the two, plus ' + o.stackShards + ' shard a week.', o.subs.map(function (m) {
        var g = gifts(m.benison, o.boundOn ? m.bound : 0, o.boundOn ? m.boundEld : 0);
        return [[el('strong', { text: m.name })], g[0], g[1]];
      }), 'Tier'));
      tiers.appendChild(el('section', { class: 'eldr-card' }, [el('h2', { text: 'And besides' }), el('ul', null, [
        el('li', { text: 'A chosen Rift Shard: the monthly chosen shards above are bound to the effect you pick, on Your shards or with !shard bind.' }),
        el('li', { text: 'Your own arrival greeting (tier 2 and up): the line that greets you when you first speak each stream, written or picked by you, here or with !greeting.' }),
        el('li', { text: 'The Delve: +' + o.nerveSub + ' Nerve at the start of every delve (+' + o.nerveTop + ' at the top tier), and the Sanitarium\u2019s cure ' + o.cureOff + '% cheaper.' }),
        el('li', { text: 'The Onyx Fair (members): +' + o.fairTickets + ' ticket for turning up, the booth ' + o.fairEarly + ' day early, and the members-only Name Lantern.' }),
        el('li', { text: 'On the site (members): save talents, pledge and vote for the Covenant, buy shards with Pacts.' })
      ])]));
    }).catch(function () { tiers.innerHTML = ''; tiers.appendChild(empty('The perks can\u2019t be read right now.')); });
    var key = stored(RIFT_KEY);
    if (key) fetch(api + '/web/perks/me', { headers: { 'X-Rift-Key': key }, cache: 'no-store', credentials: 'omit' }).then(function (r) { return r.json(); }).then(function (me) {
      if (!me || !me.ok) return;
      mine.hidden = false;
      var tn = ['no supporter tier yet', 'tier 1', 'tier 2', 'tier 3'][me.tier] || 'tier ' + me.tier;
      mine.appendChild(el('h2', { text: 'Yours' }));
      mine.appendChild(el('p', { text: 'You\u2019re at ' + tn + '.' + (me.chosen && (me.chosen.bound || me.chosen.boundEld) ? (me.chosen.given ? ' This month\u2019s chosen shard is in your satchel: bind it to an effect on Your shards.' : ' This month\u2019s chosen shard arrives within the hour.') : '') }));
      if (!me.canGreet) return;
      var box = el('textarea', { rows: 2, maxlength: String(me.greetMax || 150), placeholder: 'The deep bells toll: {user} walks among us.', class: 'eldr-search pk-greet' });
      box.value = me.greeting || '';
      var msg = el('p', { class: 'eldr-small eldr-muted', text: '{user} becomes your name. Up to ' + (me.greetMax || 150) + ' characters, no links. It shows on stream the first time you speak.' });
      function send(body, btn) {
        body.nonce = nonce(); btn.disabled = true;
        fetch(api + '/web/perks/greeting', { method: 'POST', headers: { 'X-Rift-Key': stored(RIFT_KEY) || '', 'Content-Type': 'application/json' }, body: JSON.stringify(body), credentials: 'omit' })
          .then(function (r) { return r.json(); }).then(function (j) {
            btn.disabled = false;
            msg.textContent = j && j.ok ? 'Saved. It takes effect within a minute or two (the stream side confirms it in chat).' : (j && j.error) || 'That didn\u2019t work. Try again.';
          }).catch(function () { btn.disabled = false; msg.textContent = 'That didn\u2019t work. Try again.'; });
      }
      var save = el('button', { type: 'button', class: 'eldr-btn', text: 'Save my greeting', onclick: function () { send({ text: box.value }, save); } });
      var rnd = el('button', { type: 'button', class: 'eldr-btn ghost', text: 'Back to a random one', onclick: function () { send({ random: true }, rnd); box.value = ''; } });
      mine.appendChild(el('h3', { text: 'Your arrival greeting' }));
      mine.appendChild(box); mine.appendChild(el('div', { class: 'eldr-row' }, [save, rnd])); mine.appendChild(msg);
    }).catch(function () {});
    return out;
  }
  var LK_COL = [
    [/(^|\.)twitch\.tv$/, '#9146FF', '#fff', 'Tw'], [/(^|\.)(youtube\.com|youtu\.be)$/, '#FF0033', '#fff', 'YT'],
    [/(^|\.)tiktok\.com$/, '#FE2C55', '#fff', 'TT'], [/(^|\.)(x\.com|twitter\.com)$/, '#e7e9ea', '#07080a', 'X'],
    [/(^|\.)instagram\.com$/, '#E1306C', '#fff', 'IG'], [/(^|\.)(facebook\.com|fb\.gg)$/, '#1877F2', '#fff', 'FB'],
    [/(^|\.)(discord\.gg|discord\.com)$/, '#5865F2', '#fff', 'DC'], [/(^|\.)ko-fi\.com$/, '#FF5E5B', '#fff', 'Ko'],
    [/(^|\.)fourthwall\.com$/, '#D4AF37', '#07080a', 'FW'], [/(^|\.)g-portal\.com$/, '#E5322D', '#fff', 'GP'],
    [/(^|\.)beacons\.ai$/, '#D4AF37', '#07080a', 'MK']];
  var LK_OWN = { book: ['#A78BFA', '#07080a', '📅'], aboutme: ['#A78BFA', '#07080a', 'Me'], voice: ['#A78BFA', '#07080a', 'Vo'], partners: ['#D4AF37', '#07080a', '✦'], charity: ['#52B788', '#07080a', '♥'],
    hub: ['#52B788', '#07080a', '⛧'], 'link-ledger': ['#52B788', '#07080a', '⛧'], 'link-member': ['#D4AF37', '#07080a', '★'], 'link-shop': ['#D4AF37', '#07080a', '◆'], investigator: ['#52B788', '#07080a', '⚲'] };
  function linksPage(ctx) {
    var all = (ctx.nav && ctx.nav.pages) || [], groups = [], by = {};
    function add(g, p) { if (!by[g]) { by[g] = []; groups.push(g); } by[g].push(p); }
    var ok = function (u) { return /^(\/(?!\/)|https:\/\/)/.test(u || ''); };
    all.forEach(function (p) { var m = /^links\s*:\s*(.+)$/i.exec(p && p.group || ''); if (m && p.label && ok(p.url)) add(m[1].trim(), p); });
    // the Work with me pages that have an address go first in that section (made at the end when nav.txt has none)
    var work = all.filter(function (p) { return p && /^work with me$/i.test(p.group || '') && p.label && (PREVIEW ? PAGES[p.page] : ok(p.url)); });
    if (work.length) { if (!by['Work with me']) { by['Work with me'] = []; groups.push('Work with me'); } by['Work with me'] = work.concat(by['Work with me']); }
    var out = [head(ctx.opts, 'Links', 'Find Eldritzh', 'Every place to watch, talk, support the stream and work with Dave.')];
    if (!groups.length) { out.push(empty('No links yet.')); return out; }
    groups.forEach(function (g) {
      var list = by[g];
      var refs = /referral/i.test(g);
      out.push(el('section', { class: 'eldr-card lk-sec' }, [el('h2', { text: g }),
        refs ? el('p', { class: 'eldr-small eldr-muted', text: 'Signing up through these supports the stream at no extra cost to you. Thank you!' }) : null,
        el('div', { class: 'lk-group' }, list.map(function (p) {
          var u = PREVIEW && !/^links/i.test(p.group || '') ? navHref(p) : p.url, host = '';
          try { host = new URL(u, location.href).hostname.toLowerCase(); } catch (e) { }
          var ext = /^https:\/\//.test(u) && !/(^|\.)eldritzh\.com$/.test(host);
          var c = LK_OWN[p.page] || (LK_COL.filter(function (x) { return x[0].test(host); })[0] || []).slice(1);
          var mark = c[2] || (p.label.replace(/[^A-Za-z]/g, '').slice(0, 2) || '•');
          var desc = /^work with me$/i.test(p.group || '') ? String(p.text || '').split(/[.;]/)[0] : p.text;
          return el('a', { class: 'lk', href: u, target: ext ? '_blank' : null, rel: ext ? (refs ? 'sponsored noopener' : 'noopener') : null,
            style: c[0] ? '--lk:' + c[0] + ';--lk-ink:' + c[1] : null }, [
            el('span', { class: 'lk-mark', 'aria-hidden': 'true', text: mark }),
            el('span', { class: 'lk-t' }, [el('strong', { text: p.label }), desc ? el('span', { class: 'eldr-small eldr-muted', text: desc }) : null]),
            el('span', { class: 'lk-go', 'aria-hidden': 'true', text: ext ? '↗' : '→' })]);
        }))]));
    });
    return out;
  }
  // 1.56.0 (23 Dec): bookings are open (Easy!Appointments): one address for every "Book a call", site.json bookingUrl or this
  function bookUrl(ctx) { var u = ctx && ctx.site && ctx.site.bookingUrl; return /^https:\/\//i.test(u || '') ? u : 'https://book.eldritzh.com'; }
  function bookLink(ctx, text) { return el('a', { href: bookUrl(ctx), target: '_blank', rel: 'noopener', text: text || 'book a call' }); }
  function aboutMe(ctx) {
    var api = ctx.site && ctx.site.staffApi;
    if (!api) return Promise.resolve([empty('This page is not set up yet.')]);
    var base = api.replace(/\/+$/, ''), key = stored(STAFF_KEY);
    var root = el('div', { class: 'vo ab-me' }), pj = null;
    function media(u) { return /^\/web\/voice\/media\//.test(u || '') ? base + u : u; }
    function href(u) { return /^\/pages\//.test(u || '') && PREVIEW ? '?page=' + u.replace(/^\/pages\//, '').replace(/#.*$/, '') : u; }
    function ext(u) { return /^https?:\/\//i.test(u || ''); }
    function loadAll() {
      return Promise.all([
        fetch(base + '/web/about', { headers: staffHdr(), cache: 'no-store', credentials: 'omit' }).then(function (r) { return r.json(); }),
        load('partners.json').catch(function () { return null; })]);
    }
    function show(d) {
      root.innerHTML = '';
      if (!d || !d.ok) { root.appendChild(empty('This page could not be loaded right now.')); return; }
      if (!d.published && !d.admin) {
        root.appendChild(el('section', { class: 'eldr-card vo-soon' }, [el('h2', { text: 'About Eldritzh' }),
          el('p', { class: 'eldr-muted', text: 'This page opens soon. Until then, reach me at dave@eldritzh.com.' })]));
        return;
      }
      if (d.admin) {
        root.appendChild(el('div', { class: 'eldr-staffbar' }, [
          el('span', { text: d.published ? 'You can edit this page (only your key sees the button).' : 'Preview: only your key sees this page until you tick "Published".' }),
          el('button', { class: 'eldr-btn', type: 'button', text: 'Edit page', onclick: function () { edit(d); } })]));
      }
      page(d).forEach(function (n) { if (n) root.appendChild(n); });
    }
    function cta(d) {
      var c = d.contact || {}, kit = (d.pages || []).filter(function (p) { return /media ?kit/i.test(p.label); })[0], kids = [];
      kids.push(el('a', { class: 'eldr-btn', href: bookUrl(ctx), target: '_blank', rel: 'noopener', text: 'Book a call' }));   // 1.56.0
      if (c.email) kids.push(el('a', { class: 'eldr-btn ghost', href: 'mailto:' + c.email, text: 'Work with me' }));
      if (kit) kids.push(el('a', { class: 'eldr-btn ghost', href: href(kit.url), target: ext(kit.url) ? '_blank' : null, rel: ext(kit.url) ? 'noopener' : null, text: kit.label }));
      return kids.length ? el('div', { class: 'vo-cta' }, kids) : null;
    }
    function sec(title, kids, cls) { return el('section', { class: 'eldr-card vo-sec' + (cls ? ' ' + cls : '') }, [el('h2', { text: title })].concat(kids)); }
    function page(d) {
      var out = [], who = [d.name, d.handle].filter(Boolean).join(' · ');
      out.push(el('section', { class: 'eldr-card vo-hero' }, [
        d.photo ? el('img', { class: 'vo-photo', src: media(d.photo), alt: who, loading: 'lazy' }) : null,
        el('div', { class: 'vo-id' }, [
          d.title ? el('div', { class: 'eldr-small eldr-muted', text: d.title }) : null,
          el('h1', { text: who || 'About' }),
          d.tagline ? el('p', { class: 'vo-tag', text: d.tagline }) : null,
          (d.facts || []).length ? el('dl', { class: 'ab-facts' }, d.facts.map(function (f) { return el('div', null, [el('dt', { text: f.label }), el('dd', { text: f.value })]); })) : null,
          cta(d)])]));
      if (d.intro) out.push(sec('About me', d.intro.split(/\n\s*\n/).map(function (p) { return el('p', { text: p.trim() }); })));
      if ((d.pages || []).length) out.push(sec('Find me here', [el('div', { class: 'eldr-grid ab-pages' }, d.pages.map(function (p) {
        return el('a', { class: 'ab-page', href: href(p.url), target: ext(p.url) ? '_blank' : null, rel: ext(p.url) ? 'noopener' : null }, [
          el('strong', { text: p.label + (ext(p.url) ? ' ↗' : ' →') }), p.text ? el('span', { class: 'eldr-small eldr-muted', text: p.text }) : null]);
      }))]));
      var parts = pj ? (pj.partners || []).filter(function (p) { return !isCause(p); }).concat(pj.past || []) : [];
      var seen = {}; parts = parts.filter(function (p) { var k = String(p.name || '').toLowerCase(); if (!k || seen[k]) return false; seen[k] = 1; return true; });
      if (d.showWorked && parts.length) out.push(sec('Worked with', [
        el('p', { class: 'eldr-small eldr-muted', text: 'Studios, publishers and brands I\'ve worked with, now and before.' }),
        el('div', { class: 'eldr-grid ab-worked' }, parts.map(function (p) {
          var u = logoUrl(p.logo), sub = p.note || (p.partners || []).map(function (m) { return m.name; }).filter(Boolean).join(', ');
          var kids = [u ? el('div', { class: 'pt-plate' }, logoImg(u, p.name + ' logo')) : null, el('strong', { text: p.name }),
            sub ? el('span', { class: 'eldr-small eldr-muted', text: sub }) : null];
          return /^https?:\/\//i.test(p.link || '') ? el('a', { class: 'pt ab-co', href: p.link, target: '_blank', rel: 'noopener' }, kids) : el('div', { class: 'pt ab-co' }, kids);
        })),
        el('p', { class: 'eldr-small' }, [el('a', { href: href('/pages/partners'), text: 'The stream\'s partners now →' })])]));
      var causes = pj ? (pj.partners || []).filter(isCause).concat(pj.causes || []) : [];
      if (d.showCauses && causes.length) out.push(sec('Causes we\'ve raised for', [
        el('ul', { class: 'ab-causes' }, causes.map(function (c) {
          var r = c.charity ? c.charity.raised : (c.raisedMinor > 0 ? c.raised : c.raisedText || '');
          return el('li', null, [el('strong', { text: c.name }), c.note ? ' · ' + c.note : '', r ? el('span', { class: 'eldr-muted', text: ' · ' + r + ' raised' }) : null]);
        })),
        el('p', { class: 'eldr-small' }, [el('a', { href: href('/pages/charity'), text: 'Every cause, with its fundraiser →' })])]));
      if ((d.interests || []).length || (d.community || []).length) out.push(sec('Beyond the stream', [
        (d.interests || []).length ? el('div', null, [el('h3', { text: 'Things I love' }), el('div', { class: 'vo-chips' }, d.interests.map(function (x) { return el('span', { class: 'eldr-chip', text: x }); }))]) : null,
        (d.community || []).length ? el('div', null, [el('h3', { text: 'Communities I help run' }), el('ul', null, d.community.map(function (x) { return el('li', { text: x }); }))]) : null]));
      var c = d.contact || {};
      out.push(el('section', { class: 'eldr-card vo-sec vo-end' }, [el('h2', { text: 'Let\'s work together' }),
        c.text ? el('p', { text: c.text }) : null,
        c.email ? el('p', null, ['Business inquiries: ', el('a', { href: 'mailto:' + c.email, text: c.email })]) : null,
        cta(d),
        (d.links || []).length ? el('div', { class: 'vo-chips ab-links' }, d.links.map(function (l) { return el('a', { class: 'eldr-chip', href: href(l.url), target: ext(l.url) ? '_blank' : null, rel: ext(l.url) ? 'noopener' : null, text: l.label }); })) : null]));
      return out;
    }
    // ---------------------------------------------------------------- the editor (Dave's key only)
    function edit(d) {
      var w = JSON.parse(JSON.stringify(d)), note = el('p', { class: 'eldr-keymsg' });
      ['ok', 'admin', 'updated'].forEach(function (k) { delete w[k]; });
      w.contact = w.contact || {};
      ['facts', 'interests', 'community', 'pages', 'links'].forEach(function (k) { w[k] = w[k] || []; });
      function input(obj, k, label, opt) {
        opt = opt || {};
        var i = el(opt.area ? 'textarea' : 'input', { class: 'eldr-search', placeholder: opt.ph || '', rows: opt.area ? (opt.rows || 5) : null });
        i.value = obj[k] == null ? '' : (opt.lines ? (obj[k] || []).join('\n') : obj[k]);
        i.addEventListener('input', function () { obj[k] = opt.lines ? i.value.split('\n').map(function (s) { return s.trim(); }).filter(Boolean) : i.value; });
        var row = [el('span', { class: 'vo-lab', text: label }), i];
        if (opt.upload) row.push(upBtn(opt.upload, function (url) { obj[k] = url; i.value = url; }));
        return el('label', { class: 'vo-field' }, row);
      }
      function check(obj, k, label) {
        var c = el('input', { type: 'checkbox' }); c.checked = obj[k] !== false;
        c.addEventListener('change', function () { obj[k] = c.checked; });
        return el('label', { class: 'vo-pub' }, [c, ' ' + label]);
      }
      function upBtn(accept, done) {
        var f = el('input', { type: 'file', accept: accept, style: { display: 'none' } });
        var b = el('button', { class: 'eldr-chip', type: 'button', text: 'Upload…', onclick: function () { f.click(); } });
        f.addEventListener('change', function () {
          var file = f.files && f.files[0]; if (!file) return;
          b.disabled = true; b.textContent = 'Uploading…';
          fetch(base + '/web/voice/upload?name=' + encodeURIComponent(file.name), { method: 'POST', headers: staffHdr(), body: file, credentials: 'omit' })
            .then(function (r) { return r.json(); })
            .then(function (j) { b.disabled = false; b.textContent = 'Upload…'; if (!j.ok) { note.textContent = j.error || 'Upload failed.'; return; } done(j.url); note.textContent = 'Uploaded. Remember to Save.'; })
            .catch(function () { b.disabled = false; b.textContent = 'Upload…'; note.textContent = 'Upload failed.'; });
        });
        return el('span', null, [b, f]);
      }
      function list(arr, fields, title, blank) {
        var box = el('div', { class: 'vo-list' });
        function draw() {
          box.innerHTML = '';
          arr.forEach(function (it, i) {
            var row = el('div', { class: 'vo-item' }, fields.map(function (f) { return input(it, f.k, f.label, f); }));
            row.appendChild(el('div', { class: 'vo-itembtns' }, [
              i > 0 ? el('button', { class: 'eldr-chip', type: 'button', text: '↑', title: 'Move up', onclick: function () { arr.splice(i - 1, 0, arr.splice(i, 1)[0]); draw(); } }) : null,
              el('button', { class: 'eldr-chip', type: 'button', text: 'Remove', onclick: function () { arr.splice(i, 1); draw(); } })]));
            box.appendChild(row);
          });
          box.appendChild(el('button', { class: 'eldr-chip', type: 'button', text: '+ Add', onclick: function () { arr.push(JSON.parse(JSON.stringify(blank))); draw(); } }));
        }
        draw();
        return el('details', { class: 'eldr-about', open: true }, [el('summary', null, el('span', { class: 't', text: title })), el('div', { class: 'ab' }, box)]);
      }
      var pub = el('input', { type: 'checkbox' }); pub.checked = !!w.published;
      pub.addEventListener('change', function () { w.published = pub.checked; });
      var save = el('button', { class: 'eldr-btn', type: 'button', text: 'Save', onclick: function () {
        save.disabled = true; note.textContent = 'Saving…';
        fetch(base + '/web/about', { method: 'POST', headers: staffHdr({ 'Content-Type': 'application/json' }), body: JSON.stringify({ data: w }), credentials: 'omit' })
          .then(function (r) { return r.json(); })
          .then(function (j) { save.disabled = false; if (!j.ok) { note.textContent = j.error || 'Not saved.'; return; } show(j); window.scrollTo(0, 0); })
          .catch(function () { save.disabled = false; note.textContent = 'Not saved: the forge didn\'t answer.'; });
      } });
      root.innerHTML = '';
      root.appendChild(el('section', { class: 'eldr-card vo-edit' }, [
        el('div', { class: 'eldr-row' }, [el('h2', { text: 'Edit the About page' }), el('label', { class: 'vo-pub' }, [pub, ' Published (everyone can see it)'])]),
        el('p', { class: 'eldr-small eldr-muted', text: 'Plain text only. Links start with https://, or /pages/<name> for a page on eldritzh.com. "Worked with" and "Causes" come from the Partners and Charity pages by themselves.' }),
        input(w, 'name', 'Name'), input(w, 'handle', 'Also known as'), input(w, 'title', 'Title', { ph: 'Content creator · voice actor' }),
        input(w, 'tagline', 'Tagline'), input(w, 'photo', 'Photo', { ph: 'https://… or upload', upload: 'image/jpeg,image/png,image/webp' }),
        list(w.facts, [{ k: 'label', label: 'Label', ph: 'Based in' }, { k: 'value', label: 'Value', ph: 'Sweden' }], 'Quick facts', { label: '', value: '' }),
        input(w, 'intro', 'About me (blank line = new paragraph)', { area: true, rows: 8 }),
        list(w.pages, [{ k: 'label', label: 'Label' }, { k: 'url', label: 'Link', ph: '/pages/voice or https://…' }, { k: 'text', label: 'One line' }], 'Find me here (pages)', { label: '', url: '', text: '' }),
        check(w, 'showWorked', 'Show "Worked with" (from the Partners page)'), check(w, 'showCauses', 'Show "Causes" (from the Charity page)'),
        input(w, 'interests', 'Things I love (one a line)', { area: true, rows: 5, lines: true }),
        input(w, 'community', 'Communities I help run (one a line)', { area: true, rows: 3, lines: true }),
        input(w.contact, 'email', 'Business email'), input(w.contact, 'text', 'Contact line', { area: true, rows: 2 }),
        list(w.links, [{ k: 'label', label: 'Label' }, { k: 'url', label: 'Link', ph: 'https://…' }], 'Links', { label: '', url: '' }),
        el('div', { class: 'eldr-keyrow' }, [save, el('button', { class: 'eldr-chip', type: 'button', text: 'Cancel', onclick: function () { show(d); } })]), note]));
    }
    return loadAll().then(function (r) { pj = r[1]; show(r[0]); return [root]; }).catch(function () { return [empty('This page could not be loaded right now.')]; });
  }

  // ======================================================================= 1.64.0 (25 Dec): the media kit
  // Content from the forge (GET /web/mediakit, mediakit.py), edited right here with Dave's key like the About page.
  // Twitch followers and YouTube subscribers come from the forge itself; the rest Dave types with the date it was true.
  // The rates card shows example prices, every one "negotiable" (Dave: example prices, explicitly negotiable).
  var MK_NAMES = { twitch: 'Twitch', youtube: 'YouTube', instagram: 'Instagram', tiktok: 'TikTok', facebook: 'Facebook', x: 'X', discord: 'Discord', other: 'Other' };
  function mkStyles() {
    if (document.getElementById('eldr-mk-style')) return;
    var st = document.createElement('style'); st.id = 'eldr-mk-style';
    st.textContent = [
      '.eldr-site .mk-plats{display:grid;grid-template-columns:repeat(auto-fill,minmax(190px,1fr));gap:12px}',
      '.eldr-site .mk-plat{border:1px solid rgba(255,255,255,.12);border-radius:12px;padding:14px}',
      '.eldr-site .mk-big{font-size:2rem;font-family:Cinzel,serif;line-height:1.1}',
      '.eldr-site .mk-stat{display:flex;justify-content:space-between;gap:8px;font-size:.9rem;border-top:1px solid rgba(255,255,255,.08);padding-top:4px;margin-top:4px}',
      '.eldr-site .mk-total{font-size:1.1rem;margin-top:6px}',
      '.eldr-site .mk-rates{width:100%;border-collapse:collapse}',
      '.eldr-site .mk-rates td{padding:8px 6px;border-top:1px solid rgba(255,255,255,.1)}',
      '.eldr-site .mk-rates td.p{text-align:right;white-space:nowrap;font-weight:600}',
      '.eldr-site .mk-neg{font-size:.75rem;opacity:.75;font-weight:400;margin-left:6px}',
      '@media print{body *{visibility:hidden}.eldr-site.mk-print,.eldr-site.mk-print *{visibility:visible}.eldr-site.mk-print{position:absolute;left:0;top:0;width:100%;color:#111;background:#fff}' +
        '.eldr-site.mk-print .eldr-card{background:#fff!important;border:1px solid #ccc!important;box-shadow:none!important;break-inside:avoid;margin:6px 0;padding:10px}' +
        '.eldr-site.mk-print .eldr-staffbar,.eldr-site.mk-print .mk-noprint,.eldr-site.mk-print .eldr-index,.eldr-site.mk-print .eldr-tentacles{display:none!important}' +
        '.eldr-site.mk-print a{color:#111!important;text-decoration:none}.eldr-site.mk-print .mk-plat{border-color:#ccc}}'
    ].join('\n');
    document.head.appendChild(st);
  }
  function mediaKit(ctx) {
    var api = ctx.site && ctx.site.staffApi;
    if (!api) return Promise.resolve([empty('The media kit is not set up yet.')]);
    mkStyles();
    var base = api.replace(/\/+$/, ''), key = stored(STAFF_KEY);
    var root = el('div', { class: 'vo mk' }), pj = null;
    if (ctx.root) ctx.root.classList.add('mk-print');
    function media(u) { return /^\/web\/voice\/media\//.test(u || '') ? base + u : u; }
    function n(v) { return Number(v || 0).toLocaleString('en-US'); }
    function short(v) { v = Number(v || 0); return v >= 10000 ? (Math.round(v / 100) / 10) + 'k' : n(v); }
    function sec(title, kids, cls) { return el('section', { class: 'eldr-card vo-sec' + (cls ? ' ' + cls : '') }, [el('h2', { text: title })].concat(kids)); }
    function loadAll() {
      return Promise.all([
        fetch(base + '/web/mediakit', { headers: staffHdr(), cache: 'no-store', credentials: 'omit' }).then(function (r) { return r.json(); }),
        load('partners.json').catch(function () { return null; })]);
    }
    function flash(t) { root.insertBefore(el('p', { class: 'eldr-keymsg', text: t }), root.firstChild); }
    function show(d) {
      root.innerHTML = '';
      if (!d || !d.ok) { root.appendChild(empty('The media kit could not be loaded right now.')); return; }
      if (!d.published && !d.admin) {
        root.appendChild(el('section', { class: 'eldr-card vo-soon' }, [el('h2', { text: 'Media kit' }),
          el('p', { class: 'eldr-muted', text: 'The media kit opens soon. Until then, reach me at dave@eldritzh.com.' })]));
        return;
      }
      if (d.admin) root.appendChild(el('div', { class: 'eldr-staffbar' }, [
        el('span', { text: d.published ? 'You can edit the kit (only your key sees the button).' : 'Preview: only your key sees the kit until you tick "Published".' }),
        el('button', { class: 'eldr-btn', type: 'button', text: 'Edit kit', onclick: function () { edit(d); } })]));
      page(d).forEach(function (x) { if (x) root.appendChild(x); });
    }
    function page(d) {
      var out = [], c = d.contact || {};
      out.push(el('section', { class: 'eldr-card vo-hero' }, [
        d.photo ? el('img', { class: 'vo-photo', src: media(d.photo), alt: d.name, loading: 'lazy' }) : null,
        el('div', { class: 'vo-id' }, [
          d.category ? el('div', { class: 'eldr-small eldr-muted', text: d.category }) : null,
          el('h1', { text: d.name || 'Media kit' }),
          d.tagline ? el('p', { class: 'vo-tag', text: d.tagline }) : null,
          d.total ? (function () { var on = (d.platforms || []).filter(function (p) { return p.followers > 0; });
            return el('div', { class: 'mk-total' }, [el('strong', { text: short(d.total) }), on.length === 1 ? ' followers on ' + (MK_NAMES[on[0].platform] || on[0].platform) : ' followers across ' + on.length + ' platforms']); })() : null,
          el('div', { class: 'vo-cta mk-noprint' }, [
            c.email ? el('a', { class: 'eldr-btn', href: 'mailto:' + c.email, text: 'Work with me' }) : null, ' ',
            el('a', { class: 'eldr-btn ghost', href: bookUrl(ctx), target: '_blank', rel: 'noopener', text: 'Book a call' }), ' ',
            el('button', { class: 'eldr-btn ghost', type: 'button', text: 'Save as PDF', onclick: function () { window.print(); } })])])]));
      if (d.about) out.push(sec('About', d.about.split(/\n\s*\n/).map(function (p) { return el('p', { text: p.trim() }); }).concat([
        el('dl', { class: 'ab-facts' }, [d.schedule ? el('div', null, [el('dt', { text: 'Live' }), el('dd', { text: d.schedule })]) : null,
          d.languages ? el('div', null, [el('dt', { text: 'Languages' }), el('dd', { text: d.languages })]) : null,
          (d.games || []).length ? el('div', null, [el('dt', { text: 'Plays' }), el('dd', { text: d.games.join(' · ') })]) : null])])));
      var plats = (d.platforms || []).filter(function (p) { return p.followers > 0 || (p.stats || []).some(function (s) { return s.value; }); });
      if (plats.length) out.push(sec('Platforms', [el('div', { class: 'mk-plats' }, plats.map(function (p) {
        var stats = (p.stats || []).filter(function (s) { return s.value; });
        return el('div', { class: 'mk-plat' }, [
          el('div', { class: 'eldr-small eldr-muted' }, [p.url ? el('a', { href: p.url, target: '_blank', rel: 'noopener', text: MK_NAMES[p.platform] || p.platform }) : (MK_NAMES[p.platform] || p.platform)]),
          p.followers ? el('div', { class: 'mk-big', text: short(p.followers) }) : null,
          p.followers ? el('div', { class: 'eldr-small eldr-muted', text: (p.platform === 'youtube' ? 'subscribers' : 'followers') + (p.asOf ? ' · ' + (p.live ? 'updated ' : 'as of ') + p.asOf : '') }) : null
        ].concat(stats.map(function (s) { return el('div', { class: 'mk-stat' }, [el('span', { text: s.label }), el('strong', { text: s.value })]); })));
      }))]));
      var sn = d.streamNumbers || {}, s30 = sn['30'], s90 = sn['90'];
      if (s30 || s90) {
        var rows = [['chatPerHour', 'Chat messages per hour', n], ['chatters', 'People who chat, per stream', n],
          ['viewers', 'People here, per stream', n], ['avgStayMin', 'Average stay', function (v) { return v + ' min'; }],
          ['medianStayMin', 'Median stay', function (v) { return v + ' min'; }], ['stay30Pct', 'Stay 30 minutes or more', function (v) { return v + '%'; }],
          ['returningPct', 'Returning viewers', function (v) { return v + '%'; }], ['newFaces', 'New faces, per stream', n],
          ['follows', 'Follows, per stream', function (v) { return String(v); }]]
          .filter(function (r) { return (s30 && s30[r[0]] != null) || (s90 && s90[r[0]] != null); });
        if (rows.length) out.push(sec('On stream', [
          el('table', { class: 'mk-rates' }, [el('tr', null, [el('td', null, ''), el('td', { class: 'p', text: '30 days' }), el('td', { class: 'p', text: '90 days' })])].concat(rows.map(function (r) {
            return el('tr', null, [el('td', { text: r[1] }), el('td', { class: 'p', text: s30 && s30[r[0]] != null ? r[2](s30[r[0]]) : '–' }), el('td', { class: 'p', text: s90 && s90[r[0]] != null ? r[2](s90[r[0]]) : '–' })]);
          }))),
          el('p', { class: 'eldr-small eldr-muted', text: 'Averages per stream, counted live on stream' + (s30 && s30.streams ? ' (' + s30.streams + ' streams, ' + s30.hours + ' hours in the last 30 days)' : '') + '. Counts only: nobody is named.' })]));
      }
      var an = d.archiveNumbers || {}, a30 = an['30'], a90 = an['90'];
      if (a30 || a90) {
        var arows = [['avgViewers', 'Average viewers', String], ['peak', 'Peak viewers', String], ['hoursWatched', 'Hours watched', n],
          ['hoursLive', 'Hours on the air', n], ['chatPerHour', 'Chat messages per hour', String], ['chatters', 'People who chatted', n],
          ['newFollowers', 'New followers', function (v) { return v == null ? '–' : String(v); }]];
        out.push(sec('The Archive, our 24/7 channel', [
          el('table', { class: 'mk-rates' }, [el('tr', null, [el('td', null, ''), el('td', { class: 'p', text: '30 days' }), el('td', { class: 'p', text: '90 days' })])].concat(arows.map(function (r) {
            return el('tr', null, [el('td', { text: r[1] }), el('td', { class: 'p', text: a30 && a30[r[0]] != null ? r[2](a30[r[0]]) : '–' }), el('td', { class: 'p', text: a90 && a90[r[0]] != null ? r[2](a90[r[0]]) : '–' })]);
          }))),
          el('p', { class: 'eldr-small eldr-muted', text: 'Reruns of past streams, around the clock. Counted by the channel itself. Counts only: nobody is named.' + (d.admin && !(d.auto || {}).archive ? ' (Only you see this card: tick it in the editor to show it.)' : '') })]));
      }
      if ((d.audience || []).length) out.push(sec('Audience', [el('dl', { class: 'ab-facts' }, d.audience.map(function (a) { return el('div', null, [el('dt', { text: a.label }), el('dd', { text: a.value })]); })),
        d.audienceAsOf ? el('p', { class: 'eldr-small eldr-muted', text: 'As of ' + d.audienceAsOf + '.' }) : null]));
      if ((d.available || []).length || (d.shows || []).length) out.push(sec('Working together', [
        (d.available || []).length ? el('div', null, [el('h3', { text: 'Available for' }), el('div', { class: 'vo-chips' }, d.available.map(function (x) { return el('span', { class: 'eldr-chip', text: x }); }))]) : null,
        (d.shows || []).length ? el('div', null, [el('h3', { text: 'How partners are shown' }), el('ul', null, d.shows.map(function (x) { return el('li', { text: x }); }))]) : null]));
      if (d.showRates !== false && (d.rates || []).length) out.push(sec(d.ratesTitle || 'Example rates, open to discussion', [
        d.ratesNote ? el('p', { class: 'eldr-small eldr-muted', text: d.ratesNote }) : null,
        el('table', { class: 'mk-rates' }, d.rates.map(function (r) {
          return el('tr', null, [el('td', null, [el('strong', { text: r.label }), r.unit ? el('span', { class: 'eldr-small eldr-muted', text: ' · ' + r.unit }) : null]),
            el('td', { class: 'p' }, [r.price ? r.price + ' ' + (d.currency || 'USD') : 'Ask', el('span', { class: 'mk-neg', text: 'negotiable' })])]);
        }))], 'mk-rate'));
      var parts = pj ? (pj.partners || []).filter(function (p) { return !isCause(p); }).concat(pj.past || []) : [];
      var seen = {}; parts = parts.filter(function (p) { var k = String(p.name || '').toLowerCase(); if (!k || seen[k]) return false; seen[k] = 1; return true; });
      if (d.showWorked && parts.length) out.push(sec('Worked with', [el('div', { class: 'eldr-grid ab-worked' }, parts.map(function (p) {
        var u = logoUrl(p.logo);
        return el('div', { class: 'pt ab-co' }, [u ? el('div', { class: 'pt-plate' }, logoImg(u, p.name + ' logo')) : null, el('strong', { text: p.name })]);
      }))]));
      var causes = pj ? (pj.partners || []).filter(isCause).concat(pj.causes || []) : [];
      if (d.showCauses && causes.length) out.push(sec('Causes we\'ve raised for', [el('ul', { class: 'ab-causes' }, causes.map(function (x) {
        var r = x.charity ? x.charity.raised : (x.raisedMinor > 0 ? x.raised : x.raisedText || '');
        return el('li', null, [el('strong', { text: x.name }), r ? el('span', { class: 'eldr-muted', text: ' · ' + r + ' raised' }) : null]);
      }))]));
      out.push(el('section', { class: 'eldr-card vo-sec vo-end' }, [el('h2', { text: 'Let\'s work together' }),
        c.text ? el('p', { text: c.text }) : null,
        c.email ? el('p', null, ['Business inquiries: ', el('a', { href: 'mailto:' + c.email, text: c.email })]) : null]));
      return out;
    }
    // ---------------------------------------------------------------- the editor (Dave's key only)
    function edit(d) {
      var w = JSON.parse(JSON.stringify(d)), note = el('p', { class: 'eldr-keymsg' });
      ['ok', 'admin', 'updated', 'total', 'streamNumbers', 'archiveNumbers'].forEach(function (k) { delete w[k]; });
      w.auto = w.auto || { chat: true, viewers: true, stay: true, returning: false, follows: false, archive: false };
      (w.platforms || []).forEach(function (p) { delete p.live; });
      w.contact = w.contact || {};
      ['games', 'platforms', 'audience', 'shows', 'available', 'rates'].forEach(function (k) { w[k] = w[k] || []; });
      function input(obj, k, label, opt) {
        opt = opt || {};
        var i = el(opt.area ? 'textarea' : 'input', { class: 'eldr-search', placeholder: opt.ph || '', rows: opt.area ? (opt.rows || 4) : null });
        i.value = obj[k] == null ? '' : (opt.lines ? (obj[k] || []).join('\n') : obj[k]);
        i.addEventListener('input', function () { obj[k] = opt.lines ? i.value.split('\n').map(function (x) { return x.trim(); }).filter(Boolean) : i.value; });
        return el('label', { class: 'vo-field' }, [el('span', { class: 'vo-lab', text: label }), i]);
      }
      function check(obj, k, label) {
        var c = el('input', { type: 'checkbox' }); c.checked = obj[k] !== false;
        c.addEventListener('change', function () { obj[k] = c.checked; });
        return el('label', { class: 'vo-pub' }, [c, ' ' + label]);
      }
      function list(arr, fields, title, blank) {
        var box = el('div', { class: 'vo-list' });
        function draw() {
          box.innerHTML = '';
          arr.forEach(function (it, i) {
            var row = el('div', { class: 'vo-item' }, fields.map(function (f) { return f.sub ? list(it[f.k] = it[f.k] || [], f.sub, f.label, f.blank) : input(it, f.k, f.label, f); }));
            row.appendChild(el('div', { class: 'vo-itembtns' }, [
              i > 0 ? el('button', { class: 'eldr-chip', type: 'button', text: '↑', onclick: function () { arr.splice(i - 1, 0, arr.splice(i, 1)[0]); draw(); } }) : null,
              el('button', { class: 'eldr-chip', type: 'button', text: 'Remove', onclick: function () { arr.splice(i, 1); draw(); } })]));
            box.appendChild(row);
          });
          box.appendChild(el('button', { class: 'eldr-chip', type: 'button', text: '+ Add', onclick: function () { arr.push(JSON.parse(JSON.stringify(blank))); draw(); } }));
        }
        draw();
        return el('details', { class: 'eldr-about', open: true }, [el('summary', null, el('span', { class: 't', text: title })), el('div', { class: 'ab' }, box)]);
      }
      var pub = el('input', { type: 'checkbox' }); pub.checked = !!w.published;
      pub.addEventListener('change', function () { w.published = pub.checked; });
      var save = el('button', { class: 'eldr-btn', type: 'button', text: 'Save', onclick: function () {
        save.disabled = true; note.textContent = 'Saving…';
        (w.platforms || []).forEach(function (p) { p.followers = Number(String(p.followers || 0).replace(/[^\d]/g, '')) || 0; });
        fetch(base + '/web/mediakit', { method: 'POST', headers: staffHdr({ 'Content-Type': 'application/json' }), body: JSON.stringify({ data: w }), credentials: 'omit' })
          .then(function (r) { return r.json(); })
          .then(function (j) { save.disabled = false; if (!j.ok) { note.textContent = 'Not saved: ' + (j.error || 'the forge refused it.'); return; }
            show(j); flash(j.published ? 'Saved. The kit is published: everyone can see it.' : 'Saved, but not published: only your key sees the kit. Tick "Published" to open it.'); window.scrollTo(0, 0); })
          .catch(function () { save.disabled = false; note.textContent = 'Not saved: the forge didn\'t answer.'; });
      } });
      root.innerHTML = '';
      root.appendChild(el('section', { class: 'eldr-card vo-edit' }, [
        el('div', { class: 'eldr-row' }, [el('h2', { text: 'Edit the media kit' }), el('label', { class: 'vo-pub' }, [pub, ' Published (everyone can see it)'])]),
        el('p', { class: 'eldr-small eldr-muted', text: 'Plain text. Twitch followers and YouTube subscribers fill in by themselves once the forge reads them; type the rest with the date they were true (YYYY-MM-DD). Leave a number empty to hide it. Rates: a number only, the card adds the currency and "negotiable".' }),
        input(w, 'name', 'Name'), input(w, 'category', 'Category', { ph: 'Gaming · horror · FPS' }), input(w, 'tagline', 'One line'),
        input(w, 'photo', 'Photo', { ph: 'https://… (or the About page\'s upload)' }),
        input(w, 'about', 'About (blank line = new paragraph)', { area: true, rows: 6 }),
        input(w, 'schedule', 'When you\'re live'), input(w, 'languages', 'Languages'), input(w, 'games', 'Games (one a line)', { area: true, lines: true }),
        list(w.platforms, [{ k: 'platform', label: 'Platform', ph: 'twitch, youtube, tiktok, instagram, facebook, x' }, { k: 'url', label: 'Link', ph: 'https://…' },
          { k: 'followers', label: 'Followers', ph: '4200' }, { k: 'asOf', label: 'As of', ph: '2026-12-20' },
          { k: 'stats', label: 'Numbers', sub: [{ k: 'label', label: 'Label', ph: 'Average viewers (30 days)' }, { k: 'value', label: 'Value', ph: '35' }], blank: { label: '', value: '' } }],
          'Platforms', { platform: '', url: '', followers: 0, asOf: '', stats: [] }),
        list(w.audience, [{ k: 'label', label: 'Label', ph: 'Age 25–34' }, { k: 'value', label: 'Value', ph: '41%' }], 'Audience', { label: '', value: '' }),
        input(w, 'audienceAsOf', 'Audience as of', { ph: '2026-12-20' }),
        input(w, 'available', 'Available for (one a line)', { area: true, lines: true }),
        input(w, 'shows', 'How partners are shown (one a line)', { area: true, lines: true }),
        check(w, 'showRates', 'Show the rates card'), input(w, 'ratesTitle', 'Rates heading'), input(w, 'ratesNote', 'Rates note', { area: true, rows: 2 }),
        input(w, 'currency', 'Currency', { ph: 'USD' }),
        list(w.rates, [{ k: 'label', label: 'What' }, { k: 'price', label: 'Example price', ph: '90' }, { k: 'unit', label: 'Per', ph: 'per hour' }], 'Example rates', { label: '', price: '', unit: '' }),
        el('h3', { text: 'On stream (counted by the Codex, averages over 30 and 90 days)' }),
        check(w.auto, 'chat', 'Chat per hour and chatters'), check(w.auto, 'viewers', 'People here per stream'), check(w.auto, 'stay', 'How long people stay'),
        check(w.auto, 'returning', 'Returning viewers and new faces'), check(w.auto, 'follows', 'Follows per stream'),
        check(w.auto, 'archive', 'The Archive card (the 24/7 channel\'s viewers, hours and chat)'),
        check(w, 'showWorked', 'Show "Worked with" (from the Partners page)'), check(w, 'showCauses', 'Show "Causes" (from the Charity page)'),
        input(w.contact, 'email', 'Business email'), input(w.contact, 'text', 'Contact line', { area: true, rows: 2 }),
        el('div', { class: 'eldr-keyrow' }, [save, el('button', { class: 'eldr-chip', type: 'button', text: 'Cancel', onclick: function () { show(d); } })]), note]));
    }
    return loadAll().then(function (r) { pj = r[1]; show(r[0]); return [root]; }).catch(function () { return [empty('The media kit could not be loaded right now.')]; });
  }

  function charity(ctx) {
    return load('partners.json').then(function (d) {
      var t0 = nowMs(), timed = [];   // 16 Dec: a cause past its end goes, and its time left ticks
      var now = (d.partners || []).filter(isCause).filter(function (p) { return ptOn(p, t0); }), before = d.causes || [];
      var out = [head(ctx.opts, 'The Charity Ledger', 'What the congregation gives to',
        'Now and then the stream raises money for a cause instead of for itself. Gifts go straight to the cause, never through the stream, and what the congregation has given is kept here.')];
      if (!now.length) out.push(el('section', { class: 'eldr-card' }, [el('h2', { text: 'No fundraiser right now' }),
        el('p', { html: 'When one starts, it shows up here with how far we are, and <code>!charity</code> in chat says where to give.' })]));
      now.forEach(function (p) {
        var c = p.charity || {}, src = logoUrl(p.logo), has = c.pct != null && c.pct >= 0 && c.goal;
        var stats = el('div', { class: 'eldr-stats' }, [
          el('div', { class: 'eldr-stat' }, [el('b', { text: c.raised || '0' }), el('span', { text: 'Raised' })]),
          c.donors ? el('div', { class: 'eldr-stat' }, [el('b', { text: num(c.donors) }), el('span', { text: c.donors === 1 ? 'Giver' : 'Givers' })]) : null,
          c.donations ? el('div', { class: 'eldr-stat' }, [el('b', { text: num(c.donations) }), el('span', { text: c.donations === 1 ? 'Gift' : 'Gifts' })]) : null,
          c.matched ? el('div', { class: 'eldr-stat' }, [el('b', { text: c.matched }), el('span', { text: 'Matched' })]) : null]);
        var dates = p.start && p.end ? 'Runs ' + dayS(p.start) + ' – ' + dayS(p.end) + '.' : p.start ? 'Running since ' + dayS(p.start) + '.' : p.end ? 'Runs until ' + dayS(p.end) + '.' : '';
        var cEnd = ptEnds(p), cLeft = cEnd ? el('span', { class: 'pt-left' }) : null;
        var sec = out[out.push(el('section', { class: 'eldr-card ch-now' }, [
          src ? el('div', { class: 'pt-plate ch-plate' }, logoImg(src, p.name + ' logo')) : null,
          el('div', { class: 'eldr-row' }, [el('h2', { text: p.name }), el('span', { class: 'eldr-badge gold', text: 'Raising now' })]),
          p.blurb ? el('p', { text: p.blurb }) : null,
          has ? el('div', { class: 'ch-goal' }, [bar(Math.min(100, c.pct)), el('div', { class: 'eldr-row eldr-small' }, [
            el('span', { text: c.raised + ' of ' + c.goal }), el('span', { class: 'n', text: c.pct + '%' + (c.pct >= 100 ? ', the goal is met!' : '') })])]) : null,
          stats,
          dates || cLeft ? el('div', { class: 'pt-dates eldr-small' }, [dates ? el('span', { class: 'eldr-muted', text: dates }) : null, cLeft]) : null,
          el('div', { class: 'ch-act' }, [
            /^https?:\/\//i.test(p.link || '') ? el('a', { class: 'eldr-chip', href: p.link, target: '_blank', rel: 'noopener', text: 'Give to ' + p.name + ' →' }) : null,
            el('span', { class: 'eldr-small eldr-muted' }, ['In chat: '].concat(['!charity'].concat(p.commands || []).filter(function (w, i, a) { return a.indexOf(w) === i; })
              .map(function (w, i) { return [i ? ' ' : '', el('code', { text: w })]; }).reduce(function (a, b) { return a.concat(b); }, [])))])
        ])) - 1];
        if (cEnd) timed.push({ ends: cEnd, node: sec, timer: cLeft });
      });
      if (timed.length) ptClock(out[0], timed);
      // 18 Dec: the contact line sits under the running causes, the ones before under it
      out.push(el('p', { class: 'eldr-note eldr-small', style: { textAlign: 'center', marginTop: '24px' } }, [
        'Know a cause the congregation should raise for? Tell Eldritzh at ', el('a', { href: 'mailto:dave@eldritzh.com', text: 'dave@eldritzh.com' }),
        ', ', discordLink(ctx, 'on Discord'), ' or ', bookLink(ctx), '.']));
      if (before.length) {
        var given = {};
        before.forEach(function (b) { if (b.currency) given[b.currency] = (given[b.currency] || 0) + Number(b.raisedMinor || 0); });
        out.push(el('section', { class: 'eldr-card' }, [
          el('div', { class: 'eldr-row' }, [el('h2', { text: 'Past causes' }),
            el('span', { class: 'eldr-badge', text: before.length + (before.length === 1 ? ' cause' : ' causes') })]),
          el('div', { class: 'eldr-grid ch-past' }, before.map(function (b) {
            var u = logoUrl(b.logo), when = [b.first, b.last].filter(Boolean).map(day).filter(function (x, i, a) { return a.indexOf(x) === i; }).join(' – ');
            return el('article', { class: 'pt' }, [
              u ? el('div', { class: 'pt-plate' }, logoImg(u, b.name + ' logo')) : null,
              el('h3', { text: b.name }),
              b.note ? el('div', { class: 'eldr-small eldr-muted', text: b.note }) : null,
              el('div', { class: 'eldr-row eldr-small' }, [el('b', { text: (b.raisedMinor > 0 ? b.raised : b.raisedText ? b.raisedText + ' raised' : 'Raised with us') + (b.raisedMinor > 0 && b.goal ? ' of ' + b.goal : '') }),
                el('span', { class: 'eldr-muted', text: [b.donors ? num(b.donors) + (b.donors === 1 ? ' giver' : ' givers') : '', b.matched ? b.matched + ' matched' : ''].filter(Boolean).join(' · ') })]),
              when ? el('div', { class: 'eldr-small eldr-muted', text: when }) : null,
              /^https:\/\//i.test(b.fundraiser || '') ? el('a', { href: b.fundraiser, target: '_blank', rel: 'noopener', text: 'The fundraiser →' }) : null,
              /^https?:\/\//i.test(b.link || '') ? el('a', { href: b.link, target: '_blank', rel: 'noopener', text: 'Visit ' + b.name + ' →' }) : null]);
          }))]));
      }
      return out.concat(foot(d.updated));
    });
  }

  // ================================================================== GUIDE (guide.md: "## Title" -> what it is)
  function gkey(s) { return String(s || '').toLowerCase().replace(/^page:\s*/, 'page:').replace(/[^a-z0-9:]+/g, ''); }
  function parseGuide(md) {
    var map = {}, cur = null, buf = [];
    function done() { if (cur) map[gkey(cur)] = buf.join('\n').trim(); }
    String(md || '').replace(/\r/g, '').split('\n').forEach(function (ln) {
      if (/^##\s+/.test(ln)) { done(); cur = ln.replace(/^##\s+/, '').trim(); buf = []; }
      else if (cur) buf.push(ln);
    });
    done();
    return map;
  }
  function guideNodes(md) {
    var doc = parseMd('## x\n' + md);
    var blocks = doc.sections.length ? doc.sections[0].blocks : [];
    return blocks.map(function (b) { return b.type === 'p' ? el('p', { html: inline(b.text) }) : blockNode(b); });
  }
  function guideFor(ctx, title) { var g = ctx.guide || {}; return g[gkey(title)] || g[gkey(String(title).replace(/^[^\w]+/, ''))] || ''; }
  function aboutBox(md, open) {
    if (!md) return null;
    return el('details', { class: 'eldr-about', open: !!open }, [el('summary', null, el('span', { class: 't', text: 'What is this?' })), el('div', { class: 'ab' }, guideNodes(md))]);
  }

  // ================================================================== STAFF VIEW (key from /modkey, checked by the forge)
  var STAFF_KEY = 'eldr_staff_key';
  // 18 Nov: on the Fourthwall members' page (member.html, data-eldr-fw) the key is a session token kept in memory only
  var FW = { on: false, token: null, pending: null, api: '', bar: null, root: null };
  // 1.27.1 (9 Dec): on the members' page the membership session (fws_) comes first, but a staff key (rift_, /shard key)
  // is kept and used there too: the shop's owner never gets a membership session, so before this no key was sent at all
  function store(k, v) { if (k === 'eldr_rift_key' && FW.on) { if (v == null && FW.token) { FW.token = null; fwBar('This visit has run out. Reload the page to sign in again.'); return; } if (v && String(v).indexOf('fws_') === 0) { FW.token = v; return; } } try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { try { if (v == null) sessionStorage.removeItem(k); else sessionStorage.setItem(k, v); } catch (e2) {} } }
  function stored(k) { if (k === 'eldr_rift_key' && FW.on && FW.token) return FW.token; try { var v = localStorage.getItem(k); if (v) return v; } catch (e) {} try { return sessionStorage.getItem(k); } catch (e2) { return null; } }
  // 1.67.0 (26 Dec): staff by their site sign-in: a mod whose signed-in account is linked to their Discord (with the staff
  // role) or who chats as a mod reads the staff pages without a /modkey key. The forge decides; the page only asks.
  function staffHdr(extra) {
    var h = {}, k = stored(STAFF_KEY), s = stored('eldr_rift_key');
    if (k) h['X-Staff-Key'] = k; else if (s && s.indexOf('sas_') === 0) h['X-Rift-Key'] = s;
    if (extra) Object.keys(extra).forEach(function (x) { h[x] = extra[x]; });
    return h;
  }
  function staffCan() { var s = stored('eldr_rift_key'); return !!stored(STAFF_KEY) || !!(s && s.indexOf('sas_') === 0); }
  function staffWho(j) { return j.via === 'sign-in' ? 'signed in as ' + (j.name || 'staff') : (j.name || 'staff') + ' · key valid until ' + day(j.expires); }
  function staffGone(res) {
    // a 401: a key that ran out is forgotten; a signed-in account that isn't staff just isn't
    if (stored(STAFF_KEY)) { store(STAFF_KEY, null); return 'Your staff key has expired or was revoked. Get a new one in Discord with /modkey get.'; }
    return 'Your signed-in account isn\'t a staff account. Mods: link your Discord to your stream name (/link in Discord), or use /modkey get.';
  }
  function takeKeyFromUrl() {
    // #eldr-key=... (never sent to any server) or the old ?key=...; either way it is removed from the address bar
    var key = null, h = location.hash || '', m = h.match(/(?:^#|&)eldr-key=([A-Za-z0-9_\-]+)/);
    if (m) { key = m[1]; h = h.replace(m[0], '').replace(/^#&/, '#'); if (h === '#') h = ''; }
    var q = new URLSearchParams(location.search);
    if (!key && q.get('key') && /^eldr_/.test(q.get('key'))) key = q.get('key');
    if (q.has('key')) q.delete('key');
    if (key) {
      store(STAFF_KEY, key);
      try { history.replaceState(null, '', location.pathname + (q.toString() ? '?' + q : '') + h); } catch (e) {}
    }
    try { sessionStorage.removeItem('eldr_mod_key'); } catch (e) {}   // the old unchecked key
  }
  function staffSignIn() {
    // paste box for a /modkey key (or the whole link from Discord); shown only when this browser has no key
    var input = el('input', { class: 'eldr-search eldr-keyin', type: 'password', autocomplete: 'off', spellcheck: 'false',
      placeholder: 'eldr_… or the link from Discord', 'aria-label': 'Staff key' });
    var msg = el('p', { class: 'eldr-keymsg' });
    function go(ev) {
      if (ev) ev.preventDefault();
      var v = (input.value || '').trim(), m = v.match(/eldr_[A-Za-z0-9_\-]+/);
      if (!m || m[0].length > 80) { msg.textContent = 'That doesn\'t look like a staff key. It starts with eldr_.'; return; }
      store(STAFF_KEY, m[0]); location.reload();
    }
    return el('details', { class: 'eldr-about eldr-signin' }, [
      el('summary', null, el('span', { class: 't', text: 'Staff sign-in' })),
      el('form', { class: 'ab', onsubmit: go }, [
        el('p', { text: 'Staff: sign in at the top with your stream account (linked to your Discord), or run /modkey get in Discord and paste the key here. This browser remembers it until you sign out.' }),
        el('div', { class: 'eldr-keyrow' }, [input, el('button', { class: 'eldr-chip', type: 'submit', text: 'Sign in' })]),
        msg])]);
  }
  function staffSections(ctx) {
    var key = stored(STAFF_KEY), api = ctx.site && ctx.site.staffApi;
    if (!staffCan() || !api) return Promise.resolve([]);
    return fetch(api.replace(/\/+$/, '') + '/web/staff', { headers: staffHdr(), cache: 'no-store', credentials: 'omit' })
      .then(function (r) { return r.json().then(function (j) { return { status: r.status, j: j }; }); })
      .then(function (res) {
        if (res.status === 401) { if (!key) return []; return [el('div', { class: 'eldr-staffbar off', text: staffGone(res) })]; }
        if (!res.j || !res.j.ok) return [el('div', { class: 'eldr-staffbar off', text: (res.j && res.j.error) || 'The staff view could not be loaded.' })];
        var out = [el('div', { class: 'eldr-staffbar' }, [
          el('span', { text: 'Staff view · ' + staffWho(res.j) }),
          key ? el('button', { class: 'eldr-chip', type: 'button', text: 'Sign out', onclick: function () { store(STAFF_KEY, null); location.reload(); } }) : el('span')])];
        out[0].insertBefore(el('a', { class: 'eldr-chip', href: modPageUrl(ctx), text: '🛡 Moderation' }), out[0].lastChild);
        var doc = parseMd(res.j.markdown || '');
        // 1.38.0: the handbook's chapters live on their own page; here only the command lists, and a way there
        var hbs = doc.sections.filter(function (s) { return s.handbook; });
        if (hbs.length) out[0].insertBefore(el('a', { class: 'eldr-chip', href: handbookUrl(ctx), text: '📖 Staff Handbook' }), out[0].lastChild);
        if (doc.intro.length) out.push(el('section', { class: 'eldr-card eldr-staff' }, [el('h2', { text: 'For staff' })].concat(blockNodes(doc.intro))));
        doc.sections.filter(function (s) { return !s.handbook; }).forEach(function (s) { out.push(el('section', { class: 'eldr-card eldr-staff' }, [el('h2', { html: inline(s.title) + (s.admin ? '<span class="hb-badge">Admin</span>' : '') })].concat(blockNodes(s.blocks)))); });
        return out;
      })
      .catch(function () { return [el('div', { class: 'eldr-staffbar off', text: 'The staff view is out of reach right now (the forge may be offline).' })]; });
  }

  // ================================================================== 1.38.0 (16 Dec): THE STAFF HANDBOOK
  // The same /web/staff text as the Commands page's staff sections: "## … {handbook}" sections are chapters, the rest are
  // the command lists (one more chapter, Commands). {admin} chapters and <!-- admin --> blocks only reach admins' keys
  // (the forge leaves them out for everyone else); the page marks them. Tick boxes are kept in this browser only.
  function handbookUrl(ctx) { return (ctx.site && ctx.site.handbookPage) || 'https://eldritzh.com/pages/staff-handbook'; }
  function blockNodes(blocks) {
    var out = [], box = null;
    blocks.forEach(function (b) {
      if (b.type === 'adminStart') { box = el('div', { class: 'eldr-adminblock' }, [el('span', { class: 'hb-badge', text: 'Admin only', style: { marginLeft: '0' } })]); out.push(box); return; }
      if (b.type === 'adminEnd') { box = null; return; }
      (box || { appendChild: function (n) { out.push(n); } }).appendChild(blockNode(b));
    });
    return out;
  }
  var HB_TICKS = 'eldr_hb_ticks';
  function hbTicks() { try { return JSON.parse(stored(HB_TICKS) || '{}') || {}; } catch (e) { return {}; } }
  function handbook(ctx) {
    var out = [head(ctx.opts, 'Staff Handbook', 'For the crew', 'What to do on stream night, with partners, and when something breaks.')];
    var key = stored(STAFF_KEY), api = ctx.site && ctx.site.staffApi;
    if (!api) { out.push(empty('The handbook is closed right now.')); return out; }
    if (!staffCan()) { out.push(el('p', { class: 'eldr-note', text: 'Only for staff. Sign in at the top with your stream account (linked to your Discord), or run /modkey get in Discord and paste the key below.' }), staffSignIn()); return out; }
    return fetch(api.replace(/\/+$/, '') + '/web/staff', { headers: staffHdr(), cache: 'no-store', credentials: 'omit' })
      .then(function (r) { return r.json().then(function (j) { return { status: r.status, j: j }; }); })
      .then(function (res) {
        if (res.status === 401) { out.push(el('div', { class: 'eldr-staffbar off', text: staffGone(res) }), staffSignIn()); return out; }
        if (!res.j || !res.j.ok) { out.push(el('div', { class: 'eldr-staffbar off', text: (res.j && res.j.error) || 'The handbook could not be loaded.' })); return out; }
        var j = res.j, doc = parseMd(j.markdown || '');
        // 1.76.0 (29 Dec): the stream-manager look: a status bar, and the chapters as its rail (still reading pages)
        var hbBar = el('div', { class: 'mgr-status' }, [el('span', { class: 'mgr-title', text: 'Staff Handbook' }), j.admin ? mgrTag('Admin', 'gold') : null,
          el('span', { class: 'eldr-small eldr-muted', text: staffWho(j) }),
          el('span', { class: 'mgr-end' }, [el('a', { class: 'eldr-chip', href: modPageUrl(ctx), text: 'Moderation' }),
            key ? el('button', { class: 'eldr-chip', type: 'button', text: 'Sign out', onclick: function () { store(STAFF_KEY, null); location.reload(); } }) : null])]);
        out.push(hbBar);
        var chapters = doc.sections.filter(function (s) { return s.handbook; }).map(function (s) { return { id: slug(s.title.replace(/^[^\w]+/, '')), title: s.title, admin: s.admin, secs: [s] }; });
        chapters = chapters.filter(function (c) { return !c.admin; }).concat(chapters.filter(function (c) { return c.admin; }));   // Dave's chapters together, after the crew's
        var cmds = doc.sections.filter(function (s) { return !s.handbook; });
        if (cmds.length) chapters.push({ id: 'commands', title: '⌨ Commands', admin: false, secs: cmds, intro: doc.intro });
        if (!chapters.length) { out.push(empty('Nothing here yet.')); return out; }
        var nav = el('nav', { class: 'hb-nav', 'aria-label': 'Chapters' }), main = el('div');
        var wrapEl = el('div', { class: 'hb-wrap' });   // 1.70.1: on phones the chapters fold out under this
        var toggle = el('button', { class: 'hb-toggle', type: 'button', 'aria-expanded': 'false', onclick: function () {
          var open = !wrapEl.classList.contains('hb-open'); wrapEl.classList.toggle('hb-open', open); toggle.setAttribute('aria-expanded', String(open)); } });
        var search = el('input', { class: 'eldr-search', type: 'search', placeholder: 'Search the handbook…', 'aria-label': 'Search the handbook' });
        function current() { var h = (location.hash || '').replace(/^#/, ''); return chapters.some(function (c) { return c.id === h; }) ? h : chapters[0].id; }
        function draw() {
          var q = (search.value || '').trim().toLowerCase(), cur = current();
          nav.innerHTML = '';
          wrapEl.classList.remove('hb-open'); toggle.setAttribute('aria-expanded', 'false');
          var curC = chapters.filter(function (x) { return x.id === cur; })[0];
          toggle.innerHTML = '';
          toggle.appendChild(document.createTextNode('\u2630 Chapters'));
          if (curC && !q) toggle.appendChild(el('span', { html: ' \u00b7 ' + inline(curC.title) }));
          var lastAdmin = null;
          chapters.forEach(function (c) {
            if (c.admin && lastAdmin === false) nav.appendChild(el('div', { class: 'hb-grp', text: 'Admin only' }));
            if (c.id === 'commands') nav.appendChild(el('div', { class: 'hb-grp', text: 'Reference' }));
            lastAdmin = c.admin;
            nav.appendChild(el('a', { href: '#' + c.id, 'aria-current': String(!q && c.id === cur), html: inline(c.title) }));
          });
          main.innerHTML = '';
          if (q) {   // search: every line that matches, with its chapter
            var hits = [];
            chapters.forEach(function (c) {
              var tmp = el('div', null, c.secs.map(function (s) { return el('section', null, [el('h3', { html: inline(s.title) })].concat(blockNodes(s.blocks))); }));
              tmp.querySelectorAll('li, p, tr, h3').forEach(function (n) { var t = n.textContent || ''; if (t.toLowerCase().indexOf(q) >= 0 && hits.length < 60) hits.push({ c: c, t: t.trim() }); });
            });
            main.appendChild(el('section', { class: 'eldr-card eldr-staff' }, [el('h2', { text: hits.length ? hits.length + (hits.length === 60 ? '+' : '') + ' found' : 'Nothing found' }),
              el('ul', { class: 'hb-hits' }, hits.map(function (h) { return el('li', null, [el('a', { href: '#' + h.c.id, text: h.t.length > 160 ? h.t.slice(0, 157) + '…' : h.t, onclick: function () { search.value = ''; } }), ' ', el('small', { html: '· ' + inline(h.c.title) })]); }))]));
            return;
          }
          var c = chapters.filter(function (x) { return x.id === cur; })[0];
          if (c.intro && c.intro.length) main.appendChild(el('section', { class: 'eldr-card eldr-staff' }, [el('h2', { text: 'For staff' })].concat(blockNodes(c.intro))));
          c.secs.forEach(function (s) {
            main.appendChild(el('section', { class: 'eldr-card eldr-staff', id: 'hb-' + slug(s.title) }, [el('h2', { html: inline(s.title) + (s.admin ? '<span class="hb-badge">Admin only</span>' : '') })].concat(blockNodes(s.blocks))));
          });
          // tick boxes, kept in this browser per chapter
          var ticks = hbTicks();
          main.querySelectorAll('input[data-ck]').forEach(function (cb) {
            var k = c.id + ':' + cb.getAttribute('data-ck');
            cb.checked = !!ticks[k];
            cb.addEventListener('change', function () { var t = hbTicks(); if (cb.checked) t[k] = 1; else delete t[k]; store(HB_TICKS, JSON.stringify(t)); });
          });
          if (main.querySelector('input[data-ck]')) main.appendChild(el('button', { class: 'eldr-chip', type: 'button', text: 'Clear the ticks in this chapter', onclick: function () {
            var t = hbTicks(); Object.keys(t).forEach(function (k) { if (k.indexOf(c.id + ':') === 0) delete t[k]; }); store(HB_TICKS, JSON.stringify(t)); draw(); } }));
        }
        search.addEventListener('input', draw);
        window.addEventListener('hashchange', function () { draw(); try { window.scrollTo({ top: Math.max(0, main.getBoundingClientRect().top + window.scrollY - 80) }); } catch (e) {} });
        draw();
        wrapEl.appendChild(toggle); wrapEl.appendChild(nav); wrapEl.appendChild(main);
        search.classList.add('hb-find');
        hbBar.insertBefore(search, hbBar.querySelector('.mgr-end'));
        out.push(wrapEl, foot(j.updated ? new Date(j.updated * 1000).toISOString() : ''));
        return out;
      })
      .catch(function () { out.push(el('div', { class: 'eldr-staffbar off', text: 'The handbook is out of reach right now (the forge may be offline).' })); return out; });
  }

  // ================================================================== 1.67.0 (26 Dec): YOUR CHAT RECORD (signed-in viewers)
  // Dave, 26 Dec: viewers see their own warnings. Strikes now, what comes next, and every note, warning and timeout with its
  // reason (no mods' notes, no names of who acted). The forge: /web/mod/mine. Off when Dave switches mod_showOwn off.
  function chatRecord(ctx) {
    var out = [head(ctx.opts, 'Your chat record', 'Just you', 'Your strikes and every note or warning the stream gave you, and why. Only you see this.')];
    var api = ctx.site && ctx.site.staffApi, key = stored(RIFT_KEY) || '';
    if (!api) { out.push(empty('This page is closed right now.')); return out; }
    if (key.indexOf('sas_') !== 0) { out.push(el('p', { class: 'eldr-note', text: 'Sign in at the top with your Twitch or YouTube account to see your record.' })); var sb = signBox(ctx); if (sb) out.push(sb); return out; }
    return fetch(api.replace(/\/+$/, '') + '/web/mod/mine', { headers: { 'X-Rift-Key': key }, cache: 'no-store', credentials: 'omit' })
      .then(function (r) { return r.json().then(function (j) { return { status: r.status, j: j }; }); })
      .then(function (res) {
        var j = res.j || {};
        if (res.status === 401) { out.push(el('p', { class: 'eldr-note', text: 'Your sign-in ran out. Sign in again at the top.' })); return out; }
        if (j.off) { out.push(empty('This page is switched off right now.')); return out; }
        if (!j.ok) { out.push(empty(j.error || 'Your record could not be loaded.')); return out; }
        var nxt = j.next === 'final' ? 'a final warning' : j.next === 'warn' ? 'a warning' : /^\d+$/.test(j.next || '') ? 'a ' + Math.round(+j.next / 60) + ' minute timeout' : 'a warning';
        out.push(el('section', { class: 'eldr-card' }, [el('h2', { text: j.strikes ? j.strikes + (j.strikes === 1 ? ' strike' : ' strikes') : 'All clear' }),
          el('p', { text: j.strikes ? 'The next one would be ' + nxt + '. Strikes are forgotten after ' + j.resetDays + ' days without a new one.' : 'No strikes. Keep it up.' }),
          el('p', { class: 'eldr-small eldr-muted', html: 'The rules: <code>!rules</code> in chat. Think something was a mistake? Talk to a mod or Dave in Discord. We keep this ' + Math.round((j.keepDays || 182) / 30) + ' months after your last entry, then delete it (<a href="' + POLICY.privacy + '">privacy</a>).' })]));
        var KIND = { warn: '⚠ Warning', final: '⚠ Final warning', timeout: '⏳ Timeout', note: '🐙 A friendly note', 'delete': '🗑 A message removed', unwarn: '↩ A strike taken back',
          clear: '🧹 Strikes cleared', permit: '🔗 Allowed to post links', platformwarn: '⚠ Warning', platformtimeout: '⏳ Timeout', ban: '🔨 Ban', unban: '🕊 Ban lifted',
          untimeout: '🕊 Timeout lifted', vouch: '🤝 Trusted with links', unvouch: '🤝 No longer trusted with links' };
        if (!(j.events || []).length) { out.push(empty('Nothing on your record.')); return out; }
        out.push(el('section', { class: 'eldr-card' }, [el('h2', { text: 'What happened' })].concat(j.events.map(function (e) {
          return el('div', { class: 'eldr-row' }, [el('div', null, [el('b', { text: (KIND[e.kind] || e.kind) + (e.seconds && /timeout|permit/.test(e.kind) ? ' (' + Math.max(1, Math.round(e.seconds / 60)) + ' min)' : '') }),
            el('span', { class: 'eldr-small eldr-muted', text: ' · ' + day(e.at) + ' · by ' + e.by })]),
            e.reason ? el('div', { class: 'eldr-small', text: e.reason }) : null, e.text ? el('div', { class: 'eldr-small eldr-muted', text: '“' + e.text + '”' }) : null].filter(Boolean));
        }))));
        return out;
      }).catch(function () { out.push(empty('Your record is out of reach right now.')); return out; });
  }

  // ================================================================== 1.67.0 (26 Dec): MODERATION (staff only)
  // The forge's mod log (modlog.py, filled by Moderation :: Core): who is timed out or permitted now, everyone warned and
  // for what, stats, and the settings (rules, reasons, filters, allowed links, blocked phrases, languages, steps). Mods
  // send the same commands as in chat; only Dave (an admin) edits the settings or forgets a person. A /modkey key or a
  // signed-in staff account.
  function modPageUrl(ctx) { return (ctx.site && ctx.site.moderationPage) || 'https://eldritzh.com/pages/moderation'; }
  var MOD_KIND = { warn: '⚠ Warning', final: '⚠ Final warning', timeout: '⏳ Timeout', note: '🐙 Note', 'delete': '🗑 Removed',
    unwarn: '↩ Strike taken back', modnote: '📝 Mod note', clear: '🧹 Cleared', permit: '🔗 Link permit', endpermit: '🔗 Permit ended',
    linksopen: '🔗 Links open', linksclose: '🔗 Links closed', lockdown: '🛡 Lockdown', unlock: '🛡 Lockdown over', wave: '🌊 Wave alarm',
    alert: '👁 For the mods', raid: '🐙 Raid', ban: '🔨 Ban', unban: '🕊 Unban', platformtimeout: '⏳ Timeout (by hand)', untimeout: '🕊 Timeout lifted',
    platformwarn: '⚠ Warning (by hand)', deleted: '🗑 Message removed', automod: '🤖 AutoMod held', automodallow: '🤖 AutoMod allowed',
    automoddeny: '🤖 AutoMod denied', shield: '🛡 Shield Mode on', shieldend: '🛡 Shield Mode off', test: '🧪 Would have (test mode)',
    vouch: '🤝 Vouched for', unvouch: '🤝 Vouch taken back' };
  var MOD_FILES = [['rules', 'Rules', 'N|short|full: !rules shows the shorts, !rule N the full one.'],
    ['reasons', 'Reasons', 'id|words|rule|weight|line: what !warn takes. weight 1, 2 or timeout.'],
    ['filters', 'Filters', '[name] then key=value lines: on, action (note, warn, delete, silent, alert, timeout:N), exempt (none, sub, regular, vip, mod).'],
    ['domains', 'Allowed links', 'One per line: example.com (and its subdomains) or example.com/path/*'],
    ['blocked', 'Blocked phrases', 'pattern|reason|action: a phrase, or re:<regex>.'],
    ['languages', 'Languages', 'code|name|allowed|words|line: yes = fine in chat; no = a note in that language, then a warning.'],
    ['presets', 'Format presets', '[format id] then filter.key=value, block=…, allow=…: used while that format runs (with the presets setting on).']];
  function moderation(ctx) {
    var out = [head(ctx.opts, 'Moderation', 'For the crew', 'Who is warned and for what, what is happening now, and the rules the bot keeps.')];
    var api = ctx.site && ctx.site.staffApi;
    if (!api) { out.push(empty('The moderation page is closed right now.')); return out; }
    if (!staffCan()) { out.push(el('p', { class: 'eldr-note', text: 'Only for staff. Sign in at the top with your stream account (linked to your Discord), or run /modkey get in Discord and paste the key below.' }), staffSignIn()); return out; }
    var VIEWS = [['now', 'Now', 'now'], ['people', 'People', 'people'], ['stats', 'Stats', 'stats'], ['archive', 'Archive', 'archive'], ['settings', 'Settings', 'settings']];
    var base = api.replace(/\/+$/, ''), st = { tab: (location.hash || '').replace(/^#/, '') || 'now', q: '', key: '', days: 30, now: null, who: null, timer: null };
    if (['now', 'people', 'stats', 'archive', 'settings'].indexOf(st.tab) < 0) st.tab = 'now';
    // 1.75.0 (29 Dec): the stream-manager layout (Dave: "should do the same for moderation"): the status bar (lockdown,
    // links, test mode, who is timed out or permitted now) on every view, a rail of views, panels and tiles
    var m = mgrShell({ title: 'Moderation', views: VIEWS, view: st.tab, onView: function (id) { st.tab = id; if (id !== 'people') st.key = ''; draw(); } });
    var main = el('div'), msg = el('p', { class: 'eldr-keymsg', 'aria-live': 'polite' }), flags = el('div');
    m.stage.appendChild(msg); m.stage.appendChild(flags); m.stage.appendChild(main);
    var me = { admin: false };
    function get(q) {
      return fetch(base + '/web/mod?' + new URLSearchParams(q).toString(), { headers: staffHdr(), cache: 'no-store', credentials: 'omit' })
        .then(function (r) { return r.json().then(function (j) { return { status: r.status, j: j }; }); });
    }
    function op(cmd, done) {
      msg.textContent = 'Sending…';
      return fetch(base + '/web/mod/op', { method: 'POST', headers: staffHdr({ 'Content-Type': 'application/json' }), body: JSON.stringify({ op: cmd }), credentials: 'omit' })
        .then(function (r) { return r.json(); })
        .then(function (j) {
          if (!j.ok) { msg.textContent = j.error || 'That didn\'t go through.'; return; }
          if (j.done) { msg.textContent = 'Done' + (j.removed != null ? ': ' + j.removed + ' entries removed' + (j.kept ? ' (' + j.kept + ' kept)' : '') : '') + '.'; if (done) done(); return; }
          msg.textContent = 'Sent to Streamer.bot…';
          var tries = 0;
          (function poll() {
            fetch(base + '/web/mod/op?id=' + j.id, { headers: staffHdr(), cache: 'no-store', credentials: 'omit' }).then(function (r) { return r.json(); }).then(function (s) {
              if (s.done) { msg.textContent = '✓ ' + (s.answer || 'Done.'); if (done) setTimeout(done, 800); return; }
              if (++tries > 25) { msg.textContent = 'Waiting for Streamer.bot (it runs this when it\'s on, within 10 minutes).'; return; }
              setTimeout(poll, 2000);
            }).catch(function () { setTimeout(poll, 3000); });
          })();
        }).catch(function () { msg.textContent = 'The forge is out of reach right now.'; });
    }
    function who(e) { return (e.display || e.user || '') + (e.platform && e.platform !== 'twitch' ? ' (' + e.platform + ')' : ''); }
    function target(e) { return (e.platform || 'twitch') + ':' + (e.user || (e.key || '').split(':').pop()); }
    function reasonOf(e) { return (e.rule && e.rule !== '-' ? 'Rule ' + e.rule + ': ' : '') + (e.reasonText || e.reason || ''); }
    function mins(s) { return s >= 3600 ? Math.round(s / 360) / 10 + ' h' : Math.max(1, Math.round(s / 60)) + ' min'; }
    function card(title, kids, o) { return mgrPanel(title, kids, o); }
    function chip(text, fn, o) { return el('button', Object.assign({ class: 'eldr-chip', type: 'button', text: text, onclick: fn }, o || {})); }
    function table(headr, rows) {
      if (!rows.length) return el('p', { class: 'eldr-muted', text: 'Nobody.' });
      var t = el('table', { class: 'stack' });
      t.appendChild(el('thead', null, el('tr', null, headr.map(function (h) { return el('th', { text: h }); }))));
      t.appendChild(el('tbody', null, rows.map(function (r) { return el('tr', null, r.map(function (c, i) { return el('td', { 'data-label': headr[i] }, typeof c === 'string' || typeof c === 'number' ? String(c) : c); })); })));
      return t;
    }
    function personLink(key, text) { return el('a', { href: '#people', text: text, onclick: function (ev) { ev.preventDefault(); st.key = key; m.pick('people'); } }); }
    function cmdBox() {
      var input = el('input', { class: 'eldr-search', type: 'text', placeholder: '!warn twitch:name 6 · !permit name 5m · !vouch name · !mod why <message> · !lockdown', 'aria-label': 'Command' });
      return el('form', { class: 'mgr-tools', onsubmit: function (ev) { ev.preventDefault(); var v = input.value.trim(); if (v) op(v, draw); input.value = ''; } },
        [input, el('button', { class: 'eldr-chip', type: 'submit', text: 'Send' })]);
    }
    function status() {
      var n = st.now || {}, w = st.who || {};
      m.setStatus([el('span', { class: 'mgr-title', text: 'Moderation' }),
        n.lockdown ? mgrPill('Locked down', 'bad', 'lock') : mgrPill('No lockdown', '', 'unlock'),
        n.linksOpen ? mgrPill('Links open ' + mins(n.linksOpen), 'warn', 'link') : mgrPill('Links need a permit', '', 'link'),
        w.test ? mgrPill('Test mode', 'warn', 'test') : null, w.presets ? mgrPill('Format presets', 'gold', 'settings') : null,
        mgrInfo('timer', 'Timed out now', (n.timeouts || []).length), mgrInfo('link', 'Link permits', (n.permits || []).length),
        mgrInfo('warn', 'One step from a timeout', (n.near || []).length, (n.near || []).length > 0),
        el('span', { class: 'mgr-end' }, [w.name ? el('span', { class: 'eldr-small eldr-muted', text: w.via === 'sign-in' ? 'signed in as ' + w.name : w.name }) : null,
          w.admin ? mgrTag('Admin', 'gold') : null, el('a', { href: handbookUrl(ctx) + '#moderation', text: 'How it works' })])]);
      m.badge('now', (n.near || []).length);
    }
    function drawNow(j) {
      var n = j.now || {};
      var grid = el('div', { class: 'mgr-grid' }), L = el('div', { class: 'mgr-col' }), R = el('div', { class: 'mgr-col' });
      grid.appendChild(L); grid.appendChild(R); main.appendChild(grid);
      L.appendChild(card('Quick actions', [el('div', { class: 'mgr-tiles' }, [
        n.lockdown ? mgrTile('unlock', 'End the lockdown', function () { op('!lockdown off', draw); }, { cls: 'on', sub: 'since ' + ago(n.lockdownSince) }) : mgrTile('lock', 'Lock down', function () { op('!lockdown', draw); }, { cls: 'danger', sub: 'followers-only, slow mode, Shield' }),
        n.linksOpen ? mgrTile('link', 'Close links', function () { op('!links close', draw); }, { cls: 'on', sub: 'open for ' + mins(n.linksOpen) }) : mgrTile('link', 'Open links 10 min', function () { op('!links open 10m', draw); }, { sub: 'for everyone' }),
        mgrTile('people', 'Find a person', function () { m.pick('people'); }, { sub: 'their whole record' }),
        mgrTile('stats', 'Stats', function () { m.pick('stats'); }, { sub: 'the last 30 days' })])], { icon: 'play' }));
      L.appendChild(card('Send a command', [el('p', { class: 'eldr-small eldr-muted', text: 'The same as in chat; it runs as you. Name people as platform:name (twitch:nyx, youtube:…) when they aren\'t in chat right now.' }), cmdBox()], { icon: 'send' }));
      L.appendChild(card('The last 24 hours', [el('p', { class: j.summary ? '' : 'eldr-muted', text: j.summary || 'Nothing in the last 24 hours.' })], { icon: 'history' }));
      R.appendChild(card('Timed out', (n.timeouts || []).length ? n.timeouts.map(function (e) {
        return mgrRow([el('span', { class: 'mgr-grow' }, [personLink(e.key, who(e)), el('span', { class: 'mgr-sub', text: [reasonOf(e) || e.note, 'by ' + e.by].filter(Boolean).join(' \u00b7 ') })]), el('span', { class: 'mgr-r' }, [mgrTag(mins(e.left) + ' left', 'warn')])]);
      }) : [el('p', { class: 'eldr-muted', text: 'Nobody.' })], { icon: 'timer', meta: String((n.timeouts || []).length) }));
      R.appendChild(card('Link permits', (n.permits || []).length ? n.permits.map(function (e) {
        return mgrRow([el('span', { class: 'mgr-grow' }, [personLink(e.key, who(e)), el('span', { class: 'mgr-sub', text: 'given by ' + e.by })]), el('span', { class: 'mgr-r' }, [mgrTag(mins(e.left) + ' left', 'ok')])]);
      }) : [el('p', { class: 'eldr-muted', text: 'Nobody.' })], { icon: 'link', meta: String((n.permits || []).length) }));
      R.appendChild(card('One step from a timeout', (n.near || []).length ? n.near.map(function (p) {
        return mgrRow([el('span', { class: 'mgr-grow' }, [personLink(p.key, p.display), el('span', { class: 'mgr-sub', text: [p.lastReason, ago(p.last)].filter(Boolean).join(' \u00b7 ') })]), el('span', { class: 'mgr-r' }, [mgrTag(p.strikes + ' strike' + (p.strikes === 1 ? '' : 's'), 'bad')])]);
      }) : [el('p', { class: 'eldr-muted', text: 'Nobody.' })], { icon: 'warn', meta: String((n.near || []).length), cls: (n.near || []).length ? 'warn' : '' }));
    }
    function drawPeople(j) {
      var search = el('input', { class: 'eldr-search', type: 'search', placeholder: 'Find a name…', value: st.q, 'aria-label': 'Find a name' });
      search.addEventListener('change', function () { st.q = search.value; st.key = ''; draw(); });
      main.appendChild(el('div', { class: 'mgr-tools' }, [search]));
      if (st.key) return get({ view: 'person', key: st.key }).then(function (r) {
        var p = (r.j && r.j.person) || { events: [] }, first = p.events[0] || {};
        var name = first.display || st.key, t = target(first);
        var count = function (re) { return p.events.filter(function (e) { return re.test(e.kind); }).length; };
        var note = el('input', { class: 'eldr-search', type: 'text', placeholder: 'A note for the other mods', 'aria-label': 'Mod note' });
        var acts = [mgrTile('history', '\u2190 Everyone', function () { st.key = ''; draw(); }),
          mgrTile('history', 'Undo a strike', function () { op('!unwarn ' + t, draw); }),
          mgrTile('timer', 'Timeout 10 min', function () { op('!mod timeout ' + t + ' 600', draw); }, { cls: 'danger' }),
          mgrTile('link', 'Permit links 5 min', function () { op('!permit ' + t + ' 5m', draw); }),
          mgrTile('check', 'Vouch (a regular)', function () { op('!vouch ' + t, draw); }),
          mgrTile('clear', 'Clear strikes', function () { if (confirm('Clear ' + name + '\'s strikes and notes?')) op('!mod clear ' + t, draw); }, { cls: 'danger' })];
        if (me.admin) acts.push(mgrTile('clear', 'Forget this person', function () { if (confirm('Delete everything about ' + name + ' from the log? A ban that still stands keeps one line.')) op('forget ' + st.key, function () { st.key = ''; draw(); }); }, { cls: 'danger', sub: 'Dave only' }));
        main.appendChild(el('div', { class: 'mgr-stats', style: { marginBottom: '14px' } }, [mgrStat('Strikes', p.strikes, p.banned ? 'banned' : null, { cls: p.banned || p.strikes > 1 ? 'warn' : '' }),
          mgrStat('Warnings', count(/^(warn|final|platformwarn)$/)), mgrStat('Timeouts', count(/^(timeout|platformtimeout)$/)), mgrStat('Notes', count(/^(note|modnote)$/))]));
        main.appendChild(card(name + ' · ' + p.strikes + (p.strikes === 1 ? ' strike' : ' strikes') + (p.banned ? ' · banned' : ''), [
          el('div', { class: 'mgr-tiles' }, acts),
          el('form', { class: 'mgr-tools', style: { marginTop: '12px' }, onsubmit: function (ev) { ev.preventDefault(); if (note.value.trim()) op('!modnote ' + t + ' ' + note.value.trim(), draw); } }, [note, el('button', { class: 'eldr-chip', type: 'submit', text: 'Add note' })]),
          table(['When', 'What', 'Why', 'By', 'Message'], p.events.map(function (e) {
            return [day(e.at) + ' ' + new Date(e.at * 1000).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }), (MOD_KIND[e.kind] || e.kind) + (e.seconds && /timeout|permit/.test(e.kind) ? ' ' + mins(e.seconds) : '') + (e.count && /warn|final|timeout/.test(e.kind) ? ' · strike ' + e.count : ''),
              reasonOf(e) || e.note, e.by, e.text]; }))], { icon: 'people', cls: p.banned ? 'staff' : '' }));
      });
      var ppl = j.people || [];
      main.appendChild(card('Everyone in the log', [el('p', { class: 'eldr-small eldr-muted', text: 'Kept six months after a person\'s last entry, then deleted (a ban that still stands keeps one line).' })].concat(ppl.length ? ppl.map(function (p) {
        return mgrRow([el('span', { class: 'mgr-grow' }, [personLink(p.key, p.display + (p.platform !== 'twitch' ? ' (' + p.platform + ')' : '')), p.banned ? [' ', mgrTag('banned', 'bad')] : null,
          el('span', { class: 'mgr-sub', text: [p.lastReason, ago(p.last)].filter(Boolean).join(' \u00b7 ') })]),
          el('span', { class: 'mgr-r' }, [mgrTag(p.strikes + ' strike' + (p.strikes === 1 ? '' : 's'), p.strikes > 1 ? 'bad' : p.strikes ? 'warn' : ''), mgrTag(p.warns + ' warnings'), mgrTag(p.timeouts + ' timeouts'), mgrTag(p.notes + ' notes')])]);
      }) : [el('p', { class: 'eldr-muted', text: 'Nobody.' })]), { icon: 'people', meta: ppl.length + ' people' }));
    }
    function drawStats(j) {
      var s = j.stats || {}, k = s.kinds || {};
      var pick = el('span', { class: 'mgr-r' }, [7, 30, 90].map(function (d) { return el('button', { class: 'eldr-chip', type: 'button', 'aria-pressed': String(st.days === d), text: d + ' days', onclick: function () { st.days = d; draw(); } }); }));
      var sum = function (a) { return a.reduce(function (t, x) { return t + (k[x] || 0); }, 0); };
      main.appendChild(card('The last ' + s.days + ' days', [el('div', { class: 'mgr-stats' }, [
        mgrStat('Warnings', sum(['warn', 'platformwarn'])), mgrStat('Final warnings', k.final || 0), mgrStat('Timeouts', sum(['timeout', 'platformtimeout'])), mgrStat('Bans', k.ban || 0),
        mgrStat('Notes', k.note || 0), mgrStat('Removed', sum(['delete', 'deleted'])), mgrStat('Strikes taken back', k.unwarn || 0), mgrStat('Link permits', k.permit || 0)])], { icon: 'stats', meta: pick }));
      var mx = Math.max.apply(null, (s.byDay || []).map(function (d) { var x = d.kinds; return (x.warn || 0) + (x.final || 0) + (x.timeout || 0) + (x.note || 0) + (x.platformtimeout || 0); }).concat([1]));
      var grid = el('div', { class: 'mgr-grid' }), L = el('div', { class: 'mgr-col' }), R = el('div', { class: 'mgr-col' });
      grid.appendChild(L); grid.appendChild(R); main.appendChild(grid);
      L.appendChild(card('Day by day', (s.byDay || []).length ? (s.byDay || []).map(function (d) {
        var x = d.kinds, n = (x.warn || 0) + (x.final || 0) + (x.timeout || 0) + (x.note || 0) + (x.platformtimeout || 0);
        return el('div', { class: 'mgr-row' }, [el('span', { class: 'eldr-small', style: { width: '6.5em', flex: 'none' }, text: d.day }), el('span', { style: { flex: '1 1 auto', minWidth: '0' } }, [el('span', { class: 'mod-bar', style: { width: Math.max(2, Math.round(100 * n / mx)) + '%', margin: '0' } })]),
          el('span', { class: 'eldr-small eldr-muted', text: n + ' (' + ((x.warn || 0) + (x.final || 0)) + ' warnings, ' + ((x.timeout || 0) + (x.platformtimeout || 0)) + ' timeouts)' })]);
      }) : [el('p', { class: 'eldr-muted', text: 'Nothing yet.' })], { icon: 'stats' }));
      if ((s.misfires || []).length) L.appendChild(card('Misfires: the bot\'s strikes taken back within a day', [el('p', { class: 'eldr-small eldr-muted', text: 'A filter with many taken back is too strict: loosen it or switch it off.' }),
        table(['Filter', 'Strikes', 'Taken back', ''], s.misfires.map(function (mf) { return [mf.name, mf.strikes, mf.undone, mf.pct + '%']; }))], { icon: 'warn', cls: 'warn' }));
      if ((s.tests || []).length) L.appendChild(card('Test mode: would have', [table(['Filter', 'Times'], s.tests.map(function (x) { return [x.name, x.n]; }))], { icon: 'test' }));
      [['Top reasons', s.reasons, 'list'], ['Who acted', s.by, 'people'], ['What the filters caught', s.filters, 'mod']].forEach(function (c) {
        var xs = c[1] || [], top = Math.max.apply(null, xs.map(function (x) { return x.n; }).concat([1]));
        R.appendChild(card(c[0], xs.length ? xs.map(function (x) {
          return el('div', { class: 'mgr-vote' }, [mgrRow([el('span', { class: 'mgr-grow', text: x.name }), el('span', { class: 'mgr-r eldr-small', text: String(x.n) })]), mgrBar(100 * x.n / top, true)]);
        }) : [el('p', { class: 'eldr-muted', text: 'Nobody.' })], { icon: c[2] }));
      });
    }
    // 1.73.0 (28 Dec): the Archive (the 24/7 rerun channel): its weekly numbers and moderation, counts only
    function drawArchive(j) {
      var ws = j.archive;
      if (!ws) { main.appendChild(empty('The Archive isn\'t running.')); return; }
      var hh = function (xs) { return (xs || []).map(function (x) { return (x.hour < 10 ? '0' : '') + x.hour + ':00 (' + x.avg + ')'; }).join(', ') || 'not enough yet'; };
      main.appendChild(el('p', { class: 'eldr-note', text: 'The Archive\'s chat is moderated by the forge, strictly: no warnings, a timeout at once. Its timeouts, bans and removals are in Now and People too (marked Archive). A report of last week goes to the Discord mod log every Monday morning.' }));
      ws.forEach(function (w) {
        var mo = w.moderation || {};
        var fol = w.followers == null ? 'not read yet' : w.followers + (w.newFollowers != null ? ' (' + (w.newFollowers >= 0 ? '+' : '') + w.newFollowers + ')' : '');
        main.appendChild(card('Week ' + w.week + (w.current ? ' (so far)' : ''), [
          el('div', { class: 'mgr-stats', style: { marginBottom: '10px' } }, [mgrStat('Viewers', w.avgViewers, 'peak ' + w.peak), mgrStat('Hours watched', w.hoursWatched, 'over ' + w.hoursLive + ' live'),
            mgrStat('Timeouts', mo.timeouts), mgrStat('Bans', mo.bans), mgrStat('Removed', mo.removed)]),
          table(['', ''], [
            ['Viewers', w.avgViewers + ' on average, peak ' + w.peak],
            ['Hours', w.hoursWatched + ' watched over ' + w.hoursLive + ' live'],
            ['Best hours (Stockholm)', hh(w.bestHours)],
            ['Quietest hours', hh(w.worstHours)],
            ['Chat', w.messages + ' messages from ' + w.chatters + ' people (' + w.chatPerHour + ' an hour)'],
            ['Followers', fol],
            ['The library', w.unearths + ' unearthed, ' + w.votes + ' votes'],
            ['Moderation', mo.timeouts + ' timeouts, ' + mo.bans + ' bans (' + mo.bansCopied + ' from Eldritzh\'s ban list), ' + mo.removed + ' removed (' + mo.firstTimers + ' first messages), ' + mo.held + ' held by AutoMod'],
            ['Caught by', Object.keys(mo.byFilter || {}).map(function (x) { return x + ' ' + mo.byFilter[x]; }).join(', ') || 'nothing']]),
          (w.topRecordings || []).length ? el('p', { class: 'eldr-small eldr-muted', text: 'Held viewers best: ' + w.topRecordings.map(function (r) { return r.title + ' [' + r.code + '] ' + r.avg; }).join(' · ') }) : null], { icon: 'archive' }));
      });
    }
    function drawSettings(j) {
      var files = j.files || {}, set = j.settings || {};
      main.appendChild(el('p', { class: 'eldr-note', text: (j.editable ? 'You can change these; Streamer.bot saves them in a few seconds. ' : 'Only Dave can change these. ') + 'The same files as in Streamer.bot\'s moderation folder, and the same as !mod in chat.' + (j.updated ? ' Last sent ' + ago(j.updated) + '.' : ' Streamer.bot hasn\'t sent them yet.') }));
      var rows = Object.keys(set).sort().map(function (k) {
        var inp = el('input', { class: 'eldr-search', type: 'text', value: set[k] || '', 'aria-label': k, disabled: j.editable ? null : 'disabled' });
        return [k, j.editable ? el('form', { class: 'eldr-keyrow', onsubmit: function (ev) { ev.preventDefault(); op('!mod set ' + k + ' ' + inp.value.trim(), draw); } }, [inp, el('button', { class: 'eldr-chip', type: 'submit', text: 'Save' })]) : (set[k] || '')];
      });
      main.appendChild(card('Settings', [el('p', { class: 'eldr-small eldr-muted', text: 'steps: what each strike does (warn, final, or a timeout in seconds) · trustLevel: the Codex level from which people may post links · editors: broadcaster or mods.' }), table(['Setting', 'Value'], rows)], { icon: 'settings' }));
      var cols = el('div', { class: 'mgr-cols' });
      MOD_FILES.forEach(function (f) {
        var ta = el('textarea', { class: 'mod-file', rows: Math.min(24, Math.max(6, (files[f[0]] || '').split('\n').length + 1)), spellcheck: 'false', 'aria-label': f[1] });
        ta.value = files[f[0]] || ''; if (!j.editable) ta.readOnly = true;
        cols.appendChild(card(f[1], [el('p', { class: 'eldr-small eldr-muted', text: f[2] }), ta].concat(j.editable ? [el('button', { class: 'eldr-chip', type: 'button', text: 'Save ' + f[1].toLowerCase(), onclick: function () { op('!mod file ' + f[0] + '\n' + ta.value, draw); } })] : []), { icon: 'list' }));
      });
      main.appendChild(cols);
    }
    function refreshNow() {
      return get({ view: 'now' }).then(function (r) { if (r.j && r.j.ok) { st.now = r.j.now || {}; st.who = r.j; status(); } }).catch(function () {});
    }
    function draw() {
      try { history.replaceState(null, '', '#' + st.tab); } catch (e) {}
      var q = { view: st.tab };
      if (st.tab === 'people') q.q = st.q;
      if (st.tab === 'stats') q.days = st.days;
      return get(q).then(function (res) {
        main.innerHTML = ''; flags.innerHTML = '';
        if (res.status === 401) { main.appendChild(el('div', { class: 'eldr-staffbar off', text: staffGone(res) })); main.appendChild(staffSignIn()); return; }
        if (!res.j || !res.j.ok) { main.appendChild(empty((res.j && res.j.error) || 'The moderation page could not be loaded.')); return; }
        me.admin = !!res.j.admin;
        st.who = res.j;
        if (st.tab === 'now') { st.now = res.j.now || {}; status(); } else { status(); refreshNow(); }
        if (res.j.test) flags.appendChild(el('div', { class: 'eldr-staffbar off', text: '🧪 Test mode is on: the filters only log what they would have done. Nobody is noted, warned or removed by the bot.' }));
        if (res.j.presets) flags.appendChild(el('p', { class: 'eldr-small eldr-muted', text: 'Format presets are on: a running format may change the filters for the night.' }));
        return st.tab === 'people' ? drawPeople(res.j) : st.tab === 'stats' ? drawStats(res.j) : st.tab === 'archive' ? drawArchive(res.j) : st.tab === 'settings' ? drawSettings(res.j) : drawNow(res.j);
      }).catch(function () { main.innerHTML = ''; main.appendChild(empty('The moderation page is out of reach right now (the forge may be offline).')); });
    }
    status();
    out.push(m.root);
    // the status bar keeps itself up to date (a minute at a time, while the page is seen); the Now view too, unless someone is typing in it
    st.timer = setInterval(function () {
      if (document.visibilityState === 'hidden' || !document.body.contains(m.root)) return;
      var typing = document.activeElement && main.contains(document.activeElement) && /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName);
      if (st.tab === 'now' && !typing) draw(); else refreshNow();
    }, 60000);
    return draw().then(function () { return out; });
  }

  // ================================================================== SOUNDS (sounds.txt)
  var WHO = { viewer: 'Everyone', sub: 'Subscribers & members', special: 'Special folks', vip: 'VIPs', mod: 'Mods' };
  function priceText(p) {
    p = String(p || '').trim().toLowerCase();
    if (p === '' ) return '';
    if (p === 'free' || p === '0') return 'Free';
    var m = p.match(/^(\d+)\s*(p|e)$/);
    if (m) { var n = +m[1]; return m[2] === 'p' ? n + (n === 1 ? ' Pact' : ' Pacts') : n + (n === 1 ? ' Eldritch Pact' : ' Eldritch Pacts'); }
    if (/^\d+$/.test(p)) return num(+p) + ' Madness';
    return p;
  }
  function secsText(s) { s = +s || 0; return s <= 0 ? 'none' : s < 120 ? s + ' s' : Math.round(s / 60) + ' min'; }
  function sounds(ctx) {
    return load('sounds.json').then(function (d) {
      var list = d.sounds || [], st = ctx.state;
      var out = [head(ctx.opts, 'Sounds', 'Make the stream scream',
        'Type a sound\'s name in chat to play it on stream. Each one has its own price, cooldown and audience.')];
      var engineOff = d.enabled === false;
      if (engineOff) out.push(el('p', { class: 'eldr-note', text: 'The sound engine is silenced right now. Open a group to see what plays when it is back.' }));
      var notes = [];
      if (d.happyHour) notes.push('Happy hour makes Madness prices cheaper (Pacts are never discounted).');
      if (list.some(function (s) { return s.bits > 0; })) notes.push('Cheer bits or send a Super Chat with the sound\'s name in the message (like <code>!steven</code>) to play it with money' + (d.moneyAnyTier ? ', whoever you are.' : '.'));
      if (list.some(function (s) { return s.others; })) notes.push('<strong>Unlock</strong> means anyone outside that audience can still play it, for that price.');
      if (d.userCooldown > 0) notes.push('You can play one sound every ' + secsText(d.userCooldown) + '.');
      if (notes.length) out.push(el('section', { class: 'eldr-card' }, [el('h2', { text: 'How it works' }), el('ul', null, notes.map(function (n) { return el('li', { html: n }); })), el('p', { class: 'eldr-muted eldr-small', html: '<code>!sounds</code> in chat lists the sounds open to you with your price. <code>!sound info &lt;name&gt;</code> tells you everything about one.' })]));
      if (!list.length) { out.push(empty('No sounds yet.')); return out.concat(foot(d.updated)); }
      if (!st.who) st.who = 'all';
      var tools = el('div', { class: 'pa-tools' });
      var filters = [['all', 'All'], ['viewer', 'Everyone'], ['sub', 'Subscribers'], ['special', 'Special folks'], ['bits', 'With bits']];
      var chips = el('div', { class: 'eldr-chips', style: { margin: '0' } });
      var search = el('input', { class: 'eldr-search', type: 'search', placeholder: 'Find a sound…', 'aria-label': 'Find a sound', value: st.q || '' });
      tools.appendChild(chips); tools.appendChild(search);
      var box = el('div');
      function draw() {
        chips.innerHTML = '';
        filters.forEach(function (f) { chips.appendChild(el('button', { class: 'eldr-chip', type: 'button', 'aria-pressed': String(st.who === f[0]), text: f[1], onclick: function () { st.who = f[0]; draw(); } })); });
        box.innerHTML = '';
        var q = (st.q || '').toLowerCase().replace(/^!/, '');
        var groups = {}, order = [];
        list.forEach(function (s) {
          if (st.who === 'bits' ? !(s.bits > 0) : st.who !== 'all' && (s.who || []).indexOf(st.who) < 0) return;
          var hay = (s.id + ' ' + (s.label || '') + ' ' + (s.aliases || []).join(' ')).toLowerCase();
          if (q && hay.indexOf(q) < 0) return;
          var g = s.group || 'Sounds';
          if (!groups[g]) { groups[g] = []; order.push(g); }
          groups[g].push(s);
        });
        if (!order.length) { box.appendChild(empty('No sound matches that.')); return; }
        order.forEach(function (g) {
          var t = el('table', { class: 'stack' });
          t.appendChild(el('thead', null, el('tr', null, ['Command', 'Who', 'Price', 'Cooldown'].map(function (x) { return el('th', { text: x }); }))));
          var tb = el('tbody');
          groups[g].forEach(function (s) {
            var pr = s.price || {}, parts = [];
            if (pr.base) parts.push(priceText(pr.base));
            Object.keys(pr).forEach(function (k) { if (k !== 'base') parts.push((WHO[k] || k) + ': ' + priceText(pr[k])); });
            var who = (s.who || []).map(function (w) { return WHO[w] || w; }).join(' or ');
            var tr = el('tr', null, [
              el('td', null, [el('code', { text: '!' + s.id }), ' ', el('strong', { text: s.label || '' }), s.off || engineOff ? offTag('silenced') : null,
                (s.aliases || []).length ? el('div', { class: 'eldr-small eldr-muted', text: 'also ' + s.aliases.map(function (a) { return '!' + a; }).join(', ') }) : null]),
              el('td', null, [who, s.others ? el('div', { class: 'eldr-small eldr-muted', text: 'Others: unlock for ' + priceText(s.others) }) : null]),
              el('td', null, [parts.join(' · '), s.bits > 0 ? el('div', { class: 'eldr-small eldr-muted', text: 'or cheer ' + num(s.bits) + ' bits' }) : null]),
              el('td', { text: secsText(s.cooldown) })
            ]);
            tb.appendChild(s.off || engineOff ? offRow(tr) : tr);
          });
          t.appendChild(tb);
          var card = el('section', { class: 'eldr-card' }, [el('h2', { text: g.charAt(0).toUpperCase() + g.slice(1) }), t]);
          // the whole engine off, or every sound in the group silenced: fold the group to its name (opens while searching)
          if (engineOff || list.every(function (s) { return (s.group || 'Sounds') !== g || s.off; })) { foldOff(card, 'silenced'); if (q) card.classList.add('eldr-peek'); }
          box.appendChild(card);
        });
      }
      search.addEventListener('input', function () { st.q = search.value; draw(); });
      draw();
      out.push(tools, box, foot(ctx.site && ctx.site.files && ctx.site.files['sounds.json']));
      return out;
    });
  }

  // ================================================================== BESTIARY (beings, families, every enemy, legends)
  var GROUPS = { mythos: 'The Mythos', otherworld: 'The Otherworld', legend: 'Legends' };
  var DEPTH = { shallow: 'Shallows', deep: 'Deep', abyss: 'Abyss' };
  var WHERE = { deep: 'the Deep', abyss: 'the Abyss', any: 'any depth', raid: 'raid boss', shallow: 'the Shallows' };
  // 1.30.0 (10 Dec): the Wall of the Fallen: who fell in the Delve this week with their epitaphs, the week's trial board
  // and the bounties on the Delve's nemeses (the forge's /web/wall; hidden names are counted, never named)
  function wall(ctx) {
    var api = ctx.site && ctx.site.staffApi;
    var top = [head(ctx.opts, 'The Wall of the Fallen', 'Remember them, briefly',
      'Everyone the Delve kept this week, and what was carved for them. Below: this week\'s Black Pyramid and the nemeses with a price on their heads.')];
    if (!api) { top.push(el('p', { class: 'eldr-note', text: 'The Wall appears here once the forge address is set.' })); return top; }
    return fetch(api.replace(/\/+$/, '') + '/web/wall', { cache: 'no-store', credentials: 'omit' }).then(function (r) { return r.json(); })
      .then(function (d) {
        if (!d || !d.ok) throw new Error('no data');
        var out = top.slice();
        var fallen = d.fallen || [];
        var wallCard = el('section', { class: 'eldr-card' }, [el('h2', { text: '🪦 The last ' + (d.days || 7) + ' days' })]);
        if (!fallen.length) wallCard.appendChild(el('p', { class: 'eldr-muted', text: 'Nobody fell. The Delve is hungry.' }));
        else {
          var grid = el('div', { class: 'eldr-grid' });
          fallen.forEach(function (f) {
            grid.appendChild(el('article', { class: 'ci' }, [
              el('div', { class: 'eldr-row' }, [el('h3', { text: f.name }), el('span', { class: 'eldr-badge', text: f.ladder + ' ' + f.depth })]),
              f.epitaph ? el('p', { class: 'eldr-small', style: { fontStyle: 'italic', margin: '6px 0' }, text: '“' + f.epitaph + '”' }) : null,
              el('div', { class: 'eldr-small eldr-muted', text: (f.killer ? 'Taken by ' + f.killer + ' · ' : '') + num(f.haul) + ' Madness lost · ' + ago(f.at) })
            ]));
          });
          wallCard.appendChild(grid);
        }
        if (d.unnamed) wallCard.appendChild(el('p', { class: 'eldr-small eldr-muted', text: '…and ' + d.unnamed + ' who asked not to be named.' }));
        out.push(wallCard);
        var nc = namedCard(d.named);
        if (nc) out.push(nc);
        // 1.32.0 (13 Dec): the Black Pyramid's week (it replaced the weekly trial)
        var py = d.pyramid;
        if (py) {
          var pb = py.board || [], pf = py.fallen || [], pl = py.live || [];
          out.push(el('section', { class: 'eldr-card' }, [el('h2', { text: '🔺 The Black Pyramid: ' + py.height + ' levels · ' + (py.rule || '') }),
            el('p', { class: 'eldr-small eldr-muted', html: esc(py.ruleText || '') + ' One life, the same doors for everyone this week; at the gate: ' + esc((py.weapons || []).join(', ')) + '. <code>!pyramid</code> on stream, <code>/pyramid climb</code> in Discord. <a href="https://eldritzh.com/pages/the-black-pyramid">How it works</a>' }),
            pb.length ? blockNode({ type: 'table', head: ['Climber', 'Reached', 'Runs', 'Kills'], rows: pb.map(function (r, i) { return [(i + 1) + '. ' + r.name, r.throne ? '👑 the throne' : 'level ' + r.level, String(r.runs), String(r.kills)]; }) })
              : el('p', { class: 'eldr-muted', text: 'Nobody has climbed it yet this week.' }),
            pl.length ? el('p', { class: 'eldr-small', text: 'Climbing now: ' + pl.map(function (r) { return r.name + ' (level ' + r.level + ')'; }).join(', ') }) : null,
            pf.length ? el('p', { class: 'eldr-small eldr-muted', text: 'Fallen in the Pyramid this week: ' + pf.map(function (r) { return r.name + ' on level ' + r.level + (r.killer ? ' (' + r.killer + ')' : ''); }).join(' · ') }) : null]));
        }
        var t = d.trial, b = (t || {}).board || [];
        if (t) out.push(el('section', { class: 'eldr-card' }, [el('h2', { text: '⏳ This week\'s trial: ' + (t.ladder || '') }),
          el('p', { class: 'eldr-small eldr-muted', html: 'The same rooms for everyone this week. <code>!delve trial &lt;stake&gt;</code> on stream, <code>/delve trial</code> in Discord. The best run gets a deed when the week turns.' }),
          b.length ? blockNode({ type: 'table', head: ['Delver', 'Depth', ''], rows: b.map(function (r, i) { return [(i + 1) + '. ' + r.name, String(r.depth), r.survived ? '✓ came back' : '☠']; }) })
            : el('p', { class: 'eldr-muted', text: 'Nobody has tried yet.' })]));
        var bn = d.bounties || [];
        out.push(el('section', { class: 'eldr-card' }, [el('h2', { text: '💰 Bounties in the Delve' }),
          el('p', { class: 'eldr-small eldr-muted', text: 'Nemeses born in the Delve grow a price with every delver they beat, and climb deeper as they win. They hunt their delvers on every ladder; beat one, wherever, to collect.' }),
          bn.length ? blockNode({ type: 'table', head: ['Nemesis', 'Where', 'Climbed', 'Bounty'], rows: bn.map(function (r) { return [r.name, r.ladder, r.step ? String(r.step) : '–', num(r.bounty) + ' Madness']; }) })
            : el('p', { class: 'eldr-muted', text: 'No price on anything down there right now.' })]));
        return out;
      }).catch(function () { top.push(el('p', { class: 'eldr-note', text: 'The Wall is dark right now. Try again in a minute.' })); return top; });
  }

  // 1.66.0 (25 Dec): the viewer-named monsters (the forge's /web/wall "named"; empty while the system rests)
  function namedCard(list) {
    if (!list || !list.length) return null;
    return el('section', { class: 'eldr-card' }, [el('h2', { text: '🩸 Named in the deep' }),
      el('p', { class: 'eldr-small eldr-muted', text: 'Monsters that carry a name chat gave them. They can turn up in the Delve and the Descend, and drop what their family drops. When one takes a delver, the one who named it is paid. Names are earned, never bought.' }),
      el('div', { class: 'eldr-grid' }, list.map(function (n) {
        return el('article', { class: 'ci' }, [
          el('div', { class: 'eldr-row' }, [el('h3', { text: n.name }), el('span', { class: 'eldr-badge', text: n.family || n.type || '' })]),
          n.line ? el('p', { class: 'eldr-small', style: { fontStyle: 'italic', margin: '6px 0' }, text: '“' + n.line + '”' }) : null,
          el('div', { class: 'eldr-small eldr-muted', text: (n.by ? 'Named by ' + n.by + ' · ' : '') + 'turns up ' + (n.where || 'everywhere') + (n.taken ? ' · has taken ' + num(n.taken) + (n.taken === 1 ? ' delver' : ' delvers') : '') })
        ]);
      }))]);
  }
  function namedLater(ctx, holder) {
    var api = ctx.site && ctx.site.staffApi;
    if (!api) return;
    fetch(api.replace(/\/+$/, '') + '/web/wall', { cache: 'no-store', credentials: 'omit' }).then(function (r) { return r.json(); })
      .then(function (d) { var c = d && d.ok ? namedCard(d.named) : null; if (c) holder.appendChild(c); }).catch(function () { });
  }

  function bestiary(ctx) {
    return load('bestiary.json').then(function (d) {
      var st = ctx.state, fams = d.families || [], beings = d.beings || [], horrors = d.horrors || [], weapons = d.weapons || [];
      var famById = {}; fams.forEach(function (f) { famById[f.id] = f; });
      var foeCount = fams.reduce(function (a, f) { return a + (f.foes || []).length; }, 0);
      var out = [head(ctx.opts, 'The Bestiary', 'What waits beneath the stream', '')];
      out.push(el('div', { class: 'eldr-stats' }, [
        el('div', { class: 'eldr-stat' }, [el('b', { text: num(beings.length) }), el('span', { text: 'Beings' })]),
        el('div', { class: 'eldr-stat' }, [el('b', { text: num(fams.length) }), el('span', { text: 'Families' })]),
        el('div', { class: 'eldr-stat' }, [el('b', { text: num(foeCount) }), el('span', { text: 'Enemies of the deep' })]),
        el('div', { class: 'eldr-stat' }, [el('b', { text: num(horrors.length) }), el('span', { text: 'Legendary horrors' })])
      ]));
      var namedHolder = el('div');               // 1.66.0: Named in the deep, filled from the forge when it answers
      out.push(namedHolder); namedLater(ctx, namedHolder);
      var search = el('input', { class: 'eldr-search', type: 'search', placeholder: 'Find a creature…', 'aria-label': 'Find a creature', value: st.q || '' });
      out.push(search);
      var searchables = [];   // {node, hay, parent?}

      // Beings
      if (beings.length) {
        var grid = el('div', { class: 'eldr-grid' });
        beings.forEach(function (b) {
          var card = el('article', { class: 'ci' }, [
            el('div', { class: 'eldr-row' }, [el('h3', { text: b.name }), b.typeLabel ? el('span', { class: 'eldr-badge green', text: b.typeLabel }) : null]),
            b.hint ? el('p', { class: 'eldr-small', style: { fontStyle: 'italic', margin: '6px 0' }, text: b.hint }) : null,
            el('div', { class: 'eldr-small eldr-muted', text: num(b.madness[0]) + '–' + num(b.madness[1]) + ' Madness' + (b.ichor ? ' · ' + b.ichor + ' Ichor' : '') + (b.seconds ? ' · gone after ' + secsText(b.seconds) : '') }),
            (b.aliases || []).length ? el('div', { class: 'eldr-small eldr-muted', text: 'Also answers to: ' + b.aliases.join(', ') }) : null
          ]);
          grid.appendChild(card);
          searchables.push({ node: card, hay: (b.name + ' ' + (b.aliases || []).join(' ') + ' ' + (b.typeLabel || '')).toLowerCase() });
        });
        out.push(el('section', { class: 'eldr-card' }, [el('h2', { text: 'Beings' }),
          el('p', { class: 'eldr-muted eldr-small', html: 'They break through onto the stream itself. Before one appears, chat gets a hint of what kind of thing is coming. Type its name to banish it; <code>!pour</code> Ichor into the tear for a bigger reward.' }), grid]));
      }

      // Elite Beings (11 Nov): the ones the congregation has driven back; the others stay unnamed
      var eli = d.elites;
      if (eli) {
        var seen = eli.banished || [];
        out.push(el('section', { class: 'eldr-card' }, [
          el('div', { class: 'eldr-row' }, [el('h2', { text: 'Elite Beings' }), eli.beings ? el('span', { class: 'eldr-badge', text: seen.length + ' of ' + eli.beings + ' driven back' }) : null]),
          el('p', { class: 'eldr-muted eldr-small', html: 'Now and then a Being comes through as an Elite. Its name does not banish it: every message in chat is a blow, and everyone who fought is rewarded when it falls. <code>!banished</code> shows the ones you helped drive back.' }),
          seen.length ? el('div', { class: 'eldr-grid' }, seen.map(function (b) {
            return el('article', { class: 'ci bound' }, [el('h3', { text: b.name }), el('div', { class: 'eldr-small eldr-muted', text: 'Driven back by ' + num(b.souls) + (b.souls === 1 ? ' soul' : ' souls') })]);
          })) : el('p', { class: 'eldr-muted', text: 'No Elite has been driven back yet.' })]));
      }

      // Families, by group
      ['mythos', 'otherworld', 'legend'].concat(Object.keys(fams.reduce(function (a, f) { if (!GROUPS[f.group]) a[f.group] = 1; return a; }, {}))).forEach(function (g) {
        var list = fams.filter(function (f) { return f.group === g; });
        if (!list.length) return;
        var sec = el('section', { class: 'eldr-card' }, [el('h2', { text: GROUPS[g] || g })]);
        if (g === 'legend') sec.appendChild(el('p', { class: 'eldr-muted eldr-small', text: 'Legend families have no lord and no Gate Key; their horrors only turn up rarely, and their materials come from them.' }));
        list.forEach(function (f) {
          var foes = (f.foes || []).slice().sort(function (a, b) { var o = { shallow: 1, deep: 2, abyss: 3 }; return (o[a.depth] || 0) - (o[b.depth] || 0); });
          var legends = horrors.filter(function (h) { return h.family === f.id; });
          var det = el('details', null, [el('summary', null, [el('span', { class: 't', text: f.label }),
            el('span', { class: 'eldr-small eldr-muted', style: { fontFamily: 'inherit', fontWeight: '400' }, text: (foes.length ? foes.length + (foes.length === 1 ? ' enemy' : ' enemies') : legends.length + (legends.length === 1 ? ' horror' : ' horrors')) + (f.lord ? ' · lord: ' + f.lord : '') })])]);
          var body = el('div', { class: 'ab' });
          if (f.lord) body.appendChild(el('p', null, [el('strong', { text: 'Lord: ' + f.lord + '. ' }), el('em', { text: f.lordLine || '' })]));
          var mats = f.materials || {};
          body.appendChild(el('p', { class: 'eldr-small' }, [el('strong', { text: 'Drops: ' }),
            (mats.common || []).join(', '), (mats.rare || []).length ? ' · rare: ' + mats.rare.join(', ') : '', (mats.boss || []).length ? ' · from the lord: ' + mats.boss.join(', ') : '',
            f.lure ? ' · lure: ' + f.lure : '']));
          if ((f.beings || []).length) body.appendChild(el('p', { class: 'eldr-small' }, [el('strong', { text: 'Beings of this kind: ' }), f.beings.join(', ')]));
          if (foes.length) {
            var t = el('table', { class: 'stack' });
            t.appendChild(el('thead', null, el('tr', null, [el('th', { text: 'Enemy' }), el('th', { text: 'Where' }), el('th', { text: 'Encounter' })])));
            var tb = el('tbody');
            foes.forEach(function (x) {
              var tr = el('tr', null, [el('td', null, el('strong', { text: x.name })), el('td', { text: x.depth ? DEPTH[x.depth] || x.depth : 'Descend' }),
                el('td', { class: 'eldr-small', style: { fontStyle: x.line ? 'italic' : 'normal' }, text: x.line || '' })]);
              tb.appendChild(tr);
              searchables.push({ node: tr, hay: (x.name + ' ' + f.label).toLowerCase(), det: det });
            });
            t.appendChild(tb); body.appendChild(t);
          }
          if (legends.length) body.appendChild(el('p', { class: 'eldr-small' }, [el('strong', { text: 'Legendary horrors: ' }), legends.map(function (h) { return h.name + ' (' + (WHERE[h.where] || h.where) + ')'; }).join(', ')]));
          det.appendChild(body); sec.appendChild(det);
          searchables.push({ node: det, hay: (f.label + ' ' + (f.lord || '') + ' ' + (f.beings || []).join(' ')).toLowerCase(), isDet: true });
        });
        out.push(sec);
      });

      // legendary horrors and weapons
      if (horrors.length) {
        var t2 = el('table', { class: 'stack' }), tb2 = el('tbody');
        t2.appendChild(el('thead', null, el('tr', null, [el('th', { text: 'Horror' }), el('th', { text: 'Where' }), el('th', { text: 'It appears' })])));
        horrors.forEach(function (h) {
          var tr = el('tr', null, [el('td', null, el('strong', { text: h.name })), el('td', { text: WHERE[h.where] || h.where }), el('td', { class: 'eldr-small', style: { fontStyle: 'italic' }, text: h.line || '' })]);
          tb2.appendChild(tr); searchables.push({ node: tr, hay: h.name.toLowerCase() });
        });
        t2.appendChild(tb2);
        out.push(el('section', { class: 'eldr-card' }, [el('h2', { text: 'Legendary horrors' }),
          el('p', { class: 'eldr-muted eldr-small', text: 'Rare in the deep and the abyss, harder to beat and better paid. The raid bosses answer when the streamer summons a raid.' }), t2]));
      }
      if (weapons.length) {
        var t3 = el('table', { class: 'stack' }), tb3 = el('tbody');
        t3.appendChild(el('thead', null, el('tr', null, [el('th', { text: 'Weapon' }), el('th', { text: 'Kind' }), el('th', { text: 'Wielder' })])));
        weapons.forEach(function (w) {
          var tr = el('tr', null, [el('td', null, el('strong', { text: w.name })), el('td', { text: w.type }), el('td', { text: w.wielder })]);
          tb3.appendChild(tr); searchables.push({ node: tr, hay: (w.name + ' ' + w.wielder).toLowerCase() });
        });
        t3.appendChild(tb3);
        out.push(el('section', { class: 'eldr-card' }, [el('h2', { text: 'Legendary weapons' }),
          el('p', { class: 'eldr-muted eldr-small', text: 'Fate hands one out now and then in duels and descents, and sealing a boon makes it likelier. Sometimes the wielder steps out of legend to fight beside you.' }), t3]));
      }
      function filter() {
        var q = (st.q || '').trim().toLowerCase();
        searchables.forEach(function (s) { if (!s.isDet) s.node.style.display = !q || s.hay.indexOf(q) >= 0 ? '' : 'none'; });
        searchables.forEach(function (s) {
          if (!s.isDet) return;
          var any = !q || s.hay.indexOf(q) >= 0 || Array.prototype.some.call(s.node.querySelectorAll('tbody tr'), function (tr) { return tr.style.display !== 'none'; });
          if (s.hay.indexOf(q) >= 0 && q) s.node.querySelectorAll('tbody tr').forEach(function (tr) { tr.style.display = ''; });
          s.node.style.display = any ? '' : 'none';
          if (q) s.node.open = any;
        });
      }
      search.addEventListener('input', function () { st.q = search.value; filter(); });
      if (st.q) filter();
      out.push(foot(ctx.site && ctx.site.files && ctx.site.files['bestiary.json']));
      return out;
    });
  }

  // ================================================================== CONGREGATION (cults, Tsathoggua, nemeses, depths, clips)
  function congregation(ctx) {
    return Promise.all([load('congregation.json'), loadOpt('codex.json')]).then(function (r) {
      var d = r[0] || {}, cx = r[1] || {};
      var out = [head(ctx.opts, 'The Congregation', 'The state of the dark', '')];
      // cults
      var cu = d.cults;
      if (cu && cu.list) {
        var max = Math.max.apply(null, cu.list.map(function (c) { return c.glory || 0; }).concat([1]));
        var reign = cu.list.filter(function (c) { return c.id === cu.reigning; })[0];
        var grid = el('div', { class: 'eldr-grid' });
        cu.list.forEach(function (c, i) {
          grid.appendChild(el('article', { class: 'ci' + (c.id === cu.reigning ? ' bound' : '') }, [
            el('div', { class: 'eldr-row' }, [el('h3', null, [el('span', { class: 'id', text: '#' + (i + 1) }), c.deity]), c.id === cu.reigning ? el('span', { class: 'eldr-badge gold', text: 'Reigning' }) : null]),
            el('div', { class: 'eldr-small eldr-muted', text: c.name }),
            bar(pct(c.glory, max), c.id === cu.reigning ? 'gold' : ''),
            el('div', { class: 'eldr-row eldr-small' }, [el('span', { text: num(c.glory) + ' glory' }), el('span', { class: 'eldr-muted', text: c.members + ' faithful' })]),
            el('div', { class: 'eldr-small', text: 'Boon: ' + c.boon })
          ]));
        });
        out.push(el('section', { class: 'eldr-card' }, [el('div', { class: 'eldr-row' }, [el('h2', { text: 'The cults' }), el('span', { class: 'eldr-badge', text: 'Glory in ' + (function (m) { var x = new Date((m || '') + '-01T12:00:00Z'); return isNaN(x) ? 'this month' : x.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' }); })(cu.month) })]),
          reign ? el('p', { html: '<strong>' + esc(reign.deity) + '</strong> reigns, crowned last month.' }) : null,
          grid, el('p', { class: 'eldr-muted eldr-small', html: 'Join with <code>!cult join &lt;name&gt;</code>. Everything you do earns your cult glory; the winners of the month are rewarded.' })]));
      }
      // Tsathoggua
      var ts = d.tsathoggua;
      if (ts) {
        var rows = function (l) { var t = el('table', { class: 'cx-top' }), tb = el('tbody'); l.forEach(function (x, i) { tb.appendChild(el('tr', null, [el('td', { text: '#' + (i + 1) }), el('td', { text: x.name }), el('td', { class: 'num', text: num(x.fed) })])); }); t.appendChild(tb); return t; };
        out.push(el('section', { class: 'eldr-card' }, [
          el('div', { class: 'eldr-row' }, [el('h2', { text: 'Tsathoggua' }), el('span', { class: 'eldr-badge ' + (ts.asleep ? 'teal' : 'green'), text: ts.sealed ? 'Sealed' : ts.asleep ? 'Full and asleep' : 'Hungry' })]),
          bar(ts.pct, 'gold'),
          el('div', { class: 'eldr-row eldr-small' }, [el('span', { text: ts.pct + '% full' }), el('span', { class: 'eldr-muted', text: num(ts.full) + ' / ' + num(ts.target) })]),
          (ts.now || []).length ? el('h3', { text: 'Feeding him now' }) : null, (ts.now || []).length ? rows(ts.now) : null,
          (ts.allTime || []).length ? el('h3', { text: 'His most devoted, all time' }) : null, (ts.allTime || []).length ? rows(ts.allTime) : null,
          el('p', { class: 'eldr-muted eldr-small', html: '<code>!feed 500</code>, <code>!feed pact</code> or Sanity on Twitch. Fill him and he sleeps, and blessings spill over the chat.' })]));
      }
      // the Stars (11 Nov): the Old Ones that fell, and the one in the sky now. Those still to come are a count.
      var sr = d.stars;
      if (sr) {
        var fallen = sr.fallen || [], now = sr.fallenNow || 0;
        out.push(el('section', { class: 'eldr-card' }, [
          el('div', { class: 'eldr-row' }, [el('h2', { text: 'The Stars Are Right' }), el('span', { class: 'eldr-badge' + (now ? ' gold' : ''), text: now + ' of ' + sr.total + ' Old Ones driven back' })]),
          sr.risen ? el('div', null, [
            el('div', { class: 'eldr-row' }, [el('strong', { text: sr.risen.name + ' is in the sky' }), sr.risen.hype ? el('span', { class: 'eldr-badge teal', text: 'Raised by a hype train' }) : null]),
            bar(Number(sr.risen.pct || 0), 'gold'),
            el('div', { class: 'eldr-small eldr-muted', text: 'Its might, as it stands. Strike it in chat before it fades.' })]) : null,
          sr.cycle > 0 ? el('p', { class: 'eldr-small', text: 'The whole roster has fallen ' + (sr.cycle === 1 ? 'once' : sr.cycle + ' times') + ' already, and risen again.' }) : null,
          fallen.length ? el('h3', { text: 'Driven back' }) : null,
          fallen.length ? el('ol', { class: 'cg-stars' }, fallen.map(function (n, i) { return el('li', { class: sr.cycle > 0 && i >= now ? 'eldr-muted' : '', text: n }); })) : el('p', { class: 'eldr-muted', text: 'None has fallen yet.' }),
          el('p', { class: 'eldr-muted eldr-small', html: 'A hype train raises the next Old One, each mightier than the last. Nobody knows who comes next until it rises. <code>!stars</code> in chat.' })]));
      }
      // nemeses
      var nm = d.nemeses;
      if (nm) {
        var card = function (n) {
          return el('article', { class: 'ci' + (n.warchief ? ' bound' : '') }, [
            el('div', { class: 'eldr-row' }, [el('h3', { text: n.name + (n.epithet ? (/^(the|of|from|who) /i.test(n.epithet) ? ' ' : ', ') + n.epithet : '') }),
              n.warchief ? el('span', { class: 'eldr-badge gold', text: 'Warchief' }) : n.ended ? el('span', { class: 'eldr-badge red', text: 'Slain ' + day(n.ended) }) : el('span', { class: 'eldr-badge', text: 'Level ' + n.level })]),
            el('div', { class: 'eldr-small eldr-muted', text: [n.kind, n.family, n.home ? DEPTH[n.home] || n.home : ''].filter(Boolean).join(' · ') }),
            el('div', { class: 'eldr-small', text: num(n.victims) + (n.victims === 1 ? ' victim' : ' victims') + (n.scars ? ' · ' + n.scars + (n.scars === 1 ? ' scar' : ' scars') : '') }),
            (n.traits || []).length ? el('div', { class: 'cd', style: { display: 'flex', flexWrap: 'wrap', gap: '6px', marginTop: '6px' } },
              n.traits.map(function (t) { return el('span', { class: 'eldr-badge ' + (t.kind === 'w' ? 'green' : 'red'), title: t.flavor || '', text: t.name }); })) : null
          ]);
        };
        var cap = el('div', { class: 'eldr-grid' }); (nm.captains || []).forEach(function (n) { cap.appendChild(card(n)); });
        var sec = el('section', { class: 'eldr-card' }, [el('div', { class: 'eldr-row' }, [el('h2', { text: 'The nemeses' }), el('span', { class: 'eldr-badge', text: nm.alive + ' alive · ' + nm.dead + ' slain' })]),
          (nm.captains || []).length ? cap : empty('No nemesis walks the dark right now.'),
          el('p', { class: 'eldr-muted eldr-small', html: 'Red traits make it stronger, green ones are its weaknesses (hover for what they do). <code>!nemesis board</code> in chat shows the same.' })]);
        if ((nm.slain || []).length) { var sl = el('div', { class: 'eldr-grid' }); nm.slain.forEach(function (n) { sl.appendChild(card(n)); }); sec.appendChild(el('h3', { text: 'Lately slain' })); sec.appendChild(sl); }
        out.push(sec);
      }
      // the depths (from the Codex boards)
      var want = [['delve_deepest_shallow', 'Deepest in the Shallows'], ['delve_deepest_deep', 'Deepest in the Deep'], ['delve_deepest_abyss', 'Deepest in the Abyss'], ['delve_deepest_nameless', 'Deepest in the Nameless City'], ['delve_deepest_knyan', "Deepest in K'n-yan"], ['delve_deepest_yuggoth', 'Deepest in Yuggoth'], ['delve_bottoms', 'Bottoms broken'], ['nemeses_slain', 'Nemeses slain'], ['warchiefs_slain', 'Warchiefs slain']];
      var boards = (cx.leaderboards || []);
      var tiles = el('div', { class: 'eldr-grid' }), anyB = false;
      want.forEach(function (w) {
        var b = boards.filter(function (x) { return x.stat === w[0]; })[0];
        var rowsB = b && (b.allTime || []).slice(0, 5);
        if (!rowsB || !rowsB.length) return;
        anyB = true;
        var t = el('table', { class: 'cx-top' }), tb = el('tbody');
        rowsB.forEach(function (x) { tb.appendChild(el('tr', null, [el('td', { text: '#' + x.rank }), el('td', { text: x.name }), el('td', { class: 'num', text: num(x.value) })])); });
        t.appendChild(tb);
        tiles.appendChild(el('article', { class: 'ci' }, [el('h3', { text: w[1] }), t]));
      });
      if (anyB) out.push(el('section', { class: 'eldr-card' }, [el('h2', { text: 'Hunters of the deep' }), tiles]));
      // clipomania
      if ((d.clipomania || []).length) {
        var t4 = el('table', { class: 'stack' }), tb4 = el('tbody');
        t4.appendChild(el('thead', null, el('tr', null, [el('th', { text: 'Month' }), el('th', { text: 'Champions' })])));
        d.clipomania.forEach(function (m) {
          var dt = new Date(m.month + '-01T12:00:00Z');
          tb4.appendChild(el('tr', null, [el('td', { text: isNaN(dt) ? m.month : dt.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' }) }),
            el('td', { text: m.top.map(function (x, i) { return (i + 1) + '. ' + x.name + ' (' + x.clips + ')'; }).join('   ') })]));
        });
        t4.appendChild(tb4);
        out.push(el('section', { class: 'eldr-card' }, [el('h2', { text: 'Clipomania champions' }),
          el('p', { class: 'eldr-muted eldr-small', text: 'Clip the stream on Twitch and post it in the Discord clips channel. Every month the top clippers win Pacts.' }), t4]));
      }
      if (out.length === 1) out.push(empty('The congregation has nothing to show yet.'));
      out.push(foot(d.updated));
      return out;
    });
  }

  // ================================================================== THE ESOTERIC ORDER (order.json, 5 Nov)
  function order(ctx) {
    return load('order.json').then(function (d) {
      d = d || {};
      var name = d.name || 'The Esoteric Order of the Tentacle';
      var out = [head(ctx.opts, name, 'Embrace the Tentacle',
        'Show up and the Order remembers. Every stream day you are here counts toward your rank: 25 ranks in five circles, the Oath at rank 13.')];
      var circles = d.circles || [], ranks = d.ranks || [], members = d.members || [];
      var ru = d.rules || {};
      out.push(el('section', { class: 'eldr-card' }, [
        el('h2', { text: 'How it works' }),
        el('p', { html: 'Chat on a stream day and it counts. <code>!order</code> shows your rank and what the next one needs. Your own sub adds ' +
          num(ru.subBonusDays || 0) + ' extra day a month.' }),
        ru.standingFromRank ? el('p', { html: 'From rank ' + ru.standingFromRank + ' you keep your <strong>good standing</strong> by being here ' +
          num(ru.standingDays) + ' days in every ' + num(ru.standingWindow) + '. Out of standing you are <em>astray</em>: the rank stays, the perks wait until you return.' }) : null
      ]));
      // the circles and their ranks
      if (circles.length) {
        var grid = el('div', { class: 'eldr-grid' });
        circles.forEach(function (c) {
          var rs = ranks.filter(function (r) { return r.circle === c.n; });
          var n = members.filter(function (m) { return m.circle === c.n; }).length;
          var t = el('table', { class: 'cx-top' }), tb = el('tbody');
          rs.forEach(function (r) {
            var perk = [r.weeklyPacts ? r.weeklyPacts + ' Pact' + (r.weeklyPacts === 1 ? '' : 's') + ' a week' : '', r.monthlyEldritch ? r.monthlyEldritch + ' Eldritch a month' : ''].filter(Boolean).join(', ');
            tb.appendChild(el('tr', null, [el('td', { text: r.n }), el('td', { text: r.name }), el('td', { class: 'num', title: perk, text: num(r.days) + ' d' })]));
          });
          t.appendChild(tb);
          grid.appendChild(el('article', { class: 'ci' }, [
            el('div', { class: 'eldr-row' }, [el('h3', { text: c.name }), el('span', { class: 'eldr-badge', text: n + (n === 1 ? ' soul' : ' souls') })]), t]));
        });
        out.push(el('section', { class: 'eldr-card' }, [el('h2', { text: 'The five circles' }), grid,
          el('p', { class: 'eldr-muted eldr-small', text: 'Days are stream days you were here. Hover a rank for its perks.' })]));
      }
      // the members, highest first
      if (members.length) {
        var t2 = el('table', { class: 'stack' }), tb2 = el('tbody');
        t2.appendChild(el('thead', null, el('tr', null, [el('th', { text: '' }), el('th', { text: 'Name' }), el('th', { text: 'Rank' }), el('th', { text: 'Days' })])));
        members.forEach(function (m, i) {
          tb2.appendChild(el('tr', null, [el('td', { text: '#' + (i + 1) }),
            el('td', null, [m.name, m.astray ? el('span', { class: 'eldr-badge red', style: { marginLeft: '6px' }, text: 'astray' }) : null]),
            el('td', { text: m.rank + ' · ' + m.rankName }), el('td', { class: 'num', text: num(m.days) })]));
        });
        t2.appendChild(tb2);
        out.push(el('section', { class: 'eldr-card' }, [el('div', { class: 'eldr-row' }, [el('h2', { text: 'The faithful' }), el('span', { class: 'eldr-badge', text: members.length + ' members' })]), t2]));
      } else out.push(empty('Nobody has been counted yet. Chat on a stream day to be the first.'));
      out.push(foot(d.updated));
      return out;
    });
  }

  // ================================================================== THE REMEMBRANCE (remembrance.json, 5 Nov)
  function remembrance(ctx) {
    return load('remembrance.json').then(function (d) {
      d = d || {};
      var ru = d.rules || {};
      var out = [head(ctx.opts, 'The Remembrance', 'Every month, the faithful are remembered',
        'At the start of each month the dark looks back at who kept it company. The most devoted become Heralds; a few more are drawn at random. Everyone gets something.')];
      out.push(el('section', { class: 'eldr-card' }, [
        el('div', { class: 'eldr-row' }, [el('h2', { text: d.monthName || 'Last month' }), el('span', { class: 'eldr-badge', text: num(d.devoted) + ' devoted' })]),
        el('p', { html: 'Be here at least <strong>' + num(ru.minDays) + '</strong> stream days in a month to be counted. Days, subs, gifts, bits, raids and tips give extra entries (up to ' +
          num(ru.maxEntries) + '). The top ' + num(ru.heralds) + ' become <strong>Heralds</strong>, about ' + num(ru.winnerPct) + '% more win a gift, and every devoted soul gets ' +
          num(ru.allMadness) + ' Madness.' })
      ]));
      var list = function (title, rows, cls) {
        if (!rows || !rows.length) return null;
        var t = el('table', { class: 'stack' }), tb = el('tbody');
        rows.forEach(function (r) {
          tb.appendChild(el('tr', null, [el('td', { text: r.name }), el('td', { class: 'eldr-muted', text: r.days ? r.days + ' days' : '' }),
            el('td', null, [r.gift || '', r.rare ? el('span', { class: 'eldr-badge gold', style: { marginLeft: '6px' }, text: 'rare' }) : null])]));
        });
        t.appendChild(tb);
        return el('section', { class: 'eldr-card' }, [el('h2', { text: title }), t]);
      };
      var h = list('Heralds', d.heralds), w = list('Remembered', d.winners);
      if (h) out.push(h);
      if (w) out.push(w);
      if (!h && !w) out.push(empty('No Remembrance has been drawn yet.'));
      if ((d.gifts || []).length) {
        var t3 = el('table', { class: 'stack' }), tb3 = el('tbody');
        t3.appendChild(el('thead', null, el('tr', null, [el('th', { text: 'Gift' }), el('th', { text: 'What it does' })])));
        d.gifts.forEach(function (g) {
          tb3.appendChild(el('tr', null, [el('td', null, [g.name, g.tier === 'rare' ? el('span', { class: 'eldr-badge gold', style: { marginLeft: '6px' }, text: 'rare' }) : null]),
            el('td', { class: 'eldr-small', text: g.what || '' })]));
        });
        t3.appendChild(tb3);
        out.push(el('section', { class: 'eldr-card' }, [el('h2', { text: 'What can be given' }), t3]));
      }
      out.push(foot(d.updated));
      return out;
    });
  }

  // ================================================================== RIFT SHARDS (11 Nov): live from the forge's /web/rift
  // What each shard is and who holds what (no odds: the public feed carries none since 11 Nov). 12 Nov: with a /shard key a viewer
  // also sees their own shards and opens their sealed ones (riftMine). Needs web_staffApi (site.staffApi).
  function rift(ctx) {
    var api = ctx.site && ctx.site.staffApi;
    var top = [head(ctx.opts, 'Rift Shards', 'Hold the tear in your hand',
      'Shards are effects you keep for later: get one now, fire it on stream whenever you like with !fx and its name.')];
    var how = el('section', { class: 'eldr-card' }, [el('h2', { text: 'How it works' }), el('ul', null, [
      '<strong>Get sealed shards</strong>: buy one with <code>!shard</code> (a Pact), or gain them from bits, subs, gifted subs, memberships, Super Chats, Ko-fi and the shop (one per ~2.50 €), hype trains, the Merchant and some achievements.',
      '<strong>Bound shards</strong> (from the shop) hold nothing yet: you choose the effect with <code>!shard bind &lt;name&gt;</code>, <code>/shard bind</code> or right here. A Bound Rift Shard takes a Pact effect, an Eldritch Bound Shard an Eldritch one.',
      '<strong>Open them</strong> when you like: <code>!shard open</code> in chat, <code>/shard open</code> in Discord, or right here under <strong>Your shards</strong>. Each one shows which effect it holds.',
      '<strong>Fire one</strong> on stream with <code>!fx &lt;name&gt;</code>: an opened shard pays instead of a Pact. Cooldowns, Elder Sign seals and the line still apply; if chat seals it, you get the shard back.',
      '<strong>Trade up spares</strong>: three shards of the same effect fuse into an Onyx-Sealed shard that opens from the darker pool (<code>!shard combine</code>), and three Pact shards rise into one Eldritch shard (<code>!shard ascend</code>). In chat or Discord.',
      '<strong>The odds are open</strong>: the list below shows how likely each effect is in a sealed shard right now.',
      '<strong>Dave\'s Dare</strong>: now and then Dave dares chat to wake one effect; whoever does gets double Madness. <strong>Convergence</strong>: three of you waking three different effects within half a minute pulls a fourth through for free, and pays you all.',
      '<strong>Seasonal effects</strong> only wake while their season runs (Yule, Moon Nights …); their shards wait for the season to come back.',
      '<strong>Trade shards</strong> with each other: <code>!trade &lt;name&gt; 2 eye for eclipse</code> (or <code>!shard trade</code>, <code>/trade</code> in Discord), or on the market below: put a shard up for Madness, Pacts or another shard, and anyone can take it.',
      '<strong>Collect them</strong>: every effect you have ever held a shard of counts. Hold every Pact effect, every Eldritch one, every effect of a season, and every effect there is (<em>Collector of the Rift</em>) for achievements.'
    ].map(function (h) { return el('li', { html: h }); }))]);
    top.push(how);
    // 1.39.0 (16 Dec): where to get shards: the shop (sealed packs and Bound shards), the members' page (Pacts), chat, Discord
    var shopUrl = navUrl(ctx, 'shardshop'), mineUrl = navUrl(ctx, 'myshards');
    top.push(el('section', { class: 'eldr-card' }, [el('h2', { text: 'Getting shards' }), el('ul', null, [
      (shopUrl ? '<a href="' + esc(shopUrl) + '">In the shop</a>' : 'In the shop on eldritzh.com') + ': <strong>shard packs</strong> (1 to 100) that arrive already opened, a random mix at the odds below, ready for <code>!fx</code>; and <strong>Bound shards</strong> where you choose the effect yourself. Put <code>@yourname</code> in the order note, or link your membership on the members\' page, and they reach you by themselves.',
      (mineUrl ? '<a href="' + esc(mineUrl) + '">On the members\' page</a>' : 'On the members\' page') + ': buy sealed shards with your Pacts, or pour an Eldritch Pact into the rift, without waiting for a stream.',
      'In chat: <code>!shard</code> buys one for a Pact, <code>!shard eldritch</code> takes an Eldritch Pact. In Discord: <code>/shard buy</code> and <code>/shard eldritch</code>, even while the stream is off.',
      'Shards are for fun on stream: they have no cash value, and a shard you\'ve fired is gone (if chat seals it, it comes back).'
    ].map(function (h) { return el('li', { html: h }); }))]));
    // 12 Nov: the command list comes from commands.md (the Effects, Support & Patrons rows that touch shards or !fx),
    // so this page and the Commands page can't drift apart again.
    var cmds = el('section', { class: 'eldr-card' });
    top.push(cmds);
    loadOpt('commands.md', true).then(function (md) {
      var rows = [];
      parseMd(md || '').sections.forEach(function (sec) {
        sec.blocks.forEach(function (b) {
          if (b.type === 'table') b.rows.forEach(function (r) { if (/!fx|!shard|\/shard|!seal\b|!rend/i.test(r[0] || '')) rows.push(r); });
        });
      });
      if (!rows.length) return;
      cmds.appendChild(el('h2', { text: 'Commands' }));
      cmds.appendChild(blockNode({ type: 'table', head: ['Command', 'What it does'], rows: rows }));
    });
    // 12 Nov: every effect the Rift can fire (fx.json), dormant ones in red; the whole Rift sealed folds the card
    var fxP = loadOpt('fx.json');
    var fxCard = el('section', { class: 'eldr-card', style: { display: 'none' } });
    top.push(fxCard);
    fxP.then(function (fx) { if (fx && (fx.effects || []).length) { fxEffects(fxCard, fx); fxCard.style.display = ''; } });
    if (!api) { top.push(el('p', { class: 'eldr-note', text: 'The live shard list appears here once the forge address is set.' })); return top; }
    top.push(riftMine(ctx, api));
    return Promise.all([fetch(api.replace(/\/+$/, '') + '/web/rift', { cache: 'no-store', credentials: 'omit' }).then(function (r) { return r.json(); }), fxP])
      .then(function (res) {
        var d = res[0], fx = res[1] || {}, dormant = {}, games = {};
        if (!d || !d.ok) throw new Error('no data');
        (fx.effects || []).forEach(function (e) {
          if (e.off || fx.enabled === false) dormant[e.id] = 'dormant';
          else if (e.games && e.here === false) dormant[e.id] = 'not in this game';   // 2 Dec: effects by game
          if (e.games && e.games.length) games[e.id] = e.games;
        });
        var out = top.slice(), st = ctx.state;
        // 1.28.0 (9 Dec): the week's Rift Omen (chat's weekly vote), at the top
        if (d.omen && d.omen.id) {
          var om = d.omen, eldO = om.tier === 'eldritch', back = om.refundPct ? Math.round(100 / om.refundPct) : 0;
          out.splice(1, 0, el('section', { class: 'eldr-card eldr-omen', style: { borderColor: eldO ? '#6b3fa0' : 'var(--green)' } }, [
            el('div', { class: 'eldr-small eldr-muted', text: 'The Rift Omen of the week' }),
            el('h2', { text: '🌒 ' + om.label, style: { marginTop: '2px' } }),
            el('ul', null, [
              'Opened shards hold it about <strong>' + num(om.shardX || 3) + '×</strong> as often.',
              back ? 'Fired with a Pact' + (eldO ? ' or an Eldritch Pact' : '') + ', about <strong>1 cast in ' + back + '</strong> gives its price back.' : '',
              eldO && om.eldPacts ? 'Being Eldritch, it also wakes for <strong>' + num(om.eldPacts) + ' Pacts</strong> instead of an Eldritch Pact.' : '',
              'Chat picks the next one on the first stream of each week. <code>!fx ' + esc(om.id) + '</code> fires it.'
            ].filter(Boolean).map(function (h) { return el('li', { html: h }); }))]));
        }
        // 1.39.0 (16 Dec): Dave's Dare
        if (d.dare && d.dare.id) {
          out.splice(1, 0, el('section', { class: 'eldr-card', style: { borderColor: '#a3122e' } }, [
            el('div', { class: 'eldr-small eldr-muted', text: 'Dave dares you' }),
            el('h2', { text: '😈 ' + d.dare.label, style: { marginTop: '2px' } }),
            el('p', { html: 'Whoever wakes it next gets double Madness. <code>!fx ' + esc(d.dare.id) + '</code>' + (d.dare.until ? ' · ends ' + ago(d.dare.until).replace(' ago', '') : '') })]));
        }
        // 1.41.0 (18 Dec): the congregation's stall (the market) and what people wish for
        if (d.market && (d.market.listings || []).length) {
          var ml = d.market.listings;
          out.push(el('section', { class: 'eldr-card' }, [el('div', { class: 'eldr-row' }, [el('h2', { text: 'The congregation\'s stall' }),
            el('span', { class: 'eldr-badge', text: ml.length + (ml.length === 1 ? ' shard' : ' shards') })]),
            el('p', { class: 'eldr-small eldr-muted', text: 'Shards the congregation has put up. Buy them under Your shards (members\' page), or ask the seller in chat with !trade.' })]
            .concat(ml.slice(0, 30).map(function (x) {
              return el('div', { class: 'rm-row' }, [el('span', { html: '<strong>' + esc((x.qty > 1 ? x.qty + ' × ' : '') + x.label) + '</strong>' + (x.tier === 'eldritch' ? ' <span class="eldr-badge">Eldritch</span>' : '') + ' for ' + esc(x.priceText) }),
                el('span', { class: 'eldr-small eldr-muted', text: [x.seller ? 'from ' + x.seller : '', x.wished ? x.wished + ' wish for it' : ''].filter(Boolean).join(' · ') })]);
            }))));
        }
        if (d.market && d.market.wishes) {
          var wl = Object.keys(d.market.wishes).map(function (k) { return { id: k, n: d.market.wishes[k].n, names: d.market.wishes[k].names }; })
            .sort(function (a, b) { return b.n - a.n; }).slice(0, 10);
          var lab = {}; (d.effects || []).forEach(function (e) { lab[e.id] = e.label; });
          if (wl.length) out.push(el('section', { class: 'eldr-card' }, [el('h2', { text: 'Most wished for' }),
            el('p', { class: 'eldr-small eldr-muted', text: 'Have a spare? These people would trade for it.' }),
            el('ol', { class: 'eldr-list' }, wl.map(function (w) {
              return el('li', { html: '<strong>' + esc(lab[w.id] || w.id) + '</strong> · ' + num(w.n) + (w.n === 1 ? ' wish' : ' wishes') + (w.names.length ? ' <span class="eldr-muted eldr-small">(' + esc(w.names.slice(0, 6).join(', ')) + ')</span>' : '') });
            }))]));
        }
        // 1.39.0 (16 Dec): the Rift's own numbers (the forge keeps every cast and seal)
        if (d.stats && d.stats.month) {
          var sm = d.stats.month, sa = d.stats.all || {};
          var VIAN = { pact: 'Pacts', shard: 'shards', roll: 'Roulette', ritual: 'rites', surge: 'surges', storm: 'storms', money: 'offerings', queue: 'the line', convergence: 'Convergence' };
          function lst(rows, fmt) { return rows && rows.length ? el('ol', { class: 'eldr-list' }, rows.map(function (r) { return el('li', { html: fmt(r) }); })) : el('p', { class: 'eldr-muted eldr-small', text: 'Nothing yet.' }); }
          var col = function (title, node) { return el('div', { style: { flex: '1 1 220px', minWidth: '200px' } }, [el('h3', { text: title }), node]); };
          var viaTxt = Object.keys(sm.via || {}).sort(function (a, b) { return sm.via[b] - sm.via[a]; }).map(function (k) { return num(sm.via[k]) + ' by ' + (VIAN[k] || k); }).join(' · ');
          out.push(el('section', { class: 'eldr-card' }, [el('h2', { text: 'The Rift in numbers' }),
            el('p', { text: num(sm.casts) + ' effect' + (sm.casts === 1 ? '' : 's') + ' came through this month' + (sm.eldritch ? ', ' + num(sm.eldritch) + ' of them Eldritch' : '') + '.'
              + (sa.casts ? ' ' + num(sa.casts) + ' in all' + (sa.since ? ' since ' + day(sa.since) : '') + '.' : '') }),
            viaTxt ? el('p', { class: 'eldr-small eldr-muted', text: 'Woken this month: ' + viaTxt + '.' }) : null,
            el('div', { style: { display: 'flex', flexWrap: 'wrap', gap: '12px 24px' } }, [
              col('Most woken this month', lst(sm.fired, function (r) { return esc(r.label) + (r.tier === 'eldritch' ? ' <span class="eldr-small">(Eldritch)</span>' : '') + ' · ' + num(r.n); })),
              col('Top casters this month', lst(sm.casters, function (r) { return esc(r.name) + ' · ' + num(r.n); })),
              col('Most woken ever', lst(sa.fired, function (r) { return esc(r.label) + ' · ' + num(r.n); })),
              col('Sealed most this month', lst(sm.sealed, function (r) { return esc(r.label) + ' · ' + num(r.n); })),
              col('Keepers of the Sign', lst(sm.sealers, function (r) { return esc(r.name) + ' · ' + num(r.n) + ' seal' + (r.n === 1 ? '' : 's'); }))])]));
        }
        if (d.sealed && d.sealed.total) {
          out.push(el('section', { class: 'eldr-card' }, [el('h2', { text: 'Still sealed' }),
            el('p', { text: num(d.sealed.total) + ' sealed shard' + (d.sealed.total === 1 ? '' : 's') + ' wait to be opened.' }),
            d.sealed.holders.length ? el('p', { class: 'eldr-muted eldr-small', text: d.sealed.holders.map(function (h) { return h.name + ' ' + h.qty; }).join(' · ') }) : null]));
        }
        // 3 Dec: what came through lately (FX :: Core's fx_history through the forge; !forget names are left out there)
        if (d.history && d.history.length) {
          var VIA = { roll: 'Roulette', ritual: 'a rite', surge: 'a surge', storm: 'a Rift Storm', money: 'an offering' };
          var hl = el('ul', { class: 'eldr-list' });
          d.history.slice(0, 12).forEach(function (h) {
            hl.appendChild(el('li', null, [el('strong', { text: h.label }), h.tier === 'eldritch' ? ' (Eldritch)' : '',
              h.user ? ' · ' + h.user : '', VIA[h.via] ? ' · ' + VIA[h.via] : '',
              el('span', { class: 'eldr-muted eldr-small', text: ' · ' + ago(h.at) })]));
          });
          out.push(el('section', { class: 'eldr-card' }, [el('h2', { text: 'Lately in the rift' }), hl]));
        }
        if (!st.tier) st.tier = 'all';
        var chips = el('div', { class: 'eldr-chips' }), box = el('div');
        var list = (d.effects || []).filter(function (e) { return e.drawable || e.held > 0; });
        var odds = list.some(function (e) { return typeof e.pct === 'number'; });   // 1.39.0 (16 Dec): the forge sends the drop odds
        function pctTxt(v) { return (v >= 10 ? Math.round(v) : Math.round(v * 10) / 10) + ' %'; }
        function draw() {
          chips.innerHTML = '';
          [['all', 'All'], ['pact', 'Pact'], ['eldritch', 'Eldritch'], ['held', 'Held by someone']].forEach(function (f) {
            chips.appendChild(el('button', { class: 'eldr-chip', type: 'button', 'aria-pressed': String(st.tier === f[0]), text: f[1], onclick: function () { st.tier = f[0]; draw(); } }));
          });
          box.innerHTML = '';
          var rows = list.filter(function (e) { return st.tier === 'all' || (st.tier === 'held' ? e.held > 0 : e.tier === st.tier); });
          if (!rows.length) { box.appendChild(empty('No shard matches that.')); return; }
          rows.sort(function (a, b) { return (a.tier === b.tier ? 0 : a.tier === 'eldritch' ? -1 : 1) || (b.held - a.held) || String(a.label).localeCompare(b.label); });
          var t = el('table', { class: 'stack' });
          t.appendChild(el('thead', null, el('tr', null, (odds ? ['Shard', 'Tier', 'Chance', 'Held', 'Holders'] : ['Shard', 'Tier', 'Held', 'Holders']).map(function (x) { return el('th', { text: x }); }))));
          var tb = el('tbody');
          rows.forEach(function (e) {
            var tr = el('tr', null, [
              el('td', { 'data-l': 'Shard' }, [el('strong', { text: e.label }), dormant[e.id] ? offTag(dormant[e.id]) : null, el('div', { class: 'eldr-muted eldr-small' }, el('code', { text: '!fx ' + e.id })),
                games[e.id] ? el('div', { class: 'eldr-muted eldr-small', text: 'Only in ' + games[e.id].join(' and ') }) : null,
                e.season ? el('div', { class: 'eldr-small', style: { color: e.inSeason ? 'var(--green)' : '' }, text: (e.inSeason ? 'Awake for ' : 'Sleeps until ') + e.season.charAt(0).toUpperCase() + e.season.slice(1) }) : null]),
              el('td', { 'data-l': 'Tier' }, [e.tier === 'eldritch' ? 'Eldritch' : 'Pact', e.drawable ? null : el('div', { class: 'eldr-small eldr-muted', text: 'not drawn' })]),
              odds ? el('td', { 'data-l': 'Chance' }, e.drawable && e.pct ? [pctTxt(e.pct), e.pctEldritchPact ? el('div', { class: 'eldr-small eldr-muted', text: pctTxt(e.pctEldritchPact) + ' from Onyx / Eldritch Pact' }) : null] : '—') : null,
              el('td', { 'data-l': 'Held', text: num(e.held) }),
              el('td', { 'data-l': 'Holders', text: (e.holders || []).map(function (h) { return h.name + (h.qty > 1 ? ' ×' + h.qty : ''); }).join(', ') || '—' })]);
            tb.appendChild(dormant[e.id] ? offRow(tr) : tr);
          });
          t.appendChild(tb); box.appendChild(t);
        }
        draw();
        var oddsNote = odds ? el('p', { class: 'eldr-small eldr-muted', text: 'Chance = how likely one sealed shard is to hold that effect right now. The second figure is for an Onyx-Sealed shard or an Eldritch Pact poured into the rift, which reach deeper.'
          + (d.omen && d.omen.id ? ' This week\'s Omen is already counted in.' : '') + (d.odds && d.odds.glimmerPct ? ' So is the Covenant\'s Shard-Glimmer.' : '')
          + ' Switched-off effects are never drawn, so the figures move a little when the Rift changes.'
          + (d.odds && d.odds.pityN ? ' Bad-luck protection: nobody draws more than ' + d.odds.pityN + ' shards in a row without an Eldritch one.' : '') }) : null;
        out.push(el('section', { class: 'eldr-card' }, [el('h2', { text: 'Every shard' }), oddsNote, chips, box]));
        return out.concat(foot(d.updated));
      })
      .catch(function () { return top.concat([el('p', { class: 'eldr-note', text: 'The rift is quiet right now (the forge may be offline). The list comes back by itself.' })]); });
  }

  // ------------------------------------------------------------------ 12 Nov: the Rift's effects, what is dormant right now
  var FX_KIND = { visual: 'On screen', sound: 'A sound', input: 'In the game' };
  function fxEffects(card, fx) {
    var sealed = fx.enabled === false, groups = [], by = {};
    fx.effects.forEach(function (e) { var g = e.group || 'Effects'; if (!by[g]) { by[g] = []; groups.push(g); } by[g].push(e); });
    card.appendChild(el('h2', { text: 'Every effect' }));
    card.appendChild(el('p', { class: 'eldr-note', html: sealed
      ? 'The Rift is <strong>sealed</strong> right now: no effect can be fired until it opens again.'
      : 'Fire any of these with <code>!fx &lt;name&gt;</code>. Ones marked <strong>dormant</strong> are switched off for now.' }));
    groups.forEach(function (g) {
      card.appendChild(el('h3', { text: g.charAt(0).toUpperCase() + g.slice(1) }));
      var t = el('table', { class: 'stack' });
      t.appendChild(el('thead', null, el('tr', null, ['Effect', 'Costs', 'Where'].map(function (x) { return el('th', { text: x }); }))));
      var tb = el('tbody');
      by[g].forEach(function (e) {
        var cost = [e.tier === 'eldritch' ? 'An Eldritch Pact' : 'A Pact'];
        if (e.ritual > 1) cost = [e.ritual + ' viewers, ' + (e.tier === 'eldritch' ? 'an Eldritch Pact' : 'a Pact') + ' each'];
        var rite = e.rite > 1 && !(e.ritual > 1) ? el('div', { class: 'eldr-small eldr-muted' }, ['or ' + e.rite + ' viewers together, a Pact each: ', el('code', { text: '!fx ' + e.id + ' rite' })]) : null;   // 18 Nov
        var tr = el('tr', null, [
          el('td', { 'data-l': 'Effect', style: { width: '40%' } }, [el('strong', { text: e.label }), e.off || sealed ? offTag('dormant') : null,
            el('div', { class: 'eldr-muted eldr-small' }, el('code', { text: '!fx ' + e.id }))]),
          el('td', { 'data-l': 'Costs' }, [cost[0], rite, e.cult ? el('div', { class: 'eldr-small eldr-muted', text: 'Only for the faithful of ' + e.cult.charAt(0).toUpperCase() + e.cult.slice(1) }) : null]),
          el('td', { 'data-l': 'Where', text: (e.kind || []).map(function (k) { return FX_KIND[k] || k; }).join(' + ') })]);
        tb.appendChild(e.off || sealed ? offRow(tr) : tr);
      });
      t.appendChild(tb); card.appendChild(t);
    });
    if (sealed) foldOff(card, 'sealed');
  }

  // ------------------------------------------------------------------ 12 Nov: your own shards, and opening sealed ones
  // Key from /shard key in Discord (#eldr-rift=... in the link, never sent anywhere but the forge). It can only show
  // your shards and open your sealed ones; it can't give, buy or fire anything.
  var RIFT_KEY = 'eldr_rift_key';
  // 1.52.0 (22 Dec): Sign in with Twitch or YouTube (the forge's siteauth.py). The forge sends the visitor back here with
  // #eldr_key=sas_… ; that becomes the page's key (RIFT_KEY), the same place a /shard key goes, so every page that takes a
  // key knows them. #eldr_auth=failed|cancelled says why it didn't work.
  var SIGN = { me: null, kinds: null, note: '', loading: false, seen: [] };   // 1.70.0: seen: who wants to know (the phone bar)
  function signSeen() { SIGN.seen.forEach(function (f) { try { f(); } catch (e) {} }); }
  (function takeSignIn() {
    try {
      var h = location.hash || '';
      var m = /[#&]eldr_key=(sas_[A-Za-z0-9_\-]+)/.exec(h), f = /[#&]eldr_auth=(\w+)/.exec(h);
      if (m) store(RIFT_KEY, m[1]);
      if (f) SIGN.note = f[1] === 'cancelled' ? 'Sign-in cancelled.' : f[1] === 'unlinked' ? 'Link your Discord to your stream name first: type /forge link in our Discord, then sign in again.' : 'Sign-in didn\u2019t work. Try again in a moment.';
      if (m || f) history.replaceState(null, '', location.pathname + location.search);
    } catch (e) {}
  })();
  var POLICY = { privacy: 'https://eldritzh.com/pages/privacy', terms: 'https://eldritzh.com/pages/terms' };   // 1.54.0
  // 1.69.0: a section of the personal hub (My character), wherever that page is on the shop
  function hubHref(ctx, id) {
    var p = navPages(ctx).filter(function (x) { return x.page === 'investigator' || x.page === 'character' || x.page === 'me'; })[0];
    return (p ? navHref(p) : 'https://eldritzh.com/pages/investigator').split('#')[0] + '#' + id;
  }
  function signBox(ctx) {
    var api = ctx.site && ctx.site.staffApi ? String(ctx.site.staffApi).replace(/\/+$/, '') : '';
    if (!api || FW.on) return null;
    var key = stored(RIFT_KEY) || '';
    // 1.70.0 (28 Dec): a device holding an older key (/shard) still offers the sign-in; signing in takes that key's place
    var oldKey = !!key && key.indexOf('sas_') !== 0;
    if (oldKey) key = '';
    var box = el('div', { class: 'eldr-sign', style: 'display:none' });
    function draw() {
      box.innerHTML = '';
      box.style.display = '';
      signSeen();
      if (SIGN.me && SIGN.me.ok) {
        var via = SIGN.me.kind === 'youtube' ? 'YouTube' : SIGN.me.kind === 'discord' ? 'Discord' : SIGN.me.kind === 'member' ? 'your membership' : 'Twitch';
        box.appendChild(el('div', null, ['Signed in as ', el('b', { text: SIGN.me.name || SIGN.me.login }), ' (' + via + ')',
          SIGN.me.member ? el('span', { class: 'eldr-sign-member', text: 'Member' }) : null]));   // 1.70.0: a linked membership
        box.appendChild(el('div', { class: 'row' }, [el('a', { class: 'btn', href: hubHref(ctx, 'record'), text: 'Your chat record' }), el('a', { class: 'btn', href: hubHref(ctx, 'account'), text: 'Account' }), el('button', { type: 'button', text: 'Sign out', onclick: function () {
          fetch(api + '/web/auth/logout', { method: 'POST', headers: { 'X-Rift-Key': stored(RIFT_KEY) || '' }, credentials: 'omit' }).catch(function () {});
          store(RIFT_KEY, null); SIGN.me = null; location.reload();
        } })]));
        return;
      }
      var kinds = SIGN.kinds || [];
      if (!kinds.length) { box.style.display = 'none'; return; }
      var ret = encodeURIComponent(location.href.split('#')[0]);
      box.appendChild(el('div', { text: SIGN.note || (oldKey ? 'This device uses a key from /shard. Sign in instead, and every page knows you.'
        : 'Sign in to see yourself here and play from the site.') }));
      box.appendChild(el('div', { class: 'row' }, kinds.map(function (k) {
        return el('a', { class: 'btn ' + (k === 'youtube' ? 'yt' : k === 'discord' ? 'dc' : 'tw'), href: api + '/web/auth/' + k + '?ret=' + ret, text: k === 'youtube' ? 'YouTube' : k === 'discord' ? 'Discord' : 'Twitch' });
      })));
      // 1.70.0: a member can also sign in from the members' page (its "Sign in on the whole site" button)
      var mu = ctx.site && /^(\/(?!\/)|https:\/\/)/.test(String(ctx.site.membersPage || '')) ? String(ctx.site.membersPage) : '';   // site.json membersPage (web_membersPage)
      if (mu) box.appendChild(el('div', { class: 'eldr-sign-terms', html: 'A member of eldritzh.com? <a href="' + esc(mu) + '">Sign in from the members\u2019 page</a>.' }));
      // 1.54.0 (24 Dec): agreeing comes before signing in (YouTube API Services policy); the links open in the same tab
      box.appendChild(el('div', { class: 'eldr-sign-terms', html: 'By signing in you agree to our <a href="' + POLICY.terms + '">Terms</a> and <a href="' + POLICY.privacy + '">Privacy Policy</a>' +
        (kinds.indexOf('youtube') >= 0 ? ', and with YouTube to the <a href="https://www.youtube.com/t/terms" target="_blank" rel="noopener">YouTube Terms of Service</a>.' : '.') }));
    }
    if (key) {
      if (SIGN.me) draw();
      else fetch(api + '/web/auth/me', { headers: { 'X-Rift-Key': key }, cache: 'no-store', credentials: 'omit' })
        .then(function (r) { return r.json(); }).then(function (j) {
          if (j && j.ok) SIGN.me = j; else { store(RIFT_KEY, null); SIGN.note = 'Your sign-in ran out. Sign in again.'; }
          SIGN.kinds = (j && j.kinds) || SIGN.kinds; draw();
        }).catch(function () { box.style.display = 'none'; });
    } else if (SIGN.kinds) draw();
    else fetch(api + '/web/auth/kinds', { cache: 'no-store', credentials: 'omit' }).then(function (r) { return r.json(); })
      .then(function (j) { SIGN.kinds = (j && j.kinds) || []; draw(); }).catch(function () { box.style.display = 'none'; });
    return box;
  }
  function takeRiftKey() {
    var h = location.hash || '', m = h.match(/(?:^#|&)eldr-rift=(rift_[A-Za-z0-9_\-]+)/);
    if (!m) return;
    store(RIFT_KEY, m[1]);
    h = h.replace(m[0], '').replace(/^#&/, '#'); if (h === '#') h = '';
    try { history.replaceState(null, '', location.pathname + location.search + h); } catch (e) {}
  }
  function nonce() {
    var a = new Uint8Array(12), out = '';
    try { (window.crypto || window.msCrypto).getRandomValues(a); } catch (e) { for (var i = 0; i < a.length; i++) a[i] = Math.floor(Math.random() * 256); }
    for (var j = 0; j < a.length; j++) out += ('0' + a[j].toString(16)).slice(-2);
    return out;
  }
  function riftMine(ctx, api) {
    takeRiftKey();
    var st = ctx.state, base = api.replace(/\/+$/, ''), box = el('section', { class: 'eldr-card' });
    function signIn(note) {
      var input = el('input', { class: 'eldr-search eldr-keyin', type: 'password', autocomplete: 'off', spellcheck: 'false',
        placeholder: 'rift_… or the link from Discord', 'aria-label': 'Rift key' });
      var msg = el('p', { class: 'eldr-keymsg', text: note || '' });
      function go(ev) {
        if (ev) ev.preventDefault();
        var m = (input.value || '').trim().match(/rift_[A-Za-z0-9_\-]+/);
        if (!m || m[0].length > 80) { msg.textContent = 'That doesn\'t look like a Rift key. It starts with rift_.'; return; }
        store(RIFT_KEY, m[0]); fill();
      }
      box.innerHTML = '';
      box.appendChild(el('h2', { text: 'Your shards' }));
      box.appendChild(el('p', { html: 'Open your sealed shards right here. In Discord, type <code>/shard key</code> and open the link it gives you (or paste the key below). Your Discord has to be linked first: <code>/forge link</code>.' }));
      box.appendChild(el('form', { onsubmit: go }, [el('div', { class: 'eldr-keyrow' }, [input, el('button', { class: 'eldr-chip', type: 'submit', text: 'Show my shards' })]), msg]));
    }
    function call(path, opts) {
      opts = opts || {};
      opts.headers = Object.assign({ 'X-Rift-Key': stored(RIFT_KEY) || '' }, opts.headers || {});
      opts.cache = 'no-store'; opts.credentials = 'omit';
      return fetch(base + path, opts).then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { status: r.status, j: j || {} }; }); });
    }
    function show(d) {
      box.innerHTML = '';
      var bar = el('div', { class: 'eldr-keyrow', style: { justifyContent: 'space-between', margin: '0 0 6px' } }, [
        el('h2', { text: 'Your shards' + (d.name ? ' · ' + d.name : ''), style: { margin: '0' } }),
        el('button', { class: 'eldr-chip', type: 'button', text: 'Sign out', onclick: function () { store(RIFT_KEY, null); st.riftLast = null; signIn(); } })]);
      box.appendChild(bar);
      if (st.riftLast) box.appendChild(el('p', { class: 'eldr-note', html: st.riftLast }));
      var sealed = d.sealed || 0, msg = el('p', { class: 'eldr-keymsg' });
      function open(count, btn) {
        btn.disabled = true; msg.textContent = '';
        call('/web/rift/open', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ count: count, nonce: nonce() }) })
          .then(function (res) {
            if (res.status === 401) { store(RIFT_KEY, null); signIn('Your key has expired or was revoked. Get a new one with /shard key.'); return; }
            if (res.status !== 200) { btn.disabled = false; msg.textContent = res.j.error || 'That didn\'t work. Try again in a moment.'; return; }
            if (res.j.ok && res.j.opened && res.j.opened.length) {
              st.riftLast = '🜏 ' + res.j.count + ' shard' + (res.j.count === 1 ? '' : 's') + ' cracked open: ' + res.j.opened.map(function (o) {
                return '<strong>' + esc(o.label) + '</strong>' + (o.qty > 1 ? ' ×' + o.qty : '') + (o.tier === 'eldritch' ? ' (Eldritch)' : '');
              }).join(', ') + '. Fire them on stream with <code>!fx</code> and the name.';
            }
            show(res.j);
          })
          .catch(function () { btn.disabled = false; msg.textContent = 'The forge is out of reach right now. Nothing was opened.'; });
      }
      var b1 = el('button', { class: 'eldr-chip', type: 'button', text: 'Open one' }), ba = el('button', { class: 'eldr-chip', type: 'button', text: 'Open all ' + sealed });
      b1.addEventListener('click', function () { open(1, b1); });
      ba.addEventListener('click', function () { open('all', ba); });
      box.appendChild(el('p', { text: sealed ? sealed + ' sealed shard' + (sealed === 1 ? '' : 's') + ' waiting.' : 'No sealed shards right now.' }));
      if (sealed) box.appendChild(el('div', { class: 'eldr-keyrow' }, sealed > 1 ? [b1, ba] : [b1]));
      box.appendChild(msg);
      if (d.pity && d.pity.left) box.appendChild(el('p', { class: 'eldr-small eldr-muted', text: d.pity.left === 1
        ? 'Bad-luck protection: your next shard is Eldritch.'
        : 'Bad-luck protection: an Eldritch shard is yours within the next ' + d.pity.left + ' shards you open (it resets when one comes).' }));
      // 1.39.0 (16 Dec): Bound shards from the shop take the effect you choose
      if (d.bound || d.boundEld) box.appendChild(bindBox(d));
      if (d.shop) box.appendChild(buyBox(d));
      if (typeof d.autofuse === 'boolean') box.appendChild(fuseBox(d));
      if (d.history && d.history.length) box.appendChild(historyBox(d.history));
      var list = d.shards || [];
      if (list.length) {
        var t = el('table', { class: 'stack' });
        t.appendChild(el('thead', null, el('tr', null, ['Shard', 'Tier', 'You hold', 'Fire it'].map(function (x) { return el('th', { text: x }); }))));
        var tb = el('tbody');
        list.forEach(function (s) {
          tb.appendChild(el('tr', null, [el('td', { 'data-l': 'Shard' }, el('strong', { text: s.label })),
            el('td', { 'data-l': 'Tier', text: s.tier === 'eldritch' ? 'Eldritch' : 'Pact' }),
            el('td', { 'data-l': 'You hold', text: num(s.qty) }),
            el('td', { 'data-l': 'Fire it' }, el('code', { text: '!fx ' + s.id }))]));
        });
        t.appendChild(tb); box.appendChild(t);
      } else box.appendChild(el('p', { class: 'eldr-muted eldr-small', text: 'No opened shards yet.' }));
      // 1.41.0 (18 Dec): sets, the wishlist, the market and offers (riftmarket.py)
      if (d.collection) box.appendChild(setsBox(d.collection));
      if (d.market || d.offers) box.appendChild(tradeBox(d));
      if (d.expires) box.appendChild(el('p', { class: 'eldr-muted eldr-small', text: 'This browser stays signed in until ' + day(d.expires) + '. Only you see this part of the page.' }));
    }
    // a button that asks once more before it spends (no window.confirm: the members' page sits in Fourthwall's iframe)
    function sure(label, ask, go) {
      var b = el('button', { class: 'eldr-chip', type: 'button', text: label }), armed = 0;
      b.addEventListener('click', function () {
        if (!armed) { armed = setTimeout(function () { armed = 0; b.textContent = label; }, 5000); b.textContent = ask; return; }
        clearTimeout(armed); armed = 0; b.textContent = label; go(b);
      });
      return b;
    }
    function post(path, body, btn, after) {
      btn.disabled = true;
      body.nonce = nonce();
      return call(path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
        .then(function (res) {
          if (res.status === 401) { store(RIFT_KEY, null); signIn('Your key has expired or was revoked. Get a new one with /shard key.'); return; }
          if (res.status !== 200 || !res.j.ok) { btn.disabled = false; st.riftLast = null; after(res.j.error || 'That didn\'t work. Try again in a moment.'); return; }
          show(res.j); after(null, res.j);
        })
        .catch(function () { btn.disabled = false; after('The forge is out of reach right now. Nothing was spent.'); });
    }
    function bindBox(d) {
      var sec = el('div', { style: { margin: '14px 0 0' } }), note = el('p', { class: 'eldr-keymsg' });
      var parts = [];
      if (d.bound) parts.push(d.bound + ' Bound Rift Shard' + (d.bound === 1 ? '' : 's') + ' (a Pact effect)');
      if (d.boundEld) parts.push(d.boundEld + ' Eldritch Bound Shard' + (d.boundEld === 1 ? '' : 's') + ' (an Eldritch effect)');
      sec.appendChild(el('h3', { text: 'Bound shards: choose what they hold' }));
      sec.appendChild(el('p', { text: 'You hold ' + parts.join(' and ') + '. Pick the effect; the shard takes it for good.' }));
      var opts = (d.bindable || []).slice().sort(function (a, b) { return (a.tier === b.tier ? 0 : a.tier === 'eldritch' ? -1 : 1) || String(a.label).localeCompare(b.label); });
      if (!opts.length) { sec.appendChild(el('p', { class: 'eldr-note', text: 'No effect can take a Bound shard right now (they may be switched off). Try again later.' })); return sec; }
      var sel = el('select', { class: 'eldr-search', 'aria-label': 'Effect' }, opts.map(function (o) {
        return el('option', { value: o.id, text: o.label + (o.tier === 'eldritch' ? ' (Eldritch)' : '') });
      }));
      var b = sure('Bind', 'Bind it for good?', function (btn) {
        var id = sel.value, lab = (opts.filter(function (o) { return o.id === id; })[0] || {}).label || id;
        post('/web/rift/bind', { effect: id }, btn, function (err, j) {
          if (err) { note.textContent = err; return; }
          st.riftLast = '🜏 A shard binds to <strong>' + esc(lab) + '</strong>. Fire it on stream with <code>!fx ' + esc(id) + '</code>.';
          show(j);
        });
      });
      sec.appendChild(el('div', { class: 'eldr-keyrow' }, [sel, b]));
      sec.appendChild(note);
      return sec;
    }
    function buyBox(d) {
      var sh = d.shop, sec = el('div', { style: { margin: '14px 0 0' } }), note = el('p', { class: 'eldr-keymsg' });
      sec.appendChild(el('h3', { text: 'Buy shards with Pacts' }));
      if (!sh.canBuy) {
        var mu = navUrl(ctx, 'myshards');
        sec.appendChild(el('p', { class: 'eldr-small', html: 'Members buy shards with their Pacts on ' + (mu ? '<a href="' + esc(mu) + '">the members\' page</a>' : 'the members\' page') +
          '. Everyone can use <code>!shard</code> in chat or <code>/shard buy</code> in Discord.' }));
        return sec;
      }
      var pacts = sh.pacts, eld = sh.eldritch;
      sec.appendChild(el('p', { text: (pacts == null ? 'The forge hasn\'t seen your Pacts yet: chat once on stream, then come back.'
        : 'You have ' + num(pacts) + ' Pact' + (pacts === 1 ? '' : 's') + ' and ' + num(eld || 0) + ' Eldritch Pact' + (eld === 1 ? '' : 's') + '.')
        + ' A sealed shard costs ' + num(sh.price) + ' Pact' + (sh.price === 1 ? '' : 's') + '.' + (sh.later ? ' The stream is off: the Pacts come off when it next starts.' : '') }));
      if (pacts == null) return sec;
      var maxN = Math.max(0, Math.min(sh.max || 10, sh.price ? Math.floor(pacts / sh.price) : (sh.max || 10)));
      if (maxN > 0) {
        var cnt = el('select', { class: 'eldr-search', 'aria-label': 'How many' }, Array.apply(null, { length: maxN }).map(function (_, i) {
          return el('option', { value: String(i + 1), text: (i + 1) + ' sealed shard' + (i ? 's' : '') + ' · ' + num((i + 1) * sh.price) + ' Pact' + ((i + 1) * sh.price === 1 ? '' : 's') });
        }));
        var bb = sure('Buy', 'Spend the Pacts?', function (btn) {
          post('/web/rift/buy', { kind: 'sealed', count: +cnt.value }, btn, function (err, j) {
            if (err) { note.textContent = err; return; }
            st.riftLast = '🜏 ' + esc(j.text || 'Bought.'); show(j);
          });
        });
        sec.appendChild(el('div', { class: 'eldr-keyrow' }, [cnt, bb]));
      } else sec.appendChild(el('p', { class: 'eldr-small eldr-muted', text: 'Not enough Pacts for a sealed shard right now.' }));
      if (eld > 0) {
        var eldOpts = (d.eldritchPick || []);
        var pick = el('select', { class: 'eldr-search', 'aria-label': 'Eldritch Pact' }, [el('option', { value: '', text: 'Draw ' + num(sh.eldDraw) + ' from the deep pool' })].concat(eldOpts.map(function (o) {
          return el('option', { value: o.id, text: 'Choose: ' + o.label });
        })));
        var be = sure('Pour an Eldritch Pact', 'Spend 1 Eldritch Pact?', function (btn) {
          post('/web/rift/buy', { kind: 'eldritch', effects: pick.value ? [pick.value] : [] }, btn, function (err, j) {
            if (err) { note.textContent = err; return; }
            st.riftLast = '🜏 ' + esc(j.text || 'The rift answers.') + ' Fire them on stream with <code>!fx</code> and the name.'; show(j);
          });
        });
        sec.appendChild(el('div', { class: 'eldr-keyrow' }, [pick, be]));
      }
      sec.appendChild(note);
      return sec;
    }
    // 1.39.0 (16 Dec): auto-fuse, the person's own switch
    function fuseBox(d) {
      var sec = el('div', { style: { margin: '14px 0 0' } }), note = el('p', { class: 'eldr-keymsg' });
      var cb = el('input', { type: 'checkbox', id: 'eldr-autofuse' }); cb.checked = !!d.autofuse;
      cb.addEventListener('change', function () {
        cb.disabled = true;
        post('/web/rift/autofuse', { on: cb.checked }, cb, function (err) { cb.disabled = false; if (err) { note.textContent = err; cb.checked = !cb.checked; } });
      });
      sec.appendChild(el('h3', { text: 'Spares' }));
      sec.appendChild(el('label', { for: 'eldr-autofuse', style: { display: 'flex', gap: '8px', alignItems: 'center' } }, [cb,
        el('span', { text: 'Auto-fuse: keep one of each effect, and fuse the rest in threes into Onyx-Sealed shards as they arrive (they open from the darker pool).' })]));
      sec.appendChild(note);
      return sec;
    }
    // 1.41.0 (18 Dec): shard collections: every effect you've ever held a shard of counts, fired or not
    function setsBox(c) {
      var sets = (c.sets || []).slice().sort(function (a, b) { return (a.id.indexOf('season:') === 0) - (b.id.indexOf('season:') === 0); });
      var rows = sets.map(function (x) {
        var pct = x.need ? Math.min(100, 100 * x.have / x.need) : 0;
        return el('div', { class: 'rm-set' + (x.done ? ' done' : '') }, [
          el('div', { class: 'eldr-row eldr-small' }, [el('strong', { text: x.name }), el('span', { class: 'n', text: x.done ? 'Complete' : x.have + ' of ' + x.need })]),
          bar(x.done ? 100 : pct),
          !x.done && x.missing && x.missing.length ? el('div', { class: 'eldr-small eldr-muted', text: 'Still to find: ' + x.missing.join(', ') }) : null]);
      });
      return el('details', { class: 'eldr-about', style: { marginTop: '14px' }, open: true }, [el('summary', null, el('span', { class: 't', text: 'Your collection · ' + num(c.effects || 0) + ' effects held' })),
        el('div', { class: 'ab' }, [el('p', { class: 'eldr-small eldr-muted', text: 'Every effect you have ever held a shard of counts, even once it\'s fired or traded. Each set completed is an achievement; every effect there is makes you Collector of the Rift.' })].concat(rows))]);
    }
    // 1.41.0 (18 Dec): the wishlist, the market and offers to one person
    var pubCache = { at: 0, d: null };
    function pub() {
      if (pubCache.d && Date.now() - pubCache.at < 20000) return Promise.resolve(pubCache.d);
      return fetch(base + '/web/rift', { cache: 'no-store', credentials: 'omit' }).then(function (r) { return r.json(); })
        .then(function (j) { pubCache = { at: Date.now(), d: j }; return j; }).catch(function () { return null; });
    }
    function itemOpts(d) {
      var o = [];
      if (d.sealed) o.push({ v: 'sealed', t: 'Sealed Rift Shard', n: d.sealed });
      if (d.bound) o.push({ v: 'bound', t: 'Bound Rift Shard', n: d.bound });
      if (d.boundEld) o.push({ v: 'bound_eld', t: 'Eldritch Bound Shard', n: d.boundEld });
      (d.shards || []).forEach(function (x) { o.push({ v: x.id, t: x.label + (x.tier === 'eldritch' ? ' (Eldritch)' : ''), n: x.qty }); });
      return o;
    }
    function tradeBox(d) {
      var mk = d.market || {}, sec = el('div', { class: 'rm-trade', style: { margin: '14px 0 0' } }), note = el('p', { class: 'eldr-keymsg' });
      function done(err, j) { if (err) { note.textContent = err; return; } st.riftLast = '🜏 ' + esc(j.text || 'Done.'); pubCache.d = null; show(j); }
      sec.appendChild(el('h3', { text: 'Trade with the congregation' }));
      if (!d.canTrade) {
        var mu = navUrl(ctx, 'myshards');
        sec.appendChild(el('p', { class: 'eldr-small', html: 'Selling, buying and trading here is on ' + (mu ? '<a href="' + esc(mu) + '">the members\' page</a>' : 'the members\' page') +
          '. Everyone can trade in chat: <code>!trade &lt;name&gt; 2 eye for eclipse</code>. Your wishlist works here for everyone.' }));
      }
      // offers to and from one person
      var offers = d.offers || [];
      if (offers.length) {
        sec.appendChild(el('h4', { text: 'Offers' }));
        offers.forEach(function (o) {
          var left = Math.max(0, o.expires * 1000 - Date.now());
          var line = o.out ? 'To ' + o.with + ': ' + o.give + (o.want !== 'nothing' ? ' for ' + o.want : ' (a gift)')
                           : 'From ' + o.with + ': ' + o.give + (o.want !== 'nothing' ? ' for your ' + o.want : ' (a gift)');
          var btns = o.out ? [sure('Take back', 'Take it back?', function (b) { post('/web/rift/trade', { action: 'cancel', id: o.id }, b, done); })]
            : [d.canTrade ? sure('Accept', o.want !== 'nothing' ? 'Pay ' + o.want + '?' : 'Take it?', function (b) { post('/web/rift/trade', { action: 'accept', id: o.id }, b, done); }) : null,
               sure('Decline', 'Send it back?', function (b) { post('/web/rift/trade', { action: 'decline', id: o.id }, b, done); })];
          sec.appendChild(el('div', { class: 'rm-row' }, [el('span', { text: line }), el('span', { class: 'eldr-small eldr-muted', text: 'ends in ' + leftText(left) })].concat(btns)));
        });
      }
      if (d.canTrade) {
        var to = el('input', { class: 'eldr-search', placeholder: 'Their name', 'aria-label': 'Who' });
        var gv = el('input', { class: 'eldr-search', placeholder: 'You give: 2 eye, sealed shard', 'aria-label': 'You give' });
        var wt = el('input', { class: 'eldr-search', placeholder: 'For (optional): eclipse, 500 madness', 'aria-label': 'For' });
        var ob = sure('Offer', 'Send the offer?', function (b) {
          if (!to.value.trim() || !gv.value.trim()) { note.textContent = 'Say who, and what you give.'; return; }
          post('/web/rift/trade', { action: 'offer', to: to.value.trim(), give: gv.value.trim(), want: wt.value.trim() }, b, done);
        });
        sec.appendChild(el('details', { class: 'eldr-about' }, [el('summary', null, el('span', { class: 't', text: 'Offer something to one person' })),
          el('div', { class: 'ab' }, [el('p', { class: 'eldr-small eldr-muted', text: 'The same as !trade in chat: what you give is held until they accept, decline or a day passes. Shards by name, items from your satchel, Madness.' }),
            el('div', { class: 'eldr-keyrow rm-form' }, [to, gv, wt, ob])])]));
      }
      // your listings
      var mine = mk.mine || [];
      if (mine.length) {
        sec.appendChild(el('h4', { text: 'Your shards on the market' }));
        mine.forEach(function (x) {
          sec.appendChild(el('div', { class: 'rm-row' }, [el('span', { html: '<strong>' + esc((x.qty > 1 ? x.qty + ' × ' : '') + x.label) + '</strong> for ' + esc(x.priceText) }),
            el('span', { class: 'eldr-small eldr-muted', text: 'ends in ' + leftText(x.expires * 1000 - Date.now()) }),
            sure('Take back', 'Take it back?', function (b) { post('/web/rift/market', { action: 'cancel', id: x.id }, b, done); })]));
        });
      }
      // put one up
      var items = itemOpts(d);
      if (d.canTrade && mk.on !== false && items.length && mine.length < (mk.maxOpen || 5)) {
        var isel = el('select', { class: 'eldr-search', 'aria-label': 'Shard' }, items.map(function (o) { return el('option', { value: o.v, text: o.t + ' (you hold ' + o.n + ')' }); }));
        var q = el('input', { class: 'eldr-search sm', type: 'number', min: '1', max: String(mk.maxQty || 10), value: '1', 'aria-label': 'How many', style: { maxWidth: '80px' } });
        var kind = el('select', { class: 'eldr-search', 'aria-label': 'For' }, [el('option', { value: 'madness', text: 'Madness' }), el('option', { value: 'pact', text: 'Pacts' }), el('option', { value: 'shard', text: 'A shard of…' })]);
        var price = el('input', { class: 'eldr-search sm', type: 'number', min: '1', value: '500', 'aria-label': 'Price' });
        var want = el('select', { class: 'eldr-search', 'aria-label': 'Wanted shard', style: { display: 'none' } });
        kind.addEventListener('change', function () { var sh = kind.value === 'shard'; want.style.display = sh ? '' : 'none'; if (sh) price.value = '1'; });
        pub().then(function (p) {
          ((p && p.effects) || []).filter(function (e) { return !e.ritual && !e.cult; }).forEach(function (e) {
            want.appendChild(el('option', { value: e.id, text: e.label + (e.tier === 'eldritch' ? ' (Eldritch)' : '') }));
          });
          ['sealed', 'bound', 'bound_eld'].forEach(function (v, i) { want.appendChild(el('option', { value: v, text: ['Sealed Rift Shard', 'Bound Rift Shard', 'Eldritch Bound Shard'][i] })); });
        });
        var lb = sure('Put it up', 'Hold it on the market?', function (b) {
          post('/web/rift/market', { action: 'list', item: isel.value, qty: +q.value, kind: kind.value, price: +price.value, want: kind.value === 'shard' ? want.value : '' }, b, done);
        });
        sec.appendChild(el('details', { class: 'eldr-about' }, [el('summary', null, el('span', { class: 't', text: 'Sell a shard' })),
          el('div', { class: 'ab' }, [el('p', { class: 'eldr-small eldr-muted', text: 'Anyone can take it for your price. It\'s held until someone does, you take it back, or ' + (mk.days || 7) + ' days pass.'
            + (mk.taxPct ? ' ' + mk.taxPct + '% of Madness is lost to the dark.' : '') + (mk.pactTaxPct ? ' ' + mk.pactTaxPct + '% of Pacts too.' : '') }),
            el('div', { class: 'eldr-keyrow rm-form' }, [isel, q, el('span', { text: 'for' }), price, kind, want, lb])])]));
      }
      // everything on the market, wished-for first
      var shelf = el('div');
      sec.appendChild(el('h4', { text: 'On the market' }));
      sec.appendChild(shelf);
      var wishes = {}; (d.wishes || []).forEach(function (w) { wishes[w] = 1; });
      pub().then(function (p) {
        var ls = ((p && p.market && p.market.listings) || []).filter(function (x) { return !x.mine && (mine.map(function (m) { return m.id; }).indexOf(x.id) < 0); });
        ls.sort(function (a, b) { return (wishes[b.effect] ? 1 : 0) - (wishes[a.effect] ? 1 : 0) || b.id - a.id; });
        if (!ls.length) { shelf.appendChild(el('p', { class: 'eldr-small eldr-muted', text: 'Nothing for sale right now.' })); return; }
        ls.slice(0, 40).forEach(function (x) {
          shelf.appendChild(el('div', { class: 'rm-row' + (wishes[x.effect] ? ' wished' : '') }, [
            el('span', { html: (wishes[x.effect] ? '★ ' : '') + '<strong>' + esc((x.qty > 1 ? x.qty + ' × ' : '') + x.label) + '</strong>' + (x.tier === 'eldritch' ? ' <span class="eldr-badge">Eldritch</span>' : '') + ' for ' + esc(x.priceText) }),
            el('span', { class: 'eldr-small eldr-muted', text: x.seller ? 'from ' + x.seller : '' }),
            d.canTrade ? sure('Buy', 'Pay ' + x.priceText + '?', function (b) { post('/web/rift/market', { action: 'buy', id: x.id }, b, done); }) : null]));
        });
      });
      // matches: who wishes for your spares
      if ((mk.yourSpares || []).length) {
        sec.appendChild(el('h4', { text: 'Wanted from you' }));
        mk.yourSpares.forEach(function (x) {
          sec.appendChild(el('p', { class: 'eldr-small', html: 'You have <strong>' + num(x.spare) + '</strong> spare <strong>' + esc(x.label) + '</strong>; ' + esc(x.wishers.join(', ')) + (x.wishers.length === 1 ? ' wishes' : ' wish') + ' for it.' }));
        });
      }
      // the wishlist
      var wl = el('div', { class: 'rm-wish' });
      (d.wishes || []).forEach(function (w) {
        var lab = w; (d.shards || []).forEach(function (s) { if (s.id === w) lab = s.label; });
        var chip = el('button', { class: 'eldr-chip', type: 'button', text: '★ ' + lab + ' ×', title: 'Take it off your wishlist' });
        chip.addEventListener('click', function () { post('/web/rift/wish', { effect: w, on: false }, chip, done); });
        wl.appendChild(chip);
        pub().then(function (p) { ((p && p.effects) || []).forEach(function (e) { if (e.id === w) chip.textContent = '★ ' + e.label + ' ×'; }); });
      });
      var add = el('select', { class: 'eldr-search', 'aria-label': 'Wish for' }, [el('option', { value: '', text: 'Wish for an effect…' })]);
      pub().then(function (p) {
        ((p && p.effects) || []).filter(function (e) { return !e.ritual && !e.cult && !wishes[e.id]; }).forEach(function (e) {
          add.appendChild(el('option', { value: e.id, text: e.label + (e.tier === 'eldritch' ? ' (Eldritch)' : '') }));
        });
      });
      add.addEventListener('change', function () { if (add.value) post('/web/rift/wish', { effect: add.value, on: true }, add, done); });
      sec.appendChild(el('h4', { text: 'Your wishlist' }));
      sec.appendChild(el('p', { class: 'eldr-small eldr-muted', text: 'Others see what you wish for (on the Rift page), and listings of it show first for you.' }));
      sec.appendChild(wl);
      sec.appendChild(el('div', { class: 'eldr-keyrow rm-form', style: { maxWidth: '420px' } }, [add]));
      sec.appendChild(note);
      return sec;
    }
    // 1.39.0 (16 Dec): what came in and went out, newest first
    function historyBox(h) {
      var t = el('table', { class: 'stack' });
      t.appendChild(el('thead', null, el('tr', null, ['When', 'What', 'In', 'Out'].map(function (x) { return el('th', { text: x }); }))));
      var tb = el('tbody'), fmt = function (xs) { return (xs || []).map(function (x) { return (x.qty > 1 ? x.qty + '× ' : '') + x.name; }).join(', ') || '—'; };
      h.slice(0, 30).forEach(function (x) {
        tb.appendChild(el('tr', null, [el('td', { 'data-l': 'When', class: 'eldr-small', text: ago(x.at) }), el('td', { 'data-l': 'What', text: x.why }),
          el('td', { 'data-l': 'In', text: fmt(x.got) }), el('td', { 'data-l': 'Out', class: 'eldr-muted', text: fmt(x.spent) })]));
      });
      t.appendChild(tb);
      return el('details', { class: 'eldr-about', style: { marginTop: '14px' } }, [el('summary', null, el('span', { class: 't', text: 'Your shard history' })), el('div', { class: 'ab' }, t)]);
    }
    function fill() {
      if (!stored(RIFT_KEY)) { signIn(); return; }
      box.innerHTML = ''; box.appendChild(el('h2', { text: 'Your shards' })); box.appendChild(el('p', { class: 'eldr-muted', text: 'Looking…' }));
      call('/web/rift/me').then(function (res) {
        if (res.status === 401) { store(RIFT_KEY, null); signIn('Your key has expired or was revoked. Get a new one with /shard key.'); return; }
        if (res.status !== 200 || !res.j.ok) { box.innerHTML = ''; box.appendChild(el('h2', { text: 'Your shards' })); box.appendChild(el('p', { class: 'eldr-note', text: res.j.error || 'Your shards are out of reach right now.' })); return; }
        show(res.j);
      }).catch(function () { box.innerHTML = ''; box.appendChild(el('h2', { text: 'Your shards' })); box.appendChild(el('p', { class: 'eldr-note', text: 'Your shards are out of reach right now (the forge may be offline).' })); });
    }
    fill();
    return box;
  }

  // ================================================================== 11 Nov: the menu, the hub, look-up by name
  // nav.json (website\nav.txt): [{page, label, url, group, text}]. On the preview (index.html next to this file) the
  // links are ?page=…; on eldritzh.com they are the Fourthwall addresses from nav.txt.
  var PREVIEW = (function () { try { return new URL(BASE, location.href).origin === location.origin; } catch (e) { return false; } })();
  // 1.39.0 (16 Dec): nav.txt lines that pages link to but the menu leaves out (the shop's shard products, the members' shards page)
  var NAV_HIDDEN = { shardshop: 1, myshards: 1 };
  function navPages(ctx) {
    return ((ctx.nav && ctx.nav.pages) || []).filter(function (p) { return p && p.page && p.label && !NAV_HIDDEN[p.page] && !/^links\s*:/i.test(p.group || '') && (PREVIEW ? PAGES[p.page] : p.url); });   // 1.51.0: "Links: …" lines are the Links page's
  }
  function navUrl(ctx, page) {
    var p = ((ctx.nav && ctx.nav.pages) || []).filter(function (x) { return x && x.page === page && x.url; })[0];
    return p && /^(\/(?!\/)|https:\/\/)/.test(p.url) ? p.url : '';
  }
  function navHref(p) {
    if (PREVIEW) return '?page=' + encodeURIComponent(p.page);
    return /^(\/(?!\/)|https:\/\/)/.test(p.url || '') ? p.url : '#';
  }
  // ================================================================== 1.44.0 (20 Dec): the index on the left
  // Dave, 20 Dec (the page review): "an easy to read but small index on the left kinda like the staff section". Every
  // Ledger page sits beside one index of the whole site (nav.txt's groups and pages, in their order) with a find box;
  // the page you're on opens to its own sections ("On this page", from its headings, marked as you scroll). Phones
  // get one bar on top that opens the index as a drawer. Pages with the group "Footer" go under the page instead.
  var IDX_SKIP = { handbook: 1, 'staff-handbook': 1, portal: 1, 'partner-portal': 1, moderation: 1, 'mod-log': 1, modlog: 1, 'forge-admin': 1, forgeadmin: 1, 'stream-night': 1, streamnight: 1 };
  var IDX_ALIAS = { shards: 'investigator', myshards: 'investigator', mydelve: 'investigator', 'my-delve': 'investigator', record: 'investigator', 'my-record': 'investigator', 'chat-record': 'investigator', account: 'investigator', wall: 'congregation', pyramid: 'deep', 'black-pyramid': 'deep', angling: 'fishing', anglers: 'fishing', circles: 'pacts', esorder: 'investigator', codex: 'investigator', order: 'investigator', character: 'investigator', me: 'investigator', talents: 'investigator', lineages: 'investigator', occupations: 'investigator', events: 'winners', delve: 'deep', causes: 'charity', referrals: 'links', voiceacting: 'voice', 'about-eldritzh': 'aboutme', 'about-dave': 'aboutme' };
  function idxSections(main) {
    var used = {}, out = [];
    Array.prototype.forEach.call(main.querySelectorAll('h2'), function (h) {
      if (out.length >= 34 || h.closest('.vo-edit, .eldr-staffbar, details:not([open]), .eldr-idx')) return;
      var t = (h.textContent || '').replace(/\s+/g, ' ').trim();
      if (!t || t.length > 60) return;
      var id = h.id || ('s-' + (slug(t) || 'part'));
      while (used[id]) id += '-2';
      used[id] = 1; h.id = id; h.style.scrollMarginTop = '16px';
      out.push({ id: id, title: t, node: h });
    });
    return out;
  }
  function shell(ctx, page, wrap) {
    var list = navPages(ctx);
    if (list.length < 2 || IDX_SKIP[page]) return null;
    var cur = IDX_ALIAS[page] || page;
    var here = list.filter(function (p) { return p.page === cur; })[0];
    var foot = list.filter(function (p) { return /^footer$/i.test(p.group || ''); });
    var groups = [], by = {};
    // 1.48.0: the Onyx Fair is in the index only while it runs (events.json, kind "fair"), or when you're on it
    var today = new Date().toISOString().slice(0, 10);
    var fairOn = ((ctx.events && ctx.events.events) || []).some(function (e) { return e && e.kind === 'fair' && e.from <= today && today <= e.to; });
    list = list.filter(function (p) { return p.page !== 'fair' || fairOn || cur === 'fair' || !ctx.events; });
    list.forEach(function (p) {
      if (/^footer$/i.test(p.group || '')) return;
      var g = p.page === 'hub' && !p.group ? 'Start here' : (p.group || 'Pages');
      if (!by[g]) { by[g] = []; groups.push(g); } by[g].push(p);
    });
    var secs = idxSections(wrap);
    var idx = el('div', { class: 'eldr-idx', role: 'navigation', 'aria-label': 'The Ledger' });   // a div: host themes style <nav>
    var find = el('input', { class: 'eldr-idx-find', type: 'search', placeholder: 'Find a page or a name', 'aria-label': 'Find a page, a part of this page or a viewer' });
    var hits = el('div', { class: 'eldr-idx-hits', hidden: true });
    var tree = el('div', { class: 'eldr-idx-tree' });
    var secLinks = [];
    groups.forEach(function (g) {
      var box = el('div', { class: 'eldr-idx-grp' + (/work with me/i.test(g) ? ' work' : '') }, [el('div', { class: 'eldr-idx-gname', text: g })]);
      by[g].forEach(function (p) {
        var on = p === here;
        box.appendChild(el('a', { class: 'eldr-idx-page', href: navHref(p), 'aria-current': on ? 'page' : null, title: p.text || null, text: p.label }));
        if (on && ctx.hubNav) {   // 1.69.0: My character's sections, in groups, in place of "On this page"
          var hb = el('div', { class: 'eldr-idx-secs eldr-idx-hub' });
          ctx.hubNav.groups.forEach(function (g) {
            hb.appendChild(el('div', { class: 'eldr-idx-hubg', text: g[0] }));
            g[1].forEach(function (t) {
              hb.appendChild(el('a', { href: '#' + (t[0] === 'character' ? '' : t[0]), class: t[0] === ctx.hubNav.current ? 'on' : null, 'aria-current': t[0] === ctx.hubNav.current ? 'true' : null, text: t[1],
                onclick: function (e) { e.preventDefault(); closeDrawer(); ctx.hubNav.go(t[0]); } }));
            });
          });
          box.appendChild(hb);
        } else if (on && secs.length > 1 && p.page !== 'hub') {   // the hub's parts are the index's own groups
          var sub = el('div', { class: 'eldr-idx-secs' });
          secs.forEach(function (s) {
            var a = el('a', { href: '#' + s.id, text: s.title, onclick: function (e) { e.preventDefault(); s.node.scrollIntoView({ behavior: 'smooth', block: 'start' }); try { history.replaceState(null, '', '#' + s.id); } catch (x) {} closeDrawer(); } });
            secLinks.push({ a: a, s: s }); sub.appendChild(a);
          });
          box.appendChild(sub);
        }
      });
      tree.appendChild(box);
    });
    var sb = signBox(ctx);                 // 1.52.0: sign in with Twitch or YouTube
    if (sb) idx.appendChild(sb);
    // 1.70.0 (28 Dec, Dave: "the sign in with twitch doesnt seem visible on mobile"): on phones the index is a drawer, so
    // the bar on top says "Sign in" (or who you are); tapping it opens the drawer, where the sign-in is the first thing
    var barSign = el('span', { class: 'eldr-idx-bar-sign', style: 'display:none' });
    function barSignDraw() {
      if (!sb || sb.style.display === 'none') { barSign.style.display = 'none'; return; }
      barSign.style.display = '';
      var me = SIGN.me && SIGN.me.ok ? SIGN.me : null;
      barSign.className = 'eldr-idx-bar-sign' + (me ? ' in' : '');
      barSign.textContent = me ? (me.name || me.login || 'Signed in') : 'Sign in';
    }
    SIGN.seen.push(barSignDraw); barSignDraw();
    idx.appendChild(find); idx.appendChild(hits); idx.appendChild(tree);
    // the find box: pages, this page's parts, and anyone by name (the Investigator's look-up)
    var who = list.filter(function (p) { return p.page === 'investigator'; })[0];
    function runFind() {
      var q = find.value.trim().toLowerCase();
      hits.innerHTML = '';
      if (!q) { hits.hidden = true; tree.hidden = false; return; }
      var found = [];
      list.forEach(function (p) { if ((p.label + ' ' + (p.text || '')).toLowerCase().indexOf(q) >= 0) found.push(el('a', { class: 'eldr-idx-page', href: navHref(p), text: p.label })); });
      secs.forEach(function (s) { if (s.title.toLowerCase().indexOf(q) >= 0) found.push(el('a', { class: 'eldr-idx-sec', href: '#' + s.id, text: '§ ' + s.title, onclick: function (e) { e.preventDefault(); s.node.scrollIntoView({ behavior: 'smooth' }); closeDrawer(); } })); });
      if (who && /^[a-z0-9_]{2,25}$/i.test(find.value.trim())) {
        var h = navHref(who); found.push(el('a', { class: 'eldr-idx-who', href: h + (h.indexOf('?') >= 0 ? '&' : '?') + 'who=' + encodeURIComponent(find.value.trim()), text: 'Look up “' + find.value.trim() + '”' }));
      }
      if (!found.length) found.push(el('div', { class: 'eldr-idx-none', text: 'Nothing by that name.' }));
      found.forEach(function (n) { hits.appendChild(n); });
      hits.hidden = false; tree.hidden = true;
    }
    find.addEventListener('input', runFind);
    find.addEventListener('keydown', function (e) { if (e.key === 'Enter') { var a = hits.querySelector('a'); if (a) a.click(); } if (e.key === 'Escape') { find.value = ''; runFind(); } });
    // phones: one bar that opens the index as a drawer
    var shellEl = el('div', { class: 'eldr-shell' });
    var bar = el('button', { class: 'eldr-idx-bar', type: 'button', 'aria-expanded': 'false', onclick: function () { var open = !shellEl.classList.contains('idx-open'); shellEl.classList.toggle('idx-open', open); bar.setAttribute('aria-expanded', String(open)); if (open) find.focus(); } },
      [el('span', { text: '☰ The Ledger' }), here && here.page !== 'hub' ? el('span', { class: 'eldr-idx-bar-here', text: ' · ' + here.label }) : null, barSign]);
    function closeDrawer() { shellEl.classList.remove('idx-open'); bar.setAttribute('aria-expanded', 'false'); }
    var scrim = el('div', { class: 'eldr-idx-scrim', onclick: closeDrawer });
    var main = el('div', { class: 'eldr-main' }, [wrap]);
    if (foot.length) main.appendChild(el('div', { class: 'eldr-idx-foot', role: 'navigation', 'aria-label': 'More' }, foot.map(function (p) { return el('a', { href: navHref(p), text: p.label }); })));
    shellEl.appendChild(bar); shellEl.appendChild(scrim); shellEl.appendChild(idx); shellEl.appendChild(main);
    // "On this page": the part you're reading is marked as you scroll
    if (secLinks.length && 'IntersectionObserver' in window) {
      var seen = {};
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) { seen[e.target.id] = e.isIntersecting ? e.boundingClientRect.top : null; });
        var best = null;
        secLinks.forEach(function (l) { var t = l.s.node.getBoundingClientRect().top; if (t < window.innerHeight * 0.35) best = l; });
        secLinks.forEach(function (l) { l.a.classList.toggle('on', l === (best || secLinks[0])); });
      }, { rootMargin: '0px 0px -60% 0px' });
      secLinks.forEach(function (l) { io.observe(l.s.node); });
    }
    return shellEl;
  }

  // 1.45.0 (20 Dec, step 2 of the page review): The Ledger is "Start here": what this is, find yourself, what's on now
  // and next, how to start, then every page by group. The guide's "Hub: start" and "Hub: streams" (guide.md) replace
  // the default words of those two parts.
  function hub(ctx) {
    var list = navPages(ctx).filter(function (p) { return p.page !== 'hub' && !/^footer$/i.test(p.group || ''); });   // 1.44.0: footer pages stay in the footer
    var out = [head(ctx.opts, 'The Ledger', 'Embrace the Tentacle', 'Everything the stream keeps, written down.')];
    var link = function (page) { var p = navPages(ctx).filter(function (x) { return x.page === page; })[0]; return p ? navHref(p) : ''; };
    var a = function (page, words) { var h = link(page); return h ? '<a href="' + esc(h) + '">' + esc(words) + '</a>' : esc(words); };
    // ---- what this is
    out.push(el('section', { class: 'eldr-card hub-what' }, [el('h2', { text: 'What this is' }),
      el('p', { html: 'The stream is a game you play from chat: you have a character that levels as you watch and talk, games to play between moments (the ' + a('deep', 'Delve') + ', ' + a('fishing', 'Night Fishing') + ', ' + a('rift', 'Rift Shards') + '), and a story the whole chat writes together. The Ledger is where all of it is written down.' }),
      el('p', { class: 'eldr-small eldr-muted', html: 'Nothing to sign up for: your name appears after your first XP on stream. ' + a('about', 'What the Ledger keeps') + ', and <code>!forget</code> takes you off it.' })]));
    // ---- find yourself
    out.push(lookup(ctx, null, { title: 'Find yourself', intro: 'Type your chat name to see your level, title, talents and catches. ' + (link('investigator') ? '<a href="' + esc(link('investigator')) + '">Your whole character →</a>' : '') }));
    var later = el('div');
    out.push(later);
    // ---- how to start
    var start = guideFor(ctx, 'Hub: start');
    out.push(el('section', { class: 'eldr-card hub-start' }, [el('h2', { text: 'How to start' })].concat(start ? guideNodes(start) : [el('ol', null, [
      el('li', { html: '<strong>Say hello in chat.</strong> Your first word gives you a character; watching and chatting level it up.' }),
      el('li', { html: '<strong>Try a game:</strong> <code>!delve</code>, <code>!fish</code>, or a Rift effect with a shard. ' + a('commands', 'Every command') + '.' }),
      el('li', { html: '<strong>Link your accounts</strong> with <code>!link</code> (Twitch and YouTube), and Discord with <code>/forge link</code>: one character everywhere, and a gift for each one you open.' }),
      el('li', { html: '<strong>Shape your character:</strong> talents, lineage and occupation on ' + a('investigator', 'The Investigator') + '.' })
    ])])));
    // ---- every page, by group
    var groups = [], by = {};
    list.forEach(function (p) { var g = p.group || 'Pages'; if (!by[g]) { by[g] = []; groups.push(g); } by[g].push(p); });
    groups.forEach(function (g) {
      var grid = el('div', { class: 'eldr-grid' });
      by[g].forEach(function (p) {
        grid.appendChild(el('a', { class: 'ci hub-card' + (/work with me/i.test(g) ? ' work' : ''), href: navHref(p) }, [el('h3', { text: p.label }), p.text ? el('div', { class: 'eldr-small eldr-muted', text: p.text }) : null]));
      });
      out.push(el('section', { class: 'eldr-card' }, [el('h2', { text: g }), grid]));
    });
    out.push(foot(ctx.site && ctx.site.files && ctx.site.files['nav.json']));
    // ---- on now and next (events.json, live.json): filled in when they arrive
    Promise.all([loadOpt('events.json'), loadOpt('live.json')]).then(function (r) {
      var ev = r[0] || {}, lv = (r[1] && r[1].live) || {}, today = new Date().toISOString().slice(0, 10), nowS = Date.now() / 1000;
      var live = Object.keys(lv).some(function (k) { var t = +lv[k]; return t > 0 && nowS - t < 16 * 3600; });
      var evs = (ev.events || []).filter(function (e) { return e && e.name && e.kind !== 'hidden'; });
      var running = evs.filter(function (e) { return e.until ? e.until > nowS : (e.from <= today && today <= e.to); });
      var coming = evs.filter(function (e) { return !e.until && e.from > today; }).sort(function (x, y) { return x.from < y.from ? -1 : 1; }).slice(0, 3);
      var streams = guideFor(ctx, 'Hub: streams');
      var rows = [];
      rows.push(el('p', { html: live ? '<strong class="hub-live">● Live now.</strong> Come and say hello.' : (streams ? inline(streams) : 'Dave usually streams on <strong>Mondays, Thursdays and Saturdays</strong>.') }));
      var item = function (e, on) {
        var c = (e.look && /^#[0-9a-fA-F]{3,8}$/.test(e.look.accent || '')) ? e.look.accent : '#D4AF37';
        return el('li', null, [el('strong', { text: e.name, style: { color: c } }), ' ', el('span', { class: 'eldr-badge' + (on ? ' green' : ''), text: on ? 'Now' : evWhen(e) })]);
      };
      if (running.length || coming.length) rows.push(el('ul', { class: 'hub-events' }, running.map(function (e) { return item(e, true); }).concat(coming.map(function (e) { return item(e, false); }))));
      if (link('winners')) rows.push(el('p', { class: 'eldr-small', html: '<a href="' + esc(link('winners')) + '">Every event and who won →</a>' }));
      later.replaceWith(el('section', { class: 'eldr-card hub-now' }, [el('h2', { text: 'On now and next' })].concat(rows)));
    });
    return out;
  }

  function weight(g) { g = Number(g || 0); return g >= 1000 ? (g / 1000).toFixed(g >= 10000 ? 0 : 1).replace(/\.0$/, '') + ' kg' : num(g) + ' g'; }
  function pips(rank, ranks) {
    var n = el('span', { class: 'eldr-pips', role: 'img', 'aria-label': rank + ' of ' + ranks });
    for (var i = 0; i < ranks; i++) n.appendChild(el('i', { class: i < rank ? 'on' : '' }));
    return n;
  }
  function mark(n) { return n > 0 ? '✦' + (n > 1 ? n : '') + ' ' : ''; }
  function tabs(st, list, draw) {
    var row = el('div', { class: 'eldr-chips', role: 'group' });
    function paint() {
      row.innerHTML = '';
      list.forEach(function (t) {
        row.appendChild(el('button', { class: 'eldr-chip', type: 'button', 'aria-pressed': String(st.tab === t[0]), text: t[1], onclick: function () { st.tab = t[0]; paint(); draw(); } }));
      });
    }
    paint();
    row.pick = function (id) { st.tab = id; paint(); draw(); };
    return row;
  }

  // The look-up box: people.json is only fetched when someone uses it. Everything in it is already said in chat.
  function personCard(p, extra) {
    var kids = [el('div', { class: 'eldr-row' }, [
      el('h3', { text: mark(p.rebirths) + p.name }),
      el('span', { class: 'eldr-badge gold', text: 'Level ' + p.level })])];
    var line = [p.title, p.frame ? p.frame + ' frame' : '', [p.lineage, p.occupation].filter(Boolean).join(' '), p.pronouns].filter(Boolean).join(' · ');
    if (line) kids.push(el('div', { class: 'eldr-small eldr-muted', text: line }));
    if ((p.aka || []).length) kids.push(el('div', { class: 'eldr-small eldr-muted', text: 'Also known as ' + p.aka.join(', ') }));
    if (p.rebirths > 0) kids.push(el('div', { class: 'eldr-small', text: 'Born again ' + (p.rebirths === 1 ? 'once' : p.rebirths + ' times') + '.' }));
    if ((p.talents || []).length) {
      kids.push(el('h3', { text: 'Talents' }));
      kids.push(el('div', { class: 'lk-tal' }, p.talents.map(function (t) { return el('span', { class: 'lk-t' }, [t.name + ' ', pips(t.rank, t.ranks)]); })));
    }
    if ((p.banished || []).length) {
      kids.push(el('h3', { text: 'Elites banished' }));
      kids.push(el('div', { class: 'eldr-small', text: p.banished.join(', ') }));
    }
    var f = p.fishing, sk = p.skills || {};
    // 25 Nov: the Skills panel: other kinds of levelling, each in its own colour beside the gold Investigator level
    if (f || sk.delve || sk.discord || sk.fair) {
      var skill = function (cls, label, text, frac, tip) {
        var row = el('div', { class: 'lk-sk ' + cls, title: tip || '' }, [el('b', { text: label }), text]);
        if (typeof frac === 'number' && isFinite(frac)) row.appendChild(el('div', { class: 'lk-bar' }, [el('i', { style: 'width:' + Math.round(Math.max(0.03, Math.min(1, frac)) * 100) + '%' })]));
        return row;
      };
      var rows = [];
      if (f) rows.push(skill('fish', 'Night Fishing', 'skill ' + num(f.skill) + (f.rank ? ' · ' + f.rank : ''), f.skill / 300, 'Fishing skill goes to 300; angler ranks open the way (!fishing)'));
      if (sk.delve) rows.push(skill('delve', 'The Delve', 'Delver Rank ' + num(sk.delve.rank) + (sk.delve.deepest ? ' · deepest ' + num(sk.delve.deepest) : '') + (sk.delve.descents ? ' · ' + num(sk.delve.descents) + ' descents' : ''), null, '!delve rank in chat'));
      if (sk.discord) rows.push(skill('discord', 'Discord', (sk.discord.title || 'Not yet ranked') + ' · ' + num(sk.discord.messages) + ' messages' + (sk.discord.next ? ' · ' + sk.discord.next + ' at ' + num(sk.discord.nextAt) : ''),
        sk.discord.nextAt ? sk.discord.messages / sk.discord.nextAt : 1, 'Messages in the Discord (linked accounts, one a minute counts)'));
      if (sk.fair) rows.push(skill('fair', 'The Onyx Fair', sk.fair.title + ' · standing ' + num(sk.fair.standing), null, 'Standing at the Onyx Fair: tickets earned and spent, fortunes, visits (!fair)'));
      kids.push(el('h3', { text: 'Skills' }));
      kids.push(el('div', { class: 'lk-skills' }, rows));
    }
    if (f) {
      kids.push(el('h3', { text: 'Night Fishing' }));
      kids.push(el('div', { class: 'eldr-small', text: [num(f.species) + (f.species === 1 ? ' kind of fish' : ' kinds of fish') + ' in the journal', f.water ? 'fishing ' + f.water : ''].filter(Boolean).join(' · ') }));
      if (f.best) kids.push(el('div', { class: 'eldr-small', text: 'Best catch: ' + f.best.fish + ' (' + weight(f.best.grams) + ')' }));
      if ((f.legendaries || []).length) kids.push(el('div', { class: 'eldr-small' }, [el('span', { class: 'eldr-badge gold', text: 'Legendary' }), ' ' + f.legendaries.join(', ')]));
    }
    var more = extra ? extra(p) : null;
    if (more) kids.push(more);
    return el('article', { class: 'ci bound lk-card' }, kids);
  }
  function lookup(ctx, extra, o) {
    o = o || {};
    var st = ctx.state, people = null, busy = null;
    var input = el('input', { class: 'eldr-search', type: 'search', placeholder: 'A chat name…', 'aria-label': 'Look someone up by chat name', autocomplete: 'off', spellcheck: 'false', value: st.who || '' });
    var box = el('div', { 'aria-live': 'polite' });
    function get() {
      if (people) return Promise.resolve(people);
      if (!busy) busy = loadOpt('people.json').then(function (d) { people = (d && d.people) || []; busy = null; return people; });
      return busy;
    }
    function norm(s) { return String(s || '').toLowerCase().replace(/^@/, '').trim(); }
    function show(q) {
      st.who = q;
      q = norm(q);
      box.innerHTML = '';
      if (q.length < 2) return;
      get().then(function (list) {
        if (norm(input.value) !== q) return;
        box.innerHTML = '';
        if (!list.length) { box.appendChild(empty('Nobody is written down yet.')); return; }
        var exact = list.filter(function (p) { return norm(p.name) === q || (p.aka || []).some(function (a) { return norm(a) === q; }); })[0];
        if (exact) { box.appendChild(personCard(exact, extra)); return; }
        var near = list.filter(function (p) { return norm(p.name).indexOf(q) >= 0 || (p.aka || []).some(function (a) { return norm(a).indexOf(q) >= 0; }); });
        near.sort(function (a, b) { return (norm(a.name).indexOf(q) === 0 ? 0 : 1) - (norm(b.name).indexOf(q) === 0 ? 0 : 1) || b.level - a.level; });
        if (near.length === 1) { box.appendChild(personCard(near[0], extra)); return; }
        if (!near.length) { box.appendChild(el('p', { class: 'eldr-muted eldr-small', style: { textAlign: 'center' }, html: 'Nobody by that name is on the public pages. A name appears after its first XP on stream, and <code>!forget</code> takes it off again.' })); return; }
        box.appendChild(el('div', { class: 'eldr-chips', style: { margin: '0' } }, near.slice(0, 12).map(function (p) {
          return el('button', { class: 'eldr-chip', type: 'button', text: p.name, onclick: function () { input.value = p.name; show(p.name); } });
        })));
        if (near.length > 12) box.appendChild(el('p', { class: 'eldr-muted eldr-small', style: { textAlign: 'center', marginTop: '8px' }, text: 'and ' + (near.length - 12) + ' more: keep typing.' }));
      });
    }
    var timer = null;
    input.addEventListener('input', function () { clearTimeout(timer); timer = setTimeout(function () { show(input.value); }, 180); });
    if (st.who == null) { try { var w = new URLSearchParams(location.search).get('who'); if (w) { st.who = w.slice(0, 40); input.value = st.who; } } catch (e) {} }
    if (st.who) show(st.who);
    return el('section', { class: 'eldr-card' }, [el('h2', { text: o.title || 'Look someone up' }),
      el('p', { class: 'eldr-muted eldr-small', html: o.intro || 'Type a chat name to see that investigator: the same things <code>!level</code>, <code>!talent</code>, <code>!banished</code> and <code>!fishing</code> say in chat. <code>!forget</code> in chat takes you off every page here.' }),
      input, box]);
  }

  // ================================================================== THE TALENT TREE (11 Nov)
  // A planner, the way talent calculators work: click to take a rank, right-click to give it back. It spends nothing:
  // the site knows nobody. It writes the one chat line (!talent build …) that takes the build for real.
  // investigator.json: trees[].talents[] = { id, name, ranks, cost, capstone, soon, text, needs:[{id, rank}], points }.
  function hash(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  // A small rune for every talent, always the same for the same id: a path through a 3x3 lattice inside the ring.
  function rune(id) {
    var h = hash('rune:' + id), pts = [], used = {}, n = 4 + (h % 3);
    function next() { h ^= h << 13; h >>>= 0; h ^= h >>> 17; h ^= h << 5; h >>>= 0; return h; }
    while (pts.length < n) { var k = next() % 9; if (used[k]) continue; used[k] = 1; pts.push([6 + (k % 3) * 6, 6 + Math.floor(k / 3) * 6]); }
    var d = pts.map(function (p, i) { return (i ? 'L' : 'M') + p[0] + ' ' + p[1]; }).join(' ');
    var dot = pts[next() % pts.length];
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + d + '" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<circle cx="' + dot[0] + '" cy="' + dot[1] + '" r="1.9" fill="currentColor"/></svg>';
  }
  // Shared by the talent trees and the Covenant (18 Nov). rows: a talent sits one row under what it needs; a capstone (points in the tree) sits on a row of its own at the foot
  function ttLayout(list, by) {
    var depth = {};
    function dep(t, guard) {
      if (depth[t.id] != null) return depth[t.id];
      if (guard > 12) return 0;
      var ps = (t.needs || []).map(function (n) { return by[n.id]; }).filter(function (p) { return p && p.tree === t.tree; });
      return (depth[t.id] = ps.length ? 1 + Math.max.apply(null, ps.map(function (p) { return dep(p, guard + 1); })) : 0);
    }
    list.forEach(function (t) { dep(t, 0); });
    var deepest = Math.max.apply(null, [0].concat(list.filter(function (t) { return !(t.points > 0); }).map(function (t) { return depth[t.id]; })));
    list.forEach(function (t) { if (t.points > 0 && !(t.needs || []).length) depth[t.id] = deepest + 1; });
    var rows = [], x = {};
    list.forEach(function (t) { (rows[depth[t.id]] = rows[depth[t.id]] || []).push(t); });
    rows = rows.filter(Boolean);
    // a long row without anything above it (odds and ends) wraps
    var wrapped = [];
    rows.forEach(function (r) {
      if (r.length <= 4) { wrapped.push(r); return; }
      var per = Math.ceil(r.length / Math.ceil(r.length / 4));
      for (var i = 0; i < r.length; i += per) wrapped.push(r.slice(i, i + per));
    });
    rows = wrapped;
    rows.forEach(function (r) {
      var want = r.map(function (t, i) {
        var ps = (t.needs || []).map(function (n) { return x[n.id]; }).filter(function (v) { return v != null; });
        return { t: t, w: ps.length ? ps.reduce(function (a, b) { return a + b; }, 0) / ps.length : (i + 0.5) / r.length * 100, i: i };
      }).sort(function (a, b) { return a.w - b.w || a.i - b.i; });
      var gap = 100 / Math.max(3, r.length), lo = gap / 2, hi = 100 - gap / 2;
      if (r.length === 1 && !(r[0].needs || []).length) want[0].w = 50;
      for (var i = 0; i < want.length; i++) want[i].w = Math.max(want[i].w, i ? want[i - 1].w + gap : lo);
      for (var j = want.length - 1; j >= 0; j--) want[j].w = Math.min(want[j].w, j < want.length - 1 ? want[j + 1].w - gap : hi);
      want.forEach(function (o) { x[o.t.id] = o.w; });
    });
    return { rows: rows, x: x };
  }

  function talentTree(ctx, d, redrawPage) {
    var st = ctx.state, trees = d.trees || [], tp = d.talentPoints || {}, first = Number(tp.firstLevel || 5), rebMax = Number(tp.rebirthMax || 0), maxLevel = Number(d.maxLevel || 60);
    var by = {}, order = [];
    trees.forEach(function (tr) { (tr.talents || []).forEach(function (t) { t.tree = tr.id; t.treeName = tr.name; by[t.id] = t; order.push(t); }); });
    if (!st.build) {
      st.build = {}; st.base = st.base || {};
      try {
        var q = new URLSearchParams(location.search).get('build') || '';
        q.split('.').forEach(function (tok) { var m = /^([a-z0-9]+?)(\d+)$/.exec(tok); if (m && by[m[1]]) st.build[m[1]] = Math.min(by[m[1]].ranks, Number(m[2])); });
      } catch (e) {}
      // a link is only kept as far as the tree's own rules allow
      var again = true, keep = {};
      while (again) { again = false; order.forEach(function (t) { if (st.build[t.id] && !keep[t.id]) { var b = st.build; st.build = keep; var ok = !blocks(t).length; st.build = b; if (ok) { keep[t.id] = b[t.id]; again = true; } } }); }
      st.build = keep;
    }
    function rank(id) { return st.build[id] || 0; }
    function base(id) { return (st.base && st.base[id]) || 0; }
    function inTree(tree, not) { return order.reduce(function (a, t) { return a + (t.tree === tree && t.id !== not ? rank(t.id) * t.cost : 0); }, 0); }
    function spent() { return order.reduce(function (a, t) { return a + rank(t.id) * t.cost; }, 0); }
    function blocks(t) {
      var out = [];
      (t.needs || []).forEach(function (n) { var p = by[n.id]; if (p && rank(p.id) < n.rank) out.push(p.name + (n.rank > 1 ? ' at rank ' + n.rank : '')); });
      if (t.points > 0 && inTree(t.tree, t.id) < t.points) out.push(t.points + ' points in the ' + t.treeName + ' tree (' + inTree(t.tree, t.id) + ' so far)');
      return out;
    }
    function cap() { return Math.max(0, maxLevel - first + 1) + rebMax; }
    function budget() { var m = st.me; if (m && m.points != null) return m.points; return m ? (m.level >= first ? m.level - first + 1 : 0) + Math.min(rebMax, m.rebirths || 0) : null; }
    function whyNotAdd(t) {
      if (t.soon) return 'Not ready yet: it waits for its part of the game.';
      if (rank(t.id) >= t.ranks) return 'Already at its top rank.';
      var b = blocks(t); if (b.length) return 'Needs ' + b.join(' and ') + ' first.';
      if (spent() + t.cost > cap()) return 'That is every talent point there is.';
      return '';
    }
    function whyNotRemove(t) {
      if (rank(t.id) <= 0) return 'Nothing to give back.';
      if (rank(t.id) <= base(t.id)) return 'Already taken in the game. Only a stay at Arkham Sanitarium gives it back.';
      st.build[t.id]--;
      var hurt = order.filter(function (u) { return u.id !== t.id && rank(u.id) > 0 && blocks(u).length; })[0];
      st.build[t.id]++;
      return hurt ? hurt.name + ' rests on this. Give that back first.' : '';
    }
    function levelFor(pts) { return pts <= 0 ? 0 : first + pts - 1; }
    function save() {
      try {
        var u = new URL(location.href), s = order.filter(function (t) { return rank(t.id) > 0; }).map(function (t) { return t.id + rank(t.id); }).join('.');
        if (s) u.searchParams.set('build', s); else u.searchParams.delete('build');
        history.replaceState(null, '', u.toString());
      } catch (e) {}
    }
    function command() {
      var parts = order.filter(function (t) { return rank(t.id) > base(t.id); }).map(function (t) { return t.id + (t.ranks > 1 ? ':' + rank(t.id) : ''); });
      return parts.length ? '!talent build ' + parts.join(' ') : '';
    }

    // 12 Nov: members save a build to their own character with the key from /shard key (the Rift page's key). The forge
    // checks the key and the membership and queues "!talent build …" for Codex :: Engine; the Codex checks every rule
    // and only ever adds ranks. Without a key (or for non-members) the tree stays the planner + chat line it was.
    var api = ctx.site && ctx.site.staffApi ? String(ctx.site.staffApi).replace(/\/+$/, '') : '';
    function tcall(path, opts) {
      opts = opts || {};
      opts.headers = Object.assign({ 'X-Rift-Key': stored(RIFT_KEY) || '' }, opts.headers || {});
      opts.cache = 'no-store'; opts.credentials = 'omit';
      return fetch(api + path, opts).then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { status: r.status, j: j || {} }; }); });
    }
    function loadMe(keepPlan) {
      takeRiftKey();
      if (!api || !stored(RIFT_KEY)) { st.acct = null; return; }
      st.acct = { busy: true };
      tcall('/web/talent/me').then(function (res) {
        if (res.status === 401) { store(RIFT_KEY, null); st.acct = { err: 'Your key has expired or was revoked. Get a new one with /shard key in Discord.' }; draw(); return; }
        if (res.status !== 200 || !res.j.ok) { st.acct = { err: res.j.error || 'Your character is out of reach right now.' }; draw(); return; }
        var d = res.j, old = st.build || {};
        st.acct = d;
        st.me = { name: d.name, level: d.level, points: d.points, mine: true };
        st.base = {}; Object.keys(d.ranks || {}).forEach(function (k) { if (by[k]) st.base[k] = Math.min(by[k].ranks, d.ranks[k]); });
        st.build = {}; Object.keys(st.base).forEach(function (k) { st.build[k] = st.base[k]; });
        // what was planned on top stays (taking more of something never breaks what rests on it)
        if (keepPlan) Object.keys(old).forEach(function (k) { if (by[k] && old[k] > (st.build[k] || 0)) st.build[k] = old[k]; });
        save(); draw();
      }).catch(function () { st.acct = { err: 'Your character is out of reach right now (the forge may be offline).' }; draw(); });
    }
    if (st.acct === undefined) loadMe(true);
    // 18 Nov: the tree is for everyone to look at, but planning wants a signed-in, linked account (the key from
    // /shard key). Saving still wants a membership (canSave). With no forge configured the planner stays open.
    function canPlan() { return !api || !!(st.acct && st.acct.ok); }
    var SIGN_IN = 'Sign in with your key (above) to plan a build. Anyone with a linked account can plan; members can also save it.';
    function account() {
      if (!api) return null;
      var a = st.acct, box = el('section', { class: 'eldr-card tt-acct' });
      if (!a || a.err) {
        var input = el('input', { class: 'eldr-search eldr-keyin', type: 'password', autocomplete: 'off', spellcheck: 'false', placeholder: 'rift_… or the link from Discord', 'aria-label': 'Your key' });
        var msg = el('p', { class: 'eldr-keymsg', text: a && a.err ? a.err : '' });
        box.appendChild(el('h2', { text: 'Sign in to plan' }));
        box.appendChild(el('p', { class: 'eldr-small', html: 'The trees are here for everyone to read. To plan a build, sign in with your key: in Discord, type <code>/shard key</code> (the same key as the Rift page) and open its link once, or paste the key here. Your Discord has to be linked first: <code>/forge link</code>. Members can then send a build straight to their character.' }));
        box.appendChild(el('form', { onsubmit: function (ev) {
          ev.preventDefault();
          var m = (input.value || '').trim().match(/rift_[A-Za-z0-9_\-]+/);
          if (!m || m[0].length > 80) { msg.textContent = 'That doesn\'t look like a key. It starts with rift_.'; return; }
          store(RIFT_KEY, m[0]); loadMe(true); draw();
        } }, [el('div', { class: 'eldr-keyrow' }, [input, el('button', { class: 'eldr-chip', type: 'submit', text: 'Load my character' })]), msg]));
        return memberGate(ctx, box, 'Planning and saving a build from the site is for members of eldritzh.com. Everyone can read the trees here, and !talent build works in chat for all.');
      }
      if (a.busy) { box.appendChild(el('p', { class: 'eldr-muted', text: 'Looking up your character…' })); return box; }
      box.appendChild(el('div', { class: 'eldr-keyrow', style: { justifyContent: 'space-between', margin: '0' } }, [
        el('div', null, [el('h2', { text: 'Your character · ' + (a.name || ''), style: { margin: '0' } }),
          el('div', { class: 'eldr-small eldr-muted', text: a.known ? 'Level ' + a.level + ' · ' + a.points + (a.points === 1 ? ' talent point' : ' talent points') + ', ' + a.free + ' free' : 'No talent points yet: they come from level ' + first + '.' })]),
        el('div', { class: 'tt-acts' }, [
          el('button', { class: 'eldr-chip', type: 'button', text: 'Reload', onclick: function () { st.saved = ''; loadMe(false); draw(); } }),
          el('button', { class: 'eldr-chip', type: 'button', text: 'Sign out', onclick: function () { store(RIFT_KEY, null); st.acct = null; st.me = null; st.base = {}; st.saved = ''; draw(); } })])]));
      if (!a.canSave && a.why) box.appendChild(el('p', { class: 'eldr-note', style: { margin: '10px 0 0' }, text: a.why }));
      if (a.note) box.appendChild(el('p', { class: 'eldr-note', style: { margin: '10px 0 0' }, text: a.note }));
      if (a.pending) box.appendChild(el('p', { class: 'eldr-small eldr-muted', style: { margin: '10px 0 0' }, text: 'Your last change is already in effect here; the stream side catches up when Streamer.bot next runs.' }));
      // 12 Dec: where your XP came from, and the supporters' mark
      if (a.supporter) box.appendChild(el('p', { class: 'eldr-small', style: { margin: '10px 0 0' }, html: '<b style="color:var(--gold)">\u2726 Supporter</b> · one more rite in your Litany, one more swap, and 10% more XP to your own level while you sub or are a member.' }));
      if (a.xpSplit && a.xpSplit.length) {
        var sp = el('details', { class: 'eldr-xpsplit', style: { marginTop: '10px' } }, [el('summary', { text: 'Where your XP came from' })]);
        a.xpSplit.forEach(function (x) {
          sp.appendChild(el('div', { class: 'eldr-small', style: { marginTop: '6px' } }, [
            el('div', { class: 'eldr-row', style: { margin: '0' } }, [el('span', { text: x.name }), el('span', { class: 'eldr-muted', text: num(x.xp) + ' XP · ' + x.pct + '%' })]),
            bar(x.pct, x.id === 'support' ? 'gold' : '')]));
        });
        box.appendChild(sp);
      }
      return box;
    }
    function saveToCharacter(cmd, btn, msg) {
      btn.disabled = true; msg.textContent = '';
      tcall('/web/talent/build', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ build: cmd, nonce: nonce() }) })
        .then(function (res) {
          if (res.status === 401) { store(RIFT_KEY, null); st.acct = { err: 'Your key has expired or was revoked. Get a new one with /shard key in Discord.' }; draw(); return; }
          if (res.status !== 200 || !res.j.ok) { btn.disabled = false; msg.textContent = res.j.error || 'That didn\'t work. Try again in a moment.'; return; }
          st.saved = res.j.text || 'Sent to your character.';
          draw();
          clearTimeout(st.reloadTimer);
          if (res.j.done) { loadMe(true); return; }   // 1.27.0: the forge takes it at once (pending picks), so show it now
          st.reloadTimer = setTimeout(function () { if (document.body.contains(root)) { st.saved = ''; loadMe(true); } }, 75000);   // the bridge runs every minute
        })
        .catch(function () { btn.disabled = false; msg.textContent = 'The forge is out of reach right now. Nothing was sent.'; });
    }

    var root = el('div', { class: 'tt' }), focusId = null;
    function add(t) {
      if (!canPlan()) { st.sel = t.id; st.msg = ''; draw(); return; }   // signed out: a click only reads it
      var w = whyNotAdd(t); st.sel = t.id; if (w) { st.msg = w; st.shake = t.id; } else { st.build[t.id] = rank(t.id) + 1; st.msg = ''; } save(); draw();
    }
    function remove(t) {
      if (!canPlan()) { st.sel = t.id; st.msg = ''; draw(); return; }
      var w = whyNotRemove(t); st.sel = t.id;
      if (w) { st.msg = w; st.shake = t.id; } else { st.build[t.id]--; if (!st.build[t.id]) delete st.build[t.id]; st.msg = ''; }
      save(); draw();
    }
    function copy(text, btn) {
      function done() { var old = btn.textContent; btn.textContent = 'Copied'; setTimeout(function () { btn.textContent = old; }, 1400); }
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, function () {});
      else { var ta = el('textarea', { style: { position: 'fixed', opacity: '0' } }); ta.value = text; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); done(); } catch (e) {} document.body.removeChild(ta); }
    }

    function node(t) {
      var r = rank(t.id), b = blocks(t), locked = !t.soon && r === 0 && b.length > 0;
      var state = t.soon ? 'soon' : r >= t.ranks ? 'full' : r > 0 ? 'some' : locked ? 'locked' : 'open';
      var n = el('button', { type: 'button', class: 'tt-node ' + state + (t.capstone ? ' cap' : '') + (st.sel === t.id ? ' sel' : '') + (st.shake === t.id ? ' shake' : '') + (canPlan() ? '' : ' ro'),
        'data-id': t.id, title: t.name + ': ' + t.text,
        'aria-label': t.name + ', rank ' + r + ' of ' + t.ranks + (t.soon ? ', not ready yet' : locked ? ', locked: needs ' + b.join(' and ') : ''),
        'aria-pressed': String(st.sel === t.id),
        onclick: function () { focusId = t.id; add(t); },
        oncontextmenu: function (e) { e.preventDefault(); focusId = t.id; remove(t); },
        onkeydown: function (e) { if (e.key === 'Backspace' || e.key === 'Delete' || e.key === '-') { e.preventDefault(); focusId = t.id; remove(t); } }
      }, [el('span', { class: 'tt-ring', html: rune(t.id) }), el('span', { class: 'tt-rank', text: t.soon ? 'soon' : r + '/' + t.ranks })]);
      return n;
    }
    function treeCard(tr) {
      var lay = ttLayout(tr.talents || [], by), ROW = 124, TOP = 16, ys = [], yy = TOP;
      lay.rows.forEach(function (r) { if (r.some(function (t) { return t.points > 0; })) yy += 30; ys.push(yy); yy += ROW; });
      var H = yy;
      var stage = el('div', { class: 'tt-stage', style: { height: H + 'px' } });
      var lines = '';
      lay.rows.forEach(function (r, ri) {
        r.forEach(function (t) {
          (t.needs || []).forEach(function (nd) {
            var p = by[nd.id]; if (!p || lay.x[p.id] == null) return;
            var pr = -1; lay.rows.forEach(function (rr, k) { if (rr.indexOf(p) >= 0) pr = k; });
            if (pr < 0) return;
            var x1 = lay.x[p.id], y1 = ys[pr] + 58, x2 = lay.x[t.id], y2 = ys[ri] - 2, m = (y1 + y2) / 2;
            var met = rank(p.id) >= nd.rank;
            lines += '<path class="' + (met ? 'on' : '') + '" d="M' + x1 + ' ' + y1 + ' C' + x1 + ' ' + m + ' ' + x2 + ' ' + m + ' ' + x2 + ' ' + y2 + '" vector-effect="non-scaling-stroke"/>';
          });
        });
      });
      var svg = el('div', { class: 'tt-lines', html: '<svg viewBox="0 0 100 ' + H + '" preserveAspectRatio="none" aria-hidden="true">' + lines + '</svg>' });
      stage.appendChild(svg);
      lay.rows.forEach(function (r, ri) {
        r.forEach(function (t) {
          var gate = t.points > 0 ? el('span', { class: 'tt-gate' + (inTree(t.tree, t.id) >= t.points ? ' on' : ''), text: Math.min(inTree(t.tree, t.id), t.points) + ' / ' + t.points + ' points in ' + tr.name }) : null;
          stage.appendChild(el('div', { class: 'tt-cell', style: { left: lay.x[t.id] + '%', top: ys[ri] + 'px' } }, [gate, node(t), el('span', { class: 'tt-name', text: t.name })]));
        });
      });
      var pts = inTree(tr.id, null);
      return el('section', { class: 'eldr-card tt-tree' + (pts ? ' has' : '') }, [
        el('div', { class: 'eldr-row' }, [el('h2', { text: tr.name }), el('span', { class: 'eldr-badge' + (pts ? ' gold' : ''), text: pts + (pts === 1 ? ' point' : ' points') })]), stage]);
    }
    function detail() {
      var t = by[st.sel];
      if (!t) return el('div', { class: 'tt-detail idle' }, [el('p', { class: 'eldr-muted', html: canPlan()
        ? '<strong>Click a talent</strong> to take a rank. <strong>Right-click</strong> (or the − button) gives it back. Start with the ones on the top row: the others open as you go.'
        : '<strong>Click a talent</strong> to read what it does. ' + esc(SIGN_IN) })]);
      var r = rank(t.id), b = blocks(t), wa = whyNotAdd(t), wr = whyNotRemove(t);
      var needs = (t.needs || []).map(function (n) { var p = by[n.id]; return p ? p.name + (n.rank > 1 ? ' at rank ' + n.rank : '') : ''; }).filter(Boolean);
      if (t.points > 0) needs.push(t.points + ' points in the ' + t.treeName + ' tree');
      return el('div', { class: 'tt-detail' }, [
        el('div', { class: 'eldr-row' }, [
          el('div', null, [el('h3', { text: t.name }), el('div', { class: 'eldr-small eldr-muted', text: t.treeName + (t.capstone ? ' · Capstone' : '') + ' · ' + t.cost + (t.cost === 1 ? ' point' : ' points') + (t.ranks > 1 ? ' a rank' : '') })]),
          canPlan() ? el('div', { class: 'tt-step' }, [
            el('button', { type: 'button', class: 'tt-btn', disabled: wr ? '' : null, 'aria-label': 'Give a rank of ' + t.name + ' back', text: '−', onclick: function () { remove(t); } }),
            pips(r, t.ranks),
            el('button', { type: 'button', class: 'tt-btn', disabled: wa ? '' : null, 'aria-label': 'Take a rank of ' + t.name, text: '+', onclick: function () { add(t); } })])
            : el('div', { class: 'tt-step' }, [pips(r, t.ranks)])]),
        el('p', { text: String(t.text || '').replace(/^Capstone:\s*/i, '').replace(/^./, function (c) { return c.toUpperCase(); }) + (/[.!?]$/.test(t.text || '') ? '' : '.') }),
        needs.length ? el('div', { class: 'eldr-small ' + (b.length ? 'tt-need' : 'tt-met'), text: b.length ? 'Needs ' + b.join(' and ') + ' first.' : 'Opened by ' + needs.join(' and ') + '.' }) : null,
        st.msg && !(b.length && /^Needs /.test(st.msg)) ? el('div', { class: 'eldr-small tt-msg', role: 'status', text: st.msg }) : null,
        canPlan() ? null : el('div', { class: 'eldr-small eldr-muted', style: { marginTop: '6px' }, text: SIGN_IN })]);
    }
    function summary() {
      var s = spent(), bud = budget(), lvl = levelFor(s), cmd = command(), m = st.me, kids = [];
      var baseSpent = order.reduce(function (a, t) { return a + base(t.id) * t.cost; }, 0);
      var line;
      if (!canPlan()) line = s ? 'A shared build, to read. Sign in to plan your own.' : 'Read-only: sign in to plan a build.';
      else if (!s) line = 'No talents picked yet.';
      else if (bud != null) {
        line = bud - s >= 0 ? (bud - s) + (bud - s === 1 ? ' point' : ' points') + ' left at level ' + m.level + '.'
          : 'This is ' + (s - bud) + (s - bud === 1 ? ' point' : ' points') + ' more than level ' + m.level + ' has. ' + (lvl <= maxLevel ? 'It all fits at level ' + (lvl - Math.min(rebMax, m.rebirths || 0)) + '.' : 'The last of it comes with Rebirths.');
      } else line = lvl <= maxLevel ? 'This build is whole at level ' + lvl + '.' : 'This build needs the top level and ' + (lvl - maxLevel) + (lvl - maxLevel === 1 ? ' Rebirth.' : ' Rebirths.');
      kids.push(el('div', { class: 'eldr-row' }, [
        el('div', null, [el('span', { class: 'tt-total', text: s + (s === 1 ? ' point' : ' points') }), el('span', { class: 'eldr-small eldr-muted', text: '  ' + line })]),
        el('div', { class: 'tt-acts' }, [
          s > baseSpent && canPlan() ? el('button', { type: 'button', class: 'eldr-chip', text: 'Clear', onclick: function () { st.build = {}; Object.keys(st.base || {}).forEach(function (k) { st.build[k] = st.base[k]; }); st.msg = ''; st.sel = null; save(); draw(); } }) : null,
          s ? el('button', { type: 'button', class: 'eldr-chip', text: 'Copy link', onclick: function (e) { copy(location.href, e.currentTarget); } }) : null])]));
      if (m && !m.mine) kids.push(el('div', { class: 'eldr-small eldr-muted' }, ['Planning from ' + m.name + '’s talents (level ' + m.level + '). ',
        el('button', { type: 'button', class: 'tt-link', text: 'Start empty instead', onclick: function () { st.me = null; st.base = {}; st.build = {}; st.msg = ''; save(); draw(); } })]));
      return el('section', { class: 'eldr-card tt-sum' }, kids);
    }
    function takeIt() {
      var cmd = command();
      if (!cmd || !canPlan()) return null;
      var btn = el('button', { type: 'button', class: 'eldr-chip tt-copy', text: 'Copy', onclick: function () { copy(cmd, btn); } });
      var a = st.acct;
      if (a && a.ok && a.canSave) {
        var msg = el('p', { class: 'eldr-keymsg' });
        var sv = el('button', { type: 'button', class: 'eldr-chip tt-save', text: 'Save to my character' });
        sv.addEventListener('click', function () { saveToCharacter(cmd, sv, msg); });
        return el('section', { class: 'eldr-card tt-cmd' }, [el('h2', { text: 'Take it' }),
          st.saved ? el('p', { class: 'eldr-note', role: 'status', text: st.saved }) : null,
          el('div', { class: 'tt-cmdrow' }, [el('code', { text: cmd }), sv, btn]), msg,
          el('p', { class: 'eldr-small eldr-muted', text: 'Saving sends exactly this line as you, so the same rules apply as in chat: what your points and the tree allow is taken, the rest waits, and chat says which. Nothing is ever taken away. Copy pastes it in chat yourself instead.' })]);
      }
      return el('section', { class: 'eldr-card tt-cmd' }, [el('h2', { text: 'Take it in chat' }),
        el('p', { class: 'eldr-small', text: 'Paste this in chat on stream and the build is yours:' }), el('div', { class: 'tt-cmdrow' }, [el('code', { text: cmd }), btn]),
        el('p', { class: 'eldr-small eldr-muted', text: 'Chat takes what your points and the tree allow, and tells you what has to wait. Nothing is spent here on the site.' })]);
    }
    function draw() {
      var had = focusId; focusId = null;
      root.innerHTML = '';
      var ac = account(); if (ac) root.appendChild(ac);
      if (st.saved && !command()) root.appendChild(el('p', { class: 'eldr-note', role: 'status', text: st.saved }));
      root.appendChild(summary());
      root.appendChild(el('section', { class: 'eldr-card tt-pick' }, [detail()]));
      var grid = el('div', { class: 'tt-grid' });
      trees.forEach(function (tr) { grid.appendChild(treeCard(tr)); });
      root.appendChild(grid);
      var take = takeIt(); if (take) root.appendChild(take);
      root.appendChild(el('p', { class: 'eldr-muted eldr-small', style: { textAlign: 'center' }, html: 'Changed your mind after taking them? <em>A Stay at Arkham Sanitarium</em> (channel points) or <code>!talent reset</code> hands every point back.' }));
      st.shake = null;
      if (had) { var f = root.querySelector('.tt-node[data-id="' + had + '"]'); if (f) f.focus({ preventScroll: true }); }
    }
    draw();
    return root;
  }

  // ================================================================== THE INVESTIGATOR (investigator.json, 11 Nov)
  // What things are and what they do, never the figures behind them: the feed carries no weights, odds or prices.
  var CROWN = { gold: 'The gold crown', silver: 'The silver crown', copper: 'The copper crown' };
  function investigator(ctx) {
    return load('investigator.json').then(function (d) {
      d = d || {};
      var st = ctx.state, trees = d.trees || [], occs = d.occupations || [], lins = d.lineages || [], board = d.board || [];
      if (!st.tab) st.tab = ctx.page === 'talents' && trees.length ? 'talents' : ctx.page === 'lineages' && lins.length ? 'lineages'
        : ctx.page === 'occupations' && occs.length ? 'occupations' : 'levels';   // 26 Nov: lineages / occupations open their tab
      var out = [head(ctx.opts, 'The Investigator', 'Everything you do is written down',
        'Turn up, play and support, and your investigator climbs: levels, titles, talents, and a lineage and an occupation of your own.')];
      var aw = d.awakening;
      out.push(el('div', { class: 'eldr-stats' }, [
        el('div', { class: 'eldr-stat' }, [el('b', { text: num(d.investigators) }), el('span', { text: 'Investigators' })]),
        d.maxLevel ? el('div', { class: 'eldr-stat' }, [el('b', { text: num(d.maxLevel) }), el('span', { text: 'Top level' })]) : null,
        aw ? el('div', { class: 'eldr-stat' }, [el('b', { text: num(aw.level) }), el('span', { text: 'Eldritzh’s Awakening' })]) : null,
        trees.length ? el('div', { class: 'eldr-stat' }, [el('b', { text: num(trees.reduce(function (a, t) { return a + (t.talents || []).length; }, 0)) }), el('span', { text: 'Talents' })]) : null
      ]));
      var hasTree = trees.length && trees.every(function (tr) { return (tr.talents || []).every(function (t) { return t.id; }); });
      var tabRow = null;
      out.push(lookup(ctx, hasTree ? function (p) {
        return el('div', { style: { marginTop: '14px' } }, [el('button', { type: 'button', class: 'eldr-chip', text: 'Open in the talent tree', onclick: function () {
          st.me = p; st.base = {}; (p.talents || []).forEach(function (t) { if (t.id) st.base[t.id] = t.rank; });
          st.build = {}; Object.keys(st.base).forEach(function (k) { st.build[k] = st.base[k]; }); st.sel = null; st.msg = '';
          if (tabRow) { tabRow.pick('talents'); tabRow.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
        } })]);
      } : null));
      var box = el('div');
      var list = [['levels', 'Levels']];
      if (trees.length) list.push(['talents', 'Talents']);
      if (lins.length) list.push(['lineages', 'Lineages']);
      if (occs.length) list.push(['occupations', 'Occupations']);
      list.push(['board', 'Leaderboard']);
      // 12 Nov: members take a lineage or an occupation right here, with the same key as the Rift page and the talent tree
      // (/shard key in Discord). The forge queues it as their own "!lineage <id>" / "!occupation <id>"; the Codex decides
      // the cost (free first change and after a retune, else an Eldritch Pact, taken then) and says so in chat.
      var papi = ctx.site && ctx.site.staffApi ? String(ctx.site.staffApi).replace(/\/+$/, '') : '';
      function pcall(path, opts) {
        opts = opts || {};
        opts.headers = Object.assign({ 'X-Rift-Key': stored(RIFT_KEY) || '' }, opts.headers || {});
        opts.cache = 'no-store'; opts.credentials = 'omit';
        return fetch(papi + path, opts).then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { status: r.status, j: j || {} }; }); });
      }
      var KEY_GONE = 'Your key has expired or was revoked. Get a new one with /shard key in Discord.';
      function pkLoad() {
        takeRiftKey();
        if (!papi || !stored(RIFT_KEY)) { st.pk = null; return; }
        st.pk = { busy: true };
        pcall('/web/talent/me').then(function (res) {
          if (res.status === 401) { store(RIFT_KEY, null); st.pk = { err: KEY_GONE }; }
          else if (res.status !== 200 || !res.j.ok) st.pk = { err: res.j.error || 'Your character is out of reach right now.' };
          else st.pk = res.j;
          draw();
        }).catch(function () { st.pk = { err: 'Your character is out of reach right now (the forge may be offline).' }; draw(); });
      }
      function pickBar(kind) {
        if (!papi) return null;
        if (st.pk === undefined) pkLoad();
        var a = st.pk, word = kind === 'lineage' ? 'lineage' : 'occupation', box = el('section', { class: 'eldr-card tt-acct' });
        if (!a || a.err) {
          var input = el('input', { class: 'eldr-search eldr-keyin', type: 'password', autocomplete: 'off', spellcheck: 'false', placeholder: 'rift_… or the link from Discord', 'aria-label': 'Your key' });
          var msg = el('p', { class: 'eldr-keymsg', text: a && a.err ? a.err : '' });
          box.appendChild(el('h2', { text: 'Take one from here' }));
          box.appendChild(el('p', { class: 'eldr-small', html: 'Members can pick their ' + word + ' right on this page. In Discord, type <code>/shard key</code> (the same key as the Rift page and the talent tree) and open its link once, or paste the key here. Your Discord has to be linked first: <code>/forge link</code>.' }));
          box.appendChild(el('form', { onsubmit: function (ev) {
            ev.preventDefault();
            var m = (input.value || '').trim().match(/rift_[A-Za-z0-9_\-]+/);
            if (!m || m[0].length > 80) { msg.textContent = 'That doesn\'t look like a key. It starts with rift_.'; return; }
            store(RIFT_KEY, m[0]); pkLoad(); draw();
          } }, [el('div', { class: 'eldr-keyrow' }, [input, el('button', { class: 'eldr-chip', type: 'submit', text: 'Load my character' })]), msg]));
          return memberGate(ctx, box, 'Picking your ' + word + ' from the site is for members of eldritzh.com. In chat, !' + word + ' works for everyone.');
        }
        if (a.busy) { box.appendChild(el('p', { class: 'eldr-muted', text: 'Looking up your character…' })); return box; }
        var cur = kind === 'lineage' ? a.lineage : a.occupation;
        box.appendChild(el('div', { class: 'eldr-keyrow', style: { justifyContent: 'space-between', margin: '0' } }, [
          el('div', null, [el('h2', { text: 'Your character · ' + (a.name || ''), style: { margin: '0' } }),
            el('div', { class: 'eldr-small eldr-muted', text: cur ? 'Your ' + word + ': ' + cur + '.' : 'No ' + word + ' yet: the first pick is free.' })]),
          el('div', { class: 'tt-acts' }, [
            el('button', { class: 'eldr-chip', type: 'button', text: 'Reload', onclick: function () { st.pkMsg = ''; pkLoad(); draw(); } }),
            el('button', { class: 'eldr-chip', type: 'button', text: 'Sign out', onclick: function () { store(RIFT_KEY, null); st.pk = null; st.pkMsg = ''; draw(); } })])]));
        if (!a.canSave && a.why) box.appendChild(el('p', { class: 'eldr-note', style: { margin: '10px 0 0' }, text: a.why }));
        else box.appendChild(el('p', { class: 'eldr-small eldr-muted', style: { margin: '10px 0 0' }, text: 'Use Take this on a card. A change costs 1 Eldritch Pact unless it is one of your free ones (the first change, and one after each retune); chat tells you which when it lands.' }));
        if (st.pkMsg) box.appendChild(el('p', { class: 'eldr-note', style: { margin: '10px 0 0' }, text: st.pkMsg }));
        return box;
      }
      function pickBtn(kind, o) {
        var a = st.pk;
        if (!papi || !a || !a.ok || !a.canSave) return null;
        var cur = kind === 'lineage' ? a.lineage : a.occupation;
        if (cur === o.name) return el('div', { style: { marginTop: '8px' } }, [el('span', { class: 'eldr-badge', text: 'You are this' })]);
        if (kind === 'lineage' && (a.linOpen || []).indexOf(o.name) < 0) return null;
        var btn = el('button', { class: 'eldr-chip', type: 'button', text: 'Take this', style: { marginTop: '8px' } });
        btn.onclick = function () {
          btn.disabled = true;
          pcall('/web/talent/pick', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ kind: kind, name: o.name, nonce: nonce() }) })
            .then(function (res) {
              if (res.status === 401) { store(RIFT_KEY, null); st.pk = { err: KEY_GONE }; draw(); return; }
              st.pkMsg = res.j.text || res.j.error || (res.j.ok ? 'Sent.' : 'That didn\'t work. Try again in a moment.');
              draw();
              if (res.j.done) { clearTimeout(st.pkTimer); pkLoad(); }   // 1.27.0: in effect at once
              else if (res.j.queued) { clearTimeout(st.pkTimer); st.pkTimer = setTimeout(function () { if (document.body.contains(box)) { st.pkMsg = ''; pkLoad(); } }, 75000); }
            })
            .catch(function () { st.pkMsg = 'The forge is out of reach right now. Nothing was sent.'; draw(); });
        };
        return btn;
      }
      function ladder(rows, what) {
        var t = el('table', { class: 'cx-top' }), tb = el('tbody');
        rows.forEach(function (r) { tb.appendChild(el('tr', null, [el('td', { text: r.level }), el('td', { text: r.name })])); });
        t.appendChild(tb);
        return el('article', { class: 'ci' }, [el('h3', { text: what }), t]);
      }
      function draw() {
        box.innerHTML = '';
        if (st.tab === 'talents' && hasTree) {
          box.appendChild(el('section', { class: 'eldr-card' }, [el('h2', { text: 'The talent trees' }),
            el('p', { html: 'Talent points come with your levels, from level ' + ((d.talentPoints || {}).firstLevel || 5) + '. Plan a build here: take the talents on the top row first, and the ones below open as you go. A <strong>capstone</strong> is the last thing a tree teaches, and wants points in its tree first.' }),
            el('p', { class: 'eldr-muted eldr-small', html: 'This is a planner. When you like what you see, it writes one line for chat that takes it for real' + (ctx.site && ctx.site.staffApi ? ', and members can save it straight to their character' : '') + '. In chat you can also take them one at a time: <code>!talent &lt;name&gt;</code> (in Discord: <code>/talent</code>).' })]));
          box.appendChild(talentTree(ctx, d));
        } else if (st.tab === 'talents') {
          box.appendChild(el('section', { class: 'eldr-card' }, [el('h2', { text: 'Talents' }),
            el('p', { html: 'Talent points come with your levels. Spend them in any tree with <code>!talent &lt;name&gt;</code> (in Discord: <code>/talent</code>); <code>!talent</code> shows what you have. The dots are how many ranks a talent has. A capstone is the last thing a tree teaches.' }),
            el('p', { class: 'eldr-muted eldr-small', html: 'Changed your mind? <em>A Stay at Arkham Sanitarium</em> (channel points) or <code>!talent reset</code> hands every point back.' })]));
          trees.forEach(function (tr) {
            var sec = el('section', { class: 'eldr-card' }, [el('h2', { text: tr.name })]);
            (tr.talents || []).forEach(function (t) {
              sec.appendChild(el('div', { class: 'cx-ach' }, [
                el('span', { class: 'nm' }, [t.name, t.capstone ? el('span', { class: 'eldr-badge gold', style: { marginLeft: '8px' }, text: 'Capstone' }) : null,
                  t.soon ? el('span', { class: 'eldr-badge', style: { marginLeft: '8px' }, text: 'Coming soon' }) : null]),
                pips(0, t.ranks),
                el('span', { class: 'ds', text: String(t.text || '').replace(/^Capstone:\s*/i, '').replace(/^./, function (c) { return c.toUpperCase(); }) })]));
            });
            box.appendChild(sec);
          });
        } else if (st.tab === 'lineages') {
          var linCard = function (o) {
            return el('article', { class: 'ci' }, [
              el('h3', null, [o.name, o.locked ? el('span', { class: 'eldr-badge', style: { marginLeft: '8px' }, text: 'Behind a deed' }) : null]),
              boonBane(o.text),
              (o.stages || []).length ? el('div', { class: 'eldr-small eldr-muted', text: 'In time: ' + o.stages.map(function (s) { return s.name + ' at level ' + s.level; }).join(', ') + '.' }) : null,
              o.locked && o.open ? el('div', { class: 'eldr-small eldr-muted', text: 'To open it: ' + String(o.open).replace(/\s*\(!rebirth\)/, '') + '.' }) : null,
              pickBtn('lineage', o)]);
          };
          var lbar = pickBar('lineage'); if (lbar) box.appendChild(lbar);
          var here = lins.filter(function (o) { return !o.otherworld; }), other = lins.filter(function (o) { return o.otherworld; });
          box.appendChild(el('section', { class: 'eldr-card' }, [el('h2', { text: 'Lineages' }),
            el('p', { html: 'What your investigator is, under the skin. Every lineage is good at some things and bad at others, the way that blood would be: in descents, raids and the Delve, against certain foes and with certain weapons, in banishing, and at the water. One at a time: <code>!lineage &lt;name&gt;</code>, and <code>!lineage info &lt;name&gt;</code> says it in full (in Discord: <code>/lineage</code>, <code>/lineage info:</code>). Some only open after a deed, and a few change their name as you level; what they are good and bad at stays the same.' }),
            el('div', { class: 'eldr-grid' }, here.map(linCard))]));
          if (other.length) box.appendChild(el('section', { class: 'eldr-card' }, [el('h2', { text: 'Otherworlders' }),
            el('p', { class: 'eldr-muted eldr-small', text: 'They came through the Rift, like much else.' }),
            el('div', { class: 'eldr-grid' }, other.map(linCard))]));
          box.appendChild(el('section', { class: 'eldr-card' }, [el('h2', { text: 'Who you are' }),
            el('p', { html: 'Apart from all that, you can tell the ledger who you are, if you want to: <code>!identity</code> and <code>!pronouns</code> (in Discord: <code>/identity</code>, <code>/pronouns</code>). It changes nothing in play, it costs nothing, and you can change it or take it back whenever you like. <code>!character</code> shows your whole investigator.' })]));
        } else if (st.tab === 'occupations') {
          var grid = el('div', { class: 'eldr-grid' });
          occs.forEach(function (o) { grid.appendChild(el('article', { class: 'ci' }, [el('h3', { text: o.name }), boonBane(o.text), pickBtn('occupation', o)])); });
          var obar = pickBar('occupation'); if (obar) box.appendChild(obar);
          box.appendChild(el('section', { class: 'eldr-card' }, [el('h2', { text: 'Occupations' }),
            el('p', { html: 'What your investigator did before the dark found them. A trade has its strengths and its blind spots: each occupation is good at some fights, foes and waters and bad at others. One at a time: <code>!occupation &lt;name&gt;</code>, and <code>!occupation info &lt;name&gt;</code> says it in full (in Discord: <code>/occupation</code>, <code>/occupation info:</code>).' }),
            el('p', { class: 'eldr-muted eldr-small', text: 'Your occupation and your lineage add up, and your talents come on top. Since 12 November everyone may change each once for free.' }), grid]));
        } else if (st.tab === 'board') {
          if (!board.length) { box.appendChild(empty('Nobody has earned XP yet.')); return; }
          var t = el('table', { class: 'stack cx-top' }), tb = el('tbody');
          t.appendChild(el('thead', null, el('tr', null, ['', 'Investigator', 'Level', 'Title'].map(function (x) { return el('th', { text: x }); }))));
          board.forEach(function (r) {
            tb.appendChild(el('tr', null, [el('td', { text: '#' + r.rank }), el('td', null, [el('strong', { text: mark(r.rebirths) + r.name })]),
              el('td', { text: 'Level ' + r.level }), el('td', { class: 'eldr-muted', text: r.title || '' })]));
          });
          t.appendChild(tb);
          box.appendChild(el('section', { class: 'eldr-card' }, [el('div', { class: 'eldr-row' }, [el('h2', { text: 'The highest investigators' }),
            el('span', { class: 'eldr-badge', text: num(d.investigators) + ' in all' })]), t,
            el('p', { class: 'eldr-muted eldr-small', text: '✦ marks someone who was born again. Anyone further down is in the look-up box above.' })]));
        } else {
          box.appendChild(el('section', { class: 'eldr-card' }, [el('h2', { text: 'How you level' }),
            el('p', { html: 'Everything you do on stream earns XP, and XP becomes levels. <code>!level</code> shows where you stand and <code>!level &lt;name&gt;</code> where someone else does. Linked accounts level together.' }),
            el('ul', null, [
              '<strong>Turning up:</strong> being here for a stream, chatting, watching, your first message of the night.',
              '<strong>Playing:</strong> banishing Beings and fighting Elites, duels and gambles, descents and the Delve, fishing, riddles, prophecies and bounties, goblins, rituals and chants, dreams and expeditions, the Stars, the forge, the Pact Wheel and more. Unlocking achievements counts too.',
              '<strong>Supporting:</strong> bits, subs and gifted subs, memberships, tips and the shop.'
            ].map(function (h) { return el('li', { html: h }); })),
            el('p', { class: 'eldr-muted eldr-small', text: 'Some things only count so many times a stream, so nobody levels by repeating one command.' })]));
          var g = el('div', { class: 'eldr-grid' });
          if ((d.titles || []).length) g.appendChild(ladder(d.titles, 'Titles, from level'));
          if ((d.frames || []).length) g.appendChild(ladder(d.frames, 'Frames, from level'));
          if (g.childNodes.length) box.appendChild(el('section', { class: 'eldr-card' }, [el('h2', { text: 'Titles and frames' }),
            el('p', { class: 'eldr-muted eldr-small', text: 'Your level gives you a title, and a frame around your name on the stream’s overlays.' }), g]));
          box.appendChild(el('section', { class: 'eldr-card' }, [el('h2', { text: 'Rebirth' }),
            el('p', { html: 'At the top level you can be born again with <code>!rebirth</code>: back to level 1 with a ✦ beside your name. You keep your lineage and occupation, your crowns and achievements, your rank in the Order and your skills and journals. Your talents are reset and earned again as you level, with one extra point for the Rebirth.' })]));
          var crowns = d.crowns || [];
          box.appendChild(el('section', { class: 'eldr-card' }, [el('h2', { text: 'The three crowns' }),
            el('p', { html: 'All the XP the congregation earns also wakes Eldritzh (see the Covenant page). The three investigators who have given the Awakening the most wear the gold, silver and copper crowns.' }),
            crowns.length ? el('div', { class: 'eldr-grid' }, crowns.map(function (c) {
              return el('article', { class: 'ci' + (c.crown === 'gold' ? ' bound' : '') }, [el('div', { class: 'eldr-small eldr-muted', text: CROWN[c.crown] || c.crown }), el('h3', { text: c.name })]);
            })) : el('p', { class: 'eldr-muted eldr-small', text: 'Nobody wears a crown yet.' })]));
        }
      }
      tabRow = tabs(st, list, draw);
      out.push(tabRow);
      draw();
      out.push(box, foot(d.updated, el('div', { text: 'Type !level in chat to see your own.' })));
      return out;
    });
  }

  // ================================================================== THE COVENANT (covenant.json, 11 Nov; a tree since 18 Nov)
  // The congregation's own talent tree, drawn like the investigator's. Nobody plans points here: the ranks are what chat
  // has voted in. Signed in (the /shard key, a linked Discord) you see your pledge and the vote running now; members
  // pledge (the most-pledged open talents always make the next vote) and vote from here (/web/covenant/*).
  function covTree(ctx, d) {
    var st = ctx.state, list = d.talents || [], branches = d.branches || [];
    var by = {}, bname = {}, order = [];
    branches.forEach(function (b) { bname[b.id] = b.name; });
    list.forEach(function (t) { by[t.id] = t; });
    list.forEach(function (t) {
      t.tree = t.branch; t.treeName = bname[t.branch] || t.branch; t.points = 0;
      t.needs = (t.needs || []).filter(function (n) { if (bname[n.id] && !by[n.id]) { t.points = n.rank; return false; } return true; });
      by[t.id] = t; order.push(t);
    });
    function rank(id) { return by[id] ? Math.min(by[id].rank || 0, by[id].ranks) : 0; }
    function inBranch(b, not) { return order.reduce(function (a, t) { return a + (t.tree === b && t.id !== not ? rank(t.id) : 0); }, 0); }
    function blocks(t) {
      var out = [];
      t.needs.forEach(function (n) { var p = by[n.id]; if (p && rank(p.id) < n.rank) out.push(p.name + (n.rank > 1 ? ' at rank ' + n.rank : '')); });
      if (t.points > 0 && inBranch(t.tree, t.id) < t.points) out.push(t.points + ' ranks in ' + t.treeName + ' (' + inBranch(t.tree, t.id) + ' so far)');
      return out;
    }
    function isOpen(t) { return rank(t.id) < t.ranks && !blocks(t).length; }

    var api = ctx.site && ctx.site.staffApi ? String(ctx.site.staffApi).replace(/\/+$/, '') : '';
    var KEY_GONE = 'Your key has expired or was revoked. Get a new one with /shard key in Discord.';
    function ccall(path, opts) {
      opts = opts || {};
      opts.headers = Object.assign({ 'X-Rift-Key': stored(RIFT_KEY) || '' }, opts.headers || {});
      opts.cache = 'no-store'; opts.credentials = 'omit';
      return fetch(api + path, opts).then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { status: r.status, j: j || {} }; }); });
    }
    function loadMe() {
      takeRiftKey();
      if (!api || !stored(RIFT_KEY)) { st.cov = null; return; }
      if (!st.cov || st.cov.err) st.cov = { busy: true };
      ccall('/web/covenant/me').then(function (res) {
        if (res.status === 401) { store(RIFT_KEY, null); st.cov = { err: KEY_GONE }; }
        else if (res.status !== 200 || !res.j.ok) st.cov = { err: res.j.error || 'Your account is out of reach right now.' };
        else { var sent = st.cov && st.cov.sentVote; st.cov = res.j; if (sent && st.cov.vote && st.cov.vote.id === sent.id && !st.cov.vote.mine) st.cov.vote.mine = sent.n; }
        draw();
      }).catch(function () { st.cov = { err: 'Your account is out of reach right now (the forge may be offline).' }; draw(); });
    }
    if (st.cov === undefined) loadMe();
    function signedIn() { return !!(st.cov && st.cov.ok); }
    function member() { return signedIn() && st.cov.canSave; }
    var SIGN_IN = 'Sign in with your key (above) to pledge and vote from here.';

    var root = el('div', { class: 'tt' });
    // while a vote may be running, look again every 30 seconds (the forge sees it about a minute late)
    clearInterval(st.covPoll);
    st.covPoll = setInterval(function () {
      if (!document.body.contains(root)) { clearInterval(st.covPoll); return; }
      if (signedIn() && (d.voteOpen || st.cov.vote)) loadMe();
    }, 30000);

    function account() {
      if (!api) return null;
      var a = st.cov, box = el('section', { class: 'eldr-card tt-acct' });
      if (!a || a.err) {
        var input = el('input', { class: 'eldr-search eldr-keyin', type: 'password', autocomplete: 'off', spellcheck: 'false', placeholder: 'rift_… or the link from Discord', 'aria-label': 'Your key' });
        var msg = el('p', { class: 'eldr-keymsg', text: a && a.err ? a.err : '' });
        box.appendChild(el('h2', { text: 'Sign in to take part' }));
        box.appendChild(el('p', { class: 'eldr-small', html: 'The tree is here for everyone to read. Signed in, members pledge to the talent they want most (the most-pledged ones are always on the next vote) and vote from here while a Covenant vote runs. In Discord, type <code>/shard key</code> (the same key as the Rift page and the talent tree) and open its link once, or paste the key here. Your Discord has to be linked first: <code>/forge link</code>.' }));
        box.appendChild(el('form', { onsubmit: function (ev) {
          ev.preventDefault();
          var m = (input.value || '').trim().match(/rift_[A-Za-z0-9_\-]+/);
          if (!m || m[0].length > 80) { msg.textContent = 'That doesn\'t look like a key. It starts with rift_.'; return; }
          store(RIFT_KEY, m[0]); st.cov = { busy: true }; loadMe(); draw();
        } }, [el('div', { class: 'eldr-keyrow' }, [input, el('button', { class: 'eldr-chip', type: 'submit', text: 'Sign in' })]), msg]));
        return memberGate(ctx, box, 'Pledging and voting from the site is for members of eldritzh.com. Everyone can read the tree, and !covenant works in chat for all.');
      }
      if (a.busy) { box.appendChild(el('p', { class: 'eldr-muted', text: 'Looking you up…' })); return box; }
      var mine = by[a.pledge];
      box.appendChild(el('div', { class: 'eldr-keyrow', style: { justifyContent: 'space-between', margin: '0' } }, [
        el('div', null, [el('h2', { text: 'Signed in · ' + (a.name || ''), style: { margin: '0' } }),
          el('div', { class: 'eldr-small eldr-muted', text: mine ? 'Your pledge: ' + mine.name + '.' : 'You haven\'t pledged to anything yet.' })]),
        el('div', { class: 'tt-acts' }, [
          el('button', { class: 'eldr-chip', type: 'button', text: 'Reload', onclick: function () { st.covMsg = ''; loadMe(); } }),
          el('button', { class: 'eldr-chip', type: 'button', text: 'Sign out', onclick: function () { store(RIFT_KEY, null); st.cov = null; st.covMsg = ''; draw(); } })])]));
      if (!a.canSave && a.why) box.appendChild(el('p', { class: 'eldr-note', style: { margin: '10px 0 0' }, text: a.why }));
      else box.appendChild(el('p', { class: 'eldr-small eldr-muted', style: { margin: '10px 0 0' }, text: 'Click a talent to pledge to it. One pledge each; a new one replaces the old. In chat: !covenant pledge <name>.' }));
      if (st.covMsg) box.appendChild(el('p', { class: 'eldr-note', role: 'status', style: { margin: '10px 0 0' }, text: st.covMsg }));
      return box;
    }

    function post(path, body, btn, after) {
      if (btn) btn.disabled = true;
      body.nonce = nonce();
      ccall(path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
        .then(function (res) {
          if (res.status === 401) { store(RIFT_KEY, null); st.cov = { err: KEY_GONE }; draw(); return; }
          st.covMsg = res.j.text || res.j.error || (res.j.ok ? 'Sent.' : 'That didn\'t work. Try again in a moment.');
          if (res.j.ok && after) after(res.j);
          draw();
          if (res.j.queued) { clearTimeout(st.covTimer); st.covTimer = setTimeout(function () { if (document.body.contains(root)) loadMe(); }, 75000); }
        })
        .catch(function () { if (btn) btn.disabled = false; st.covMsg = 'The forge is out of reach right now. Nothing was sent.'; draw(); });
    }
    function pledge(id, btn) { post('/web/covenant/pledge', { id: id }, btn, function () { st.cov.pledge = id; }); }
    function vote(v, n, btn) { post('/web/covenant/vote', { vote: v.id, option: n }, btn, function () { v.mine = n; st.cov.sentVote = { id: v.id, n: n }; }); }

    function voteCard() {
      var v = st.cov && st.cov.ok && st.cov.vote;
      if (!v) return null;
      var secs = Math.max(0, Math.round(v.until - Date.now() / 1000));
      var row = el('div', { class: 'cv-opts' });
      v.options.forEach(function (o) {
        var t = by[o.id], on = v.mine === o.n;
        var b = el('button', { type: 'button', class: 'eldr-chip' + (on ? ' tt-save' : ''), 'aria-pressed': String(on), disabled: member() && !on ? null : '',
          text: (on ? '✓ ' : '') + (t ? t.name : o.name) });
        b.addEventListener('click', function () { vote(v, o.n, b); });
        row.appendChild(b);
      });
      return el('section', { class: 'eldr-card cv-vote' }, [
        el('div', { class: 'eldr-row' }, [el('h2', { text: 'A Covenant vote is running' }), el('span', { class: 'eldr-badge green', text: secs > 0 ? 'about ' + (secs >= 90 ? Math.round(secs / 60) + ' min' : secs + ' s') + ' left' : 'closing' })]),
        el('p', { class: 'eldr-small', text: member() ? (v.mine ? 'Your vote is in. You can change it until the vote closes.' : 'Vote here or in chat (type the number). A vote from here lands within about a minute.') : 'Voting from here is for members. Everyone can vote in chat: type the number.' }),
        row]);
    }

    function node(t) {
      var r = rank(t.id), b = blocks(t), locked = r === 0 && b.length > 0;
      var state = r >= t.ranks ? 'full' : r > 0 ? 'some' : locked ? 'locked' : 'open';
      var onBallot = st.cov && st.cov.ok && st.cov.vote && st.cov.vote.options.some(function (o) { return o.id === t.id; });
      var mine = st.cov && st.cov.ok && st.cov.pledge === t.id;
      return el('button', { type: 'button', class: 'tt-node ' + state + (t.capstone ? ' cap' : '') + (st.covSel === t.id ? ' sel' : '') + (mine ? ' mine' : '') + (onBallot ? ' ballot' : '') + (signedIn() ? '' : ' ro'),
        'data-id': t.id, title: t.name + ': ' + t.text,
        'aria-label': t.name + ', ' + r + ' of ' + t.ranks + ' ranks taken' + (locked ? ', needs ' + b.join(' and ') : '') + (mine ? ', your pledge' : ''),
        'aria-pressed': String(st.covSel === t.id),
        onclick: function () { st.covSel = t.id; focusId = t.id; draw(); }
      }, [el('span', { class: 'tt-ring', html: rune('cov:' + t.id) }), el('span', { class: 'tt-rank', text: r + '/' + t.ranks }),
        t.pledges > 0 ? el('span', { class: 'cv-pl', title: t.pledges + (t.pledges === 1 ? ' pledge' : ' pledges'), text: '✦' + t.pledges }) : null]);
    }
    function branchCard(br) {
      var mine = order.filter(function (t) { return t.tree === br.id; });
      var lay = ttLayout(mine, by), ROW = 124, ys = [], yy = 16;
      lay.rows.forEach(function (r) { if (r.some(function (t) { return t.points > 0; })) yy += 30; ys.push(yy); yy += ROW; });
      var stage = el('div', { class: 'tt-stage', style: { height: yy + 'px' } }), lines = '';
      lay.rows.forEach(function (r, ri) {
        r.forEach(function (t) {
          t.needs.forEach(function (nd) {
            var p = by[nd.id]; if (!p || lay.x[p.id] == null) return;
            var pr = -1; lay.rows.forEach(function (rr, k) { if (rr.indexOf(p) >= 0) pr = k; });
            if (pr < 0) return;
            var x1 = lay.x[p.id], y1 = ys[pr] + 58, x2 = lay.x[t.id], y2 = ys[ri] - 2, m = (y1 + y2) / 2;
            lines += '<path class="' + (rank(p.id) >= nd.rank ? 'on' : '') + '" d="M' + x1 + ' ' + y1 + ' C' + x1 + ' ' + m + ' ' + x2 + ' ' + m + ' ' + x2 + ' ' + y2 + '" vector-effect="non-scaling-stroke"/>';
          });
        });
      });
      stage.appendChild(el('div', { class: 'tt-lines', html: '<svg viewBox="0 0 100 ' + yy + '" preserveAspectRatio="none" aria-hidden="true">' + lines + '</svg>' }));
      lay.rows.forEach(function (r, ri) {
        r.forEach(function (t) {
          var have = inBranch(t.tree, t.id);
          var gate = t.points > 0 ? el('span', { class: 'tt-gate' + (have >= t.points ? ' on' : ''), text: Math.min(have, t.points) + ' / ' + t.points + ' ranks in ' + br.name }) : null;
          stage.appendChild(el('div', { class: 'tt-cell', style: { left: lay.x[t.id] + '%', top: ys[ri] + 'px' } }, [gate, node(t), el('span', { class: 'tt-name', text: t.name })]));
        });
      });
      var taken = inBranch(br.id, null);
      return el('section', { class: 'eldr-card tt-tree' + (taken ? ' has' : '') }, [
        el('div', { class: 'eldr-row' }, [el('h2', { text: br.name }), el('span', { class: 'eldr-badge' + (taken ? ' gold' : ''), text: taken + (taken === 1 ? ' rank' : ' ranks') })]),
        br.text ? el('p', { class: 'eldr-small eldr-muted', style: { margin: '0 0 4px' }, text: br.text }) : null, stage]);
    }
    function detail() {
      var t = by[st.covSel];
      if (!t) return el('div', { class: 'tt-detail idle' }, [el('p', { class: 'eldr-muted', html: '<strong>Click a talent</strong> to read what it does' + (member() ? ' and pledge to it.' : '. ' + esc(signedIn() ? (st.cov.why || '') : SIGN_IN)) })]);
      var r = rank(t.id), b = blocks(t), open = isOpen(t), a = st.cov && st.cov.ok ? st.cov : null;
      var needs = t.needs.map(function (n) { var p = by[n.id]; return p ? p.name + (n.rank > 1 ? ' at rank ' + n.rank : '') : ''; }).filter(Boolean);
      if (t.points > 0) needs.push(t.points + ' ranks in ' + t.treeName);
      // 1.17.0 (25 Nov): the pledge card shows what it opens and where it stands with the next vote
      var opens = order.filter(function (o) { return o.needs.some(function (n) { return n.id === t.id; }); }).map(function (o) { return o.name; });
      var acts = [];
      var v = a && a.vote, opt = v && v.options.filter(function (o) { return o.id === t.id; })[0];
      if (opt && member()) {
        var vb = el('button', { type: 'button', class: 'eldr-chip tt-save', disabled: v.mine === opt.n ? '' : null, text: v.mine === opt.n ? '✓ Your vote' : 'Vote for this' });
        vb.addEventListener('click', function () { vote(v, opt.n, vb); });
        acts.push(vb);
      }
      if (member()) {
        if (a.pledge === t.id) {
          var ub = el('button', { type: 'button', class: 'eldr-chip', text: 'Take back my pledge' });
          ub.addEventListener('click', function () { pledge('', ub); });
          acts.push(el('span', { class: 'eldr-badge gold', text: 'Your pledge' }), ub);
        } else if (open) {
          var pb = el('button', { type: 'button', class: 'eldr-chip', text: a.pledge ? 'Pledge to this instead' : 'Pledge to this' });
          pb.addEventListener('click', function () { pledge(t.id, pb); });
          acts.push(pb);
        }
      }
      return el('div', { class: 'tt-detail' }, [
        el('div', { class: 'eldr-row' }, [
          el('div', null, [el('h3', { text: t.name }), el('div', { class: 'eldr-small eldr-muted', text: t.treeName + (t.capstone ? ' · Capstone' : '') + (t.pledges ? ' · ' + t.pledges + (t.pledges === 1 ? ' pledge' : ' pledges') : '') })]),
          el('div', { class: 'tt-step' }, [pips(r, t.ranks)])]),
        el('p', { text: String(t.text || '').replace(/^Capstone:\s*/i, '').replace(/^./, function (c) { return c.toUpperCase(); }) + (/[.!?]$/.test(t.text || '') ? '' : '.') }),
        el('div', { class: 'cv-facts' }, [
          el('span', { class: 'eldr-badge', text: r + ' of ' + t.ranks + (t.ranks === 1 ? ' rank' : ' ranks') + ' taken' }),
          el('span', { class: 'eldr-badge' + (t.pledges ? ' gold' : ''), text: '✦ ' + (t.pledges || 0) + (t.pledges === 1 ? ' pledge' : ' pledges') }),
          ballotBadge(t)]),
        opens.length ? el('div', { class: 'eldr-small eldr-muted', text: 'Taking it opens ' + opens.join(', ') + '.' }) : null,
        r >= t.ranks ? el('div', { class: 'eldr-small tt-met', text: 'Taken as far as it goes, for everyone.' })
          : needs.length ? el('div', { class: 'eldr-small ' + (b.length ? 'tt-need' : 'tt-met'), text: b.length ? 'The congregation needs ' + b.join(' and ') + ' first.' : 'Opened by ' + needs.join(' and ') + '.' })
          : el('div', { class: 'eldr-small tt-met', text: 'Open from the start: any vote may offer it.' }),
        acts.length ? el('div', { class: 'tt-acts', style: { marginTop: '10px' } }, acts) : null,
        !signedIn() ? el('div', { class: 'eldr-small eldr-muted', style: { marginTop: '6px' }, text: SIGN_IN }) : null]);
    }
    function summary() {
      var taken = order.reduce(function (a, t) { return a + rank(t.id); }, 0), all = order.reduce(function (a, t) { return a + t.ranks; }, 0);
      var openN = order.filter(isOpen).length;
      return el('section', { class: 'eldr-card tt-sum' }, [el('div', { class: 'eldr-row' }, [
        el('div', null, [el('span', { class: 'tt-total', text: taken + ' of ' + all + ' ranks' }), el('span', { class: 'eldr-small eldr-muted', text: '  taken for everyone · ' + openN + ' talents open to the next vote' })]),
        d.waiting > 0 ? el('span', { class: 'eldr-badge gold', text: d.waiting + (d.waiting === 1 ? ' point' : ' points') + ' waiting' }) : null])]);
    }
    // where a talent stands with the vote: on the ballot now (signed in), sure to be on the next one (one of the
    // pledgeSlots most-pledged open talents), may be drawn, or not yet open
    function sure() {
      var n = d.pledgeSlots == null ? 2 : d.pledgeSlots;
      return order.filter(function (t) { return isOpen(t) && t.pledges > 0 && rank(t.id) < t.ranks; })
        .sort(function (x, y) { return y.pledges - x.pledges; }).slice(0, n).map(function (t) { return t.id; });
    }
    function ballotBadge(t) {
      var v = st.cov && st.cov.ok && st.cov.vote;
      if (v && v.options.some(function (o) { return o.id === t.id; })) return el('span', { class: 'eldr-badge green', text: 'On the ballot now' });
      if (rank(t.id) >= t.ranks) return el('span', { class: 'eldr-badge', text: 'Complete' });
      if (!isOpen(t)) return el('span', { class: 'eldr-badge', text: 'Not open yet' });
      if (sure().indexOf(t.id) >= 0) return el('span', { class: 'eldr-badge green', text: 'Sure to be on the next vote' });
      return el('span', { class: 'eldr-badge', text: 'May be drawn for the next vote' });
    }
    function pledgeBoard() {
      var top = order.filter(function (t) { return t.pledges > 0; }).sort(function (x, y) { return y.pledges - x.pledges; }).slice(0, 6);
      if (!top.length) return null;
      return el('section', { class: 'eldr-card cv-board' }, [
        el('div', { class: 'eldr-row' }, [el('h2', { text: 'Most pledged' }), el('span', { class: 'eldr-small eldr-muted', text: 'the ' + (d.pledgeSlots == null ? 2 : d.pledgeSlots) + ' most-pledged open talents are always on the next vote' })]),
        el('div', { class: 'cv-cards' }, top.map(function (t) {
          var c = el('button', { type: 'button', class: 'cv-card' + (st.covSel === t.id ? ' sel' : '') }, [
            el('div', { class: 'cv-card-h' }, [el('strong', { text: t.name }), el('span', { class: 'cv-n', text: '✦' + t.pledges })]),
            el('div', { class: 'eldr-small eldr-muted', text: t.treeName + ' · ' + rank(t.id) + '/' + t.ranks }),
            el('div', { class: 'eldr-small', text: String(t.text || '').replace(/^Capstone:\s*/i, '') }),
            ballotBadge(t)]);
          c.addEventListener('click', function () { st.covSel = t.id; draw(); });
          return c;
        }))]);
    }
    var focusId = null;
    function draw() {
      var had = focusId; focusId = null;
      root.innerHTML = '';
      var ac = account(); if (ac) root.appendChild(ac);
      var vc = voteCard(); if (vc) root.appendChild(vc);
      root.appendChild(summary());
      root.appendChild(el('section', { class: 'eldr-card tt-pick' }, [detail()]));
      var pb = pledgeBoard(); if (pb) root.appendChild(pb);
      var grid = el('div', { class: 'tt-grid' });
      branches.forEach(function (br) { if (order.some(function (t) { return t.tree === br.id; })) grid.appendChild(branchCard(br)); });
      root.appendChild(grid);
      root.appendChild(el('p', { class: 'eldr-muted eldr-small', style: { textAlign: 'center' }, html: 'A lit ring is a rank the congregation has taken. ✦ is how many have pledged to it. The ones that open further down need what sits above them, and a capstone wants ranks in its branch first.' }));
      if (had) { var f = root.querySelector('.tt-node[data-id="' + had + '"]'); if (f) f.focus({ preventScroll: true }); }
    }
    draw();
    return root;
  }

  function covenant(ctx) {
    return load('covenant.json').then(function (d) {
      d = d || {};
      var aw = d.awakening || {}, list = d.talents || [];
      var out = [head(ctx.opts, 'The Covenant', 'What the congregation woke together',
        'All the XP everyone earns wakes Eldritzh, level by level. Every level gives the congregation one point, and chat votes on what it buys: a talent for everyone, for good.')];
      out.push(el('section', { class: 'eldr-card' }, [
        el('div', { class: 'eldr-row' }, [el('h2', { text: 'Eldritzh’s Awakening' }),
          d.voteOpen ? el('span', { class: 'eldr-badge green', text: 'Vote open in chat' }) : d.waiting > 0 ? el('span', { class: 'eldr-badge gold', text: d.waiting + (d.waiting === 1 ? ' point' : ' points') + ' waiting' }) : null]),
        el('div', { class: 'eldr-row eldr-small' }, [el('span', { text: 'Level ' + num(aw.level) }), el('span', { class: 'eldr-muted', text: 'on the way to level ' + num((aw.level || 0) + 1) })]),
        bar(Number(aw.pct || 0), 'gold'),
        el('p', { class: 'eldr-small', html: d.voteOpen ? 'A vote is running in chat right now: go and choose.'
          : d.waiting > 0 ? 'The next vote opens in chat a little way into the next stream.'
          : 'The next point comes with the next Awakening level. <code>!covenant</code> in chat shows the same.' })]));
      if (!list.length) { out.push(empty('Nothing has been written into the Covenant yet.')); return out.concat(foot(d.updated)); }
      // 18 Nov: the tree, when the feed carries it
      if ((d.branches || []).length && list.every(function (t) { return t.id && t.branch; })) {
        out.push(covTree(ctx, d));
        out.push(foot(d.updated, el('div', { html: 'In chat: <code>!covenant</code> · <code>!covenant pledge &lt;name&gt;</code>' })));
        return out;
      }
      var taken = list.reduce(function (a, t) { return a + (t.rank || 0); }, 0);          // the old list (no branches in the feed yet)
      var have = list.filter(function (t) { return t.rank > 0; }), open = list.filter(function (t) { return t.rank < t.ranks; });
      function card(t) {
        return el('article', { class: 'ci' + (t.rank > 0 ? ' bound' : '') }, [
          el('div', { class: 'eldr-row' }, [el('h3', { text: t.name }), pips(t.rank, t.ranks)]),
          el('div', { class: 'eldr-small', text: t.text }),
          t.rank >= t.ranks ? el('div', { class: 'eldr-small eldr-muted', text: 'Taken as far as it goes.' }) : null]);
      }
      out.push(el('section', { class: 'eldr-card' }, [el('div', { class: 'eldr-row' }, [el('h2', { text: 'Taken so far' }), el('span', { class: 'eldr-badge', text: taken + (taken === 1 ? ' rank' : ' ranks') })]),
        have.length ? el('div', { class: 'eldr-grid' }, have.map(card)) : el('p', { class: 'eldr-muted', text: 'Nothing yet. The first vote decides.' }),
        el('p', { class: 'eldr-muted eldr-small', text: 'These count for everyone, all the time. A lit dot is a rank the congregation has taken.' })]));
      var fresh = open.filter(function (t) { return !(t.rank > 0); });
      if (open.length) out.push(el('section', { class: 'eldr-card' }, [el('h2', { text: 'Still to be voted on' }),
        el('p', { class: 'eldr-muted eldr-small', text: 'Each vote offers a few of these. The one chat picks gains a rank.' }),
        el('div', { class: 'eldr-grid' }, (fresh.length ? fresh : open).map(card)),
        fresh.length && fresh.length < open.length ? el('p', { class: 'eldr-muted eldr-small', text: 'The ones above with dots still dark can be taken further too.' }) : null]));
      out.push(foot(d.updated));
      return out;
    });
  }

  // ================================================================== NIGHT FISHING (fishing.json, 11 Nov)
  // Only fish somebody has caught are in the feed at all; the rest are a count.
  var RARITY = [['legendary', 'Legendary'], ['rare', 'Rare'], ['uncommon', 'Uncommon'], ['common', 'Common']];
  function fishing(ctx) {
    return load('fishing.json').then(function (d) {
      d = d || {};
      var st = ctx.state, tot = d.totals || {}, waters = d.waters || [], fish = d.fish || [], anglers = d.anglers || [];
      if (!st.tab) st.tab = 'waters';
      var out = [head(ctx.opts, 'Night Fishing', 'Something is on the line',
        'Cast into waters from Innsmouth Harbour to the Sea of Stars and fill the journal. Nobody knows what is down there until somebody pulls it up.')];
      out.push(el('div', { class: 'eldr-stats' }, [
        el('div', { class: 'eldr-stat' }, [el('b', { text: num(waters.length) }), el('span', { text: 'Waters' })]),
        el('div', { class: 'eldr-stat' }, [el('b', { text: num(tot.found) + ' / ' + num(tot.species) }), el('span', { text: 'Fish found' })]),
        el('div', { class: 'eldr-stat' }, [el('b', { text: num(tot.legendariesFound) + ' / ' + num(tot.legendaries) }), el('span', { text: 'Legendaries' })])
      ]));
      out.push(el('section', { class: 'eldr-card' }, [el('h2', { text: 'How it works' }), el('ul', null, [
        '<code>!fish</code> casts a line, and so does the <em>Go Fishing</em> channel point reward. The bite comes a little later and the catch reels itself in. In Discord: <code>/fish</code>.',
        'Your <strong>Fishing skill</strong> grows as you catch. Deeper waters need more skill and better <strong>bait</strong>: <code>!water</code> shows where you can fish, <code>!bait</code> what is in your tackle box. The <strong>Onyx Lure</strong>, sold only at the Merchant\u2019s stall during the Onyx Fair, fishes the abyss, lasts 20 casts and draws rarer fish.',
        'Every fish comes <strong>Fine</strong>, <strong>Choice</strong> or <strong>Prime</strong>, and now and then one comes up <strong>aberrant</strong>: wrong, and worth more. Each is its own line in your journal (<code>!fishing</code>).',
        '<strong>The Wreckage:</strong> now and then the wreck of the <em>Alert</em> drifts in for a short while. Chat is told, and every cast while it is here hauls up something extra.',
        'Sell the catch to the Merchant from Leng, or tip it into Tsathoggua: <code>!fish sell</code>, <code>!fish feed</code>.',
        '<strong>Angler ranks:</strong> your Fishing skill waits at each rank\u2019s cap until you earn the next: <em>Wharf Rat</em> (up to 75), <em>Harbour Hand</em> (150, land Wharf Eels or Grave Mudskippers on two days), <em>Deep Caster</em> (225, buy the Almanac with <code>!fish train</code>, then fish on three days) and <em>Dagon\u2019s Chosen</em> (300, fish up Captain Obed Marsh\u2019s Logbook). You keep catching while you wait. <code>!fishing</code> shows the next step.',
        '<strong>Ultra-rares:</strong> a handful of things so rare a regular meets one once in a hundred streams or more, in the waters and in the Delve. Each is yours for good. They are named here once somebody finds them.'
      ].map(function (h) { return el('li', { html: h }); }))]));
      out.push(lookup(ctx));
      var box = el('div');
      function draw() {
        box.innerHTML = '';
        if (st.tab === 'journal') {
          if (!fish.length) { box.appendChild(empty('Nothing has been pulled up yet. Be the first: !fish.')); return; }
          RARITY.forEach(function (r) {
            var rows = fish.filter(function (f) { return f.rarity === r[0]; });
            if (!rows.length) return;
            var grid = el('div', { class: 'eldr-grid' });
            rows.forEach(function (f) {
              grid.appendChild(el('article', { class: 'ci' + (r[0] === 'legendary' ? ' bound' : '') }, [
                el('div', { class: 'eldr-row' }, [el('h3', { text: f.name }), f.aberrant ? el('span', { class: 'eldr-badge teal', title: 'Somebody has pulled up an aberrant one', text: 'Aberrant seen' }) : null]),
                f.flavour ? el('p', { class: 'eldr-small', style: { fontStyle: 'italic', margin: '6px 0' }, text: f.flavour }) : null,
                el('div', { class: 'eldr-small eldr-muted', text: [f.size ? f.size.charAt(0).toUpperCase() + f.size.slice(1) : '', (f.waters || []).join(', ')].filter(Boolean).join(' · ') }),
                f.record ? el('div', { class: 'eldr-small', text: 'Heaviest: ' + weight(f.record.grams) + ', ' + f.record.name }) : null,
                (f.caughtBy || []).length ? el('div', { class: 'eldr-small', text: 'Caught by ' + f.caughtBy.join(', ') }) : null]));
            });
            box.appendChild(el('section', { class: 'eldr-card' }, [el('div', { class: 'eldr-row' }, [el('h2', { text: r[1] }), el('span', { class: 'eldr-badge', text: rows.length + ' found' })]), grid]));
          });
          var hid = (tot.species || 0) - (tot.found || 0);
          if (hid > 0) box.appendChild(el('p', { class: 'eldr-empty', text: num(hid) + ' more ' + (hid === 1 ? 'thing swims' : 'things swim') + ' down there unseen. They are written here when somebody catches one.' }));
        } else if (st.tab === 'ultras') {
          var ul = d.ultras || [];
          if (!ul.length) { box.appendChild(empty('Nothing that rare has been charted.')); return; }
          var g = el('div', { class: 'eldr-grid' });
          ul.forEach(function (u) {
            var known = u.found > 0;
            g.appendChild(el('article', { class: 'ci' + (known ? ' bound' : '') }, [
              el('div', { class: 'eldr-row' }, [el('h3', { text: known ? u.name : '???' }),
                el('span', { class: 'eldr-badge' + (known ? ' gold' : ''), text: (u.where || []).map(function (w) { return w === 'fish' ? 'Waters' : 'The Delve'; }).join(' & ') })]),
              known ? el('p', { class: 'eldr-small', style: { fontStyle: 'italic', margin: '6px 0' }, text: u.lore }) : el('p', { class: 'eldr-small eldr-muted', text: 'Nobody has found this yet.' }),
              known ? el('div', { class: 'eldr-small', text: (u.firstName ? 'First found by ' + u.firstName : 'Found') + (u.found > 1 ? ' · ' + num(u.found) + ' have it now' : '') }) : null]));
          });
          box.appendChild(el('section', { class: 'eldr-card' }, [el('div', { class: 'eldr-row' }, [el('h2', { text: 'Ultra-rares' }),
            el('span', { class: 'eldr-badge', text: ul.filter(function (u) { return u.found > 0; }).length + ' of ' + ul.length + ' found' })]),
            el('p', { class: 'eldr-muted eldr-small', text: 'Each turns up once in a very long while, and only once for each of us. The first in the realm to find one is written here for good.' }), g]));
        } else if (st.tab === 'anglers') {
          if (!anglers.length) { box.appendChild(empty('Nobody has cast a line yet.')); return; }
          var t = el('table', { class: 'stack cx-top' }), tb = el('tbody');
          t.appendChild(el('thead', null, el('tr', null, ['', 'Angler', 'Skill', 'Journal', 'Best catch'].map(function (x) { return el('th', { text: x }); }))));
          anglers.forEach(function (a) {
            tb.appendChild(el('tr', null, [el('td', { text: '#' + a.rank }), el('td', null, [el('strong', { text: a.name }), a.title ? el('div', { class: 'eldr-small eldr-muted', text: a.title }) : null]), el('td', { text: 'Skill ' + num(a.skill) }),
              el('td', { text: num(a.species) + (a.species === 1 ? ' kind' : ' kinds') }),
              el('td', { class: 'eldr-muted', text: a.best ? a.best.fish + ' (' + weight(a.best.grams) + ')' : '' })]));
          });
          t.appendChild(tb);
          box.appendChild(el('section', { class: 'eldr-card' }, [el('h2', { text: 'The most skilled anglers' }), t]));
        } else {
          if (!waters.length) { box.appendChild(empty('The waters are not charted yet.')); return; }
          var t2 = el('table', { class: 'stack' }), tb2 = el('tbody');
          t2.appendChild(el('thead', null, el('tr', null, ['Water', 'Skill needed', 'Bait needed', 'Found'].map(function (x) { return el('th', { text: x }); }))));
          waters.forEach(function (w) {
            tb2.appendChild(el('tr', null, [
              el('td', null, [el('strong', { text: w.name }), w.home ? el('span', { class: 'eldr-badge green', style: { marginLeft: '6px' }, title: 'The game on stream is this water’s own', text: 'Home water' }) : null,
                el('div', { class: 'eldr-small eldr-muted', text: w.from || '' }),
                w.line ? el('div', { class: 'eldr-small', style: { fontStyle: 'italic' }, text: w.line }) : null]),
              el('td', { text: w.skill > 1 ? num(w.skill) : 'None' }),
              el('td', { text: w.bait || 'Any' }),
              el('td', { text: num(w.found) + ' of ' + num(w.total) })]));
          });
          t2.appendChild(tb2);
          box.appendChild(el('section', { class: 'eldr-card' }, [el('h2', { text: 'The waters' }),
            el('p', { class: 'eldr-muted eldr-small', text: 'Shallowest first. “Found” is how many of a water’s fish somebody has caught so far.' }), t2]));
        }
      }
      out.push(tabs(st, [['waters', 'Waters'], ['journal', 'The journal'], ['ultras', 'Ultra-rares'], ['anglers', 'Anglers']], draw));
      draw();
      out.push(box, foot(d.updated, el('div', { text: 'Type !fishing in chat to see your own journal.' })));
      return out;
    });
  }


  // ================================================================== THE ONYX FAIR (fair.json + /web/fair/*, 19 Nov)
  // Once a month the onyx city of Inquanok holds its fair. Everyone earns Onyx Tickets on stream (2 Dec: and one a day each for Discord chat and a signed-in visit); signed in with the
  // /shard key you see yours, buy at the booth (the prize plays on stream in turn, tickets come off when it plays) and ask
  // the Veiled Priest your fortune. Nothing from here puts a line in chat except the fortune's boon.
  var FAIR_Q = [
    ['A stranger knocks at midnight.', 'Let them in', 'Bar the door'],
    ['A black galley from Leng offers you passage.', 'Board it', 'Watch it sail']
  ];
  function fair(ctx) {
    return load('fair.json').then(function (d) {
      d = d || {};
      var st = ctx.state, prizes = d.prizes || [], e = d.earn || {};
      var api = ctx.site && ctx.site.staffApi ? String(ctx.site.staffApi).replace(/\/+$/, '') : '';
      var KEY_GONE = 'Your key has expired or was revoked. Get a new one with /shard key in Discord.';
      var out = [head(ctx.opts, 'The Onyx Fair', 'At the foot of Kadath, the onyx city opens its gates',
        'Once a month the fair comes to Inquanok. Earn Onyx Tickets on stream, and one a day each for chatting in the Discord and signing in here; spend them at the booth on flares and stranger things that play on stream, and let the Veiled Priest read your fortune.')];
      var start = d.start ? new Date(d.start * 1000) : null, end = d.end ? new Date(d.end * 1000 - 1000) : null;
      var whenTxt = d.on ? ('In town until ' + (end ? end.toLocaleDateString('en-GB', { day: 'numeric', month: 'long' }) : 'the week is out') + '.')
        : (d.next ? 'The gates are shut. The fair comes back on day ' + d.next + ' of next month.' : 'The gates are shut for now.');
      out.push(el('section', { class: 'eldr-card' }, [el('div', { class: 'eldr-row' }, [el('h2', { text: d.name ? d.name.charAt(0).toUpperCase() + d.name.slice(1) : 'The Onyx Fair' }),
        el('span', { class: 'eldr-badge' + (d.on ? ' green' : ''), text: d.on ? 'In town' : (d.early ? 'Opening soon' : 'Gone') })]), el('p', { text: whenTxt }),
        // 19 Nov: members of eldritzh.com may use the booth before the fair opens
        d.early && !d.on ? el('p', { class: 'eldr-note', html: '🏮 The booth is already open for <a href="/supporters">members of eldritzh.com</a>.' }) : null]));
      out.push(el('section', { class: 'eldr-card' }, [el('h2', { text: 'How tickets come' }), el('ul', null, [
        'Turning up: ' + num(e.turnUp || 1) + (e.turnUp === 1 ? ' ticket' : ' tickets') + ' a stream. First in chat: ' + num(e.first || 2) + ' more.',
        'Staying: ' + num(e.stay || 1) + ' after ' + num(e.stayMins || 30) + ' minutes of chatting.',
        'Supporting: a ticket for every ' + num(e.bitsPer || 500) + ' bits, sub or gifted sub (at most ' + num(e.supCap || 10) + ' a stream). A raid: ' + num(e.raid || 3) + '.',
        'A whole Litany: ' + num(e.litany || 1) + '. Helping a Working: ' + num(e.working || 1) + '.',
        'Off stream too, while the fair is in town: ' + num(e.discordDaily || 1) + ' a day for chatting in the ' + (discordUrl(ctx) ? '<a href="' + esc(discordUrl(ctx)) + '" target="_blank" rel="noopener">Discord</a>' : 'Discord') + ', and ' + num(e.siteDaily || 1) + ' a day for signing in here (the members\u2019 page or this one). Your linked accounts count as one.',
        (e.memberTurnUp || e.memberEarlyDays) ? '<a href="/supporters">Members of eldritzh.com</a>: ' + [e.memberTurnUp ? num(e.memberTurnUp) + ' more for turning up' : '',
          e.memberEarlyDays ? 'the booth opens ' + (e.memberEarlyDays === 1 ? 'a day' : num(e.memberEarlyDays) + ' days') + ' early' : '',
          prizes.some(function (z) { return z.members; }) ? 'a prize of their own' : ''].filter(Boolean).join(', ') + '.' : '',
        'Tickets keep from one fair to the next. <code>!fair</code> shows yours, <code>!fair buy &lt;prize&gt;</code> buys in chat, <code>!fair wares</code> and <code>!fair trade &lt;#&gt;</code> deal with the Merchant, <code>!fortune</code> asks the Priest.',
        'In the Discord: <code>/fair tickets</code>, <code>/fair booth</code>, <code>/fair buy</code>, <code>/fair fortune</code> (while live), <code>/fair wares</code> and <code>/fair trade</code> (Onyx Tickets, or Madness where a ware has a price). The fair\u2019s board in #gibbering-forge shows the booth and today\u2019s stall. Link your Discord first: <code>/forge link</code>.',
        'Hold an <strong>Onyx Key</strong> (behind doors that weren\u2019t there, on the galleys of Celephaïs, in great dreams of Serannian, or on the Merchant\u2019s shelf for Friends of Inquanok)? <code>!fair key</code> opens the booth for you before the fair, or buys a second fortune during it.'
      ].filter(Boolean).map(function (h) { return el('li', { html: h }); }))]));

      var root = el('div');
      function ccall(path, opts) {
        opts = opts || {};
        opts.headers = Object.assign({ 'X-Rift-Key': stored(RIFT_KEY) || '' }, opts.headers || {});
        opts.cache = 'no-store'; opts.credentials = 'omit';
        return fetch(api + path, opts).then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { status: r.status, j: j || {} }; }); });
      }
      function loadMe() {
        takeRiftKey();
        if (!api || !stored(RIFT_KEY)) { st.fair = null; draw(); return; }
        if (!st.fair || st.fair.err) st.fair = { busy: true };
        ccall('/web/fair/me').then(function (res) {
          if (res.status === 401) { store(RIFT_KEY, null); st.fair = { err: KEY_GONE }; }
          else if (res.status !== 200 || !res.j.ok) st.fair = { err: res.j.error || 'Your account is out of reach right now.' };
          else st.fair = res.j;
          draw();
        }).catch(function () { st.fair = { err: 'Your account is out of reach right now (the forge may be offline).' }; draw(); });
      }
      function post(path, body, btn) {
        if (btn) btn.disabled = true;
        body.nonce = nonce();
        ccall(path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }).then(function (res) {
          if (res.status === 401) { store(RIFT_KEY, null); st.fair = { err: KEY_GONE }; draw(); return; }
          st.fairMsg = res.j.text || res.j.error || (res.j.ok ? 'Sent.' : 'That didn\'t work. Try again in a moment.');
          draw();
          if (res.j.queued) { clearTimeout(st.fairTimer); st.fairTimer = setTimeout(function () { if (document.body.contains(root)) loadMe(); }, 75000); }
        }).catch(function () { st.fairMsg = 'The forge didn\'t answer. Try again in a moment.'; if (btn) btn.disabled = false; draw(); });
      }
      function signedIn() { return !!(st.fair && st.fair.ok); }
      function freeTickets() {
        if (!signedIn()) return 0;
        var waiting = (st.fair.queue || []).filter(function (q) { return q.state === 'waiting'; }).reduce(function (a, q) {
          var z = prizes.filter(function (x) { return x.name === q.prize; })[0]; return a + (z ? z.tickets : 0); }, 0);
        return Math.max(0, (st.fair.tickets || 0) - waiting);
      }
      function account() {
        if (!api) return null;
        var a = st.fair, box = el('section', { class: 'eldr-card tt-acct' });
        if (!a || a.err) {
          var input = el('input', { class: 'eldr-search eldr-keyin', type: 'password', autocomplete: 'off', spellcheck: 'false', placeholder: 'rift_… or the link from Discord', 'aria-label': 'Your key' });
          var msg = el('p', { class: 'eldr-keymsg', text: a && a.err ? a.err : '' });
          box.appendChild(el('h2', { text: 'Sign in to visit the booth' }));
          box.appendChild(el('p', { class: 'eldr-small', html: 'Signed in, you see your Onyx Tickets, buy prizes and trade with the Merchant here, and ask the Veiled Priest your fortune. In Discord, type <code>/shard key</code> (the same key as the Rift page and the talent tree) and open its link once, or paste the key here. Your Discord has to be linked first: <code>/forge link</code>.' }));
          box.appendChild(el('form', { onsubmit: function (ev) {
            ev.preventDefault();
            var m = (input.value || '').trim().match(/rift_[A-Za-z0-9_\-]+/);
            if (!m || m[0].length > 80) { msg.textContent = 'That doesn\'t look like a key. It starts with rift_.'; return; }
            store(RIFT_KEY, m[0]); st.fair = { busy: true }; loadMe(); draw();
          } }, [el('div', { class: 'eldr-keyrow' }, [input, el('button', { class: 'eldr-chip', type: 'submit', text: 'Sign in' })]), msg]));
          return memberGate(ctx, box, 'Visiting the booth from the site is for members of eldritzh.com. In chat, !fair buy and !fortune work for everyone.');
        }
        if (a.busy) { box.appendChild(el('p', { class: 'eldr-muted', text: 'Looking you up…' })); return box; }
        box.appendChild(el('div', { class: 'eldr-keyrow', style: { justifyContent: 'space-between', margin: '0' } }, [
          el('div', null, [el('h2', { text: 'Signed in · ' + (a.name || ''), style: { margin: '0' } }),
            el('div', { class: 'eldr-small', text: num(a.tickets) + ' Onyx Ticket' + (a.tickets === 1 ? '' : 's') + (freeTickets() !== a.tickets ? ' (' + num(freeTickets()) + ' free, the rest on prizes waiting their turn)' : '') })]),
          el('div', { class: 'tt-acts' }, [
            el('button', { class: 'eldr-chip', type: 'button', text: 'Reload', onclick: function () { st.fairMsg = ''; loadMe(); } }),
            el('button', { class: 'eldr-chip', type: 'button', text: 'Sign out', onclick: function () { store(RIFT_KEY, null); st.fair = null; st.fairMsg = ''; draw(); } })])]));
        if (a.boon) box.appendChild(el('p', { class: 'eldr-small', style: { margin: '8px 0 0' }, text: '🔮 ' + a.boon + (a.boonUntil ? ' · until ' + new Date(a.boonUntil * 1000).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }) : '') }));
        if ((a.queue || []).length) {
          box.appendChild(el('ul', { class: 'eldr-small', style: { margin: '8px 0 0' } }, a.queue.slice().reverse().map(function (q) {
            return el('li', { text: q.prize + ': ' + (q.state === 'waiting' ? 'waiting its turn' : q.state === 'played' ? 'played' : 'turned away (not enough tickets, or the fair had gone)') });
          })));
        }
        if (st.fairMsg) box.appendChild(el('p', { class: 'eldr-note', role: 'status', style: { margin: '10px 0 0' }, text: st.fairMsg }));
        return box;
      }
      function booth() {
        var grid = el('div', { class: 'eldr-grid' }), free = freeTickets();
        var member = signedIn() && !!st.fair.member, open = d.on || (d.early && member);
        prizes.forEach(function (z) {
          var allowed = !z.members || member;
          var can = open && signedIn() && allowed && free >= z.tickets;
          var b = signedIn() && open ? el('button', { type: 'button', class: 'eldr-chip' + (can ? ' tt-save' : ''), disabled: can ? null : '',
            text: !allowed ? 'Members only' : can ? 'Buy for ' + z.tickets : z.tickets + ' tickets' }) : null;
          if (b) b.addEventListener('click', function () { post('/web/fair/buy', { prize: z.id }, b); });
          grid.appendChild(el('article', { class: 'ci' }, [
            el('div', { class: 'eldr-row' }, [el('h3', { text: z.name }), z.members ? el('span', { class: 'eldr-badge', text: 'Members' }) : null,
              el('span', { class: 'eldr-badge gold', text: z.tickets + ' 🎟' })]),
            el('div', { style: { height: '6px', borderRadius: '3px', margin: '6px 0', background: /^#[0-9a-fA-F]{6}$/.test(z.colour || '') ? z.colour : '#D4AF37' } }),
            el('p', { class: 'eldr-small', text: z.text || '' }), b]));
        });
        return el('section', { class: 'eldr-card' }, [el('h2', { text: 'The booth' }),
          el('p', { class: 'eldr-small eldr-muted', text: 'One prize plays at a time, in turn. Your tickets come off only when it plays.' }), grid]);
      }
      // 20 Nov: the Merchant from Leng's stall: today's wares (fair.json, or the fresher list from /web/fair/me when signed in)
      var GROUP_NAME = { fishing: 'Fishing', delve: 'Delve', relic: 'Relics', shard: 'Rift Shards', pact: 'Pacts', shelf: 'Rare goods' };
      // wares nobody else sells: the Onyx Lure (20 Nov), the shelf's own (25 Nov), and 2 Dec's stall and shelf goods
      var FAIR_ONLY = { onyx: 1, glow: 1, lampoil: 1, whetstone: 1, pnakotic: 1, folio: 1, balm: 1, quill: 1, gaunt: 1, memory: 1, onyxshard: 1 };
      function stall() {
        var wares = signedIn() && st.fair.stall && st.fair.stall.length ? st.fair.stall : (d.stall || []);
        if (!wares.length) return null;
        var member = signedIn() && !!st.fair.member, open = d.on || (d.early && member), free = freeTickets();
        var per = (signedIn() && st.fair.stallPerDay) || d.stallPerDay || 0, traded = signedIn() ? (st.fair.stallTraded || 0) : 0;
        var grid = el('div', { class: 'eldr-grid' });
        wares.forEach(function (w) {
          // 1.21.2 (2 Dec): the rare goods aren't held back by the day's trades; a Madness price gets its own button
          var dayOk = w.group === 'shelf' || !per || traded < per;
          var can = open && signedIn() && w.left > 0 && free >= w.tickets && dayOk;
          var b = signedIn() && open ? el('button', { type: 'button', class: 'eldr-chip' + (can ? ' tt-save' : ''), disabled: can ? null : '',
            text: w.left <= 0 ? 'Sold out' : !dayOk ? 'Come back tomorrow' : can ? 'Trade for ' + w.tickets : w.tickets + ' tickets' }) : null;
          if (b) b.addEventListener('click', function () { post('/web/fair/trade', { ware: w.id }, b); });
          var canM = open && signedIn() && w.left > 0 && w.madness > 0 && dayOk;
          var bm = canM ? el('button', { type: 'button', class: 'eldr-chip tt-save', text: 'Pay ' + num(w.madness) + ' Madness' }) : null;
          if (bm) bm.addEventListener('click', function () { post('/web/fair/trade', { ware: w.id, pay: 'madness' }, bm); });
          grid.appendChild(el('article', { class: 'ci' }, [
            el('div', { class: 'eldr-row' }, [el('h3', { text: (w.qty > 1 ? w.qty + '× ' : '') + w.name }),
              w.rare ? el('span', { class: 'eldr-badge green', text: 'Rare find' }) : FAIR_ONLY[w.id] ? el('span', { class: 'eldr-badge green', text: 'Only at the fair' })
                : el('span', { class: 'eldr-badge', text: GROUP_NAME[w.group] || w.group || 'Wares' }),
              el('span', { class: 'eldr-badge gold', text: w.tickets + ' 🎟' + (w.madness ? ' · ' + num(w.madness) + ' Madness' : '') })]),
            el('p', { class: 'eldr-small', text: w.text || '' }),
            w.standing ? el('p', { class: 'eldr-small eldr-muted', text: 'Only for those who are ' + standingName(w.standing) + ' or more.' }) : null,
            el('p', { class: 'eldr-small eldr-muted', text: w.left <= 0 ? 'Sold out for today.' : w.left === 1 ? 'The last one.' : num(w.left) + ' on his rug.' }),
            bm ? el('div', { class: 'eldr-row', style: { gap: '8px', justifyContent: 'flex-start' } }, [b, bm]) : b]));
        });
        return el('section', { class: 'eldr-card' }, [el('h2', { text: 'The Merchant from Leng\u2019s stall' }),
          el('p', { class: 'eldr-small eldr-muted', text: 'He lays out a different rug every day of the fair (at midnight): bait, Delve tools, relics, shards and Pacts, and now and then something rarer. Paid in Onyx Tickets, straight into your satchel or your purse. Some of it is sold nowhere else (marked Only at the fair): on the rug the Onyx Lure (the abyss, 20 casts, rarer fish), Inquanok Glow-Worms (finer fish), Onyx Lamp-Oil (the lantern to the brim) and the Onyx Whetstone (mends all your Delve gear); on the shelf the Pnakotic Fragments and Folios, the Inquanok Balm, the Shantak Quill, the Night-Gaunt Waystone (die in the Delve and keep it all), the Kadath Memory-Stone (keep a death\u2019s XP) and the Onyx-Sealed Rift Shard.'
            + (per ? ' Everyone shares his stock; each of us trades with him at most ' + per + ' times a day' + (signedIn() ? ' (you: ' + traded + ').' : '.') : '')
            + (wares.some(function (w) { return w.group === 'shelf'; }) ? ' The rare goods change every six hours' + (d.shelfTurns || (signedIn() && st.fair.shelfTurns) ? ' (next in ' + (signedIn() && st.fair.shelfTurns || d.shelfTurns) + ')' : '') + '; each of us takes one of each.' : '')
            + (wares.some(function (w) { return w.madness; }) ? ' Some can be paid in Madness instead: the Madness button here, /fair trade in Discord, or !fair trade <#> madness in chat.' : '') }), grid]);
      }
      // 25 Nov: standing with the fair: the tiers, what they bring, where you stand, and the five who stand highest
      function standingName(n) { var t = ((d.standing || {}).tiers || [])[n]; return t ? t.name : 'trusted'; }
      function standing() {
        var sd = d.standing || {}, tiers = sd.tiers || [];
        if (!tiers.length) return null;
        var mine = signedIn() ? (st.fair.standing || 0) : null, idx = -1;
        tiers.forEach(function (t, i) { if (mine != null && mine >= t.at) idx = i; });
        var next = idx >= 0 && idx + 1 < tiers.length ? tiers[idx + 1] : null;
        return el('section', { class: 'eldr-card' }, [
          el('div', { class: 'eldr-row' }, [el('h2', { text: 'Standing with the fair' }),
            mine != null ? el('span', { class: 'eldr-badge gold', text: (st.fair.standingTitle || (idx >= 0 ? tiers[idx].name : '')) + ' · ' + num(mine) }) : null]),
          el('p', { class: 'eldr-small eldr-muted', text: 'Every Onyx Ticket you earn or spend, every fortune, and every day you visit the site while the fair is in town raises your standing.'
            + (next ? ' You need ' + num(next.at - mine) + ' more for ' + next.name + '.' : '') }),
          el('ul', { class: 'eldr-small' }, tiers.map(function (t, i) {
            return el('li', { class: i === idx ? 'eldr-here' : '', html: '<strong>' + esc(t.name) + '</strong> (' + num(t.at) + ')' + (t.perk ? ': ' + esc(t.perk) : '') });
          })),
          (sd.top || []).length ? el('p', { class: 'eldr-small', html: 'Standing highest: ' + sd.top.map(function (x) { return esc(x.name) + ' <span class="eldr-muted">(' + esc(x.title) + ')</span>'; }).join(', ') }) : null]);
      }
      function fortune() {
        if (!d.on) return null;
        var box = el('section', { class: 'eldr-card' }, [el('h2', { text: 'The Veiled Priest' }),
          el('p', { class: 'eldr-small', text: 'He reads each of us once a stream: two questions, and your answers choose a boon that lasts a while. Now and then he slips you a few tickets, too.' })]);
        if (!signedIn()) { box.appendChild(el('p', { class: 'eldr-small eldr-muted', html: 'Sign in above, or type <code>!fortune</code> in chat.' })); return box; }
        if (st.fair.read) { box.appendChild(el('p', { class: 'eldr-small', text: 'He has read you once tonight. He does not read twice.' })); return box; }
        if (!st.fair.live) { box.appendChild(el('p', { class: 'eldr-small eldr-muted', text: 'He waits for the stream.' })); return box; }
        st.fairAns = st.fairAns || ['', ''];
        FAIR_Q.forEach(function (q, i) {
          box.appendChild(el('p', { style: { margin: '10px 0 4px' }, text: q[0] }));
          box.appendChild(el('div', { class: 'tt-acts' }, ['a', 'b'].map(function (k, j) {
            var on = st.fairAns[i] === k;
            return el('button', { type: 'button', class: 'eldr-chip' + (on ? ' tt-save' : ''), 'aria-pressed': String(on), text: q[j + 1],
              onclick: function () { st.fairAns[i] = k; draw(); } });
          })));
        });
        var go = el('button', { type: 'button', class: 'eldr-chip tt-save', style: { marginTop: '12px' }, disabled: st.fairAns[0] && st.fairAns[1] ? null : '', text: 'Ask the Priest' });
        go.addEventListener('click', function () { post('/web/fair/fortune', { answers: st.fairAns.join('') }, go); });
        box.appendChild(go);
        return box;
      }
      function plays() {
        var p = d.plays || [];
        if (!p.length) return null;
        return el('section', { class: 'eldr-card' }, [el('h2', { text: 'Lately over the square' }), el('ul', null, p.map(function (x) {
          return el('li', { class: 'eldr-small', text: x.name + ' set off ' + x.prize + (x.at ? ' · ' + ago(x.at * 1000) : '') });
        }))]);
      }
      function draw() {
        root.innerHTML = '';
        [account(), booth(), stall(), standing(), fortune(), plays()].forEach(function (n) { if (n) root.appendChild(n); });
      }
      if (st.fair === undefined) loadMe(); else draw();
      out.push(root, foot(d.updated, el('div', { html: 'In chat: <code>!fair</code> · <code>!fair booth</code> · <code>!fair buy &lt;prize&gt;</code> · <code>!fair wares</code> · <code>!fair trade &lt;#&gt;</code> · <code>!fortune</code>' })));
      return out;
    });
  }


  // ================================================================== WINNERS AND SPECIAL EVENTS (19 Nov)
  // One page for who won what and the events that come and go, each with a line on how it works. Reads events.json
  // (the seasons, the Onyx Fair, happy hour, the Stars), winners.json (giveaways, fishing derbies, this stream's
  // Workings) and the other feeds for Clipomania, the crowns, the Remembrance, the Old Ones and the ultra-rares.
  var EVENT_INFO = {
    fair: 'Once a month the onyx city at the foot of Kadath opens its fair: Onyx Tickets for turning up, staying, supporting and raids (and one a day each for chatting in the Discord and signing in here), flares and stranger things at the booth, the Merchant from Leng’s stall (bait, Delve tools, relics, Pacts, sometimes an Eldritch Pact), and the Veiled Priest’s fortunes.',
    timed: 'Running on stream right now, for a while only.',
    season: 'A season of the stream’s calendar: it changes what happens on stream while it runs.',
    omen: 'A Lingering Omen: a blessing or curse on the whole congregation, for a few days.'
  };
  function evWhen(e) {
    var d = function (x) { return new Date(x + 'T12:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' }); };
    if (e.until) return 'until ' + new Date(e.until * 1000).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
    return e.from === e.to ? d(e.from) : d(e.from) + ' – ' + d(e.to);
  }
  function winners(ctx) {
    return Promise.all(['events.json', 'winners.json', 'congregation.json', 'investigator.json', 'fishing.json', 'remembrance.json'].map(function (f) { return loadOpt(f); }))
      .then(function (r) {
        var ev = r[0] || {}, w = r[1] || {}, cg = r[2] || {}, inv = r[3] || {}, fi = r[4] || {}, rem = r[5] || {};
        var today = new Date().toISOString().slice(0, 10), nowS = Date.now() / 1000;
        var out = [head(ctx.opts, 'Winners & Special Events', 'Who won what, and what runs when',
          'Everything the congregation can win, who won it lately, and the special events that come and go: what each one is and when it runs.')];

        // ---- 26 Dec (the calendar): this week's streams with their format, our events and the contests, from the forge
        var api = ctx.site && ctx.site.staffApi ? String(ctx.site.staffApi).replace(/\/+$/, '') : '';
        if (api) {
          var wk = el('section', { class: 'eldr-card', id: 'this-week' }, [el('h2', { text: 'This week' }), el('p', { class: 'eldr-muted eldr-small', text: 'Loading the week…' })]);
          out.push(wk);
          fetch(api + '/web/whatson', { cache: 'no-store', credentials: 'omit' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (o) {
            var days = (o && o.days) || [];
            while (wk.childNodes.length > 1) wk.removeChild(wk.lastChild);
            if (!days.length) { wk.appendChild(el('p', { class: 'eldr-muted', text: 'The week isn\u2019t planned yet: see Discord\u2019s /schedule.' })); return; }
            var tm = function (u) { return new Date(u * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }); };
            var dd = function (u) { return new Date(u * 1000).toLocaleDateString([], { weekday: 'long', day: 'numeric', month: 'short' }); };
            wk.appendChild(el('div', { class: 'eldr-grid' }, days.map(function (d) {
              var past = d.end < Date.now() / 1000;
              return el('article', { class: 'ci' + (d.live ? ' bound' : ''), style: { opacity: past || d.skip ? '0.55' : '1' } }, [
                el('div', { class: 'eldr-row' }, [el('h3', { text: dd(d.start) }), el('span', { class: 'eldr-badge' + (d.live ? ' green' : ''), text: d.skip ? 'No stream' : d.live ? 'Live' : tm(d.start) })]),
                d.skip ? el('p', { class: 'eldr-small eldr-muted', text: d.reason || 'No stream this day.' }) : el('p', { class: 'eldr-small', text: d.game || 'Game to be decided' }),
                d.note && !d.skip ? el('p', { class: 'eldr-small eldr-muted', text: d.note }) : null,
                d.formatName && !d.skip ? el('p', { class: 'eldr-small', text: '\ud83d\udcdc ' + d.formatName }) : null,
                (d.events || []).length ? el('p', { class: 'eldr-small', text: d.events.map(function (e) { return (e.icon || '\u2728') + ' ' + e.name + ' \u00b7 ' + tm(e.start); }).join('  ') }) : null,
                (d.contests || []).length && !d.skip ? el('p', { class: 'eldr-small', text: d.contests.map(function (c) { return '\ud83c\udfc6 ' + c; }).join('  ') }) : null]);
            })));
            wk.appendChild(el('p', { class: 'eldr-small eldr-muted', text: 'Times are in your own time zone. Ping roles: /notify in Discord.' }));
          }).catch(function () { while (wk.childNodes.length > 1) wk.removeChild(wk.lastChild); wk.appendChild(el('p', { class: 'eldr-muted', text: 'The week couldn\u2019t be loaded just now.' })); });
        }

        // ---- 26 Dec: Tonight's board: every open challenge for Dave (bounties, Tormentor bounties, Hourglass challenges, pacts,
        // banned items, the Wanted), from the forge's /web/tonight; left out when nothing is open
        if (api) {
          var tb = el('section', { class: 'eldr-card', id: 'tonight', style: { display: 'none' } }, [el('h2', { text: 'Tonight\u2019s board' }),
            el('p', { class: 'eldr-muted eldr-small', text: 'Every challenge chat has set Dave right now, from every game that sets one.' })]);
          out.push(tb);
          var TB = { bounty: ['\ud83d\udcdc', 'Bounty'], nemesis: ['\u2620', 'Tormentor bounty'], hourglass: ['\u23f3', 'Hourglass challenge'],
            pact: ['\u26e7', 'Pact'], banned: ['\ud83d\udeab', 'Banned'], wanted: ['\ud83c\udfaf', 'Wanted'] };
          fetch(api + '/web/tonight', { cache: 'no-store', credentials: 'omit' }).then(function (r) { return r.ok ? r.json() : null; }).then(function (o) {
            var it = (o && o.items) || [];
            if (!it.length) return;
            tb.style.display = '';
            tb.appendChild(el('ul', null, it.map(function (x) {
              var k = TB[x.kind] || ['\u2022', ''];
              var right = x.kind === 'bounty' || x.kind === 'nemesis' ? num(x.pool) + ' Madness' : x.kind === 'pact' ? num(x.have) + ' of ' + num(x.need)
                : x.kind === 'banned' ? x.left + (x.left === 1 ? ' match left' : ' matches left') : x.kind === 'wanted' ? (x.state === 'hunt' ? 'the hunt is on' : x.pct + '% of the bounty paid') : '';
              return el('li', { class: 'eldr-small', html: k[0] + ' <strong>' + esc(k[1]) + '</strong>: ' + esc(x.text) + (right ? ' \u00b7 ' + esc(right) : '') + (x.cmd ? ' \u00b7 <code>' + esc(x.cmd) + '</code>' : '') });
            })));
          }).catch(function () {});
        }

        // ---- the events: running now, then coming up
        var list = (ev.events || []).filter(function (e) { return e && e.name; });
        var running = list.filter(function (e) { return e.until ? e.until > nowS : (e.from <= today && today <= e.to); });
        var coming = list.filter(function (e) { return !e.until && e.from > today; }).sort(function (a, b) { return a.from < b.from ? -1 : 1; }).slice(0, 8);
        var card = function (e, on) {
          var a = (e.look && /^#[0-9a-fA-F]{3,8}$/.test(e.look.accent || '')) ? e.look.accent : '#D4AF37';
          return el('article', { class: 'ci' + (on ? ' bound' : ''), style: { borderLeft: '3px solid ' + a } }, [
            el('div', { class: 'eldr-row' }, [el('h3', { text: e.name, style: { color: a } }), el('span', { class: 'eldr-badge' + (on ? ' green' : ''), text: on ? 'Now' : evWhen(e) })]),
            on ? el('div', { class: 'eldr-small eldr-muted', text: evWhen(e) }) : null,
            el('p', { class: 'eldr-small', text: e.text || EVENT_INFO[e.kind] || '' }),
            e.text && EVENT_INFO[e.kind] && e.kind !== 'season' ? el('p', { class: 'eldr-small eldr-muted', text: EVENT_INFO[e.kind] }) : null]);
        };
        out.push(el('section', { class: 'eldr-card' }, [el('h2', { text: 'Running now' }),
          running.length ? el('div', { class: 'eldr-grid' }, running.map(function (e) { return card(e, true); })) : el('p', { class: 'eldr-muted', text: 'Nothing special is running right now.' })]));
        if (coming.length) out.push(el('section', { class: 'eldr-card' }, [el('h2', { text: 'Coming up' }), el('div', { class: 'eldr-grid' }, coming.map(function (e) { return card(e, false); }))]));
        out.push(el('section', { class: 'eldr-card' }, [el('h2', { text: 'Always there' }), el('ul', null, [
          '<strong>The Miskatonic’s Wanted</strong>: one WANTED poster at a time, from the Shallows down to the Old Ones. Put Madness on its bounty with <code>!wanted pay</code> (bits and subs add to it too); when it’s paid, Dave calls the hunt and every chat message is a blow. Everyone who fought is paid XP, Madness and the horror’s spoils. <code>!wanted</code>.',
          '<strong>Fishing derbies</strong>: a contest on the waters during a stream (the heaviest fish, the most catches, the rarest). The podium wins prizes, everyone who scores gets a little. <code>!fish derby</code>.',
          '<strong>The Workings</strong>: three goals for the whole congregation every stream. Everyone who helps one to the end is paid. <code>!workings</code>.',
          '<strong>Giveaways</strong>: tickets with <code>!ticket</code> while one is open; sub and member tiers weigh more. Sponsored giveaways carry the partner’s label.',
          '<strong>Clipomania</strong>: clip the stream and post it in Discord; the top clippers of the month win Pacts.',
          '<strong>The Remembrance</strong>: be here on enough stream days in a month and you are entered; the Heralds and the remembered win gifts.',
          '<strong>Hype trains</strong>: when the gate is open, offerings wake a train, and the Stars may rise with it.'
        ].map(function (h) { return el('li', { class: 'eldr-small', html: h }); }))]));

        // ---- the winners
        var table = function (title, blurb, heads, rows) {
          if (!rows.length) return null;
          var t = el('table', { class: 'stack' }), tb = el('tbody');
          t.appendChild(el('thead', null, el('tr', null, heads.map(function (x) { return el('th', { text: x }); }))));
          rows.forEach(function (r) { tb.appendChild(el('tr', null, r.map(function (c) { return el('td', { text: c == null ? '' : String(c) }); }))); });
          t.appendChild(tb);
          return el('section', { class: 'eldr-card' }, [el('h2', { text: title }), blurb ? el('p', { class: 'eldr-muted eldr-small', text: blurb }) : null, t]);
        };
        var day = function (u) { return u ? new Date(u * 1000).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : ''; };
        var month = function (m) { var dt = new Date(m + '-01T12:00:00Z'); return isNaN(dt) ? m : dt.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' }); };
        var wt = w.wanted, wp = wt && wt.poster;
        var wantedCard = wt ? el('section', { class: 'eldr-card' }, [
          el('div', { class: 'eldr-row' }, [el('h2', { text: 'The Miskatonic’s Wanted' }),
            el('span', { class: 'eldr-badge' + (wp && wp.state !== 'open' ? ' green' : ''), text: wp ? (wp.state === 'hunt' ? 'The hunt is on' : wp.state === 'ready' ? 'Bounty paid' : 'Poster ' + wp.n + ' of ' + wt.total) : 'Board clear' })]),
          wp ? el('h3', { text: 'WANTED: ' + wp.name }) : el('p', { text: 'Every horror on the board has been brought in.' }),
          wp ? el('div', { class: 'eldr-small eldr-muted', text: 'Threat ' + wp.threat + (wp.group ? ' · ' + wp.group : '') + ' · ' + num(wt.claimed) + ' of ' + num(wt.total) + ' brought in so far' }) : null,
          wp ? bar(Math.max(0, Math.min(100, Number(wp.pct || 0)))) : null,
          wp ? el('p', { class: 'eldr-small', html: wp.state === 'open' ? 'Put Madness on the bounty with <code>!wanted pay</code>. When it’s paid, Dave calls the hunt.' : 'The bounty is paid: be in chat when Dave calls the hunt. Paying now goes on the next poster.' }) : null
        ].concat((wt.log || []).length ? [table('Brought in', '', ['When', 'Horror', 'Hunters', 'Fiercest'],
          wt.log.map(function (x) { return [day(x.at), x.name + ' (Threat ' + x.threat + ')', num(x.hunters), x.fiercest || '']; }))] : [])) : null;
        if (wantedCard) wantedCard.querySelectorAll('section.eldr-card section.eldr-card').forEach(function (n) { n.classList.remove('eldr-card'); });
        var sections = [
          wantedCard,
          table('Giveaways', 'The last winners. Sponsored giveaways name their partner.', ['When', 'Giveaway', 'Winner'],
            (w.giveaways || []).map(function (g) { return [day(g.at), g.giveaway + (g.partner ? ' (with ' + g.partner + ')' : ''), g.winner]; })),
          table('Chosen and remembered', 'Who the Herald\u2019s Chosen and the Remembrance picked lately. Everyone in chat has the same chance, as long as they keep to the rules.', ['When', 'Draw', 'Winner', 'Prize'],
            (w.draws || []).filter(function (d) { return d.source !== 'giveaway' && d.source !== 'partner'; }).map(function (d) { return [day(d.at), d.title, d.winner, d.prize]; })),
          table('Fishing derbies', 'The podium of each derby.', ['When', 'Derby', 'Podium'],
            (w.derbies || []).map(function (d) { return [day(d.at), d.name, (d.top || []).map(function (x, i) { return (i + 1) + '. ' + x.name + (x.score ? ' (' + x.score + ')' : ''); }).join('   ') || 'nobody counted']; })),
          (w.workings || []).length ? el('section', { class: 'eldr-card' }, [el('h2', { text: 'This stream’s Workings' }),
            el('ul', null, w.workings.map(function (x) { return el('li', { class: 'eldr-small', text: x.name + ': ' + x.text + ' · ' + num(x.helpers) + ' helped' }); }))]) : null,
          table('Clipomania champions', 'Every month the top clippers win Pacts.', ['Month', 'Champions'],
            (cg.clipomania || []).map(function (m) { return [month(m.month), (m.top || []).map(function (x, i) { return (i + 1) + '. ' + x.name + ' (' + x.clips + ')'; }).join('   ')]; })),
          table('The Remembrance', rem.monthName ? rem.monthName + ': the Heralds and the remembered.' : 'The Heralds and the remembered of the last month.', ['Who', 'Gift'],
            [].concat((rem.heralds || []).map(function (x) { return [x.name + ' (Herald)', x.gift || '']; }), (rem.winners || []).map(function (x) { return [x.name, x.gift || '']; }))),
          table('The three crowns', 'Who has given Eldritzh’s Awakening the most.', ['Crown', 'Who'],
            (inv.crowns || []).map(function (c) { return [CROWN[c.crown] || c.crown, c.name]; })),
          table('Firsts of the realm', 'The first to find each ultra-rare, in the waters and in the Delve.', ['Find', 'First found by'],
            (fi.ultras || []).filter(function (u) { return u.found > 0 && u.firstName; }).map(function (u) { return [u.name, u.firstName]; })),
          table('Legendary fish', 'Who has landed each Legendary.', ['Fish', 'Caught by'],
            (fi.fish || []).filter(function (f) { return f.rarity === 'legendary' && (f.caughtBy || []).length; }).map(function (f) { return [f.name, f.caughtBy.join(', ')]; })),
          table('The Old Ones that fell', 'Driven back by the congregation when the Stars were right.', ['Old One'],
            ((cg.stars && cg.stars.fallen) || []).map(function (n) { return [n]; }))
        ].filter(Boolean);
        if (sections.length) out = out.concat(sections); else out.push(empty('Nobody has won anything yet. Yet.'));
        out.push(foot(w.updated || ev.updated));
        return out;
      });
  }

  // ================================================================== PATCH NOTES and ABOUT (markdown pages, 11 Nov)
  function mdBlock(b) { return b.type === 'p' ? el('p', { html: inline(b.text) }) : blockNode(b); }
  function mdPage(file, title, tag, each) {
    return function (ctx) {
      return load(file, true).then(function (md) {
        var doc = parseMd(md);
        var intro = doc.intro.filter(function (b) { return b.type === 'p'; }).map(function (b) { return b.text.replace(/^\*|\*$/g, ''); }).join(' ');
        var hd = head(ctx.opts, doc.title || title, tag, intro), ip = hd && hd.querySelector('.eldr-intro');
        if (ip) ip.innerHTML = inline(intro);   // 1.20.0: the intro may hold **bold** and links
        var out = [hd];
        if (!doc.sections.length) out.push(empty('Nothing has been written here yet.'));
        doc.sections.forEach(function (s, i) {
          var sec = el('section', { class: 'eldr-card', id: 'eldr-' + slug(s.title) }, [el('h2', { html: inline(s.title) })].concat(s.blocks.map(mdBlock)));
          if (each) each(sec, s, i);
          out.push(sec);
        });
        out.push(foot(ctx.site && ctx.site.files && ctx.site.files[file]));
        return out;
      });
    };
  }
  var patchnotes = mdPage('patchnotes.md', 'Patch Notes', 'What changed in the dark', function (sec, s, i) {
    if (i === 0) sec.querySelector('h2').appendChild(el('span', { class: 'eldr-badge green', style: { marginLeft: '10px', verticalAlign: 'middle' }, text: 'Latest' }));
    // 1.21.0 (2 Dec): the developers' notes in the blue-green, set apart from what changed
    Array.prototype.forEach.call(sec.querySelectorAll('p'), function (p) {
      if (/^\s*developers[’']\s*notes/i.test(p.textContent || '')) p.classList.add('pn-dev');
    });
  });
  var about = mdPage('about.md', 'About the Ledger', 'Embrace the Tentacle');
  var privacy = mdPage('privacy.md', 'Privacy Policy', 'What we keep and why');   // 1.54.0 (24 Dec)
  var terms = mdPage('terms.md', 'Terms of Service', 'The rules of taking part');
  // 9 Dec (Patch 0.60): "Your Delve": your own bestiary and companions, when signed in (the members' page, or a staff key)
  function myDelve(ctx) {
    var api = ctx.site && ctx.site.staffApi ? String(ctx.site.staffApi).replace(/\/+$/, '') : '';
    var out = [head(ctx.opts, 'Your Delve', 'Your bestiary and your companions',
      'Every family of foe you have met in the dark, how often you have beaten it, and who waits for you at home.')];
    var root = el('div');
    out.push(root);
    function draw(d) {
      root.innerHTML = '';
      if (!d) { root.appendChild(empty('Sign in on the members’ page of eldritzh.com to see your own bestiary and companions.')); return; }
      if (d.err) { root.appendChild(empty(d.err)); return; }
      if (d.busy) { root.appendChild(empty('Reading your pages…')); return; }
      var fam = d.bestiary || [], studied = fam.filter(function (f) { return f.tier >= 1; }).length, mastered = fam.filter(function (f) { return f.tier >= 2; }).length;
      var rows = fam.map(function (f) {
        var tag = f.tier === 2 ? el('span', { class: 'eldr-badge green', text: 'Mastered +2' }) : f.tier === 1 ? el('span', { class: 'eldr-badge', text: 'Studied +1' })
          : el('span', { class: 'eldr-small', text: (d.studied - f.wins) + ' more wins to Studied' });
        return el('tr', null, [el('td', { text: f.label }), el('td', { text: num(f.seen) }), el('td', { text: num(f.wins) }),
          el('td', null, [tag, f.weak ? el('span', { class: 'eldr-badge red', style: { marginLeft: '6px' }, text: 'weakness known' }) : null]),
          el('td', null, bar(pct(Math.min(f.wins, d.mastered), d.mastered)))]);
      });
      root.appendChild(el('section', { class: 'eldr-card' }, [
        el('div', { class: 'eldr-row' }, [el('h2', { text: '📖 ' + (d.name ? d.name + '’s bestiary' : 'Your bestiary') }),
          d.supporter ? el('span', { class: 'eldr-badge green', text: '✦ supporters’ edition' }) : null]),
        el('p', { text: fam.length + (fam.length === 1 ? ' family' : ' families') + ' met, ' + studied + ' studied, ' + mastered + ' mastered. Beat a family ' +
          d.studied + ' times and it’s Studied (+1 against it), ' + d.mastered + ' times and it’s Mastered (+2).' }),
        fam.length ? el('table', { class: 'eldr-table' }, [el('thead', null, el('tr', null, ['Family', 'Met', 'Beaten', '', 'To Mastered'].map(function (h) { return el('th', { text: h }); }))),
          el('tbody', null, rows)]) : empty('No pages yet. Go down and meet something.'),
        (d.lords || []).length ? el('p', { class: 'eldr-small', text: 'Broken: ' + d.lords.map(function (l) { return l.name + (l.wins > 1 ? ' ×' + l.wins : ''); }).join(', ') + '.' }) : null]));
      var comps = d.companions || [];
      root.appendChild(el('section', { class: 'eldr-card' }, [el('h2', { text: '🐾 Companions' }),
        comps.length ? el('ul', null, comps.map(function (c) {
          var where = c.where === 'along' ? 'comes along' : c.where === 'lost' ? 'lost in the dark' + (c.until ? ', comes home by itself (' + left(c.until) + ')' : '') : 'waits at home';
          return el('li', { html: '<strong>' + esc(c.label) + '</strong> · ' + esc(where) + (c.progress ? ' · deep delves survived ' + esc(c.progress) : '') +
            '<br><span class="eldr-small">' + esc(c.what) + '</span>' });
        })) : empty('No companion follows you yet. Some wait in the dark, if you take them; now and then the Merchant from Leng has one at the Onyx Fair.'),
        el('p', { class: 'eldr-small', html: '<code>!delve companion</code> · <code>!delve bring &lt;name&gt;</code> · <code>!delve name &lt;name&gt;</code> · <code>/delve companion</code> in the Discord.' })]));
    }
    takeRiftKey();
    if (!api || !stored(RIFT_KEY)) { draw(null); }
    else {
      draw({ busy: true });
      fetch(api + '/web/delve/me', { headers: { 'X-Rift-Key': stored(RIFT_KEY) || '' }, cache: 'no-store', credentials: 'omit' })
        .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { status: r.status, j: j || {} }; }); })
        .then(function (res) {
          if (res.status === 401) { store(RIFT_KEY, null); draw({ err: 'This visit has run out. Reload the page to sign in again.' }); return; }
          draw(res.status === 200 && res.j.ok ? res.j : { err: res.j.error || 'Your pages are out of reach right now.' });
        }).catch(function () { draw({ err: 'Your pages are out of reach right now (the forge may be offline).' }); });
    }
    return Promise.resolve(out);
  }
  // 1.20.0 (29 Nov): the guides, built by tools/build_guides.py from the game's own data
  var deep = mdPage('deep.md', 'Into the Deep', 'The Delve, Descend, raids, the Stars and the Wanted');
  var angling = mdPage('angling.md', "The Angler's Guide", 'Night Fishing, explained');
  var pyramid = mdPage('pyramid.md', 'The Black Pyramid', 'One life, a new pyramid every week'); // 1.32.0 (13 Dec)

  // 1.39.0 (16 Dec): the members' page's own shards (member.html?page=shards): open, bind, buy with Pacts
  function myShards(ctx) {
    var api = ctx.site && ctx.site.staffApi;
    var out = [head(ctx.opts, 'Your Rift Shards', 'Hold the tear in your hand',
      'Open your sealed shards, choose what your Bound shards hold, and buy more with your Pacts. Fire them on stream with !fx and the name.')];
    if (!api) { out.push(el('p', { class: 'eldr-note', text: 'Your shards appear here once the forge address is set.' })); return Promise.resolve(out); }
    out.push(riftMine(ctx, api));
    return Promise.resolve(out);
  }

  // ================================================================== 1.47.0 (20 Dec, step 4 of the page review): Play, merged
  // Pages of one game read together become one page: the first page whole, then a part heading and the second page's
  // sections (no second title or footer). The old address of the second page opens the merged page at its part. The
  // index's "On this page" lists both parts' sections.
  // 1.63.0: a part whose system is switched off (data/systems.json pages) is left out of a merged page or My character
  function restingPart(ctx, fn) {
    var pages = (ctx.systems || {}).pages || [];
    return !!fn && [fn.__page].concat(fn.__alias || []).some(function (k) { return k && pages.indexOf(k) >= 0; });
  }
  function merged(a, b, partTitle, title, tag, intro) {
    return function (ctx) {
      if (restingPart(ctx, b)) return a(ctx);                           // 1.63.0: its second part rests: the first alone
      if (restingPart(ctx, a)) return b(ctx);                           // its first part rests: the second alone, with its own title
      var sub = {};
      for (var k in ctx) if (ctx.hasOwnProperty(k)) sub[k] = ctx[k];
      sub.opts = {}; for (var o in ctx.opts) if (ctx.opts.hasOwnProperty(o)) sub.opts[o] = ctx.opts[o];
      sub.opts.noTitle = true;
      sub.state = ctx.state.mg2 || (ctx.state.mg2 = {});
      return Promise.all([Promise.resolve(a(ctx)), Promise.resolve(b(sub))]).then(function (r) {
        var first = (r[0] || []).filter(function (n) { return n && !(n.matches && n.matches('footer.eldr-foot')); });
        var hd = first[0] && first[0].matches && first[0].matches('header.eldr-head') ? first[0] : null;
        if (hd && title) {
          var h1 = hd.querySelector('h1'); if (h1) h1.textContent = title;
          var tg = hd.querySelector('.eldr-tag'); if (tg && tag) tg.textContent = tag;
          var ip = hd.querySelector('.eldr-intro'); if (ip && intro) ip.innerHTML = inline(intro);
        }
        var part = el('h2', { class: 'mg-part', id: 'part-' + slug(partTitle), text: partTitle });
        if (ctx.page === b.__page || (b.__alias || []).indexOf(ctx.page) >= 0) setTimeout(function () { part.scrollIntoView(); }, 120);
        return first.concat([part]).concat(r[1] || []);
      });
    };
  }

  // ================================================================== 1.46.0 (20 Dec, step 3 of the page review): My character
  // The Investigator, the Codex, the Order and the members' own shards and Delve, as one page with tabs (a profile:
  // the page review's "your character in one place instead of five"). Each tab is the old page, drawn under one title;
  // the old addresses open their own tab (codex → Titles and feats, order/esorder → The Order). The members' page
  // (member.html) keeps its pages as they were.
  // 1.69.0 (26 Dec, Dave: "a unified place for viewers and members to find all things about them … with a nice area to go
  // between things, like the Ledger"): My character is the personal hub. Its sections sit in the Ledger's own index, under
  // My character and in groups, where "On this page" usually is (on phones in the index drawer). Each section is the old
  // page drawn under a small heading; the old addresses open their own section (codex, order, shards, mydelve, my-record …).
  // The members' page (member.html, FW.on) keeps its pages as they were.
  var HUB = [
    ['You', [['character', 'Character'], ['codex', 'Titles and feats']]],
    ['Your things', [['shards', 'Your shards'], ['delve', 'Your Delve'], ['calendar', 'Your calendar doors']]],
    ['Your standing', [['order', 'The Order'], ['record', 'Your chat record']]],
    ['Membership', [['perks', 'What members get']]],
    ['Your account', [['account', 'Account and data']]]
  ];
  var HUB_WORDS = {
    character: 'Your investigator: level, talents, lineage and occupation.',
    codex: 'Every title you hold and every feat you have done.',
    order: 'Your standing in the Esoteric Order.',
    shards: 'Open your sealed shards, choose what your Bound shards hold, and buy more with your Pacts.',
    delve: 'Every foe you have met in the dark, and who waits for you at home.',
    calendar: 'One door a day, opened by you alone.',
    record: 'Your strikes and every note or warning the stream gave you, and why. Only you see this.',
    perks: 'What every membership and sub tier gets, and what yours gave you.',
    account: 'Who you are signed in as, the accounts linked to you, and what we keep about you.'
  };
  var HUB_OPEN = { codex: 'codex', order: 'order', esorder: 'order', shards: 'shards', myshards: 'shards', mydelve: 'delve', 'my-delve': 'delve',
    record: 'record', 'my-record': 'record', 'chat-record': 'record', account: 'account' };
  var HUB_REST = { calendar: ['advent', 'calendar'], record: ['record', 'my-record', 'moderation'], perks: ['perks', 'what-members-get'], shards: ['shards', 'rift'], delve: ['delve', 'mydelve'] };
  var MC_TABS = [];   // kept for anything that still reads it: every section's id and name
  HUB.forEach(function (g) { g[1].forEach(function (t) { MC_TABS.push(t); }); });
  function hubOpen() {   // the calendar's doors only around December (1 Dec – 6 Jan)
    var d = new Date(), m = d.getMonth(), day = d.getDate();
    return m === 11 || (m === 0 && day <= 6);
  }
  function hubSections(ctx) {
    var off = (ctx.systems || {}).pages || [];
    return HUB.map(function (g) {
      return [g[0], g[1].filter(function (t) {
        if (t[0] === 'calendar' && !hubOpen()) return false;
        return !(HUB_REST[t[0]] || [t[0]]).some(function (p) { return off.indexOf(p) >= 0; });
      })];
    }).filter(function (g) { return g[1].length; });
  }
  function accountPart(ctx) {
    var api = ctx.site && ctx.site.staffApi ? String(ctx.site.staffApi).replace(/\/+$/, '') : '', key = stored(RIFT_KEY) || '';
    var box = el('section', { class: 'eldr-card' }, [el('p', { class: 'eldr-muted', text: 'Loading\u2026' })]);
    var privacy = el('section', { class: 'eldr-card' }, [el('h2', { text: 'What we keep, and how to change it' }),
      el('ul', null, [
        el('li', { html: '<code>!forget</code> in chat takes you off every public page (the Codex, the leaderboards, the look-up); <code>!forget undo</code> brings you back. Nothing changes in the game.' }),
        el('li', { html: 'For a copy of everything we keep about you, or to have it deleted, see the <a href="' + POLICY.privacy + '">Privacy Policy</a>: it says how to ask.' }),
        el('li', { html: 'Link your Discord with <code>/forge link</code> in Discord, then type the code it gives you in stream chat. Linked accounts share one investigator, one Madness and one record.' })
      ])]);
    function fill(me) {
      box.innerHTML = '';
      box.appendChild(el('h2', { text: 'Signed in' }));
      if (!me || !me.ok) {
        box.appendChild(el('p', { text: 'You aren\u2019t signed in. Sign in with Twitch, YouTube or Discord to see your own things in every section here.' }));
        var sb = signBox(ctx); if (sb) box.appendChild(sb);
        return;
      }
      var kind = me.kind === 'youtube' ? 'YouTube' : me.kind === 'discord' ? 'Discord' : 'Twitch';
      box.appendChild(el('p', { html: 'As <b>' + esc(me.name || me.login || '') + '</b> with ' + kind + (me.member ? ' \u00b7 a member \u2728' : '') + '.' }));
      var PLAT = { twitch: 'Twitch', youtube: 'YouTube', discord: 'Discord' };
      var linked = (me.linked || []).filter(function (l) { return PLAT[l.platform]; });
      if (linked.length) box.appendChild(el('div', null, [el('p', { class: 'eldr-small', text: 'Linked to you:' }), el('ul', null, linked.map(function (l) {
        return el('li', { text: PLAT[l.platform] + ': ' + (l.name || '') });
      }))]));
      box.appendChild(el('div', { class: 'eldr-row' }, [el('button', { class: 'eldr-chip', type: 'button', text: 'Sign out', onclick: function () {
        fetch(api + '/web/auth/logout', { method: 'POST', headers: { 'X-Rift-Key': stored(RIFT_KEY) || '' }, credentials: 'omit' }).catch(function () {});
        store(RIFT_KEY, null); SIGN.me = null; location.reload();
      } })]));
    }
    if (!api) { box.innerHTML = ''; box.appendChild(empty('Signing in is closed right now.')); return [box, privacy]; }
    if (key.indexOf('sas_') !== 0) { fill(null); return [box, privacy]; }
    return fetch(api + '/web/auth/me', { headers: { 'X-Rift-Key': key }, cache: 'no-store', credentials: 'omit' })
      .then(function (r) { return r.json(); }).then(function (j) { if (j && j.ok) SIGN.me = j; fill(j); return [box, privacy]; })
      .catch(function () { fill(null); return [box, privacy]; });
  }
  function character(ctx) {
    if (FW.on) return investigator(ctx);
    var st = ctx.state;
    if (!st.mc) st.mc = {};
    var groups = hubSections(ctx), flat = [];
    groups.forEach(function (g) { g[1].forEach(function (t) { flat.push(t); }); });
    if (!st.mcTab) {
      var h = (location.hash || '').replace(/^#(tab-)?/, '');
      st.mcTab = flat.some(function (t) { return t[0] === h; }) ? h : (HUB_OPEN[ctx.page] || 'character');
    }
    if (!flat.some(function (t) { return t[0] === st.mcTab; })) st.mcTab = 'character';
    var tab = st.mcTab, name = flat.filter(function (t) { return t[0] === tab; })[0][1];
    function go(id) {
      if (st.mcTab === id) return;
      st.mcTab = id;
      try { history.replaceState(null, '', location.pathname + location.search + (id === 'character' ? '' : '#' + id)); } catch (e) {}
      ctx.sig = 'tab';   // drawn again with the new section (the index follows it)
      render(ctx.root, true);
      try { ctx.root.scrollIntoView({ block: 'start' }); } catch (e2) {}
    }
    ctx.hubNav = { groups: groups, current: tab, go: go };   // shell() draws these in the index
    var sub = {};
    for (var k in ctx) if (ctx.hasOwnProperty(k)) sub[k] = ctx[k];
    sub.opts = {}; for (var o in ctx.opts) if (ctx.opts.hasOwnProperty(o)) sub.opts[o] = ctx.opts[o];
    sub.opts.noTitle = true;
    sub.state = st.mc[tab] || (st.mc[tab] = {});
    sub.page = tab === 'character' ? (HUB_OPEN[ctx.page] ? 'character' : ctx.page) : tab;
    sub.hubNav = null;
    var fn = { character: investigator, codex: codex, order: order, shards: myShards, delve: myDelve, calendar: adventPage, record: chatRecord, perks: perksPage, account: accountPart }[tab];
    // with the Ledger's index off (data-eldr-nav="0"), a row of the sections under the title instead
    var bar = ctx.opts.noNav ? el('div', { class: 'eldr-chips mc-tabs', role: 'tablist', 'aria-label': 'My character' }, flat.map(function (t) {
      return el('button', { class: 'eldr-chip', type: 'button', role: 'tab', 'aria-selected': String(t[0] === tab), 'aria-pressed': String(t[0] === tab), text: t[1], onclick: function () { go(t[0]); } });
    })) : null;
    return Promise.resolve(fn(sub)).then(function (nodes) {
      var top = head(ctx.opts, 'My character', 'Everything about you, in one place',
        'Your investigator, your things, your standing and your account. Pick a part in the index on the left (on a phone: \u2630 The Ledger at the top).');
      var part = tab === 'character' ? null : el('div', { class: 'mc-part' }, [el('h2', { text: name }), HUB_WORDS[tab] ? el('p', { class: 'eldr-muted', text: HUB_WORDS[tab] }) : null]);
      return [top, bar, part].concat(nodes || []);
    });
  }
  function hubPage(fn) { return function (ctx) { return FW.on ? fn(ctx) : character(ctx); }; }   // old addresses open their section

  pyramid.__page = 'pyramid'; pyramid.__alias = ['black-pyramid']; angling.__page = 'angling'; angling.__alias = ['anglers']; circles.__page = 'circles';
  var theDelve = merged(deep, pyramid, 'The Black Pyramid', 'The Delve', 'Into the deep, one push at a time', 'How the Delve, Descend, raids, the Stars and the Wanted play, every tool and piece of gear, and **the Black Pyramid**: one life, a new pyramid every week.');
  var nightFishing = merged(fishing, angling, "The Angler's Guide");
  var pactsCircles = merged(pacts, circles, 'Circles', 'Pacts and Circles', 'What chat puts on Dave', 'The Pact Wheel\'s challenges sealed right now, and the summoning circles where chat chooses what gets played.');
  wall.__page = 'wall';
  deep.__page = 'deep'; fishing.__page = 'fishing'; pacts.__page = 'pacts'; congregation.__page = 'congregation';   // 1.63.0: for restingPart
  var theCongregation = merged(congregation, wall, 'The fallen', null, null, null);
  // 1.71.0 (28 Dec): the Archive, Eldritzh's 24/7 rerun channel (the forge's archive.py, /web/archive): what's playing,
  // the vote for what's next, and the whole library with each recording's code for !unearth.
  // ================================================================== 1.75.0 (29 Dec): THE STREAM-MANAGER LAYOUT
  // Dave: "make it a bit more like Twitch's creator dashboard, but with all the functionality we have", and the same for
  // the Moderation page. A status bar that stays at the top, a rail of sections on the left (a row on phones), and panels,
  // tiles and stat tiles in the Ledger's own colours.
  var MGR_ICON = {
    now: 'M3 5h18v12H3zM8 21h8M12 17v4', library: 'M4 4h4v16H4zM10 4h4v16h-4zM16.5 5.5l3.8 1-3.6 13.5-3.8-1z',
    player: 'M7 7h10v10H7zM10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4', stats: 'M4 20V11M10 20V5M16 20v-7M21 20H3',
    mod: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z', settings: 'M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1M15 4v4M9 10v4M17 16v4',
    access: 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21c0-4 3-6 7-6s7 2 7 6M16 3.5a4 4 0 0 1 0 7.5M22 21c0-3-1.6-5-4-6',
    people: 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21c0-4 3-6 7-6s7 2 7 6M16 3.5a4 4 0 0 1 0 7.5M22 21c0-3-1.6-5-4-6',
    archive: 'M3 4h18v4H3zM5 8v12h14V8M10 12h4', series: 'M4 5h16M4 10h16M4 15h10M4 20h10M17 14l4 3-4 3z', skip: 'M5 5l10 7-10 7zM19 5v14', pause: 'M7 5h3v14H7zM14 5h3v14h-3z',
    play: 'M7 5l12 7-12 7z', clear: 'M6 6l12 12M18 6L6 18', bell: 'M6 16v-5a6 6 0 0 1 12 0v5l2 2H4zM10 21h4',
    eye: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
    clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2', pulse: 'M3 12h4l2-6 4 12 2-6h6', lock: 'M6 11h12v10H6zM8 11V7a4 4 0 0 1 8 0v4',
    unlock: 'M6 11h12v10H6zM8 11V7a4 4 0 0 1 7.5-2', link: 'M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1',
    send: 'M3 11l18-8-8 18-2-8z', book: 'M4 5h6a2 2 0 0 1 2 2v13H6a2 2 0 0 1-2-2zM20 5h-6a2 2 0 0 0-2 2v13h6a2 2 0 0 0 2-2z',
    download: 'M12 4v11M7 10l5 5 5-5M4 20h16', disk: 'M3 13h18v6H3zM5 13l3-8h8l3 8M17 16h.01', list: 'M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01',
    chat: 'M4 5h16v11H9l-5 4z', check: 'M5 12l5 5 9-10', warn: 'M12 3l10 18H2zM12 10v4M12 17h.01', timer: 'M12 21a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM12 9v4M9 2h6',
    vote: 'M4 13h4v7H4zM10 8h4v12h-4zM16 4h4v16h-4z', test: 'M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3', history: 'M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5M12 7v5l3 2'
  };
  function mgrIcon(n) { var s = el('span', { 'aria-hidden': 'true', style: { display: 'inline-flex' } }); s.innerHTML = '<svg class="mgr-ico" viewBox="0 0 24 24"><path d="' + (MGR_ICON[n] || '') + '"/></svg>'; return s; }
  // o: { title, views: [[id, label, icon]], view, onView(id) }
  function mgrShell(o) {
    var status = el('div', { class: 'mgr-status', 'aria-label': o.title + ': status' });
    var rail = el('nav', { class: 'mgr-rail', 'aria-label': o.title + ': sections' });
    var stage = el('div', { class: 'mgr-stage' });
    var m = { root: el('div', { class: 'mgr' }, [status, el('div', { class: 'mgr-body' }, [rail, stage])]), status: status, stage: stage, view: o.view, list: o.views, badges: {} };
    function paint() {
      rail.innerHTML = '';
      m.list.forEach(function (v) {
        var b = m.badges[v[0]];
        rail.appendChild(el('button', { class: 'mgr-nav', type: 'button', 'aria-current': m.view === v[0] ? 'page' : null, 'aria-label': b ? v[1] + ' (' + b + ')' : null,
          onclick: function () { m.pick(v[0]); } }, [mgrIcon(v[2]), el('span', { text: v[1] }), b ? el('span', { class: 'mgr-badge', 'aria-hidden': 'true', text: String(b) }) : null]));
      });
    }
    m.views = function (list) { var a = JSON.stringify(list); if (a === m._list) return; m._list = a; m.list = list; paint(); };
    m.pick = function (id) { m.view = id; try { history.replaceState(null, '', '#' + id); } catch (e) {} paint(); o.onView(id); };
    m.badge = function (id, n) { n = n || 0; if ((m.badges[id] || 0) === n) return; m.badges[id] = n; paint(); };
    m.setStatus = function (kids) { status.innerHTML = ''; kids.forEach(function (k) { if (k) status.appendChild(k); }); };
    paint();
    return m;
  }
  function mgrPanel(title, kids, o) {
    o = o || {};
    return el('section', { class: 'mgr-panel' + (o.cls ? ' ' + o.cls : ''), id: o.id || null }, [title ? el('div', { class: 'mgr-ph' }, [o.icon ? mgrIcon(o.icon) : null, el('h2', { text: title }),
      o.meta != null && o.meta !== '' ? el('span', { class: 'mgr-meta' }, o.meta) : null]) : null].concat(kids || []));
  }
  function mgrTile(icon, label, fn, o) {
    o = o || {};
    return el('button', { class: 'mgr-tile' + (o.cls ? ' ' + o.cls : ''), type: 'button', onclick: fn }, [mgrIcon(icon), el('span', { text: label }), o.sub ? el('small', { text: o.sub }) : null]);
  }
  function mgrStat(label, value, sub, o) {
    o = o || {};
    return el('div', { class: 'mgr-stat' + (o.cls ? ' ' + o.cls : '') }, [el('span', { text: label }), el('b', { class: o.small ? 'sm' : null, text: value == null || value === '' ? '\u2013' : String(value) }), sub ? el('i', { text: sub }) : null]);
  }
  function mgrPill(text, cls, icon, fn) { return el(fn ? 'button' : 'span', { class: 'mgr-pill' + (cls ? ' ' + cls : ''), type: fn ? 'button' : null, onclick: fn || null }, [icon ? mgrIcon(icon) : null, text]); }
  function mgrInfo(icon, label, value, bad) { return el('span', { class: 'mgr-info' + (bad ? ' bad' : ''), title: label }, [mgrIcon(icon), el('span', { class: 'eldr-sr', text: label + ': ' }), el('b', { text: String(value) })]); }
  function mgrBar(pct, gold) { pct = Math.max(0, Math.min(100, Math.round(pct || 0))); return el('div', { class: 'mgr-prog' + (gold ? ' gold' : ''), role: 'progressbar', 'aria-valuemin': '0', 'aria-valuemax': '100', 'aria-valuenow': String(pct) }, [el('i', { style: { width: pct + '%' } })]); }
  function mgrTag(text, cls) { return el('span', { class: 'mgr-tag' + (cls ? ' ' + cls : ''), text: text }); }
  function mgrRow(kids, cls) { return el('div', { class: 'mgr-row' + (cls ? ' ' + cls : '') }, kids); }

  // 1.74.0 (29 Dec): the Archive's dashboard (page archive-dash): Dave and the people he names (view or control),
  // by the site's sign-in. What's playing (with the channel's player and chat), the controls, the library, the player
  // (downloads, preparing, disk, alerts), the numbers, the settings, who gets in (Dave). From the forge's /web/archive/dash.
  // 1.75.0 (29 Dec): in the stream-manager layout.
  function archiveDash(ctx) {
    var api = ctx.site && ctx.site.staffApi ? String(ctx.site.staffApi).replace(/\/+$/, '') : '';
    var out = [head(ctx.opts, 'The Archive', 'Behind the glass', 'Everything about the 24/7 channel: what plays, what\u2019s coming, how it\u2019s doing, and the switches.')];
    var box = el('div');
    out.push(box);
    var key = stored(RIFT_KEY) || '';
    if (!api) { box.appendChild(empty('The forge can\u2019t be reached right now.')); return out; }
    if (key.indexOf('sas_') !== 0) { box.appendChild(empty('Sign in at the top first: the dashboard is for Eldritzh and the people he names.')); return out; }
    var TABS = [['now', 'Now', 'now'], ['library', 'Library', 'library'], ['series', 'Series & shows', 'series'], ['player', 'Player', 'player'], ['stats', 'Numbers', 'stats'], ['mod', 'Moderation', 'mod'], ['settings', 'Settings', 'settings'], ['access', 'Who gets in', 'access']];
    var first = (location.hash || '').replace('#', '');
    var st = { tab: TABS.some(function (t) { return t[0] === first; }) ? first : 'now', q: '', open: '', data: null, timer: null };
    var m = mgrShell({ title: 'The Archive', views: TABS.slice(0, -1), view: st.tab, onView: function (id) { st.tab = id; say(''); draw(); } });
    var note = el('p', { class: 'eldr-note', style: 'display:none', 'aria-live': 'polite' });
    // 1.74.1 (29 Dec): the channel's player and chat live outside the part that's redrawn, made once: redrawing them
    // every 30 s reloaded both from Twitch (Dave: "I see the channel on the dashboard refresh a lot"). 1.75.0: the Now
    // view is a grid whose player and chat panels stay put; only the panels around them are redrawn.
    var npBox = el('div', { class: 'mgr-np' });
    var playerPanel = el('section', { class: 'mgr-panel flush' }, [npBox]);
    var chatPanel = el('section', { class: 'mgr-panel flush', style: { display: 'none' } });
    var nowL = el('div', { class: 'mgr-col' }), nowR = el('div', { class: 'mgr-col' });
    var nowWrap = el('div', { class: 'mgr-grid' }, [el('div', { class: 'mgr-col' }, [playerPanel, nowL]), el('div', { class: 'mgr-col' }, [chatPanel, nowR])]);
    var main = el('div');
    m.stage.appendChild(note); m.stage.appendChild(nowWrap); m.stage.appendChild(main);
    box.appendChild(m.root);
    var gate = null;
    function channel(d) {
      if (chatPanel.firstChild || !d.channel) return;
      if (!twitchOk()) {           // 1.79.0: Twitch's player and chat after a click (its cookies)
        if (!gate) { gate = twitchGate('The Archive\u2019s player and chat', function () { if (gate && gate.parentNode) gate.parentNode.removeChild(gate); channel(d); }); playerPanel.insertBefore(gate, npBox); }
        return;
      }
      playerPanel.insertBefore(twitchPlayer(d.channel, 'The Archive on Twitch', false), npBox);
      chatPanel.appendChild(el('div', { class: 'mgr-ph' }, [mgrIcon('chat'), el('h2', { text: 'Chat' }), el('span', { class: 'mgr-meta' }, [el('a', { href: 'https://www.twitch.tv/' + encodeURIComponent(d.channel), text: 'twitch.tv/' + d.channel })])]));
      chatPanel.appendChild(twitchChat(d.channel, 'The Archive\u2019s chat'));
      chatPanel.style.display = '';
    }
    function say(t, bad) { note.textContent = t || ''; note.style.display = t ? '' : 'none'; note.style.borderColor = bad ? 'rgba(200,80,70,.7)' : ''; }
    function ago(t) { if (!t) return 'never'; var s = Math.max(0, Math.round(Date.now() / 1000 - t)); return s < 90 ? s + ' s ago' : s < 5400 ? Math.round(s / 60) + ' min ago' : s < 172800 ? Math.round(s / 3600) + ' h ago' : Math.round(s / 86400) + ' days ago'; }
    function day(t) { return t ? new Date(t * 1000).toLocaleString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : ''; }
    function mins(s) { s = Math.round((s || 0) / 60); return s >= 60 ? Math.floor(s / 60) + ' h ' + (s % 60) + ' min' : s + ' min'; }
    function sec(title, kids, o) { return mgrPanel(title, kids, o); }
    function grid(rows) { return el('table', { class: 'eldr-table' }, rows.map(function (r) { return el('tr', null, r.map(function (c, i) { return el(i ? 'td' : 'th', { scope: i ? null : 'row' }, [typeof c === 'object' && c ? c : document.createTextNode(c == null ? '' : String(c))]); })); })); }
    function bars(items, label) {   // [{k, v}] as plain bars
      var max = Math.max.apply(null, items.map(function (x) { return x.v || 0; }).concat([1]));
      return el('div', { class: 'eldr-bars', role: 'img', 'aria-label': label }, items.map(function (x) {
        return el('div', { style: { display: 'flex', alignItems: 'center', gap: '8px', margin: '3px 0' } }, [
          el('span', { class: 'eldr-small', style: { width: '4.5em', textAlign: 'right', flex: 'none' }, text: x.k }),
          el('span', { style: { height: '12px', width: Math.max(2, Math.round(100 * (x.v || 0) / max)) + '%', background: 'linear-gradient(90deg,var(--green),var(--teal))', borderRadius: '3px', maxWidth: '70%' } }),
          el('span', { class: 'eldr-small eldr-muted', text: String(x.v == null ? '' : x.v) })]);
      }));
    }
    function call(method, path, body) {
      return fetch(api + path, { method: method, headers: { 'Content-Type': 'application/json', 'X-Rift-Key': key }, body: body ? JSON.stringify(body) : undefined, cache: 'no-store', credentials: 'omit' })
        .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { status: r.status, j: j || {} }; }); });
    }
    function act(body, done) {
      call('POST', '/web/archive/dash/act', body).then(function (res) {
        if (!res.j.ok) { say(res.j.error || 'That didn\u2019t work.', true); return; }
        say(done ? done(res.j) : (res.j.said || 'Done.')); load();
      }).catch(function () { say('The forge can\u2019t be reached right now.', true); });
    }
    function btn(text, fn, quiet) { return el('button', { class: 'eldr-chip', type: 'button', text: text, onclick: fn, style: quiet ? { opacity: '.85' } : null }); }
    function can() { return st.data && (st.data.level === 'owner' || st.data.level === 'control'); }
    // 1.77.0 (29 Dec): files from the dashboard (Dave: "delete things from the dashboard"): the player does them within a minute
    function owner() { return st.data && st.data.level === 'owner'; }
    function fileBtns(vid, title, what) {
      if (!can() || !vid) return [];
      var out = [];
      if (what.indexOf('retry') >= 0) out.push(btn('Look again', function () { act({ act: 'vod-retry', vid: vid }); }, true));
      if (what.indexOf('redownload') >= 0) out.push(btn('Download again', function () { if (window.confirm('Delete the download of \u201c' + title + '\u201d and fetch it again from Twitch?')) act({ act: 'vod-redownload', vid: vid }); }, true));
      if (what.indexOf('delete') >= 0 && owner()) out.push(btn('Delete', function () { if (window.confirm('Delete \u201c' + title + '\u201d for good? Its download and prepared copy go, and it won\u2019t be fetched again.')) act({ act: 'vod-delete', vid: vid }); }, true));
      return out;
    }
    function alertsOf(d) { return d.alertLog || (d.alerts || []).map(function (a) { return Object.assign({ fixed: false }, a); }); }
    // 1.74.2 (29 Dec): the alerts newest first, with the ones fixed this week ticked (Dave: "should show latest at the
    // top, and also which is fixed with a checkmark"); 1.74.3: Mark done
    function alertList(d, title) {
      var log = alertsOf(d);
      var open = log.filter(function (a) { return !a.fixed; }).length;
      if (!log.length) return sec(title, [el('p', { class: 'eldr-muted', text: 'Nothing: all is well. Problems also reach Eldritzh by Discord DM.' })], { icon: 'bell', id: 'mgr-alerts' });
      return sec(title + (open ? ' (' + open + ' open)' : ''), log.map(function (a) {
        return mgrRow([mgrIcon(a.fixed ? 'check' : 'warn'), el('span', { class: 'eldr-sr', text: a.fixed ? 'Fixed: ' : 'Open: ' }),
          el('span', { class: 'mgr-grow' }, [el('span', { class: 'mgr-what', text: a.text }),
            el('span', { class: 'mgr-sub', text: a.fixed ? (a.done_by ? 'marked done by ' + a.done_by + ' ' + ago(a.cleared) : 'fixed ' + ago(a.cleared)) : 'since ' + ago(a.first) })]),
          !a.fixed && can() ? el('span', { class: 'mgr-r' }, [btn('Mark done', function () { act({ act: 'alert-done', key: a.key }); }, true)].concat(
            /^prep:twitch\//.test(a.key || '') ? fileBtns(a.key.slice('prep:twitch/'.length), a.key.slice('prep:twitch/'.length), ['retry', 'redownload', 'delete']) : [])) : null], a.fixed ? 'done' : 'open');
      }), { icon: 'bell', cls: open ? 'warn' : '', id: 'mgr-alerts' });
    }
    function status(d) {
      var s = d.state || {}, n = s.now, p = d.player || {};
      var open = alertsOf(d).filter(function (a) { return !a.fixed; }).length;
      var left = n ? Math.max(0, n.ends - Date.now() / 1000) : 0;
      var pill = s.resting === 'off' ? mgrPill('Switched off', '', 'clear') : s.resting === 'live' ? mgrPill('Resting: Eldritzh is live', 'gold', 'pause')
        : s.resting === 'paused' || d.paused ? mgrPill('Stopped', 'warn', 'pause') : s.resting === 'window' ? mgrPill('Resting: outside its window', 'gold', 'pause') : n ? mgrPill('On air', 'on') : mgrPill('Idle', '');
      var quiet = d.playerAgo == null || d.playerAgo > 300;
      m.setStatus([el('span', { class: 'mgr-title', text: 'The Archive' }), pill, p.dry ? mgrPill('Dry run', 'warn', 'test') : null,
        mgrInfo('eye', 'Watching now', d.viewersNow == null ? '\u2013' : d.viewersNow),
        n ? mgrInfo('clock', 'Time left', mins(left)) : null,
        mgrInfo('pulse', 'The player last heard from', d.playerAgo == null ? 'not yet' : ago(Date.now() / 1000 - d.playerAgo), quiet),
        el('span', { class: 'mgr-end' }, [open ? mgrPill(open + ' need' + (open === 1 ? 's' : '') + ' you', 'warn', 'bell', function () { if (st.tab !== 'now') m.pick('now'); var a = document.getElementById('mgr-alerts'); if (a) a.scrollIntoView({ block: 'center' }); })
          : mgrPill('All is well', 'on'), d.channel ? el('a', { href: 'https://www.twitch.tv/' + encodeURIComponent(d.channel), text: 'twitch.tv/' + d.channel }) : null])]);
      m.badge('now', open);
    }
    // 1.87.0 (1 Jan 2027, Dave: "which file is currently being encoded ... the download queue and encode queue ... in a
    // nice order"): what's being made right now (who, how far, how long left), the download so far, then both queues in
    // the order the player works through them. From the player's status (work), every minute.
    function workPanel(d) {
      var p = d.player || {}, w = p.work;
      if (!w) return null;                       // an older player: the Pipeline's tiles still say what it does
      var BY = { helper: 'Quick Sync helper', komodo: 'komodo' };
      var FROM = { original: 'its original', download: 'Twitch\u2019s copy', copy: 'its old copy', youtube: 'the YouTube video', recording: 'the recording' };
      var gb = function (b) { return (Number(b || 0) / 1e9).toFixed(1) + ' GB'; };
      var kids = [];
      (w.encoding || []).forEach(function (e) {
        kids.push(el('div', { class: 'mgr-vote' }, [mgrRow([el('span', { class: 'mgr-grow' }, [el('span', { class: 'eldr-small eldr-muted', text: 'Encoding ' }), el('strong', { text: e.title || e.rel }),
          el('span', { class: 'mgr-sub', text: ['from ' + (FROM[e.from] || e.from || 'its source') + (e.srcH ? ' (' + e.srcH + 'p)' : ''), e.enc, e.seconds ? mins(e.seconds) + ' long' : ''].filter(Boolean).join(' \u00b7 ') })]),
          el('span', { class: 'mgr-r' }, [mgrTag(BY[e.by] || e.by, e.by === 'helper' ? 'ok' : 'gold'), e.fresh === false ? mgrTag('quiet', 'warn') : null, el('b', { text: Math.round(e.pct || 0) + ' %' })])]),
          mgrBar(e.pct || 0, e.by !== 'helper'),
          el('div', { class: 'eldr-small eldr-muted', style: { marginTop: '4px' }, text: 'running ' + mins(Math.max(0, Date.now() / 1000 - (e.started || 0))) + (e.eta ? ' \u00b7 about ' + mins(e.eta) + ' left' : e.pct < 1 ? ' \u00b7 just started' : '') })]));
      });
      var dl = w.downloading || {};
      if (dl.vid) kids.push(mgrRow([el('span', { class: 'mgr-grow' }, [el('span', { class: 'eldr-small eldr-muted', text: 'Downloading ' }), el('strong', { text: dl.title || dl.vid }),
        el('span', { class: 'mgr-sub', text: [gb(dl.got) + ' so far', (dl.rate / 1e6).toFixed(1) + ' MB/s', 'running ' + mins(Math.max(0, Date.now() / 1000 - (dl.started || 0)))].join(' \u00b7 ') })]),
        el('span', { class: 'mgr-r' }, [mgrTag(dl.upgrade ? 'original' : 'new', dl.upgrade ? 'gold' : 'ok')])]));
      if (!kids.length) kids.push(el('p', { class: 'eldr-muted', text: 'Nothing is encoding or downloading right now.' }));
      function queue(title, list, left, row) {
        if (!left) return;
        kids.push(el('h3', { text: title + ' (' + left + ')' }));
        list.forEach(function (x, i) { kids.push(row(x, i)); });
        if (left > list.length) kids.push(el('p', { class: 'eldr-small eldr-muted', text: '+ ' + (left - list.length) + ' more after these' }));
      }
      queue('Next to encode', w.encodeNext || [], w.encodeLeft || 0, function (x, i) {
        return mgrRow([el('span', { class: 'mgr-grow' }, [(i + 1) + '. ', el('span', { text: x.title || x.rel }), el('span', { class: 'mgr-sub', text: 'from ' + (FROM[x.from] || x.from) })]),
          el('span', { class: 'mgr-r' }, [mgrTag(BY[x.by] || x.by, x.by === 'helper' ? 'ok' : 'gold')])]);
      });
      queue('Next to download', w.downloadNext || [], w.downloadLeft || 0, function (x, i) {
        return mgrRow([el('span', { class: 'mgr-grow' }, [(i + 1) + '. ', el('span', { text: x.title || x.vid }), x.seconds ? el('span', { class: 'mgr-sub', text: mins(x.seconds) }) : null]),
          el('span', { class: 'mgr-r' }, [x.failed ? mgrTag('failed before', 'bad') : null, mgrTag(x.kind === 'original' ? 'original' : 'new', x.kind === 'original' ? 'gold' : 'ok')])]);
      });
      return sec('Working on', kids, { icon: 'timer', meta: d.playerAgo == null ? '' : 'as of ' + d.playerAgo + ' s ago' });
    }
    function drawNow(d) {
      var s = d.state || {}, n = s.now, p = d.player || {}, pnow = p.now || {}, disk = p.disk || {};
      var why = { live: 'Resting: Eldritzh is live.', paused: 'Stopped: it stays off until it\u2019s started.', window: 'Resting: outside its window.', off: 'Switched off (!sys off archive).' }[s.resting] || '';
      var left = n ? Math.max(0, n.ends - Date.now() / 1000) : 0;
      npBox.innerHTML = '';
      if (n) {
        var len = Math.max(1, (n.ends || 0) - (n.started || n.ends || 0));
        var ns = n.series;                 // 1.80.0 (30 Dec): a series part as such
        npBox.appendChild(el('div', null, ns ? [el('b', { text: ns.name + ', part ' + ns.part + ' of ' + ns.of + (ns.partName ? ': ' + ns.partName : '') }), ' ', el('code', { text: n.code })]
          : [el('b', { text: n.title }), ' ', el('code', { text: n.code })]));
        if (ns && ns.follows) npBox.appendChild(el('div', { class: 'eldr-small', style: { color: 'var(--gold)' }, text: 'Part ' + ns.follows + ' follows' + (ns.left > 1 ? ', then ' + (ns.left - 1) + ' more' : '') + ': no vote between parts.' }));
        npBox.appendChild(el('div', { class: 'eldr-small eldr-muted', text: [n.game, mins(left) + ' left', 'Watching now: ' + (d.viewersNow == null ? '\u2013' : d.viewersNow)].filter(Boolean).join(' \u00b7 ') }));
        if (n.started) npBox.appendChild(mgrBar(100 * (1 - left / len)));
      } else npBox.appendChild(el('p', { class: 'eldr-muted', text: why || 'Nothing is playing.' }));
      if (why && n) npBox.appendChild(el('p', { class: 'eldr-small', style: { margin: '6px 0 0', color: 'var(--gold)' }, text: why }));
      if (d.startProblem || d.unseen) npBox.appendChild(el('p', { class: 'eldr-small', style: { margin: '6px 0 0', color: 'var(--gold)' }, text: d.startProblem ? 'Start won\u2019t play: ' + d.startProblem : d.unseen }));
      if (d.next) npBox.appendChild(el('p', { class: 'eldr-small eldr-muted', style: { margin: '6px 0 0' }, text: 'Next (picked here): ' + tokLabel(d, d.next) }));
      nowL.innerHTML = ''; nowR.innerHTML = '';
      nowL.appendChild(sec('Quick actions', can() ? [el('div', { class: 'mgr-tiles' }, [
        mgrTile('skip', 'Skip to the next', function () { act({ act: 'skip' }); }),
        // 1.89.0: both while it rests: Start puts it on air now, Stop keeps it from coming back by itself
        d.paused || s.resting ? mgrTile('play', 'Start playing and stream', function () { act({ act: 'start' }); }, { cls: 'on', sub: d.startProblem ? 'can\u2019t yet' : d.unseen ? 'nobody sees it yet' : d.windowMin ? 'for ' + d.windowMin + ' min' : 'on air in about a minute' }) : null,
        !d.paused && s.resting !== 'paused' && s.resting !== 'off' ? mgrTile('pause', 'Stop playback and stream', function () { act({ act: 'stop' }); }, { sub: 'stays off until started' }) : null,
        mgrTile('list', 'Pick what\u2019s next', function () { m.pick('library'); }, { sub: 'from the library' }),
        d.next ? mgrTile('clear', 'Forget the picked next', function () { act({ act: 'clear-next' }); }, { sub: tokLabel(d, d.next) }) : null,
        d.run ? mgrTile('clear', 'End the series\u2019 block', function () { act({ act: 'run-end' }); }, { sub: 'the vote returns after this part' }) : null])]
        : [el('p', { class: 'eldr-muted', text: 'You can see everything here; Eldritzh can give you control.' })], { icon: 'play' }));
      var v = s.vote, total = v && v.choices ? v.choices.reduce(function (t, c) { return t + (c.votes || 0); }, 0) : 0;
      nowL.appendChild(sec('The vote', v && v.choices && v.choices.length ? v.choices.map(function (c, i) {
        return el('div', { class: 'mgr-vote' }, [mgrRow([el('span', { class: 'mgr-grow' }, [(i + 1) + '. ', el('strong', { text: c.title }), ' ', c.kind ? (c.word ? el('code', { text: c.word }) : null) : el('code', { text: c.code }),
          c.by ? el('span', { class: 'mgr-sub', text: 'unearthed by ' + c.by }) : null]), el('span', { class: 'mgr-r', text: c.votes + ' vote' + (c.votes === 1 ? '' : 's') })]),
          mgrBar(total ? 100 * c.votes / total : 0, i > 0)]);
      }).concat([(s.waiting || []).length ? el('p', { class: 'eldr-small eldr-muted', text: 'Unearthed, waiting: ' + s.waiting.map(function (w) { return (w.code.length === 4 ? w.code : w.title || w.code) + (w.by ? ' (' + w.by + ')' : ''); }).join(', ') }) : null])
        : [el('p', { class: 'eldr-muted', text: n && n.series && n.series.follows ? 'No vote between a series\u2019 parts: it returns after this block.' : 'No vote running.' })], { icon: 'vote', meta: v && v.closes ? 'closes in ' + mins(Math.max(0, v.closes - Date.now() / 1000)) : '' }));
      var lib = d.library || [], ready = lib.filter(function (x) { return x.ready && !x.hidden; });
      var readyS = ready.reduce(function (t, x) { return t + (x.seconds || 0); }, 0);
      var pw = p.work;
      nowL.appendChild(sec('Pipeline', [el('div', { class: 'mgr-stats' }, [
        mgrStat('Ready to air', ready.length, mins(readyS)),
        mgrStat('Not ready yet', lib.filter(function (x) { return !x.ready && !x.hidden; }).length, 'saved, waiting'),
        mgrStat('Downloading', pw ? (pw.downloading && pw.downloading.vid ? pw.downloading.title || pw.downloading.vid : 'nothing') : pnow.downloading || 'nothing', pw && pw.downloadLeft ? pw.downloadLeft + ' waiting' : null, { small: true }),
        mgrStat('Encoding', pw ? ((pw.encoding || []).map(function (e) { return Math.round(e.pct || 0) + ' % ' + (e.by === 'helper' ? '(helper)' : '(komodo)'); }).join(', ') || 'nothing') : pnow.preparing || 'nothing', pw && pw.encodeLeft ? pw.encodeLeft + ' waiting' : null, { small: true }),
        mgrStat('Free space', disk.readyFreeGb == null ? '?' : disk.readyFreeGb + ' GB', 'downloads ' + (disk.vodsFreeGb == null ? '?' : disk.vodsFreeGb) + ' GB', { cls: disk.floorGb && (disk.vodsFreeGb < disk.floorGb || disk.readyFreeGb < disk.floorGb) ? 'warn' : '' })])],
        { icon: 'download', meta: el('a', { href: '#player', text: 'The player', onclick: function (ev) { ev.preventDefault(); m.pick('player'); } }) }));
      var wp = workPanel(d);
      if (wp) nowL.appendChild(wp);
      nowR.appendChild(alertList(d, 'Needs you'));
      if ((d.loved || []).length) nowR.appendChild(sec('Loved moments', d.loved.slice(0, 8).map(function (mm) {   // 1.81.0: viewers' favourites
        return mgrRow([el('span', { class: 'mgr-grow' }, [el('strong', { text: mm.clock }), ' ', el('span', { text: mm.title }), ' ', el('code', { text: mm.code }),
          el('span', { class: 'mgr-sub', text: mm.people + (mm.people === 1 ? ' person' : ' people') + (mm.notes && mm.notes.length ? ' \u00b7 \u201c' + mm.notes.join('\u201d, \u201c') + '\u201d' : '') })]),
          mm.vod ? el('a', { class: 'mgr-r eldr-small', href: mm.vod, target: '_blank', rel: 'noopener', text: 'On Twitch at ' + mm.clock }) : null]);
      }), { icon: 'eye', meta: 'the last 30 days, for clips' }));
      nowR.appendChild(sec('Activity', (d.log || []).length ? d.log.slice(0, 10).map(function (l) {
        return mgrRow([el('span', { class: 'mgr-grow', text: l.who + ': ' + l.what }), el('span', { class: 'mgr-r eldr-small eldr-muted', text: ago(l.at) })]);
      }) : [el('p', { class: 'eldr-muted', text: 'Nothing done here yet.' })], { icon: 'history' }));
    }
    // 1.86.0 (1 Jan 2027, Dave: "what resolution current files are in … and any other good info"): each copy's size and
    // how it was made, from the player
    function qTarget(d) { return ((d.player || {}).target || {}).h || 0; }
    function qText(q) {
      if (!q || !q.h) return '';
      return [q.h + 'p' + (q.fps || ''), q.avg ? (q.avg / 1000).toFixed(1) + ' Mbit/s' : null, q.enc || null,
        q.fromCopy ? 'from its old copy' : q.srcH ? 'from the ' + q.srcH + 'p original' : null, q.by === 'helper' ? 'by the helper' : null].filter(Boolean).join(' \u00b7 ');
    }
    function qWaiting(v, tgt) { return !v.hidden && !v.ready && v.q && v.q.h && tgt && v.q.h !== tgt; }
    function drawLibrary(d) {
      var search = el('input', { class: 'eldr-search', type: 'search', placeholder: 'Find a recording, a game or a code\u2026', value: st.q, 'aria-label': 'Find a recording' });
      var body = el('div');
      var lib = d.library || [];
      main.appendChild(el('div', { class: 'mgr-stats', style: { marginBottom: '14px' } }, [
        mgrStat('Recordings', lib.length), mgrStat('Ready', lib.filter(function (v) { return v.ready && !v.hidden; }).length),
        mgrStat('Not ready yet', lib.filter(function (v) { return !v.ready && !v.hidden; }).length), mgrStat('Hidden', lib.filter(function (v) { return v.hidden; }).length)]));
      var tgt = qTarget(d), sizes = {};
      lib.forEach(function (v) { if (!v.hidden && v.q && v.q.h) sizes[v.q.h] = (sizes[v.q.h] || 0) + 1; });
      var waitingN = lib.filter(function (v) { return qWaiting(v, tgt); }).length;
      // 1.83.0 (30 Dec, Dave): "needs a game" and a bulk edit (tick recordings, set their game or hide them at once)
      st.sel = st.sel || {};
      var noGame = lib.filter(function (v) { return !v.game; }).length;
      var needBtn = el('button', { type: 'button', class: 'eldr-chip' + (st.needGame ? ' on' : ''), 'aria-pressed': st.needGame ? 'true' : 'false', text: 'Needs a game (' + noGame + ')',
        onclick: function () { st.needGame = !st.needGame; needBtn.classList.toggle('on', st.needGame); needBtn.setAttribute('aria-pressed', st.needGame ? 'true' : 'false'); rows(); } });
      var bulk = el('div', { class: 'mgr-edit eldr-small', style: { display: 'none', margin: '0 0 10px' } });
      st.size = st.size || '';
      var sizeBtns = Object.keys(sizes).sort(function (a, b) { return b - a; }).map(function (h) { return [h, h + 'p (' + sizes[h] + ')']; });
      if (waitingN) sizeBtns.push(['wait', 'Waiting for ' + tgt + 'p (' + waitingN + ')']);
      var sizeChips = sizeBtns.length > 1 || waitingN ? sizeBtns.map(function (b) {
        var c = el('button', { type: 'button', class: 'eldr-chip' + (st.size === b[0] ? ' on' : ''), 'aria-pressed': st.size === b[0] ? 'true' : 'false', text: b[1],
          onclick: function () { st.size = st.size === b[0] ? '' : b[0]; sizeChips.forEach(function (x) { x.classList.remove('on'); x.setAttribute('aria-pressed', 'false'); }); if (st.size) { c.classList.add('on'); c.setAttribute('aria-pressed', 'true'); } rows(); } });
        return c;
      }) : [];
      main.appendChild(sec('The library (' + lib.length + ')', [el('div', { class: 'mgr-tools' }, [search, noGame ? needBtn : null].concat(sizeChips)), bulk, body], { icon: 'library' }));
      function picked() { return Object.keys(st.sel).filter(function (c) { return st.sel[c]; }); }
      function drawBulk(shown) {
        var n = picked().length;
        bulk.innerHTML = '';
        bulk.style.display = can() ? '' : 'none';
        if (!can()) return;
        if (!n) { bulk.appendChild(btn('Select all shown (' + shown.length + ')', function () { shown.forEach(function (v) { st.sel[v.code] = true; }); rows(); }, true)); return; }
        var g = gameBox('');
        bulk.appendChild(el('strong', { text: n + ' selected: ' }));
        [g, btn('Set game', function () { if (!g.value.trim()) return; act({ act: 'bulk-info', codes: picked(), game: g.value.trim() }, function (r) { st.sel = {}; return r.said || 'Saved.'; }); }),
          btn('Hide', function () { act({ act: 'bulk-info', codes: picked(), hidden: true }, function (r) { st.sel = {}; return r.said || 'Hidden.'; }); }, true),
          btn('Show', function () { act({ act: 'bulk-info', codes: picked(), hidden: false }, function (r) { st.sel = {}; return r.said || 'Shown.'; }); }, true),
          btn('Clear selection', function () { st.sel = {}; rows(); }, true)].forEach(function (x) { bulk.appendChild(x); });
      }
      function rows() {
        st.q = search.value;
        var q = (search.value || '').trim().toLowerCase();
        body.innerHTML = '';
        var shown = lib.filter(function (v) { return (!q || (v.title + ' ' + v.game + ' ' + v.code + ' ' + v.path).toLowerCase().indexOf(q) >= 0) && (!st.needGame || !v.game)
          && (!st.size || (st.size === 'wait' ? qWaiting(v, tgt) : v.q && String(v.q.h) === st.size)); });
        drawBulk(shown);
        shown.forEach(function (v) {
          var state = qWaiting(v, tgt) ? ['waiting for ' + tgt + 'p', 'warn'] : !v.ready ? ['not ready yet', 'warn'] : v.hidden ? ['hidden', 'bad'] : v.cooling ? ['resting', 'gold'] : ['ready', 'ok'];
          var acts = can() ? el('span', { class: 'mgr-r' }, [
            v.ready && !v.hidden ? btn('Play next', function () { act({ act: 'next', code: v.code }); }) : null,
            btn(st.open === v.code ? 'Close' : 'Edit', function () { st.open = st.open === v.code ? '' : v.code; rows(); }, true)]) : null;
          var tick = can() ? el('input', { type: 'checkbox', 'aria-label': 'Select ' + v.title, checked: st.sel[v.code] ? 'checked' : null, style: { marginRight: '8px' },
            onchange: function (ev) { st.sel[v.code] = ev.target.checked; drawBulk(shown); } }) : null;
          var kids = [tick, el('span', { class: 'mgr-grow' }, [el('strong', { text: v.title }), ' ', el('code', { text: v.code }), ' ', mgrTag(state[0], state[1]),
            el('span', { class: 'mgr-sub', text: [v.game, mins(v.seconds), v.plays + ' play' + (v.plays === 1 ? '' : 's'), 'last ' + ago(v.lastPlayed), v.avgViewers != null ? v.avgViewers + ' watching on average' : null, day(v.recorded)].filter(Boolean).join(' \u00b7 ') }),
            v.q && v.q.h ? el('span', { class: 'mgr-sub', text: qText(v.q) }) : null]), acts];
          if (can() && st.open === v.code) {
            var tIn = el('input', { type: 'text', value: v.title, 'aria-label': 'Title' });
            var gIn = gameBox(v.game);
            kids.push(el('div', { class: 'mgr-edit eldr-small' }, [tIn, gIn,
              btn('Save', function () { act({ act: 'info', code: v.code, title: tIn.value, game: gIn.value }, function () { return 'Saved.'; }); }),
              btn(v.hidden ? 'Show' : 'Hide', function () { act({ act: 'info', code: v.code, hidden: !v.hidden }, function () { return v.hidden ? 'Shown again.' : 'Hidden: it won\u2019t play or be offered.'; }); }, true)]
              .concat(/^twitch\//.test(v.path || '') ? fileBtns(v.path.slice(7), v.title, ['redownload', 'delete']) : [])));
            var mine = (d.loved || []).filter(function (mm) { return mm.code === v.code; });
            if (mine.length) kids.push(el('div', { class: 'eldr-small', style: { marginTop: '6px' } }, ['\u2665 Kept by viewers: '].concat(mine.map(function (mm, i) {
              return el('span', null, [i ? ' \u00b7 ' : '', mm.vod ? el('a', { href: mm.vod, target: '_blank', rel: 'noopener', text: mm.clock }) : mm.clock, ' (' + mm.people + ')']);
            }))));
          }
          body.appendChild(mgrRow(kids));
        });
        if (!body.childNodes.length) body.appendChild(empty(lib.length ? (st.needGame ? 'Every recording has a game.' : 'Nothing matches.') : 'The library is empty so far: recordings appear once they\u2019re saved and prepared.'));
      }
      search.oninput = rows; rows();
    }
    // 1.81.0 (30 Dec, Dave: "a drop down … start to type hunt and it lists relevant categories"): the game box asks
    // Twitch's categories as you type (the library's own games first); any name can still be typed
    var gameN = 0;
    function gameBox(value) {
      var id = 'eldr-games-' + (++gameN), list = el('datalist', { id: id });
      var box = el('input', { type: 'text', value: value || '', list: id, autocomplete: 'off', placeholder: 'Type to find the game\u2026', 'aria-label': 'Game' });
      var timer = null, asked = '';
      box.addEventListener('input', function () {
        clearTimeout(timer);
        var q = box.value.trim();
        if (q.length < 2 || q === asked) return;
        timer = setTimeout(function () {
          asked = q;
          call('GET', '/web/archive/dash/games?q=' + encodeURIComponent(q)).then(function (res) {
            if (!res.j || !res.j.ok || box.value.trim() !== q) return;
            list.innerHTML = '';
            (res.j.names || []).forEach(function (n) { list.appendChild(el('option', { value: n })); });
          }).catch(function () {});
        }, 300);
      });
      var wrap = el('span', { style: { display: 'contents' } }, [box, list]);
      Object.defineProperty(wrap, 'value', { get: function () { return box.value; } });
      return wrap;
    }
    // 1.80.0 (30 Dec): a picked next that's a series or a game, in words
    function tokLabel(d, tok) {
      var col = d.collections || {}, m = /^S(\d+)(?:\.(\d+))?$/.exec(tok || '');
      if (m) {
        var sr = (col.series || []).filter(function (x) { return String(x.id) === m[1]; })[0];
        return sr ? sr.name + (m[2] ? ', from part ' + m[2] : ', keep going (part ' + sr.next + ')') : tok;
      }
      if (/^G:/.test(tok || '')) return 'any ' + tok.slice(2) + ' stream';
      return tok;
    }
    // 1.80.0 (30 Dec, Dave: "choose playlists of specific games, or random… story time… from beginning or specific part"):
    // series are a game's recordings in the order they were streamed; viewers !unearth them; a block plays without a vote
    function drawSeries(d) {
      var col = d.collections || { series: [], games: [], empty: [] }, ctl = can();
      var made = {};
      (col.series || []).concat(col.empty || []).forEach(function (x) { if (x.game) made[x.game.toLowerCase()] = 1; });
      main.appendChild(el('div', { class: 'mgr-stats', style: { marginBottom: '14px' } }, [
        mgrStat('Series', (col.series || []).length, (col.series || []).reduce(function (t, x) { return t + x.parts.length; }, 0) + ' parts'),
        mgrStat('Games', (col.games || []).length, 'any of their streams'),
        mgrStat('Parts in a row', col.block || 3, 'then the vote returns'),
        d.run ? mgrStat('Playing a block', ((col.series || []).filter(function (x) { return x.id === d.run.s; })[0] || {}).name || 'a series', d.run.left + ' more after this', { cls: 'gold', small: true }) : null]));
      main.appendChild(sec('How it works', [el('p', { class: 'eldr-small', text: 'A series is a game\u2019s recordings in the order you streamed them: Part 1, 2, 3\u2026 New recordings of that game join at the end. Viewers type !unearth subnautica (where it stopped) or !unearth subnautica 4 (from part 4); any other game is !unearth hunt (one of its streams at random) or !unearth random. A series plays a few parts in a row without a vote, then the vote returns with \u201ckeep going\u201d as a choice.' })], { icon: 'series' }));
      // 1.85.0 (1 Jan 2027, Dave): scheduled shows: a series, a game, a recording or random on set days at a set time
      var shows = d.shows || [];
      var showRows = shows.map(function (x) {
        return mgrRow([el('b', { text: x.label }), el('span', { class: 'eldr-small eldr-muted', text: ' ' + x.days.replace(/,/g, ', ') + ' at ' + x.at + (x.parts ? ' \u00b7 ' + x.parts + ' in a row' : '') + (x.next ? ' \u00b7 next ' + day(x.next) : '') }),
          ctl ? btn('Remove', function () { if (window.confirm('Take \u201c' + x.label + '\u201d off the schedule?')) act({ act: 'show-remove', id: x.id }); }, true) : null]);
      });
      var showKids = [el('p', { class: 'eldr-small', text: 'A show plays on its days at its time (Swedish time): it starts when the recording playing then ends, and no vote opens before it. A series goes on where it stopped. Between shows the chat votes as usual; !schedule lists the shows in chat.' })].concat(showRows.length ? showRows : [el('p', { class: 'eldr-small eldr-muted', text: 'No shows yet.' })]);
      if (ctl) {
        var sWhat = el('input', { type: 'text', placeholder: 'subnautica, hunt, a code or random', 'aria-label': 'What the show plays' });
        var sDays = el('input', { type: 'text', placeholder: 'mon,thu \u00b7 weekdays \u00b7 weekend \u00b7 every day', 'aria-label': 'Which days' });
        var sAt = el('input', { type: 'time', value: '20:00', 'aria-label': 'What time' });
        var sParts = el('input', { type: 'number', min: '0', max: '20', placeholder: 'In a row', style: { width: '6em' }, 'aria-label': 'How many in a row (empty: a series\u2019 own block)' });
        var sLabel = el('input', { type: 'text', placeholder: 'Its name (optional)', 'aria-label': 'The show\u2019s name' });
        showKids.push(el('div', { class: 'mgr-edit eldr-small' }, [sWhat, sDays, sAt, sParts, sLabel, btn('Add the show', function () {
          if (!sWhat.value.trim() || !sDays.value.trim()) { say('Say what it plays and on which days.', true); return; }
          act({ act: 'show-add', what: sWhat.value.trim(), days: sDays.value.trim(), at: sAt.value, parts: sParts.value || 0, label: sLabel.value.trim() });
        })]));
      }
      main.appendChild(sec('Shows', showKids, { icon: 'clock' }));
      if (ctl) {
        var games = (col.games || []).filter(function (g) { return !made[g.game.toLowerCase()]; });
        var gSel = el('select', { 'aria-label': 'A game' }, [el('option', { value: '', text: 'A game\u2026' })].concat(games.map(function (g) { return el('option', { value: g.game, text: g.game + ' (' + g.count + ')' }); })));
        var nIn = el('input', { type: 'text', placeholder: 'Or a name (Story Time)', 'aria-label': 'A name for a series made by hand' });
        main.appendChild(sec('Make a series', [el('div', { class: 'mgr-edit eldr-small' }, [gSel, btn('Make it from the game', function () {
          if (!gSel.value) { say('Pick a game first.', true); return; }
          act({ act: 'series-save', game: gSel.value });
        }), nIn, btn('Make one by hand', function () {
          if (!nIn.value.trim()) { say('Give it a name first.', true); return; }
          act({ act: 'series-save', name: nIn.value.trim() });
        }, true)]), el('p', { class: 'eldr-small eldr-muted', text: 'By hand: add recordings of any game to it with their codes (a story-time series).' })], { icon: 'list' }));
      }
      (col.series || []).concat((col.empty || []).map(function (x) { return Object.assign({ parts: [], out: [], next: 0, empty: true }, x); })).forEach(function (sr) {
        var open = st.open === 'S' + sr.id;
        var head = [el('span', { class: 'mgr-grow' }, [el('strong', { text: sr.name }), ' ', el('code', { text: '!unearth ' + sr.word }),
          sr.playing ? mgrTag('playing', 'gold') : null,
          el('span', { class: 'mgr-sub', text: [sr.game ? 'from ' + sr.game : 'made by hand', sr.parts.length + ' part' + (sr.parts.length === 1 ? '' : 's'),
            sr.parts.length ? 'next: part ' + sr.next : 'no parts yet', 'plays ' + (sr.block || col.block || 3) + ' in a row'].join(' \u00b7 ') })]),
          el('span', { class: 'mgr-r' }, [ctl && sr.parts.length ? btn('Play next: part ' + sr.next, function () { act({ act: 'next', token: 'S' + sr.id }); }) : null,
            btn(open ? 'Close' : 'Open', function () { st.open = open ? '' : 'S' + sr.id; draw(); }, true)])];
        var kids = [mgrRow(head)];
        if (open) {
          if (ctl) {
            var nm = el('input', { type: 'text', value: sr.name, 'aria-label': 'Name' });
            var wd = el('input', { type: 'text', value: sr.word, 'aria-label': 'The word viewers type', style: { maxWidth: '10em' } });
            var bk = el('input', { type: 'number', min: '1', max: '20', value: sr.block || '', placeholder: String(col.block || 3), 'aria-label': 'Parts in a row', style: { maxWidth: '6em' } });
            kids.push(el('div', { class: 'mgr-edit eldr-small' }, ['Name', nm, 'Word', wd, 'Parts in a row', bk,
              btn('Save', function () { act({ act: 'series-save', id: sr.id, name: nm.value, word: wd.value, block: bk.value }); }),
              btn('Remove the series', function () { if (confirm('Remove the series ' + sr.name + '? Its recordings stay in the library.')) act({ act: 'series-delete', id: sr.id }); }, true)]));
            var add = el('input', { type: 'text', placeholder: 'A code', 'aria-label': 'Add a recording by its code', style: { maxWidth: '7em' } });
            kids.push(el('div', { class: 'mgr-edit eldr-small' }, ['Add a recording (any game)', add, btn('Add', function () { act({ act: 'part-save', id: sr.id, code: add.value.trim(), skip: false }); }, true)]));
          }
          sr.parts.forEach(function (p) {
            var row = [el('span', { class: 'mgr-grow' }, [el('strong', { text: 'Part ' + p.part + (p.name ? ': ' + p.name : '') }), ' ', el('code', { text: p.code }),
              p.part === sr.next ? mgrTag('next', 'gold') : null,
              el('span', { class: 'mgr-sub', text: [p.title, day(p.recorded), p.minutes + ' min'].join(' \u00b7 ') }),
              p.recap ? el('span', { class: 'mgr-sub', text: 'Previously: ' + p.recap }) : null]),
              ctl ? el('span', { class: 'mgr-r' }, [btn('Play from here', function () { act({ act: 'next', token: 'S' + sr.id + '.' + p.part }); }),
                btn(st.part === p.code ? 'Close' : 'Edit', function () { st.part = st.part === p.code ? '' : p.code; draw(); }, true)]) : null];
            if (ctl && st.part === p.code) {
              var pn = el('input', { type: 'text', value: p.name || '', placeholder: 'A name for the part', 'aria-label': 'The part\u2019s name' });
              var pr = el('input', { type: 'text', value: p.recap || '', placeholder: 'Previously: what happened before (on the title card)', 'aria-label': 'Previously', style: { minWidth: '22em' } });
              row.push(el('div', { class: 'mgr-edit eldr-small' }, [pn, pr, btn('Save', function () { act({ act: 'part-save', id: sr.id, code: p.code, name: pn.value, recap: pr.value }); }),
                btn('Take it out', function () { act({ act: 'part-save', id: sr.id, code: p.code, skip: true }); }, true)]));
            }
            kids.push(mgrRow(row));
          });
          (sr.out || []).forEach(function (o) {
            kids.push(mgrRow([el('span', { class: 'mgr-grow eldr-muted' }, ['Taken out: ' + o.title + ' ', el('code', { text: o.code })]),
              ctl ? el('span', { class: 'mgr-r' }, [btn('Put back', function () { act({ act: 'part-save', id: sr.id, code: o.code, skip: false }); }, true)]) : null]));
          });
          if (!sr.parts.length) kids.push(el('p', { class: 'eldr-small eldr-muted', text: sr.game ? 'No ready recordings of ' + sr.game + ' yet.' : 'Add recordings with their codes.' }));
        }
        main.appendChild(el('section', { class: 'mgr-panel', style: { marginTop: '14px' } }, kids));
      });
      if ((col.games || []).length) main.appendChild(sec('Games (any of their streams)', col.games.map(function (g) {
        return mgrRow([el('span', { class: 'mgr-grow' }, [el('strong', { text: g.game }), ' ', el('code', { text: '!unearth ' + g.word }), el('span', { class: 'mgr-sub', text: g.count + ' recording' + (g.count === 1 ? '' : 's') })]),
          ctl ? el('span', { class: 'mgr-r' }, [btn('Play one next', function () { act({ act: 'next', token: 'G:' + g.game }); }, true)]) : null]);
      }), { icon: 'library' }));
    }
    function drawPlayer(d) {
      var p = d.player || {}, now = p.now || {}, disk = p.disk || {}, set = p.settings || {};
      main.appendChild(el('div', { class: 'mgr-stats', style: { marginBottom: '14px' } }, [
        mgrStat('Last heard from', d.playerAgo == null ? 'not yet' : d.playerAgo + ' s ago', null, { cls: d.playerAgo == null || d.playerAgo > 300 ? 'warn' : '' }),
        mgrStat('Mode', p.dry ? 'Dry run' : 'Live', p.dry ? 'prepares and saves, sends nothing' : 'to Twitch' + (p.youtube ? ' and YouTube' : '')),
        mgrStat('Prepared copies', (disk.readyUsedGb == null ? '?' : disk.readyUsedGb) + ' GB', disk.capGb ? 'of ' + disk.capGb + ' GB allowed' : null),
        mgrStat('Free (copies)', (disk.readyFreeGb == null ? '?' : disk.readyFreeGb) + ' GB', null, { cls: disk.floorGb && disk.readyFreeGb < disk.floorGb ? 'warn' : '' }),
        mgrStat('Free (downloads)', (disk.vodsFreeGb == null ? '?' : disk.vodsFreeGb) + ' GB', 'alert under ' + disk.floorGb + ' GB', { cls: disk.floorGb && disk.vodsFreeGb < disk.floorGb ? 'warn' : '' })]));
      var broken = d.broken || [];             // 1.83.0 (30 Dec): every broken Twitch video downloaded again in one go
      if (broken.length && can()) main.appendChild(sec('Broken videos (' + broken.length + ')', [el('p', { class: 'eldr-small eldr-muted', text: broken.map(function (b) { return b.vid; }).join(', ') }),
        el('div', { class: 'mgr-tiles' }, [mgrTile('download', 'Download again: all broken (' + broken.length + ')', function () { act({ act: 'vod-redownload-broken' }, function (r) { return r.said || 'Asked.'; }); }, { sub: 'the player starts within a minute' })])], { icon: 'download' }));
      var counts = p.vodCounts || {};
      var VOD = { prepared: 'ok', downloaded: 'gold', failed: 'bad', held: 'warn', recording: 'gold', deleted: 'bad', gone: 'bad' };
      var left = el('div', { class: 'mgr-col' }, [
        workPanel(d),
        sec('The player', [grid([
          ['Mode', p.dry ? 'Dry run (prepares and saves, sends nothing)' : 'Live to Twitch' + (p.youtube ? ' and YouTube' : '')],
          ['Sources', (p.sources || []).join(', ')],
          ['Playing', now.playing ? now.title + ' (' + now.playing + ')' : '\u2013'],
          ['Downloading', now.downloading || '\u2013'],
          // 1.87.0: the helper's encode too (komodo's own field was empty while the helper did the work)
          ['Preparing', p.work ? ((p.work.encoding || []).map(function (e) { return (e.title || e.rel) + ' (' + (e.by === 'helper' ? 'the helper' : 'komodo') + ', ' + Math.round(e.pct || 0) + ' %)'; }).join(' \u00b7 ') || 'nothing')
            : now.preparing || ((p.helper || {}).preparing ? p.helper.preparing + ' (the helper)' : '\u2013')],
          ['Quality', set.quality || ''],
          ['Twitch VODs', 'checked every ' + set.vodEveryH + ' h' + (set.vodSince ? ' \u00b7 from ' + day(set.vodSince).split(',')[0] : '') + ((set.highlightDays || []).length ? ' \u00b7 highlights from ' + set.highlightDays.join(', ') + (set.highlightGame ? ' (' + set.highlightGame + ')' : '') : '') + ' \u00b7 Twitch keeps ' + set.twitchDays + ' days']]),
          el('p', { class: 'eldr-small eldr-muted', text: 'These are the player\u2019s own settings (.env on komodo); change them there and run update.sh --force.' })], { icon: 'player' }),
        sec('Twitch videos', [el('p', { class: 'eldr-small', text: Object.keys(counts).map(function (k) { return counts[k] + ' ' + k; }).join(' \u00b7 ') || 'None looked at yet.' })].concat((p.vods || []).map(function (v) {
          return mgrRow([el('span', { class: 'mgr-grow' }, [el('strong', { text: v.title || v.id }), el('span', { class: 'mgr-sub', text: (v.kind === 'highlight' ? 'highlight \u00b7 ' : '') + day(v.start) + (v.err ? ' \u00b7 ' + v.err : '') })]),
            el('span', { class: 'mgr-r' }, [mgrTag(v.status, VOD[v.status] || '')].concat(fileBtns(v.id, v.title || v.id,
              /^(downloaded|prepared|failed)$/.test(v.status) ? ['redownload', 'delete'] : /^(listed|not wanted|held|gone)$/.test(v.status) ? ['delete'] : [])))]);
        })), { icon: 'download' }),
        (d.fileOps || []).length ? sec('Asked from here', d.fileOps.map(function (o) {
          return mgrRow([el('span', { class: 'mgr-grow' }, [el('strong', { text: { delete: 'Delete', redownload: 'Download again', retry: 'Look again' }[o.op] || o.op }), ' ' + (o.title || o.vid),
            el('span', { class: 'mgr-sub', text: o.by + (o.answer ? ' \u00b7 ' + o.answer : '') })]), el('span', { class: 'mgr-r' }, [mgrTag(o.done ? 'done' : o.taken ? 'working' : 'waiting for the player', o.done ? 'ok' : 'warn')])]);
        }), { icon: 'history' }) : null]);
      var hp = p.helper || {}, tg = p.target || {}, lib2 = d.library || [], by = {}, made = 0, tgtH = tg.h || 0;
      lib2.forEach(function (v) { if (!v.hidden && v.q && v.q.h) by[v.q.h] = (by[v.q.h] || 0) + 1; if (v.q && v.q.by === 'helper' && v.q.prepared > Date.now() / 1000 - 86400) made++; });
      var waitN = lib2.filter(function (v) { return qWaiting(v, tgtH); }).length;
      var qPanel = sec('Copies and the helper', [grid([
        ['Made at', tgtH ? tgtH + 'p' + (tg.fps || '') + ' \u00b7 ' + ((tg.kbps || 0) / 1000).toFixed(1) + ' Mbit/s' : '\u2013'],
        ['Copies by size', Object.keys(by).sort(function (a, b) { return b - a; }).map(function (h) { return h + 'p: ' + by[h]; }).join(' \u00b7 ') || 'not reported yet'],
        ['Waiting for ' + (tgtH || '?') + 'p', String(waitN)],
        ['Quick Sync helper', !Object.keys(hp).length ? 'not used (komodo prepares)' : hp.alive ? (hp.enc ? hp.enc + ' \u00b7 ' : '') + (hp.preparing ? 'preparing ' + hp.preparing : 'waiting for work') + ' \u00b7 sees ' + hp.sees + ' \u00b7 heard ' + ago(hp.at) : 'quiet since ' + ago(hp.at) + ' (komodo prepares meanwhile)'],
        ['Made by the helper today', String(made)]])], { icon: 'disk' });
      main.appendChild(el('div', { class: 'mgr-grid' }, [left, el('div', { class: 'mgr-col' }, [qPanel, alertList(d, 'Needs you')])]));
    }
    function drawStats(d) {
      var ws = d.weeks || [], t = d.today || {}, cur = ws[0] || {}, last = ws[1] || {};
      main.appendChild(mgrPanel('The last 24 hours', [el('div', { class: 'mgr-stats' }, [
        mgrStat('Viewers', t.avgViewers, 'on average'), mgrStat('Peak', t.peak), mgrStat('Hours watched', t.hoursWatched, 'over ' + t.hoursLive + ' live'),
        mgrStat('Chat', t.messages, 'messages from ' + t.chatters + ' people'), mgrStat('Unearthed', t.unearths), mgrStat('Votes', t.votes)])], { icon: 'stats' }));
      var hours = (last.byHour && last.byHour.length ? last : cur).byHour || [];
      var top = (d.library || []).filter(function (v) { return v.avgViewers != null && v.watchedHours >= 0.25; }).sort(function (a, b) { return b.avgViewers - a.avgViewers; }).slice(0, 10);
      main.appendChild(el('div', { class: 'mgr-grid' }, [el('div', { class: 'mgr-col' }, [
        sec('Viewers by hour (Stockholm, ' + ((last.byHour && last.byHour.length) ? 'last week' : 'this week') + ')',
          [hours.length ? bars(hours.map(function (h) { return { k: (h.hour < 10 ? '0' : '') + h.hour + ':00', v: h.avg }; }), 'Average viewers by hour') : empty('Not enough yet.')], { icon: 'clock' }),
        sec('Week by week', [bars(ws.slice().reverse().map(function (w) { return { k: w.week.replace(/^\d{4}-/, ''), v: w.avgViewers }; }), 'Average viewers per week'),
          grid([['Week', 'Viewers', 'Hours watched', 'Chat', 'Followers', 'Unearthed']].concat(ws.map(function (w) {
            return [w.week + (w.current ? ' (so far)' : ''), w.avgViewers + ' (peak ' + w.peak + ')', String(w.hoursWatched), w.messages + ' / ' + w.chatters + ' people', w.followers == null ? '\u2013' : w.followers + (w.newFollowers != null ? ' (' + (w.newFollowers >= 0 ? '+' : '') + w.newFollowers + ')' : ''), String(w.unearths)];
          })))], { icon: 'stats' })]),
        el('div', { class: 'mgr-col' }, [sec('What holds viewers', top.length ? [bars(top.map(function (v) { return { k: v.code, v: v.avgViewers }; }), 'Average viewers per recording')].concat(top.map(function (v) {
          return mgrRow([el('code', { text: v.code }), el('span', { class: 'mgr-grow', text: v.title }), el('span', { class: 'mgr-r eldr-small eldr-muted', text: v.watchedHours + ' h aired' })]);
        })) : [empty('Not enough yet.')], { icon: 'eye' })])]));
    }
    function drawMod(d) {
      var w = (d.weeks || [])[0] || {}, mo = w.moderation || {};
      main.appendChild(mgrPanel('This week', [el('div', { class: 'mgr-stats' }, [
        mgrStat('Timeouts', mo.timeouts), mgrStat('Bans', mo.bans, mo.bansCopied + ' from Eldritzh\u2019s ban list'), mgrStat('Removed', mo.removed, mo.firstTimers + ' first messages'), mgrStat('Held by AutoMod', mo.held)]),
        el('p', { class: 'eldr-small eldr-muted', style: { marginTop: '10px' }, html: 'Undo, timeouts and AutoMod\u2019s Allow/Deny are on the Discord mod log\u2019s posts and the <a href="/pages/moderation">Moderation page</a>.' })], { icon: 'mod' }));
      main.appendChild(sec('Lately in the Archive\u2019s chat', (d.mod || []).length ? d.mod.map(function (e) {
        return mgrRow([el('span', { class: 'mgr-grow' }, [mgrTag(e.kind, /ban/.test(e.kind) ? 'bad' : 'warn'), ' ', el('strong', { text: e.user || '' }), ' \u00b7 ' + (e.by_ || '') + (e.reason_text ? ' \u00b7 ' + e.reason_text : ''),
          e.text ? el('span', { class: 'mgr-sub', text: '\u201c' + e.text + '\u201d' }) : null]), el('span', { class: 'mgr-r eldr-small eldr-muted', text: day(e.at) })]);
      }) : [empty('Nothing yet.')], { icon: 'history' }));
    }
    // 1.88.0 (1 Jan 2027, Dave: "only me as admin can see the restart, and very sensitive buttons and options"): the
    // Services panel (restart the player, the helper, Moments, the forge; update) is Eldritzh's alone, and so are the
    // settings marked owner (the mode, the dry and test runs, the copies' size and bitrate, low power).
    var SVC = { 'restart-archive': ['Restart the player', 'its own encode starts over; it plays on within a minute'], 'restart-helper': ['Restart the helper', 'its encode starts over'],
      'restart-moments': ['Restart Moments', ''], 'restart-forge': ['Restart the forge', 'back in about 20 s'], 'restart-all': ['Restart everything', 'player, Moments, helper, forge'],
      check: ['Check for an update', ''], update: ['Update', 'pulls and rebuilds if something changed'], force: ['Rebuild anyway', 'the forge restarts'] };
    function servicesPanel(d) {
      var sv = d.services;
      if (!sv || !owner()) return null;
      var last = sv.last, lines = sv.lines || [];
      var tiles = (sv.modes || []).map(function (mo) {
        var t = SVC[mo] || [mo, ''];
        return mgrTile(mo.indexOf('restart') === 0 ? 'history' : 'download', t[0], function () {
          if (window.confirm(t[0] + '?' + (t[1] ? ' (' + t[1] + ')' : ''))) act({ act: 'service', mode: mo });
        }, { sub: t[1] });
      });
      return sec('Services', [sv.can ? el('div', { class: 'mgr-tiles' }, tiles) : el('p', { class: 'eldr-muted', text: 'Not now: the forge\u2019s Discord bot isn\u2019t connected.' }),
        last ? el('p', { class: 'eldr-small eldr-muted', style: { marginTop: '10px' }, text: 'Last: ' + (SVC[last.mode] ? SVC[last.mode][0] : last.mode) + ' \u00b7 ' + (last.state === 'done' ? (last.ok ? 'done' : 'failed') : (last.phase || last.state)) + (last.ended ? ' \u00b7 ' + ago(last.ended) : last.at ? ' \u00b7 asked ' + ago(last.at) : '') }) : null,
        lines.length ? el('pre', { class: 'eldr-small', style: { whiteSpace: 'pre-wrap', margin: '6px 0 0', opacity: '.8' }, text: lines.join('\n') }) : null,
        el('p', { class: 'eldr-small eldr-muted', text: 'Run on komodo by the update runner; the outcome also comes by DM. Only you see this.' })], { icon: 'history', meta: mgrTag('Eldritzh only', 'gold') });
    }
    function drawSettings(d) {
      var groups = {}, cols = el('div', { class: 'mgr-cols' });
      var sp = servicesPanel(d);
      if (sp) main.appendChild(el('div', { style: { marginBottom: '14px' } }, [sp]));
      (d.settings || []).forEach(function (x) { (groups[x.group] = groups[x.group] || []).push(x); });
      Object.keys(groups).forEach(function (g) {
        cols.appendChild(sec(g, groups[g].map(function (x) {
          var input, may = can() && (!x.owner || owner());
          if (x.kind === 'bool') input = el('input', { type: 'checkbox', checked: x.value ? 'checked' : null, 'aria-label': x.label, disabled: may ? null : 'disabled' });
          else if (x.choices) input = el('select', { 'aria-label': x.label, disabled: may ? null : 'disabled' }, x.choices.map(function (c) { return el('option', { value: String(c), text: String(c), selected: c === x.value ? 'selected' : null }); }));
          else input = el('input', { type: 'number', value: String(x.value), min: String(x.min), max: String(x.max), step: x.kind === 'hours' ? '0.5' : '1', 'aria-label': x.label, style: { width: '7em' }, disabled: may ? null : 'disabled' });
          var changed = x.value !== x.default;
          return mgrRow([el('label', { class: 'mgr-grow' }, [el('span', { text: x.label + ' ' }),
            el('span', { class: 'mgr-sub', text: (changed ? 'Changed here' + (x.changedBy ? ' by ' + x.changedBy : '') + (x.changedAt ? ', ' + day(x.changedAt) : '') + ' (.env says ' + x.default + ')' : 'As in .env') + (x.owner && !owner() ? ' \u00b7 Eldritzh only' : '') })]),
            el('span', { class: 'mgr-r' }, [input,
              may ? btn('Save', function () { act({ act: 'set', key: x.key, value: x.kind === 'bool' ? input.checked : input.value }, function () { return x.label + ': saved.'; }); }) : null,
              may && changed ? btn('Back to ' + x.default, function () { act({ act: 'reset', key: x.key }, function () { return x.label + ': back to the .env value.'; }); }, true) : null])], changed ? '' : '');
        }), { icon: 'settings', meta: groups[g].some(function (x) { return x.value !== x.default; }) ? mgrTag('changed here', 'gold') : '' }));
      });
      main.appendChild(cols);
      main.appendChild(el('p', { class: 'eldr-small eldr-muted', style: { marginTop: '14px' }, text: 'Changes work at once and are kept across restarts. Followers-only, the chat delay and AutoMod are set on Twitch within a minute. A change to the copies\u2019 size or bitrate makes every copy again (a bitrate change keeps the old ones playing meanwhile).' }));
    }
    function drawAccess(d) {
      var login = el('input', { type: 'text', placeholder: 'Twitch name', 'aria-label': 'Twitch name' });
      var lvl = el('select', { 'aria-label': 'What they can do' }, [el('option', { value: 'view', text: 'View: sees everything' }), el('option', { value: 'control', text: 'Control: also skips, pauses, edits and changes settings' })]);
      main.appendChild(sec('Who gets in', [
        el('p', { class: 'eldr-small eldr-muted', text: 'You always have everything. Others sign in on the site with their Twitch (or an account linked to it).' }),
        el('p', { class: 'eldr-small eldr-muted', text: d.modsLevel && d.modsLevel !== 'off' ? 'Your mods get in by themselves when they sign in (the Discord staff role on a linked account, or a mod in your chat): ' + (d.modsLevel === 'control' ? 'control' : 'view') + '. The Services, the mode, the dry and test runs and the copies stay yours alone. (ARCHIVE_DASH_MODS on the forge: control, view or off.)' : 'Mods only get in when named here (ARCHIVE_DASH_MODS=off on the forge).' })].concat(
        (d.access || []).length ? (d.access || []).map(function (a) {
          return mgrRow([el('strong', { class: 'mgr-grow', text: a.login }), mgrTag(a.level === 'control' ? 'Control' : 'View', a.level === 'control' ? 'gold' : ''), el('span', { class: 'mgr-r' }, [
            btn(a.level === 'control' ? 'Make view only' : 'Give control', function () { act({ act: 'access', login: a.login, level: a.level === 'control' ? 'view' : 'control' }, function () { return 'Changed.'; }); }, true),
            btn('Remove', function () { act({ act: 'access', login: a.login, level: 'none' }, function () { return a.login + ' removed.'; }); }, true)])]);
        }) : [el('p', { class: 'eldr-muted', text: 'Only you, so far.' })]).concat([
        el('div', { class: 'mgr-edit' }, [login, lvl, btn('Add', function () { act({ act: 'access', login: login.value, level: lvl.value }, function () { return login.value + ' added.'; }); })])]), { icon: 'access' }));
    }
    function draw() {
      var d = st.data;
      if (!d) return;
      m.views(d.level === 'owner' ? TABS : TABS.slice(0, -1));
      if (st.tab === 'access' && d.level !== 'owner') { st.tab = 'now'; m.view = 'now'; m.views(TABS.slice(0, -1)); }
      status(d);
      main.innerHTML = '';
      var isNow = st.tab === 'now';
      nowWrap.style.display = isNow ? '' : 'none';
      main.style.display = isNow ? 'none' : '';
      if (isNow) { channel(d); drawNow(d); return; }
      ({ library: drawLibrary, series: drawSeries, player: drawPlayer, stats: drawStats, mod: drawMod, settings: drawSettings, access: drawAccess }[st.tab] || drawLibrary)(d);
    }
    function load() {
      return call('GET', '/web/archive/dash').then(function (res) {
        if (!res.j.ok) { box.innerHTML = ''; box.appendChild(empty(res.j.error || 'The dashboard can\u2019t be read right now.')); return; }
        var keep = st.tab !== 'now' && document.activeElement && main.contains(document.activeElement) && /INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName);
        st.data = res.j;
        if (keep) status(res.j); else draw();
      }).catch(function () { say('The forge can\u2019t be reached right now.', true); });
    }
    load();
    if (st.timer) clearInterval(st.timer);
    st.timer = setInterval(function () { if (document.visibilityState !== 'hidden' && (st.tab === 'now' || st.tab === 'player')) load(); }, 60000);
    return out;
  }

  function archivePage(ctx) {
    var api = ctx.site && ctx.site.staffApi ? String(ctx.site.staffApi).replace(/\/+$/, '') : '';
    var chan = (ctx.site && ctx.site.archiveChannel) || 'eldritzharchive';
    var out = [head(ctx.opts, 'The Archive', 'Every night kept', 'Eldritzh\u2019s past streams, day and night on twitch.tv/' + chan + '. You choose what plays: vote for the next one, or unearth one from the library below.')];
    var now = el('section', { class: 'eldr-card' }, [el('p', { class: 'eldr-muted', text: 'Loading\u2026' })]);
    var how = el('section', { class: 'eldr-card' }, [el('h2', { text: 'How to choose' }), el('ul', null, [
      el('li', { html: 'In the Archive\u2019s chat, type <b>1</b>, <b>2</b> or <b>3</b> to vote for what plays next. In Discord, <code>/archive</code> has the same vote as buttons.' }),
      el('li', { html: '<code>!unearth CODE</code> in the Archive\u2019s chat (or <code>/unearth</code> in Discord) puts a recording from the library into the next vote. It costs Madness, one at a time each.' }),
      el('li', { html: 'A series plays in order: <code>!unearth subnautica</code> picks up where it stopped, <code>!unearth subnautica 4</code> starts at part 4. A few parts play in a row, then the vote returns with \u201ckeep going\u201d. <code>!unearth hunt</code> brings any stream of that game, <code>!unearth random</code> anything.' }),
      el('li', { html: '<code>!fav</code> in the Archive\u2019s chat (or \u2665 This moment, here and in Discord) keeps the moment playing as a favourite. Add a few words if you like: <code>!fav the jump scare</code>.' }),
      el('li', { text: 'A recording that played in the last three days waits its turn, and the ones nobody has seen for a while come up more often (and loved ones a little more).' }),
      el('li', { text: 'While Eldritzh is live on his own channel, the Archive rests.' })])]);
    var search = el('input', { class: 'eldr-search', type: 'search', placeholder: 'Find a recording, a game or a code\u2026', 'aria-label': 'Find a recording' });
    var series = el('section', { class: 'eldr-card', style: { display: 'none' } });   // 1.80.0 (30 Dec): series and games
    var lovedBox = el('section', { class: 'eldr-card', style: { display: 'none' } });  // 1.81.0 (30 Dec): loved moments, yours
    var list = el('section', { class: 'eldr-card' }, [el('h2', { text: 'The library' }), search]);
    var body = el('div');
    list.appendChild(body);
    out.push(now, how, lovedBox, series, list);
    if (!api) { now.innerHTML = ''; now.appendChild(empty('The Archive can\u2019t be read right now.')); return out; }
    // 1.72.0 (28 Dec, phase 1b): signed in, vote and unearth from here
    var key = stored(RIFT_KEY) || '', signed = key.indexOf('sas_') === 0;
    var note = el('p', { class: 'eldr-note', style: 'display:none' });
    function say(t, bad) { note.textContent = t; note.style.display = t ? '' : 'none'; note.style.borderColor = bad ? 'rgba(200,80,70,.7)' : ''; }
    function post(path, body) {
      return fetch(api + path, { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Rift-Key': key }, body: JSON.stringify(body), cache: 'no-store', credentials: 'omit' })
        .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { status: r.status, j: j || {} }; }); });
    }
    function load() {
      return fetch(api + '/web/archive', { cache: 'no-store', credentials: 'omit' }).then(function (r) { return r.json(); }).then(function (o) {
        if (!o || !o.ok) { now.innerHTML = ''; now.appendChild(empty(o && o.resting ? 'The Archive is resting for now.' : 'The Archive can\u2019t be read right now.')); return; }
        draw(o);
      }).catch(function () { now.innerHTML = ''; now.appendChild(empty('The Archive can\u2019t be read right now.')); });
    }
    function act(path, body, done) {
      if (!signed) { say('Sign in at the top (Twitch, YouTube or Discord) to vote and unearth from here.', true); return; }
      post(path, body).then(function (res) {
        if (res.status === 401) { say('Your sign-in ran out. Sign in again at the top.', true); return; }
        if (!res.j.ok) { say(res.j.error || 'That didn\u2019t work.', true); return; }
        say(done(res.j)); load();
      }).catch(function () { say('The forge can\u2019t be reached right now.', true); });
    }
    function unearthSaid(j) { return 'You unearthed ' + j.title + (j.cost ? ' (-' + num(j.cost) + ' Madness' + (j.later ? ', ' + j.later : '') + ')' : '') + '. ' + (j.soon ? 'It\u2019s in the next vote.' : 'It\u2019s #' + j.place + ' in line for a vote.'); }
    // 1.81.0 (30 Dec): the moments several people kept, and your own favourites (signed in)
    var mineFavs = null;
    function drawLoved(loved) {
      lovedBox.innerHTML = '';
      var kids = [];
      if (loved.length) {
        kids.push(el('h2', { text: 'Loved moments' }));
        kids.push(el('ul', { class: 'eldr-small' }, loved.map(function (m) {
          return el('li', { style: { margin: '4px 0' } }, [el('strong', { text: m.clock }), ' in ', el('strong', { text: m.title }), ' ', el('code', { text: m.code }),
            el('span', { class: 'eldr-muted', text: ' \u00b7 ' + m.people + ' people' + (m.notes && m.notes.length ? ' \u00b7 \u201c' + m.notes[0] + '\u201d' : '') })]);
        })));
      }
      if (signed && mineFavs && mineFavs.length) {
        kids.push(el('h2', { text: 'Your favourites' }));
        mineFavs.forEach(function (f) {
          kids.push(el('div', { style: { borderTop: '1px solid var(--line)', padding: '8px 0' } }, [
            el('div', { class: 'eldr-row' }, [el('span', null, [el('strong', { text: f.title }), ' ', el('code', { text: f.code }), f.game ? el('span', { class: 'eldr-muted eldr-small', text: ' \u00b7 ' + f.game }) : null]),
              f.ready ? el('button', { class: 'eldr-chip', type: 'button', text: 'Unearth', onclick: function () { act('/web/archive/unearth', { code: f.code }, unearthSaid); } }) : null]),
            el('div', { class: 'eldr-small', style: { display: 'flex', gap: '6px', flexWrap: 'wrap', marginTop: '4px' } }, f.moments.map(function (m) {
              return el('span', { class: 'eldr-badge' }, ['\u2665 ' + m.clock + (m.note ? ' \u00b7 ' + m.note : '') + ' ',
                el('button', { type: 'button', text: '\u00d7', 'aria-label': 'Forget this moment', style: { background: 'none', border: '0', color: 'inherit', cursor: 'pointer' },
                  onclick: function () { act('/web/archive/unfav', { id: m.id }, function () { return 'Forgotten.'; }); } })]);
            }))]));
        });
      }
      lovedBox.style.display = kids.length ? '' : 'none';
      kids.forEach(function (k) { lovedBox.appendChild(k); });
    }
    function loadMine() {
      if (!signed) return;
      post('/web/archive/mine', {}).then(function (res) { if (res.j && res.j.ok) { mineFavs = res.j.favs || []; if (lastO) drawLoved(lastO.loved || []); } }).catch(function () {});
    }
    var lastO = null;
    // 1.80.0 (30 Dec): series in the order they were streamed, from where they stopped or from a part; games; random
    var openS = {};
    function drawSeries(col) {
      series.innerHTML = '';
      var ss = col.series || [], gs = col.games || [];
      if (!ss.length && !gs.length) { series.style.display = 'none'; return; }
      series.style.display = '';
      series.appendChild(el('h2', { text: 'Series and games' }));
      ss.forEach(function (sr) {
        var n = sr.parts.length, nx = sr.parts[sr.next - 1] || {};
        var parts = el('ol', { class: 'eldr-small', style: { display: openS[sr.id] ? '' : 'none', margin: '8px 0 0' } }, sr.parts.map(function (p) {
          return el('li', { style: { margin: '4px 0' } }, [el('strong', { text: p.name || p.title }), ' ', el('code', { text: p.code }),
            el('span', { class: 'eldr-muted', text: ' \u00b7 ' + day(p.recorded * 1000) + ' \u00b7 ' + Math.floor(p.minutes / 60) + ' h ' + (p.minutes % 60) + ' min' }), ' ',
            el('button', { class: 'eldr-chip', type: 'button', text: 'From here', onclick: function () { act('/web/archive/unearth', { code: sr.word + ' ' + p.part }, unearthSaid); } })]);
        }));
        series.appendChild(el('div', { class: 'eldr-row', style: { alignItems: 'flex-start', borderTop: '1px solid var(--line)', padding: '10px 0' } }, [
          el('div', { style: { flex: '1' } }, [el('strong', { text: sr.name }), ' ', el('code', { text: '!unearth ' + sr.word }),
            el('div', { class: 'eldr-small eldr-muted', text: n + ' part' + (n === 1 ? '' : 's') + ' \u00b7 ' + (sr.playing ? 'playing now' : sr.next > 1 ? 'next: part ' + sr.next + (nx.name ? ' (' + nx.name + ')' : '') : 'starts at part 1') + ' \u00b7 ' + sr.block + ' in a row' }),
            mgrBar(n ? 100 * (sr.next - 1) / n : 0, true), parts]),
          el('div', { style: { display: 'flex', gap: '6px', flexWrap: 'wrap', justifyContent: 'flex-end' } }, [
            el('button', { class: 'eldr-chip', type: 'button', text: sr.next > 1 ? 'Keep going' : 'Start it', onclick: function () { act('/web/archive/unearth', { code: sr.word }, unearthSaid); } }),
            el('button', { class: 'eldr-chip', type: 'button', text: openS[sr.id] ? 'Hide the parts' : 'The parts', onclick: function () { openS[sr.id] = !openS[sr.id]; drawSeries(col); } })])]));
      });
      if (gs.length) series.appendChild(el('div', { style: { borderTop: ss.length ? '1px solid var(--line)' : '', paddingTop: '10px' } }, [
        el('p', { class: 'eldr-small eldr-muted', text: 'Any stream of a game, or anything at all:' }),
        el('div', { style: { display: 'flex', gap: '6px', flexWrap: 'wrap' } }, gs.map(function (g) {
          return el('button', { class: 'eldr-chip', type: 'button', text: g.game + ' (' + g.count + ')', title: '!unearth ' + g.word, onclick: function () { act('/web/archive/unearth', { code: g.word }, unearthSaid); } });
        }).concat([el('button', { class: 'eldr-chip', type: 'button', text: 'Random', onclick: function () { act('/web/archive/unearth', { code: 'random' }, unearthSaid); } })]))]));
    }
    function draw(o) {
      lastO = o; loadMine();
      now.innerHTML = '';
      if (o.resting === 'live') now.appendChild(el('p', { html: 'The Archive rests while <a href="https://www.twitch.tv/eldritzh">Eldritzh is live</a>.' }));
      var ns = o.now && o.now.series;
      if (o.now) now.appendChild(el('p', null, ['Playing now: ', el('strong', { text: ns ? ns.name + ', part ' + ns.part + ' of ' + ns.of + (ns.partName ? ': ' + ns.partName : '') : o.now.title }), ' ', el('code', { text: o.now.code }),
        o.now.game && !ns ? el('span', { class: 'eldr-muted', text: ' \u00b7 ' + o.now.game }) : null,
        ns && ns.follows ? el('span', { class: 'eldr-muted', text: ' \u00b7 part ' + ns.follows + ' follows (no vote between parts)' }) : null]));
      if (o.vote && o.vote.choices && o.vote.choices.length) {
        now.appendChild(el('h2', { text: 'Next up: you choose' }));
        now.appendChild(el('ol', null, o.vote.choices.map(function (c) {
          return el('li', null, [el('strong', { text: c.title }), ' ', c.kind ? (c.word ? el('code', { text: '!unearth ' + c.word }) : null) : el('code', { text: c.code }),
            el('span', { class: 'eldr-muted', text: ' \u00b7 ' + c.votes + ' vote' + (c.votes === 1 ? '' : 's') + (c.by ? ' \u00b7 unearthed by ' + c.by : '') }), ' ',
            el('button', { class: 'eldr-chip', type: 'button', text: 'Vote', onclick: function () { act('/web/archive/vote', { n: c.n }, function (j) { return 'Your vote: ' + j.title + '. You can change it until the recording ends.'; }); } })]);
        })));
      }
      if (o.waiting && o.waiting.length) now.appendChild(el('p', { class: 'eldr-small eldr-muted', text: 'Unearthed for the votes after: ' + o.waiting.map(function (w) { return (w.code.length === 4 ? w.code : w.title || w.code) + (w.by ? ' (' + w.by + ')' : ''); }).join(', ') }));
      now.appendChild(el('p', null, [el('a', { class: 'eldr-chip', href: 'https://www.twitch.tv/' + chan, text: 'Watch the Archive' }),
        /^https:\/\//.test(o.youtube || '') ? el('a', { class: 'eldr-chip', href: o.youtube, text: 'Watch on YouTube', style: { marginLeft: '6px' } }) : null]));   // 1.72.1: when the YouTube copy is on
      if (o.now && !o.resting) {                // 1.81.0: ♥ the moment playing
        var favNote = el('input', { type: 'text', maxlength: '80', placeholder: 'A few words (if you like)', 'aria-label': 'A few words about the moment', style: { maxWidth: '16em' } });
        now.appendChild(el('p', { style: { display: 'flex', gap: '6px', flexWrap: 'wrap', alignItems: 'center' } }, [
          el('button', { class: 'eldr-chip', type: 'button', text: '\u2665 This moment', onclick: function () {
            act('/web/archive/fav', { note: favNote.value }, function (j) { favNote.value = ''; return '\u2665 Kept ' + j.clock + ' of ' + j.title + '. It\u2019s in your favourites below.'; });
          } }), favNote]));
      }
      now.appendChild(note);
      drawLoved(o.loved || []);
      drawSeries(o.collections || {});
      var lib = o.library || [];
      function rows() {
        var q = (search.value || '').trim().toLowerCase();
        var shown = lib.filter(function (v) { return !q || (v.title + ' ' + v.game + ' ' + v.code).toLowerCase().indexOf(q) >= 0; });
        body.innerHTML = '';
        if (!lib.length) { body.appendChild(empty('The library is being filled. Recordings appear here once they\u2019re ready.')); return; }
        if (!shown.length) { body.appendChild(empty('Nothing by that name.')); return; }
        var t = el('table', { class: 'stack eldr-archive' }, [el('thead', null, el('tr', null, ['Code', 'Recording', 'Game', 'Length', 'Played', ''].map(function (h) { return el('th', { text: h }); })))]);
        var tb = el('tbody');
        shown.forEach(function (v) {
          var played = v.cooling ? 'rests until ' + day(v.free * 1000) : v.plays ? v.plays + '\u00d7, last ' + day(v.lastPlayed * 1000) : 'never yet';
          tb.appendChild(el('tr', null, [el('td', null, el('code', { text: v.code })), el('td', { text: v.title + (v.recorded ? ' \u00b7 ' + day(v.recorded * 1000) : '') }),
            el('td', { text: v.game || '\u2014' }), el('td', { text: Math.floor(v.minutes / 60) + ' h ' + (v.minutes % 60) + ' min' }), el('td', { text: played }),
            el('td', null, v.cooling || (o.now && o.now.code === v.code) ? null : el('button', { class: 'eldr-chip', type: 'button', text: 'Unearth', onclick: function () {
              act('/web/archive/unearth', { code: v.code }, function (j) { return 'You unearthed ' + j.title + (j.cost ? ' (-' + num(j.cost) + ' Madness' + (j.later ? ', ' + j.later : '') + ')' : '') + '. ' + (j.soon ? 'It\u2019s in the next vote.' : 'It\u2019s #' + j.place + ' in line for a vote.'); });
            } }))]));
        });
        t.appendChild(tb); body.appendChild(t);
        body.appendChild(el('p', { class: 'eldr-small eldr-muted', text: shown.length + ' of ' + lib.length + ' recordings' }));
      }
      search.oninput = rows;
      rows();
    }
    load();
    return out;
  }

  var PAGES = { hub: hub, archive: archivePage, reruns: archivePage, 'archive-dash': archiveDash, archivedash: archiveDash, rift: rift, shards: hubPage(myShards), myshards: hubPage(myShards), account: character, wall: theCongregation, story: story, commands: commands, pacts: pactsCircles, circles: pactsCircles, codex: character, character: character, me: character, partners: partners, charity: charity, voice: voice, voiceacting: voice, aboutme: aboutMe, mediakit: mediaKit, 'media-kit': mediaKit, perks: perksPage, 'what-members-get': perksPage, advent: adventPage, calendar: adventPage, auditions: auditionsPage, 'forge-admin': forgeAdmin, forgeadmin: forgeAdmin, 'stream-night': streamNight, streamnight: streamNight, links: linksPage, referrals: linksPage, 'about-eldritzh': aboutMe, 'about-dave': aboutMe, causes: charity, sounds: sounds, bestiary: bestiary, congregation: theCongregation, order: character, esorder: character, remembrance: remembrance,
    investigator: character, talents: character, lineages: character, occupations: character, covenant: covenant, fishing: nightFishing, fair: fair, winners: winners, events: winners, patchnotes: patchnotes, about: about, privacy: privacy, 'privacy-policy': privacy, terms: terms, 'terms-of-service': terms, tos: terms, deep: theDelve, delve: theDelve, mydelve: hubPage(myDelve), 'my-delve': hubPage(myDelve), angling: nightFishing, anglers: nightFishing, pyramid: theDelve, 'black-pyramid': theDelve, portal: portal, 'partner-portal': portal, handbook: handbook, 'staff-handbook': handbook, moderation: moderation, 'mod-log': moderation, modlog: moderation, record: hubPage(chatRecord), 'my-record': hubPage(chatRecord), 'chat-record': hubPage(chatRecord) };

  // 1.62.0 (25 Dec): the page of a part that is switched off for now
  function restingPage() {
    return [el('header', { class: 'eldr-head' }, [el('h1', { text: 'Resting' })]),
            el('div', { class: 'eldr-card' }, [el('p', { text: 'This part of the Ledger is resting for now. Everything you earned in it is kept safe, and it will be back.' })])];
  }

  // ------------------------------------------------------------------ mount
  function render(root, quiet) {
    var page = (root.getAttribute('data-eldr-page') || '').toLowerCase().trim();
    var fn = PAGES[page];
    var ctx = root.__eldr || (root.__eldr = { root: root, state: {}, sig: '' });
    ctx.opts = {
      game: root.getAttribute('data-eldr-game') || '',
      noTitle: root.getAttribute('data-eldr-title') === '0',
      noNav: root.getAttribute('data-eldr-nav') === '0',
      discord: root.getAttribute('data-eldr-discord') || ''
    };
    ctx.page = page;
    root.classList.add('eldr-site');
    if (!fn) { root.innerHTML = ''; root.appendChild(empty('Unknown page "' + page + '". Use one of: ' + Object.keys(PAGES).join(', ') + '.')); return Promise.resolve(); }
    if (!quiet) { root.innerHTML = ''; root.appendChild(el('div', { class: 'eldr-loading', text: 'Opening the Ledger…' })); }
    return loadOpt('site.json').then(function (site) {
      ctx.site = site || {};
      return Promise.all([loadOpt('guide.md', true), loadOpt('nav.json'), loadOpt('events.json'), loadOpt('systems.json')]).then(function (r) { ctx.guide = parseGuide(r[0] || ''); ctx.nav = r[1] || null; ctx.events = r[2] || null; ctx.systems = r[3] || null; return site; });
    }).then(function (site) {
      // 1.62.0: a part switched off with !sys: its pages rest (nothing of it is shown; what people earned is kept)
      ctx.resting = ((ctx.systems || {}).pages || []).indexOf(page) >= 0;
      if (ctx.resting) fn = restingPage; else fn = PAGES[page];
      var sig = site ? JSON.stringify(site.files || site.updated || '') : String(Math.random());
      if (quiet && sig === ctx.sig && page !== 'rift') return;          // nothing new since the last look (the Rift page is live from the forge)
      ctx.sig = sig;
      return Promise.resolve(fn(ctx)).then(function (nodes) {
        var y = window.scrollY;
        var wrap = el('div', { class: 'eldr-wrap' });
        nodes.forEach(function (n) { if (n) wrap.appendChild(n); });
        var pg = ctx.resting ? null : (ctx.guide || {})[gkey('page:' + (fn === character && !FW.on ? 'character' : page))], hd = wrap.querySelector('header.eldr-head');   // 1.46.0: My character has its own words
        if (pg && hd) {
          var old = hd.querySelector('.eldr-intro'); if (old) old.remove();
          var intro = el('div', { class: 'eldr-intro' }, guideNodes(pg));
          var count = hd.querySelector('.st-count'); if (count) hd.insertBefore(intro, count); else hd.appendChild(intro);
        }
        var sh = ctx.opts.noNav ? null : shell(ctx, page, wrap);   // 1.44.0: the index on the left (it replaces the row of links)
        root.innerHTML = '';
        root.appendChild(sh || wrap);
        tentacles(root);
        if (quiet) window.scrollTo(0, y);
        else if (location.hash && sh) { var tgt = document.getElementById(location.hash.slice(1)); if (tgt) setTimeout(function () { tgt.scrollIntoView(); }, 60); }
      });
    }).catch(function (e) {
      if (window.console) console.warn('[eldritzh] ' + page + ':', e);
      if (!quiet) { root.innerHTML = ''; root.appendChild(failed()); }
    });
  }

  // 1.50.0 (20 Dec, step 7 of the page review): Dave's tentacles (his own art, img/tentacle-*.webp) rise from below the
  // window behind the pages: large, faint, green and gold, fading out before the middle of the screen. A sticky layer at
  // the foot of the Ledger, so they sit on the window's bottom edge while you read and stop at the end of the Ledger
  // (never over the shop's own footer). data-eldr-tentacles="0" on the div turns them off. They never move.
  function tentacles(root) {
    if (root.getAttribute('data-eldr-tentacles') === '0' || root.getAttribute('data-eldr-fw') === '1') return;
    // 1.51.0: bar.js draws them behind the whole shop (every page); then the Ledger lets them show through instead
    if (document.getElementById('eldr-tent-bg') || (window.__eldrBar && window.__eldrBar.tentacles)) { root.classList.add('eldr-tent-global'); root.classList.remove('eldr-has-tent'); var old = root.querySelector(':scope > .eldr-tent'); if (old) old.remove(); return; }
    if (root.querySelector(':scope > .eldr-tent')) return;
    var layer = el('div', { class: 'eldr-tent', 'aria-hidden': 'true' }, [el('i', { class: 't1' }), el('i', { class: 't2' }), el('i', { class: 't3' })]);
    ['left', 'tall', 'right'].forEach(function (n, i) {
      var u = 'url("' + BASE + 'img/tentacle-' + n + '.webp")';
      layer.children[i].style.setProperty('--tent', u);
    });
    root.classList.add('eldr-has-tent');
    root.appendChild(layer);
  }
  function mount(root) {
    if (root.__eldrMounted) return;
    root.__eldrMounted = true;
    injectStyles();
    render(root, false);
    var mins = parseFloat(root.getAttribute('data-eldr-refresh'));
    if (isNaN(mins)) mins = 5;
    if (mins > 0) {
      var t = setInterval(function () {
        if (!document.body.contains(root)) { clearInterval(t); return; }
        if (document.visibilityState === 'hidden') return;
        cache = {};
        render(root, true);
      }, Math.max(1, mins) * 60000);
    }
  }

  function scan() { Array.prototype.forEach.call(document.querySelectorAll('[data-eldr-page]'), mount); }

  window.__eldrLedger = { scan: scan, version: VERSION, base: BASE, pages: Object.keys(PAGES) };

  // ------------------------------------------------------------------ the Fourthwall members' page (18 Nov)
  // member.html is an Embedded Section on a members-only page. Fourthwall adds shop_id, supporter_id, tier_id,
  // timestamp and hmac to its address; the forge checks them (/web/fw/session) and gives this visit a session. Not
  // linked yet: a code to type in chat (!forge CODE), then the session works like a /shard key.
  // 19 Nov: once the members' page is on (site.json membersPage, the setting web_membersPage), the public pages send
  // members there; the /shard key form folds away under "Staff: sign in with a key" (the forge then takes keys from staff only).
  function memberGate(ctx, box, what) {
    var url = ctx && ctx.site && ctx.site.membersPage;
    if (!url || FW.on) return box;
    var kids = Array.prototype.slice.call(box.childNodes), head = kids.shift();
    var msg = box.querySelector('.eldr-keymsg'), err = msg && msg.textContent;
    var out = el('section', { class: box.className });
    out.appendChild(head);
    out.appendChild(el('p', { class: 'eldr-small', text: what }));
    out.appendChild(el('a', { class: 'eldr-chip tt-save', href: url, target: '_top', text: 'Open your members\u2019 page \u2192' }));
    if (err) out.appendChild(el('p', { class: 'eldr-keymsg', text: err }));
    var more = el('details', { class: 'eldr-small', style: { marginTop: '12px' } }, [el('summary', { class: 'eldr-muted', text: 'Staff: sign in with a key' })].concat(kids));
    out.appendChild(more);
    return out;
  }
  function fwBar(text, kids) {
    if (!FW.root) return;
    if (!FW.bar) {
      FW.bar = el('div', { class: 'eldr-site' });
      FW.root.parentNode.insertBefore(FW.bar, FW.root);
    }
    FW.bar.innerHTML = '';
    FW.bar.appendChild(el('div', { class: 'eldr-wrap' }, [el('section', { class: 'eldr-card' }, [el('p', { html: text, style: { margin: 0 } })].concat(kids || []))]));
  }
  function fwCall(path, opts) {
    opts = opts || {};
    opts.cache = 'no-store'; opts.credentials = 'omit';
    return fetch(FW.api + path, opts).then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { status: r.status, j: j || {} }; }); });
  }
  // pages remember "not signed in" from their first draw: start them fresh once the session is there
  function fwRedraw() { cache = {}; Array.prototype.forEach.call(document.querySelectorAll('[data-eldr-page]'), function (r) { if (!r.__eldrMounted) return; if (r.__eldr) r.__eldr.state = {}; render(r, false); }); }
  // 1.70.0 (28 Dec, Dave: "membership signed in … works across all pages"): this page lives in Fourthwall's frame on
  // another address, so its sign-in can't reach the other pages. "Sign in on the whole site" opens My character signed in,
  // through a one-time link from the forge (/web/fw/handoff, good for two minutes: fetched ahead, so the tap opens it at once).
  var FW_HOME = 'https://eldritzh.com/pages/investigator';
  function fwSigned(name) {
    if (FW.quiet) { if (FW.bar) FW.bar.style.display = 'none'; return; }   // 4 Dec: the giveaway section says nothing while signed in
    var whole = el('a', { class: 'eldr-chip', href: '#', target: '_blank', rel: 'noopener', text: 'Sign in on the whole site',
      style: { marginTop: '8px', marginRight: '6px', display: 'none' } });
    var tries = 0;
    function fetchWhole() {
      if (++tries > 30) { whole.style.display = 'none'; return; }
      fwCall('/web/fw/handoff', { method: 'POST', headers: { 'X-Rift-Key': FW.token || '' } }).then(function (res) {
        if (!res.j || !res.j.ok || !res.j.url) { whole.style.display = 'none'; return; }
        whole.href = res.j.url + '&ret=' + encodeURIComponent(FW_HOME);
        whole.style.display = '';
        setTimeout(fetchWhole, 100000);
      }).catch(function () { whole.style.display = 'none'; });
    }
    whole.addEventListener('click', function () { setTimeout(function () { tries = 0; fetchWhole(); }, 300); });   // a link works once
    fwBar('Signed in' + (name ? ' as <strong>' + esc(name) + '</strong>' : '') + ' through your eldritzh.com membership.', [
      whole,
      el('button', { class: 'eldr-chip', type: 'button', text: 'Not you? Unlink', style: { marginTop: '8px' }, onclick: function () {
        fwCall('/web/fw/unlink', { method: 'POST', headers: { 'X-Rift-Key': FW.token || '' } }).then(function () { location.reload(); });
      } })]);
    fetchWhole();
  }
  function fwWait(code, until, held) {
    held = Number(held) || 0;   // 16 Dec: visits kept until the link, paid as XP when it's made
    fwBar('Link this membership to your character once: type <code>!forge ' + esc(code) + '</code> in Twitch chat (any time), or in YouTube chat while the stream is on. ' +
      'Already linked in Discord? <code>/forge site ' + esc(code) + '</code> there works too. This page notices by itself. The code works for 15 minutes.' +
      (held ? ' <strong>' + held + (held === 1 ? ' visit is' : ' visits are') + ' kept for you</strong>: the XP lands on your character when you link.' : ''));
    var t = setInterval(function () {
      if (until && Date.now() / 1000 > until) { clearInterval(t); fwBar('The code ran out. Reload the page for a new one.'); return; }
      fwCall('/web/fw/state', { headers: { 'X-Rift-Key': FW.pending || '' } }).then(function (res) {
        if (res.status === 401) { clearInterval(t); fwBar('This visit has run out. Reload the page.'); return; }
        if (res.j.linked) { clearInterval(t); FW.token = FW.pending; FW.pending = null; fwSigned(res.j.name); fwRedraw(); }
      }).catch(function () {});
    }, 4000);
  }
  // Fourthwall's documented message (docs.fourthwall.com/embedded-sections/messages): {type: 'resize', height}.
  // Sent whenever the page's height changes, so the Embedded Section can be as tall as what's in it.
  function fwResize() {
    if (window.parent === window) return;
    var last = 0;
    function send() {
      var h = Math.ceil(document.documentElement.scrollHeight || document.body.scrollHeight || 0);
      if (!h || Math.abs(h - last) < 2) return;
      last = h;
      try { window.parent.postMessage({ type: 'resize', height: h }, '*'); } catch (e) {}
    }
    send();
    if (window.ResizeObserver) { try { new ResizeObserver(send).observe(document.body); } catch (e) {} }
    setInterval(send, 1500);
  }
  function fwStart(root) {
    FW.on = true; FW.root = root;
    injectStyles();
    fwResize();
    var q = new URLSearchParams(location.search), params = {};
    q.forEach(function (v, k) { if (k !== 'page') params[k] = v; });
    if (!params.hmac) { fwBar('Open this page from eldritzh.com while signed in as a member to save from here. Everything else works without it.'); return Promise.resolve(); }
    try { history.replaceState(null, '', location.pathname + (q.get('page') ? '?page=' + encodeURIComponent(q.get('page')) : '') + location.hash); } catch (e) {}
    return loadOpt('site.json').then(function (site) {
      FW.api = site && site.staffApi ? String(site.staffApi).replace(/\/+$/, '') : '';
      if (!FW.api) { fwBar('Signing in from this page isn\u2019t set up yet.'); return; }
      return fwCall('/web/fw/session', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ params: params }) }).then(function (res) {
        if (!res.j.ok) { fwBar(esc(res.j.error || 'Signing in didn\u2019t work. Reload the page.')); return; }
        if (res.j.linked) { FW.token = res.j.token; fwSigned(res.j.name); }
        else { FW.pending = res.j.token; fwWait(res.j.code, res.j.codeExpires, res.j.heldVisits); }
      });
    }).catch(function () { fwBar('The forge can\u2019t be reached right now. Reload the page in a moment.'); });
  }

  // 4 Dec (1.26.0): the giveaway on the members' page: member.html?page=giveaway, its own Embedded Section on the
  // members' page. Nothing shows while no giveaway runs. Signed in, a member enters, boosts, withdraws and claims here;
  // it is the same giveaway as stream chat and Discord (the forge's gwengine.py), one entry per person.
  var GW = { box: null, timer: null, msg: '' };
  function gwNonce() { return 'g' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8); }
  function gwPost(path, body) {
    body.nonce = gwNonce();
    return fwCall(path, { method: 'POST', headers: { 'X-Rift-Key': FW.token || '', 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  }
  function gwDraw(g) {
    if (!GW.box) { GW.box = el('div', { class: 'eldr-site' }); FW.root.parentNode.insertBefore(GW.box, FW.root); }
    GW.box.innerHTML = '';
    var me = g.me || { tickets: 0 };
    if (!g.name || (!g.running && !me.won)) { GW.box.style.display = 'none'; return; }
    GW.box.style.display = '';
    var how = g.fullCost ? num(g.cost) + ' Madness a ticket' + (g.discount ? ' (happy hour -' + g.discount + '%)' : '') : 'Free to enter';
    var kids = [
      el('h2', { text: '\ud83c\udf81 Giveaway: ' + g.name + (g.partner ? ' \u00b7 from ' + g.partner : '') }),
      g.prefix ? el('p', { class: 'eldr-small', text: g.prefix }) : null,
      el('p', { text: how + ', up to ' + g.max + ' tickets each. ' + num(g.entrants) + (g.entrants === 1 ? ' entrant' : ' entrants') + ', ' + num(g.tickets) + ' tickets.' +
        (g.status === 'locked' ? ' Entries are locked.' : '') }),
      el('p', { html: me.tickets ? 'You have <strong>' + num(me.tickets) + '/' + num(g.max) + '</strong> tickets, ~' + me.odds + '% chance' + (me.boost ? ' (boosted)' : '') + '.'
        : 'You aren\u2019t entered yet. Entering here, on stream or in Discord is all one entry.' })
    ];
    var btns = [];
    function act(label, body, path) {
      return el('button', { class: 'eldr-chip tt-save', type: 'button', text: label, onclick: function () {
        GW.msg = '\u2026'; gwPost(path || '/web/giveaway/enter', body).then(function (res) { GW.msg = res.j.text || res.j.error || ''; gwDraw(res.j.name ? res.j : g); })
          .catch(function () { GW.msg = 'The forge can\u2019t be reached right now.'; gwDraw(g); });
      } });
    }
    if (me.won === 'wait') btns.push(act('Claim your prize', {}, '/web/giveaway/claim'));
    if (g.status === 'open' && me.tickets < g.max) {
      btns.push(act(g.fullCost ? 'Max tickets (' + num((g.max - me.tickets) * g.cost) + ' Madness)' : 'Enter (max tickets)', { tickets: 'max' }));
      if (g.fullCost && g.max - me.tickets > 1) btns.push(act('1 ticket', { tickets: '1' }));
      if (g.fullCost && g.pact) btns.push(act('Max for ' + g.pact + ' Pact', { tickets: 'pact' }));
    }
    if (g.status === 'open' && me.tickets && !me.boost && g.boost) btns.push(act('Boost (' + g.boost + ' Pact)', { tickets: 'boost' }));
    if (g.status === 'open' && me.tickets && !(g.winners || []).length) btns.push(act('Withdraw', { tickets: 'withdraw' }));
    if (btns.length) kids.push(el('div', { class: 'eldr-row', style: { display: 'flex', gap: '8px', flexWrap: 'wrap' } }, btns));
    if (me.won === 'wait' && me.deadline) kids.push(el('p', { class: 'eldr-small', text: 'You won! Claim it before ' + new Date(me.deadline * 1000).toLocaleTimeString() + '.' }));
    (g.winners || []).forEach(function (w) { kids.push(el('p', { class: 'eldr-small', text: '\ud83c\udfc6 ' + w.name + (w.state === 'wait' ? ' (to claim)' : w.state === 'late' ? ' (too late)' : ' (claimed)') })); });
    if (g.terms) kids.push(el('p', { class: 'eldr-small', text: 'Terms: ' + g.terms }));
    if (GW.msg) kids.push(el('p', { class: 'eldr-keymsg', text: GW.msg }));
    GW.box.appendChild(el('div', { class: 'eldr-wrap' }, [el('section', { class: 'eldr-card', style: {
      borderTop: '2px solid #D4AF37', boxShadow: '0 0 0 1px rgba(82,183,136,.35), 0 0 22px rgba(212,175,55,.14)',
      background: 'linear-gradient(100deg, rgba(212,175,55,.12), rgba(82,183,136,.08) 50%, transparent 85%)' } }, kids)]));
  }
  function gwLoop() {
    function tick() {
      if (!FW.token || document.hidden) return;
      fwCall('/web/giveaway/me', { headers: { 'X-Rift-Key': FW.token } }).then(function (res) { if (res.j && res.j.ok) gwDraw(res.j); }).catch(function () {});
    }
    tick();
    if (!GW.timer) GW.timer = setInterval(tick, 30000);
  }

  // Fourthwall may add sections after load (page builder, client-side navigation): watch for them.
  function start() {
    takeKeyFromUrl();
    var fwRoot = document.querySelector('[data-eldr-fw]');
    if (fwRoot && fwRoot.getAttribute('data-eldr-page') === 'giveaway') {      // 4 Dec: the giveaway section only
      FW.quiet = true;
      fwRoot.removeAttribute('data-eldr-page');
      fwStart(fwRoot).then(function () {
        if (FW.token) gwLoop();
        else { var t = setInterval(function () { if (FW.token) { clearInterval(t); gwLoop(); } }, 4000); }
      });
      return;
    }
    if (fwRoot) { fwStart(fwRoot).then(start2, start2); return; }
    start2();
  }
  function start2() {
    scan();
    if (window.MutationObserver) {
      var pending = false;
      new MutationObserver(function () {
        if (pending) return;
        pending = true;
        setTimeout(function () { pending = false; scan(); }, 150);
      }).observe(document.body, { childList: true, subtree: true });
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
