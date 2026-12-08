/* Melvin Tabitha — portfolio
   Certificate viewer for the Certifications section. Progressive enhancement:
   every "View certificate" button is a plain link to the full-size image, so
   it still works without JavaScript or where <dialog> is unsupported. With
   both available it opens a modal viewer: previous/next buttons, arrow keys,
   swipe, Escape to close, and focus returned to the button that opened it. */
(function () {
  "use strict";

  /* ---- "Read more": only the paragraph is shortened. The achievements and
     skill tags always stay visible. The button sits right after the paragraph
     and is only added where the text is actually cut off. --------------- */
  var toggles = [];
  Array.prototype.forEach.call(document.querySelectorAll(".cert-card"), function (card, i) {
    var desc = card.querySelector(".cert-desc");
    if (!desc) return;
    desc.id = desc.id || "cert-desc-" + (i + 1);
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "cert-toggle";
    btn.setAttribute("aria-expanded", "false");
    btn.setAttribute("aria-controls", desc.id);
    btn.textContent = "Read more";
    btn.addEventListener("click", function () {
      var open = card.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      btn.textContent = open ? "Show less" : "Read more";
    });
    desc.insertAdjacentElement("afterend", btn);
    toggles.push({ card: card, desc: desc, btn: btn });
  });
  function syncToggles() {
    toggles.forEach(function (t) {
      if (t.card.classList.contains("is-open")) return;
      t.btn.hidden = t.desc.scrollHeight <= t.desc.clientHeight + 1;
    });
  }
  syncToggles();
  window.addEventListener("resize", syncToggles);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(syncToggles);

  var dialog = document.getElementById("cert-viewer");
  var buttons = Array.prototype.slice.call(document.querySelectorAll("a.cert-view"));
  if (!dialog || !buttons.length || typeof dialog.showModal !== "function") return;

  var img = dialog.querySelector(".cert-viewer-img");
  var title = dialog.querySelector(".cert-viewer-title");
  var count = dialog.querySelector(".cv-count");
  var index = 0;
  var opener = null;

  function show(i) {
    index = (i + buttons.length) % buttons.length;
    var a = buttons[index];
    img.src = a.getAttribute("href");
    img.width = +a.getAttribute("data-w") || 0;
    img.height = +a.getAttribute("data-h") || 0;
    img.alt = a.getAttribute("data-alt") || "";
    title.textContent = a.getAttribute("data-title") || "";
    count.textContent = index + 1 + " of " + buttons.length;
    var next = buttons[(index + 1) % buttons.length];
    if (next) new Image().src = next.getAttribute("href");
  }

  function open(i, from) {
    opener = from;
    show(i);
    dialog.showModal();
    document.documentElement.classList.add("viewer-open");
  }

  // Each card has a button (keyboard and screen readers) and a clickable
  // picture (mouse and touch). Both open the same certificate.
  buttons.forEach(function (btn, i) {
    var card = btn.closest(".cert-card");
    var thumb = card && card.querySelector("a.cert-thumb");
    [btn, thumb].forEach(function (el) {
      if (!el) return;
      el.addEventListener("click", function (e) {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return;
        e.preventDefault();
        open(i, btn);
      });
    });
  });

  dialog.addEventListener("close", function () {
    document.documentElement.classList.remove("viewer-open");
    img.removeAttribute("src");
    if (opener) opener.focus();
  });

  dialog.querySelector(".cv-close").addEventListener("click", function () {
    dialog.close();
  });
  Array.prototype.forEach.call(dialog.querySelectorAll(".cv-step"), function (b) {
    b.addEventListener("click", function () {
      show(index + (+b.getAttribute("data-dir")));
    });
  });

  // A click on the dimmed area around the panel closes the viewer.
  dialog.addEventListener("click", function (e) {
    if (e.target !== dialog) return;
    var r = dialog.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
  });

  dialog.addEventListener("keydown", function (e) {
    if (e.key === "ArrowRight") { e.preventDefault(); show(index + 1); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); show(index - 1); }
  });

  var x0 = null, y0 = null;
  dialog.addEventListener("touchstart", function (e) {
    if (e.touches.length !== 1) return;
    x0 = e.touches[0].clientX;
    y0 = e.touches[0].clientY;
  }, { passive: true });
  dialog.addEventListener("touchend", function (e) {
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0;
    var dy = e.changedTouches[0].clientY - y0;
    x0 = y0 = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) show(index + (dx < 0 ? 1 : -1));
  }, { passive: true });
})();
