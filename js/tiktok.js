/* "As seen on TikTok": a phone that scrolls through videos using TikTok's official player.
   Videos load only when the section is close to the screen, play muted, and move on when one ends. */
(function () {
  "use strict";
  var box = document.querySelector(".tok");
  if (!box || !("IntersectionObserver" in window)) return;
  var feed = box.querySelector(".tok-feed"), slides = [].slice.call(feed.children);
  var picks = [].slice.call(box.querySelectorAll("[data-go]"));
  var still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var now = 0, seen = false;

  function frame(i) { return slides[i].querySelector("iframe"); }
  function send(i, type) {
    var f = frame(i);
    if (f) f.contentWindow.postMessage({ type: type, "x-tiktok-player": true }, "https://www.tiktok.com");
  }
  function load(i) {
    if (frame(i)) return;
    var f = document.createElement("iframe");
    f.title = "TikTok video from " + picks[i].textContent;
    f.allow = "autoplay; fullscreen; encrypted-media";
    f.src = "https://www.tiktok.com/player/v1/" + slides[i].getAttribute("data-id") + "?rel=0&loop=0&music_info=0&description=1";
    slides[i].appendChild(f);
  }
  function play() { if (seen && !still) { send(now, "mute"); send(now, "play"); } }
  function show(i) {
    send(now, "pause");
    now = (i + slides.length) % slides.length;
    feed.style.transform = "translateY(" + -100 * now + "%)";
    picks.forEach(function (b, n) { b.setAttribute("aria-current", n === now); });
    slides.forEach(function (s, n) { s.inert = n !== now; });
    if (seen) load(now);
    play();
  }

  picks.forEach(function (b, n) { b.addEventListener("click", function () { show(n); }); });
  [].forEach.call(box.querySelectorAll("[data-step]"), function (b) {
    b.addEventListener("click", function () { show(now + +b.getAttribute("data-step")); });
  });
  addEventListener("message", function (e) {
    if (e.origin !== "https://www.tiktok.com" || !e.data || !frame(now) || e.source !== frame(now).contentWindow) return;
    if (e.data.type === "onPlayerReady") play();
    if (e.data.type === "onStateChange" && e.data.value === 0 && !still) show(now + 1);
  });
  new IntersectionObserver(function (e) {
    seen = e[0].isIntersecting;
    if (seen) { load(now); play(); } else send(now, "pause");
  }, { threshold: 0.35 }).observe(box.querySelector(".tok-phone"));
  show(0 - 0);
})();
