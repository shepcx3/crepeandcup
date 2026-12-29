/* "As seen on TikTok": a phone that scrolls through videos using TikTok's official player.
   A video loads only when the section is near the screen, plays muted, and the next one follows when it ends. */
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
  function play() {
    if (!seen) return;
    if (!frame(now)) {
      var f = document.createElement("iframe");
      f.title = "TikTok video from " + picks[now].textContent;
      f.allow = "autoplay; fullscreen; encrypted-media";
      f.src = "https://www.tiktok.com/player/v1/" + slides[now].getAttribute("data-id") +
        "?music_info=0&description=1&rel=0&muted=1&autoplay=" + (still ? 0 : 1);
      slides[now].appendChild(f);
    } else if (!still) send(now, "play");
  }
  function show(i) {
    send(now, "pause");
    now = (i + slides.length) % slides.length;
    feed.style.transform = "translateY(" + -100 * now + "%)";
    picks.forEach(function (b, n) { b.setAttribute("aria-current", n === now); });
    slides.forEach(function (s, n) { s.inert = n !== now; });
    play();
  }

  picks.forEach(function (b, n) { b.addEventListener("click", function () { show(n); }); });
  [].forEach.call(box.querySelectorAll("[data-step]"), function (b) {
    b.addEventListener("click", function () { show(now + +b.getAttribute("data-step")); });
  });
  addEventListener("message", function (e) {
    if (e.origin !== "https://www.tiktok.com" || !e.data) return;
    var from = slides.findIndex(function (s, n) { return frame(n) && frame(n).contentWindow === e.source; });
    if (from < 0) return;
    var playing = e.data.type === "onStateChange" && e.data.value === 1;
    if ((from !== now || !seen) && (playing || e.data.type === "onPlayerReady")) return send(from, "pause");
    if (e.data.type === "onPlayerReady") { send(from, "mute"); play(); }
    if (e.data.type === "onStateChange" && e.data.value === 0 && !still) show(now + 1);
  });
  new IntersectionObserver(function (e) {
    seen = e[0].isIntersecting;
    if (seen) play(); else send(now, "pause");
  }, { threshold: 0.35 }).observe(box.querySelector(".tok-phone"));
  show(0);
})();
