/* Renders content.js into the page. Edit content.js, not this file. */
(function () {
  var C = window.CONTENT, FOP = !!(C.flags && C.flags.showFingerprintOfPeace), ok = function (x) { return FOP || !x.fop; }, $ = function (id) { return document.getElementById(id); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var tx = function (s) { return esc(s).replace(/\[TO CONFIRM[^\]]*\]/g, function (m) { return '<mark class="tc">' + m + "</mark>"; }); };
  var get = function (path) { return path.split(".").reduce(function (o, k) { return o && o[k]; }, C); };
  var pic = function (stem, ratio, alt, sizes, eager) {
    var w = 480, h = Math.round(480 / ratio);
    var ext = /\.svg$/.test(stem) ? ".svg" : ".webp";
    var base = ext === ".svg" ? stem.slice(0, -4) : stem;
    return '<img src="assets/img/' + base + '-480' + ext + '" srcset="assets/img/' + base + "-480" + ext + " 480w, assets/img/" + base + '-960' + ext + ' 960w" sizes="' + (sizes || "(min-width:900px) 33vw, 92vw") +
      '" width="' + w + '" height="' + h + '" alt="' + esc(alt) + '" ' + (eager ? 'fetchpriority="high"' : 'loading="lazy"') + ' decoding="async" onerror="this.onerror=null;this.srcset=\'\'">';
  };

  var HIDE = !!(C.flags && C.flags.hideUnconfirmed), TC = /\s*\[TO CONFIRM[^\]]*\]/g, HAS = /\[TO CONFIRM/;
  if (HIDE) {
    var clean = function (v) {
      if (Array.isArray(v)) return v.filter(function (x) { return !(x && x.ucDrop) && !(typeof x === "string" && HAS.test(x)); }).map(clean);
      if (v && typeof v === "object") { var o = {}; Object.keys(v).forEach(function (k) { if (k !== "uc") o[k] = clean(v[k]); }); if (v.uc) Object.keys(v.uc).forEach(function (k) { o[k] = v.uc[k]; }); return o; }
      return typeof v === "string" ? v.replace(TC, "").trim() : v;
    };
    C = clean(C);
    if (!C.site.linkedinConfirmed) C.site.linkedin = "";
  }
  document.querySelectorAll("[data-k]").forEach(function (el) { el.innerHTML = tx(get(el.getAttribute("data-k")) || ""); });
  var heroLines = C.hero.line;
  $("hero-line").innerHTML = (Array.isArray(heroLines) ? heroLines : [heroLines]).filter(Boolean).map(function (line) { return "<li>" + tx(line) + "</li>"; }).join("");
  $("roles").innerHTML = C.hero.roles.map(function (r) { return "<span>" + tx(r) + "</span>"; }).join('<i aria-hidden="true">·</i>');

  var renderButtons = function (buttons) {
    return buttons.map(function (b, i) {
      var ext = b.external ? ' rel="noopener" target="_blank"' : "";
      return '<a class="btn' + (i ? " ghost" : "") + '" href="' + esc(b.href) + '"' + ext + ">" + esc(b.label) + "</a>";
    }).join("");
  };

  var mail = function (subject) { return "mailto:" + C.site.email + "?subject=" + encodeURIComponent(subject + " — via your site"); };
  var ctas = function (full) {
    if (!full && Array.isArray(C.hero.buttons) && C.hero.buttons.length) {
      return renderButtons(C.hero.buttons);
    }
    var h = C.contact.ctas.map(function (c, i) {
      if (typeof c === "object" && c.href) {
        var ext = c.external ? ' rel="noopener" target="_blank"' : "";
        return '<a class="btn' + (i ? " ghost" : "") + '" href="' + esc(c.href) + '"' + ext + ">" + esc(c.label) + "</a>";
      }
      return '<a class="btn' + (i ? " ghost" : "") + '" href="' + mail(c) + '">' + esc(c) + "</a>";
    }).join("");
    if (C.site.linkedin) h += '<a class="btn ghost" href="' + esc(C.site.linkedin) + '" rel="me noopener" target="_blank">LinkedIn</a>';
    if (C.site.cvPdf) h += '<a class="btn ghost" href="' + esc(C.site.cvPdf) + '" download>CV (PDF)</a>';
    if (full && C.site.instagram) h += '<a class="btn ghost" href="' + esc(C.site.instagram) + '" rel="me noopener" target="_blank">Instagram</a>';
    return h;
  };
  $("ctas").innerHTML = ctas(false); $("ctas2").innerHTML = ctas(true);

  $("portrait").innerHTML = C.hero.portrait
    ? pic(C.hero.portrait, 0.667, C.hero.portraitAlt, "(min-width:900px) 380px, 70vw", true)
    : '<div class="ph" role="img" aria-label="Portrait coming soon"><img src="assets/img/fingerprint-gold-600.webp" alt="" width="300" height="360" decoding="async"><span>SJ</span><small>Portrait to come</small></div>';

  $("stats").innerHTML = C.hero.stats.map(function (s) { return "<div><dt>" + tx(s.n) + "</dt><dd>" + tx(s.l) + "</dd></div>"; }).join("");
  $("about-body").innerHTML = C.about.map(function (p) { return "<p>" + tx(p) + "</p>"; }).join("") + (C.interests ? '<p class="int"><strong>Interests</strong> ' + tx(C.interests) + "</p>" : "");

  $("tl").innerHTML = C.experience.map(function (e) {
    return '<li class="t-' + e.tag + '"><p class="when">' + tx(e.when) + '</p><div><h3>' + tx(e.role) + ' <span class="org">' + tx(e.org) + "</span></h3><ul>" +
      e.pts.map(function (p) { return "<li>" + tx(p) + "</li>"; }).join("") + "</ul></div></li>";
  }).join("");
  $("edu").innerHTML = C.education.map(function (e) { return "<li>" + tx(e) + "</li>"; }).join("");

  $("sk-intro").innerHTML = tx(C.skillsIntro || "");
  $("hl").innerHTML = (C.highlights || []).map(function (h) { return "<div><h3>" + tx(h.t) + "</h3><p>" + tx(h.d) + "</p></div>"; }).join("");
  $("skills-body").innerHTML = C.skills.map(function (g) {
    return "<div><h3>" + tx(g.h) + '</h3><ul class="chips">' + g.items.map(function (i) { return "<li>" + tx(i) + "</li>"; }).join("") + "</ul></div>";
  }).join("");

  $("work-body").innerHTML = C.work.map(function (g) {
    return '<h3 class="grp">' + tx(g.group) + '</h3><div class="grid">' + g.items.filter(ok).map(function (w) {
      if (w.img) {
        return '<figure class="card' + (w.ratio > 1.3 ? " wide" : "") + '"><div class="frame" style="aspect-ratio:' + w.ratio + '">' + pic(w.img, w.ratio, w.t) +
          "</div><figcaption><strong>" + tx(w.t) + "</strong><span>" + tx(w.d) + "</span></figcaption></figure>";
      }
      var body = "";
      if (w.problem) body += "<p><strong>The Problem:</strong> " + tx(w.problem) + "</p>";
      if (w.scope) body += "<p><strong>The Scope:</strong> " + tx(w.scope) + "</p>";
      if (w.built) body += "<p><strong>What I Built:</strong> " + tx(w.built) + "</p>";
      if (w.craft) body += "<p><strong>Engineering &amp; Craft:</strong> " + tx(w.craft) + "</p>";
      if (w.d) body += "<p>" + tx(w.d) + "</p>";
      if (w.stack) body += '<p class="stack"><strong>Stack:</strong> ' + tx(w.stack) + "</p>";
      if (w.link) body += '<p><a class="btn ghost" href="' + esc(w.link) + '" target="_blank" rel="noopener">' + esc(w.cta || "View Project →") + "</a></p>";
      return '<article class="card case-card" style="padding:1.5rem;border:1px solid rgba(255,255,255,0.14);border-radius:10px;display:flex;flex-direction:column;gap:0.75rem"><h4 style="margin:0;font-size:1.25rem">' + tx(w.t) + "</h4>" + body + "</article>";
    }).join("") + "</div>";
  }).join("");

  $("wsi").innerHTML = tx(C.workshopsIntro || "");
  $("ws").innerHTML = C.workshops.filter(ok).map(function (w) {
    return '<article><p class="when">' + tx(w.when) + "</p><h3>" + tx(w.t) + '</h3><p class="where">' + tx(w.where) + "</p><p>" + tx(w.d) + "</p>" +
      (w.quotes.length ? '<ul class="quotes">' + w.quotes.map(function (q) { return "<li>“" + tx(q) + "”</li>"; }).join("") + "</ul>" : "") + "</article>";
  }).join("");
  $("gallery").innerHTML = C.gallery.filter(ok).map(function (g) {
    return '<figure style="aspect-ratio:' + g.ratio + '">' + pic(g.img, g.ratio, g.alt, "(min-width:900px) 25vw, 46vw") + "</figure>";
  }).join("") + (C.gallerySlots || []).map(function (s) { return '<figure class="slot"><span>' + tx(s) + "</span></figure>"; }).join("");

  $("now").innerHTML = C.building.map(function (b) {
    return "<li><h3>" + tx(b.t) + "</h3><p>" + tx(b.d) + "</p>" + (b.link ? '<a href="' + esc(b.link) + '" target="_blank" rel="noopener">Visit →</a>' : "") + "</li>";
  }).join("");

  var locParts = [tx(C.site.location), '<a href="mailto:' + C.site.email + '">' + esc(C.site.email) + "</a>"];
  if (C.site.liffordEmail) locParts.push('<a href="mailto:' + C.site.liffordEmail + '">' + esc(C.site.liffordEmail) + "</a>");
  if (C.site.liffordUrl) locParts.push('<a href="' + esc(C.site.liffordUrl) + '" target="_blank" rel="noopener">liffordsystems.com</a>');
  $("loc").innerHTML = locParts.join(" · ");
  $("yr").textContent = new Date().getFullYear();
})();
