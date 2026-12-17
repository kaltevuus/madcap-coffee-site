// Motion layer (branch: motion). Loaded last on every page.
// - Lets drawers, the scrim and the mini cart animate out before they hide
// - Fades sections and cards in as they scroll into view
// - Small feedback: cart badge bump, chip pick, soft refresh on changing text
// Nothing here changes what the pages do. With reduced motion turned on, only
// the image wells are added (they're just wrappers) and everything else is skipped.
(function () {
  "use strict";

  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Image wells, so card photos can zoom inside a fixed frame ---------- */
  function wrap(img, cls) {
    if (!img || img.parentElement.classList.contains(cls)) return;
    var well = document.createElement("span");
    well.className = cls;
    img.parentNode.insertBefore(well, img);
    well.appendChild(img);
  }
  document.querySelectorAll(".card > .card-image").forEach(function (img) { wrap(img, "card-well"); });
  document.querySelectorAll(".option > .option-image").forEach(function (img) { wrap(img, "option-well"); });

  if (reduce) return;

  /* ---------- Animated hiding ----------
     The page scripts show and hide drawers, the scrim and the mini cart with
     el.hidden = true / false. On those elements, setting hidden to true now plays
     a short "leaving" animation first, then really hides. Reading el.hidden
     answers right away, so the page scripts behave exactly as before. */
  function animateHiding(el, ms) {
    if (!el || el.__mcHiding) return;
    el.__mcHiding = true;
    var wantHidden = el.hasAttribute("hidden");
    var timer = null;
    Object.defineProperty(el, "hidden", {
      configurable: true,
      get: function () { return wantHidden; },
      set: function (v) {
        v = !!v;
        if (v === wantHidden) return;
        wantHidden = v;
        clearTimeout(timer);
        if (!v) {
          el.classList.remove("is-leaving");
          el.removeAttribute("hidden");
          return;
        }
        el.classList.add("is-leaving");
        timer = setTimeout(function () {
          el.classList.remove("is-leaving");
          if (wantHidden) el.setAttribute("hidden", "");
        }, ms);
      }
    });
  }
  document.querySelectorAll(".drawer, .overlay").forEach(function (el) { animateHiding(el, 160); });
  // cart.js adds the mini cart right after the header icon
  animateHiding(document.getElementById("minicart"), 120);

  /* ---------- Scroll reveals ---------- */
  if ("IntersectionObserver" in window) {
    var groups = [
      // [selector, stagger between siblings in ms]
      [".promo-copy > *", 70],
      ".page-head, .hero, .chooser, .exit-strip > h2, .shop > h2, nav[aria-label='Breadcrumb']",
      [".card", 70],
      [".exit-item", 60],
      [".option", 80],
      "main > .info-note:not([data-from-note])",
      ".product-image, .buy",
      [".main-col > .block, .main-col > .divider", 50],
      ".rail",
      [".cart-empty > *", 50],
      ".page--narrow > *"
    ];
    var seen = [];
    groups.forEach(function (g) {
      var sel = Array.isArray(g) ? g[0] : g;
      var step = Array.isArray(g) ? g[1] : 0;
      var byParent = new Map();
      document.querySelectorAll(sel).forEach(function (el) {
        if (seen.indexOf(el) !== -1 || el.hasAttribute("hidden")) return;
        seen.push(el);
        var i = byParent.get(el.parentNode) || 0;
        byParent.set(el.parentNode, i + 1);
        el.setAttribute("data-reveal", "");
        el.style.setProperty("--reveal-delay", Math.min(i * step, 320) + "ms");
      });
    });

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add("is-in");
        io.unobserve(e.target);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });

    // Wait one frame so things already on screen still get their gentle entrance
    requestAnimationFrame(function () {
      seen.forEach(function (el) { io.observe(el); });
    });
    // Clean up after reveal so hover transforms on cards aren't delayed
    document.addEventListener("transitionend", function (e) {
      var el = e.target;
      if (el.hasAttribute && el.hasAttribute("data-reveal") && el.classList.contains("is-in") && e.propertyName === "opacity") {
        el.removeAttribute("data-reveal");
        el.classList.remove("is-in");
        el.style.removeProperty("--reveal-delay");
      }
    });
  }

  /* ---------- Replay a one-off class animation ---------- */
  function replay(el, cls) {
    if (!el) return;
    el.classList.remove(cls);
    void el.offsetWidth; // restart the animation
    el.classList.add(cls);
  }
  document.addEventListener("animationend", function (e) {
    ["is-bumped", "is-picked", "is-updated"].forEach(function (c) { e.target.classList.remove(c); });
  });

  /* ---------- Cart badge bump when the count changes ---------- */
  var badge = document.querySelector(".cart-badge");
  if (badge) {
    var last = badge.textContent;
    new MutationObserver(function () {
      if (badge.textContent !== last && !badge.hidden) replay(badge, "is-bumped");
      last = badge.textContent;
    }).observe(badge, { childList: true, characterData: true, subtree: true });
  }

  /* ---------- Chips settle when picked ---------- */
  document.addEventListener("click", function (e) {
    var chip = e.target.closest && e.target.closest(".option-chip");
    if (chip && !chip.disabled) replay(chip, "is-picked");
  });

  /* ---------- Changing text refreshes softly ---------- */
  var watch = document.querySelectorAll("[data-price], [data-cups], [data-saved], [data-brew-help], [data-pause-help], [data-next='title']");
  watch.forEach(function (el) {
    var before = el.textContent;
    new MutationObserver(function () {
      if (el.textContent === before) return;
      before = el.textContent;
      replay(el, "is-updated");
    }).observe(el, { childList: true, characterData: true, subtree: true });
  });
})();
