/* Melvin Tabitha — portfolio
   Events & Experiences: builds one card per entry in js/events-data.js
   (newest first) into #events-track, then wires up:
     - "Read more": the first paragraph shows, the rest opens on request;
       role, location, date and skills always stay visible.
     - a photo/video viewer (native <dialog>): previous/next, arrow keys,
       swipe, Escape to close, focus returned to the button that opened it.
   Runs before js/carousel.js, which then turns the row into a carousel. */
(function () {
  "use strict";

  var track = document.getElementById("events-track");
  var events = window.PORTFOLIO_EVENTS;
  if (!track || !events || !events.length) return;

  events = events.slice().sort(function (a, b) {
    return a.datetime < b.datetime ? 1 : a.datetime > b.datetime ? -1 : 0;
  });

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  var ICONS = {
    role: '<path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z"/><path d="M4 20c0-3.3 3.6-6 8-6s8 2.7 8 6"/>',
    location: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    date: '<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  };
  function icon(name) {
    return '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICONS[name] + "</svg>";
  }

  var frag = document.createDocumentFragment();
  events.forEach(function (ev, n) {
    var li = el("li", "event-card");
    li.id = "event-" + ev.id;
    var titleId = "event-title-" + ev.id;
    li.setAttribute("aria-labelledby", titleId);

    // Picture: opens the viewer. Hidden from screen readers; the "View
    // photos" button below is the accessible route to the same viewer.
    var media = ev.media || [];
    var hasVideo = media.some(function (m) { return m.type === "video"; });
    var pic = el("button", "event-media" + (ev.cover && ev.cover.fit === "contain" ? " is-contain" : ""));
    pic.type = "button";
    pic.tabIndex = -1;
    pic.setAttribute("aria-hidden", "true");
    if (ev.cover) {
      var img = el("img");
      img.src = ev.cover.src;
      img.width = ev.cover.w;
      img.height = ev.cover.h;
      img.alt = "";
      img.loading = n < 3 ? "eager" : "lazy"; // the first row loads straight away
      img.decoding = "async";
      pic.appendChild(img);
    }
    // Badge in the first person: "I organised", "I moderated", "I took part".
    pic.appendChild(el("span", "event-kind", "I " + ev.kind.toLowerCase()));
    if (hasVideo) {
      var play = el("span", "event-play");
      play.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor"/></svg>';
      pic.appendChild(play);
    }
    li.appendChild(pic);

    var body = el("div", "event-body");
    var h3 = el("h3", "event-title", ev.title);
    h3.id = titleId;
    body.appendChild(h3);

    var dl = el("dl", "event-facts");
    [["Role", ev.role, "role"], ["Location", ev.location, "location"], ["Date", ev.date, "date"]].forEach(function (f) {
      if (!f[1]) return;
      var row = el("div", "event-fact");
      var dt = el("dt");
      dt.innerHTML = icon(f[2]) + '<span class="visually-hidden">' + f[0] + "</span>";
      var dd = el("dd");
      if (f[2] === "date" && ev.datetime) {
        var t = el("time", null, f[1]);
        t.setAttribute("datetime", ev.datetime);
        dd.appendChild(t);
      } else {
        dd.textContent = f[1];
      }
      row.appendChild(dt);
      row.appendChild(dd);
      dl.appendChild(row);
    });
    body.appendChild(dl);

    var desc = el("div", "event-desc");
    desc.id = "event-desc-" + ev.id;
    (ev.summary || []).forEach(function (text, k) {
      var p = el("p");
      if (k === 0) {
        // First paragraph: a shortened copy for the collapsed card, plus the
        // full text (always available to screen readers).
        var short = el("span", "event-short");
        short.setAttribute("aria-hidden", "true");
        p.appendChild(short);
        p.appendChild(el("span", "event-full", text));
      } else {
        p.textContent = text;
      }
      desc.appendChild(p);
    });
    body.appendChild(desc);

    var toggle = el("button", "event-toggle", "Read more");
    toggle.type = "button";
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-controls", desc.id);
    toggle.addEventListener("click", function () {
      var open = li.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.textContent = open ? "Show less" : "Read more";
    });
    body.appendChild(toggle);

    if (ev.skills && ev.skills.length) {
      var ul = el("ul", "event-skills");
      ul.setAttribute("aria-label", "Skills demonstrated");
      ev.skills.forEach(function (s) { ul.appendChild(el("li", null, s)); });
      body.appendChild(ul);
    }

    if (media.length) {
      var actions = el("p", "event-actions");
      var view = el("button", "event-view");
      view.type = "button";
      var photos = media.filter(function (m) { return m.type !== "video"; }).length;
      view.textContent = hasVideo && !photos ? "Watch the video" : "View photos (" + media.length + ")";
      view.setAttribute("aria-label", view.textContent + ": " + ev.title);
      actions.appendChild(view);
      body.appendChild(actions);
      var openIt = function () { openViewer(ev, 0, view); };
      view.addEventListener("click", openIt);
      pic.addEventListener("click", openIt);
    }

    li.appendChild(body);
    frag.appendChild(li);
  });
  track.appendChild(frag);

  /* Collapsed cards show the first two lines of the first paragraph, cut
     part-way through a word ("…") so the sentence visibly continues. The
     longest piece that fits in two lines is found by binary search. */
  var LINES = 2;
  var cards = Array.prototype.slice.call(track.querySelectorAll(".event-card"));
  function shorten(card) {
    var p = card.querySelector(".event-desc p");
    var short = p && p.querySelector(".event-short");
    if (!short) return false;
    var full = p.querySelector(".event-full").textContent;
    var lh = parseFloat(getComputedStyle(p).lineHeight) || 24;
    var max = lh * LINES + 2;
    short.textContent = full;
    if (p.offsetHeight <= max) return false; // already fits: nothing to cut
    var lo = 0, hi = full.length;
    while (lo < hi) {
      var mid = (lo + hi + 1) >> 1;
      short.textContent = full.slice(0, mid).replace(/\s+$/, "") + "…";
      if (p.offsetHeight <= max) lo = mid; else hi = mid - 1;
    }
    var n = lo;
    // The cut should land inside a word of four or more letters. If it falls
    // between words, or inside a short word ("in", "the"), step back and cut
    // the previous longer word instead.
    var start = full.lastIndexOf(" ", n - 1) + 1;
    var stop = full.indexOf(" ", start);
    if (stop === -1) stop = full.length;
    var word = full.slice(start, stop).replace(/[.,;:!?’”)]+$/, "");
    if (n <= start || n >= start + word.length || word.length <= 3) {
      var end = full.slice(0, n <= start ? n : start).replace(/[\s.,;:!?’”)]+$/, "");
      var prev = end.match(/\S+$/);
      while (prev && prev[0].replace(/[.,;:!?’”(“]/g, "").length <= 3 && end.length > prev[0].length) {
        end = end.slice(0, -prev[0].length).replace(/[\s.,;:!?’”)]+$/, "");
        prev = end.match(/\S+$/);
      }
      n = prev ? end.length - Math.ceil(prev[0].length / 3) : end.length;
    }
    short.textContent = full.slice(0, n) + "…";
    return true;
  }
  function syncCards() {
    cards.forEach(function (card) {
      if (card.classList.contains("is-open")) return;
      var cut = shorten(card);
      var more = cut || card.querySelector(".event-desc").children.length > 1;
      card.querySelector(".event-toggle").hidden = !more;
    });
  }
  syncCards();
  var resizeTimer = null;
  window.addEventListener("resize", function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(syncCards, 150);
  });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(syncCards);

  /* ---- Viewer ------------------------------------------------------------ */
  var dialog = document.getElementById("event-viewer");
  var current = null, index = 0, opener = null;
  if (!dialog || typeof dialog.showModal !== "function") {
    // No <dialog>: open the first photo or the video directly.
    openViewer = function (ev) { window.open(ev.media[0].src, "_blank", "noopener"); };
    return;
  }
  var stage = dialog.querySelector(".cert-viewer-stage");
  var title = dialog.querySelector(".cert-viewer-title");
  var count = dialog.querySelector(".cv-count");
  var steps = dialog.querySelectorAll(".cv-step");

  function show(i, autoplay) {
    var list = current.media;
    index = (i + list.length) % list.length;
    var m = list[index];
    stage.innerHTML = "";
    var node;
    if (m.type === "video") {
      node = el("video", "cert-viewer-img event-viewer-video");
      node.src = m.src;
      if (m.poster) node.poster = m.poster;
      node.controls = true;
      node.preload = "metadata";
      node.setAttribute("playsinline", "");
      node.setAttribute("aria-label", m.alt || "");
    } else {
      node = el("img", "cert-viewer-img");
      node.src = m.src;
      node.alt = m.alt || "";
      var next = list[(index + 1) % list.length];
      if (next && next.type !== "video") new Image().src = next.src;
    }
    node.width = m.w;
    node.height = m.h;
    stage.appendChild(node);
    // Opened from the play button (a click), so the browser allows sound.
    if (autoplay && m.type === "video") {
      var playing = node.play();
      if (playing && playing.catch) playing.catch(function () {});
    }
    var many = list.length > 1;
    count.textContent = many ? index + 1 + " of " + list.length : "";
    Array.prototype.forEach.call(steps, function (b) { b.hidden = !many; });
  }

  function openViewer(ev, i, from) {
    current = ev;
    opener = from;
    title.textContent = ev.title;
    show(i, true);
    dialog.showModal();
    document.documentElement.classList.add("viewer-open");
  }

  // Any other single image on the page can use this viewer too: a link with
  // data-lightbox (plus data-title, data-w, data-h, data-alt) opens its image
  // here instead of leaving the page.
  Array.prototype.forEach.call(document.querySelectorAll("a[data-lightbox]"), function (a) {
    a.addEventListener("click", function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return;
      e.preventDefault();
      openViewer({
        title: a.getAttribute("data-title") || "",
        media: [{
          src: a.getAttribute("href"),
          w: +a.getAttribute("data-w") || 0,
          h: +a.getAttribute("data-h") || 0,
          alt: a.getAttribute("data-alt") || "",
        }],
      }, 0, a);
    });
  });

  dialog.addEventListener("close", function () {
    document.documentElement.classList.remove("viewer-open");
    stage.innerHTML = ""; // also stops a playing video
    if (opener) opener.focus();
  });
  dialog.querySelector(".cv-close").addEventListener("click", function () { dialog.close(); });
  Array.prototype.forEach.call(steps, function (b) {
    b.addEventListener("click", function () { show(index + (+b.getAttribute("data-dir"))); });
  });
  dialog.addEventListener("click", function (e) {
    if (e.target !== dialog) return;
    var r = dialog.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
  });
  dialog.addEventListener("keydown", function (e) {
    if (!current || current.media.length < 2 || e.target.tagName === "VIDEO") return;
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
    if (x0 === null || !current || current.media.length < 2) { x0 = null; return; }
    var dx = e.changedTouches[0].clientX - x0;
    var dy = e.changedTouches[0].clientY - y0;
    x0 = y0 = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) show(index + (dx < 0 ? 1 : -1));
  }, { passive: true });
})();
