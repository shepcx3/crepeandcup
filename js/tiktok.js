/* "As seen on TikTok": a phone that scrolls through three videos by itself, without sound.
   Each slide is a saved cover picture. TikTok's official player sits on top, with its buttons off,
   and is shown only once it is really playing, so a slow or blocked player never shows. */
(function () {
  "use strict";
  var box = document.querySelector(".tt");
  if (!box) return;
  var feed = box.querySelector(".tt-feed"), slides = [].slice.call(feed.children);
  var dots = [].slice.call(box.querySelectorAll("[data-go]"));
  var still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var now = 0, seen = false, held = false, timer;

  function frame() { return slides[now].querySelector("iframe"); }
  function send(type) {
    var f = frame();
    if (f) f.contentWindow.postMessage({ type: type, "x-tiktok-player": true }, "https://www.tiktok.com");
  }
  function run() {
    clearTimeout(timer);
    if (!seen || still) return;
    if (!frame()) {
      var f = document.createElement("iframe");
      f.title = "TikTok video preview, no sound";
      f.tabIndex = -1;
      f.allow = "autoplay; encrypted-media";
      f.src = "https://www.tiktok.com/player/v1/" + slides[now].getAttribute("data-id") +
        "?autoplay=1&muted=1&loop=1&controls=0&progress_bar=0&play_button=0&volume_control=0" +
        "&fullscreen_button=0&timestamp=0&music_info=0&description=0&rel=0&native_context_menu=0&closed_caption=0";
      slides[now].querySelector("a").insertBefore(f, slides[now].querySelector(".tt-cap"));
    }
    if (!held) timer = setTimeout(function () { show(now + 1); }, 6000);
  }
  function show(i) {
    var old = frame();
    now = (i + slides.length) % slides.length;
    feed.style.transform = "translateY(" + -100 * now + "%)";
    dots.forEach(function (d, n) { d.setAttribute("aria-current", n === now); });
    slides.forEach(function (s, n) { s.inert = n !== now; });
    if (old && old !== frame()) setTimeout(function () { var f = frame(); if (old !== f) old.remove(); }, 800);
    run();
  }

  dots.forEach(function (d, n) { d.addEventListener("click", function () { show(n); }); });
  var phone = box.querySelector(".tt-phone");
  phone.addEventListener("mouseenter", function () { held = true; clearTimeout(timer); });
  phone.addEventListener("mouseleave", function () { held = false; run(); });
  addEventListener("message", function (e) {
    var f = frame();
    if (e.origin !== "https://www.tiktok.com" || !e.data || !f || e.source !== f.contentWindow) return;
    if (e.data.type === "onPlayerReady") { send("mute"); send("play"); }
    if (e.data.type === "onStateChange" && e.data.value === 1) { send("mute"); f.classList.add("on"); }
  });
  show(0);
  if ("IntersectionObserver" in window) new IntersectionObserver(function (e) {
    seen = e[0].isIntersecting;
    if (seen) run(); else { clearTimeout(timer); send("pause"); }
  }, { threshold: 0.35 }).observe(phone);
})();
