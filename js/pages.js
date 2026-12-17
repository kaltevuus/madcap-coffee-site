// Lab 18: Checkout, Account and Order status pages.
// Nothing here is sent anywhere. Choices live in this browser tab only
// (sessionStorage), so skipping on Account also shows on the status page.
// Dates are worked out from today, so the demo never looks out of date.
(function () {
  "use strict";

  var page = document.querySelector("main") && document.querySelector("main").dataset.page;
  if (!page) return;
  var params = new URLSearchParams(window.location.search);

  /* ---------- Data (matches main.js) ---------- */
  var SUBS = {
    "blends": { name: "Blends Subscription", lineup: "Blends", first: "Bolt", second: "Day Dream", taste: "chocolate, caramel, nuts" },
    "single-origin": { name: "Single Origin Subscription", lineup: "Single Origin", first: "Hunapu", second: "Karinga", taste: "fruit, florals, changes every bag" }
  };
  var PRICES = {
    "blends": { "8 oz": 19, "2 lb": 62, "5 lb": 140 },
    "single-origin": { "8 oz": 23, "2 lb": 76, "5 lb": 172 }
  };
  var WEEKS = { "Every week": 1, "Every 2 weeks": 2, "Every 3 weeks": 3, "Every 4 weeks": 4 };
  var COFFEES = { "Bolt": "blends", "Day Dream": "blends", "Hunapu": "single-origin", "Karinga": "single-origin" };
  // Tasting notes printed on each bag (images/), used when someone came from one coffee
  var BAG_NOTES = { "Bolt": "deep, chocolate, syrupy", "Day Dream": "floral, stone fruit, citrus", "Karinga": "black cherry, nectarine, blood orange" };

  /* ---------- Demo state for this tab ---------- */
  var KEY = "madcap-demo";
  var DEFAULTS = { status: "active", prev: null, sub: "blends", ships: "Every 3 weeks", size: "8 oz", brew: "Pour-over", pauseWeeks: 4 };
  function load() {
    var s = {};
    try { s = JSON.parse(sessionStorage.getItem(KEY)) || {}; } catch (e) { s = {}; }
    var out = {};
    Object.keys(DEFAULTS).forEach(function (k) { out[k] = s[k] !== undefined ? s[k] : DEFAULTS[k]; });
    if (!SUBS[out.sub]) out.sub = "blends";
    return out;
  }
  var state = load();
  function save() {
    try { sessionStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* demo still works without it */ }
  }

  /* ---------- Dates ---------- */
  function addDays(d, n) { var x = new Date(d); x.setDate(x.getDate() + n); return x; }
  function addWorkDays(d, n) { var x = new Date(d); while (n > 0) { x = addDays(x, 1); if (x.getDay() !== 0 && x.getDay() !== 6) n--; } return x; }
  function short(d) { return d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" }); }
  function long(d) { return d.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" }); }
  function dayName(d) { return d.toLocaleDateString("en-US", { weekday: "long" }); }
  var today = new Date(); today.setHours(0, 0, 0, 0);
  // Next bag ships in 2 days, so right now we're inside the skip window:
  // the reminder went out yesterday (3 days before) and skipping closes tomorrow night.
  var ship = addDays(today, 2);
  var reminder = addDays(ship, -3);
  var skipBy = addDays(ship, -1);
  function weeks() { return WEEKS[state.ships] || 3; }
  function nextAfterSkip() { return addDays(ship, weeks() * 7); }
  function pausedUntil() { return addDays(today, state.pauseWeeks * 7); }
  function money(n) { return "$" + n.toFixed(2); }
  function price() { return PRICES[state.sub][state.size] || 19; }

  function $(sel) { return document.querySelector(sel); }
  function $$(sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); }
  function setText(sel, text) { $$(sel).forEach(function (el) { el.textContent = text; }); }
  function show(sel, on) { $$(sel).forEach(function (el) { el.hidden = !on; }); }

  setText('[data-date="ship-long"]', long(ship));

  /* ---------- Chips (one selected per row) ---------- */
  function selectChip(group, value) {
    group.querySelectorAll(".option-chip").forEach(function (c) {
      c.setAttribute("aria-pressed", c.dataset.value === String(value) ? "true" : "false");
    });
  }
  function onChips(name, handler) {
    var group = $('[data-chips="' + name + '"]');
    if (!group) return null;
    group.addEventListener("click", function (e) {
      var chip = e.target.closest(".option-chip");
      if (!chip || chip.disabled) return;
      selectChip(group, chip.dataset.value);
      handler(chip.dataset.value);
    });
    return group;
  }

  /* ---------- Drawers: the confirm step (same behavior as the skip drawer) ---------- */
  var overlay = $(".overlay");
  var openDrawer = null;
  var lastFocus = null;
  function openD(id, trigger) {
    var d = document.getElementById(id);
    if (!d || !overlay) return;
    if (!openDrawer) lastFocus = trigger || document.activeElement;
    if (openDrawer) openDrawer.hidden = true;
    overlay.hidden = false;
    d.hidden = false;
    openDrawer = d;
    document.body.classList.add("is-locked");
    d.querySelector(".drawer-close").focus();
  }
  function closeD() {
    if (!openDrawer) return;
    openDrawer.hidden = true;
    overlay.hidden = true;
    openDrawer = null;
    document.body.classList.remove("is-locked");
    if (lastFocus && document.body.contains(lastFocus) && !lastFocus.closest("[hidden]")) lastFocus.focus();
    else { var h = $("h1"); if (h) { h.setAttribute("tabindex", "-1"); h.focus(); } }
  }
  $$("[data-open]").forEach(function (b) { b.addEventListener("click", function () { openD(b.dataset.open, b); }); });
  $$("[data-close]").forEach(function (b) { b.addEventListener("click", closeD); });
  document.addEventListener("keydown", function (e) {
    if (!openDrawer) return;
    if (e.key === "Escape") { closeD(); return; }
    if (e.key === "Tab") {
      var items = openDrawer.querySelectorAll("button:not([disabled]), a[href]");
      var first = items[0], last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* ---------- Actions: skip, pause, resume, cancel, undo ---------- */
  var message = "";
  function act(next, msg) {
    state.prev = state.status;
    state.status = next;
    message = msg;
    save();
    closeD();
    render();
    // The button that was pressed may now be hidden, so move focus to the message
    var m = $("[data-status-msg]");
    if (m && !m.hidden) { m.setAttribute("tabindex", "-1"); m.focus(); }
  }
  $$("[data-action]").forEach(function (b) {
    b.addEventListener("click", function () {
      var a = b.dataset.action;
      if (a === "skip") act("skipped", "");
      if (a === "pause") act("paused", "");
      if (a === "cancel") act("cancelled", "");
      if (a === "resume") {
        state.prev = null; state.status = "active"; message = "Deliveries are back on."; save(); render();
        var r = $("[data-status-msg]"); if (r) { r.setAttribute("tabindex", "-1"); r.focus(); }
      }
      if (a === "undo") {
        state.status = (state.status === "cancelled" && state.prev && state.prev !== "cancelled") ? state.prev : "active";
        state.prev = null; message = "Done. It's back the way it was."; save(); render();
        var m = $("[data-status-msg]"); if (m) { m.setAttribute("tabindex", "-1"); m.focus(); }
      }
    });
  });

  /* ---------- Shared: the cream "next bag" panel ---------- */
  function panel(eyebrow, title, body) {
    setText('[data-next="eyebrow"]', eyebrow);
    setText('[data-next="title"]', title);
    setText('[data-next="body"]', body);
  }
  function common() {
    var s = state.status, sub = SUBS[state.sub];
    // Skips and cancels stay undoable on every page, not just right after the tap
    var msg = message;
    if (s === "skipped") msg = "You skipped the " + short(ship) + " bag. You won't be charged for it.";
    if (s === "cancelled") msg = "Cancelled. Nothing else will ship or be charged.";
    if (s === "paused") msg = "";
    var msgBox = $("[data-status-msg]");
    if (msgBox) {
      msgBox.hidden = !msg;
      setText("[data-status-text]", msg);
      show('[data-action="undo"]', s === "skipped" || s === "cancelled");
    }
    show('[data-action="skip"]', s === "active");
    show('[data-action="resume"]', s === "paused");
    show("[data-pause-btn]", s === "active" || s === "skipped");
    show('[data-show-when="cancelled"]', s === "cancelled");
    show('[data-hide-when="cancelled"]', s !== "cancelled");
    show("[data-cancel-link]", s !== "cancelled");
    setText("[data-price]", money(price()));
    setText("[data-sub-line]", sub.name + " · " + state.size);
    setText("[data-ships-line]", state.ships);
    setText("[data-sub-title]", sub.name);
    setText("[data-who]", "We do, from the " + sub.lineup + " lineup");
    setText("[data-who-note]", "We pick each bag from the " + sub.lineup + " lineup. Your reminder email names the next one before it ships.");
    setText("[data-coffee-line]", sub.first + " · " + sub.taste);
    return sub;
  }

  /* ---------- Account ---------- */
  function renderAccount() {
    var sub = common(), s = state.status;
    if (s === "active") panel("Next bag", sub.first + " ships " + short(ship), "Your reminder email went out " + dayName(reminder) + ". Skip it by " + dayName(skipBy) + " at 11:59\u00a0pm and you won't be charged.");
    if (s === "skipped") panel("Next bag", sub.second + " ships " + short(nextAfterSkip()), "We'll email you 3 days before it ships, like always.");
    if (s === "paused") panel("Paused", "Paused until " + short(pausedUntil()), "Nothing ships and nothing is charged until then. We'll email you 3 days before your next bag.");
    if (s === "cancelled") panel("Cancelled", "Your subscription is cancelled", "No more bags will ship and nothing else will be charged. Your saved coffees and past bags are still here.");
    show("[data-track-link]", s === "active" || s === "skipped");
    setText("[data-sub-state]", { active: "Active", skipped: "Active", paused: "Paused", cancelled: "Cancelled" }[s]);
    $$('[data-chips="ships"] .option-chip, [data-chips="size"] .option-chip').forEach(function (c) { c.disabled = s === "cancelled"; });
    // Past bags, counted back from the next one
    for (var i = 1; i <= 4; i++) setText('[data-date="past' + i + '"]', short(addDays(ship, -weeks() * 7 * i)));
  }

  /* ---------- Order status ---------- */
  function step(name, st, when, note) {
    var li = $('[data-step="' + name + '"]');
    if (!li) return;
    li.dataset.state = st;
    var num = li.querySelector("[data-num]");
    var n = Array.prototype.indexOf.call(li.parentNode.children, li) + 1;
    num.innerHTML = st === "done" ? '<i class="fa-solid fa-check" aria-hidden="true"></i><span class="sr-only">Done</span>' : String(n);
    li.querySelector("[data-when]").textContent = when;
    if (note !== undefined) { var nEl = li.querySelector("[data-step-note]"); if (nEl) nEl.textContent = note; }
    if (st === "now") li.setAttribute("aria-current", "step"); else li.removeAttribute("aria-current");
  }
  function renderStatus() {
    var sub = common(), s = state.status;
    var arrives = "Expected " + short(addWorkDays(ship, 2)) + " to " + short(addWorkDays(ship, 3));
    var titles = { active: "You can still skip this bag", skipped: "This bag is skipped", paused: "Deliveries are paused", cancelled: "Your subscription is cancelled" };
    setText("[data-status-title]", titles[s]);
    document.title = "Madcap Coffee · " + titles[s];
    step("reminder", "done", "Sent " + long(reminder));
    if (s === "active") {
      panel("Skip window open", "Skip by " + dayName(skipBy), "You have until 11:59\u00a0pm " + dayName(skipBy) + ". " + sub.first + ", " + state.size + ", ships " + long(ship) + ". Skipped bags aren't charged.");
      step("window", "now", "Open now, until " + long(skipBy) + " at 11:59\u00a0pm", "Skip, pause or change your bag here or from the email.");
      step("roast", "next", long(ship));
      step("ship", "next", long(ship));
      step("arrive", "next", arrives);
    } else {
      var why = { skipped: "You skipped this bag", paused: "You paused deliveries", cancelled: "You cancelled" }[s];
      step("window", "done", why, s === "skipped" ? "Changed your mind? Undo it before " + dayName(skipBy) + " at 11:59\u00a0pm." : "");
      ["roast", "ship", "arrive"].forEach(function (n) { step(n, "skipped", "Won't happen. Not charged."); });
      if (s === "skipped") panel("Next bag", sub.second + " ships " + short(nextAfterSkip()), "We'll email you 3 days before it ships, like always.");
      if (s === "paused") panel("Paused", "Paused until " + short(pausedUntil()), "Nothing ships and nothing is charged until then.");
      if (s === "cancelled") panel("Cancelled", "Nothing else will ship", "No more bags and no more charges. Your account keeps your saved coffees and past bags.");
    }
  }

  /* ---------- Checkout: everything in the cart ---------- */
  function renderCheckout() {
    var C = window.MadcapCart;
    var c = C ? C.get() : { sub: null, bags: [] };
    // A direct link with a subscription in it still works without the cart
    if (!c.sub && !c.bags.length && SUBS[params.get("sub")]) {
      c.sub = { sub: params.get("sub"), ships: WEEKS[params.get("ships")] ? params.get("ships") : "Every 3 weeks", size: PRICES[params.get("sub")][params.get("size")] ? params.get("size") : "8 oz", from: params.get("from") || "" };
    }
    if (!c.sub && !c.bags.length) { window.location.replace("cart.html"); return; }

    var rows = "", due = 0;
    function row(l, v) { return '<div class="summary-row"><dt class="body-small text-tertiary">' + l + '</dt><dd class="body-default text-primary">' + v + "</dd></div>"; }

    show("[data-co-sub]", !!c.sub);
    show("[data-co-note]", !!c.sub);
    show('[data-out="then"]', !!c.sub);
    if (c.sub) {
      var subKey = c.sub.sub, sub = SUBS[subKey], size = c.sub.size, ships = c.sub.ships;
      var from = c.sub.from;
      var first = (from && COFFEES[from] === subKey) ? from : sub.first;
      var cost = PRICES[subKey][size];
      var firstBag = addDays(today, 3);
      while (firstBag.getDay() !== 1) firstBag = addDays(firstBag, 1);
      setText('[data-out="sub"]', sub.name + " · " + size);
      setText('[data-out="ships"]', ships);
      setText('[data-out="first"]', first + " · " + (first !== sub.first && BAG_NOTES[first] ? BAG_NOTES[first] : sub.taste));
      setText('[data-out="first-bag"]', long(firstBag));
      setText('[data-out="who"]', "We pick each bag from the " + sub.lineup + " lineup. Your reminder email names the next one before it ships.");
      setText('[data-out="then"]', "Then " + money(cost) + " " + ships.toLowerCase() + ", charged when each bag ships. Skipped bags are never charged.");
      rows += row("Subscription, first bag · " + size, money(cost));
      due += cost;
    }

    show("[data-co-bags]", c.bags.length > 0);
    if (c.bags.length) {
      var bagRows = "", bagSum = 0, bagN = 0;
      c.bags.forEach(function (b) {
        var line = b.qty * C.BAGS[b.coffee].price;
        bagSum += line; bagN += b.qty;
        bagRows += row(b.coffee + " · 8 oz × " + b.qty, money(line));
      });
      var bagList = $("[data-co-bag-rows]");
      if (bagList) bagList.innerHTML = bagRows;
      rows += row("Single bags (" + bagN + ")", money(bagSum));
      due += bagSum;
    }
    rows += row("Shipping", "Free");
    rows += '<div class="summary-row total-row"><dt class="heading-subsection">Due today</dt><dd class="heading-subsection">' + money(due) + "</dd></div>";
    var rowsEl = $('[data-out="rows"]');
    if (rowsEl) rowsEl.innerHTML = rows;

    var q = new URLSearchParams();
    if (c.sub) {
      q.set("sub", c.sub.sub); q.set("ships", c.sub.ships); q.set("size", c.sub.size);
      if (c.sub.from && COFFEES[c.sub.from] === c.sub.sub) q.set("from", c.sub.from);
    }
    if (c.bags.length) q.set("bags", c.bags.map(function (b) { return b.coffee + ":" + b.qty; }).join(","));

    var pay = $("[data-pay]");
    var idle = "Pay " + money(due) + (c.sub ? " and subscribe" : "");
    pay.textContent = idle;
    pay.href = "confirmation.html?" + q.toString();
    // Loading state (DESIGN.md › Button) so it can't be pressed twice
    pay.addEventListener("click", function (e) {
      e.preventDefault();
      if (pay.getAttribute("aria-busy") === "true") return;
      pay.setAttribute("aria-busy", "true");
      pay.innerHTML = '<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i><span>Paying</span>';
      if (c.sub) {
        state = { status: "active", prev: null, sub: c.sub.sub, ships: c.sub.ships, size: c.sub.size, brew: state.brew, pauseWeeks: state.pauseWeeks };
        save();
      }
      setTimeout(function () {
        if (C) C.clear();
        window.location.href = pay.href;
      }, 700);
    });
    window.addEventListener("pageshow", function () { pay.removeAttribute("aria-busy"); pay.textContent = idle; });
  }

  /* ---------- Wire up ---------- */
  function render() {
    if (page === "account") renderAccount();
    if (page === "status") renderStatus();
  }

  if (page === "account") {
    var shipsG = onChips("ships", function (v) { state.ships = v; save(); saved(); render(); });
    var sizeG = onChips("size", function (v) { state.size = v; save(); saved(); render(); });
    if (shipsG) selectChip(shipsG, state.ships);
    if (sizeG) selectChip(sizeG, state.size);
    function saved() { setText("[data-saved]", "Saved. " + state.ships + ", " + state.size + ", starting with your next bag."); }

    var BREW = { "Whole bean": "We send whole beans, so you can grind right before you brew.", "Pour-over": "We grind each bag for pour-over.", "Drip machine": "We grind each bag for a drip machine.", "French press": "We grind each bag coarse, for a French press." };
    var brewG = onChips("brew", function (v) { state.brew = v; save(); setText("[data-brew-help]", "Saved. " + BREW[v]); });
    if (brewG) { selectChip(brewG, state.brew); setText("[data-brew-help]", BREW[state.brew] || BREW["Pour-over"]); }

    var pauseBtn = $('[data-action="pause"]');
    function pauseCopy() {
      if (pauseBtn) pauseBtn.textContent = "Pause for " + state.pauseWeeks + " weeks";
      setText("[data-pause-help]", "Deliveries start again " + long(pausedUntil()) + ".");
    }
    var pauseG = onChips("pause", function (v) { state.pauseWeeks = Number(v); save(); pauseCopy(); });
    if (pauseG) selectChip(pauseG, state.pauseWeeks);
    pauseCopy();
    render();
    if (params.get("pause") === "1" && state.status !== "cancelled") openD("pause-drawer", $('[data-open="pause-drawer"]'));
  }
  if (page === "status") render();
  if (page === "checkout") renderCheckout();
})();
