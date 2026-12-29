/* Opening animation: a cook pours a crêpe that flips into the name, which then flies up to the header.
   It plays once per visit to the home page. Add ?intro to the address to replay it. Tap to skip.
   To remove it, delete the "intro" block and this script tag from index.html. */
(function () {
  "use strict";
  var el = document.querySelector(".intro");
  if (!el || !document.documentElement.classList.contains("intro-on")) return;
  var name = el.querySelector(".intro-name span"), logo, done = false;
  var SKIP = ["pointerdown", "keydown", "wheel", "touchmove"];

  function finish() {
    if (done) return;
    done = true;
    if (logo) logo.style.visibility = "";
    el.remove();
    SKIP.forEach(function (e) { removeEventListener(e, finish); });
  }

  function reveal() {
    if (done) return;
    logo = document.querySelector(".top .logo");
    if (!logo || !name.animate) return finish();
    var a = name.getBoundingClientRect(), b = logo.getBoundingClientRect();
    var x = b.left + b.width / 2 - a.left - a.width / 2, y = b.top + b.height / 2 - a.top - a.height / 2;
    var timing = { duration: 450, easing: "cubic-bezier(.7,0,.2,1)", fill: "forwards" };
    logo.style.visibility = "hidden";
    el.style.pointerEvents = "none";
    el.querySelector(".intro-bg").animate([{ opacity: 1 }, { opacity: 0 }], timing);
    name.animate([{ transform: "none" }, { transform: "translate(" + x + "px," + y + "px) scale(" + b.width / a.width + ")" }], timing).onfinish = finish;
  }

  name.addEventListener("animationend", function () { setTimeout(reveal, 200); });
  SKIP.forEach(function (e) { addEventListener(e, finish, { passive: true }); });
})();
