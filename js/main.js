/* Melvin Tabitha — portfolio
   Vanilla JS. Everything here is an enhancement: the site reads fine without it. */
(function () {
  "use strict";

  /* ---- Mobile navigation ------------------------------------------------
     Full-screen panel on phones. While it is open, <html> carries .nav-open:
     the page behind stops scrolling and the menu icon turns into a cross. */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".site-nav");
  if (toggle && nav) {
    var setOpen = function (open) {
      nav.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Menu");
      document.documentElement.classList.toggle("nav-open", open);
    };
    toggle.addEventListener("click", function () {
      setOpen(!nav.classList.contains("open"));
    });
    // Close the panel after choosing a link (mobile)
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) setOpen(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && nav.classList.contains("open")) {
        setOpen(false);
        toggle.focus();
      }
    });
    // If the window grows past the phone layout, drop the open state
    var desk = window.matchMedia("(min-width: 901px)");
    var onDesk = function (e) { if (e.matches) setOpen(false); };
    if (desk.addEventListener) desk.addEventListener("change", onDesk);
    else if (desk.addListener) desk.addListener(onDesk);
  }

  /* ---- Scroll-spy: highlight the section currently in view --------------- */
  var spyLinks = Array.prototype.slice.call(
    document.querySelectorAll('.site-nav a[href^="#"], .site-nav a[href^="/#"]')
  );
  if (spyLinks.length && "IntersectionObserver" in window) {
    var byId = {};
    spyLinks.forEach(function (a) {
      var id = a.getAttribute("href").split("#")[1];
      if (id) byId[id] = a;
    });
    var sections = Object.keys(byId)
      .map(function (id) {
        return document.getElementById(id);
      })
      .filter(Boolean);
    if (sections.length) {
      var spy = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              spyLinks.forEach(function (a) {
                a.classList.remove("active");
              });
              var link = byId[entry.target.id];
              if (link) link.classList.add("active");
            }
          });
        },
        { rootMargin: "-40% 0px -55% 0px" }
      );
      sections.forEach(function (s) {
        spy.observe(s);
      });
    }
  }

  /* ---- Reveal on scroll --------------------------------------------------- */
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  /* ---- Project cards: "Read more" -------------------------------------
     Only the description is shortened; metrics and chips stay visible. The
     button only shows where the text is actually cut off. */
  var descToggles = [];
  Array.prototype.forEach.call(
    document.querySelectorAll(".project-body .desc, .project-card .desc, .service .desc"),
    function (desc, i) {
      desc.id = desc.id || "project-desc-" + (i + 1);
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "desc-toggle";
      btn.setAttribute("aria-expanded", "false");
      btn.setAttribute("aria-controls", desc.id);
      btn.textContent = "Read more";
      btn.addEventListener("click", function () {
        var open = desc.classList.toggle("is-open");
        btn.setAttribute("aria-expanded", open ? "true" : "false");
        btn.textContent = open ? "Show less" : "Read more";
      });
      desc.insertAdjacentElement("afterend", btn);
      descToggles.push({ desc: desc, btn: btn });
    }
  );
  function syncDescToggles() {
    descToggles.forEach(function (t) {
      if (t.desc.classList.contains("is-open")) return;
      t.btn.hidden = t.desc.scrollHeight <= t.desc.clientHeight + 1;
      t.desc.classList.toggle("has-toggle", !t.btn.hidden);
    });
  }
  if (descToggles.length) {
    syncDescToggles();
    window.addEventListener("resize", syncDescToggles);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(syncDescToggles);
  }

  /* ---- Skill cards: "Show more" ---------------------------------------
     Cards with more than four items show the first four (or as many as the
     card's data-show says); the rest open on request, so a long card doesn't
     make the whole row taller. */
  var SKILLS_SHOWN = 4;
  Array.prototype.forEach.call(document.querySelectorAll(".skill-group"), function (group, i) {
    var list = group.querySelector("ul");
    var shown = +group.getAttribute("data-show") || SKILLS_SHOWN;
    if (!list || list.children.length <= shown) return;
    Array.prototype.forEach.call(list.children, function (li, n) {
      if (n >= shown) li.classList.add("skill-extra");
    });
    list.id = list.id || "skill-list-" + (i + 1);
    group.classList.add("is-clamped");
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "desc-toggle skill-toggle";
    btn.setAttribute("aria-expanded", "false");
    btn.setAttribute("aria-controls", list.id);
    var extra = list.children.length - shown;
    btn.textContent = "Show more (+" + extra + ")";
    btn.addEventListener("click", function () {
      var open = group.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      btn.textContent = open ? "Show less" : "Show more (+" + extra + ")";
    });
    list.insertAdjacentElement("afterend", btn);
  });

  /* ---- About: "Read more" -------------------------------------------- */
  var aboutBtn = document.querySelector(".about-toggle");
  if (aboutBtn) {
    var aboutCopy = aboutBtn.closest(".about-copy");
    aboutBtn.hidden = false;
    aboutBtn.addEventListener("click", function () {
      var open = aboutCopy.classList.toggle("is-open");
      aboutBtn.setAttribute("aria-expanded", open ? "true" : "false");
      aboutBtn.textContent = open ? "Show less" : "Read more";
    });
  }

  var revealEls = document.querySelectorAll(".reveal");
  if (revealEls.length && "IntersectionObserver" in window && !reduced) {
    var ro = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            ro.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
    );
    revealEls.forEach(function (el) {
      ro.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("in");
    });
  }

  /* ---- Copy email to clipboard -------------------------------------------- */
  document.querySelectorAll("[data-copy]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var value = btn.getAttribute("data-copy");
      function done() {
        btn.classList.add("copied");
        window.setTimeout(function () {
          btn.classList.remove("copied");
        }, 2000);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(value).then(done, function () {});
      } else {
        // Fallback for older browsers
        var ta = document.createElement("textarea");
        ta.value = value;
        ta.setAttribute("readonly", "");
        ta.style.position = "absolute";
        ta.style.left = "-9999px";
        document.body.appendChild(ta);
        ta.select();
        try {
          document.execCommand("copy");
          done();
        } catch (e) {}
        document.body.removeChild(ta);
      }
    });
  });

  /* ---- Contact form ------------------------------------------------------------
     Submits to Formspree, which emails the message to me. With JavaScript the
     message is sent in the background and a thank-you note replaces the form;
     without it, the form posts normally to Formspree. WhatsApp stays available
     as a second option using the same draft. */
  var form = document.getElementById("compose-form");
  if (form) {
    var errEl = form.querySelector(".error");
    var sentEl = form.querySelector(".sent");
    var sentText = form.querySelector(".sent-text");
    var submitBtn = form.querySelector('button[type="submit"]');
    var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    function fail(msg, field) {
      errEl.textContent = msg;
      if (field) {
        field.setAttribute("aria-invalid", "true");
        field.focus();
      }
      return null;
    }
    function read(needEmail) {
      ["name", "email", "message"].forEach(function (n) {
        form.elements[n].removeAttribute("aria-invalid");
      });
      var name = form.elements.name.value.trim();
      var email = form.elements.email.value.trim();
      var message = form.elements.message.value.trim();
      if (!name) return fail("Please add your name.", form.elements.name);
      if (needEmail && !EMAIL_RE.test(email))
        return fail("Please add a valid email address so I can reply.", form.elements.email);
      if (!message) return fail("Please write a short message first.", form.elements.message);
      errEl.textContent = "";
      return { name: name, email: email, message: message };
    }
    function setFieldsHidden(hidden) {
      Array.prototype.forEach.call(form.children, function (el) {
        if (el !== sentEl && el.tagName !== "H3") el.hidden = hidden;
      });
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var d = read(true);
      if (!d || !window.fetch) {
        if (d) form.submit(); // very old browsers: plain post to Formspree
        return;
      }
      submitBtn.disabled = true;
      submitBtn.textContent = "Sending…";
      fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      })
        .then(function (res) {
          return res.json().catch(function () { return {}; }).then(function (body) {
            if (!res.ok) {
              var msg = body && body.errors && body.errors.length
                ? body.errors.map(function (x) { return x.message; }).join(" ")
                : "";
              throw new Error(msg);
            }
          });
        })
        .then(function () {
          sentText.textContent =
            "Thank you, " + d.name + ". Your message has reached my inbox, and I’ll reply to " +
            d.email + " as soon as I can.";
          form.reset();
          setFieldsHidden(true);
          sentEl.hidden = false;
          sentEl.focus();
        })
        .catch(function (err) {
          errEl.textContent =
            (err && err.message ? err.message + " " : "") +
            "Your message couldn’t be sent just now. Please try again, or use WhatsApp or email.";
        })
        .then(function () {
          submitBtn.disabled = false;
          submitBtn.textContent = "Send message";
        });
    });

    var again = document.getElementById("compose-again");
    if (again) {
      again.addEventListener("click", function () {
        sentEl.hidden = true;
        setFieldsHidden(false);
        form.elements.name.focus();
      });
    }

    var waBtn = document.getElementById("compose-whatsapp");
    if (waBtn) {
      waBtn.addEventListener("click", function () {
        var d = read(false);
        if (!d) return;
        var text = "Hi Melvin, I'm " + d.name + ".\n\n" + d.message;
        window.open(
          "https://wa.me/254729563144?text=" + encodeURIComponent(text),
          "_blank",
          "noopener"
        );
      });
    }
  }

  /* ---- Hero role typing cycle ------------------------------------------------
     Starts from the identity ("Software Developer") that is already in the
     HTML — so the primary identity is readable the instant the page paints.
     After a pause, the typing cycle swaps in the secondary role so the
     distinction between identity and capability is explicit. */
  var roleText = document.getElementById("role-text");
  var roleTag = document.getElementById("role-tag");
  if (roleText && roleTag) {
    var roleReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var roles = [
      { text: "Software Developer", tag: "identity", cls: "" },
      { text: "Search Engine Optimization (SEO)", tag: "also offers", cls: "secondary" },
      { text: "Data Migration", tag: "also offers", cls: "secondary" }
    ];
    if (roleReduced) {
      // Reduced motion: no typing. Keep the identity static; append secondary.
      roleText.textContent = roles[0].text;
      roleTag.textContent = roles[0].tag;
      var hint = document.createElement("span");
      hint.className = "role-also";
      hint.style.marginLeft = "10px";
      hint.style.color = "var(--muted)";
      hint.textContent = "· also offers " + roles.slice(1).map(function (r) { return r.text; }).join(" and ");
      roleText.parentNode.appendChild(hint);
    } else {
      // Start fully showing role 0 (already in markup). Pause, then cycle.
      var idx = 0;
      var ch = roles[0].text.length;
      var state = "pausing";
      var SPEED_TYPE = 55, SPEED_DEL = 28, PAUSE_FULL = 2400, PAUSE_EMPTY = 320;

      function applyTag() {
        roleTag.textContent = roles[idx].tag;
        roleTag.className = "role-tag " + roles[idx].cls;
      }
      function schedule(fn, ms) { setTimeout(fn, ms); }
      function tick() {
        var cur = roles[idx];
        if (state === "typing") {
          ch++;
          roleText.textContent = cur.text.slice(0, ch);
          if (ch >= cur.text.length) {
            state = "pausing";
            schedule(function () { state = "deleting"; tick(); }, PAUSE_FULL);
            return;
          }
          schedule(tick, SPEED_TYPE);
        } else if (state === "deleting") {
          ch--;
          roleText.textContent = cur.text.slice(0, ch);
          if (ch <= 0) {
            idx = (idx + 1) % roles.length;
            applyTag();
            state = "typing";
            schedule(tick, PAUSE_EMPTY);
            return;
          }
          schedule(tick, SPEED_DEL);
        }
      }
      // Kick off the cycle after the identity has had a moment to be read.
      schedule(function () { state = "deleting"; tick(); }, PAUSE_FULL);
    }
  }

  /* ---- Theme toggle ----------------------------------------------------------
     The actual theme is applied before paint by a tiny inline script in each
     page's <head> (reads localStorage, falls back to light).
     This handler just toggles and persists the choice. */
  var themeBtn = document.querySelector(".theme-toggle");
  if (themeBtn) {
    function syncLabel() {
      var isLight = document.documentElement.getAttribute("data-theme") !== "dark";
      themeBtn.setAttribute("aria-pressed", String(isLight));
      themeBtn.setAttribute(
        "aria-label",
        isLight ? "Switch to dark mode" : "Switch to light mode"
      );
      themeBtn.setAttribute("title", isLight ? "Switch to dark mode" : "Switch to light mode");
      // Keep the browser-chrome colour (theme-color meta) in step with the UI.
      var meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute("content", isLight ? "#fcf8f5" : "#1a1215");
    }
    syncLabel();
    themeBtn.addEventListener("click", function () {
      var next =
        document.documentElement.getAttribute("data-theme") === "dark"
          ? "light"
          : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try { localStorage.setItem("melvin.theme", next); } catch (e) {}
      syncLabel();
    });
  }

  /* ---- Hero in view ---------------------------------------------------------
     While the homepage hero is on screen, <body> carries .hero-in-view. On
     phones the CSS uses it to tuck the terminal launcher away so it never
     sits on top of the hero buttons pinned to the bottom of the screen. */
  var heroEl = document.querySelector(".hero");
  if (heroEl && "IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      document.body.classList.toggle("hero-in-view", entries[0].isIntersecting);
    }, { threshold: 0.15 }).observe(heroEl);
  }

  /* ---- Footer year ------------------------------------------------------------ */
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
