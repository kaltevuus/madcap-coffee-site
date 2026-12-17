// Lab 18: the cart. Loaded on every page.
// - Count badge on the header cart icon
// - Mini cart that opens on hover (or keyboard focus) on computers, and after
//   adding something. On phones, the icon just goes to the cart page.
// - The full cart page (cart.html)
// Nothing is sent anywhere. The cart lives in this browser tab only (sessionStorage).
(function () {
  "use strict";

  /* ---------- Data ---------- */
  var SUBS = {
    "blends": { name: "Blends Subscription", img: "images/blends-subscription-square.jpg" },
    "single-origin": { name: "Single Origin Subscription", img: "images/single-origin-subscription-square.jpg" }
  };
  var SUB_PRICES = {
    "blends": { "8 oz": 19, "2 lb": 62, "5 lb": 140 },
    "single-origin": { "8 oz": 23, "2 lb": 76, "5 lb": 172 }
  };
  var WEEKS = { "Every week": 1, "Every 2 weeks": 2, "Every 3 weeks": 3, "Every 4 weeks": 4 };
  // Single 8 oz bags, prices from the Shop coffee cards on the home page
  var BAGS = {
    "Bolt": { price: 19, img: "images/bolt.jpg" },
    "Day Dream": { price: 20, img: "images/day-dream.jpg" },
    "Hunapu": { price: 24, img: "images/hunapu.jpg" },
    "Karinga": { price: 22, img: "images/karinga.jpg" }
  };
  var MAX_QTY = 9;

  /* ---------- Storage ---------- */
  var KEY = "madcap-cart";
  function load() {
    var c = null;
    try { c = JSON.parse(sessionStorage.getItem(KEY)); } catch (e) { c = null; }
    var out = { sub: null, bags: [] };
    if (c && c.sub && SUBS[c.sub.sub] && SUB_PRICES[c.sub.sub][c.sub.size] && WEEKS[c.sub.ships]) {
      out.sub = { sub: c.sub.sub, size: c.sub.size, ships: c.sub.ships, from: BAGS[c.sub.from] ? c.sub.from : "" };
    }
    if (c && Array.isArray(c.bags)) {
      c.bags.forEach(function (b) {
        var q = Math.min(MAX_QTY, Math.max(1, parseInt(b.qty, 10) || 1));
        if (BAGS[b.coffee]) out.bags.push({ coffee: b.coffee, qty: q });
      });
    }
    return out;
  }
  var cart = load();
  function save() {
    try { sessionStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) { /* still works for this page */ }
    renderAll();
  }

  /* ---------- Math ---------- */
  function money(n) { return "$" + n.toFixed(2); }
  function subPrice() { return cart.sub ? SUB_PRICES[cart.sub.sub][cart.sub.size] : 0; }
  function bagCount() { return cart.bags.reduce(function (n, b) { return n + b.qty; }, 0); }
  function bagsTotal() { return cart.bags.reduce(function (n, b) { return n + b.qty * BAGS[b.coffee].price; }, 0); }
  function count() { return (cart.sub ? 1 : 0) + bagCount(); }
  function total() { return subPrice() + bagsTotal(); }
  function plural(n, one, many) { return n + " " + (n === 1 ? one : many); }

  /* ---------- Actions ---------- */
  var api = {
    get: function () { return JSON.parse(JSON.stringify(cart)); },
    money: money,
    SUBS: SUBS, BAGS: BAGS, SUB_PRICES: SUB_PRICES,
    total: total, subPrice: subPrice, bagsTotal: bagsTotal, bagCount: bagCount,
    addSubscription: function (o) {
      var had = !!cart.sub;
      cart.sub = { sub: SUBS[o.sub] ? o.sub : "blends", size: o.size || "8 oz", ships: o.ships || "Every 3 weeks", from: BAGS[o.from] ? o.from : "" };
      save();
      openMini("added", (had ? "Updated your subscription: " : "Added ") + SUBS[cart.sub.sub].name + ".");
    },
    addBag: function (name) {
      if (!BAGS[name]) return;
      var b = cart.bags.filter(function (x) { return x.coffee === name; })[0];
      if (b) b.qty = Math.min(MAX_QTY, b.qty + 1); else cart.bags.push({ coffee: name, qty: 1 });
      save();
      openMini("added", "Added a bag of " + name + ".");
    },
    clear: function () { cart = { sub: null, bags: [] }; save(); }
  };
  window.MadcapCart = api;

  /* ---------- Header: link and count badge ---------- */
  var cartLink = document.querySelector('.header-icon[aria-label^="Cart"]');
  var badge = null;
  if (cartLink) {
    cartLink.href = "cart.html";
    cartLink.classList.add("cart-link");
    badge = document.createElement("span");
    badge.className = "cart-badge caption";
    badge.setAttribute("aria-hidden", "true");
    cartLink.appendChild(badge);
  }
  function renderBadge() {
    if (!cartLink) return;
    var n = count();
    badge.textContent = n > 9 ? "9+" : String(n);
    badge.hidden = n === 0;
    cartLink.setAttribute("aria-label", n === 0 ? "Cart, empty" : "Cart, " + plural(n, "item", "items"));
  }

  /* ---------- Mini cart ---------- */
  var mini = null, closeTimer = null, mode = null;
  var canHover = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var onCartPage = document.querySelector('main[data-page="cart"]');

  if (cartLink) {
    mini = document.createElement("div");
    mini.className = "minicart";
    mini.id = "minicart";
    mini.setAttribute("role", "region");
    mini.setAttribute("aria-label", "Cart preview");
    mini.hidden = true;
    cartLink.insertAdjacentElement("afterend", mini);
  }

  function thumb(src) { return '<img class="minicart-thumb" src="' + src + '" alt="" width="56" height="56">'; }
  function renderMini(msg) {
    if (!mini) return;
    var html = '<div class="minicart-top"><p class="heading-subsection">Your cart</p>' +
      '<button type="button" class="drawer-close" data-mini-close aria-label="Close cart preview"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button></div>';
    if (msg) html += '<p class="status-msg body-small" role="status"><i class="fa-solid fa-check" aria-hidden="true"></i><span>' + msg + "</span></p>";
    if (count() === 0) {
      html += '<p class="body-small text-secondary">Your cart is empty.</p>' +
        '<a class="text-link label-button" href="subscriptions.html"><span class="text-link-label">Explore subscriptions</span><i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>';
    } else {
      html += '<ul class="minicart-items">';
      if (cart.sub) {
        html += '<li class="minicart-item">' + thumb(SUBS[cart.sub.sub].img) +
          '<div class="minicart-text"><p class="label-product text-primary">' + SUBS[cart.sub.sub].name + '</p>' +
          '<p class="body-small text-tertiary">' + cart.sub.size + " · " + cart.sub.ships.toLowerCase() + "</p></div>" +
          '<p class="body-small text-primary">' + money(subPrice()) + "</p></li>";
      }
      cart.bags.forEach(function (b) {
        html += '<li class="minicart-item">' + thumb(BAGS[b.coffee].img) +
          '<div class="minicart-text"><p class="label-product text-primary">' + b.coffee + "</p>" +
          '<p class="body-small text-tertiary">8 oz bag · qty ' + b.qty + "</p></div>" +
          '<p class="body-small text-primary">' + money(b.qty * BAGS[b.coffee].price) + "</p></li>";
      });
      html += "</ul>" +
        '<div class="minicart-total"><p class="body-default text-primary">Due today</p><p class="heading-subsection">' + money(total()) + "</p></div>";
      if (cart.sub) html += '<p class="caption text-tertiary">Later subscription bags are charged when each one ships. Skip, pause or cancel anytime.</p>';
      html += '<div class="stack"><a class="button button--primary button--block label-button" href="checkout.html">Checkout</a>' +
        '<a class="button button--secondary button--block label-button" href="cart.html">View cart</a></div>';
    }
    mini.innerHTML = html;
    mini.querySelector("[data-mini-close]").addEventListener("click", function () { closeMini(true); });
  }

  function place() {
    var r = cartLink.getBoundingClientRect();
    if (window.innerWidth <= 640) {
      mini.style.left = ""; mini.style.right = "";
      mini.style.top = Math.max(r.bottom + 10, 10) + "px";
    } else {
      mini.style.left = "auto";
      mini.style.right = Math.max(window.innerWidth - r.right - 8, 15) + "px";
      mini.style.top = Math.max(r.bottom + 14, 15) + "px";
    }
  }
  function openMini(how, msg) {
    if (!mini || onCartPage) return;
    clearTimeout(closeTimer);
    // An "added" message wins over a hover preview
    if (how === "hover" && mode === "added" && !mini.hidden) return;
    mode = how;
    renderMini(how === "added" ? msg : "");
    place();
    mini.hidden = false;
    cartLink.setAttribute("aria-expanded", "true");
    if (how === "added") {
      var first = mini.querySelector(".button--primary, .text-link");
      if (first) first.focus({ preventScroll: true });
    }
  }
  var refocusing = false;
  function closeMini(returnFocus) {
    if (!mini || mini.hidden) return;
    mini.hidden = true;
    mode = null;
    cartLink.setAttribute("aria-expanded", "false");
    // Sending focus back to the icon shouldn't open the preview again
    if (returnFocus) { refocusing = true; cartLink.focus(); refocusing = false; }
  }
  function closeSoon() { clearTimeout(closeTimer); closeTimer = setTimeout(function () { if (mode === "hover") closeMini(false); }, 250); }

  if (mini) {
    cartLink.setAttribute("aria-controls", "minicart");
    cartLink.setAttribute("aria-expanded", "false");
    if (canHover) {
      cartLink.addEventListener("mouseenter", function () { openMini("hover"); });
      cartLink.addEventListener("mouseleave", closeSoon);
      mini.addEventListener("mouseenter", function () { clearTimeout(closeTimer); if (mode === "added") mode = "hover"; });
      mini.addEventListener("mouseleave", closeSoon);
    }
    // Keyboard: tabbing onto the icon shows the preview; Tab moves into it
    cartLink.addEventListener("focus", function () {
      if (!refocusing && cartLink.matches(":focus-visible")) openMini("hover");
    });
    document.addEventListener("focusin", function (e) {
      if (!mini.hidden && e.target !== cartLink && !mini.contains(e.target)) closeMini(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !mini.hidden) closeMini(true);
    });
    document.addEventListener("click", function (e) {
      if (e.target.closest && e.target.closest("[data-add-bag]")) return; // the click that just added something
      if (!mini.hidden && !mini.contains(e.target) && e.target !== cartLink && !cartLink.contains(e.target)) closeMini(false);
    });
    window.addEventListener("scroll", function () { if (mode === "hover") closeMini(false); else if (!mini.hidden) place(); }, { passive: true });
    window.addEventListener("resize", function () { if (!mini.hidden) place(); });
  }

  /* ---------- Home page: Add to cart on coffee cards ---------- */
  document.querySelectorAll("[data-add-bag]").forEach(function (btn) {
    btn.addEventListener("click", function () { api.addBag(btn.dataset.addBag); });
  });

  /* ---------- Cart page ---------- */
  function renderCartPage() {
    if (!onCartPage) return;
    var keep = document.activeElement && document.activeElement.dataset ? document.activeElement.dataset : {};
    var keepKey = keep.cartAct ? keep.cartAct + "|" + (keep.key || "") : null;

    var empty = count() === 0;
    onCartPage.querySelector("[data-cart-empty]").hidden = !empty;
    onCartPage.querySelectorAll("[data-cart-full]").forEach(function (el) { el.hidden = empty; });
    onCartPage.querySelector("[data-cart-count]").textContent = empty ? "" : plural(count(), "item", "items");
    document.title = "Madcap Coffee · Your cart";
    if (empty) return;

    var list = onCartPage.querySelector("[data-cart-items]");
    var html = "";
    if (cart.sub) {
      var s = cart.sub;
      var edit = new URLSearchParams({ sub: s.sub, ships: s.ships, size: s.size });
      if (s.from) edit.set("from", s.from);
      html += '<li class="cart-item">' +
        '<img class="cart-thumb" src="' + SUBS[s.sub].img + '" alt="" width="96" height="96">' +
        '<div class="cart-text">' +
          '<p class="label-eyebrow text-secondary">Subscription</p>' +
          '<div class="cart-head"><p class="heading-subsection">' + SUBS[s.sub].name + '</p><p class="body-default text-primary cart-price">' + money(subPrice()) + '<span class="caption text-tertiary">first bag</span></p></div>' +
          '<p class="body-small text-secondary">' + s.size + " · " + s.ships.toLowerCase() + (s.from ? " · starts with " + s.from : "") + "</p>" +
          '<p class="body-small text-secondary">Then ' + money(subPrice()) + " " + s.ships.toLowerCase() + ", charged when each bag ships.</p>" +
          '<div class="cart-actions">' +
            '<a class="text-link label-button" href="product.html?' + edit.toString() + '"><span class="text-link-label">Edit</span></a>' +
            '<button type="button" class="text-link label-button" data-cart-act="remove-sub" aria-label="Remove ' + SUBS[s.sub].name + '"><span class="text-link-label">Remove</span></button>' +
          "</div>" +
        "</div>" +
      "</li>";
    }
    cart.bags.forEach(function (b) {
      html += '<li class="cart-item">' +
        '<img class="cart-thumb" src="' + BAGS[b.coffee].img + '" alt="" width="96" height="96">' +
        '<div class="cart-text">' +
          '<p class="label-eyebrow text-secondary">Single bag</p>' +
          '<div class="cart-head"><p class="heading-subsection">' + b.coffee + '</p><p class="body-default text-primary cart-price">' + money(b.qty * BAGS[b.coffee].price) + "</p></div>" +
          '<p class="body-small text-secondary">8 oz · ' + money(BAGS[b.coffee].price) + " each · one time</p>" +
          '<div class="cart-actions">' +
            '<div class="qty" role="group" aria-label="Quantity of ' + b.coffee + '">' +
              '<button type="button" class="qty-btn" data-cart-act="minus" data-key="' + b.coffee + '" aria-label="One less ' + b.coffee + '"' + (b.qty <= 1 ? " disabled" : "") + '><i class="fa-solid fa-minus" aria-hidden="true"></i></button>' +
              '<span class="qty-num body-default" aria-live="polite">' + b.qty + "</span>" +
              '<button type="button" class="qty-btn" data-cart-act="plus" data-key="' + b.coffee + '" aria-label="One more ' + b.coffee + '"' + (b.qty >= MAX_QTY ? " disabled" : "") + '><i class="fa-solid fa-plus" aria-hidden="true"></i></button>' +
            "</div>" +
            '<button type="button" class="text-link label-button" data-cart-act="remove-bag" data-key="' + b.coffee + '" aria-label="Remove ' + b.coffee + '"><span class="text-link-label">Remove</span></button>' +
          "</div>" +
        "</div>" +
      "</li>";
    });
    list.innerHTML = html;

    // Summary rail
    var rows = "";
    if (cart.sub) rows += row("Subscription, first bag", money(subPrice()));
    if (cart.bags.length) rows += row("Single bags (" + bagCount() + ")", money(bagsTotal()));
    rows += row("Shipping", "Free");
    rows += '<div class="summary-row total-row"><dt class="heading-subsection">Due today</dt><dd class="heading-subsection">' + money(total()) + "</dd></div>";
    onCartPage.querySelector("[data-cart-rows]").innerHTML = rows;
    var then = onCartPage.querySelector("[data-cart-then]");
    then.hidden = !cart.sub;
    if (cart.sub) then.textContent = "Then " + money(subPrice()) + " " + cart.sub.ships.toLowerCase() + ", charged when each bag ships. Skipped bags are never charged.";
    onCartPage.querySelector("[data-cart-note]").hidden = !cart.sub;
    var barTotal = onCartPage.querySelector("[data-bar-total]");
    if (barTotal) barTotal.textContent = money(total());

    // Put focus back where it was after a quantity change
    if (keepKey) {
      var parts = keepKey.split("|");
      var again = onCartPage.querySelector('[data-cart-act="' + parts[0] + '"]' + (parts[1] ? '[data-key="' + parts[1] + '"]' : ""));
      if (again && !again.disabled) again.focus();
      else { var h = onCartPage.querySelector("h1"); h.setAttribute("tabindex", "-1"); h.focus(); }
    }
  }
  function row(label, value) {
    return '<div class="summary-row"><dt class="body-small text-tertiary">' + label + '</dt><dd class="body-default text-primary">' + value + "</dd></div>";
  }
  // Phones: a Checkout bar stays at the bottom until the real Checkout button scrolls into view,
  // so there's only ever one Checkout on screen
  if (onCartPage && "IntersectionObserver" in window) {
    var bar = onCartPage.querySelector("[data-cart-bar]");
    var realBtn = onCartPage.querySelector("[data-cart-checkout]");
    var seen = false;
    function updateBar() { if (bar) bar.hidden = seen || count() === 0; }
    new IntersectionObserver(function (entries) { seen = entries[0].isIntersecting; updateBar(); }).observe(realBtn);
    var oldRender = renderCartPage;
    renderCartPage = function () { oldRender(); updateBar(); };
  }
  if (onCartPage) {
    onCartPage.addEventListener("click", function (e) {
      var b = e.target.closest("[data-cart-act]");
      if (!b) return;
      var act = b.dataset.cartAct, key = b.dataset.key;
      var bag = cart.bags.filter(function (x) { return x.coffee === key; })[0];
      if (act === "remove-sub") cart.sub = null;
      if (act === "remove-bag") cart.bags = cart.bags.filter(function (x) { return x.coffee !== key; });
      if (act === "plus" && bag) bag.qty = Math.min(MAX_QTY, bag.qty + 1);
      if (act === "minus" && bag) bag.qty = Math.max(1, bag.qty - 1);
      save();
    });
  }

  /* ---------- Confirmation page: a bags-only order isn't a subscription ---------- */
  var confirmList = document.querySelector(".summary-list [data-summary]") && document.querySelector(".summary-list");
  if (confirmList) {
    var params = new URLSearchParams(window.location.search);
    var bagParam = params.get("bags");
    var bags = [];
    if (bagParam) bagParam.split(",").forEach(function (pair) {
      var bits = pair.split(":"), name = bits[0], q = parseInt(bits[1], 10) || 1;
      if (BAGS[name]) bags.push({ coffee: name, qty: Math.min(MAX_QTY, Math.max(1, q)) });
    });
    if (bags.length) {
      var lines = bags.map(function (b) { return b.coffee + " × " + b.qty; }).join(", ");
      var div = document.createElement("div");
      div.className = "summary-row";
      div.innerHTML = '<dt class="body-small text-tertiary">Single bags</dt><dd class="body-default text-primary"></dd>';
      div.querySelector("dd").textContent = lines + " · ships this week";
      if (params.get("sub")) {
        confirmList.appendChild(div);
      } else {
        // No subscription in this order: say so plainly
        confirmList.querySelectorAll(".summary-row").forEach(function (r) { r.hidden = true; });
        confirmList.appendChild(div);
        var eyebrow = document.querySelector(".page .label-eyebrow");
        var h1 = document.querySelector("h1");
        if (h1) h1.textContent = "Your coffee is on its way";
        document.title = "Madcap Coffee · Order placed";
        var who = document.querySelector("[data-who-picks]"); if (who) who.hidden = true;
        var note = document.querySelector("main .note"); if (note) note.hidden = true;
        var manage = document.querySelector('main a[href="account.html"]'); if (manage) manage.textContent = "View your account";
        if (eyebrow) eyebrow.textContent = "Order confirmed";
      }
    }
  }

  /* ---------- Draw everything ---------- */
  function renderAll() {
    renderBadge();
    if (mini && !mini.hidden) { renderMini(""); place(); }
    renderCartPage();
  }
  renderAll();
})();
