// Madcap Coffee wireframe site: drawer, chip selection, and passing the
// chosen subscription from the product page to the confirmation page.
(function () {
  "use strict";

  var params = new URLSearchParams(window.location.search);
  var SUBS = {
    "blends": "Blends Subscription",
    "single-origin": "Single Origin Subscription"
  };
  // Price per bag, by subscription and bag size
  var PRICES = {
    "blends": { "8 oz": 19, "2 lb": 62, "5 lb": 140 },
    "single-origin": { "8 oz": 23, "2 lb": 76, "5 lb": 172 }
  };

  // Lab 17: what each subscription is, how it tastes and who picks (DESIGN.md › Subscription option card, Info note)
  var SUB_COPY = {
    "blends": {
      desc: "Our everyday coffees. We pick a blend for each bag, and your reminder email says which one before it ships.",
      taste: ["chocolate", "caramel", "nuts"],
      lineup: "Blends",
      firstCoffee: "Bolt"
    },
    "single-origin": {
      desc: "A different single-farm coffee in every delivery, picked by our roasters as each harvest comes in. Your reminder email says which one before it ships.",
      taste: ["fruit", "florals", "changes every bag"],
      lineup: "Single Origin",
      firstCoffee: "Hunapu"
    }
  };
  // Lab 17: which subscription each coffee card belongs to (finding 3)
  var COFFEES = {
    "Bolt": "blends",
    "Day Dream": "blends",
    "Hunapu": "single-origin",
    "Karinga": "single-origin"
  };
  // Lab 17: cups per bag at 15 to 20 g a cup (finding 8)
  var CUPS = { "8 oz": [11, 15], "2 lb": [45, 60], "5 lb": [113, 151] };
  var WEEKS = { "Every week": 1, "Every 2 weeks": 2, "Every 3 weeks": 3, "Every 4 weeks": 4 };

  /* ---- Product page: which subscription was chosen ---- */
  var subKey = SUBS[params.get("sub")] ? params.get("sub") : "blends";
  var subName = SUBS[subKey];
  var subInput = document.querySelector("[data-sub-input]");
  if (subInput) {
    subInput.value = subKey;
    document.querySelectorAll("[data-sub-name]").forEach(function (el) {
      el.textContent = subName;
    });
    document.title = "Madcap Coffee · " + subName;

    // Bag photo follows the subscription
    var subImage = document.querySelector("[data-sub-image]");
    if (subImage) {
      subImage.src = "images/" + subKey + "-subscription.jpg";
      subImage.alt = subName + " bag";
    }

    // Lab 17: description, taste and who picks follow the subscription
    var copy = SUB_COPY[subKey];
    var descOut = document.querySelector("[data-sub-desc]");
    var tasteOut = document.querySelector("[data-sub-taste]");
    if (descOut) descOut.textContent = copy.desc;
    if (tasteOut) tasteOut.textContent = "Tastes like: " + copy.taste.join(" · ");

    // Lab 17: keep the coffee they came from in view (finding 3)
    var from = params.get("from");
    var fromNote = document.querySelector("[data-from-note]");
    var fromInput = document.querySelector("[data-from-input]");
    if (from && COFFEES[from] === subKey) {
      if (fromNote) {
        fromNote.textContent = "You came from " + from + ". It's one of the coffees in this subscription.";
        fromNote.hidden = false;
      }
      if (fromInput) fromInput.value = from;
    }
  }

  /* ---- Product page: bag size in cups a week (Lab 17, finding 8) ---- */
  var cupsOut = document.querySelector("[data-cups]");
  var shipsInput = document.querySelector('input[name="ships"]');
  function updateCups() {
    if (!cupsOut || !shipsInput) return;
    var sizeEl = document.querySelector('input[name="size"]');
    var cups = CUPS[sizeEl.value];
    var weeks = WEEKS[shipsInput.value];
    if (!cups || !weeks) return;
    var lo = Math.round(cups[0] / weeks), hi = Math.round(cups[1] / weeks);
    var perWeek = lo === hi ? "about " + lo : "about " + lo + " to " + hi;
    cupsOut.textContent = sizeEl.value + " makes about " + cups[0] + " to " + cups[1] + " cups. " +
      shipsInput.value + ", that's " + perWeek + " cups a week.";
  }
  updateCups();

  /* ---- Product page: price follows the chosen bag size ---- */
  var priceOut = document.querySelector("[data-price]");
  var sizeInput = document.querySelector('input[name="size"]');
  function updatePrice() {
    if (!priceOut || !sizeInput) return;
    var price = PRICES[subKey][sizeInput.value];
    if (price) priceOut.textContent = "$" + price.toFixed(2);
  }
  updatePrice();

  /* ---- Lab 18: coming back from the cart's Edit link keeps the chosen size and schedule ---- */
  document.querySelectorAll("[data-chip-group]").forEach(function (group) {
    var hidden = group.parentElement.querySelector('input[type="hidden"]');
    if (!hidden) return;
    var wanted = params.get(hidden.name);
    var match = wanted && group.querySelector('.option-chip[data-value="' + wanted.replace(/"/g, "") + '"]');
    if (!match) return;
    group.querySelectorAll(".option-chip").forEach(function (c) {
      c.setAttribute("aria-pressed", c === match ? "true" : "false");
    });
    hidden.value = wanted;
  });
  updatePrice();
  updateCups();

  /* ---- Chips: one selected per group ---- */
  document.querySelectorAll("[data-chip-group]").forEach(function (group) {
    var hidden = group.parentElement.querySelector('input[type="hidden"]');
    group.addEventListener("click", function (event) {
      var chip = event.target.closest(".option-chip");
      if (!chip || chip.disabled) return;
      group.querySelectorAll(".option-chip").forEach(function (c) {
        c.setAttribute("aria-pressed", c === chip ? "true" : "false");
      });
      if (hidden) hidden.value = chip.dataset.value;
      updatePrice();
      updateCups();
    });
  });

  /* ---- Subscribe: Button loading state (DESIGN.md) so it can't be pressed twice ---- */
  var subscribeBtn = document.querySelector("[data-subscribe]");
  if (subscribeBtn) {
    var form = subscribeBtn.form;
    var idleLabel = subscribeBtn.innerHTML;
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (subscribeBtn.getAttribute("aria-busy") === "true") return;
      subscribeBtn.setAttribute("aria-busy", "true");
      subscribeBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i><span>Subscribing</span>';
      setTimeout(function () {
        // Lab 18: Subscribe adds to the cart and opens the mini cart. Without the cart script, go to checkout.
        if (window.MadcapCart) {
          window.MadcapCart.addSubscription({
            sub: subKey,
            ships: form.querySelector('input[name="ships"]').value,
            size: form.querySelector('input[name="size"]').value,
            from: form.querySelector('input[name="from"]').value
          });
          subscribeBtn.removeAttribute("aria-busy");
          subscribeBtn.innerHTML = idleLabel;
        } else {
          form.submit();
        }
      }, 700);
    });
    // Coming back with the browser's Back button: reset the button
    window.addEventListener("pageshow", function () {
      subscribeBtn.removeAttribute("aria-busy");
      subscribeBtn.innerHTML = idleLabel;
    });
  }

  /* ---- Confirmation page: show what was picked ---- */
  var coffeeOut = document.querySelector('[data-summary="coffee"]');
  if (coffeeOut && params.has("sub")) {
    var size = params.get("size") || "8 oz";
    coffeeOut.textContent = subName + " · " + size;
    var shipsOut = document.querySelector('[data-summary="ships"]');
    if (shipsOut && params.get("ships")) shipsOut.textContent = params.get("ships");
  }

  /* ---- Confirmation page: first coffee and who picks (Lab 17, finding 4) ---- */
  var firstCoffeeOut = document.querySelector('[data-summary="first-coffee"]');
  if (firstCoffeeOut) {
    var conf = SUB_COPY[subKey];
    var cameFrom = params.get("from");
    var first = (cameFrom && COFFEES[cameFrom] === subKey) ? cameFrom : conf.firstCoffee;
    // Lab 18: a coffee someone came from shows the notes printed on its own bag
    var BAG_NOTES = { "Bolt": "deep, chocolate, syrupy", "Day Dream": "floral, stone fruit, citrus", "Karinga": "black cherry, nectarine, blood orange" };
    var notes = (first !== conf.firstCoffee && BAG_NOTES[first]) ? BAG_NOTES[first] : conf.taste.join(", ");
    firstCoffeeOut.textContent = first + " · " + notes;
    var whoOut = document.querySelector("[data-who-picks]");
    if (whoOut) whoOut.textContent = "We pick each bag from the " + conf.lineup + " lineup. Your reminder email names the next one before it ships.";
  }

  /* ---- Confirmation page: first bag ships the first Monday at least 3 days out ---- */
  var firstBagOut = document.querySelector('[data-summary="first-bag"]');
  if (firstBagOut) {
    var firstBag = new Date();
    firstBag.setDate(firstBag.getDate() + 3);
    while (firstBag.getDay() !== 1) firstBag.setDate(firstBag.getDate() + 1);
    firstBagOut.textContent = firstBag.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
  }

  /* ---- Placeholder page: show which page was clicked ---- */
  var placeholderName = document.querySelector("[data-placeholder-name]");
  var requested = params.get("page");
  if (placeholderName && requested) {
    placeholderName.textContent = requested;
    document.title = "Madcap Coffee · " + requested;
  }

  /* ---- "How skipping works" drawer ---- */
  var drawer = document.getElementById("skip-drawer");
  if (!drawer) return;
  var overlay = document.querySelector(".overlay");
  var lastFocus = null;

  function focusables() {
    return drawer.querySelectorAll("button, a[href]");
  }

  function open(trigger) {
    lastFocus = trigger || document.activeElement;
    overlay.hidden = false;
    drawer.hidden = false;
    document.body.classList.add("is-locked");
    drawer.querySelector(".drawer-close").focus();
  }

  function close() {
    overlay.hidden = true;
    drawer.hidden = true;
    document.body.classList.remove("is-locked");
    if (lastFocus) lastFocus.focus();
  }

  document.querySelectorAll("[data-open-drawer]").forEach(function (btn) {
    btn.addEventListener("click", function () { open(btn); });
  });
  document.querySelectorAll("[data-close-drawer]").forEach(function (el) {
    el.addEventListener("click", close);
  });

  document.addEventListener("keydown", function (event) {
    if (drawer.hidden) return;
    if (event.key === "Escape") { close(); return; }
    if (event.key === "Tab") {
      var items = focusables();
      var first = items[0];
      var last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault(); last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault(); first.focus();
      }
    }
  });
})();
