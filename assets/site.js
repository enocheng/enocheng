/* Enoch Cheng, personal site. No libraries. */
(function () {
  "use strict";
  var d = document, html = d.documentElement, body = d.body;
  window.SITE_OK = true;
  var RM = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var FINE = window.matchMedia && matchMedia("(hover: hover) and (pointer: fine)").matches;
  var $ = function (s, r) { return (r || d).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || d).querySelectorAll(s)); };
  var clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; };
  var el = function (tag, cls, txt) { var e = d.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
  var raf = window.requestAnimationFrame || function (f) { return setTimeout(function () { f(Date.now()); }, 16); };
  var page = body.getAttribute("data-page") || "";

  /* ---------- header ---------- */
  var nav = $(".nav");
  var heroCue = $(".hero .cue");
  function onScrollNav() {
    if (nav) nav.classList.toggle("small", window.scrollY > 40);
    if (heroCue && window.scrollY > 8) heroCue.classList.add("gone");
  }
  window.addEventListener("scroll", onScrollNav, { passive: true });
  onScrollNav();

  /* ---------- reveal + odometers ---------- */
  function buildOdo(o) {
    var txt = o.textContent, k = 0;
    o.setAttribute("aria-label", txt);
    o.textContent = "";
    for (var i = 0; i < txt.length; i++) {
      var ch = txt[i];
      if (/\d/.test(ch)) {
        var dg = el("span", "dg"), col = el("span", "col");
        dg.setAttribute("aria-hidden", "true");
        for (var n = 0; n <= 9; n++) col.appendChild(el("span", "", String(n)));
        col.style.setProperty("--v", "0");
        col.style.setProperty("--k", String(k++));
        col.setAttribute("data-to", ch);
        dg.appendChild(col); o.appendChild(dg);
      } else {
        var s = el("span", "", ch); s.setAttribute("aria-hidden", "true"); o.appendChild(s);
      }
    }
  }
  function runOdo(o) {
    $$(".col", o).forEach(function (c) { c.style.setProperty("--v", c.getAttribute("data-to")); });
  }
  var odos = $$(".odo");
  if (!RM) odos.forEach(buildOdo);

  var showing = $$("[data-rv], .tgroup, .odo");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add("in");
        if (e.target.classList.contains("odo")) runOdo(e.target);
        io.unobserve(e.target);
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -6% 0px" });
    showing.forEach(function (x) { io.observe(x); });
  } else {
    showing.forEach(function (x) { x.classList.add("in"); if (x.classList.contains("odo")) runOdo(x); });
  }

  /* ---------- timeline progress ---------- */
  var path = $(".path");
  if (path) {
    var items = $$("li", path);
    var tl = function () {
      var r = path.getBoundingClientRect(), vh = window.innerHeight;
      var p = clamp((vh * 0.85 - r.top) / (r.height + vh * 0.45), 0, 1);
      path.style.setProperty("--p", p.toFixed(3));
      var n = items.length;
      items.forEach(function (li, i) { li.classList.toggle("lit", n < 2 ? p > 0 : p >= i / (n - 1) - 0.001); });
    };
    window.addEventListener("scroll", tl, { passive: true });
    window.addEventListener("resize", tl);
    tl();
  }

  /* ---------- door tilt (mouse only) ---------- */
  if (FINE && !RM) {
    $$(".door").forEach(function (dr) {
      dr.addEventListener("pointermove", function (e) {
        var r = dr.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        dr.style.setProperty("--ry", (x * 10).toFixed(2) + "deg");
        dr.style.setProperty("--rx", (-y * 10).toFixed(2) + "deg");
      });
      dr.addEventListener("pointerleave", function () { dr.style.setProperty("--ry", "0deg"); dr.style.setProperty("--rx", "0deg"); });
    });
  }

  /* ---------- hero: stars, a slow wireframe globe, meteors ---------- */
  var hc = $(".hero canvas");
  if (hc && hc.getContext) {
    var ctx = hc.getContext("2d"), W = 0, H = 0, DPR = 1, stars = [], meteors = [], vis = true, t0 = 0;
    var size = function () {
      DPR = Math.min(window.devicePixelRatio || 1, 2);
      W = hc.clientWidth; H = hc.clientHeight;
      hc.width = Math.round(W * DPR); hc.height = Math.round(H * DPR);
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      stars = [];
      var n = Math.round(W * H / 5200);
      for (var i = 0; i < n; i++) stars.push({ x: Math.random() * W, y: Math.random() * H, z: Math.random() * 0.9 + 0.1, p: Math.random() * 6.28 });
    };
    var drawHero = function (ts) {
      if (!vis) return;
      var t = (ts - t0) / 1000, sy = window.scrollY || 0;
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < stars.length; i++) {
        var s = stars[i], y = (s.y - sy * s.z * 0.35) % H; if (y < 0) y += H;
        ctx.globalAlpha = (0.35 + 0.45 * Math.sin(t * 1.4 + s.p) * 0.5 + 0.25) * s.z;
        ctx.fillStyle = "#f4f6ff";
        ctx.fillRect(s.x, y, s.z * 1.8, s.z * 1.8);
      }
      // globe
      var R = Math.min(W, H) * 0.42, cx = W / 2, cy = H * 0.52 - sy * 0.18, rot = t * 0.12, tilt = 0.38;
      ctx.globalAlpha = 0.16; ctx.strokeStyle = "#8ea8ff"; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(cx, cy, R, 0, 6.2832); ctx.stroke();
      var proj = function (lat, lon) {
        var x = Math.cos(lat) * Math.sin(lon + rot), y = Math.sin(lat), z = Math.cos(lat) * Math.cos(lon + rot);
        var y2 = y * Math.cos(tilt) - z * Math.sin(tilt), z2 = y * Math.sin(tilt) + z * Math.cos(tilt);
        return [cx + x * R, cy - y2 * R, z2];
      };
      var seg = function (pts) {
        for (var j = 1; j < pts.length; j++) {
          var a = pts[j - 1], b = pts[j];
          ctx.globalAlpha = (a[2] + b[2]) > 0 ? 0.22 : 0.06;
          ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
        }
      };
      for (var la = -60; la <= 60; la += 30) { var row = []; for (var lo = 0; lo <= 360; lo += 10) row.push(proj(la * Math.PI / 180, lo * Math.PI / 180)); seg(row); }
      for (var lo2 = 0; lo2 < 180; lo2 += 30) { var ring = []; for (var la2 = 0; la2 <= 360; la2 += 10) ring.push(proj(la2 * Math.PI / 180, lo2 * Math.PI / 180)); seg(ring); }
      // meteors
      if (Math.random() < 0.012 && meteors.length < 3) meteors.push({ x: Math.random() * W * 0.8 + W * 0.2, y: -20, v: 6 + Math.random() * 5, l: 1 });
      for (var m = meteors.length - 1; m >= 0; m--) {
        var me = meteors[m]; me.x -= me.v; me.y += me.v * 0.55; me.l -= 0.012;
        var g = ctx.createLinearGradient(me.x, me.y, me.x + 90, me.y - 50);
        g.addColorStop(0, "rgba(244,246,255,.9)"); g.addColorStop(1, "rgba(244,246,255,0)");
        ctx.globalAlpha = Math.max(me.l, 0); ctx.strokeStyle = g; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(me.x, me.y); ctx.lineTo(me.x + 90, me.y - 50); ctx.stroke();
        ctx.strokeStyle = "#8ea8ff"; ctx.lineWidth = 1;
        if (me.l <= 0 || me.y > H) meteors.splice(m, 1);
      }
      ctx.globalAlpha = 1;
      raf(drawHero);
    };
    size();
    window.addEventListener("resize", size);
    if (RM) { t0 = 0; vis = true; drawHero(0); vis = false; }
    else {
      raf(function (ts) { t0 = ts; drawHero(ts); });
      if ("IntersectionObserver" in window) {
        new IntersectionObserver(function (es) {
          var was = vis; vis = es[0].isIntersecting;
          if (vis && !was) raf(drawHero);
        }).observe(hc);
      }
    }
  }

  /* ---------- particle burst ---------- */
  var burstC = null, bctx = null, parts = [], bRunning = false;
  function burst(x, y, colors) {
    if (RM) return;
    if (!burstC) {
      burstC = el("canvas"); burstC.id = "burst"; body.appendChild(burstC); bctx = burstC.getContext("2d");
    }
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    burstC.width = innerWidth * dpr; burstC.height = innerHeight * dpr; bctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    colors = colors || ["#1e44d8", "#8ea8ff", "#0a1640", "#f4f6ff"];
    for (var i = 0; i < 34; i++) {
      var a = Math.random() * 6.2832, sp = 3 + Math.random() * 7;
      parts.push({ x: x, y: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 2, r: 2 + Math.random() * 4, c: colors[i % colors.length], l: 1, sq: Math.random() < 0.4 });
    }
    if (!bRunning) { bRunning = true; raf(stepBurst); }
  }
  function stepBurst() {
    bctx.clearRect(0, 0, innerWidth, innerHeight);
    for (var i = parts.length - 1; i >= 0; i--) {
      var p = parts[i]; p.x += p.vx; p.y += p.vy; p.vy += 0.28; p.vx *= 0.97; p.l -= 0.022;
      if (p.l <= 0) { parts.splice(i, 1); continue; }
      bctx.globalAlpha = p.l; bctx.fillStyle = p.c;
      if (p.sq) bctx.fillRect(p.x, p.y, p.r * 1.6, p.r * 1.6); else { bctx.beginPath(); bctx.arc(p.x, p.y, p.r, 0, 6.2832); bctx.fill(); }
    }
    bctx.globalAlpha = 1;
    if (parts.length) raf(stepBurst); else { bRunning = false; bctx.clearRect(0, 0, innerWidth, innerHeight); }
  }

  /* ---------- Learn more ---------- */
  function setOpen(job, open, btn) {
    var more = $(".more", job);
    if (!more) return;
    job.classList.toggle("open", open);
    if (open) {
      more.removeAttribute("inert"); more.setAttribute("aria-hidden", "false");
      var x = $(".x", more); if (x) setTimeout(function () { try { x.focus({ preventScroll: true }); } catch (e) { x.focus(); } }, 60);
    } else {
      more.setAttribute("inert", ""); more.setAttribute("aria-hidden", "true");
      var b = $(".more-btn", job); if (b) b.focus();
    }
    var trig = $(".more-btn", job); if (trig) trig.setAttribute("aria-expanded", open ? "true" : "false");
  }
  $$(".job").forEach(function (job) {
    var btn = $(".more-btn", job), x = $(".more .x", job);
    if (btn) btn.addEventListener("click", function (e) {
      var jr = job.getBoundingClientRect(), br = btn.getBoundingClientRect();
      job.style.setProperty("--x", (br.left + br.width / 2 - jr.left) + "px");
      job.style.setProperty("--y", (br.top + br.height / 2 - jr.top) + "px");
      $$(".job.open").forEach(function (o) { if (o !== job) setOpen(o, false); });
      setOpen(job, true, btn);
      burst(br.left + br.width / 2, br.top + br.height / 2);
    });
    if (x) x.addEventListener("click", function () { setOpen(job, false); });
  });
  d.addEventListener("keydown", function (e) {
    if (e.key === "Escape") $$(".job.open").forEach(function (o) { setOpen(o, false); });
  });
  if (location.hash && page === "experience") {
    var tgt = d.getElementById(location.hash.slice(1));
    if (tgt && tgt.classList.contains("job")) setTimeout(function () { tgt.scrollIntoView({ block: "center" }); }, 50);
  }

  /* ---------- record shelf: click a sleeve to play that album ---------- */
  var sp = $("#sp"), nowT = $("#now-t");
  $$(".rec").forEach(function (rec) {
    rec.addEventListener("click", function () {
      if (rec.classList.contains("on")) return;
      $$(".rec.on").forEach(function (o) { o.classList.remove("on"); o.setAttribute("aria-pressed", "false"); });
      rec.classList.add("on"); rec.setAttribute("aria-pressed", "true");
      var id = rec.getAttribute("data-id");
      if (sp && /^[A-Za-z0-9]{22}$/.test(id)) sp.src = "https://open.spotify.com/embed/album/" + id + "?utm_source=generator&theme=0";
      if (nowT) nowT.textContent = rec.getAttribute("data-t");
      var r = rec.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2, ["#8ea8ff", "#f4f6ff", "#1e44d8"]);
    });
  });

  /* ---------- liquid flood transition ---------- */
  var floodBusy = false;
  function flood(mid, done, skipUp) {
    if (RM) { if (mid) mid(); if (done) done(); return; }
    if (floodBusy) return; floodBusy = true;
    var c = el("canvas"); c.id = "liquid"; body.appendChild(c);
    var x = c.getContext("2d"), dpr = Math.min(window.devicePixelRatio || 1, 2), w = innerWidth, h = innerHeight;
    c.width = w * dpr; c.height = h * dpr; x.setTransform(dpr, 0, 0, dpr, 0, 0);
    var start = null, UP = 620, DOWN = 680, called = false;
    var ease = function (t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
    var wave = function (level, t, dir) {
      // level 0..1 of screen covered from the bottom (dir=1) or remaining from the top (dir=-1)
      x.clearRect(0, 0, w, h);
      var layers = [["#0a1640", 0.0], ["#1e44d8", 0.06]];
      for (var L = 0; L < layers.length; L++) {
        var off = layers[L][1], lv = clamp(level - off * (dir > 0 ? 1 : -1) * 0, 0, 1.2);
        var y0 = dir > 0 ? h - lv * (h + 120) + (L ? 50 : 0) : (h + 120) * lv - 120 + (L ? 0 : 50);
        x.fillStyle = layers[L][0]; x.beginPath();
        if (dir > 0) { x.moveTo(0, h); x.lineTo(0, y0); } else { x.moveTo(0, 0); x.lineTo(0, y0); }
        for (var px = 0; px <= w + 20; px += 20) {
          var yy = y0 + Math.sin(px * 0.012 + t * 0.008 + L) * 26 + Math.sin(px * 0.031 - t * 0.011) * 12;
          x.lineTo(px, yy);
        }
        if (dir > 0) x.lineTo(w, h); else x.lineTo(w, 0);
        x.closePath(); x.fill();
      }
    };
    var step = function (ts) {
      if (start == null) start = ts;
      var t = ts - start + (skipUp ? UP : 0);
      if (t < UP) { wave(ease(t / UP), t, 1); raf(step); return; }
      if (!called) { called = true; x.fillStyle = "#1e44d8"; x.fillRect(0, 0, w, h); if (mid) { try { mid(); } catch (e) { console.error(e); } } }
      var t2 = t - UP;
      if (t2 < DOWN) { wave(1 - ease(t2 / DOWN), t, -1); raf(step); return; }
      c.remove(); floodBusy = false; if (done) done();
    };
    raf(step);
  }

  /* ---------- Bullet Train links ---------- */
  $$("[data-doom]").forEach(function (a) {
    a.addEventListener("click", function (e) {
      e.preventDefault();
      if (page === "home" && window.World) { flood(window.World.enter); }
      else { flood(function () { location.href = "index.html#train"; }); }
    });
  });

  /* ======================================================
     BULLET TRAIN WORLD (home page only)
     ====================================================== */
  if (page !== "home") { html.classList.remove("arriving"); return; }

  var LINKEDIN = "https://www.linkedin.com/in/enoch-cheng-canada";
  var built = false, world, stage, plane, sky, sctx, secEls = [], tops = [], H = 900, GAP = 280, train;
  var pos = 0, vel = 0, minP = 0, maxP = 0, K = 1, running = false, active = -1, moved = 0, startPos = 0;
  var FR = RM ? 0 : 0.972;

  function px(n) { return n + "px"; }
  function place(e, x, y, w, h) { e.style.left = px(x); e.style.top = px(y); if (w != null) e.style.width = px(w); if (h != null) e.style.height = px(h); return e; }

  /* a box: footprint (x,y,w,d), height h, sitting at z */
  function box(par, x, y, w, dd, h, mat, z, label) {
    var b = el("div", "bx " + (mat || "m-white"));
    place(b, x, y, w, dd);
    if (z) b.style.transform = "translateZ(" + z + "px)";
    var t = el("i", "f t"); t.style.transform = "translateZ(" + h + "px)";
    if (label) t.appendChild(el("b", "", label));
    var fr = el("i", "f fr"); fr.style.top = px(dd - h); fr.style.height = px(h);
    var bk = el("i", "f bk"); bk.style.top = px(-h); bk.style.height = px(h);
    var lf = el("i", "f lf"); lf.style.left = px(-h); lf.style.width = px(h);
    var rt = el("i", "f rt"); rt.style.left = px(w); rt.style.width = px(h);
    b.appendChild(bk); b.appendChild(lf); b.appendChild(rt); b.appendChild(fr); b.appendChild(t);
    par.appendChild(b); return b;
  }
  /* an octagonal tower centred at (cx,cy), apothem a */
  function octagon(par, cx, cy, a, h, z) {
    var g = el("div", "g3 oct"); if (z) g.style.transform = "translateZ(" + z + "px)";
    var s = 2 * a * Math.tan(Math.PI / 8);
    for (var k = 0; k < 8; k++) {
      var f = el("i", "f of"); place(f, cx - s / 2, cy - h, s, h);
      f.style.transform = "rotateZ(" + (k * 45) + "deg) translateY(" + a + "px) rotateX(-90deg)";
      var shade = [0, 0.06, 0.2, 0.36, 0.45, 0.36, 0.2, 0.06][k];
      f.style.setProperty("--sh", String(shade));
      g.appendChild(f);
    }
    var tp = el("i", "f ot"); place(tp, cx - a, cy - a, 2 * a, 2 * a); tp.style.transform = "translateZ(" + h + "px)"; g.appendChild(tp);
    par.appendChild(g); return g;
  }
  /* text standing up off the floor, with a few layers for depth */
  function standing(par, text, cx, y, size, depth) {
    depth = depth || 10;
    for (var i = depth; i >= 0; i--) {
      var s = el("span", "st" + (i === 0 ? " fa" : ""), text);
      s.style.fontSize = px(size);
      s.style.left = px(cx); s.style.top = px(y - size - i);
      s.style.transform = "translateX(-50%) rotateX(-90deg)";
      s.style.transformOrigin = "50% 100%";
      if (i > 0) s.setAttribute("aria-hidden", "true");
      par.appendChild(s);
    }
  }
  function flat(par, text, x, y) { var f = el("span", "flat", text); place(f, x, y); par.appendChild(f); return f; }
  /* a standing triangle; crossed=true adds a second one at 90 degrees */
  function tri(par, cx, cy, w, h, bg, crossed, z) {
    [0, 90].slice(0, crossed ? 2 : 1).forEach(function (r) {
      var t = el("i", "f tri"); place(t, cx - w / 2, cy - h, w, h);
      t.style.background = bg;
      t.style.transform = (z ? "translateZ(" + z + "px) " : "") + "rotateZ(" + r + "deg) rotateX(-90deg)";
      par.appendChild(t);
    });
  }
  /* parabolic steel ribs, like the galleria vaults */
  function rib(par, x, y, w, h) {
    var r = el("i", "f rib"); place(r, x, y - h, w, h);
    r.style.transform = "rotateX(-90deg)";
    var ns = "http://www.w3.org/2000/svg", svg = d.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 100 100"); svg.setAttribute("preserveAspectRatio", "none");
    var p1 = d.createElementNS(ns, "path"); p1.setAttribute("d", "M2 100 Q50 -60 98 100");
    var p2 = d.createElementNS(ns, "path"); p2.setAttribute("d", "M14 100 L22 62 L10 40 M22 62 L34 34 M86 100 L78 62 L90 40 M78 62 L66 34");
    svg.appendChild(p1); svg.appendChild(p2); r.appendChild(svg); par.appendChild(r);
  }

  var SECS = [
    { id: "intro", theme: "navy", label: "Hi, I'm Enoch", kick: "Bullet Train", h: "Hi, I'm Enoch.", chips: ["AFM at Waterloo", "Class of 2029", "Going into finance"],
      draw: function (s) { standing(s, "ENOCH CHENG", 500, 470, 118, 12); flat(s, "scroll to fly through", 500, 520); } },
    { id: "waterloo", theme: "white", label: "Waterloo", kick: "University of Waterloo", h: "Waterloo", chips: ["AFM", "Data analytics stream"], go: ["See Waterloo", "waterloo.html"],
      draw: function (s) {
        // Davis Centre: long, low, with roof vents and a skylight strip
        box(s, 110, 160, 420, 200, 58, "m-plain");
        box(s, 150, 200, 340, 34, 20, "m-glass", 58);
        [[170, 270], [250, 290], [330, 270], [410, 290], [470, 250]].forEach(function (v) { box(s, v[0], v[1], 26, 26, 54, "m-concrete", 58); });
        box(s, 70, 230, 40, 120, 40, "m-plain");
        flat(s, "DC · Davis Centre", 320, 382);
        // Dana Porter Library: sunken plinth, arched entrance floor, stepped floors, then the floating slotted cube
        box(s, 640, 440, 240, 240, 26, "m-dark");
        box(s, 660, 460, 200, 200, 46, "m-arch", 26);
        box(s, 625, 425, 270, 270, 30, "m-plain", 72);
        box(s, 655, 455, 210, 210, 22, "m-dark", 102);
        box(s, 640, 440, 240, 240, 236, "m-concrete", 124);
        flat(s, "DP · Dana Porter", 760, 705);
      } },
    { id: "taxpdf", theme: "blue", label: "TaxPDF", kick: "Summer 2025 · Richmond Hill", h: "TaxPDF", chips: ["30+ client files", "Payroll"], go: ["Learn more", "experience.html#taxpdf"],
      draw: function (s) {
        // National Bank Plaza, 500 Highway 7 E: three storeys, podium sign on Highway 7, surface parking
        box(s, 500, 230, 380, 170, 54, "m-white");
        box(s, 500, 230, 380, 170, 50, "m-pale", 54);
        box(s, 500, 230, 380, 170, 50, "m-white", 104);
        box(s, 492, 222, 396, 186, 8, "m-navy", 154);
        box(s, 665, 390, 50, 22, 104, "m-glass");
        box(s, 560, 470, 120, 22, 54, "m-navy");
        standing(s, "500", 620, 470, 40, 4);
        for (var i = 0; i < 6; i++) box(s, 720 + i * 30, 470, 4, 110, 1, "m-white");
        flat(s, "500 Highway 7 E · Richmond Hill", 690, 610);
      } },
    { id: "ridc", theme: "black", label: "RIDC", kick: "Winter 2026 · Toronto", h: "RIDC", chips: ["Real estate structures", "Python + Excel automation"], go: ["Learn more", "experience.html#ridc"],
      draw: function (s) {
        box(s, 560, 300, 330, 270, 36, "m-stone");
        octagon(s, 725, 435, 84, 430, 36);
        flat(s, "Weston Centre · St. Clair Ave E", 725, 600);
      } },
    { id: "brookfield", theme: "navy", label: "Brookfield", kick: "Fall 2026 · Toronto", h: "Brookfield", chips: ["Tax provisions", "IFRS to US GAAP"], go: ["Learn more", "experience.html#brookfield"],
      draw: function (s) {
        // TD Canada Trust Tower (taller, dark glass, antenna) and Bay Wellington Tower (stepped crown)
        box(s, 470, 200, 150, 150, 560, "m-glass");
        box(s, 490, 220, 110, 110, 18, "m-dark", 560);
        box(s, 541, 271, 8, 8, 90, "m-white", 578);
        box(s, 790, 230, 140, 140, 340, "m-stone");
        box(s, 802, 242, 116, 116, 74, "m-stone", 340);
        box(s, 816, 256, 88, 88, 50, "m-stone", 414);
        // Allen Lambert Galleria between them: a row of parabolic ribs
        for (var i = 0; i < 8; i++) rib(s, 628, 210 + i * 30, 156, 120);
        box(s, 470, 400, 460, 36, 10, "m-navy");
        flat(s, "Brookfield Place · Bay St", 700, 470);
      } },
    { id: "clubs", theme: "white", label: "Clubs", kick: "GBB · Quantify · CS Club", h: "Clubs", chips: ["$30K+ raised", "30+ consultants led"], go: ["See clubs", "waterloo.html#clubs"],
      draw: function (s) {
        box(s, 520, 380, 90, 90, 150, "m-navy", 0, "$10K+");
        box(s, 660, 380, 90, 90, 300, "m-navy", 0, "$20K+");
        box(s, 800, 380, 90, 90, 450, "m-royal", 0, "$30K+");
        flat(s, "GBB", 565, 495); flat(s, "Quantify", 705, 495); flat(s, "Total", 845, 495);
      } },
    { id: "hk", theme: "blue", label: "Hong Kong", kick: "Exchange · Fall 2027", h: "Hong Kong", chips: ["CUHK", "Fall 2027"], go: ["See exchange", "waterloo.html#exchange"],
      draw: function (s) {
        tri(s, 640, 230, 380, 250, "linear-gradient(#0a1640,#1b2f88)", true);
        tri(s, 840, 250, 280, 190, "linear-gradient(#13215a,#2141bf)", true);
        var tw = [[500, 120], [560, 200], [610, 150], [740, 230], [800, 170], [860, 260], [910, 140]];
        tw.forEach(function (t, i) { box(s, t[0], 380 + (i % 2) * 18, 44, 44, t[1], "m-lit"); });
        box(s, 660, 384, 60, 60, 320, "m-glass"); box(s, 667, 391, 46, 46, 60, "m-glass", 320); box(s, 673, 397, 34, 34, 46, "m-glass", 380);
        var w = el("i", "f wave"); place(w, 470, 520, 470, 130); s.appendChild(w);
        flat(s, "Victoria Harbour", 705, 670);
      } },
    { id: "interests", theme: "black", label: "Off the clock", kick: "Interests", h: "Off the clock", chips: ["Golf", "Travel", "Baking", "Reading"], go: ["See interests", "interests.html"],
      draw: function (s) {
        var c = [[60, 30], [90, 50], [70, 40], [120, 70], [100, 60], [150, 90]];
        c.forEach(function (v, i) {
          var x = 520 + i * 62, up = i % 3 !== 2;
          box(s, x + 16, 300, 6, 6, v[0] + 50, "m-white", 0);
          box(s, x, 284, 38, 38, v[0], up ? "m-royal" : "m-white", 25);
        });
        box(s, 880, 460, 6, 6, 210, "m-white");
        var flag = el("i", "f tri"); place(flag, 886, 466 - 56, 70, 56);
        flag.style.background = "#1e44d8"; flag.style.clipPath = "polygon(0 0,100% 50%,0 100%)";
        flag.style.transform = "translateZ(150px) rotateX(-90deg)"; s.appendChild(flag);
        var g = el("i", "f ground"); place(g, 820, 420, 130, 90); g.style.background = "radial-gradient(#2a50ea,#13215a)"; s.appendChild(g);
        var bk = [["m-royal", 150], ["m-white", 130], ["m-navy", 160], ["m-white", 120]];
        var z = 0; bk.forEach(function (b, i) { box(s, 600 - b[1] / 2 + (i % 2) * 10, 560, b[1], 90, 22, b[0], z); z += 22; });
      } },
    { id: "contact", theme: "navy", label: "Say hello", kick: "Contact", h: "Let's talk.", chips: [], go: ["LinkedIn", LINKEDIN, true],
      draw: function (s) { standing(s, "SAY HELLO", 500, 470, 128, 12); } }
  ];

  function buildWorld() {
    world = el("div"); world.id = "world"; world.setAttribute("role", "dialog"); world.setAttribute("aria-modal", "true"); world.setAttribute("aria-label", "Bullet Train, a 3D ride through my story"); world.tabIndex = -1;
    sky = el("canvas"); sky.id = "sky"; world.appendChild(sky); sctx = sky.getContext && sky.getContext("2d");
    stage = el("div", "stage"); plane = el("div", "plane"); stage.appendChild(plane); world.appendChild(stage);
    SECS.forEach(function (S, i) {
      var sec = el("section", "sec t-" + S.theme); sec.setAttribute("data-i", String(i)); sec.setAttribute("aria-label", S.label);
      sec.appendChild(el("div", "slab"));
      ["fr", "lf", "rt"].forEach(function (k) { sec.appendChild(el("i", "eg " + k)); });
      var tl = el("span", "tick tl mono", "Stop " + String(i + 1).padStart(2, "0") + " / " + String(SECS.length).padStart(2, "0"));
      var tr = el("span", "tick tr mono", S.kick); sec.appendChild(tl); sec.appendChild(tr);
      var sc = el("div", "scene"); sc.setAttribute("aria-hidden", "true"); sec.appendChild(sc);
      try { S.draw(sc); } catch (e) { console.error(e); }
      var tx = el("div", "txt");
      tx.appendChild(el("span", "mono", S.kick));
      tx.appendChild(el("h2", "", S.h));
      if (S.chips.length) { var ch = el("div", "chips"); S.chips.forEach(function (c) { ch.appendChild(el("span", "", c)); }); tx.appendChild(ch); }
      if (S.go) {
        var a = el("a", "go", S.go[0] + " →"); a.href = S.go[1];
        if (S.go[2]) { a.target = "_blank"; a.rel = "noopener"; }
        tx.appendChild(a);
      }
      if (S.id === "contact") { var b = el("button", "go", "Back to the site"); b.type = "button"; b.style.marginLeft = "8px"; b.addEventListener("click", exitWorld); tx.appendChild(b); }
      sec.appendChild(tx);
      plane.appendChild(sec); secEls.push(sec);
      tops.push(i * (H + GAP));
      station(sec, i);
    });
    buildRail();
    // chrome
    var bar = el("div", "wbar"), co = el("div", "co"), ci = el("i", "", "EC"), cw = el("div");
    cw.appendChild(el("span", "mono", "Now arriving")); var cb = el("b", "", ""); cb.id = "co-t"; cb.setAttribute("aria-live", "polite"); cw.appendChild(cb);
    co.appendChild(ci); co.appendChild(cw); bar.appendChild(co);
    var ex = el("button", "btn", "Exit"); ex.id = "exit"; ex.type = "button"; ex.addEventListener("click", exitWorld); bar.appendChild(ex);
    world.appendChild(bar);
    var side = el("nav", "side"); side.setAttribute("aria-label", "Stops");
    SECS.forEach(function (S, i) {
      var b = el("button"); b.type = "button"; b.appendChild(el("span", "", S.label)); b.setAttribute("aria-label", S.label);
      b.addEventListener("click", function () { goTo(focusOf(i)); }); side.appendChild(b);
    });
    world.appendChild(side);
    var cue = el("div", "wcue"); cue.id = "wcue";
    var mo = el("span", "mouse"); cue.appendChild(mo); cue.appendChild(el("span", "mono", "Scroll to ride")); cue.appendChild(el("span", "chev"));
    world.appendChild(cue);
    body.appendChild(world);
    minP = focusOf(0); maxP = focusOf(SECS.length - 1);
    bindInput();
    built = true;
  }
  function focusOf(i) { return tops[i] + H - 250; }

  /* ---------- the line: track, train, a station at each stop ---------- */
  var TX = 1040, TW = 64, TRAIN_BACK = 700, TRAIN_NOSE = 40;
  function buildRail() {
    var total = tops[tops.length - 1] + H;
    var tr = el("div", "track"); tr.setAttribute("aria-hidden", "true");
    place(tr, TX, -1800, TW, total + 3600); plane.appendChild(tr);
    // the train rides with you: its nose sits just past the middle of the screen, its cars trail off into the distance
    train = el("div", "g3 train"); train.setAttribute("aria-hidden", "true");
    var cx = TX + 10, cw = TW - 20, y = TRAIN_BACK + TRAIN_NOSE;
    box(train, cx + 4, y - 26, cw - 8, 26, 16, "m-nose");   // nose tip
    box(train, cx + 1, y - 66, cw - 2, 40, 28, "m-nose");   // nose
    y -= 66;
    for (var c = 0; c < 4; c++) {
      var L = c === 3 ? 150 : 170;
      box(train, cx, y - L, cw, L, 36, "m-train");
      y -= L + 8;
    }
    plane.appendChild(train);
  }
  function station(sec, i) {
    var sc = el("div", "scene stn"); sc.setAttribute("aria-hidden", "true");
    box(sc, 1004, 150, 30, 640, 8, "m-platform");                 // platform along the track
    var y = H - 300, ph = 64, sw = 230, cx = TX + TW / 2;
    [cx - 92, cx + 92].forEach(function (x) {                       // two posts
      var p = el("i", "f post"); place(p, x - 3, y - (ph + 58), 6, ph + 58);
      p.style.transform = "rotateX(-90deg)"; sc.appendChild(p);
    });
    var sg = el("div", "f sign"); place(sg, cx - sw / 2, y - 58, sw, 58);
    sg.style.transform = "translateZ(" + ph + "px) rotateX(-90deg)";
    sg.appendChild(el("span", "mono", "Stop " + String(i + 1).padStart(2, "0")));
    sg.appendChild(el("b", "", SECS[i].label));
    var nx = el("span", "nx mono");
    nx.appendChild(el("i", "", i > 0 ? "\u2190 " + SECS[i - 1].label : ""));
    nx.appendChild(el("i", "", i < SECS.length - 1 ? SECS[i + 1].label + " \u2192" : "Last stop"));
    sg.appendChild(nx);
    sc.appendChild(sg); sec.appendChild(sc);
  }

  /* ---------- input: wheel, touch, keys ---------- */
  var lastTouch = null, touchV = 0, lastT = 0;
  function hideCue() { var c = d.getElementById("wcue"); if (c && !c._gone) { c._gone = true; c.classList.add("gone"); } }
  function nudge(dy) {
    hideCue();
    if (RM) { pos = clamp(pos + dy, minP - 80, maxP + 80); return; }
    vel = clamp(vel + dy * 0.1, -90, 90);
  }
  function bindInput() {
    world.addEventListener("wheel", function (e) {
      e.preventDefault();
      var dy = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? innerHeight : 1);
      nudge(dy / K);
    }, { passive: false });
    world.addEventListener("touchstart", function (e) { if (e.touches.length === 1) { hideCue(); lastTouch = e.touches[0].clientY; lastT = performance.now(); touchV = 0; vel *= 0.3; } }, { passive: true });
    world.addEventListener("touchmove", function (e) {
      if (lastTouch == null || e.touches.length !== 1) return;
      e.preventDefault();
      var y = e.touches[0].clientY, dy = (lastTouch - y) * 1.6 / K, now = performance.now(), dt = Math.max(now - lastT, 1);
      pos += dy; touchV = touchV * 0.6 + (dy / dt * 16) * 0.4; lastTouch = y; lastT = now;
    }, { passive: false });
    world.addEventListener("touchend", function () { if (lastTouch != null && !RM) vel = clamp(touchV * 1.2, -100, 100); lastTouch = null; });
    world.addEventListener("keydown", function (e) {
      var k = e.key;
      if (k === "Escape") { e.preventDefault(); exitWorld(); return; }
      var tag = (e.target && e.target.tagName) || "";
      if (k === " " && (tag === "BUTTON" || tag === "A")) return;
      if (/^(Arrow|Page|Home|End| )/.test(k)) hideCue();
      if (k === "ArrowDown" || k === "PageDown" || k === " ") { e.preventDefault(); goTo(focusOf(clamp(nearest() + 1, 0, SECS.length - 1))); }
      else if (k === "ArrowUp" || k === "PageUp") { e.preventDefault(); goTo(focusOf(clamp(nearest() - 1, 0, SECS.length - 1))); }
      else if (k === "Home") { e.preventDefault(); goTo(minP); }
      else if (k === "End") { e.preventDefault(); goTo(maxP); }
    });
    window.addEventListener("resize", function () { if (running) layout(); });
  }
  function nearest() {
    var best = 0, bd = 1e9;
    for (var i = 0; i < SECS.length; i++) { var dd = Math.abs(focusOf(i) - pos); if (dd < bd) { bd = dd; best = i; } }
    return best;
  }
  function goTo(t) {
    if (RM) { pos = t; vel = 0; return; }
    vel = (t - pos) * (1 - FR);
  }

  /* ---------- layout + render loop ---------- */
  var SW = 0, SH = 0, sdpr = 1, sstars = [];
  function layout() {
    K = clamp(Math.min(innerWidth / 1180, innerHeight / 860), 0.36, 1);
    if (sky) {
      sdpr = Math.min(window.devicePixelRatio || 1, 2); SW = innerWidth; SH = innerHeight;
      sky.width = SW * sdpr; sky.height = SH * sdpr; if (sctx) sctx.setTransform(sdpr, 0, 0, sdpr, 0, 0);
      sstars = []; for (var i = 0; i < 220; i++) sstars.push({ x: Math.random() * SW, y: Math.random() * SH, z: Math.random() * 0.9 + 0.1 });
    }
  }
  function typeLabel(t) {
    var b = d.getElementById("co-t"); if (!b) return;
    if (RM) { b.textContent = t; return; }
    var n = 0; b.textContent = ""; var my = (b._tok = (b._tok || 0) + 1);
    (function tick() { if (b._tok !== my) return; b.textContent = t.slice(0, ++n); if (n < t.length) setTimeout(tick, 38); })();
  }
  function frame() {
    if (!running) return;
    if (!RM) {
      pos += vel; vel *= FR;
      // rubber band at the ends: pull back, then glide home without overshooting
      if (pos < minP) {
        var need = (minP - pos) * (1 - FR);
        if (vel <= 0) { vel += (minP - pos) * 0.06; vel *= 0.82; } else if (vel < need) vel = need;
      } else if (pos > maxP) {
        var need2 = (maxP - pos) * (1 - FR);
        if (vel >= 0) { vel += (maxP - pos) * 0.06; vel *= 0.82; } else if (vel > need2) vel = need2;
      }
      if (Math.abs(vel) < 0.01) vel = 0;
    }
    var lean = RM ? 0 : clamp(vel * 0.07, -5, 5);
    plane.style.transform = "translateX(-50%) scale(" + K.toFixed(4) + ") rotateX(" + (52 + lean).toFixed(2) + "deg) translateY(" + (-pos).toFixed(1) + "px)";
    if (train) train.style.transform = "translateY(" + (pos - TRAIN_BACK).toFixed(1) + "px)" + (RM ? "" : " translateZ(" + (Math.sin(Date.now() / 140) * Math.min(Math.abs(vel), 40) * 0.012).toFixed(2) + "px)");
    for (var i = 0; i < secEls.length; i++) {
      var r = tops[i] - pos, off = r > 950 || r + H < -2600;
      if (secEls[i]._off !== off) { secEls[i]._off = off; secEls[i].classList.toggle("off", off); }
    }
    var n = nearest();
    if (n !== active) {
      active = n; typeLabel(SECS[n].label);
      $$(".side button", world).forEach(function (b, j) { b.classList.toggle("on", j === n); if (j === n) b.setAttribute("aria-current", "true"); else b.removeAttribute("aria-current"); });
    }
    var cue = d.getElementById("wcue");
    if (cue && !cue._gone && Math.abs(pos - minP) > 160) { cue._gone = true; cue.classList.add("gone"); }
    if (sctx) {
      sctx.clearRect(0, 0, SW, SH);
      var g = sctx.createLinearGradient(0, 0, 0, SH); g.addColorStop(0, "#02040b"); g.addColorStop(0.6, "#06102e"); g.addColorStop(1, "#0a1640");
      sctx.fillStyle = g; sctx.fillRect(0, 0, SW, SH);
      sctx.fillStyle = "#f4f6ff";
      var streak = clamp(Math.abs(vel) * 0.6, 0, 40);
      for (var s = 0; s < sstars.length; s++) {
        var st = sstars[s]; st.y -= vel * st.z * 0.05; if (st.y < 0) st.y += SH; if (st.y > SH) st.y -= SH;
        sctx.globalAlpha = 0.3 + st.z * 0.5;
        sctx.fillRect(st.x, st.y, st.z * 1.6, st.z * 1.6 + streak * st.z);
      }
      sctx.globalAlpha = 1;
    }
    raf(frame);
  }

  function enter() {
    if (!built) buildWorld();
    layout();
    body.classList.add("world");
    if (location.hash !== "#train") { try { history.replaceState(null, "", "#train"); } catch (e) {} }
    active = -1;
    var cue = d.getElementById("wcue"); if (cue) { cue._gone = false; cue.classList.remove("gone"); }
    if (RM) { pos = minP; vel = 0; }
    else { pos = minP - 1100; vel = (minP - pos) * (1 - FR); }
    startPos = minP;
    if (!running) { running = true; raf(frame); }
    setTimeout(function () { try { world.focus({ preventScroll: true }); } catch (e) { world.focus(); } }, 30);
  }
  function exitWorld() {
    flood(function () {
      running = false;
      body.classList.remove("world");
      try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {}
      var b = $(".nav [data-doom]"); if (b) b.focus();
    });
  }
  window.World = { enter: enter, exit: exitWorld };

  if (location.hash === "#train" || location.hash === "#doom") {
    // arrive still covered in blue from the other page, then drain into the world
    if (RM) { html.classList.remove("arriving"); enter(); }
    else { flood(function () { html.classList.remove("arriving"); enter(); }, null, true); }
  }
})();
