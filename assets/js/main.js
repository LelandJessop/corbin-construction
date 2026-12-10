/* Corbine & Mike Associates — minimal site JS (no build step) */
(function () {
  "use strict";
  var cfg = window.SITE_CONFIG || {};

  /* ---------- 1. Fill placeholders from site-config.js ---------- */
  document.querySelectorAll("[data-site]").forEach(function (el) {
    var key = el.getAttribute("data-site");
    if (cfg[key] != null && cfg[key] !== "") el.textContent = cfg[key];
  });
  document.querySelectorAll("[data-site-href]").forEach(function (el) {
    var kind = el.getAttribute("data-site-href");
    if (kind === "tel" && cfg.phoneTel) el.setAttribute("href", "tel:" + cfg.phoneTel);
    if (kind === "mailto" && cfg.email) el.setAttribute("href", "mailto:" + cfg.email);
  });
  document.querySelectorAll("[data-site-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* ---------- 2. Sticky header shadow on scroll ---------- */
  var header = document.querySelector(".site-header");
  function onScroll() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 10);
    var top = document.querySelector(".to-top");
    if (top) top.classList.toggle("is-visible", window.scrollY > 600);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- 3. Mobile slide-in menu ---------- */
  var toggle = document.querySelector(".nav-toggle");
  var drawer = document.getElementById("mobile-menu");
  var overlay = document.querySelector(".menu-overlay");
  var closeBtn = drawer && drawer.querySelector(".menu-close");
  var lastFocus = null;
  function openMenu() {
    if (!drawer) return;
    lastFocus = document.activeElement;
    drawer.classList.add("is-open");
    overlay.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    toggle.setAttribute("aria-expanded", "true");
    document.body.classList.add("menu-locked");
    if (closeBtn) closeBtn.focus();
  }
  function closeMenu() {
    if (!drawer) return;
    drawer.classList.remove("is-open");
    overlay.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    toggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-locked");
    if (lastFocus) lastFocus.focus();
  }
  if (toggle && drawer) {
    toggle.addEventListener("click", function () {
      drawer.classList.contains("is-open") ? closeMenu() : openMenu();
    });
    if (closeBtn) closeBtn.addEventListener("click", closeMenu);
    if (overlay) overlay.addEventListener("click", closeMenu);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && drawer.classList.contains("is-open")) closeMenu();
    });
  }

  /* ---------- 4. Reveal-on-scroll (subtle fade/slide up) ---------- */
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("is-in");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-in"); });
  }

  /* ---------- 5. Parallax bands (desktop only) ---------- */
  var bands = document.querySelectorAll("[data-parallax]");
  var desktop = window.matchMedia("(min-width: 900px)");
  function parallax() {
    if (!desktop.matches || reduce) return;
    bands.forEach(function (band) {
      var r = band.getBoundingClientRect();
      var vh = window.innerHeight;
      if (r.bottom < 0 || r.top > vh) return;
      var progress = (r.top + r.height / 2 - vh / 2) / vh; // -1..1
      var img = band.querySelector(".parallax-img");
      if (img) img.style.transform = "translate3d(0," + (progress * -60).toFixed(1) + "px,0)";
    });
  }
  if (bands.length) {
    window.addEventListener("scroll", parallax, { passive: true });
    window.addEventListener("resize", parallax);
    parallax();
  }

  /* ---------- 6. Project slider (arrows + swipe) ---------- */
  document.querySelectorAll("[data-slider]").forEach(function (slider) {
    var track = slider.querySelector(".slider-track");
    var slides = Array.prototype.slice.call(track.children);
    var prev = slider.querySelector(".slider-prev");
    var next = slider.querySelector(".slider-next");
    var counter = slider.parentElement.querySelector("[data-slider-counter]");
    var index = 0;
    function perView() {
      var w = window.innerWidth;
      return w >= 1100 ? 3 : w >= 700 ? 2 : 1;
    }
    function maxIndex() { return Math.max(0, slides.length - perView()); }
    function update() {
      index = Math.min(index, maxIndex());
      var gap = parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap) || 0;
      var slideW = slides[0].getBoundingClientRect().width;
      track.style.transform = "translate3d(" + (-(slideW + gap) * index) + "px,0,0)";
      if (prev) prev.disabled = index === 0;
      if (next) next.disabled = index >= maxIndex();
      if (counter) counter.textContent = (index + 1) + " / " + (maxIndex() + 1);
    }
    if (prev) prev.addEventListener("click", function () { index = Math.max(0, index - 1); update(); });
    if (next) next.addEventListener("click", function () { index = Math.min(maxIndex(), index + 1); update(); });
    // touch swipe
    var startX = null;
    track.addEventListener("touchstart", function (e) { startX = e.touches[0].clientX; }, { passive: true });
    track.addEventListener("touchend", function (e) {
      if (startX == null) return;
      var dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 40) {
        if (dx < 0) index = Math.min(maxIndex(), index + 1); else index = Math.max(0, index - 1);
        update();
      }
      startX = null;
    });
    window.addEventListener("resize", update);
    update();
  });

  /* ---------- 7. Back to top ---------- */
  var toTop = document.querySelector(".to-top");
  if (toTop) {
    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    });
  }

  /* ---------- 8. Bid request form (mailto fallback) ---------- */
  var form = document.getElementById("bid-form");
  if (form) {
    var status = document.getElementById("form-status");
    form.addEventListener("submit", function (e) {
      var mode = form.getAttribute("data-form-mode") || "mailto";
      if (mode !== "mailto") return; // let a form service (e.g. Formspree) handle the POST
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      var fd = new FormData(form);
      var get = function (k) { return (fd.get(k) || "").toString().trim(); };
      var lines = [
        "Name: " + get("name"),
        "Company: " + (get("company") || "-"),
        "Email: " + get("email"),
        "Phone: " + get("phone"),
        "Project type: " + get("project_type"),
        "Project location: " + (get("location") || "-"),
        "Timeline: " + (get("timeline") || "-"),
        "Budget range: " + (get("budget") || "-"),
        "",
        "Project description:",
        get("description"),
        "",
        "Plans / files link: " + (get("plans") || "-")
      ];
      var to = cfg.email || "info@example.com";
      var subject = "Bid Request: " + get("project_type") + " - " + get("name");
      var href = "mailto:" + to + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(lines.join("\n"));
      if (status) {
        status.hidden = false;
        status.innerHTML = "Your email app should open with your request filled in. If it doesn't, email us directly at " +
          '<a href="mailto:' + to + '">' + to + "</a> or call " +
          '<a href="tel:' + (cfg.phoneTel || "+15555550123") + '">' + (cfg.phoneDisplay || "(555) 555-0123") + "</a>.";
      }
      window.location.href = href;
    });
  }
})();
