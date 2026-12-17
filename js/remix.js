// Little Amps remix: marks the current page in the nav and fills the
// "In this subscription right now" list on the product page.
// Taste ratings (1 to 5) and notes come from Madcap's own bag labels.
(function () {
  "use strict";

  /* ---- Current page in the nav ---- */
  var here = location.pathname.split("/").pop() || "index.html";
  var navMap = { "subscriptions.html": "subscriptions.html", "product.html": "subscriptions.html" };
  var target = navMap[here];
  if (target) {
    document.querySelectorAll('.nav a[href="' + target + '"]').forEach(function (a) {
      a.setAttribute("aria-current", "page");
    });
  }

  /* ---- Product page lineup ---- */
  var COFFEES = [
    { name: "Bolt", img: "images/bolt.jpg", sub: "blends", origin: "Latin America · House blend", notes: "deep, chocolate, syrupy", s: 3, a: 2, b: 4, roast: 62, roastLabel: "Medium roast" },
    { name: "Day Dream", img: "images/day-dream.jpg", sub: "blends", origin: "East Africa · Blend", notes: "floral, stone fruit, citrus", s: 3, a: 4, b: 2, roast: 28, roastLabel: "Light roast" },
    { name: "Hunapu", img: "images/hunapu.jpg", sub: "single-origin", origin: "Antigua, Guatemala", notes: "blueberry, lime zest, vanilla", s: 4, a: 3, b: 3, roast: 32, roastLabel: "Light roast" },
    { name: "Karinga", img: "images/karinga.jpg", sub: "single-origin", origin: "Kiambu, Kenya", notes: "black cherry, nectarine, blood orange", s: 4, a: 3, b: 4, roast: 22, roastLabel: "Light roast" }
  ];

  function esc(t) {
    return String(t).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  function dial(label, v) {
    return '<li class="dial"><span class="dial-face" style="--v:' + v + '" aria-hidden="true"></span>' +
      '<span class="dial-label">' + label + '<span class="sr-only">: ' + v + ' of 5</span></span></li>';
  }

  function dialList(c) {
    return '<ul class="dials">' + dial("Sweetness", c.s) + dial("Acidity", c.a) + dial("Body", c.b) + '</ul>';
  }

  /* ---- Account page: saved coffees get their dials ---- */
  document.querySelectorAll(".fave").forEach(function (li) {
    var img = li.querySelector("img");
    var c = img && COFFEES.filter(function (x) { return img.getAttribute("src") === x.img; })[0];
    if (!c) return;
    li.insertAdjacentHTML("beforeend", dialList(c));
  });

  var lineup = document.querySelector("[data-lineup]");
  var list = document.querySelector("[data-lineup-list]");
  if (!lineup || !list) return;

  var params = new URLSearchParams(location.search);
  var sub = params.get("sub") === "single-origin" ? "single-origin" : "blends";
  var from = params.get("from");

  var html = COFFEES.filter(function (c) { return c.sub === sub; }).map(function (c) {
    var isFrom = c.name === from;
    return '<li class="lineup-item' + (isFrom ? " is-from" : "") + '">' +
      '<img class="lineup-thumb" src="' + c.img + '" alt="" width="72" height="72">' +
      '<div class="lineup-text">' +
        '<div class="lineup-row"><p class="body-default text-primary"><strong>' + esc(c.name) + '</strong>' +
          (isFrom ? ' <span class="caption mono-upper text-tertiary">· You came from here</span>' : "") + '</p>' +
          '<p class="caption mono-upper text-tertiary">' + esc(c.origin) + '</p></div>' +
        '<p class="body-small text-secondary">Notes: ' + esc(c.notes) + '</p>' +
        '<div class="lineup-row">' + dialList(c) +
          '<div class="roast lineup-roast"><span class="roast-track" style="--roast:' + c.roast + '%" aria-hidden="true"></span>' +
          '<p class="caption roast-label">' + c.roastLabel + '</p></div></div>' +
      '</div></li>';
  }).join("");

  list.innerHTML = html;
  lineup.hidden = false;
})();
