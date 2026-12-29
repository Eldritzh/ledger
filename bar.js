/* =====================================================================================
   ⛧ THE ELDRITCH LEDGER — bar.js  (the site-wide event bar)
   A thin bar at the top of every eldritzh.com page: the special events running now (Yule, Moon Night,
   Lucia, a Lingering Omen ...) blended into one strip when several run at once, and under it a banner for
   each announced charity drive and sponsored campaign. Everything is automatic:

     events   data/events.json   written by Season :: Core (seasons.txt), pushed by Website :: Publish.
                                 It also lists the calendar's next 60 days, so the bar turns over on the
                                 right day even while Streamer.bot is off. Weekly things (derbies, tides,
                                 Dares, candles on their own) are never shown as events.
     hosted   1.16.0 (23 Dec): the forge's /web/hosted, the events Dave and the mods host (community nights, mod nights,
                                 others): a banner from the moment the event is added until its evening ends (its next
                                 evening: "Fri 9 Jan, 19:00", "tomorrow 19:00", "starts in 20 min", "now"), first in the
                                 row, in the event's own hue (violet community, moon blue mod nights, ember the rest), so
                                 it reads apart from the partners' gold. data-eldr-hosted="0" turns them off.
              1.19.0 (27 Dec): "· 12 coming" on the banner when people pressed "I'm coming" on the event's Discord board.
                                 1.18.0: from 90 days before its evening (data-eldr-ahead-days), not further ahead.
     banners  data/partners.json written by Partners :: Core. A banner is shown for every charity, every
                                 campaign with an end date, and every running sponsored giveaway. A partner
                                 file's "banner": true / false forces it on or off (!partner set <id> banner=on|off|auto).
                                 Always-on partners without dates (G-Portal, Wehype) stay on the Partners page.

   Fourthwall: Site design > Style > Edit HTML code (header code), once:
     <script src="https://ledger.eldritzh.com/bar.js" defer></script>
   Options on that script tag:
     data-eldr-events="0"        no event strip          data-eldr-banners="0"   no banners
     data-eldr-giveaway="0"      no giveaway banner (1.8.0: while any giveaway runs, from the forge's /web/giveaway)
     data-eldr-mount="#id"       draw inside that element instead of at the top of the page
     data-eldr-next="0"          no "Next: ..." teaser for an event starting within 7 days, and no "Coming" strip
     data-eldr-next-days="7"     1.18.0: how many days ahead a season or the fair shows (Next: / the Coming strip)
     data-eldr-ahead-days="90"   1.18.0: how many days ahead a partner's, a charity's or a community event's banner shows
   Test a date: add ?eldrbar=2026-12-13 to any page address (Lucia), ?eldrbar=2026-11-24 (Yule + Moon Night).
   1.1.0 (19 Nov): the stream's own events from Website :: Publish next to the seasons: the Onyx Fair (kind "fair",
   a violet onyx diamond and little flares), Happy Hour and the Stars Are Right (kind "timed", with "until"), each with
   its own small mark (look.sig: dot, diamond, ring, star) and particles (flares, coins).
   1.1.1 (20 Nov): the bar no longer draws over the shop's own menu, cart or pop-ups on phones (it sat on top of the
   menu drawer). It stays on its own low layer, and steps out of sight while the shop has an overlay open.
   1.2.0 (25 Nov): "The Ledger" in the shop's own menu (desktop header and the phone drawer) gets a soft green glow
   with a slow pulse, so it stands out on every page. Found by its address (any link to a page whose address has
   "ledger" in it) or its text ("The Ledger"); never the other menu items. data-eldr-glow="0" turns it off,
   data-eldr-glow="<text>" matches that address part instead. Respects "reduce motion" (no pulse then).
   1.3.0 (28 Nov): LIVE tags on the shop's social links. While a platform is live, every link to it (the button row
   up top, the footer icons, the Links page) gets a small "LIVE" tag and a soft ring in that platform's colour.
   From data/live.json (Website :: Publish): YouTube and Kick straight from Streamer.bot (the Herald), TikTok,
   Instagram, X and Facebook by hand (!web live tiktok on) or following the stream (web_liveWith). Twitch is left to
   the shop's own live badge; data-eldr-live-twitch="1" tags it too. data-eldr-live="0" turns the tags off.
   Try it: ?eldrlive=youtube,tiktok on any page address shows those as live.
   1.4.0 (2 Dec): the live panel. While the stream is live anywhere (Twitch, YouTube or Kick; the hand-set ones only
   add buttons), a wide gold-on-black panel sits under the bar: what is being played, how long it has run, and a button
   for every platform live right now (Follow on Twitch / Kick, Subscribe on YouTube; Kick kept), the stream's title, and Chat commands (/pages/commands;
   data-eldr-live-commands="<link>" or "0"). The Twitch player is open from the start on wider screens (muted; phones
   get it on a tap; data-eldr-live-player="click" = always on a tap). × hides it until the next stream. Each button goes to the shop's own social link for that
   platform, else data/live.json "urls", else the channel. data-eldr-live-panel="0" turns the panel off,
   data-eldr-live-player="0" drops "Watch here". ?eldrlive=twitch,kick shows it with those live (and a game).
   1.5.0 (2 Dec): a small dropdown on "The Ledger" in the shop's menu: Partners, Charity and the Investigator, plus
   "Every page" (the hub). On a computer a little arrow sits next to the link; hovering the link or the arrow opens it
   (clicking "The Ledger" itself still goes to the hub), and the arrow opens it by click or keyboard too. In the phone
   drawer the three pages sit as a short indented list right under "The Ledger". Labels and addresses come from
   data/nav.json (the same as the page row). data-eldr-ledger-menu="0" turns it off; data-eldr-ledger-menu=
   "partners,charity,investigator,fishing" picks other pages (any page id in nav.json, in that order).
   1.5.1 (2 Dec): the arrow sits inside the link, on the same line as "The Ledger" (it wrapped under it on eldritzh.com).
   1.7.0 (3 Dec): Twitch chat beside the live panel's player (under it on narrow screens; "Hide chat" / "Show chat",
   remembered on this browser). data-eldr-live-chat="0" drops it, "click" starts it hidden. And Twitch links get the
   LIVE tag too (the shop's own badge only sits in its header, so the button row and footer stayed plain); links inside
   the shop's header are left to its badge. data-eldr-live-twitch="0" turns the Twitch tags off again.
   1.14.0 (20 Dec): Dave's tentacles behind every page of the shop (a layer fixed to the bottom of the window, under
   everything the shop draws; data-eldr-tentacles="0" turns them off and the Ledger draws its own again). A violet
   dropdown on "Work with me" in the shop's menu (found by its words, any address): nav.txt's Work with me pages with an
   address and its "Links: Work with me" lines, then Every link (the Links page); data-eldr-work-menu="0" off, or a list
   of page ids. With Work with me in the menu, the Ledger's dropdown holds My character, The Delve, Night Fishing and
   Commands. Membership (/supporters/pricing) in a steady gold; data-eldr-member-glow="0" off.
   ===================================================================================== */
