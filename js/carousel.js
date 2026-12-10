/* Melvin Tabitha — portfolio
   Sideways card rows (Skills, Services). The row itself is a native
   scroll-snap scroller, so swipe, trackpad and keyboard work with or without
   this script. This adds the previous/next arrows, the position dots and the
   edge fades, and hides the controls whenever every card already fits. */
(function () {
  "use strict";

  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  Array.prototype.forEach.call(document.querySelectorAll("[data-carousel]"), function (root) {
    var track = root.querySelector(".carousel-track");
    // A row can have more than one pair of arrows (e.g. beside the cards
    // and again under them); they all work the same way.
    var prevs = Array.prototype.slice.call(root.querySelectorAll(".carousel-prev"));
    var nexts = Array.prototype.slice.call(root.querySelectorAll(".carousel-next"));
    var prev = prevs[0];
    var next = nexts[0];
    var anchorSel = root.getAttribute("data-arrow-anchor");
    var dotsEl = root.querySelector(".carousel-dots");
    if (!track || !prev || !next) return;
    var cards = Array.prototype.slice.call(track.children);

    var dots = cards.map(function (card, i) {
      var d = document.createElement("button");
      d.type = "button";
      d.className = "carousel-dot";
      d.tabIndex = -1; // the arrows and the row itself are the keyboard route
      d.addEventListener("click", function () { goTo(i); });
      if (dotsEl) dotsEl.appendChild(d);
      return d;
    });

    function behavior() { return reduced ? "auto" : "smooth"; }

    function goTo(i) {
      var card = cards[Math.max(0, Math.min(cards.length - 1, i))];
      track.scrollTo({ left: card.offsetLeft - track.offsetLeft - parseFloat(getComputedStyle(track).paddingLeft || 0), behavior: behavior() });
    }

    // Arrows move one card at a time, so nothing is skipped past unseen.
    function step(dir) {
      var gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      var width = cards[0] ? cards[0].getBoundingClientRect().width + gap : track.clientWidth;
      track.scrollBy({ left: dir * width, behavior: behavior() });
    }
    prevs.forEach(function (b) { b.addEventListener("click", function () { step(-1); }); });
    nexts.forEach(function (b) { b.addEventListener("click", function () { step(1); }); });

    function update() {
      var max = track.scrollWidth - track.clientWidth;
      var x = track.scrollLeft;
      var overflow = max > 2;
      root.classList.toggle("has-overflow", overflow);
      root.classList.toggle("can-prev", overflow && x > 2);
      root.classList.toggle("can-next", overflow && x < max - 2);
      prevs.forEach(function (b) { b.disabled = !overflow || x <= 2; });
      nexts.forEach(function (b) { b.disabled = !overflow || x >= max - 2; });

      // Side arrows centred on part of the card (e.g. the photo) rather than
      // the middle of a tall card, so they sit where the eye already is.
      if (anchorSel && cards[0]) {
        var a = cards[0].querySelector(anchorSel);
        if (a) root.style.setProperty("--arrow-top", (a.offsetTop + a.offsetHeight / 2) + "px");
      }

      // A dot is active while its card is mostly in view.
      var box = track.getBoundingClientRect();
      cards.forEach(function (card, i) {
        var r = card.getBoundingClientRect();
        var seen = Math.min(r.right, box.right) - Math.max(r.left, box.left);
        dots[i].classList.toggle("is-active", seen > r.width * 0.6);
      });
    }

    var queued = false;
    function schedule() {
      if (queued) return;
      queued = true;
      requestAnimationFrame(function () { queued = false; update(); });
    }
    track.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(update);
    update();
  });
})();
