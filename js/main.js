/* Crepe & Cup: small site behaviours.
   Owners: you should not need to edit this file. Use site-config.js.   */
(function () {
  "use strict";

  var SITE = window.SITE || {};
  var DAYS = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
  var NAMES = { sun: "Sunday", mon: "Monday", tue: "Tuesday", wed: "Wednesday", thu: "Thursday", fri: "Friday", sat: "Saturday" };
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  function formatTime(hhmm) {
    var p = hhmm.split(":"), h = Number(p[0]);
    return (h % 12 || 12) + ":" + p[1] + " " + (h % 24 < 12 ? "AM" : "PM");
  }
  function toMinutes(hhmm) { var p = hhmm.split(":"); return Number(p[0]) * 60 + Number(p[1]); }

  /* Current day and time in Kingston, whatever the visitor's clock is set to */
  function kingstonNow() {
    var parts = new Intl.DateTimeFormat("en-US", {
      timeZone: SITE.timeZone || "America/Toronto", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23"
    }).formatToParts(new Date());
    var get = function (type) { return parts.filter(function (x) { return x.type === type; })[0].value; };
    return { day: DAYS.indexOf(get("weekday").toLowerCase()), minutes: Number(get("hour")) * 60 + Number(get("minute")) };
  }

  function openStatus() {
    var now = kingstonNow(), hours = SITE.hours;
    var today = hours[DAYS[now.day]], yesterday = hours[DAYS[(now.day + 6) % 7]];
    /* late night carried over from yesterday (closing after midnight) */
    if (yesterday && toMinutes(yesterday[1]) <= toMinutes(yesterday[0]) && now.minutes < toMinutes(yesterday[1])) {
      return { open: true, text: "Open now until " + formatTime(yesterday[1]) };
    }
    if (today) {
      var from = toMinutes(today[0]), to = toMinutes(today[1]);
      if (to <= from) to += 1440;
      if (now.minutes >= from && now.minutes < to) return { open: true, text: "Open now until " + formatTime(today[1]) };
      if (now.minutes < from) return { open: false, text: "Closed. Opens today at " + formatTime(today[0]) };
    }
    for (var i = 1; i <= 7; i++) {
      var key = DAYS[(now.day + i) % 7];
      if (hours[key]) return { open: false, text: "Closed. Opens " + (i === 1 ? "tomorrow" : NAMES[key]) + " at " + formatTime(hours[key][0]) };
    }
    return { open: false, text: "Closed" };
  }

  /* ---------- Hours ---------- */
  function renderHours() {
    if (!SITE.hours) return;
    var order = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];
    var text = function (k) { return SITE.hours[k] ? formatTime(SITE.hours[k][0]) + " – " + formatTime(SITE.hours[k][1]) : "Closed"; };
    var same = order.every(function (k) { return text(k) === text("mon"); });
    var todayKey = DAYS[kingstonNow().day];

    all("[data-hours-table]").forEach(function (body) {
      body.textContent = "";
      (same ? ["mon"] : order).forEach(function (k) {
        var tr = document.createElement("tr"), th = document.createElement("th"), td = document.createElement("td");
        th.scope = "row";
        th.textContent = same ? "Every day" : NAMES[k];
        td.textContent = text(k);
        if (same || k === todayKey) tr.className = "is-today";
        tr.appendChild(th); tr.appendChild(td); body.appendChild(tr);
      });
    });
    all("[data-hours-summary]").forEach(function (el) {
      el.textContent = same ? "Daily " + text("mon") : "Today " + text(todayKey);
    });
    /* "Open until 10 PM" and "7 days a week" mentions in the page text */
    var openDays = order.filter(function (k) { return SITE.hours[k]; });
    var latest = openDays.map(function (k) {
      var o = toMinutes(SITE.hours[k][0]), c = toMinutes(SITE.hours[k][1]);
      return { time: SITE.hours[k][1], at: c <= o ? c + 1440 : c };
    }).sort(function (a, b) { return b.at - a.at; })[0];
    if (latest) all("[data-close]").forEach(function (el) { el.textContent = formatTime(latest.time).replace(":00", ""); });
    all("[data-days-open]").forEach(function (el) { el.textContent = openDays.length; });

    all("[data-hours-note]").forEach(function (el) {
      el.textContent = SITE.hoursNote || "";
      el.hidden = !SITE.hoursNote;
    });

    var update = function () {
      var s = openStatus();
      all("[data-open-status]").forEach(function (el) {
        el.setAttribute("data-open", String(s.open));
        el.querySelector("[data-open-text]").textContent = s.text;
        el.hidden = false;
      });
    };
    update();
    setInterval(update, 60000);
  }

  /* ---------- Contact, ordering, social, rating ---------- */
  function renderDetails() {
    var links = (SITE.orderLinks || []).filter(function (l) { return l.url; });
    if (links.length) {
      all("a[data-order]").forEach(function (a) { a.href = links[0].url; });
      all("[data-order-list]").forEach(function (box) {
        box.textContent = "";
        links.forEach(function (l, i) {
          var a = document.createElement("a");
          a.className = "btn " + (i ? "btn--cocoa" : "btn--berry");
          a.href = l.url; a.target = "_blank"; a.rel = "noopener";
          a.textContent = "Order on " + l.name;
          box.appendChild(a);
        });
      });
    }

    all("[data-phone]").forEach(function (el) {
      el.hidden = !SITE.phone;
      if (!SITE.phone) return;
      var a = el.matches("a") ? el : el.querySelector("a");
      if (a) a.href = "tel:+1" + SITE.phone.replace(/\D/g, "").replace(/^1(?=\d{10}$)/, "");
      all("[data-phone-text]", el).forEach(function (t) { t.textContent = SITE.phone; });
    });
    all("[data-email]").forEach(function (el) {
      el.hidden = !SITE.email;
      if (!SITE.email) return;
      var a = el.matches("a") ? el : el.querySelector("a");
      if (a) a.href = "mailto:" + SITE.email;
      all("[data-email-text]", el).forEach(function (t) { t.textContent = SITE.email; });
    });
    all("[data-social]").forEach(function (el) {
      var url = (SITE.social || {})[el.getAttribute("data-social")];
      el.hidden = !url;
      var a = el.matches("a") ? el : el.querySelector("a");
      if (url && a) a.href = url;
    });
    if (SITE.rating) {
      all("[data-rating-value]").forEach(function (el) { el.textContent = SITE.rating.value; });
      all("[data-rating-count]").forEach(function (el) { el.textContent = SITE.rating.count; });
    }
  }

  /* Keep Google's business data (JSON-LD) in step with site-config.js */
  function syncSchema() {
    var node = document.getElementById("business-schema");
    if (!node || !SITE.hours) return;
    var data = JSON.parse(node.textContent);
    data.openingHoursSpecification = DAYS.filter(function (k) { return SITE.hours[k]; }).map(function (k) {
      return { "@type": "OpeningHoursSpecification", dayOfWeek: NAMES[k], opens: SITE.hours[k][0], closes: SITE.hours[k][1] };
    });
    if (SITE.phone) data.telephone = "+1-" + SITE.phone;
    if (SITE.rating) { data.aggregateRating.ratingValue = SITE.rating.value; data.aggregateRating.reviewCount = SITE.rating.count; }
    data.sameAs = Object.keys(SITE.social || {}).map(function (k) { return SITE.social[k]; }).filter(Boolean);
    node.textContent = JSON.stringify(data);
  }

  /* ---------- Mobile navigation ---------- */
  function setupNav() {
    var btn = document.querySelector(".nav-toggle"), nav = document.getElementById("site-nav");
    if (!btn || !nav) return;
    var set = function (open) { btn.setAttribute("aria-expanded", String(open)); nav.classList.toggle("is-open", open); };
    btn.addEventListener("click", function () { set(btn.getAttribute("aria-expanded") !== "true"); });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) set(false); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && btn.getAttribute("aria-expanded") === "true") { set(false); btn.focus(); }
    });
    document.addEventListener("click", function (e) { if (!e.target.closest(".site-header")) set(false); });
  }

  /* ---------- Rotating review highlights ---------- */
  function setupRotator() {
    var box = document.querySelector("[data-rotator]");
    if (!box) return;
    var items = all("li", box), btn = box.querySelector("button"), i = 0, paused = reduceMotion, hover = false;
    btn.setAttribute("aria-pressed", String(paused));
    btn.addEventListener("click", function () { paused = !paused; btn.setAttribute("aria-pressed", String(paused)); });
    box.addEventListener("mouseenter", function () { hover = true; });
    box.addEventListener("mouseleave", function () { hover = false; });
    setInterval(function () {
      if (paused || hover || document.hidden) return;
      items[i].classList.remove("is-active");
      i = (i + 1) % items.length;
      items[i].classList.add("is-active");
    }, 4500);
  }

  /* ---------- Fade-in on scroll + gentle hero parallax ---------- */
  function setupMotion() {
    var els = all(".reveal");
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); } });
      }, { rootMargin: "0px 0px -8% 0px" });
      els.forEach(function (el) { io.observe(el); });
    } else {
      els.forEach(function (el) { el.classList.add("is-visible"); });
    }

    var media = document.querySelector(".hero__media");
    if (media && !reduceMotion) {
      var ticking = false;
      window.addEventListener("scroll", function () {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(function () {
          media.style.setProperty("--parallax", Math.min(window.scrollY * 0.12, media.offsetHeight * 0.035) + "px");
          ticking = false;
        });
      }, { passive: true });
    }
  }

  /* ---------- Menu page: highlight the current category ---------- */
  function setupCategoryNav() {
    var nav = document.querySelector(".cat-nav");
    if (!nav) return;
    var links = all("a", nav), list = nav.querySelector("ul"), current = null;
    var sections = links.map(function (a) { return document.querySelector(a.getAttribute("href")); });
    var update = function () {
      var line = nav.getBoundingClientRect().bottom + 90, found = null;
      sections.forEach(function (s, i) { if (s.getBoundingClientRect().top <= line) found = links[i]; });
      if (found === current) return;
      current = found;
      links.forEach(function (a) {
        var on = a === found;
        a.classList.toggle("is-active", on);
        if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
      });
      if (found) list.scrollTo({ left: found.offsetLeft - (list.clientWidth - found.offsetWidth) / 2, behavior: reduceMotion ? "auto" : "smooth" });
    };
    window.addEventListener("scroll", update, { passive: true });
    update();
  }

  /* ---------- Build-your-own configurator ---------- */
  function setupBuilder() {
    var form = document.getElementById("builder-form");
    if (!form) return;
    var summary = document.getElementById("builder-summary");
    var copy = document.getElementById("builder-copy");
    var labels = function (name) {
      return all('input[name="' + name + '"]:checked', form).map(function (i) { return i.getAttribute("data-label"); });
    };
    var list = function (a) { return a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + " and " + a[a.length - 1]; };

    var update = function () {
      var base = labels("base")[0], sauces = labels("sauce"), tops = labels("topping");
      var text = "Your " + base.toLowerCase();
      if (sauces.length) text += " with " + list(sauces);
      if (tops.length) text += (sauces.length ? ", topped with " : " topped with ") + list(tops);
      summary.textContent = text + (sauces.length || tops.length ? "." : " is waiting. Pick a sauce!");

      var on = all("input:checked", form).map(function (i) { return i.value; });
      all("[data-layer]").forEach(function (l) { l.classList.toggle("is-on", on.indexOf(l.getAttribute("data-layer")) > -1); });
      if (copy) copy.textContent = "Copy my order";
    };
    form.addEventListener("change", update);
    form.addEventListener("submit", function (e) { e.preventDefault(); });

    if (copy) {
      if (!navigator.clipboard) copy.hidden = true;
      copy.addEventListener("click", function () {
        navigator.clipboard.writeText(summary.textContent).then(
          function () { copy.textContent = "Copied! Show it at the counter"; },
          function () { copy.textContent = "Couldn't copy. Screenshot it instead"; }
        );
      });
    }
    update();
  }

  renderDetails();
  renderHours();
  syncSchema();
  setupNav();
  setupRotator();
  setupMotion();
  setupCategoryNav();
  setupBuilder();
  all("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
