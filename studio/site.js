/* Builds every page of the studio site from content.js. Nothing to edit here for normal updates. */
(function () {
  "use strict";

  var ART = "../art/";
  var page = document.body.getAttribute("data-page") || "home";
  var isOpen = STATUS === "open";

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function slug(g) { return String(g).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }
  function byFile(f) { return GALLERY.filter(function (x) { return x.file === f; })[0]; }
  function bigSrc(it) { return ART + it.file; }
  function smSrc(it) { return ART + it.file.replace(/\.jpg$/, "-sm.jpg"); }

  // "from $150" for a kind of work: the lowest portrait size, or the matching card's price.
  function fromPrice(group) {
    if (group === "Portraits") {
      var min = Infinity;
      PORTRAIT_SIZES.forEach(function (z) { var n = parseFloat(String(z.price).replace(/[^0-9.]/g, "")); if (n < min) min = n; });
      return isFinite(min) ? "$" + min : "";
    }
    var o = OFFERINGS.filter(function (x) { return x.name === group; })[0];
    return o && /^\$/.test(o.price) ? o.price : "";
  }
  function meta(it) {
    var info = GROUP_INFO[it.group] || {}, p = fromPrice(it.group);
    return (info.kind || it.group) + (p ? " · from " + p : "");
  }
  function pic(it, sizes) {
    return '<img src="' + esc(smSrc(it)) + '" srcset="' + esc(smSrc(it)) + " " + it.sw + "w, " + esc(bigSrc(it)) + " " + it.w + 'w" sizes="' + sizes + '" width="' + it.w + '" height="' + it.h + '" alt="' + esc(it.caption) + '" loading="lazy" decoding="async" />';
  }
  function figure(it, i, sizes) {
    return '<figure class="piece' + (it.w === it.h ? " sq" : "") + '"><button type="button" class="piece-btn" data-lb="' + i + '" aria-label="View larger: ' + esc(it.caption) + '">' + pic(it, sizes) + "</button>" +
      '<figcaption><span class="t">' + esc(it.caption) + '</span><span class="m">' + esc(meta(it)) + "</span></figcaption></figure>";
  }
  function requestBtn(cls) { return isOpen ? '<a class="btn ' + (cls || "") + '" href="commissions.html#request">Request a commission</a>' : ""; }
  function statusBadge() { return '<span class="status ' + (isOpen ? "open" : "closed") + '">' + (isOpen ? "Open for commissions" : "Closed for now") + "</span>"; }
  function visionBlock() { return '<div class="vision-note"><h2>' + esc(VISION.title) + "</h2><p>" + esc(VISION.text) + "</p></div>"; }

  /* ---------- header + footer ---------- */
  function navLinks() {
    return NAV.map(function (n) { return '<a href="' + n.href + '"' + (n.id === page ? ' aria-current="page"' : "") + ">" + esc(n.label) + "</a>"; }).join("");
  }
  var header = document.getElementById("siteHeader");
  header.innerHTML =
    '<div class="bar"><a class="brand" href="index.html">' + esc(SITE.name) + "</a>" +
      '<nav class="nav" aria-label="Main">' + navLinks() + "</nav>" +
      '<div class="bar-right">' + (isOpen ? '<a class="btn small" href="commissions.html#request">Request</a>' : "") +
        '<button type="button" class="menu-btn" id="menuBtn" aria-expanded="false" aria-controls="mobileNav">Menu</button></div></div>' +
    '<nav class="mobile-nav" id="mobileNav" aria-label="Menu" hidden>' + navLinks() + "</nav>";
  var menuBtn = document.getElementById("menuBtn"), mobileNav = document.getElementById("mobileNav");
  function setMenu(open) {
    mobileNav.hidden = !open;
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    menuBtn.textContent = open ? "Close" : "Menu";
  }
  menuBtn.addEventListener("click", function () { setMenu(mobileNav.hidden); });
  window.addEventListener("resize", function () { if (window.innerWidth > 760) setMenu(false); });

  document.getElementById("siteFooter").innerHTML =
    '<div class="wrap foot"><span>© ' + new Date().getFullYear() + " " + esc(SITE.name) + "</span>" +
    '<nav aria-label="Footer">' + NAV.filter(function (n) { return n.id !== "home"; }).map(function (n) { return '<a href="' + n.href + '">' + esc(n.label) + "</a>"; }).join("") + "</nav></div>";

  /* ---------- lightbox ---------- */
  var lb = null, lbList = [], lbIndex = 0, lbReturn = null, touchX = null;
  function lbShow() {
    var it = lbList[lbIndex];
    lb.querySelector("img").src = bigSrc(it);
    lb.querySelector("img").alt = it.caption;
    lb.querySelector(".t").textContent = it.caption;
    lb.querySelector(".m").textContent = meta(it);
    var many = lbList.length > 1;
    lb.querySelector(".lb-prev").style.display = many ? "" : "none";
    lb.querySelector(".lb-next").style.display = many ? "" : "none";
  }
  function lbMove(d) { lbIndex = (lbIndex + d + lbList.length) % lbList.length; lbShow(); }
  function lbClose() {
    if (!lb) return;
    lb.remove(); lb = null;
    document.documentElement.classList.remove("noscroll");
    if (lbReturn && lbReturn.focus) lbReturn.focus();
  }
  function lbOpen(list, i, from) {
    lbList = list; lbIndex = i; lbReturn = from || null;
    if (!lb) {
      lb = document.createElement("div");
      lb.className = "lb"; lb.setAttribute("role", "dialog"); lb.setAttribute("aria-modal", "true"); lb.setAttribute("aria-label", "Picture viewer");
      lb.innerHTML = '<button type="button" class="lb-btn lb-close" aria-label="Close">×</button>' +
        '<button type="button" class="lb-btn lb-prev" aria-label="Previous picture">‹</button>' +
        '<img alt="" /><div class="lb-cap"><div class="t"></div><div class="m"></div></div>' +
        '<button type="button" class="lb-btn lb-next" aria-label="Next picture">›</button>';
      document.body.appendChild(lb);
      document.documentElement.classList.add("noscroll");
      lb.addEventListener("click", function (e) {
        if (e.target.closest(".lb-close")) lbClose();
        else if (e.target.closest(".lb-prev")) lbMove(-1);
        else if (e.target.closest(".lb-next")) lbMove(1);
        else if (!e.target.closest(".lb-cap") && e.target.tagName !== "IMG") lbClose();
      });
      lb.addEventListener("touchstart", function (e) { touchX = e.touches[0].clientX; }, { passive: true });
      lb.addEventListener("touchend", function (e) {
        if (touchX == null || lbList.length < 2) return;
        var dx = e.changedTouches[0].clientX - touchX; touchX = null;
        if (Math.abs(dx) > 50) lbMove(dx < 0 ? 1 : -1);
      }, { passive: true });
      lb.querySelector(".lb-close").focus();
    }
    lbShow();
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { if (lb) lbClose(); else if (!mobileNav.hidden) setMenu(false); return; }
    if (!lb) return;
    if (e.key === "ArrowLeft") lbMove(-1); else if (e.key === "ArrowRight") lbMove(1);
  });

  /* ---------- pages ---------- */
  var main = document.getElementById("main");

  function renderHome() {
    var heroList = [].concat(HOME.hero).map(byFile).filter(Boolean);
    if (!heroList.length) heroList = [GALLERY[0]];
    var feat = HOME.featured.map(byFile).filter(Boolean);
    main.innerHTML =
      '<section class="wrap hero"><div>' + statusBadge() +
        '<h1>Commissions<br>' + (isOpen ? "open" : "closed") + "</h1>" +
        '<p class="lead">' + esc(SITE.pitch) + ".</p>" +
        '<div class="btn-row">' + requestBtn() + '<a class="btn ghost" href="work.html">View the work</a></div></div>' +
        '<div class="hero-pair' + (heroList.length === 1 ? " one" : "") + '">' + heroList.map(function (h, i) {
          return '<div class="hero-item"><button type="button" class="hero-img" data-hero="' + i + '" aria-label="View larger: ' + esc(h.caption) + '">' +
            pic(h, heroList.length === 1 ? "(min-width: 861px) 560px, calc(100vw - 40px)" : "(min-width: 861px) 270px, calc(50vw - 28px)").replace('loading="lazy"', 'loading="eager"') + "</button>" +
            '<p class="hero-cap">' + esc(h.caption) + "</p></div>";
        }).join("") + "</div></section>" +
      '<section class="wrap block"><div class="sec-head"><h2>Selected work</h2><a class="arrow-link" href="work.html">See all work →</a></div>' +
        '<div class="feature">' + feat.map(function (it, i) { return figure(it, i, "(min-width: 861px) 360px, calc(100vw - 40px)"); }).join("") + "</div></section>" +
      '<section class="wrap block"><div class="sec-head"><h2>What I make</h2><a class="arrow-link" href="commissions.html#prices">Prices →</a></div>' +
        '<div class="services">' + GROUPS.map(function (g) {
          var info = GROUP_INFO[g] || {}, p = fromPrice(g);
          return '<div class="service"><h3>' + esc(g) + "</h3>" + (p ? '<div class="from">From ' + esc(p) + "</div>" : '<div class="from">Quote</div>') +
            "<p>" + esc(info.blurb || "") + '</p><a class="arrow-link" href="' + (g === CHARACTER_GROUP ? "characters.html" : "work.html#" + slug(g)) + '">See examples →</a></div>';
        }).join("") + "</div></section>" +
      '<section class="wrap vision"><div class="vision-in"><span class="eyebrow">' + esc(VISION.title) + '</span><p class="big">' + esc(VISION.text) + "</p></div></section>" +
      '<section class="cta"><div class="wrap">' +
        (isOpen
          ? "<h2>Have something in mind?</h2><p>Tell me what you want and send a reference photo. I'll reply with a price and timeline.</p>" + requestBtn("light")
          : "<h2>Commissions are closed for now</h2><p>Not taking requests right now. Check back soon.</p>" + '<a class="btn light" href="work.html">View the work</a>') +
      "</div></section>";
    var featList = feat;
    main.addEventListener("click", function (e) {
      var b = e.target.closest("[data-lb]"), h = e.target.closest("[data-hero]");
      if (b) lbOpen(featList, +b.getAttribute("data-lb"), b);
      else if (h) lbOpen(heroList, +h.getAttribute("data-hero"), h);
    });
  }

  function renderWork() {
    var current = "all";
    var hash = (location.hash || "").replace("#", "");
    var workGroups = GROUPS.filter(function (g) { return g !== CHARACTER_GROUP; });
    var workItems = GALLERY.filter(function (x) { return x.group !== CHARACTER_GROUP; });
    workGroups.forEach(function (g) { if (slug(g) === hash) current = g; });
    function shown() { return current === "all" ? workItems : workItems.filter(function (x) { return x.group === current; }); }
    main.innerHTML =
      '<section class="wrap page-head"><span class="eyebrow">Work</span><h1>Selected work</h1>' +
        '<p class="lead">Pencil portraits, digital art and logos. Tap any piece to see it larger.</p></section>' +
      '<section class="wrap block"><div class="filters" id="filters" role="group" aria-label="Filter the work"></div><div class="masonry" id="grid"></div></section>';
    var filters = document.getElementById("filters"), grid = document.getElementById("grid");
    function draw() {
      var tabs = [["all", "All", workItems.length]].concat(workGroups.map(function (g) { return [g, g, workItems.filter(function (x) { return x.group === g; }).length]; }));
      filters.innerHTML = tabs.filter(function (t) { return t[2] > 0; }).map(function (t) {
        return '<button type="button" class="pill" data-f="' + esc(t[0]) + '" aria-pressed="' + (current === t[0]) + '">' + esc(t[1]) + '<span class="n">' + t[2] + "</span></button>";
      }).join("");
      var list = shown();
      grid.innerHTML = list.length ? list.map(function (it, i) { return figure(it, i, "(min-width: 761px) 552px, calc(100vw - 40px)"); }).join("") : '<p class="empty">Work coming soon.</p>';
    }
    draw();
    window.addEventListener("hashchange", function () {
      var h = (location.hash || "").replace("#", ""), next = "all";
      workGroups.forEach(function (g) { if (slug(g) === h) next = g; });
      if (next !== current) { current = next; draw(); }
    });
    filters.addEventListener("click", function (e) {
      var b = e.target.closest("[data-f]"); if (!b) return;
      current = b.getAttribute("data-f");
      try { history.replaceState(null, "", current === "all" ? location.pathname : "#" + slug(current)); } catch (x) { /* fine */ }
      draw();
    });
    grid.addEventListener("click", function (e) {
      var b = e.target.closest("[data-lb]"); if (b) lbOpen(shown(), +b.getAttribute("data-lb"), b);
    });
  }

  function renderCharacters() {
    var items = GALLERY.filter(function (x) { return x.group === CHARACTER_GROUP; });
    var p = fromPrice(CHARACTER_GROUP), info = GROUP_INFO[CHARACTER_GROUP] || {};
    main.innerHTML =
      '<section class="wrap page-head"><span class="eyebrow">Characters</span><h1>Character art</h1>' +
        '<p class="lead">' + esc(info.blurb || "") + (p ? " Starting at " + esc(p) + "." : "") + " Tap any piece to see it larger.</p>" +
        '<div class="btn-row" style="margin-top:22px">' + requestBtn() + '<a class="btn ghost" href="commissions.html#prices">See prices</a></div></section>' +
      '<section class="wrap block"><div class="masonry" id="grid">' +
        (items.length ? items.map(function (it, i) { return figure(it, i, "(min-width: 761px) 552px, calc(100vw - 40px)"); }).join("") : '<p class="empty">Character art coming soon.</p>') +
      "</div></section>";
    document.getElementById("grid").addEventListener("click", function (e) {
      var b = e.target.closest("[data-lb]"); if (b) lbOpen(items, +b.getAttribute("data-lb"), b);
    });
  }

  function renderCommissions() {
    var portraitGrid = '<p class="sub">Pencil portraits</p><p class="sub-note">One person, personal use. The price depends on the size of the drawing.</p><div class="pgrid">' +
      PORTRAIT_SIZES.map(function (z) { return '<div class="pcell"><div class="size">' + esc(z.size) + '</div><div class="amt">' + esc(z.price) + "</div></div>"; }).join("") + "</div>";
    var cards = '<div class="cards">' + OFFERINGS.map(function (o) {
      var from = /^\$/.test(o.price);
      return '<div class="card"><h3>' + esc(o.name) + '</h3><p class="price"><small>' + (from ? "Starting at" : "Custom") + "</small>" + esc(o.price) + "</p><ul>" +
        o.includes.map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("") + "</ul></div>";
    }).join("") + "</div>";
    var refNote = '<div class="note"><b>' + esc(REFERENCE.title) + "</b>" + REFERENCE.lines.map(function (l) { return esc(l); }).join("<br>") + "</div>";
    var formBlock = SITE.formUrl
      ? '<iframe class="form-frame" src="' + esc(SITE.formUrl) + '" title="Commission request form" loading="lazy">Loading…</iframe>' +
        '<a class="btn ghost" href="' + esc(SITE.formUrl.replace("?embedded=true", "")) + '" target="_blank" rel="noopener">Open the form on its own page</a>'
      : '<p class="closed-note">The request form isn’t connected yet. Paste the Google Form link into <code>formUrl</code> in content.js.</p>';
    main.innerHTML =
      '<section class="wrap page-head">' + statusBadge() + "<h1>Commissions</h1>" +
        '<p class="lead">' + esc(SITE.pitch) + ". Everything you need to know, then one form to ask.</p>" +
        '<div class="jump"><a href="#prices">Prices</a><a href="#process">How it works</a><a href="#terms">Terms</a>' + (isOpen ? '<a href="#request">Request</a>' : "") + "</div></section>" +
      '<section class="wrap block">' + visionBlock() + "</section>" +
      '<section class="wrap block" id="prices"><div class="sec-head"><h2>Prices</h2></div>' + portraitGrid + cards + refNote + "</section>" +
      '<section class="wrap block" id="process"><div class="sec-head"><h2>How it works</h2></div><ol class="steps">' +
        STEPS.map(function (s) { return "<li><div><b>" + esc(s[0]) + ".</b> " + esc(s[1]) + "</div></li>"; }).join("") + "</ol></section>" +
      '<section class="wrap block" id="terms"><div class="sec-head"><h2>Terms in short</h2></div><ul class="terms">' +
        TERMS.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul></section>" +
      '<section class="wrap block" id="request"><div class="sec-head"><h2>Request a commission</h2></div>' +
        (isOpen ? formBlock : '<p class="closed-note">Not taking requests right now. Check back soon.</p>') + "</section>";
  }

  function renderAbout() {
    main.innerHTML =
      '<section class="wrap page-head"><span class="eyebrow">About</span><h1>' + esc(SITE.name) + "</h1></section>" +
      '<section class="wrap block"><div class="about' + (SITE.photo ? " has-photo" : "") + '">' +
        (SITE.photo ? '<img class="about-photo" src="' + esc(ART + SITE.photo) + '" alt="' + esc(SITE.name) + '" />' : "") +
        '<div><p class="bio">' + esc(SITE.bio) + '</p><ul class="facts">' + FACTS.map(function (f) { return "<li><b>" + esc(f[0]) + "</b><span>" + esc(f[1]) + "</span></li>"; }).join("") + "</ul>" +
        visionBlock() + '<div class="btn-row" style="margin-top:28px">' + requestBtn() + '<a class="btn ghost" href="work.html">View the work</a></div></div></div></section>';
  }

  if (page === "work") renderWork();
  else if (page === "characters") renderCharacters();
  else if (page === "commissions") renderCommissions();
  else if (page === "about") renderAbout();
  else renderHome();

  // Jump to #request / #prices after the page has been built.
  if (location.hash && page !== "work") {
    var t = document.getElementById(location.hash.slice(1));
    if (t) setTimeout(function () { t.scrollIntoView(); }, 50);
  }
})();
