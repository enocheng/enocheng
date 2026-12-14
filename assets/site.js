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
     BULLET TRAIN (home page only)
     A full-screen ride: the station and its boards, boarding with a ticket,
     a window seat, then the view out the window between stops.
     ====================================================== */
  if (page !== "home") { html.classList.remove("arriving"); return; }

  var LINKEDIN = "https://www.linkedin.com/in/enoch-cheng-canada";
  var STOPS = [
    { id: "home", name: "Enoch Cheng", scene: null },
    { id: "waterloo", name: "Waterloo", when: "2024", kick: "University of Waterloo", h: "Waterloo", chips: ["AFM", "Data analytics stream"], go: ["See Waterloo", "waterloo.html"], scene: sceneCampus },
    { id: "taxpdf", name: "TaxPDF", when: "2025", kick: "Summer 2025 · Richmond Hill", h: "TaxPDF", chips: ["30+ client files", "Payroll"], go: ["Learn more", "experience.html#taxpdf"], scene: sceneOffice },
    { id: "ridc", name: "RIDC", when: "2026", kick: "Winter 2026 · Toronto", h: "RIDC", chips: ["Real estate structures", "Python + Excel automation"], go: ["Learn more", "experience.html#ridc"], scene: sceneMidtown },
    { id: "brookfield", name: "Brookfield", when: "2026", kick: "Fall 2026 · Toronto", h: "Brookfield", chips: ["Tax provisions", "IFRS to US GAAP"], go: ["Learn more", "experience.html#brookfield"], scene: sceneDowntown },
    { id: "clubs", name: "Clubs", when: "Now", kick: "GBB · Quantify · CS Club", h: "Clubs", chips: ["$30K+ raised", "30+ consultants led"], go: ["See clubs", "waterloo.html#clubs"], scene: sceneClubs },
    { id: "hk", name: "Hong Kong", when: "2027", kick: "Exchange · Fall 2027", h: "Hong Kong", chips: ["CUHK", "Fall 2027"], go: ["See exchange", "waterloo.html#exchange"], scene: sceneHK },
    { id: "interests", name: "Off the clock", when: "Daily", kick: "Interests", h: "Off the clock", chips: ["Golf", "Travel", "Baking", "Reading"], go: ["See interests", "interests.html"], scene: sceneGolf },
    { id: "contact", name: "Say hello", when: "Any time", kick: "Last stop", h: "Let's talk.", chips: [], go: ["LinkedIn", LINKEDIN, true], scene: sceneTerminal }
  ];
  var LAST = STOPS.length - 1, GAPX = 9000;
  function X(k) { return k * GAPX; }
  function rnd(n) { var s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); }
  function two(n) { return String(n).padStart(2, "0"); }

  var built = false, ride, hall, seq, cabin, card, ledT, routeEl, toastEl, cv, cx;
  var mode = "", cur = 0, travel = null, running = false, timers = [], clockT = null;
  var VW = 0, VH = 0, dpr = 1, camX = 0, lastCam = 0, spd = 0, tNow = 0, wheelAcc = 0, lockUntil = 0;

  function later(fn, ms) { timers.push(setTimeout(fn, ms)); }
  function clearLater() { timers.forEach(clearTimeout); timers = []; }
  function show(which) {
    mode = which;
    [hall, seq, cabin].forEach(function (s) { var on = s.getAttribute("data-m") === which; s.hidden = !on; s.classList.toggle("on", on); });
  }

  /* ---------- build ---------- */
  function boardRow(cells, target, status) {
    var r = el(target != null ? "button" : "div", "row");
    if (target != null) { r.type = "button"; r.addEventListener("click", function () { boardTo(target); }); r.setAttribute("aria-label", "Ride to " + cells[1]); }
    cells.forEach(function (t, j) { var c = el("span", "fl c" + j); c.setAttribute("data-t", t); c.textContent = t; r.appendChild(c); });
    if (status) r.classList.add(status);
    return r;
  }
  function boardEl(title, sub, rows) {
    var b = el("div", "board");
    var hd = el("div", "bh"); hd.appendChild(el("b", "", title)); hd.appendChild(el("span", "mono", sub)); b.appendChild(hd);
    var cols = el("div", "row head mono"); ["When", "Destination", "Track", "Status"].forEach(function (t, j) { cols.appendChild(el("span", "c" + j, t)); });
    b.appendChild(cols);
    rows.forEach(function (r) { b.appendChild(r); });
    return b;
  }
  function buildRide() {
    ride = el("div"); ride.id = "ride"; ride.setAttribute("role", "dialog"); ride.setAttribute("aria-modal", "true");
    ride.setAttribute("aria-label", "Bullet Train, a ride through my story"); ride.tabIndex = -1;

    /* the station hall */
    hall = el("section", "hall"); hall.setAttribute("data-m", "hall");
    var top = el("div", "htop");
    var sg = el("div", "stn-sign"); sg.appendChild(el("span", "mono", "Station")); sg.appendChild(el("b", "", "Enoch Cheng")); top.appendChild(sg);
    var ck = el("div", "clock"); ck.id = "clock"; top.appendChild(ck);
    var lv = el("button", "leave", "Back to the site"); lv.type = "button"; lv.addEventListener("click", exitRide); top.appendChild(lv);
    hall.appendChild(top);
    var hero = el("div", "hhero");
    hero.appendChild(el("span", "mono", "Welcome aboard"));
    hero.appendChild(el("h2", "", "Hi, I'm Enoch."));
    hero.appendChild(el("p", "", "Take the whole line, or pick a stop from the boards."));
    var bt = el("button", "btn solid boardbtn", "Board the train"); bt.type = "button"; bt.addEventListener("click", function () { boardTo(1); });
    hero.appendChild(bt);
    hall.appendChild(hero);
    var boards = el("div", "boards");
    var dep = [];
    for (var i = 1; i <= LAST; i++) dep.push(boardRow([STOPS[i].when, STOPS[i].name, String(i), i === 1 ? "Boarding" : "On time"], i, i === 1 ? "now" : ""));
    boards.appendChild(boardEl("Departures", "出发 · Départs", dep));
    boards.appendChild(boardEl("Arrivals", "到达 · Arrivées", [
      boardRow(["Fall 2027", "Hong Kong", "6", "Expected"], 6),
      boardRow(["2029", "Graduation", "–", "Expected"], null, "dim"),
      boardRow(["Any time", "You", "8", "Say hello"], 8, "now")
    ]));
    hall.appendChild(boards);
    ride.appendChild(hall);

    /* walking up and boarding */
    seq = el("section", "seq"); seq.setAttribute("data-m", "board"); seq.setAttribute("aria-label", "Boarding");
    var walk = el("div", "walk"), bob = el("div", "bob");
    bob.appendChild(el("div", "canopy"));
    var side = el("div", "tside");
    side.appendChild(el("i", "band")); side.appendChild(el("i", "stripe"));
    var door = el("div", "door"); door.appendChild(el("i", "dl")); door.appendChild(el("i", "dr")); door.appendChild(el("span", "carno mono", "Car 7"));
    side.appendChild(door); bob.appendChild(side);
    var fl = el("div", "pfloor"); fl.appendChild(el("i", "edge")); bob.appendChild(fl);
    walk.appendChild(bob); seq.appendChild(walk);
    var tk = el("div", "ticket");
    tk.appendChild(el("span", "mono tk1", "Bullet Train · One way"));
    var rt = el("div", "tkr"); rt.appendChild(el("b", "", "Enoch Cheng")); rt.appendChild(el("i", "", "→")); var to = el("b", "", ""); to.id = "tk-to"; rt.appendChild(to); tk.appendChild(rt);
    tk.appendChild(el("span", "mono tk2", "Car 7 · Seat 7A · Window"));
    tk.appendChild(el("span", "stamp mono", "Boarded"));
    seq.appendChild(tk);
    seq.appendChild(el("div", "flash"));
    ride.appendChild(seq);

    /* the cabin */
    cabin = el("section", "cabin"); cabin.setAttribute("data-m", "cabin");
    var bar = el("div", "ctop");
    var led = el("div", "led"); led.setAttribute("aria-hidden", "true"); ledT = el("span", "", ""); led.appendChild(ledT); bar.appendChild(led);
    var ex = el("button", "leave", "Leave the train"); ex.type = "button"; ex.addEventListener("click", exitRide); bar.appendChild(ex);
    cabin.appendChild(bar);
    routeEl = el("nav", "route"); routeEl.setAttribute("aria-label", "Stops");
    for (var k = 1; k <= LAST; k++) (function (k) {
      var b = el("button"); b.type = "button"; b.appendChild(el("span", "", STOPS[k].name)); b.setAttribute("aria-label", "Ride to " + STOPS[k].name);
      b.addEventListener("click", function () { go(k); }); routeEl.appendChild(b);
    })(k);
    cabin.appendChild(routeEl);
    var cin = el("div", "cin");
    var view = el("div", "view"); cv = el("canvas"); cv.setAttribute("aria-hidden", "true"); view.appendChild(cv); view.appendChild(el("i", "glare"));
    cx = cv.getContext && cv.getContext("2d");
    cin.appendChild(view);
    card = el("div", "card"); card.setAttribute("aria-live", "polite"); cin.appendChild(card);
    cabin.appendChild(cin);
    toastEl = el("div", "toast mono"); cabin.appendChild(toastEl);
    ride.appendChild(cabin);

    body.appendChild(ride);
    bindInput();
    window.addEventListener("resize", function () { if (running) sizeView(); });
    built = true;
  }

  /* ---------- the station ---------- */
  function flapAll() {
    $$(".fl", hall).forEach(function (c, n) {
      var t = c.getAttribute("data-t");
      if (RM) { c.textContent = t; return; }
      var A = "ABCDEFGHJKLMNPRSTUVWXYZ0123456789", steps = 7 + (n % 6), s = 0;
      (function tick() {
        if (mode !== "hall") { c.textContent = t; return; }
        s++;
        if (s >= steps) { c.textContent = t; return; }
        var out = ""; for (var i = 0; i < t.length; i++) out += t[i] === " " ? " " : A[(Math.random() * A.length) | 0];
        c.textContent = out; later(tick, 55);
      })();
    });
  }
  function tickClock() {
    var c = d.getElementById("clock"); if (!c) return;
    var n = new Date(); c.textContent = two(n.getHours()) + ":" + two(n.getMinutes());
  }
  function openHall() {
    clearLater(); travel = null;
    show("hall"); flapAll(); tickClock();
    clearInterval(clockT); clockT = setInterval(tickClock, 15000);
    var b = $(".boardbtn", hall); later(function () { try { b.focus({ preventScroll: true }); } catch (e) {} }, 60);
  }

  /* ---------- boarding ---------- */
  function boardTo(target) {
    clearLater();
    var to = d.getElementById("tk-to"); if (to) to.textContent = STOPS[target].name;
    seq._target = target;
    if (RM) { openCabin(target); return; }
    show("board");
    seq.className = "seq on"; void seq.offsetWidth;
    var steps = [["s1", 60], ["s2", 1300], ["s3", 1900], ["s4", 3300], ["s5", 3900]];
    steps.forEach(function (s) { later(function () { seq.classList.add(s[0]); }, s[1]); });
    later(function () { openCabin(target); }, 4400);
  }

  /* ---------- the cabin ---------- */
  function sizeView() {
    if (!cv) return;
    var r = cv.parentNode.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2); VW = Math.max(r.width, 10); VH = Math.max(r.height, 10);
    cv.width = Math.round(VW * dpr); cv.height = Math.round(VH * dpr);
    if (cx) cx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function toast(t, ms) {
    toastEl.textContent = t; toastEl.classList.add("on");
    later(function () { toastEl.classList.remove("on"); }, ms || 1600);
  }
  function setLed(t) { ledT.textContent = t; ledT.style.animation = "none"; void ledT.offsetWidth; ledT.style.animation = ""; }
  function marks(next) {
    $$("button", routeEl).forEach(function (b, j) {
      var k = j + 1;
      b.classList.toggle("on", k === cur && !travel); b.classList.toggle("next", k === next);
      b.classList.toggle("past", k < cur);
      if (k === cur && !travel) b.setAttribute("aria-current", "step"); else b.removeAttribute("aria-current");
    });
  }
  function openCabin(target) {
    clearLater(); show("cabin"); sizeView();
    cur = 0; camX = X(0); lastCam = camX; spd = 0; travel = null;
    marks(target);
    fillMoving(target, 0);
    setLed("Welcome aboard · 欢迎 · Bienvenue · This train runs to " + STOPS[target].name);
    if (RM) { camX = X(target); arrive(target); return; }
    later(function () { toast("Doors closing", 1300); }, 500);
    later(function () { go(target); }, 1900);
    later(function () { try { ride.focus({ preventScroll: true }); } catch (e) {} }, 30);
  }
  function trap(D, v, ta, td) {
    var tc = D / v - (ta + td) / 2;
    if (tc < 0) { tc = 0; v = D / ((ta + td) / 2); }
    return { v: v, ta: ta, td: td, tc: tc, T: ta + tc + td };
  }
  function trapPos(p, t) {
    var v = p.v; if (t <= 0) return 0;
    if (t < p.ta) return 0.5 * v / p.ta * t * t;
    var s = 0.5 * v * p.ta; t -= p.ta;
    if (t < p.tc) return s + v * t;
    s += v * p.tc; t -= p.tc;
    if (t < p.td) return s + v * t - 0.5 * v / p.td * t * t;
    return s + 0.5 * v * p.td;
  }
  function go(i) {
    if (mode !== "cabin" || travel || i < 1 || i > LAST || i === cur) return;
    var D = X(i) - camX, n = Math.abs(i - cur);
    if (RM) { camX = X(i); arrive(i); return; }
    var v = Math.max(3000, Math.abs(D) / 4.9);
    travel = { from: camX, dir: D < 0 ? -1 : 1, p: trap(Math.abs(D), v, 1.8, 2.4), t0: null, to: i };
    var express = n > 1 && D > 0;
    setLed((express ? "Express to " : "Next stop: ") + STOPS[i].name + "   ·   下一站 " + STOPS[i].name + "   ·   Prochain arrêt : " + STOPS[i].name);
    fillMoving(i, 0); marks(i);
  }
  function fillMoving(i, prog) {
    card.className = "card moving";
    card.textContent = "";
    card.appendChild(el("span", "mono", "Next stop · 下一站 · Prochain arrêt"));
    card.appendChild(el("h2", "", STOPS[i].name));
    card.appendChild(el("p", "ck mono", STOPS[i].kick));
    var pb = el("div", "prog"); var pi = el("i"); pi.id = "prog"; pi.style.transform = "scaleX(" + prog + ")"; pb.appendChild(pi); card.appendChild(pb);
  }
  function arrive(i) {
    travel = null; cur = i; lockUntil = performance.now() + 700;
    var S = STOPS[i];
    setLed("Now arriving: " + S.name + "   ·   到站 " + S.name + "   ·   Arrivée : " + S.name);
    marks(-1);
    card.className = "card"; card.textContent = "";
    card.appendChild(el("span", "mono", "Stop " + two(i) + " / " + two(LAST) + " · " + S.kick));
    card.appendChild(el("h2", "", S.h));
    if (S.chips.length) { var ch = el("div", "chips"); S.chips.forEach(function (c) { ch.appendChild(el("span", "", c)); }); card.appendChild(ch); }
    var ac = el("div", "acts");
    if (S.go) { var a = el("a", "go", S.go[0] + " →"); a.href = S.go[1]; if (S.go[2]) { a.target = "_blank"; a.rel = "noopener"; } ac.appendChild(a); }
    var nb = el("button", "nextb", i < LAST ? "Next stop: " + STOPS[i + 1].name : "Back to the site"); nb.type = "button";
    nb.addEventListener("click", function () { if (cur < LAST) go(cur + 1); else exitRide(); });
    ac.appendChild(nb); card.appendChild(ac);
    if (i === 1 && !RM) later(function () { toast("Scroll, swipe or press → for the next stop", 3200); }, 900);
    if (i === LAST && !RM) later(function () { toast("Last stop. Thanks for riding.", 2600); }, 700);
  }

  /* ---------- input ---------- */
  function bindInput() {
    ride.addEventListener("keydown", function (e) {
      var k = e.key;
      if (k === "Escape") { e.preventDefault(); exitRide(); return; }
      if (mode !== "cabin") return;
      var tag = (e.target && e.target.tagName) || "";
      if (k === " " && (tag === "BUTTON" || tag === "A")) return;
      if (k === "ArrowRight" || k === "ArrowDown" || k === "PageDown" || k === " ") { e.preventDefault(); go(cur + 1); }
      else if (k === "ArrowLeft" || k === "ArrowUp" || k === "PageUp") { e.preventDefault(); go(cur - 1); }
      else if (k === "Home") { e.preventDefault(); go(1); }
      else if (k === "End") { e.preventDefault(); go(LAST); }
    });
    ride.addEventListener("wheel", function (e) {
      if (mode !== "cabin") return;
      e.preventDefault();
      if (travel || performance.now() < lockUntil) { wheelAcc = 0; return; }
      wheelAcc += e.deltaY * (e.deltaMode === 1 ? 16 : 1);
      if (wheelAcc > 50) { wheelAcc = 0; go(cur + 1); } else if (wheelAcc < -50) { wheelAcc = 0; go(cur - 1); }
    }, { passive: false });
    var t0 = null;
    ride.addEventListener("touchstart", function (e) { if (e.touches.length === 1) t0 = [e.touches[0].clientX, e.touches[0].clientY]; }, { passive: true });
    ride.addEventListener("touchend", function (e) {
      if (!t0 || mode !== "cabin") return;
      var t = e.changedTouches[0], dx = t.clientX - t0[0], dy = t.clientY - t0[1]; t0 = null;
      var m = Math.abs(dx) > Math.abs(dy) ? -dx : -dy;
      if (Math.abs(m) > 50 && !travel) go(cur + (m > 0 ? 1 : -1));
    });
  }

  /* ---------- the view out the window ---------- */
  var GLOW = "rgba(255,226,150,";
  function lit(c, x, y, w, h, s, seed, dens) {
    var gx = 7 * s, gy = 8 * s, n = 0;
    for (var yy = y + 5 * s; yy < y + h - 4 * s; yy += gy) for (var xx = x + 4 * s; xx < x + w - 4 * s; xx += gx) {
      n++; var r = rnd(seed + n * 1.7);
      if (r < (dens || 0.45)) { c.fillStyle = GLOW + (0.35 + r) + ")"; c.fillRect(xx, yy, 2.6 * s, 3.2 * s); }
    }
  }
  function bldg(c, x, gy, w, h, s, seed, fill, dens) {
    c.fillStyle = fill || "#1b2a6c"; c.fillRect(x, gy - h, w, h);
    c.fillStyle = "rgba(142,168,255,.18)"; c.fillRect(x, gy - h, w, 1.5 * s);
    lit(c, x, gy - h, w, h, s, seed, dens);
  }
  function tree(c, x, gy, s, r) { c.fillStyle = "#0c1a4e"; c.beginPath(); c.arc(x, gy - r * s, r * s, 0, 6.3); c.arc(x + r * 0.7 * s, gy - r * 0.6 * s, r * 0.75 * s, 0, 6.3); c.fill(); }
  function sceneCampus(c, x, gy, s) {
    bldg(c, x - 280 * s, gy, 120 * s, 58 * s, s, 11);
    bldg(c, x - 140 * s, gy, 86 * s, 150 * s, s, 12, "#22337c", 0.55);
    c.fillStyle = "#2a3f94"; for (var b = 0; b < 6; b++) c.fillRect(x - 140 * s, gy - (30 + b * 22) * s, 86 * s, 3 * s);
    bldg(c, x - 34 * s, gy, 170 * s, 70 * s, s, 13);
    bldg(c, x + 150 * s, gy, 104 * s, 96 * s, s, 14, "#1f3077");
    for (var t = 0; t < 7; t++) tree(c, x - 300 * s + t * 92 * s, gy, s, 13 + rnd(t) * 8);
  }
  function sceneOffice(c, x, gy, s) {
    c.fillStyle = "#14215a"; c.fillRect(x - 230 * s, gy - 8 * s, 460 * s, 8 * s);
    bldg(c, x - 150 * s, gy, 300 * s, 66 * s, s, 21, "#1f3077", 0.6);
    c.fillStyle = "#2a50ea"; c.fillRect(x - 150 * s, gy - 66 * s, 300 * s, 4 * s);
    c.fillStyle = "#16245f"; c.fillRect(x - 44 * s, gy - 84 * s, 88 * s, 20 * s);
    for (var l = 0; l < 5; l++) { var lx = x - 220 * s + l * 110 * s; c.fillStyle = "#8ea8ff"; c.fillRect(lx, gy - 40 * s, 2 * s, 40 * s); c.fillStyle = GLOW + ".9)"; c.fillRect(lx - 4 * s, gy - 42 * s, 10 * s, 3 * s); }
    tree(c, x - 200 * s, gy, s, 14); tree(c, x + 190 * s, gy, s, 16);
  }
  function sceneMidtown(c, x, gy, s) {
    var hs = [110, 170, 140, 205, 120, 160, 95];
    for (var i = 0; i < hs.length; i++) bldg(c, x - 250 * s + i * 72 * s, gy, 58 * s, hs[i] * s, s, 31 + i, i === 3 ? "#26398a" : "#1b2a6c", 0.5);
    tree(c, x - 270 * s, gy, s, 12); tree(c, x + 260 * s, gy, s, 14);
  }
  function sceneDowntown(c, x, gy, s) {
    var hs = [120, 180, 150, 90, 200, 130];
    for (var i = 0; i < hs.length; i++) bldg(c, x - 320 * s + i * 58 * s + (i > 2 ? 180 * s : 0), gy, 50 * s, hs[i] * s, s, 41 + i);
    // CN Tower
    var tx = x + 250 * s;
    c.fillStyle = "#24367f";
    c.beginPath(); c.moveTo(tx - 12 * s, gy); c.lineTo(tx - 4 * s, gy - 250 * s); c.lineTo(tx + 4 * s, gy - 250 * s); c.lineTo(tx + 12 * s, gy); c.fill();
    c.beginPath(); c.ellipse(tx, gy - 236 * s, 17 * s, 9 * s, 0, 0, 6.3); c.fill();
    c.fillStyle = GLOW + ".9)"; c.fillRect(tx - 15 * s, gy - 238 * s, 30 * s, 2.5 * s);
    c.fillStyle = "#24367f"; c.fillRect(tx - 1.5 * s, gy - 330 * s, 3 * s, 82 * s);
    c.fillStyle = "#ff5a6a"; c.fillRect(tx - 2 * s, gy - 334 * s, 4 * s, 4 * s);
    // Brookfield Place: two towers
    bldg(c, x - 70 * s, gy, 64 * s, 250 * s, s, 51, "#2a3f94", 0.6);
    c.fillStyle = "#2a3f94"; c.fillRect(x - 58 * s, gy - 266 * s, 40 * s, 16 * s);
    bldg(c, x + 10 * s, gy, 58 * s, 214 * s, s, 52, "#22337c", 0.6);
    c.fillStyle = "#8ea8ff"; c.fillRect(x - 70 * s, gy - 250 * s, 64 * s, 2 * s); c.fillRect(x + 10 * s, gy - 214 * s, 58 * s, 2 * s);
  }
  function sceneClubs(c, x, gy, s) {
    sceneCampus(c, x, gy, s * 0.8);
    var names = ["GBB", "QUANTIFY", "CS CLUB"], cols = ["#2a50ea", "#f4f6ff", "#13215a"];
    for (var i = 0; i < 3; i++) {
      var fx = x - 150 * s + i * 150 * s;
      c.fillStyle = "#c9d3f5"; c.fillRect(fx, gy - 120 * s, 3 * s, 120 * s);
      c.fillStyle = cols[i]; c.fillRect(fx + 3 * s, gy - 120 * s, 70 * s, 34 * s);
      c.fillStyle = i === 1 ? "#0a1640" : "#f4f6ff"; c.font = "700 " + (11 * s) + "px " + FONT; c.textAlign = "center"; c.textBaseline = "middle";
      c.fillText(names[i], fx + 38 * s, gy - 103 * s);
    }
    c.strokeStyle = GLOW + ".7)"; c.lineWidth = 1.2 * s; c.beginPath(); c.moveTo(x - 300 * s, gy - 70 * s);
    c.quadraticCurveTo(x, gy - 20 * s, x + 300 * s, gy - 70 * s); c.stroke();
    for (var b = 0; b < 16; b++) { var u = b / 15, bx = x - 300 * s + u * 600 * s, by = gy - 70 * s + 2 * u * (1 - u) * 50 * s; c.fillStyle = GLOW + ".95)"; c.beginPath(); c.arc(bx, by, 2.2 * s, 0, 6.3); c.fill(); }
  }
  function sceneHK(c, x, gy, s) {
    c.fillStyle = "#16266a";
    c.beginPath(); c.moveTo(x - 420 * s, gy); c.quadraticCurveTo(x - 220 * s, gy - 200 * s, x - 60 * s, gy - 170 * s); c.quadraticCurveTo(x + 120 * s, gy - 230 * s, x + 420 * s, gy); c.fill();
    for (var i = 0; i < 13; i++) { var h = 70 + rnd(i + 60) * 130; bldg(c, x - 330 * s + i * 50 * s, gy, 40 * s, h * s, s, 61 + i, i % 3 ? "#1b2a6c" : "#22337c", 0.6); }
    // the tall tower by the harbour
    var tx = x + 70 * s; bldg(c, tx, gy, 46 * s, 300 * s, s, 80, "#2a3f94", 0.65);
    c.fillStyle = "#2a3f94"; c.beginPath(); c.moveTo(tx + 4 * s, gy - 300 * s); c.lineTo(tx + 10 * s, gy - 330 * s); c.lineTo(tx + 36 * s, gy - 330 * s); c.lineTo(tx + 42 * s, gy - 300 * s); c.fill();
    c.fillStyle = "#0e1c57"; c.fillRect(x - 440 * s, gy, 880 * s, 26 * s);
    for (var r = 0; r < 26; r++) { c.fillStyle = GLOW + (0.15 + rnd(r + 90) * 0.4) + ")"; c.fillRect(x - 330 * s + rnd(r + 5) * 660 * s, gy + (4 + rnd(r) * 18) * s, (8 + rnd(r + 3) * 22) * s, 1.4 * s); }
  }
  function sceneGolf(c, x, gy, s) {
    c.fillStyle = "#183584"; c.beginPath(); c.ellipse(x, gy + 10 * s, 360 * s, 60 * s, 0, Math.PI, 0); c.fill();
    c.fillStyle = "#1e44d8"; c.beginPath(); c.ellipse(x + 40 * s, gy - 30 * s, 90 * s, 14 * s, 0, 0, 6.3); c.fill();
    c.fillStyle = "#0a1640"; c.beginPath(); c.ellipse(x + 50 * s, gy - 30 * s, 5 * s, 2.4 * s, 0, 0, 6.3); c.fill();
    c.fillStyle = "#f4f6ff"; c.fillRect(x + 50 * s, gy - 100 * s, 2.4 * s, 70 * s);
    var wv = Math.sin(tNow / 300) * 4 * s; c.fillStyle = "#8ea8ff";
    c.beginPath(); c.moveTo(x + 52 * s, gy - 100 * s); c.lineTo(x + 84 * s + wv, gy - 92 * s); c.lineTo(x + 52 * s, gy - 84 * s); c.fill();
    c.fillStyle = "#c9d3f5"; c.beginPath(); c.ellipse(x - 120 * s, gy - 18 * s, 40 * s, 7 * s, 0, 0, 6.3); c.fill();
    for (var t = 0; t < 4; t++) tree(c, x - 330 * s + t * 200 * s + (t > 1 ? 100 * s : 0), gy, s, 15 + rnd(t + 4) * 8);
    // a plane, for travel
    var px = x - 200 * s + ((tNow / 25) % (500 * s)), py = gy - 220 * s;
    c.fillStyle = "#f4f6ff"; c.fillRect(px, py, 30 * s, 3 * s); c.fillRect(px + 10 * s, py - 8 * s, 4 * s, 19 * s); c.fillRect(px, py - 4 * s, 3 * s, 7 * s);
    if ((tNow / 500 | 0) % 2) { c.fillStyle = "#ff5a6a"; c.fillRect(px + 12 * s, py + 10 * s, 3 * s, 3 * s); }
  }
  function sceneTerminal(c, x, gy, s) {
    c.fillStyle = "#1f3077"; c.fillRect(x - 260 * s, gy - 90 * s, 520 * s, 90 * s);
    c.beginPath(); c.ellipse(x, gy - 90 * s, 200 * s, 80 * s, 0, Math.PI, 0); c.fill();
    c.fillStyle = GLOW + ".35)"; c.beginPath(); c.ellipse(x, gy - 90 * s, 170 * s, 64 * s, 0, Math.PI, 0); c.fill();
    c.strokeStyle = "#1f3077"; c.lineWidth = 3 * s; for (var r = 1; r < 8; r++) { c.beginPath(); c.moveTo(x - 170 * s + r * 42.5 * s, gy - 90 * s); c.lineTo(x - 170 * s + r * 42.5 * s, gy - 160 * s); c.stroke(); }
    lit(c, x - 260 * s, gy - 90 * s, 520 * s, 90 * s, s, 90, 0.5);
    c.fillStyle = "#f4f6ff"; c.beginPath(); c.arc(x, gy - 120 * s, 14 * s, 0, 6.3); c.fill();
    c.strokeStyle = "#0a1640"; c.lineWidth = 2 * s; c.beginPath(); c.moveTo(x, gy - 120 * s); c.lineTo(x, gy - 130 * s); c.moveTo(x, gy - 120 * s); c.lineTo(x + 7 * s, gy - 120 * s); c.stroke();
    // fireworks
    for (var f = 0; f < 3; f++) {
      var ph = ((tNow / 1000 + f * 0.9) % 2.7) / 2.7, fx = x + (f - 1) * 220 * s, fy = gy - (230 + f * 30) * s;
      if (ph > 0.75) continue;
      c.strokeStyle = (f === 1 ? "rgba(142,168,255," : "rgba(244,246,255,") + (1 - ph / 0.75) + ")"; c.lineWidth = 2 * s;
      for (var a = 0; a < 12; a++) { var an = a / 12 * 6.283, r1 = ph * 70 * s, r2 = r1 + 10 * s; c.beginPath(); c.moveTo(fx + Math.cos(an) * r1, fy + Math.sin(an) * r1); c.lineTo(fx + Math.cos(an) * r2, fy + Math.sin(an) * r2); c.stroke(); }
    }
  }
  var FONT = '"Familjen Grotesk",system-ui,sans-serif', MONO = '"IBM Plex Mono",ui-monospace,monospace';
  function ridge(c, p, base, amp, col, f, seed) {
    c.fillStyle = col; c.beginPath(); c.moveTo(0, base + 2);
    for (var sx = 0; sx <= VW + 8; sx += 8) {
      var u = sx + camX * p;
      var y = base - amp * (0.55 + 0.3 * Math.sin(u * f + seed) + 0.15 * Math.sin(u * f * 2.7 + seed * 3));
      c.lineTo(sx, y);
    }
    c.lineTo(VW + 8, base + 2); c.closePath(); c.fill();
  }
  function prop(c, j, sx, gy, s) {
    var r = rnd(j);
    if (r < 0.45) { tree(c, sx, gy, s, 9 + rnd(j + 1) * 9); if (r < 0.2) tree(c, sx + 22 * s, gy, s, 8 + rnd(j + 2) * 6); }
    else if (r < 0.75) {
      var w = (26 + rnd(j + 3) * 20) * s, h = (16 + rnd(j + 4) * 12) * s;
      c.fillStyle = "#16245f"; c.fillRect(sx, gy - h, w, h);
      c.beginPath(); c.moveTo(sx - 3 * s, gy - h); c.lineTo(sx + w / 2, gy - h - 11 * s); c.lineTo(sx + w + 3 * s, gy - h); c.fill();
      if (rnd(j + 5) > 0.3) { c.fillStyle = GLOW + ".8)"; c.fillRect(sx + w * 0.3, gy - h * 0.6, 4 * s, 5 * s); }
    } else if (r < 0.85) {
      c.fillStyle = "#24367f"; c.fillRect(sx - 1.5 * s, gy - 90 * s, 3 * s, 90 * s);
      var an = tNow / 600 + j;
      c.strokeStyle = "#8ea8ff"; c.lineWidth = 2 * s;
      for (var b = 0; b < 3; b++) { var a = an + b * 2.094; c.beginPath(); c.moveTo(sx, gy - 90 * s); c.lineTo(sx + Math.cos(a) * 30 * s, gy - 90 * s + Math.sin(a) * 30 * s); c.stroke(); }
    }
  }
  function nearStation(u, p, span) { var k = Math.round(u / p / GAPX); return Math.abs(u / p - X(k)) < span ? k : -1; }
  function signAt(c, sx, top, s, k) {
    var w = 280 * s, h = 86 * s;
    c.fillStyle = "#8ea8ff"; c.fillRect(sx - w * 0.36, top + h, 4 * s, 70 * s); c.fillRect(sx + w * 0.36, top + h, 4 * s, 70 * s);
    c.fillStyle = "#f4f6ff"; c.beginPath(); if (c.roundRect) c.roundRect(sx - w / 2, top, w, h, 6 * s); else c.rect(sx - w / 2, top, w, h); c.fill();
    c.fillStyle = "#1e44d8"; c.fillRect(sx - w / 2, top + h - 22 * s, w, 22 * s);
    c.textAlign = "center"; c.textBaseline = "middle";
    c.fillStyle = "#2a50ea"; c.font = "500 " + (10 * s) + "px " + MONO; c.fillText(k ? "STOP " + two(k) : "STATION", sx, top + 14 * s);
    c.fillStyle = "#0a1640"; c.font = "700 " + (30 * s) + "px " + FONT; c.fillText(STOPS[k].name, sx, top + 39 * s);
    c.fillStyle = "#f4f6ff"; c.font = "500 " + (9.5 * s) + "px " + MONO;
    c.textAlign = "left"; if (k > 1) c.fillText("← " + STOPS[k - 1].name.toUpperCase(), sx - w / 2 + 10 * s, top + h - 11 * s);
    c.textAlign = "right"; c.fillText(k < LAST ? STOPS[k + 1].name.toUpperCase() + " →" : "LAST STOP", sx + w / 2 - 10 * s, top + h - 11 * s);
  }
  function draw() {
    var c = cx; if (!c || !VW) return;
    var w = VW, h = VH, hy = h * 0.58, s = clamp(h / 520, 0.55, 1.6);
    var sway = RM ? 0 : Math.sin(tNow / 90) * Math.min(Math.abs(spd), 70) * 0.025;
    c.save(); c.clearRect(0, 0, w, h); c.translate(0, sway);
    var g = c.createLinearGradient(0, 0, 0, hy); g.addColorStop(0, "#040817"); g.addColorStop(0.65, "#0f1f66"); g.addColorStop(1, "#2a4bd6");
    c.fillStyle = g; c.fillRect(0, -12, w, hy + 14);
    c.fillStyle = "#f4f6ff";
    for (var i = 0; i < 80; i++) { var sx0 = (((rnd(i) * w * 4 - camX * 0.004) % w) + w) % w; c.globalAlpha = 0.2 + rnd(i + 7) * 0.6; c.fillRect(sx0, rnd(i + 99) * hy * 0.7, 1.5, 1.5); }
    c.globalAlpha = 1;
    c.fillStyle = "rgba(244,246,255,.9)"; c.beginPath(); c.arc(w * 0.82 - camX * 0.0006 % w, hy * 0.22, 14 * s, 0, 6.3); c.fill();
    ridge(c, 0.03, hy, h * 0.2, "#111f5c", 0.0016, 1);
    ridge(c, 0.1, hy, h * 0.1, "#172a73", 0.0042, 2);
    // landmarks and countryside
    var P = 0.35, gy = hy + 6 * s, U0 = camX * P - w / 2;
    c.fillStyle = "#0a1647"; c.fillRect(0, hy, w, h - hy + 14);
    for (var k = 1; k <= LAST; k++) { var ux = X(k) * P; if (Math.abs(ux - (U0 + w / 2)) < w / 2 + 500 * s) STOPS[k].scene(c, ux - U0, gy, s); }
    var step = 150, j0 = Math.floor((U0 - 100) / step), j1 = Math.ceil((U0 + w + 100) / step);
    for (var j = j0; j <= j1; j++) { var u = j * step + rnd(j + 0.5) * 60; if (nearStation(u, P, 460 * s / P) >= 0) continue; prop(c, j, u - U0, gy, s); }
    // near field: fence and ground rushing past
    var nP = 0.75, fy = hy + (h - hy) * 0.38;
    c.fillStyle = "#081340"; c.fillRect(0, fy, w, h - fy + 14);
    c.strokeStyle = "rgba(142,168,255,.35)"; c.lineWidth = 1.2; c.beginPath(); c.moveTo(0, fy - 10 * s); c.lineTo(w, fy - 10 * s); c.stroke();
    c.fillStyle = "rgba(142,168,255,.4)";
    for (var q = Math.floor((camX * nP - w / 2) / 70); q * 70 < camX * nP + w / 2 + 70; q++) { var fx = q * 70 - (camX * nP - w / 2); c.fillRect(fx, fy - 16 * s, 2.4 * s + Math.abs(spd) * 0.03, 16 * s); }
    c.fillStyle = "rgba(142,168,255,.12)";
    for (var q2 = Math.floor((camX - w / 2) / 46); q2 * 46 < camX + w / 2 + 46; q2++) { var gx2 = q2 * 46 - (camX - w / 2); c.fillRect(gx2, h - 26 * s + (q2 % 3) * 6 * s, 14 * s + Math.abs(spd) * 0.7, 2 * s); }
    // platforms at stations
    for (var k2 = 0; k2 <= LAST; k2++) {
      var off = X(k2) - camX;
      if (Math.abs(off) > w / 2 + 1700) continue;
      var a0 = Math.max(0, off - 1500 + w / 2), a1 = Math.min(w, off + 1500 + w / 2);
      if (a1 <= a0) continue;
      var pt = h * 0.8;
      c.fillStyle = "#0a1640"; c.fillRect(a0, 0, a1 - a0, h * 0.09);
      for (var L = Math.ceil((camX - w / 2 - X(k2) + 1500) / 260); ; L++) {
        var lx = X(k2) - 1500 + L * 260 - camX + w / 2; if (lx > a1) break; if (lx < a0) continue;
        c.fillStyle = GLOW + ".95)"; c.fillRect(lx - 18 * s, h * 0.09, 36 * s, 3 * s);
        c.fillStyle = "rgba(255,226,150,.07)"; c.beginPath(); c.moveTo(lx - 18 * s, h * 0.09); c.lineTo(lx - 70 * s, pt); c.lineTo(lx + 70 * s, pt); c.lineTo(lx + 18 * s, h * 0.09); c.fill();
      }
      for (var pl = Math.ceil((camX - w / 2 - X(k2) + 1500) / 420); ; pl++) {
        var plx = X(k2) - 1500 + pl * 420 - camX + w / 2; if (plx > a1) break; if (plx < a0 - 20) continue;
        c.fillStyle = "#13215a"; c.fillRect(plx, h * 0.09, 14 * s, pt - h * 0.09);
      }
      c.fillStyle = "#c9cfe0"; c.fillRect(a0, pt, a1 - a0, h - pt + 14);
      c.fillStyle = "#f2c94c"; c.fillRect(a0, pt + 10 * s, a1 - a0, 4 * s);
      c.fillStyle = "#9aa3bd"; c.fillRect(a0, pt, a1 - a0, 3 * s);
      var sgx = off + w / 2; if (sgx > -200 && sgx < w + 200) signAt(c, sgx, pt - 160 * s, s, k2);
    }
    // overhead line poles zipping past
    var pp = 1.3, pS = 600;
    for (var m = Math.floor((camX * pp - w / 2) / pS); m * pS < camX * pp + w / 2 + pS; m++) {
      if (nearStation(m * pS, pp, 1750) >= 0) continue;
      var mx = m * pS - (camX * pp - w / 2), bw = 7 * s + Math.min(Math.abs(spd) * 0.25, 30);
      c.fillStyle = "rgba(5,10,34," + (Math.abs(spd) > 30 ? 0.75 : 1) + ")"; c.fillRect(mx, 0, bw, h);
      c.fillRect(mx - 26 * s, h * 0.1, 60 * s + bw, 4 * s);
    }
    c.strokeStyle = "rgba(5,10,34,.9)"; c.lineWidth = 1.5; c.beginPath(); c.moveTo(0, h * 0.06); c.lineTo(w, h * 0.06); c.moveTo(0, h * 0.11); c.lineTo(w, h * 0.115); c.stroke();
    c.restore();
  }
  function frame(ts) {
    if (!running) return;
    tNow = ts || Date.now();
    if (travel) {
      if (travel.t0 == null) travel.t0 = tNow;
      var t = (tNow - travel.t0) / 1000;
      camX = travel.from + travel.dir * trapPos(travel.p, t);
      var pr = clamp(t / travel.p.T, 0, 1), pi = d.getElementById("prog"); if (pi) pi.style.transform = "scaleX(" + pr.toFixed(3) + ")";
      if (t >= travel.p.T) { camX = X(travel.to); arrive(travel.to); }
    }
    spd = camX - lastCam; lastCam = camX;
    if (mode === "cabin") draw();
    raf(frame);
  }

  /* ---------- in and out ---------- */
  /* ---------- the 3D journey (falls back to the 2D ride above) ---------- */
  var T3URL = new URL("assets/train.js?v=12", location.href).href, t3stop = null, t3root = null;
  function webgl() { try { var c = document.createElement("canvas"); return !!(window.WebGLRenderingContext && (c.getContext("webgl2") || c.getContext("webgl"))); } catch (e) { return false; } }
  function prefetch3() { if (prefetch3.done || RM) return; prefetch3.done = true; var l = el("link"); l.rel = "modulepreload"; l.href = T3URL; document.head.appendChild(l); }
  $$("[data-doom]").forEach(function (a) { a.addEventListener("pointerenter", prefetch3); a.addEventListener("focus", prefetch3); });
  function enter3() {
    if (RM || !webgl()) return false;
    if (t3root) return true;
    t3root = el("div"); t3root.id = "t3"; t3root.tabIndex = -1; t3root.setAttribute("role", "region"); t3root.setAttribute("aria-label", "Bullet Train: a ride through my story");
    var load = el("div", "t3-load"); load.innerHTML = "<p>Opening the station</p>"; t3root.appendChild(load);
    body.appendChild(t3root); body.classList.add("riding3");
    if (location.hash.indexOf("#train") !== 0) { try { history.replaceState(null, "", "#train"); } catch (e) {} }
    var m = /shot=([^&]+)/.exec(location.hash);
    var root = t3root;
    import(T3URL).then(function (mod) {
      if (t3root !== root) return;
      t3stop = mod.start({
        root: root,
        stops: STOPS.map(function (s) { return { id: s.id, name: s.name, when: s.when || "", kick: s.kick || "", h: s.h || s.name, chips: s.chips || [], go: s.go || null }; }),
        onExit: exit3,
        onNavigate: function (href) { flood(function () { location.href = href; }); },
        debug: m ? decodeURIComponent(m[1]) : null
      });
      setTimeout(function () { load.classList.add("out"); setTimeout(function () { if (load.parentNode) load.parentNode.removeChild(load); }, 800); }, 250);
    }).catch(function (err) {
      if (window.console) console.warn("3D ride unavailable, using the 2D ride", err);
      if (t3root === root) { if (root.parentNode) root.parentNode.removeChild(root); t3root = null; body.classList.remove("riding3"); enter2(); }
    });
    return true;
  }
  function exit3() {
    flood(function () {
      if (t3stop) { try { t3stop(); } catch (e) {} } t3stop = null;
      if (t3root && t3root.parentNode) t3root.parentNode.removeChild(t3root); t3root = null;
      body.classList.remove("riding3");
      try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {}
      var b = $(".nav [data-doom]"); if (b) b.focus();
    });
  }
  function enter() { if (!enter3()) enter2(); }
  function enter2() {
    if (!built) buildRide();
    body.classList.add("riding");
    if (location.hash.indexOf("#train") !== 0) { try { history.replaceState(null, "", "#train"); } catch (e) {} }
    openHall();
    if (!running) { running = true; raf(frame); }
    setTimeout(function () { try { ride.focus({ preventScroll: true }); } catch (e) { ride.focus(); } }, 30);
  }
  function exitRide() {
    flood(function () {
      running = false; clearLater(); clearInterval(clockT); travel = null; mode = "";
      body.classList.remove("riding");
      try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {}
      var b = $(".nav [data-doom]"); if (b) b.focus();
    });
  }
  window.World = { enter: enter, exit: exitRide };

  if (location.hash.indexOf("#train") === 0 || location.hash === "#doom") {
    // arrive still covered in blue from the other page, then drain into the station
    if (RM) { html.classList.remove("arriving"); enter(); }
    else { flood(function () { html.classList.remove("arriving"); enter(); }, null, true); }
  }
})();
