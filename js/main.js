/* Crepe & Cup: site behaviour. To change hours or links, edit site-config.js. */
(function () {
  "use strict";
  var SITE = window.SITE || {};
  var DAYS = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
  var NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  function all(sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); }
  function time(t) { var p = t.split(":"), h = +p[0]; return (h % 12 || 12) + (p[1] === "00" ? "" : ":" + p[1]) + (h % 24 < 12 ? " am" : " pm"); }
  function mins(t) { var p = t.split(":"); return +p[0] * 60 + +p[1]; }

  /* Day and time in Kingston, wherever the visitor is */
  function now() {
    var parts = new Intl.DateTimeFormat("en-US", { timeZone: SITE.timeZone || "America/Toronto", weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date());
    var get = function (type) { return parts.filter(function (x) { return x.type === type; })[0].value; };
    return { day: DAYS.indexOf(get("weekday").toLowerCase()), at: +get("hour") * 60 + +get("minute") };
  }

  function status() {
    var n = now(), h = SITE.hours, today = h[DAYS[n.day]], last = h[DAYS[(n.day + 6) % 7]];
    if (last && mins(last[1]) <= mins(last[0]) && n.at < mins(last[1])) return [true, "Open now until " + time(last[1])];
    if (today) {
      var from = mins(today[0]), to = mins(today[1]);
      if (to <= from) to += 1440;
      if (n.at >= from && n.at < to) return [true, "Open now until " + time(today[1])];
      if (n.at < from) return [false, "Opens today at " + time(today[0])];
    }
    for (var i = 1; i <= 7; i++) {
      var d = (n.day + i) % 7;
      if (h[DAYS[d]]) return [false, "Closed. Opens " + (i === 1 ? "tomorrow" : NAMES[d]) + " at " + time(h[DAYS[d]][0])];
    }
    return [false, "Closed"];
  }

  function hours() {
    if (!SITE.hours) return;
    var text = function (k) { return SITE.hours[k] ? time(SITE.hours[k][0]) + " to " + time(SITE.hours[k][1]) : "Closed"; };
    var week = DAYS.slice(1).concat("sun");
    var same = week.every(function (k) { return text(k) === text("mon"); });
    all("[data-hours]").forEach(function (dl) {
      dl.textContent = "";
      (same ? ["mon"] : week).forEach(function (k) {
        var row = document.createElement("div"), dt = document.createElement("dt"), dd = document.createElement("dd");
        dt.textContent = same ? "Every day" : NAMES[DAYS.indexOf(k)];
        dd.textContent = text(k);
        row.appendChild(dt); row.appendChild(dd); dl.appendChild(row);
      });
    });
    var update = function () {
      var s = status();
      all("[data-open]").forEach(function (el) { el.setAttribute("data-open", s[0]); el.querySelector("span").textContent = s[1]; el.hidden = false; });
    };
    update();
    setInterval(update, 60000);
  }

  function details() {
    if (SITE.orderUrl) all("[data-order]").forEach(function (a) { a.href = SITE.orderUrl; });
    if (SITE.phone) all("[data-phone]").forEach(function (a) { a.href = "tel:+1" + SITE.phone.replace(/\D/g, "").slice(-10); a.textContent = SITE.phone; });
    else all("[data-phone]").forEach(function (a) { a.hidden = true; });
    all("[data-social]").forEach(function (a) {
      var url = (SITE.social || {})[a.getAttribute("data-social")];
      a.hidden = !url;
      if (url) a.href = url;
    });
    all("[data-email]").forEach(function (a) { a.hidden = !SITE.email; if (SITE.email) a.href = "mailto:" + SITE.email; });
    if (SITE.rating) {
      all("[data-rating]").forEach(function (el) { el.textContent = SITE.rating.value; });
      all("[data-reviews]").forEach(function (el) { el.textContent = SITE.rating.count; });
    }
  }

  /* Keep Google's business data in step with site-config.js */
  function schema() {
    var node = document.getElementById("business-schema");
    if (!node || !SITE.hours) return;
    var data = JSON.parse(node.textContent);
    data.openingHoursSpecification = DAYS.map(function (k, i) {
      return SITE.hours[k] && { "@type": "OpeningHoursSpecification", dayOfWeek: NAMES[i], opens: SITE.hours[k][0], closes: SITE.hours[k][1] };
    }).filter(Boolean);
    if (SITE.phone) data.telephone = "+1-" + SITE.phone;
    if (SITE.rating) { data.aggregateRating.ratingValue = SITE.rating.value; data.aggregateRating.reviewCount = SITE.rating.count; }
    node.textContent = JSON.stringify(data);
  }

  function fade() {
    var els = all(".rise");
    if (!("IntersectionObserver" in window)) return els.forEach(function (el) { el.classList.add("is-in"); });
    var io = new IntersectionObserver(function (seen) {
      seen.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -6% 0px" });
    els.forEach(function (el) { io.observe(el); });
  }

  /* Menu page: underline the section being read */
  function tabs() {
    var nav = document.querySelector(".tabs");
    if (!nav) return;
    var links = all(".tabs a"), list = nav.querySelector("ul"), current;
    var update = function () {
      var line = nav.getBoundingClientRect().bottom + 80, found = links[0];
      links.forEach(function (a) { if (document.querySelector(a.getAttribute("href")).getBoundingClientRect().top <= line) found = a; });
      if (found === current) return;
      current = found;
      links.forEach(function (a) {
        a.classList.toggle("is-active", a === found);
        if (a === found) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
      });
      var box = list.getBoundingClientRect(), r = found.getBoundingClientRect();
      list.scrollLeft += (r.left + r.width / 2) - (box.left + box.width / 2);
    };
    window.addEventListener("scroll", update, { passive: true });
    update();
  }

  /* Build-your-own summary */
  function builder() {
    var form = document.querySelector(".builder"), out = document.querySelector("[data-summary]");
    if (!form) return;
    var picked = function (name) { return all('.builder input[name="' + name + '"]:checked').map(function (i) { return i.value; }); };
    var update = function () {
      var base = picked("base")[0], rest = picked("sauce").concat(picked("top")).map(function (v) { return v === "Nutella" || v === "Biscoff" ? v : v.toLowerCase(); });
      var last = rest.pop();
      out.textContent = base + " with " + (rest.length ? rest.join(", ") + " and " : "") + last;
    };
    form.addEventListener("change", update);
    update();
  }

  details(); hours(); schema(); fade(); tabs(); builder();
  all("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
