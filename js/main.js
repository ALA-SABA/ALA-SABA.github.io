(function () {
  "use strict";
  var S = window.SITE || {};
  var T = window.I18N;
  var LANGS = ["ar", "en", "tr"];
  var lang = "en";
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  function t(key) { return (T[lang] && T[lang][key]) || T.en[key] || ""; }
  function pick(obj) { // current language from {en, ar, tr} or a plain string
    if (!obj) return "";
    if (typeof obj === "string") return obj;
    return obj[lang] || obj.en || obj.ar || obj.tr || "";
  }
  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }
  function icon(id) { return '<svg aria-hidden="true"><use href="#' + id + '"/></svg>'; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function realItems() { return (S.gallery || []).filter(function (x) { return x && x.src; }); }
  function captionFor(src) {
    var hit = realItems().filter(function (x) { return x.src === src; })[0];
    return hit ? pick(hit.caption) : "";
  }

  /* ---------------- Language ---------------- */
  function initialLang() {
    var q = new URLSearchParams(location.search).get("lang");
    if (LANGS.indexOf(q) > -1) return q;
    try { var saved = localStorage.getItem("lang"); if (LANGS.indexOf(saved) > -1) return saved; } catch (e) {}
    if (LANGS.indexOf(S.defaultLanguage) > -1) return S.defaultLanguage;
    var nav = (navigator.language || "en").slice(0, 2).toLowerCase();
    return LANGS.indexOf(nav) > -1 ? nav : "en";
  }

  function setLang(l) {
    lang = l;
    document.documentElement.lang = l;
    document.documentElement.dir = l === "ar" ? "rtl" : "ltr";
    try { localStorage.setItem("lang", l); } catch (e) {}

    $$("[data-i18n]").forEach(function (n) { n.textContent = t(n.getAttribute("data-i18n")); });
    $$("[data-i18n-ph]").forEach(function (n) { n.placeholder = t(n.getAttribute("data-i18n-ph")); });
    $$("[data-i18n-aria]").forEach(function (n) { n.setAttribute("aria-label", t(n.getAttribute("data-i18n-aria"))); });
    $$(".lang-switch button").forEach(function (b) {
      var on = b.dataset.lang === l;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", on);
    });

    var name = pick(S.name) || t("hero.eyebrow");
    $$('[data-site="name"]').forEach(function (n) { n.textContent = name; });
    $$('[data-site="about"]').forEach(function (n) { n.textContent = pick(S.about && S.about.text); });
    document.title = name + " | " + t("hero.eyebrow");

    renderMedia();
    renderProof();
    renderTagline();
    renderContact();
    renderGallery();
  }

  /* ---------------- Hero & About media ---------------- */
  function renderMedia() {
    var h = S.hero || {}, box = $("#heroMedia");
    if (h.video) {
      box.innerHTML = '<video autoplay muted loop playsinline ' + (h.image ? 'poster="' + esc(h.image) + '"' : "") + ' src="' + esc(h.video) + '"></video>';
    } else if (h.image) {
      box.innerHTML = '<img src="' + esc(h.image) + '" alt="' + esc(captionFor(h.image) || pick(S.name)) + '" fetchpriority="high">';
    }
    var a = S.about || {};
    if (a.image) $("#aboutMedia").innerHTML = '<img src="' + esc(a.image) + '" alt="' + esc(captionFor(a.image) || pick(S.name)) + '" loading="lazy">';
  }

  /* Proof signal above the fold: real photos from the gallery, real count */
  function renderProof() {
    var items = realItems(), proof = $("#heroProof");
    if (!items.length) { proof.hidden = true; return; }
    proof.hidden = false;
    $("#proofThumbs").innerHTML = items.filter(function (x) { return x.type !== "video"; }).slice(0, 4).map(function (x) {
      return '<img src="' + esc(x.src) + '" alt="" loading="lazy" width="40" height="40">';
    }).join("");
    $("#proofText").textContent = t("hero.proof").replace("{n}", items.length);
  }

  /* ---------------- Tagline: words light up one by one ---------------- */
  var wordObserver = null;
  function renderTagline() {
    var box = $("#tagline");
    if (!box) return;
    if (wordObserver) wordObserver.disconnect();
    box.textContent = "";
    t(box.getAttribute("data-i18n-words")).split("\n").forEach(function (line, li, lines) {
      line.split(" ").forEach(function (word, wi, words) {
        var w = el("span", "w"); w.textContent = word;
        box.appendChild(w);
        if (wi < words.length - 1) box.appendChild(document.createTextNode(" "));
      });
      if (li < lines.length - 1) box.appendChild(document.createTextNode("\n"));
    });
    var words = $$(".w", box);
    if (reduceMotion || !("IntersectionObserver" in window)) { words.forEach(function (w) { w.classList.add("is-on"); }); return; }
    // trigger line sits at 60% of the screen height; each word turns on as it crosses it
    wordObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting || en.boundingClientRect.bottom < 0) { en.target.classList.add("is-on"); wordObserver.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -40% 0px", threshold: 1 });
    words.forEach(function (w) { wordObserver.observe(w); });
  }

  /* ---------------- Contact ---------------- */
  function renderContact() {
    var c = S.contact || {}, list = $("#contactList");
    list.innerHTML = "";
    var rows = [
      { key: "c.whatsapp", ico: "ph-whatsapp-logo", val: c.whatsapp ? (sameNumber(c.phone, c.whatsapp) ? c.phone : "+" + String(c.whatsapp).replace(/\D/g, "")) : "", href: waLink() },
      { key: "c.phone", ico: "ph-phone", val: c.phone, href: c.phone ? "tel:" + c.phone.replace(/[^\d+]/g, "") : "" },
      { key: "c.email", ico: "ph-envelope-simple", val: c.email, href: c.email ? "mailto:" + c.email : "" },
      { key: "c.instagram", ico: "ph-instagram-logo", val: c.instagram ? "@" + c.instagram.replace(/^@/, "") : "", href: c.instagram ? "https://instagram.com/" + c.instagram.replace(/^@/, "") : "" },
      { key: "c.location", ico: "ph-map-pin", val: pick(c.location), href: c.mapUrl || "" },
    ];
    rows.forEach(function (r) {
      var li = el("li");
      var inner = '<span class="c-ico">' + icon(r.ico) + '</span><span><small>' + esc(t(r.key)) + '</small><strong>' +
        esc(r.val || t("c.empty")) + "</strong></span>";
      var wrap;
      if (r.val && r.href) {
        wrap = el("a", "", inner); wrap.href = r.href;
        if (/^https?:/.test(r.href)) { wrap.target = "_blank"; wrap.rel = "noopener"; }
      } else {
        wrap = el("div", "row" + (r.val ? "" : " is-empty"), inner);
      }
      if (r.key === "c.location" && r.val) wrap.querySelector("strong").style.direction = "inherit";
      li.appendChild(wrap); list.appendChild(li);
    });

    $$(".js-whatsapp").forEach(function (a) {
      var link = waLink(t("msg.head"));
      if (link) { a.href = link; a.target = "_blank"; a.rel = "noopener"; }
    });
  }

  function sameNumber(a, b) { return !!a && String(a).replace(/\D/g, "") === String(b).replace(/\D/g, ""); }

  function waLink(text) {
    var n = String((S.contact || {}).whatsapp || "").replace(/\D/g, "");
    if (!n) return "";
    return "https://wa.me/" + n + (text ? "?text=" + encodeURIComponent(text) : "");
  }

  function initForm() {
    var form = $("#contactForm"), note = $("#formNote");
    function check(field, errId) {
      var bad = !field.value.trim();
      field.classList.toggle("is-invalid", bad);
      field.setAttribute("aria-invalid", bad);
      $("#" + errId).hidden = !bad;
      return !bad;
    }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var okName = check(form.name, "err-name"), okMsg = check(form.message, "err-msg");
      if (!okName || !okMsg) { (okName ? form.message : form.name).focus(); return; }
      var name = form.name.value.trim(), clinic = form.clinic.value.trim(), msg = form.message.value.trim();
      var text = t("msg.head") + "\n" + t("msg.name") + ": " + name + (clinic ? "\n" + t("msg.clinic") + ": " + clinic : "") + "\n\n" + msg;
      var link = waLink(text);
      if (!link) { note.textContent = t("form.noNumber"); note.classList.add("is-warn"); return; }
      note.textContent = t("form.note"); note.classList.remove("is-warn");
      window.open(link, "_blank", "noopener");
    });
    [["name", "err-name"], ["message", "err-msg"]].forEach(function (p) {
      form[p[0]].addEventListener("input", function () {
        if (form[p[0]].classList.contains("is-invalid")) check(form[p[0]], p[1]);
      });
    });
  }

  /* ---------------- Gallery ---------------- */
  var items = [], filter = "all";
  var CAT = { dentures: "f.dentures", partials: "f.partials", trays: "f.trays", crowns: "f.crowns", implants: "f.implants" };

  function galleryItems() {
    var g = realItems();
    if (g.length) return g;
    return [ // placeholders until real media is added
      { ph: true, type: "photo", category: "dentures" }, { ph: true, type: "video", category: "dentures" },
      { ph: true, type: "photo", category: "crowns" }, { ph: true, type: "photo", category: "implants" },
    ];
  }

  function markLoaded(media) {
    var m = media.querySelector("img, video");
    if (!m) return;
    var done = function () { media.classList.add("is-loaded"); };
    if (m.tagName === "IMG" ? m.complete && m.naturalWidth : m.readyState >= 2) done();
    else { m.addEventListener(m.tagName === "IMG" ? "load" : "loadeddata", done); m.addEventListener("error", done); }
  }

  function renderGallery() {
    items = galleryItems();
    var g = $("#gallery");
    g.innerHTML = "";
    items.forEach(function (it, i) {
      var tile = el("button", "tile" + (it.ph ? " is-placeholder" : ""));
      tile.type = "button";
      tile.dataset.cat = it.category || "";
      tile.dataset.type = it.type || "photo";
      var tag = CAT[it.category] ? '<span class="tile-tag caption-3">' + esc(t(CAT[it.category])) + "</span>" : "";
      var cap = pick(it.caption);

      if (it.ph) {
        tile.tabIndex = -1;
        tile.setAttribute("aria-hidden", "true");
        tile.innerHTML = '<div class="placeholder">' + icon(it.type === "video" ? "ph-play" : "ph-image").replace("<svg", '<svg class="ico-lg"') +
          '<span class="caption-2">' + esc(t(it.type === "video" ? "ph.video" : "ph.photo")) + "</span></div>" + tag;
      } else {
        var media = it.type === "video"
          ? '<video muted playsinline preload="metadata" ' + (it.poster ? 'poster="' + esc(it.poster) + '"' : "") + ' src="' + esc(it.src) + (it.poster ? "" : "#t=0.5") + '"></video><span class="play">' + icon("ph-play") + "</span>"
          : '<img loading="lazy" src="' + esc(it.src) + '" alt="' + esc(cap) + '">';
        tile.innerHTML = '<span class="tile-media">' + media + "</span>" + tag + (cap ? '<span class="tile-cap body-5">' + esc(cap) + "</span>" : "");
        if (it.type === "video") tile.setAttribute("aria-label", cap || t("f.videos"));
        tile.addEventListener("click", function () { openLightbox(i); });
        markLoaded(tile.querySelector(".tile-media"));
      }
      g.appendChild(tile);
    });
    applyFilter();
  }

  function matches(it, f) { return f === "all" || (f === "video" ? it.type === "video" : it.category === f); }

  function applyFilter() {
    $$(".filter").forEach(function (b) { // only show filters that have at least one item
      b.hidden = !items.some(function (it) { return matches(it, b.dataset.filter); });
    });
    if ($('.filter[data-filter="' + filter + '"]').hidden) filter = "all";
    $$(".filter").forEach(function (b) {
      var on = b.dataset.filter === filter;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-pressed", on);
    });
    $$("#gallery .tile").forEach(function (tile, i) { tile.hidden = !matches(items[i], filter); });
  }

  function initFilters() {
    $$(".filter").forEach(function (b) {
      b.addEventListener("click", function () { filter = b.dataset.filter; applyFilter(); });
    });
  }

  /* ---------------- Lightbox ---------------- */
  var lb, lbIndex = 0, lastFocus = null;
  function visibleReal() {
    return items.map(function (it, i) { return i; }).filter(function (i) { return !items[i].ph && matches(items[i], filter); });
  }
  function openLightbox(i) {
    lastFocus = document.activeElement;
    lbIndex = i; showLb(); lb.hidden = false; document.body.style.overflow = "hidden"; $(".lb-close").focus();
  }
  function closeLightbox() {
    lb.hidden = true; $("#lbContent").innerHTML = ""; document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }
  function stepLb(d) {
    var v = visibleReal(); if (!v.length) return;
    lbIndex = v[(v.indexOf(lbIndex) + d + v.length) % v.length]; showLb();
  }
  function showLb() {
    var it = items[lbIndex], c = $("#lbContent");
    c.innerHTML = it.type === "video"
      ? '<video controls autoplay playsinline ' + (it.poster ? 'poster="' + esc(it.poster) + '"' : "") + ' src="' + esc(it.src) + '"></video>'
      : '<img src="' + esc(it.src) + '" alt="' + esc(pick(it.caption)) + '">';
    $("#lbCaption").textContent = pick(it.caption);
    var many = visibleReal().length > 1;
    $(".lb-prev").style.visibility = $(".lb-next").style.visibility = many ? "visible" : "hidden";
  }
  function initLightbox() {
    lb = $("#lightbox");
    $(".lb-close").addEventListener("click", closeLightbox);
    $(".lb-prev").addEventListener("click", function () { stepLb(-1); });
    $(".lb-next").addEventListener("click", function () { stepLb(1); });
    lb.addEventListener("click", function (e) { if (e.target === lb) closeLightbox(); });
    document.addEventListener("keydown", function (e) {
      if (lb.hidden) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") stepLb(lang === "ar" ? -1 : 1);
      if (e.key === "ArrowLeft") stepLb(lang === "ar" ? 1 : -1);
    });
  }

  /* ---------------- Navigation, reveal ---------------- */
  function initChrome() {
    var toggle = $(".menu-toggle"), nav = $("#nav");
    $$("#nav > a").forEach(function (a, i) { a.style.setProperty("--i", i); });

    function setMenu(open) {
      nav.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", open);
      document.body.style.overflow = open ? "hidden" : "";
    }
    toggle.addEventListener("click", function () { setMenu(!nav.classList.contains("is-open")); });
    $$("a", nav).forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && nav.classList.contains("is-open")) { setMenu(false); toggle.focus(); } });

    $$(".lang-switch button").forEach(function (b) { b.addEventListener("click", function () { setLang(b.dataset.lang); }); });
    $("#year").textContent = new Date().getFullYear();

    if (!("IntersectionObserver" in window)) { $$(".reveal").forEach(function (n) { n.classList.add("is-in"); }); return; }

    // sections rise and fade in once
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    $$(".reveal").forEach(function (n) { io.observe(n); });

    // mark the section currently on screen in the navigation
    var links = $$('#nav > a[href^="#"]:not(.btn)');
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (a) {
          var on = a.getAttribute("href") === "#" + en.target.id;
          a.classList.toggle("is-current", on);
          if (on) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    links.forEach(function (a) { var s = $(a.getAttribute("href")); if (s) spy.observe(s); });
  }

  initChrome();
  initFilters();
  initForm();
  initLightbox();
  setLang(initialLang());
})();