(function () {
  'use strict';
  if (window.__eldrBar) { window.__eldrBar.refresh(); return; }

  var me = document.currentScript;
  var BASE = (me && me.src) ? me.src.replace(/[^\/]*(\?.*)?$/, '') : 'https://ledger.eldritzh.com/';
  var T0 = Date.now();
  var VERSION = '1.20.0';   // 1.20.0 (29 Dec): the live panel's player starts on a click only (no autoplay), Twitch's player and chat load only once the visitor clicks Watch here (Twitch's cookies; the choice is kept on this browser, eldr_twitch_ok), and a window too narrow for Twitch's 400x300 minimum gets a Watch on Twitch link instead; 1.19.0 (27 Dec): a community night's banner says how many said they're coming (the "I'm coming" button in Discord); 1.18.0 (27 Dec): what's coming shows when nothing runs (a season or the fair within 7 days: a "Coming" strip), and partner, charity and community events from 90 days before they start (data-eldr-ahead-days); 1.17.0 (25 Dec): the shop's menu leaves out the pages of a part Dave has switched off (data/systems.json urls); 1.16.0 (23 Dec): the events Dave hosts (community nights, mod nights ...) as banners in their own hue, from the forge's /web/hosted; 1.15.0 (23 Dec): a running partner campaign's own chat commands on its banner card; 1.14.0 (20 Dec): Dave's tentacles behind every page of the shop (data-eldr-tentacles="0" off); a violet dropdown on "Work with me" in the shop's menu (About, Voice, Partners, Charity, the media kit, Every link; data-eldr-work-menu); the Ledger's dropdown then holds its games; Membership in a steady gold (data-eldr-member-glow="0" off); 1.13.0 (20 Dec): 1.13.0 (20 Dec): no shine on links inside the Ledger's own pages (its new index); 1.12.0 (20 Dec): the voice acting page's menu entry shines violet like the Ledger's green (data-eldr-voice-glow); 1.11.0 (16 Dec): a banner uses the partner's bannerLink (its counted /go link) when partners.json has one; 1.10.0 (16 Dec): a deal's "ends in" counts down (minutes in the last hour) and its banner goes the moment it's over; 1.9.0 (9 Dec): the live panel only on eldritzh.com's main page (data-eldr-live-panel="all" for every page); 1.8.0 (4 Dec): the giveaway banner (gold and green) while any giveaway runs, from the forge's /web/giveaway, with a link to the members' page. 1.7.0 (3 Dec): Twitch chat beside the live player; Twitch links get the LIVE tag (not in the shop's header, which has its own badge). 1.6.0 (3 Dec): a banner for a partner's running deal (partners.json campaign) with its countdown; the label and Ad side by side, as on the Partners page
  var OPT = function (k, d) { var v = me && me.getAttribute('data-eldr-' + k); return v == null || v === '' ? d : v; };
  var TZ = 'Europe/Stockholm';
  var GOLD = '#D4AF37', GREEN = '#52B788', VIOLET = '#A78BFA';   // 1.12.0: violet for the voice page's menu entry

  // ------------------------------------------------------------------ helpers
  function el(tag, attrs, kids) {
    var n = document.createElement(tag);
    if (attrs) for (var k in attrs) {
      if (!attrs.hasOwnProperty(k) || attrs[k] == null || attrs[k] === false) continue;
      if (k === 'text') n.textContent = attrs[k];
      else if (k === 'class') n.className = attrs[k];
      else if (k.slice(0, 2) === 'on') n.addEventListener(k.slice(2), attrs[k]);
      else if (k === 'style' && typeof attrs[k] === 'object') { for (var s in attrs[k]) n.style.setProperty(s, attrs[k][s]); }
      else n.setAttribute(k, attrs[k] === true ? '' : attrs[k]);
    }
    if (kids != null) (Array.isArray(kids) ? kids : [kids]).forEach(function (c) {
      if (c == null || c === false || c === '') return;
      n.appendChild(typeof c === 'string' || typeof c === 'number' ? document.createTextNode(String(c)) : c);
    });
    return n;
  }
  function color(c, d) { return /^#[0-9a-f]{3,8}$/i.test(String(c || '')) ? c : d; }
  function safeUrl(u) { u = String(u || '').trim(); return /^https?:\/\//i.test(u) ? u : ''; }
  function store(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }

  // dates: the stream's calendar runs on Stockholm time; "yyyy-mm-dd" strings compare as text
  function todayStr() {
    var t = (location.search.match(/[?&]eldrbar=(\d{4}-\d{2}-\d{2})/) || [])[1];
    if (t) return t;
    try { return new Intl.DateTimeFormat('sv-SE', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date()); }
    catch (e) { return new Date().toISOString().slice(0, 10); }
  }
  function nowUnix() {
    var t = (location.search.match(/[?&]eldrbar=(\d{4}-\d{2}-\d{2})/) || [])[1];
    return t ? Date.parse(t + 'T12:00:00Z') / 1000 : Date.now() / 1000;
  }
  function addDays(s, n) { var d = new Date(s + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); }
  function daysBetween(a, b) { return Math.round((Date.parse(b + 'T12:00:00Z') - Date.parse(a + 'T12:00:00Z')) / 86400000); }
  function nice(s) { var d = new Date(s + 'T12:00:00Z'); return d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' }); }
  function short(s) { var d = new Date(s + 'T12:00:00Z'); return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' }); }

  function untilText(e, today) {
    if (e.kind === 'timed' && e.until) {
      var m = Math.round((e.until - nowUnix()) / 60);
      if (m < 60) return 'on stream now · ' + Math.max(1, m) + ' min left';
      return 'on stream now · until ' + new Date(e.until * 1000).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: TZ });
    }
    if (e.kind === 'omen' && e.until) {
      var s = e.until - nowUnix();
      if (s < 36 * 3600) return 'lingers ' + Math.max(1, Math.round(s / 3600)) + ' more hours';
      return 'lingers ' + Math.round(s / 86400) + ' more days';
    }
    var n = daysBetween(today, e.to);
    if (n <= 0) return e.from === e.to ? 'tonight only' : 'last day today';
    if (n === 1) return 'until tomorrow';
    return 'until ' + nice(e.to);
  }

  // ------------------------------------------------------------------ data
  function bucket() { return Math.floor(Date.now() / 60000); }
  function load(file) {
    return fetch(BASE + 'data/' + file + '?v=' + bucket(), { cache: 'no-store', credentials: 'omit' })
      .then(function (r) { if (!r.ok) throw new Error(file + ': ' + r.status); return r.json(); })
      .catch(function () { return null; });
  }

  function runningEvents(data, today) {
    if (!data || data.enabled === false || !Array.isArray(data.events)) return [];
    var now = nowUnix();
    return data.events.filter(function (e) {
      if (!e || !e.name) return false;
      if (e.kind === 'omen') return e.until ? e.until > now : (e.from <= today && today <= e.to);
      if (e.kind === 'timed') return !!e.until && e.until > now;          // happy hour, the Stars: gone the moment they end
      if (e.from <= today && today <= e.to) return true;
      return !!(e.held && e.now && today <= addDays(e.to, 1));   // a stream that ran past midnight keeps its season
    }).sort(function (a, b) { return (b.priority || 0) - (a.priority || 0); });
  }
  // 1.18.0 (27 Dec, Dave: "if something is within a week it should show, or if it's a partner/charity/community event ... within
  // 2 or maybe 3 months"): how far ahead each kind shows
  function nextDays() { var n = parseInt(OPT('next-days', '7'), 10); return isNaN(n) ? 7 : Math.max(0, Math.min(60, n)); }
  function aheadDays() { var n = parseInt(OPT('ahead-days', '90'), 10); return isNaN(n) ? 90 : Math.max(0, Math.min(370, n)); }
  function soonText(from, today) { var d = daysBetween(today, from); return d <= 0 ? 'today' : d === 1 ? 'tomorrow · ' + short(from) : 'in ' + d + ' days · ' + short(from); }
  function nextEvent(data, today, running) {
    if (!data || data.enabled === false || !Array.isArray(data.events)) return null;
    var ids = running.map(function (e) { return e.id; });
    var up = data.events.filter(function (e) { return e.kind !== 'omen' && e.kind !== 'timed' && e.from > today && daysBetween(today, e.from) <= nextDays() && ids.indexOf(e.id) < 0; });
    up.sort(function (a, b) { return a.from < b.from ? -1 : a.from > b.from ? 1 : (b.priority || 0) - (a.priority || 0); });
    return up[0] || null;
  }

  function bannerPartners(data, today) {
    if (!data || !Array.isArray(data.partners)) return [];
    return data.partners.filter(function (p) {
      if (!p || !p.name) return false;
      if (p.start && today < p.start && daysBetween(today, p.start) > aheadDays()) return false;   // 1.18.0: up to 90 days ahead
      if (p.end && today > p.end) return false;
      if (p.banner === false || p.banner === 'off') return false;
      if (p.banner === true || p.banner === 'on') return true;
      return p.type === 'charity' || !!p.end || !!(campLive(p) && p.campaign.end) || !!(p.giveaway && /open|run|live|start/i.test(String(p.giveaway.status || '')));
    }).sort(function (a, b) { return (a.type === 'charity' ? 0 : 1) - (b.type === 'charity' ? 0 : 1) || (a.rank || 0) - (b.rank || 0); })
      .filter(function (p) { return store(hideKeyOf(p)) !== '1'; });
  }
  // hiding a banner lasts until that partner's dates (or its deal) change
  function hideKeyOf(p) { return 'eldrTbHide:' + p.id + ':' + (p.campaign && p.campaign.name ? p.campaign.name + '@' + (p.campaign.end || '') : (p.end || '')); }
  // 16 Dec: a deal whose end time has passed is over (the page may be older than that)
  function campLive(p) { var c = p && p.campaign; return !!(c && c.name && !(Number(c.endsAt || 0) > 0 && Number(c.endsAt) <= nowUnix())); }
  // 3 Dec: "ends in 3 days" / "ends in 5 h" / "last day" for a deal; 16 Dec: minutes in the last hour, and it ticks
  function endsIn(c, today) {
    var at = Number(c.endsAt || 0) * 1000, left = at - nowUnix() * 1000;
    if (at > 0 && left > 0 && left < 36e5) return 'ends in ' + Math.max(1, Math.ceil(left / 6e4)) + ' min';
    if (at > 0 && left > 0 && left < 864e5) return 'ends in ' + Math.max(1, Math.round(left / 36e5)) + ' h';
    if (c.end === today) return 'last day';
    var d = c.end ? daysBetween(today, c.end) : 0;
    return d > 0 ? 'ends in ' + d + (d === 1 ? ' day' : ' days') : '';
  }

  // ------------------------------------------------------------------ styles
  function injectStyles() {
    if (document.getElementById('eldr-tb-style')) return;
    if (!document.querySelector('link[href*="family=Cinzel"]')) {
      var f = document.createElement('link'); f.rel = 'stylesheet';
      f.href = 'https://fonts.googleapis.com/css2?family=Cinzel:wght@500;700&family=Montserrat:wght@300;400;600&display=swap';
      document.head.appendChild(f);
    }
    var css = [
      '.eldr-tb{all:initial;display:block;position:relative;z-index:0;isolation:isolate;font:300 13px/1.45 Montserrat,system-ui,sans-serif;color:#d9d6cc;-webkit-font-smoothing:antialiased}',
      '.eldr-tb *,.eldr-tb *::before,.eldr-tb *::after{box-sizing:border-box}',
      // the event strip
      '.eldr-tb-ev{position:relative;overflow:hidden;background:#07080a;border-bottom:1px solid #1f2328}',
      '.eldr-tb-soon .eldr-tb-name{opacity:.92}.eldr-tb-soon .eldr-tb-sig{opacity:.75}',   // 1.18.0: the Coming strip, a little quieter
      '.eldr-tb-ev::after{content:"";position:absolute;left:0;right:0;bottom:-1px;height:1px;background:var(--eldr-tb-line)}',
      '.eldr-tb-glow{position:absolute;inset:0;background:var(--eldr-tb-glow);opacity:.55;pointer-events:none;animation:eldrTbBreathe 9s ease-in-out infinite}',
      '.eldr-tb-row{position:relative;display:flex;align-items:center;justify-content:center;flex-wrap:wrap;gap:6px 18px;max-width:1280px;margin:0 auto;padding:8px 44px 8px 16px;min-height:40px}',
      '.eldr-tb-seg{display:flex;align-items:center;gap:10px;min-width:0}',
      '.eldr-tb-sig{flex:none;width:9px;height:9px;border-radius:50%;background:var(--a);box-shadow:0 0 10px 2px var(--g)}',
      // 1.1.0: a small mark of its own for the stream's events
      '.eldr-tb-sig.diamond{border-radius:1px;transform:rotate(45deg);width:8px;height:8px;background:linear-gradient(135deg,#f1e9ff,var(--a) 45%,#1a1026)}',
      '.eldr-tb-sig.ring{background:none;border:2px solid var(--a);width:10px;height:10px}',
      '.eldr-tb-sig.star{background:none;box-shadow:none;width:auto;height:auto;border-radius:0;color:var(--a);text-shadow:0 0 8px var(--g);font-size:13px;line-height:1}',
      '.eldr-tb-sig.star::before{content:"\\2726"}',
      '.eldr-tb-name{font-family:Cinzel,serif;font-weight:700;font-size:13.5px;letter-spacing:.08em;text-transform:uppercase;color:var(--a);text-shadow:0 0 12px var(--g);white-space:nowrap}',
      '.eldr-tb-when{font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:#9a968b;white-space:nowrap}',
      '.eldr-tb-text{color:#d9d6cc;opacity:.9;max-width:520px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      '.eldr-tb-sep{flex:none;width:1px;height:22px;background:linear-gradient(var(--l),var(--r))}',
      '.eldr-tb-curse .eldr-tb-name{font-style:italic}',
      '.eldr-tb-candles{display:inline-flex;gap:3px;align-items:flex-end;margin-left:2px}',
      '.eldr-tb-candles i{display:block;width:4px;height:12px;border-radius:1px;background:#3a3f46}',
      '.eldr-tb-candles i.on{background:#f3e9d2;box-shadow:0 -5px 6px -1px #ffb347}',
      '.eldr-tb-candles i.now{outline:1px solid var(--a);outline-offset:1px}',
      '.eldr-tb-rune{font-size:12px;color:#d9d6cc;white-space:nowrap}',
      '.eldr-tb-rune b{font-weight:600;color:var(--a)}',
      '.eldr-tb-next{font-size:11px;letter-spacing:.1em;text-transform:uppercase;color:#9a968b;white-space:nowrap}',
      '.eldr-tb-next b{font-weight:600;color:var(--a)}',
      '.eldr-tb-det{position:relative;display:none;max-width:1280px;margin:0 auto;padding:0 44px 9px 16px;text-align:center;font-size:12.5px;color:#cfcabd}',
      '.eldr-tb-det b{font-family:Cinzel,serif;font-weight:700;letter-spacing:.06em;color:var(--a)}',
      '.eldr-tb-open .eldr-tb-det{display:block}',
      '.eldr-tb-multi .eldr-tb-more{display:block}',
      '.eldr-tb-more{position:absolute;right:10px;top:20px;transform:translateY(-50%);display:none;background:none;border:0;color:#9a968b;font:inherit;font-size:16px;cursor:pointer;padding:4px 8px}',
      // particles
      '.eldr-tb-fx{position:absolute;inset:0;pointer-events:none;overflow:hidden}',
      '.eldr-tb-fx span{position:absolute;display:block;border-radius:50%;opacity:0;will-change:transform,opacity}',
      '.eldr-tb-fx .snow{width:3px;height:3px;background:#fff;top:-6px;animation:eldrTbFall linear infinite}',
      '.eldr-tb-fx .motes{width:3px;height:3px;background:var(--c);box-shadow:0 0 6px var(--c);bottom:-6px;animation:eldrTbRise linear infinite}',
      '.eldr-tb-fx .embers{width:2px;height:2px;background:var(--c);box-shadow:0 0 5px var(--c);bottom:-4px;animation:eldrTbRise linear infinite}',
      '.eldr-tb-fx .stars{width:2px;height:2px;background:#fff;box-shadow:0 0 4px var(--c);animation:eldrTbTwinkle ease-in-out infinite}',
      '.eldr-tb-fx .ash,.eldr-tb-fx .smoke{width:4px;height:4px;background:var(--c);filter:blur(1px);top:-6px;animation:eldrTbFall linear infinite}',
      '.eldr-tb-fx .flares{width:3px;height:3px;background:var(--c);box-shadow:0 0 0 0 var(--c);animation:eldrTbFlare ease-out infinite}',
      '.eldr-tb-fx .coins{width:4px;height:4px;border-radius:1px;background:var(--c);box-shadow:0 0 6px var(--c);top:-6px;animation:eldrTbCoin linear infinite}',
      '@keyframes eldrTbFlare{0%,70%{transform:scale(.2);opacity:0;box-shadow:0 0 0 0 var(--c)}78%{opacity:1}100%{transform:scale(1);opacity:0;box-shadow:0 0 0 9px transparent,0 0 14px 4px var(--c)}}',
      '@keyframes eldrTbCoin{0%{transform:translate(0,0) rotateY(0);opacity:0}15%{opacity:.9}100%{transform:translate(-6px,64px) rotateY(720deg);opacity:0}}',
      '@keyframes eldrTbFall{0%{transform:translate(0,0);opacity:0}15%{opacity:.8}100%{transform:translate(18px,70px);opacity:0}}',
      '@keyframes eldrTbRise{0%{transform:translate(0,0);opacity:0}20%{opacity:.9}100%{transform:translate(-10px,-70px);opacity:0}}',
      '@keyframes eldrTbTwinkle{0%,100%{opacity:0}50%{opacity:.9}}',
      '@keyframes eldrTbBreathe{0%,100%{opacity:.45}50%{opacity:.7}}',
      // banners
      '.eldr-tb-bn{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:10px;max-width:1280px;margin:0 auto;padding:10px 16px}',
      '.eldr-tb-bnwrap{background:linear-gradient(#0b0d10,#07080a);border-bottom:1px solid #1f2328}',
      '.eldr-tb-card{position:relative;display:flex;gap:12px;align-items:center;padding:10px 38px 10px 12px;border:1px solid #1f2328;border-left:3px solid var(--k);border-radius:10px;background:linear-gradient(90deg,var(--kg),rgba(14,16,19,.9) 55%);min-width:0}',
      '.eldr-tb-logo{flex:none;width:44px;height:44px;border-radius:8px;object-fit:contain;background:#0e1013;border:1px solid #1f2328;padding:4px}',
      '.eldr-tb-body{min-width:0;flex:1}',
      '.eldr-tb-top{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap}',
      '.eldr-tb-label{font-size:10px;font-weight:600;letter-spacing:.14em;text-transform:uppercase;color:#07080a;background:var(--k);border-radius:999px;padding:1px 7px}',
      '.eldr-tb-title{font-family:Cinzel,serif;font-weight:700;font-size:14px;letter-spacing:.04em;color:#f0ead6}',
      '.eldr-tb-end{font-size:10.5px;letter-spacing:.1em;text-transform:uppercase;color:#9a968b}',
      '.eldr-tb-blurb{font-size:12.5px;color:#cfcabd;margin-top:2px;overflow:hidden;text-overflow:ellipsis;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}',
      '.eldr-tb-extra{font-size:12px;color:#d9d6cc;margin-top:3px}',
      '.eldr-tb-extra code{font-family:ui-monospace,Menlo,monospace;color:var(--k);background:rgba(255,255,255,.04);border:1px solid #1f2328;border-radius:4px;padding:0 5px}',
      '.eldr-tb-prog{height:6px;border-radius:999px;background:#1a1d21;overflow:hidden;margin-top:6px}',
      '.eldr-tb-prog i{display:block;height:100%;background:linear-gradient(90deg,#2f7a5a,var(--k));box-shadow:0 0 8px var(--k)}',
      '@keyframes eldr-tb-grow{from{width:0}}',   // 1.9.0: the event bar's progress fills up when the page opens
      '@media (prefers-reduced-motion:no-preference){.eldr-tb-prog.eldr-grow i{animation:eldr-tb-grow 1.6s cubic-bezier(.25,.8,.25,1)}}',
      '.eldr-tb-go{flex:none;align-self:center;font:600 11px/1 Montserrat,sans-serif;letter-spacing:.1em;text-transform:uppercase;text-decoration:none;color:#07080a;background:var(--k);border-radius:999px;padding:8px 13px;white-space:nowrap;transition:filter .15s,box-shadow .15s}',
      '.eldr-tb-go:hover,.eldr-tb-go:focus-visible{filter:brightness(1.12);box-shadow:0 0 14px var(--kg2);outline:none}',
      '.eldr-tb-hosted{border-color:rgba(255,255,255,.07);border-left:4px solid var(--k);background:linear-gradient(90deg,var(--kg),rgba(14,16,19,.92) 60%),radial-gradient(120% 140% at 0% 0%,var(--kg),transparent 60%)}',   // 1.16.0
      '.eldr-tb-hosted .eldr-tb-title{color:#f4efff}',
      '.eldr-tb-hosted.eldr-tb-on{box-shadow:0 0 0 1px var(--kg2),0 0 18px -4px var(--kg2)}',
      '@keyframes eldr-tb-hpulse{0%,100%{box-shadow:0 0 0 1px var(--kg2),0 0 12px -6px var(--kg2)}50%{box-shadow:0 0 0 1px var(--kg2),0 0 22px -2px var(--kg2)}}',
      '@media (prefers-reduced-motion:no-preference){.eldr-tb-hosted.eldr-tb-on{animation:eldr-tb-hpulse 3.2s ease-in-out infinite}}',
      '.eldr-tb-x{position:absolute;top:6px;right:6px;width:24px;height:24px;border:0;border-radius:50%;background:none;color:#6f6b62;font:16px/1 system-ui,sans-serif;cursor:pointer}',
      '.eldr-tb-x:hover,.eldr-tb-x:focus-visible{color:#d9d6cc;background:rgba(255,255,255,.06);outline:none}',
      '.eldr-tb a{color:inherit}',
      // small screens: names and dates first, the lines open on a tap
      '@media (max-width:760px){',
      ' .eldr-tb-row{justify-content:flex-start;gap:4px 14px;padding:7px 40px 7px 12px}',
      ' .eldr-tb-text,.eldr-tb-next{display:none}',
      ' .eldr-tb-more{display:block}',
      ' .eldr-tb-seg{flex-wrap:wrap;gap:4px 8px}',
      ' .eldr-tb-sep{display:none}',
      ' .eldr-tb-det{text-align:left;padding:0 40px 9px 12px}',
      ' .eldr-tb-det div{margin-top:3px}',
      ' .eldr-tb-bn{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;padding:8px 12px}',
      ' .eldr-tb-card{flex:0 0 88%;scroll-snap-align:start;flex-wrap:wrap;align-items:flex-start}',
      ' .eldr-tb-body{flex:1 1 calc(100% - 60px)}',
      ' .eldr-tb-go{margin-left:auto}',
      ' .eldr-tb-bn:has(> :only-child) .eldr-tb-card{flex-basis:100%}',
      '}',
      // 1.1.1: while the shop has its menu, cart or a pop-up open (it locks the page's scrolling), keep out of the way
      '.eldr-tb.eldr-tb-under{visibility:hidden}',
      // 1.8.0: the giveaway banner, gold and green
      '.eldr-tb-card.eldr-tb-gw{border:1px solid rgba(212,175,55,.55);border-left:3px solid #D4AF37;background:linear-gradient(100deg,rgba(212,175,55,.22),rgba(82,183,136,.16) 45%,rgba(14,16,19,.92) 80%);box-shadow:0 0 0 1px rgba(82,183,136,.25),0 0 18px rgba(212,175,55,.18)}',
      '.eldr-tb-gw .eldr-tb-label{background:linear-gradient(90deg,#D4AF37,#52B788)}',
      '.eldr-tb-gw .eldr-tb-go{background:linear-gradient(90deg,#D4AF37,#52B788);color:#07080a;border-color:transparent}',
      '@media (prefers-reduced-motion:no-preference){.eldr-tb-gw{animation:eldrTbGw 4.5s ease-in-out infinite}}',
      '@keyframes eldrTbGw{0%,100%{box-shadow:0 0 0 1px rgba(82,183,136,.25),0 0 14px rgba(212,175,55,.14)}50%{box-shadow:0 0 0 1px rgba(82,183,136,.45),0 0 24px rgba(212,175,55,.3)}}',
      '@media (prefers-reduced-motion:reduce){.eldr-tb-fx{display:none}.eldr-tb-glow{animation:none}}'
    ].join('\n');
    document.head.appendChild(el('style', { id: 'eldr-tb-style', text: css }));
  }

  // ------------------------------------------------------------------ the event strip
  function hexA(c, a) {   // #rgb / #rrggbb -> rgba()
    c = color(c, GOLD).slice(1); if (c.length === 3) c = c.replace(/./g, '$&$&'); c = c.slice(0, 6);
    var n = parseInt(c, 16); return 'rgba(' + (n >> 16 & 255) + ',' + (n >> 8 & 255) + ',' + (n & 255) + ',' + a + ')';
  }

  function particles(evs) {
    var fx = el('div', { class: 'eldr-tb-fx', 'aria-hidden': 'true' });
    var kinds = [];
    evs.forEach(function (e) { var p = (e.look && e.look.particles) || ''; if (/^(snow|motes|embers|stars|ash|smoke|flares|coins)$/.test(p)) kinds.push({ k: p, c: color(e.look.glow, color(e.look.accent, GOLD)) }); });
    if (!kinds.length) return fx;
    var total = Math.min(26, 14 + 6 * (kinds.length - 1)), per = Math.ceil(total / kinds.length);
    kinds.forEach(function (k, ki) {
      for (var i = 0; i < per; i++) {
        var dur = 5 + Math.random() * 6, delay = -Math.random() * dur;
        var st = { left: (Math.random() * 100).toFixed(1) + '%', '--c': k.c, 'animation-duration': dur.toFixed(1) + 's', 'animation-delay': delay.toFixed(1) + 's' };
        if (k.k === 'stars' || k.k === 'flares') st.top = (10 + Math.random() * 80).toFixed(0) + '%';
        fx.appendChild(el('span', { class: k.k, style: st }));
      }
    });
    return fx;
  }

  function candles(e, today) {
    var c = e.candles; if (!c || !Array.isArray(c.weeks)) return null;
    var lit = c.lit || [], cur = null;
    c.weeks.forEach(function (w) { if (w.from <= today && today <= w.to) cur = w; });
    var row = el('span', { class: 'eldr-tb-candles', title: lit.length + ' of ' + c.weeks.length + ' candles lit' },
      c.weeks.map(function (w) { return el('i', { class: (lit.indexOf(w.n) >= 0 ? 'on' : '') + (cur && cur.n === w.n ? ' now' : '') }); }));
    var bits = [row];
    if (cur && cur.rune) {
      var on = lit.indexOf(cur.n) >= 0;
      bits.push(el('span', { class: 'eldr-tb-rune' }, [el('b', { text: (cur.glyph ? cur.glyph + ' ' : '') + cur.rune }),
        on ? ' is awake' + (cur.what ? ': ' + cur.what : '') : ' waits for this week’s first stream']));
    }
    return bits;
  }

  // 1.18.0 (27 Dec): nothing runs, but a season or the fair starts within data-eldr-next-days (7): a quieter strip saying so
  function drawComing(e, today) {
    var a = color(e.look && e.look.accent, GOLD), g = color(e.look && e.look.glow, a);
    var wrap = el('div', { class: 'eldr-tb-ev eldr-tb-soon', role: 'region', 'aria-label': 'Coming up',
      style: { '--eldr-tb-glow': 'radial-gradient(ellipse 55% 160% at 50% 50%,' + hexA(g, .22) + ',transparent 70%)',
               '--eldr-tb-line': 'linear-gradient(90deg,transparent,' + hexA(a, .6) + ',transparent)' } });
    wrap.appendChild(el('div', { class: 'eldr-tb-glow' }));
    var seg = el('div', { class: 'eldr-tb-seg', style: { '--a': a, '--g': hexA(g, .5) } }, [
      el('span', { class: 'eldr-tb-sig' + (/^(diamond|ring|star)$/.test(e.look && e.look.sig || '') ? ' ' + e.look.sig : '') }),
      el('span', { class: 'eldr-tb-when', text: 'Coming · ' }),
      el('span', { class: 'eldr-tb-name', text: e.name }),
      el('span', { class: 'eldr-tb-when', text: (e.kind === 'fair' ? 'Fair · ' : '') + soonText(e.from, today) })
    ]);
    if (e.text) seg.appendChild(el('span', { class: 'eldr-tb-text', title: e.text, text: e.text }));
    wrap.appendChild(el('div', { class: 'eldr-tb-row' }, [seg]));
    return wrap;
  }
  function drawEvents(evs, nxt, today) {
    var glows = evs.map(function (e) { return color(e.look && e.look.glow, color(e.look && e.look.accent, GOLD)); });
    var accents = evs.map(function (e) { return color(e.look && e.look.accent, GOLD); });
    // blended background: one soft glow per event, spread across the strip, highest priority in the middle-left
    var layers = glows.map(function (g, i) {
      var x = evs.length === 1 ? 50 : Math.round(15 + 70 * i / (evs.length - 1));
      return 'radial-gradient(ellipse 55% 160% at ' + x + '% 50%,' + hexA(g, .42) + ',transparent 70%)';
    });
    var line = accents.length === 1 ? 'linear-gradient(90deg,transparent,' + accents[0] + ',transparent)'
      : 'linear-gradient(90deg,transparent,' + accents.join(',') + ',transparent)';
    var wrap = el('div', { class: 'eldr-tb-ev', role: 'region', 'aria-label': 'Events running now', style: { '--eldr-tb-glow': layers.join(','), '--eldr-tb-line': line } });
    wrap.appendChild(el('div', { class: 'eldr-tb-glow' }));
    wrap.appendChild(particles(evs));
    var row = el('div', { class: 'eldr-tb-row' });
    var compact = evs.length > 1 || !!evs[0].candles;   // the lines go behind the ▾ button
    evs.forEach(function (e, i) {
      var a = accents[i], g = glows[i];
      if (i > 0) row.appendChild(el('span', { class: 'eldr-tb-sep', style: { '--l': hexA(accents[i - 1], .8), '--r': hexA(a, .8) } }));
      var seg = el('div', { class: 'eldr-tb-seg' + (e.side === 'curse' ? ' eldr-tb-curse' : ''), style: { '--a': a, '--g': hexA(g, .7) } }, [
        el('span', { class: 'eldr-tb-sig' + (/^(diamond|ring|star)$/.test(e.look && e.look.sig || '') ? ' ' + e.look.sig : '') }),
        el('span', { class: 'eldr-tb-name', text: e.name }),
        el('span', { class: 'eldr-tb-when', text: (e.kind === 'omen' ? (e.side === 'curse' ? 'Curse · ' : 'Omen · ') : e.kind === 'fair' ? 'Fair · ' : '') + untilText(e, today) })
      ]);
      var cd = candles(e, today); if (cd) cd.forEach(function (n) { seg.appendChild(n); });
      if (e.text && !compact) seg.appendChild(el('span', { class: 'eldr-tb-text', title: e.text, text: e.text }));
      else if (e.text) seg.title = e.text;
      row.appendChild(seg);
    });
    if (nxt && OPT('next', '1') !== '0') {
      var na = color(nxt.look && nxt.look.accent, GOLD);
      row.appendChild(el('span', { class: 'eldr-tb-next', style: { '--a': na } }, ['Next: ', el('b', { text: nxt.name }), ' · ' + short(nxt.from)]));
    }
    wrap.appendChild(row);
    // what each event does: inline for one event on wide screens, else behind the ▾ button
    var det = el('div', { class: 'eldr-tb-det' }, evs.filter(function (e) { return e.text; }).map(function (e, i) {
      return el('div', { style: { '--a': color(e.look && e.look.accent, GOLD) } }, [el('b', { text: e.name }), ' ', e.text]);
    }));
    wrap.appendChild(det);
    if (compact) wrap.classList.add('eldr-tb-multi');
    var more = el('button', { class: 'eldr-tb-more', type: 'button', 'aria-expanded': 'false', 'aria-label': 'Show what the events do', text: '▾',
      onclick: function () { var o = wrap.classList.toggle('eldr-tb-open'); more.setAttribute('aria-expanded', o ? 'true' : 'false'); more.textContent = o ? '▴' : '▾'; } });
    wrap.appendChild(more);
    return wrap;
  }

  // ------------------------------------------------------------------ the banners
  function drawBanner(p, today) {
    var charity = p.type === 'charity';
    var k = charity ? GREEN : GOLD;
    var link = safeUrl(p.bannerLink) || safeUrl(p.link);   // 1.11.0: the banner's own counted link (/go/<id>/banner) when there is one
    var logo = p.logo ? (safeUrl(p.logo) || (/^[\w\/.-]+$/.test(p.logo) ? BASE + 'data/' + p.logo : '')) : '';
    var extra = [];
    if (charity && p.charity) {
      var c = p.charity;
      extra.push(el('div', { class: 'eldr-tb-extra' }, [el('b', { text: c.raised || '0' }), c.goal ? ' raised of ' + c.goal : ' raised',
        c.donors ? ' · ' + c.donors + (c.donors === 1 ? ' donor' : ' donors') : '', c.matched ? ' · ' + c.matched + ' matched' : '']));
      if (c.pct != null && c.pct >= 0) extra.push(el('div', { class: 'eldr-tb-prog' + (Date.now() - T0 < 6000 ? ' eldr-grow' : ''), role: 'progressbar', 'aria-valuemin': '0', 'aria-valuemax': '100', 'aria-valuenow': String(Math.round(c.pct)) },
        el('i', { style: { width: Math.max(2, Math.min(100, c.pct)).toFixed(1) + '%' } })));
    }
    if (p.giveaway && p.giveaway.prize) extra.push(el('div', { class: 'eldr-tb-extra' }, ['Giveaway: ', el('b', { text: p.giveaway.prize }),
      p.giveaway.enter ? ' · type ' : null, p.giveaway.enter ? el('code', { text: p.giveaway.enter }) : null, p.giveaway.enter ? ' in chat' : null]));
    var code = (p.codes || []).filter(function (x) { return x && x.code && (!x.expires || x.expires >= today); })[0];
    if (code) extra.push(el('div', { class: 'eldr-tb-extra' }, ['Code ', el('code', { text: code.code }), code.text ? ' ' + code.text : '']));
    var cw = campLive(p) && p.campaign.commands ? p.campaign.commands.filter(Boolean) : [];   // 1.15.0: the campaign's own commands
    if (cw.length) extra.push(el('div', { class: 'eldr-tb-extra' }, ['In chat: '].concat(cw.map(function (w, i) { return el('code', { text: (i ? ' ' : '') + w }); }))));
    var hideKey = hideKeyOf(p);
    var camp = campLive(p) ? p.campaign : null;
    var lbl = p.label || (charity ? 'Charity' : 'Ad');
    var adToo = !charity && !/\b(ad|ads|advert|advertising|annons|reklam|sponsored|paid)\b/i.test(lbl);   // the label and Ad, as on the Partners page
    var card = el('div', { class: 'eldr-tb-card', style: { '--k': k, '--kg': hexA(k, .14), '--kg2': hexA(k, .45) } }, [
      logo ? el('img', { class: 'eldr-tb-logo', src: logo, alt: '', loading: 'lazy', decoding: 'async' }) : null,
      el('div', { class: 'eldr-tb-body' }, [
        el('div', { class: 'eldr-tb-top' }, [
          el('span', { class: 'eldr-tb-label', text: lbl }),   // the disclosure label always shows
          adToo ? el('span', { class: 'eldr-tb-label', text: 'Ad' }) : null,
          el('span', { class: 'eldr-tb-title', text: camp ? p.name + ' · ' + camp.name : p.name }),
          p.start && today < p.start ? el('span', { class: 'eldr-tb-end', text: 'starts ' + soonText(p.start, today) })   // 1.18.0
            : camp && camp.end ? el('span', { class: 'eldr-tb-end', 'data-ends': String(camp.endsAt || ''), text: endsIn(camp, today) || 'until ' + short(camp.end) })
            : p.end ? el('span', { class: 'eldr-tb-end', text: (p.end === today ? 'last day' : 'until ' + short(p.end)) }) : null
        ]),
        p.blurb ? el('div', { class: 'eldr-tb-blurb', text: p.blurb }) : null
      ].concat(extra)),
      link ? el('a', { class: 'eldr-tb-go', href: link, target: '_blank', rel: charity ? 'noopener' : 'sponsored noopener', text: charity ? 'Donate' : 'Visit' }) : null,
      el('button', { class: 'eldr-tb-x', type: 'button', 'aria-label': 'Hide ' + p.name, title: 'Hide', text: '×',
        onclick: function () { store(hideKey, '1'); var w = card.parentNode; card.remove(); if (w && !w.children.length && w.parentNode) w.parentNode.remove(); } })
    ]);
    return card;
  }

  // 1.8.0 (4 Dec): the giveaway, from the forge (one giveaway for stream chat, Discord and the members' page)
  function drawGiveaway(g, site) {
    var hideKey = 'eldr-tb-hide-gw-' + (g.name || '') + '-' + (g.started || '');
    if (load_hidden(hideKey)) return null;
    var how = g.fullCost ? (Number(g.cost).toLocaleString('en') + ' Madness a ticket' + (g.discount ? ' (happy hour -' + g.discount + '%)' : '')) : 'Free to enter';
    var page = site && site.membersPage ? safeUrl(site.membersPage) : '';
    var card = el('div', { class: 'eldr-tb-card eldr-tb-gw' }, [
      el('div', { class: 'eldr-tb-body' }, [
        el('div', { class: 'eldr-tb-top' }, [
          el('span', { class: 'eldr-tb-label', text: 'Giveaway' }),
          g.partner ? el('span', { class: 'eldr-tb-label', text: 'Ad' }) : null,
          el('span', { class: 'eldr-tb-title', text: g.name + (g.partner ? ' · from ' + g.partner : '') }),
          el('span', { class: 'eldr-tb-end', text: g.status === 'locked' ? 'entries locked' : (g.entrants || 0) + (g.entrants === 1 ? ' entrant' : ' entrants') })
        ]),
        el('div', { class: 'eldr-tb-extra' }, [how + ', up to ' + g.max + ' tickets. Enter on stream (', el('code', { text: g.tag || '!ticket' }),
          '), in Discord (', el('code', { text: '/giveaway enter' }), ')' + (page ? ' or on the members\u2019 page' : '') + '. One entry per person.']),
        g.terms ? el('div', { class: 'eldr-tb-blurb', text: 'Terms: ' + g.terms }) : null
      ]),
      page && g.status === 'open' ? el('a', { class: 'eldr-tb-go', href: page, target: '_top', text: 'Enter' }) : null,
      el('button', { class: 'eldr-tb-x', type: 'button', 'aria-label': 'Hide the giveaway', title: 'Hide', text: '×',
        onclick: function () { store(hideKey, '1'); var w = card.parentNode; card.remove(); if (w && !w.children.length && w.parentNode) w.parentNode.remove(); } })
    ]);
    return card;
  }
  function load_hidden(k) { try { return localStorage.getItem(k) === '1'; } catch (e) { return false; } }
  var siteInfo = null;
  // 1.16.0: the events Dave hosts, from the forge
  function loadHosted() {
    if (OPT('hosted', '1') === '0' || OPT('banners', '1') === '0') return Promise.resolve(null);
    var p = siteInfo ? Promise.resolve(siteInfo) : load('site.json').then(function (s) { siteInfo = s || {}; return siteInfo; });
    return p.then(function (s) {
      var api = s && s.staffApi ? String(s.staffApi).replace(/\/+$/, '') : '';
      if (!api) return null;
      return fetch(api + '/web/hosted', { cache: 'no-store', credentials: 'omit' }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; });
    }).catch(function () { return null; });
  }
  function hostedWhen(h) {
    var now = nowUnix();
    function hm(u) { var d = new Date(u * 1000); return ('0' + d.getHours()).slice(-2) + ':' + ('0' + d.getMinutes()).slice(-2); }
    if (h.start <= now) return 'now, until ' + hm(h.end);
    var mins = Math.round((h.start - now) / 60);
    if (mins < 60) return 'starts in ' + Math.max(1, mins) + ' min';
    var d = new Date(h.start * 1000), td = new Date(now * 1000), tm = new Date((now + 86400) * 1000);
    var same = function (x, y) { return x.getFullYear() === y.getFullYear() && x.getMonth() === y.getMonth() && x.getDate() === y.getDate(); };
    if (same(d, td)) return 'today ' + hm(h.start);
    if (same(d, tm)) return 'tomorrow ' + hm(h.start);
    var wd = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][d.getDay()], mo = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][d.getMonth()];
    return wd + ' ' + d.getDate() + ' ' + mo + ', ' + hm(h.start);
  }
  function drawHosted(h) {
    var hideKey = 'eldrTbHide:hosted:' + h.occ;
    if (load_hidden(hideKey)) return null;
    var k = /^#[0-9a-fA-F]{6}$/.test(h.hue || '') ? h.hue : VIOLET;
    var link = safeUrl(h.link);
    var coming = (h.rsvp && h.coming > 0) ? (h.coming + (h.running ? ' here or coming' : ' coming')) : '';   // 1.19.0: the Discord RSVP count
    var bits = [h.where, h.host ? 'hosted by ' + h.host : '', coming].filter(Boolean).join(' \u00b7 ');
    var card = el('div', { class: 'eldr-tb-card eldr-tb-hosted' + (h.running ? ' eldr-tb-on' : ''), style: { '--k': k, '--kg': hexA(k, .16), '--kg2': hexA(k, .45) } }, [
      el('div', { class: 'eldr-tb-body' }, [
        el('div', { class: 'eldr-tb-top' }, [
          el('span', { class: 'eldr-tb-label', text: h.label || 'Event' }),
          el('span', { class: 'eldr-tb-title', text: h.name }),
          el('span', { class: 'eldr-tb-end', 'data-hosted': h.occ, text: hostedWhen(h) })
        ]),
        h.blurb ? el('div', { class: 'eldr-tb-blurb', text: h.blurb }) : null,
        bits ? el('div', { class: 'eldr-tb-extra', text: bits }) : null
      ]),
      link ? el('a', { class: 'eldr-tb-go', href: link, target: '_blank', rel: 'noopener', text: h.linkText || 'Join' }) : null,
      el('button', { class: 'eldr-tb-x', type: 'button', 'aria-label': 'Hide ' + h.name, title: 'Hide', text: '\u00d7',
        onclick: function () { store(hideKey, '1'); var w = card.parentNode; card.remove(); if (w && !w.children.length && w.parentNode) w.parentNode.remove(); } })
    ]);
    return card;
  }

  function loadGiveaway() {
    if (OPT('giveaway', '1') === '0') return Promise.resolve(null);
    var p = siteInfo ? Promise.resolve(siteInfo) : load('site.json').then(function (s) { siteInfo = s || {}; return siteInfo; });
    return p.then(function (s) {
      var api = s && s.staffApi ? String(s.staffApi).replace(/\/+$/, '') : '';
      if (!api) return null;
      return fetch(api + '/web/giveaway', { cache: 'no-store', credentials: 'omit' }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; });
    }).catch(function () { return null; });
  }

  // ------------------------------------------------------------------ mount
  var root = null, lastSig = '', lastData = null;
  function mountPoint() {
    if (root && root.isConnected) return root;
    root = el('div', { class: 'eldr-tb', id: 'eldr-tb', 'data-eldr-bar-version': VERSION });
    var sel = OPT('mount', ''), host = sel ? document.querySelector(sel) : null;
    if (host) host.appendChild(root);
    else {
      // Fourthwall: above the sticky header, at the top of the page; anywhere else: first thing in <body>
      var page = document.querySelector('.page');
      if (page) page.insertBefore(root, page.firstChild); else document.body.insertBefore(root, document.body.firstChild);
    }
    return root;
  }

  function render(evData, ptData, gwData, hsData) {
    lastData = [evData, ptData, gwData, hsData];
    var hs = hsData && hsData.events ? hsData.events.filter(function (h) { return h && h.name && h.end > nowUnix() && h.start - nowUnix() <= aheadDays() * 86400; }) : [];
    var gw = gwData && gwData.running ? gwData : null;
    var today = todayStr();
    var evs = OPT('events', '1') === '0' ? [] : runningEvents(evData, today);
    var nxt = OPT('events', '1') === '0' ? null : nextEvent(evData, today, evs);   // 1.18.0: also when nothing runs (the Coming strip)
    if (OPT('next', '1') === '0') nxt = null;
    var bns = OPT('banners', '1') === '0' ? [] : bannerPartners(ptData, today);
    var sig = JSON.stringify([today, gw && [gw.name, gw.status, gw.entrants, gw.cost], evs, nxt && nxt.id, bns.map(function (b) { return [b.id, b.charity && b.charity.raised, b.giveaway && b.giveaway.status, b.blurb, campLive(b) && b.campaign.name]; }), hs.map(function (h) { return [h.occ, h.running, h.name, h.blurb]; })]);
    if (sig === lastSig && root && root.isConnected) return;
    lastSig = sig;
    var r = mountPoint();
    while (r.firstChild) r.removeChild(r.firstChild);
    var gwCard = gw ? drawGiveaway(gw, siteInfo) : null;
    var hsCards = hs.map(drawHosted).filter(Boolean);
    if (!evs.length && !nxt && !bns.length && !gwCard && !hsCards.length) { r.style.display = 'none'; return; }
    r.style.display = '';
    r.classList.toggle('eldr-tb-under', overlayOpen());
    if (evs.length) r.appendChild(drawEvents(evs, nxt, today));
    else if (nxt) r.appendChild(drawComing(nxt, today));
    if (bns.length || gwCard || hsCards.length) r.appendChild(el('div', { class: 'eldr-tb-bnwrap', role: 'region', 'aria-label': 'Our events, giveaway, charity and sponsors' },
      el('div', { class: 'eldr-tb-bn' }, hsCards.concat(gwCard ? [gwCard] : []).concat(bns.map(function (b) { return drawBanner(b, today); })))));
  }

  // 1.10.0 (16 Dec): the banners' "ends in" keeps counting, and a deal that runs out goes without a reload
  function tickEnds() {
    if (!root || !root.isConnected || !lastData) return;
    var over = false, today = todayStr();
    Array.prototype.forEach.call(root.querySelectorAll('.eldr-tb-end[data-ends]'), function (n) {
      var at = Number(n.getAttribute('data-ends')) || 0;
      if (!at) return;
      if (at <= nowUnix()) { over = true; return; }
      var t = endsIn({ endsAt: at }, today); if (t && n.textContent !== t) n.textContent = t;
    });
    var hs = lastData[3] && lastData[3].events ? lastData[3].events : [];
    Array.prototype.forEach.call(root.querySelectorAll('.eldr-tb-end[data-hosted]'), function (n) {   // 1.16.0: "starts in 12 min"
      var h = hs.filter(function (x) { return x.occ === n.getAttribute('data-hosted'); })[0];
      if (h) { var t = hostedWhen(h); if (n.textContent !== t) n.textContent = t; }
    });
    if (hs.some(function (h) { return h.end <= nowUnix() || (h.start <= nowUnix() && !h.running); })) {
      hs.forEach(function (h) { h.running = h.start <= nowUnix(); });
      over = true;
    }
    if (over) { lastSig = ''; render(lastData[0], lastData[1], lastData[2], lastData[3]); }
  }

  function refresh() {
    if (document.hidden) return;
    Promise.all([OPT('events', '1') === '0' ? null : load('events.json'), OPT('banners', '1') === '0' ? null : load('partners.json'), loadGiveaway(), loadHosted()])
      .then(function (d) { injectStyles(); render(d[0], d[1], d[2], d[3]); })
      .catch(function (e) { if (window.console) console.warn('[eldr bar]', e); });
  }

  // 1.1.1: Fourthwall locks the page's scrolling while its menu drawer, cart or a pop-up is open. The bar sits on the
  // lowest layer already; this also hides it then, in case a theme draws its drawer underneath the page.
  function overlayOpen() {
    try {
      var b = getComputedStyle(document.body), h = getComputedStyle(document.documentElement);
      return b.overflow === 'hidden' || b.overflowY === 'hidden' || h.overflow === 'hidden' || h.overflowY === 'hidden' || b.position === 'fixed';
    } catch (e) { return false; }
  }
  function watchOverlays() {
    var sync = function () { if (root) root.classList.toggle('eldr-tb-under', overlayOpen()); };
    if (window.MutationObserver) {
      var mo = new MutationObserver(sync);
      mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'style'] });
      mo.observe(document.body, { attributes: true, attributeFilter: ['class', 'style'] });
    }
    window.addEventListener('resize', sync);
    sync();
  }

  // 1.2.0: the green shine on "The Ledger" in Fourthwall's menu
  function glowStyles() {
    if (document.getElementById('eldr-glow-style')) return;
    var st = document.createElement('style'); st.id = 'eldr-glow-style';
    st.textContent = [
      'a.eldr-glow,a.eldr-glow *{color:' + GREEN + ' !important;text-shadow:0 0 6px rgba(82,183,136,.55),0 0 14px rgba(82,183,136,.25);transition:text-shadow .3s ease}',
      'a.eldr-glow:hover,a.eldr-glow:focus-visible,a.eldr-glow:hover *{text-shadow:0 0 8px rgba(82,183,136,.8),0 0 20px rgba(82,183,136,.4)}',
      '@keyframes eldr-glow-pulse{0%,100%{text-shadow:0 0 5px rgba(82,183,136,.45),0 0 12px rgba(82,183,136,.2)}50%{text-shadow:0 0 8px rgba(82,183,136,.75),0 0 20px rgba(82,183,136,.35)}}',
      '@media (prefers-reduced-motion:no-preference){a.eldr-glow{animation:eldr-glow-pulse 3.6s ease-in-out infinite}}'
    ].join('\n');
    document.head.appendChild(st);
  }
  function markGlow() {
    var opt = OPT('glow', '1');
    var links = document.querySelectorAll('header a[href], nav a[href], [class*="header"] a[href], [class*="menu"] a[href], [class*="drawer"] a[href], [class*="nav"] a[href]');
    if (opt === '0') { markVoiceGlow(links); markMemberGlow(links); return; }
    var part = (opt === '1' ? 'ledger' : opt).toLowerCase();
    for (var i = 0; i < links.length; i++) {
      var a = links[i];
      if (a.classList.contains('eldr-glow') || (root && root.contains(a)) || (a.closest && a.closest('.eldr-site'))) continue;
      var href = (a.getAttribute('href') || '').toLowerCase(), txt = (a.textContent || '').replace(/\s+/g, ' ').trim().toLowerCase();
      var hit = (href.indexOf('/pages/') >= 0 && href.indexOf(part) >= 0) || txt === 'the ledger' || txt === 'the eldritch ledger';
      if (hit && txt.length < 40) { glowStyles(); a.classList.add('eldr-glow'); }
    }
    markVoiceGlow(links);
    markMemberGlow(links);
  }
  // 1.12.0 (20 Dec): the same shine in violet on the voice acting page's menu entry (/pages/voice…, or "Voice"/"Voice acting");
  // data-eldr-voice-glow="0" turns it off, or names another part of the address
  function voiceGlowStyles() {
    if (document.getElementById('eldr-vglow-style')) return;
    var st = document.createElement('style'); st.id = 'eldr-vglow-style';
    st.textContent = [
      'a.eldr-vglow,a.eldr-vglow *{color:' + VIOLET + ' !important;text-shadow:0 0 6px rgba(167,139,250,.55),0 0 14px rgba(167,139,250,.25);transition:text-shadow .3s ease}',
      'a.eldr-vglow:hover,a.eldr-vglow:focus-visible,a.eldr-vglow:hover *{text-shadow:0 0 8px rgba(167,139,250,.8),0 0 20px rgba(167,139,250,.4)}',
      '@keyframes eldr-vglow-pulse{0%,100%{text-shadow:0 0 5px rgba(167,139,250,.45),0 0 12px rgba(167,139,250,.2)}50%{text-shadow:0 0 8px rgba(167,139,250,.75),0 0 20px rgba(167,139,250,.35)}}',
      '@media (prefers-reduced-motion:no-preference){a.eldr-vglow{animation:eldr-vglow-pulse 3.6s ease-in-out infinite}}'
    ].join('\n');
    document.head.appendChild(st);
  }
  function markVoiceGlow(links) {
    var opt = OPT('voice-glow', '1');
    if (opt === '0') return;
    var part = (opt === '1' ? '/pages/voice' : opt).toLowerCase();
    for (var i = 0; i < links.length; i++) {
      var a = links[i];
      if (a.classList.contains('eldr-vglow') || a.classList.contains('eldr-glow') || (root && root.contains(a)) || (a.closest && a.closest('.eldr-site, .eldr-lm, .eldr-lm-sub'))) continue;
      var href = (a.getAttribute('href') || '').toLowerCase(), txt = (a.textContent || '').replace(/\s+/g, ' ').trim().toLowerCase();
      if ((href.indexOf(part) >= 0 || txt === 'voice' || txt === 'voice acting' || txt === 'voiceover' || txt === 'work with me' || txt === 'work with eldritzh') && txt.length < 40) { voiceGlowStyles(); a.classList.add('eldr-vglow'); }
    }
  }

  // 1.5.0: a small dropdown on "The Ledger" in the shop's menu with the pages people look for most.
  // 1.14.0 (20 Dec): the same dropdown in violet on "Work with me" (Dave: "especially the work with me in purple"):
  // nav.txt's Work with me pages that have an address and its "Links: Work with me" lines (the media kit), then
  // "Every link" (the Links page). While the shop's menu has a Work with me entry, the Ledger's own dropdown holds its
  // games (My character, The Delve, Night Fishing, Commands) and Partners and Charity live under Work with me.
  var LM_DEFAULT = {
    partners: { label: 'Partners', url: '/pages/partners', text: "The stream's partners, their links and codes" },
    charity: { label: 'Charity', url: '/pages/charity', text: "The cause we're raising for now" },
    investigator: { label: 'My character', url: '/pages/investigator', text: 'Look yourself up: levels, titles, talents' },
    deep: { label: 'The Delve', url: '/pages/the-deep', text: 'Descend, raid and gear up' },
    fishing: { label: 'Night Fishing', url: '/pages/night-fishing', text: 'The waters and the big catches' },
    commands: { label: 'Commands', url: '/pages/commands', text: 'Everything you can type in chat' },
    aboutme: { label: 'About Eldritzh', url: '', text: 'Who Dave is and what he does' },
    voice: { label: 'Voice Acting', url: '', text: 'Characters, creatures and narration' },
    mediakit: { label: 'Media kit', url: '', text: 'Audience, rates and past work' },
    hub: { label: 'The Ledger', url: '/pages/ledger', text: '' },
    links: { label: 'Links', url: '/pages/links', text: '' }
  };
  var LM_MARK = { partners: '✦', charity: '♥', investigator: '⚲', deep: '⛧', fishing: '≈', commands: '›', aboutme: '❖', voice: '♪', mediakit: '◆' };
  var lmNav = null, lmFor = null, lmCloseT = null, lmLoading = false, lmAt = 0, lmWork = false;
  function lmById() {
    var byId = {};
    if (lmNav && Array.isArray(lmNav.pages)) lmNav.pages.forEach(function (p) { if (p && p.page) byId[String(p.page).toLowerCase()] = p; });
    return byId;
  }
  function lmPick(byId, id, ownText) {
    var n = byId[id] || {}, d = LM_DEFAULT[id] || {};
    var url = String(n.url || d.url || '');
    if (!/^(\/[^\/]|https:\/\/)/i.test(url)) return null;   // own pages or full addresses only (a page without an address stays out)
    return { id: id, label: n.label || d.label || id, url: url, text: d.text || (ownText ? String(n.text || '').split(/[.;]/)[0] : n.text) || '' };
  }
  var MENUS = {
    ledger: { id: 'ledger', c: GREEN, rgb: '82,183,136', name: 'The Ledger', more: 'More Ledger pages', all: 'Every page', allId: 'hub',
      want: function () {
        var opt = String(OPT('ledger-menu', '1'));
        return (opt === '1' ? (lmWork ? 'investigator,deep,fishing,commands' : 'partners,charity,investigator') : opt).toLowerCase().split(',').map(function (s) { return s.trim(); }).filter(Boolean);
      },
      match: function (href, txt) { return href.indexOf('/pages/ledger') >= 0 || txt === 'the ledger' || txt === 'the eldritch ledger'; } },
    work: { id: 'work', c: VIOLET, rgb: '167,139,250', name: 'Work with me', more: 'More ways to work with Dave', all: 'Every link', allId: 'links',
      want: function () {
        var opt = String(OPT('work-menu', '1'));
        if (opt !== '1') return opt.toLowerCase().split(',').map(function (s) { return s.trim(); }).filter(Boolean);
        var ids = [];
        ((lmNav && lmNav.pages) || []).forEach(function (p) { if (p && p.page && /^(work with me|links\s*:\s*work with me)$/i.test(p.group || '') && ids.indexOf(p.page) < 0) ids.push(String(p.page).toLowerCase()); });
        return ids.length ? ids : ['partners', 'charity'];
      },
      match: function (href, txt) { return txt === 'work with me' || txt === 'work with eldritzh' || href.indexOf('/pages/work-with-me') >= 0; } }
  };
  function lmPages(M) {
    var byId = lmById();
    return { items: M.want().map(function (id) { return lmPick(byId, id, M.id === 'work'); }).filter(Boolean), hub: lmPick(byId, M.allId) };
  }
  function lmStyles() {
    if (document.getElementById('eldr-lm-style')) return;
    var st = document.createElement('style'); st.id = 'eldr-lm-style';
    st.textContent = [
      'a.eldr-lm-host{white-space:nowrap !important;display:inline-flex !important;align-items:center !important;flex-direction:row !important}',
      '.eldr-lm-caret{all:initial;display:inline-flex;align-items:center;justify-content:center;flex:none;width:16px;height:16px;margin-left:6px;vertical-align:middle;cursor:pointer;border-radius:4px;color:var(--lm-c);transition:transform .2s ease,background .2s ease}',
      '.eldr-lm-caret:hover,.eldr-lm-caret:focus-visible{background:rgba(var(--lm-rgb),.12);outline:none}',
      '.eldr-lm-caret svg{width:10px;height:10px;display:block;filter:drop-shadow(0 0 4px rgba(var(--lm-rgb),.6))}',
      '.eldr-lm-caret[aria-expanded="true"]{transform:rotate(180deg)}',
      '.eldr-lm{all:initial;position:fixed;z-index:2147483000;min-width:240px;max-width:300px;box-sizing:border-box;padding:6px;border-radius:10px;',
      '  background:linear-gradient(180deg,#0e0d12,#07080a);border:1px solid rgba(var(--lm-rgb),.35);',
      '  box-shadow:0 14px 34px rgba(0,0,0,.65),0 0 18px rgba(var(--lm-rgb),.12);font:400 13px/1.35 Montserrat,system-ui,sans-serif;color:#d9d6cc;',
      '  opacity:0;transform:translateY(-4px);pointer-events:none;transition:opacity .15s ease,transform .15s ease}',
      '.eldr-lm.eldr-lm-open{opacity:1;transform:none;pointer-events:auto}',
      '.eldr-lm::before{content:"";position:absolute;top:-6px;left:var(--eldr-lm-x,24px);width:10px;height:10px;transform:rotate(45deg);background:#0e0d12;border-left:1px solid rgba(var(--lm-rgb),.35);border-top:1px solid rgba(var(--lm-rgb),.35)}',
      '.eldr-lm a,.eldr-lm-sub a{all:unset;box-sizing:border-box;display:flex;gap:10px;align-items:flex-start;cursor:pointer;text-decoration:none}',
      '.eldr-lm a{padding:8px 10px;border-radius:7px;color:#d9d6cc}',
      '.eldr-lm a:hover,.eldr-lm a:focus-visible{background:rgba(var(--lm-rgb),.1);outline:none}',
      '.eldr-lm a:hover b,.eldr-lm a:focus-visible b{color:var(--lm-c)}',
      '.eldr-lm i{font-style:normal;width:16px;flex:none;text-align:center;color:' + GOLD + ';font-size:13px;line-height:18px}',
      '.eldr-lm b{display:block;font-weight:600;font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:#ece8dc;transition:color .15s ease}',
      '.eldr-lm small{display:block;margin-top:2px;font-size:11.5px;color:#9a968b;letter-spacing:0;text-transform:none}',
      '.eldr-lm hr{all:initial;display:block;height:1px;margin:4px 8px;background:#1f2328}',
      '.eldr-lm a.eldr-lm-all{padding:7px 10px;font-size:11px;letter-spacing:.1em;text-transform:uppercase;color:#9a968b;justify-content:space-between}',
      '.eldr-lm a.eldr-lm-all:hover,.eldr-lm a.eldr-lm-all:focus-visible{color:var(--lm-c)}',
      // the phone drawer: the same pages as a short indented list under the entry
      '.eldr-lm-sub{display:flex;flex-direction:column;gap:2px;margin:2px 0 8px 14px;padding-left:10px;border-left:1px solid rgba(var(--lm-rgb),.35)}',
      '.eldr-lm-sub a{display:flex !important;align-items:center !important;gap:8px !important;padding:6px 4px !important;font:600 12px/1.3 Montserrat,system-ui,sans-serif;letter-spacing:.1em;text-transform:uppercase;color:inherit;opacity:.85}',
      '.eldr-lm-sub a:hover,.eldr-lm-sub a:focus-visible{opacity:1;color:var(--lm-c)}',
      '.eldr-lm-sub i{font-style:normal;color:' + GOLD + ';width:14px;text-align:center}',
      '@media (prefers-reduced-motion:reduce){.eldr-lm,.eldr-lm-caret{transition:none}}'
    ].join('\n');
    document.head.appendChild(st);
  }
  function lmVars(M) { return { '--lm-c': M.c, '--lm-rgb': M.rgb }; }
  function lmInDrawer(a) {
    if (!a.closest) return false;
    return !!a.closest('[class*="drawer"],[class*="Drawer"],[class*="mobile-menu"],[class*="MobileMenu"],[role="dialog"],aside');
  }
  function lmExt(u) { return /^https:\/\//i.test(u) && !/^https:\/\/([^\/]+\.)?eldritzh\.com(\/|$)/i.test(u); }
  function lmLink(p, kids, attrs) {
    var a = el('a', attrs || {}, kids); a.href = p.url;
    if (lmExt(p.url)) { a.target = '_blank'; a.rel = 'noopener'; }
    return a;
  }
  function lmBuildPop(M) {
    var pg = lmPages(M);
    var box = el('div', { class: 'eldr-lm', id: 'eldr-lm-' + M.id, role: 'menu', 'aria-label': M.name, style: lmVars(M),
      onmouseenter: function () { clearTimeout(lmCloseT); }, onmouseleave: lmLater,
      onkeydown: function (e) { if (e.key === 'Escape') { var f = lmFor; lmClose(); if (f) f.caret.focus(); } },
      onfocusout: function (e) { if (!box.contains(e.relatedTarget) && (!lmFor || e.relatedTarget !== lmFor.caret)) lmLater(); } },
      pg.items.map(function (p) {
        return lmLink(p, [el('i', { 'aria-hidden': 'true', text: LM_MARK[p.id] || '•' }),
          el('span', null, [el('b', { text: p.label + (lmExt(p.url) ? ' ↗' : '') }), p.text ? el('small', { text: p.text }) : null])], { role: 'menuitem' });
      }));
    if (pg.hub) { box.appendChild(el('hr')); box.appendChild(el('a', { class: 'eldr-lm-all', href: pg.hub.url, role: 'menuitem' }, [M.all, el('span', { 'aria-hidden': 'true', text: '→' })])); }
    return box;
  }
  function lmPlace() {
    if (!lmFor || !lmFor.M.pop) return;
    var pop = lmFor.M.pop;
    var r = lmFor.link.getBoundingClientRect(), w = pop.offsetWidth || 260, vw = document.documentElement.clientWidth;
    var left = Math.max(8, Math.min(r.left - 8, vw - w - 8));
    pop.style.top = Math.round(r.bottom + 10) + 'px';
    pop.style.left = Math.round(left) + 'px';
    pop.style.setProperty('--eldr-lm-x', Math.round(Math.max(12, Math.min(w - 22, r.left + Math.min(r.width, 60) / 2 - left))) + 'px');
  }
  function lmOpen(entry) {
    clearTimeout(lmCloseT);
    var M = entry.M;
    if (!M.pop || !M.pop.isConnected) { M.pop = lmBuildPop(M); document.body.appendChild(M.pop); }
    if (!M.pop.classList.contains('eldr-lm-open') || lmFor !== entry) lmAt = Date.now();
    if (lmFor && lmFor !== entry) { lmFor.caret.setAttribute('aria-expanded', 'false'); if (lmFor.M.pop) lmFor.M.pop.classList.remove('eldr-lm-open'); }
    lmFor = entry;
    entry.caret.setAttribute('aria-expanded', 'true');
    lmPlace();
    M.pop.classList.add('eldr-lm-open');
  }
  function lmClose() {
    clearTimeout(lmCloseT);
    if (lmFor) { lmFor.caret.setAttribute('aria-expanded', 'false'); if (lmFor.M.pop) lmFor.M.pop.classList.remove('eldr-lm-open'); }
    lmFor = null;
  }
  function lmLater() { clearTimeout(lmCloseT); lmCloseT = setTimeout(lmClose, 220); }
  function lmAttach(a, M) {
    if (a.getAttribute('data-eldr-lm')) return;
    a.setAttribute('data-eldr-lm', M.id);
    lmStyles();
    var pg = lmPages(M);
    if (!pg.items.length) return;
    if (lmInDrawer(a)) {
      // phone drawer: always open, right under the link (after its list item when there is one)
      var sub = el('div', { class: 'eldr-lm-sub', 'data-eldr-lm-sub': M.id, style: lmVars(M) }, pg.items.map(function (p) {
        return lmLink(p, [el('i', { 'aria-hidden': 'true', text: LM_MARK[p.id] || '•' }), p.label]);
      }));
      var after = (a.parentNode && a.parentNode.tagName === 'LI') ? a.parentNode : a;
      if (after.tagName === 'LI') { var li = el('li', { class: 'eldr-lm-subli', style: { 'list-style': 'none' } }, sub); after.parentNode.insertBefore(li, after.nextSibling); }
      else after.parentNode.insertBefore(sub, after.nextSibling);
      return;
    }
    var caret = el('span', { class: 'eldr-lm-caret', role: 'button', tabindex: '0', 'aria-haspopup': 'true', 'aria-expanded': 'false', 'aria-controls': 'eldr-lm-' + M.id,
      'aria-label': M.more, title: M.more, style: lmVars(M) });
    caret.innerHTML = '<svg viewBox="0 0 10 10" aria-hidden="true"><path d="M1.5 3.2 5 6.8 8.5 3.2" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    var entry = { link: a, caret: caret, M: M };
    caret.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); if (lmFor === entry && M.pop && M.pop.classList.contains('eldr-lm-open')) { if (Date.now() - lmAt > 600) lmClose(); } else { lmOpen(entry); var f = M.pop.querySelector('a'); if (f && e.detail === 0) f.focus(); } });
    caret.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') { e.stopPropagation(); e.preventDefault(); lmOpen(entry); var f = M.pop.querySelector('a'); if (f) f.focus(); } else if (e.key === 'Escape') lmClose(); });
    // hover opens it on a mouse, not on touch (a tap on the link should just go to its page)
    var hover = function (e) { if (e.pointerType && e.pointerType !== 'mouse') return; lmOpen(entry); };
    [a, caret].forEach(function (n) { n.addEventListener('pointerenter', hover); n.addEventListener('pointerleave', function (e) { if (!e.pointerType || e.pointerType === 'mouse') lmLater(); }); });
    // 1.5.1: the arrow sits inside the link, on the same line as its text (a sibling could wrap under it in the shop's menu)
    a.classList.add('eldr-lm-host');
    a.appendChild(caret);
  }
  function markLedgerMenu() {
    var links = document.querySelectorAll('header a[href], nav a[href], [class*="header"] a[href], [class*="menu"] a[href], [class*="drawer"] a[href], [class*="nav"] a[href]');
    var found = [];
    for (var i = 0; i < links.length; i++) {
      var a = links[i];
      if ((root && root.contains(a)) || (a.closest && a.closest('.eldr-site, .eldr-lp, .eldr-lm, .eldr-lm-sub'))) continue;
      var href = (a.getAttribute('href') || '').toLowerCase(), txt = (a.textContent || '').replace(/\s+/g, ' ').trim().toLowerCase();
      if (txt.length >= 40) continue;
      if (MENUS.work.match(href, txt)) { lmWork = true; if (OPT('work-menu', '1') !== '0' && !a.getAttribute('data-eldr-lm')) found.push([a, MENUS.work]); }
      else if (MENUS.ledger.match(href, txt) && OPT('ledger-menu', '1') !== '0' && !a.getAttribute('data-eldr-lm')) found.push([a, MENUS.ledger]);
    }
    if (!found.length) return;
    var go = function () { found.forEach(function (f) { lmAttach(f[0], f[1]); }); };
    if (lmNav || lmLoading) { if (lmNav) go(); return; }
    lmLoading = true;
    load('nav.json').then(function (d) { lmNav = d || {}; lmLoading = false; go(); });
  }
  document.addEventListener('pointerdown', function (e) { if (lmFor && lmFor.M.pop && !lmFor.M.pop.contains(e.target) && e.target !== lmFor.caret && !lmFor.caret.contains(e.target)) lmClose(); }, true);
  window.addEventListener('scroll', function () { if (lmFor) lmPlace(); }, { passive: true });
  window.addEventListener('resize', function () { if (lmFor) lmClose(); });

  // 1.14.0 (20 Dec): Membership in the shop's menu in a steady gold (no pulse: the Ledger and Work with me already
  // breathe). /supporters/pricing or the words Membership / Memberships. data-eldr-member-glow="0" turns it off.
  function markMemberGlow(links) {
    if (OPT('member-glow', '1') === '0') return;
    for (var i = 0; i < links.length; i++) {
      var a = links[i];
      if (a.classList.contains('eldr-mglow') || (root && root.contains(a)) || (a.closest && a.closest('.eldr-site, .eldr-lm, .eldr-lm-sub, .eldr-lp'))) continue;
      var href = (a.getAttribute('href') || '').toLowerCase(), txt = (a.textContent || '').replace(/\s+/g, ' ').trim().toLowerCase();
      if (!(/\/supporters\/pricing\/?$/.test(href.split('?')[0]) || txt === 'membership' || txt === 'memberships') || txt.length >= 40) continue;
      if (!document.getElementById('eldr-mglow-style')) {
        var st = document.createElement('style'); st.id = 'eldr-mglow-style';
        st.textContent = 'a.eldr-mglow,a.eldr-mglow *{color:' + GOLD + ' !important;text-shadow:0 0 6px rgba(212,175,55,.45),0 0 14px rgba(212,175,55,.18);transition:text-shadow .3s ease}' +
          'a.eldr-mglow:hover,a.eldr-mglow:focus-visible,a.eldr-mglow:hover *{text-shadow:0 0 8px rgba(212,175,55,.75),0 0 20px rgba(212,175,55,.35)}';
        document.head.appendChild(st);
      }
      a.classList.add('eldr-mglow');
    }
  }

  // 1.14.0 (20 Dec): Dave's tentacles behind every page of the shop, not only the Ledger's (Dave: "would be nice if we
  // could have the tentacles in the background also be visible in the non ledger area"). One layer fixed to the bottom
  // of the window, under everything the shop draws: the body becomes its own layer (isolation), and the tentacles sit
  // just above its background. The same art and look as the Ledger's (img/tentacle-*.webp); the Ledger's pages let
  // them show through. data-eldr-tentacles="0" on this script turns them off (the Ledger then draws its own again).
  var tentOn = false;
  function tentaclesBg() {
    if (OPT('tentacles', '1') === '0' || tentOn) return;
    tentOn = true;
    if (window.__eldrBar) window.__eldrBar.tentacles = true;
    var st = document.createElement('style'); st.id = 'eldr-tent-style';
    st.textContent = [
      'body.eldr-tent-body{isolation:isolate}',
      '#eldr-tent-bg{all:initial;position:fixed;left:0;right:0;bottom:0;height:0;z-index:-1;pointer-events:none;display:block}',
      '#eldr-tent-bg i{position:absolute;bottom:0;display:block;opacity:.16;background:' + GREEN + ';-webkit-mask-image:var(--tent),linear-gradient(to top,#000 0%,#000 25%,transparent 92%);mask-image:var(--tent),linear-gradient(to top,#000 0%,#000 25%,transparent 92%);-webkit-mask-composite:source-in;mask-composite:intersect;-webkit-mask-size:100% 100%;mask-size:100% 100%;-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat}',
      '#eldr-tent-bg i.t1{left:-2%;height:min(62vh,600px);aspect-ratio:282/489;transform:translateY(16%)}',
      '#eldr-tent-bg i.t2{left:56%;height:min(74vh,720px);aspect-ratio:161/524;background:' + GOLD + ';opacity:.12;transform:translateY(20%)}',
      '#eldr-tent-bg i.t3{right:-2%;height:min(56vh,540px);aspect-ratio:235/441;transform:translateY(14%) scaleX(-1)}',
      '@media (max-width:700px){#eldr-tent-bg i.t2{display:none}#eldr-tent-bg i{opacity:.11}#eldr-tent-bg i.t1{height:42vh}#eldr-tent-bg i.t3{height:38vh}}'
    ].join('\n');
    document.head.appendChild(st);
    var layer = el('div', { id: 'eldr-tent-bg', 'aria-hidden': 'true' }, [el('i', { class: 't1' }), el('i', { class: 't2' }), el('i', { class: 't3' })]);
    ['left', 'tall', 'right'].forEach(function (n, i) { layer.children[i].style.setProperty('--tent', 'url("' + BASE + 'img/tentacle-' + n + '.webp")'); });
    document.body.classList.add('eldr-tent-body');
    document.body.insertBefore(layer, document.body.firstChild);
    // a Ledger page drawn before this script ran: it steps aside for these
    Array.prototype.forEach.call(document.querySelectorAll('.eldr-site'), function (s) {
      var own = s.querySelector(':scope > .eldr-tent'); if (own) own.remove();
      s.classList.remove('eldr-has-tent'); s.classList.add('eldr-tent-global');
    });
  }
  function keepTentacles() {
    if (!tentOn) return;
    var l = document.getElementById('eldr-tent-bg');
    if (!l || l.parentNode !== document.body) { tentOn = false; var s = document.getElementById('eldr-tent-style'); if (s) s.remove(); if (l) l.remove(); tentaclesBg(); }
    else if (!document.body.classList.contains('eldr-tent-body')) document.body.classList.add('eldr-tent-body');
  }

  // 1.3.0: LIVE tags on the social links
  var LIVE_PLATS = [
    { id: 'twitch', re: /(^|\.)twitch\.tv$/, c: '#9146FF', ink: '#fff' },
    { id: 'youtube', re: /(^|\.)(youtube\.com|youtu\.be)$/, c: '#FF0033', ink: '#fff' },
    { id: 'kick', re: /(^|\.)kick\.com$/, c: '#53FC18', ink: '#0b0e0f' },
    { id: 'tiktok', re: /(^|\.)tiktok\.com$/, c: '#FE2C55', ink: '#fff' },
    { id: 'instagram', re: /(^|\.)instagram\.com$/, c: '#E1306C', ink: '#fff' },
    { id: 'x', re: /(^|\.)(x\.com|twitter\.com)$/, c: '#e7e9ea', ink: '#0b0e0f' },
    { id: 'facebook', re: /(^|\.)(facebook\.com|fb\.com|fb\.gg|fb\.watch)$/, c: '#1877F2', ink: '#fff' }
  ];
  var liveNow = {};
  function liveStyles() {
    if (document.getElementById('eldr-live-style')) return;
    var st = document.createElement('style'); st.id = 'eldr-live-style';
    st.textContent = [
      'a.eldr-live{position:relative;overflow:visible !important}',
      'a.eldr-live:not(.eldr-live-icon){box-shadow:0 0 0 2px var(--eldr-live-c),0 0 14px var(--eldr-live-a) !important}',
      'a.eldr-live.eldr-live-icon{color:var(--eldr-live-c) !important;filter:drop-shadow(0 0 5px var(--eldr-live-a))}',
      '.eldr-live-tag{all:initial;position:absolute;top:-8px;right:-6px;z-index:2;display:inline-flex;align-items:center;gap:4px;padding:2px 6px 2px 5px;border-radius:5px;',
      '  background:var(--eldr-live-c);color:var(--eldr-live-ink);font:700 9px/1.2 Montserrat,system-ui,sans-serif;letter-spacing:.09em;text-transform:uppercase;',
      '  box-shadow:0 2px 8px rgba(0,0,0,.55);pointer-events:none;white-space:nowrap}',
      'a.eldr-live-icon .eldr-live-tag{top:-15px;right:auto;left:50%;transform:translateX(-50%);font-size:8px;padding:1px 4px 1px 3px;gap:3px}',
      '.eldr-live-tag i{all:initial;display:block;width:5px;height:5px;border-radius:50%;background:var(--eldr-live-ink)}',
      '@keyframes eldr-live-ring{0%,100%{box-shadow:0 0 0 2px var(--eldr-live-c),0 0 8px var(--eldr-live-a)}50%{box-shadow:0 0 0 2px var(--eldr-live-c),0 0 20px var(--eldr-live-a)}}',
      '@keyframes eldr-live-dot{0%,100%{opacity:1}50%{opacity:.25}}',
      '@media (prefers-reduced-motion:no-preference){a.eldr-live:not(.eldr-live-icon){animation:eldr-live-ring 2.4s ease-in-out infinite}.eldr-live-tag i{animation:eldr-live-dot 1.2s ease-in-out infinite}}'
    ].join('\n');
    document.head.appendChild(st);
  }
  function platOf(a) {
    var h = '';
    try { h = new URL(a.getAttribute('href'), location.href).hostname.toLowerCase(); } catch (e) { return null; }
    for (var i = 0; i < LIVE_PLATS.length; i++) if (LIVE_PLATS[i].re.test(h)) return LIVE_PLATS[i];
    return null;
  }
  function setLive(data) {
    var max = 16 * 3600, now = Date.now() / 1000, out = {};
    var forced = (location.search.match(/[?&]eldrlive=([a-z,]+)/i) || [])[1];
    if (forced) forced.toLowerCase().split(',').forEach(function (p) { out[p] = now; });
    else if (data && data.live) for (var k in data.live) {
      var t = +data.live[k];
      if (data.live.hasOwnProperty(k) && t > 0 && now - t < max) out[k] = t;
    }
    liveNow = out;
    liveData = forced ? { game: 'Hunt: Showdown 1896', title: 'Into the bayou with the Tentacle Union' } : (data || {});
    markLive();
    livePanel();
  }

  // 1.4.0: the live panel
  var liveData = {}, panel = null, panelSig = '', playerOpen = null, chatOpen = null;   // 1.7.0: chatOpen null = as data-eldr-live-chat and the last choice say   // null = as data-eldr-live-player says (open from the start)
  var CHANNEL = { twitch: 'https://www.twitch.tv/eldritzh', youtube: 'https://www.youtube.com/@eldritzh?sub_confirmation=1', kick: 'https://kick.com/eldritzh' };
  var PNAME = { twitch: 'Twitch', youtube: 'YouTube', kick: 'Kick', tiktok: 'TikTok', instagram: 'Instagram', x: 'X', facebook: 'Facebook' };
  function platUrl(id) {
    var links = document.querySelectorAll('a[href]');
    for (var i = 0; i < links.length; i++) {
      if ((panel && panel.contains(links[i])) || (root && root.contains(links[i]))) continue;
      var pl = platOf(links[i]);
      if (pl && pl.id === id) return id === 'youtube' && /youtube\.com\/(@|channel\/|c\/)[^\/?#]+\/?$/.test(links[i].href) ? links[i].href.replace(/\/?$/, '?sub_confirmation=1') : links[i].href;
    }
    return safeUrl((liveData.urls || {})[id]) || CHANNEL[id] || '';
  }
  function since(t) {
    var m = Math.max(0, Math.floor((Date.now() / 1000 - t) / 60)), h = Math.floor(m / 60);
    return h ? h + 'h ' + (m % 60) + 'm' : m + 'm';
  }
  function panelStyles() {
    if (document.getElementById('eldr-lp-style')) return;
    var st = document.createElement('style'); st.id = 'eldr-lp-style';
    st.textContent = [
      '.eldr-lp{all:initial;display:block;box-sizing:border-box;position:relative;z-index:1;margin:10px auto 14px;max-width:1180px;width:calc(100% - 24px);',
      '  font:400 14px/1.45 Montserrat,system-ui,sans-serif;color:#e8e2cf;border:1px solid rgba(212,175,55,.55);border-radius:14px;overflow:hidden;',
      '  background:radial-gradient(120% 160% at 0% 0%,rgba(82,183,136,.16),transparent 55%),radial-gradient(90% 140% at 100% 100%,rgba(212,175,55,.14),transparent 60%),#0a0c0e;',
      '  box-shadow:0 0 0 1px rgba(0,0,0,.6),0 10px 34px rgba(0,0,0,.55),0 0 28px rgba(212,175,55,.16)}',
      '.eldr-lp *{box-sizing:border-box}',
      '.eldr-lp-in{display:flex;flex-wrap:wrap;align-items:center;gap:14px 22px;padding:16px 20px}',
      '.eldr-lp-eye{flex:0 0 auto;width:54px;height:54px;border-radius:50%;display:grid;place-items:center;border:1px solid rgba(212,175,55,.6);',
      '  background:radial-gradient(circle,#1b1a12 0%,#0a0c0e 70%);box-shadow:0 0 18px rgba(212,175,55,.28) inset}',
      '.eldr-lp-eye i{display:block;width:22px;height:22px;border-radius:50%;background:radial-gradient(circle,#ff4d4d 0 28%,#7a0f0f 30% 60%,transparent 62%)}',
      '.eldr-lp-txt{flex:1 1 260px;min-width:0}',
      '.eldr-lp-tag{display:inline-flex;align-items:center;gap:6px;font:700 10.5px/1 Montserrat,system-ui,sans-serif;letter-spacing:.16em;text-transform:uppercase;color:#ff5a5a}',
      '.eldr-lp-tag b{display:block;width:7px;height:7px;border-radius:50%;background:#ff3b3b;box-shadow:0 0 8px #ff3b3b}',
      '.eldr-lp-h{display:block;margin:5px 0 3px;font:700 clamp(19px,2.6vw,27px)/1.15 Cinzel,serif;letter-spacing:.05em;color:#D4AF37;text-shadow:0 0 16px rgba(212,175,55,.35)}',
      '.eldr-lp-sub{display:block;color:#b9b29c;font-size:13.5px}',
      '.eldr-lp-title{display:block;margin:0 0 3px;color:#e8e2cf;font-size:14.5px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}',
      '.eldr-lp-sub strong{color:#f0ead6;font-weight:600}',
      '.eldr-lp-go{display:flex;flex-wrap:wrap;gap:8px;align-items:center}',
      '.eldr-lp-btn{all:initial;cursor:pointer;display:inline-flex;align-items:center;gap:7px;padding:9px 15px;border-radius:9px;font:700 13px/1 Montserrat,system-ui,sans-serif;',
      '  letter-spacing:.03em;background:var(--c);color:var(--ink);box-shadow:0 0 0 1px rgba(0,0,0,.35),0 4px 14px var(--a);transition:transform .15s,box-shadow .15s;white-space:nowrap}',
      '.eldr-lp-btn:hover,.eldr-lp-btn:focus-visible{transform:translateY(-1px);box-shadow:0 0 0 2px #D4AF37,0 6px 18px var(--a);outline:none}',
      '.eldr-lp-btn i{display:block;width:6px;height:6px;border-radius:50%;background:var(--ink)}',
      '.eldr-lp-here{all:initial;cursor:pointer;text-decoration:none;display:inline-flex;align-items:center;padding:8px 13px;border-radius:9px;border:1px solid rgba(212,175,55,.6);',
      '  color:#D4AF37;font:600 12.5px/1 Montserrat,system-ui,sans-serif;letter-spacing:.04em}',
      '.eldr-lp-here:hover,.eldr-lp-here:focus-visible{background:rgba(212,175,55,.12);outline:none}',
      '.eldr-lp-x{all:initial;cursor:pointer;position:absolute;top:6px;right:9px;color:#8b8573;font:400 20px/1 Montserrat,system-ui,sans-serif;padding:2px 5px}',
      '.eldr-lp-x:hover,.eldr-lp-x:focus-visible{color:#D4AF37;outline:none}',
      '.eldr-lp-player{display:flex;align-items:stretch;border-top:1px solid rgba(212,175,55,.3);background:#000}',
      '.eldr-lp-video{flex:1 1 auto;min-width:0}',
      '.eldr-lp-player iframe.eldr-lp-tv{display:block;width:100%;aspect-ratio:16/9;max-height:62vh;border:0}',
      '.eldr-lp-wide{display:flex;align-items:center;justify-content:center;min-height:90px;padding:16px;color:#D4AF37;font:600 14px/1.3 Montserrat,system-ui,sans-serif;text-decoration:none;text-align:center}',
      '.eldr-lp-note{flex-basis:100%;margin:2px 0 0;color:#8b8573;font-size:11.5px}',
      '.eldr-lp-chat{flex:0 0 340px;display:flex;border-left:1px solid rgba(212,175,55,.3);background:#0e0e10}',
      '.eldr-lp-chat iframe{display:block;width:100%;height:100%;min-height:300px;border:0}',
      '@media (max-width:899px){.eldr-lp-player{flex-direction:column}.eldr-lp-chat{flex:0 0 auto;height:380px;border-left:0;border-top:1px solid rgba(212,175,55,.3)}}',
      '@keyframes eldr-lp-dot{0%,100%{opacity:1}50%{opacity:.25}}',
      '@keyframes eldr-lp-eye{0%,100%{transform:scale(1)}50%{transform:scale(.82)}}',
      '@media (prefers-reduced-motion:no-preference){.eldr-lp-tag b{animation:eldr-lp-dot 1.2s ease-in-out infinite}.eldr-lp-eye i{animation:eldr-lp-eye 3.2s ease-in-out infinite}}',
      '@media (max-width:640px){.eldr-lp-in{padding:14px 14px 15px;gap:10px 14px}.eldr-lp-eye{width:42px;height:42px}.eldr-lp-go{width:100%}.eldr-lp-btn{flex:1 1 auto;justify-content:center}}'
    ].join('\n');
    document.head.appendChild(st);
  }
  // 1.9.0 (9 Dec): the panel only on eldritzh.com's main page (Dave: "not follow to other pages"). data-eldr-live-panel:
  // "home" (default) = the shop's front page only, "all" (or the old "1") = every page, "0" = off. ?eldrlive= shows it
  // anywhere, for testing.
  function panelHere() {
    var o = OPT('live-panel', 'home');
    if (o === '0') return false;
    if (o === 'all' || o === '1' || /[?&]eldrlive=/i.test(location.search)) return true;
    var h = location.hostname.toLowerCase().replace(/^www\./, ''), p = location.pathname.replace(/\/+$/, '');
    return h === 'eldritzh.com' && (p === '' || /^\/[a-z]{2}(-[a-z]{2})?$/i.test(p));   // "/" or a language root ("/sv")
  }
  function livePanel() {
    var main = ['twitch', 'youtube', 'kick'].filter(function (k) { return liveNow[k]; });
    var start = main.length ? Math.min.apply(null, main.map(function (k) { return liveNow[k]; })) : 0;
    var hidden = start && store('eldr_lp_hide') === String(start);
    if (!panelHere() || !main.length || hidden) {
      if (panel && panel.parentNode) panel.parentNode.removeChild(panel);
      panel = null; panelSig = ''; playerOpen = null; return;
    }
    var plats = LIVE_PLATS.filter(function (p) { return liveNow[p.id]; });
    var twitchHere = liveNow.twitch && OPT('live-player', '1') !== '0';
    // 1.20.0 (29 Dec): never on by itself. A click on Watch here is the visitor's choice to watch, and to load Twitch (its
    // cookies; Fourthwall's cookie banner doesn't cover our code). Kept on this browser for the chat (eldr_twitch_ok).
    if (playerOpen === null) playerOpen = false;
    var chatOpt = OPT('live-chat', '1'), chatHere = twitchHere && chatOpt !== '0';
    if (chatOpen === null) { var cs = store('eldr_lp_chat'); chatOpen = cs === '1' ? true : cs === '0' ? false : chatOpt !== 'click'; }
    var sig = plats.map(function (p) { return p.id; }).join(',') + '|' + (liveData.game || '') + '|' + (liveData.title || '') + '|' + since(start) + '|' + playerOpen + '|' + (chatHere && chatOpen);
    if (panel && panel.isConnected && sig === panelSig) return;
    panelSig = sig;
    panelStyles();
    var game = String(liveData.game || '').trim();
    var btns = plats.map(function (p) {
      var u = platUrl(p.id); if (!u) return null;
      return el('a', { class: 'eldr-lp-btn', href: u, target: '_blank', rel: 'noopener', style: { '--c': p.c, '--ink': p.ink, '--a': hexA(p.c, 0.35) } },
        [el('i'), (p.id === 'youtube' ? 'Subscribe on ' : 'Follow on ') + (PNAME[p.id] || p.id)]);   // Dave, 2 Dec: follow, not watch
    });
    var player = null;
    if (playerOpen && twitchHere) {
      var ch = (platUrl('twitch').match(/twitch\.tv\/([A-Za-z0-9_]+)/) || [])[1] || 'eldritzh';
      // 1.20.0: Twitch's minimum is 400x300, 534 px wide at 16:9; narrower (phones, the chat beside it) gets a link instead
      var roomy = Math.min(window.innerWidth, document.documentElement.clientWidth || window.innerWidth) - (window.innerWidth >= 900 && chatHere && chatOpen ? 340 : 0) >= 534;
      player = el('div', { class: 'eldr-lp-player' }, [
        el('div', { class: 'eldr-lp-video' }, roomy ? el('iframe', { class: 'eldr-lp-tv', src: 'https://player.twitch.tv/?channel=' + encodeURIComponent(ch) + '&parent=' + encodeURIComponent(location.hostname) + '&autoplay=true&muted=false',
          allowfullscreen: true, title: 'Eldritzh on Twitch' }) : el('a', { class: 'eldr-lp-wide', href: platUrl('twitch') || 'https://www.twitch.tv/' + ch, target: '_blank', rel: 'noopener', text: 'Watch on Twitch \u2197 (the player needs a wider window)' })),
        // 1.7.0: the chat beside it (Twitch's own embed: read by anyone, typing for people signed in to Twitch in this browser)
        chatHere && chatOpen ? el('div', { class: 'eldr-lp-chat' }, el('iframe', { src: 'https://www.twitch.tv/embed/' + encodeURIComponent(ch) + '/chat?darkpopout&parent=' + encodeURIComponent(location.hostname),
          title: 'Twitch chat', loading: 'lazy' })) : null
      ]);
    }
    var box = el('section', { class: 'eldr-lp', id: 'eldr-lp', 'aria-label': 'Eldritzh is live' }, [
      el('div', { class: 'eldr-lp-in' }, [
        el('div', { class: 'eldr-lp-eye', 'aria-hidden': 'true' }, el('i')),
        el('div', { class: 'eldr-lp-txt' }, [
          el('span', { class: 'eldr-lp-tag' }, [el('b'), 'Live now']),
          el('span', { class: 'eldr-lp-h', text: 'Eldritzh is live' }),
          liveData.title ? el('span', { class: 'eldr-lp-title', text: String(liveData.title) }) : null,
          el('span', { class: 'eldr-lp-sub' }, game ? ['Playing ', el('strong', { text: game }), ' \u00b7 live for ' + since(start)] : ['Live for ' + since(start)])
        ]),
        el('div', { class: 'eldr-lp-go' }, btns.concat([OPT('live-commands', '/pages/commands') !== '0' ? el('a', { class: 'eldr-lp-here', href: OPT('live-commands', '/pages/commands'), text: 'Chat commands' }) : null, twitchHere ? el('button', { class: 'eldr-lp-here', type: 'button', 'aria-expanded': String(playerOpen),
          text: playerOpen ? 'Close the player' : 'Watch here', onclick: function () { playerOpen = !playerOpen; if (playerOpen) store('eldr_twitch_ok', '1'); livePanel(); } }) : null,
          chatHere && playerOpen ? el('button', { class: 'eldr-lp-here', type: 'button', 'aria-expanded': String(chatOpen), text: chatOpen ? 'Hide chat' : 'Show chat',
            onclick: function () { chatOpen = !chatOpen; store('eldr_lp_chat', chatOpen ? '1' : '0'); livePanel(); } }) : null,
          twitchHere && !playerOpen && store('eldr_twitch_ok') !== '1' ? el('p', { class: 'eldr-lp-note', text: 'Watch here loads Twitch\u2019s player and chat, which use Twitch\u2019s cookies.' }) : null]))
      ]),
      player,
      el('button', { class: 'eldr-lp-x', type: 'button', 'aria-label': 'Hide until the next stream', title: 'Hide until the next stream', text: '\u00d7',
        onclick: function () { store('eldr_lp_hide', String(start)); livePanel(); } })
    ]);
    // the player keeps playing when only the clock changed
    if (panel && panel.isConnected && player) {
      ['.eldr-lp-video', '.eldr-lp-chat'].forEach(function (q) {
        var old = panel.querySelector(q), neu = box.querySelector(q);
        if (old && neu) neu.parentNode.replaceChild(old, neu);
      });
    }
    if (panel && panel.isConnected) panel.parentNode.replaceChild(box, panel);
    else {
      // under the shop's header (Fourthwall: the header's own section), else under the bar, else first on the page
      var bar = document.getElementById('eldr-tb'), host = OPT('live-panel-mount', '') && document.querySelector(OPT('live-panel-mount', ''));
      var hd = document.getElementById('fw-section-header'), pgEl = document.querySelector('.page');
      while (hd && hd.parentNode && pgEl && hd.parentNode !== pgEl && pgEl.contains(hd.parentNode)) hd = hd.parentNode;
      if (host) host.appendChild(box);
      else if (hd && hd.parentNode) hd.parentNode.insertBefore(box, hd.nextSibling);
      else if (bar && bar.parentNode) bar.parentNode.insertBefore(box, bar.nextSibling);
      else { var pg = document.querySelector('.page'); if (pg) pg.insertBefore(box, pg.firstChild); else document.body.insertBefore(box, document.body.firstChild); }
    }
    panel = box;
  }
  function markLive() {
    if (OPT('live', '1') === '0') return;
    var tagTwitch = OPT('live-twitch', '1') !== '0';   // 1.7.0: on (the shop's badge only sits in its header)
    var shopHead = document.getElementById('fw-section-header') || document.querySelector('header');
    var links = document.querySelectorAll('a[href]');
    for (var i = 0; i < links.length; i++) {
      var a = links[i];
      if ((root && root.contains(a)) || (a.closest && a.closest('.eldr-site, .eldr-lp'))) continue;
      var pl = platOf(a);
      var on = !!(pl && liveNow[pl.id] && (pl.id !== 'twitch' || (tagTwitch && !(shopHead && shopHead.contains(a)))));
      var has = a.classList.contains('eldr-live');
      if (on && !has) {
        liveStyles();
        var icon = (a.textContent || '').replace(/\s+/g, '').length === 0;
        a.classList.add('eldr-live', 'eldr-live-' + pl.id);
        if (icon) a.classList.add('eldr-live-icon');
        a.style.setProperty('--eldr-live-c', pl.c);
        a.style.setProperty('--eldr-live-a', hexA(pl.c, 0.55));
        a.style.setProperty('--eldr-live-ink', pl.ink);
        a.appendChild(el('span', { class: 'eldr-live-tag' }, [el('i'), 'Live']));
      } else if (!on && has) {
        a.classList.remove('eldr-live', 'eldr-live-icon');
        LIVE_PLATS.forEach(function (p) { a.classList.remove('eldr-live-' + p.id); });
        var tags = a.querySelectorAll('.eldr-live-tag');
        for (var j = 0; j < tags.length; j++) tags[j].parentNode.removeChild(tags[j]);
      }
    }
  }
  function refreshLive() {
    if (document.hidden || OPT('live', '1') === '0') return;
    load('live.json').then(setLive);
  }

  // 1.17.0 (25 Dec): a part switched off with !sys: its pages leave the shop's menu (data/systems.json "urls")
  var restingUrls = null;
  function hideResting() {
    if (!restingUrls || !restingUrls.length) return;
    var links = document.querySelectorAll('header a[href], nav a[href], [class*="header"] a[href], [class*="menu"] a[href], [class*="drawer"] a[href], [class*="nav"] a[href], [class*="footer"] a[href]');
    for (var i = 0; i < links.length; i++) {
      var a = links[i], path;
      if ((root && root.contains(a)) || (a.closest && a.closest('.eldr-site'))) continue;
      try { var u = new URL(a.getAttribute('href'), location.href); if (u.host !== location.host) continue; path = u.pathname.replace(/\/+$/, '').toLowerCase(); } catch (e) { continue; }
      if (restingUrls.indexOf(path) < 0) continue;
      var li = a.closest && a.closest('li');
      (li && li.querySelectorAll('a[href]').length === 1 ? li : a).style.display = 'none';
    }
  }
  function loadResting() {
    load('systems.json').then(function (d) {
      restingUrls = ((d && d.urls) || []).map(function (x) { return String(x).replace(/\/+$/, '').toLowerCase(); });
      hideResting();
    }).catch(function () {});
  }

  function start() {
    refresh();
    loadResting();
    refreshLive();
    tentaclesBg();
    markGlow();
    markLedgerMenu();
    watchOverlays();
    // Fourthwall swaps the page on its own navigation: put the bar back from the last data when it goes missing
    var t = null;
    var g = null;
    if (window.MutationObserver) new MutationObserver(function () {
      if (!g) g = setTimeout(function () { g = null; keepTentacles(); markGlow(); markLedgerMenu(); markLive(); hideResting(); if (panel && !panel.isConnected) { panel = null; panelSig = ''; livePanel(); } }, 200);   // menus drawn or swapped later (the phone drawer)
      if (t || !lastData || (root && root.isConnected)) return;
      t = setTimeout(function () { t = null; if (root && !root.isConnected) { lastSig = ''; root = null; render(lastData[0], lastData[1], lastData[2]); } }, 150);
    }).observe(document.body, { childList: true, subtree: true });
    setInterval(refresh, 5 * 60 * 1000);   // also turns the day over at midnight
    setInterval(tickEnds, 30 * 1000);       // 1.10.0: a deal's time left counts down, and its banner goes when it's over
    setInterval(refreshLive, 90 * 1000);   // 1.3.0: the LIVE tags follow within a minute or two
    setInterval(function () { if (!document.hidden) livePanel(); }, 60 * 1000);   // 1.4.0: the panel's clock
    document.addEventListener('visibilitychange', function () { if (!document.hidden) { refresh(); refreshLive(); } });
  }
  window.__eldrBar = { refresh: refresh, version: VERSION, base: BASE, tentacles: OPT('tentacles', '1') !== '0' };   // 1.14.0: tentacles = this script draws them behind every page
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();
