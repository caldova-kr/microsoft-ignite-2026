/* Home concept "노선도" (one of the home views; ?concept=metro shows it directly) — the pillars as a transit map.
   Pattern: the schematic metro map (Harry Beck's London Underground diagram): octilinear lines, stations
   evenly spaced along each line, an interchange where the lines meet. Here the keynote is the interchange,
   the three pillars are lines leaving it, their stories are the stations, and infrastructure is the circle
   line around the interchange. The pillar blocks sit in a sheet beside the pinned map, read by scrolling
   (as on the drawing): as each section reaches the top of the sheet a train runs down its line and the map
   moves to it. Pressing a line or a station scrolls the sheet there. */
(function () {
  "use strict";

  var HOME = window.IgniteHome;
  if (!HOME) return;

  var W = 1200, H = 800;
  var BOX = { x: 506, y: 366, w: 188, h: 68 };
  // Each line: waypoints from the interchange out (octilinear), the stretch its stations sit on (run), which
  // side the first station's name hangs on (1 below, -1 above; the next ones alternate), and where the line's
  // name sits by the terminus, which turns off the stretch so the names have both sides of it.
  var LINES = {
    ambition: { pts: [[578, 400], [578, 244], [482, 148], [110, 148], [110, 290]], run: 2, side: 1, end: { x: 80, y: 340, anchor: "start" } },
    intelligence: { pts: [[622, 400], [622, 244], [718, 148], [1090, 148], [1090, 290]], run: 2, side: 1, end: { x: 1120, y: 340, anchor: "end" } },
    trust: { pts: [[600, 400], [600, 560], [712, 672], [1096, 672], [1096, 540]], run: 2, side: 1, end: { x: 1120, y: 476, anchor: "end" } }
  };
  var LOOP = { x0: 426, y0: 300, x1: 774, y1: 500, r: 64 };
  var LOOP_SLOTS = [
    { x: 426, y: 400, lx: 408, ly: 400, anchor: "end" },
    { x: 774, y: 400, lx: 792, ly: 400, anchor: "start" },
    { x: 510, y: 500, lx: 510, ly: 530, anchor: "middle" },
    { x: 690, y: 500, lx: 690, ly: 530, anchor: "middle" }
  ];
  var LH = 16;  // label line height

  function toward(a, b, r) {
    var dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy), t = Math.min(r, len / 2) / len;
    return [a[0] + dx * t, a[1] + dy * t];
  }

  // A polyline with rounded bends.
  function roundPath(pts, r) {
    var d = "M " + pts[0].join(" ");
    for (var i = 1; i < pts.length - 1; i++) {
      var a = toward(pts[i], pts[i - 1], r), b = toward(pts[i], pts[i + 1], r);
      d += " L " + a.join(" ") + " Q " + pts[i].join(" ") + " " + b.join(" ");
    }
    return d + " L " + pts[pts.length - 1].join(" ");
  }

  function loopPath() {
    var L = LOOP, r = L.r, arc = " A " + r + " " + r + " 0 0 1 ";
    return "M " + (L.x0 + r) + " " + L.y0 + " H " + (L.x1 - r) + arc + L.x1 + " " + (L.y0 + r) +
      " V " + (L.y1 - r) + arc + (L.x1 - r) + " " + L.y1 + " H " + (L.x0 + r) + arc + L.x0 + " " + (L.y1 - r) +
      " V " + (L.y0 + r) + arc + (L.x0 + r) + " " + L.y0;
  }

  function build(bp, kit) {
    var el = kit.el, svg = kit.svg, round = kit.round;
    var pillars = kit.readPillars(bp);
    if (!pillars) return null;
    var byKey = {};
    pillars.forEach(function (p) { byKey[p.key] = p; });
    var st = { bp: bp, open: null, groups: {}, lines: {}, raf: 0, timers: [] };

    function lines(parent, x, y, rows, anchor, cls) {
      var t = svg("text", { x: x, y: y, "text-anchor": anchor, "class": cls }, parent);
      rows.forEach(function (row, i) { svg("tspan", { x: x, dy: i ? LH : 0 }, t).textContent = row; });
      return t;
    }

    function button(node, label, extra) {
      node.setAttribute("role", "button");
      node.setAttribute("tabindex", "0");
      node.setAttribute("aria-label", label);
      Object.keys(extra || {}).forEach(function (k) { node.setAttribute(k, extra[k]); });
      return node;
    }

    function station(g, p, i, x, y, label) {
      var story = p.stories[i];
      var s = button(svg("g", { "class": "dg-mt-st", "data-key": p.key, "data-i": i }, g),
        p.name + " 역 " + (i + 1) + " — " + story.title, { "aria-controls": p.block.id });
      s.style.setProperty("--i", i);
      svg("title", {}, s).textContent = story.title;
      svg("circle", { cx: x, cy: y, r: 13 }, s);
      svg("text", { x: x, y: y, dy: "0.36em", "class": "dg-mt-st-n" }, s).textContent = String(i + 1);
      label.classList.add("dg-mt-label");
      s.appendChild(label);
      story.station = s;
      return s;
    }

    function terminus(g, p, x, y, end) {
      var t = button(svg("g", { "class": "dg-mt-end", "data-key": p.key }, g),
        p.num + " " + p.name + " — " + p.title + " 보기", { "aria-controls": p.block.id });
      svg("circle", { cx: x, cy: y, r: 21, "class": "dg-mt-badge" }, t);
      svg("text", { x: x, y: y, dy: "0.36em", "class": "dg-mt-badge-n" }, t).textContent = p.num;
      svg("text", { x: end.x, y: end.y, "text-anchor": end.anchor, "class": "dg-mt-end-k" }, t).textContent =
        p.name + (p.stories.length ? "  ·  역 " + p.stories.length : "");
      svg("text", { x: end.x, y: end.y + 24, "text-anchor": end.anchor, "class": "dg-mt-end-t" }, t).textContent = p.title;
      return t;
    }

    bp.classList.add("dg-blueprint--live", "dg-blueprint--concept", "dg-concept--metro");
    var stage = el("div", "dg-bp-stage dg-mt-stage", bp);
    var plane = el("div", "dg-bp-plane", stage);
    var s = svg("svg", { viewBox: "0 0 " + W + " " + H, "class": "dg-mt-svg", role: "group", "aria-label": "Ignite 2026 노선도" });
    plane.appendChild(s);

    // the circle line first, so the three lines run over it
    var infra = byKey.infra;
    if (infra) {
      var g = svg("g", { "class": "dg-mt-g dg-pillar--infra", "data-key": "infra" }, s);
      svg("path", { d: loopPath(), "class": "dg-mt-hit", "data-key": "infra" }, g);
      var loop = svg("path", { d: loopPath(), "class": "dg-mt-line dg-mt-line--loop", pathLength: 1 }, g);
      svg("path", { d: loopPath(), "class": "dg-mt-loop-core" }, g);
      st.lines.infra = loop;
      st.groups.infra = g;
      infra.stories.slice(0, LOOP_SLOTS.length).forEach(function (story, i) {
        var slot = LOOP_SLOTS[i];
        var rows = kit.wrap(story.title, slot.anchor === "middle" ? 9 : 10, 3);
        var ly = slot.anchor === "middle" ? slot.ly : slot.ly - ((rows.length - 1) * LH) / 2 + 5;
        station(g, infra, i, slot.x, slot.y, lines(s, slot.lx, ly, rows, slot.anchor, ""));
      });
      // the circle line's name, by its bottom-left bend
      var badge = { x: LOOP.x0 + LOOP.r * (1 - Math.SQRT1_2), y: LOOP.y1 - LOOP.r * (1 - Math.SQRT1_2) };
      terminus(g, infra, round(badge.x), round(badge.y), { x: 412, y: 556, anchor: "end" });
    }

    Object.keys(LINES).forEach(function (key) {
      var p = byKey[key];
      if (!p) return;
      var L = LINES[key];
      var g = svg("g", { "class": "dg-mt-g dg-pillar--" + key, "data-key": key }, s);
      var d = roundPath(L.pts, 44);
      svg("path", { d: d, "class": "dg-mt-hit", "data-key": key }, g);
      st.lines[key] = svg("path", { d: d, "class": "dg-mt-line", pathLength: 1 }, g);
      st.groups[key] = g;
      // stations evenly along the stretch, from the interchange side out; names alternate below and above
      var a = L.pts[L.run], b = L.pts[L.run + 1], last = L.pts[L.pts.length - 1];
      var len = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / len, uy = (b[1] - a[1]) / len;
      var from = 40, to = len - 60, n = p.stories.length, gap = (to - from) / Math.max(n, 1);
      var chars = Math.max(5, Math.floor((2 * gap - 14) / 13.5));
      p.stories.forEach(function (story, i) {
        var at = from + gap * (i + 0.5), x = round(a[0] + ux * at), y = round(a[1] + uy * at);
        var side = i % 2 ? -L.side : L.side;
        var rows = kit.wrap(story.title, chars, 4);
        var ly = side > 0 ? y + 34 : y - 26 - (rows.length - 1) * LH;
        station(g, p, i, x, y, lines(s, x, ly, rows, "middle", ""));
      });
      terminus(g, p, last[0], last[1], L.end);
    });

    // the interchange: the keynote
    var core = byKey.core;
    var hub = button(svg("g", { "class": "dg-mt-core", "data-core": "1" }, s),
      core ? core.title + " 펼치기" : "노선도 전체 보기", core ? { "aria-controls": core.block.id } : {});
    svg("rect", { x: BOX.x, y: BOX.y, width: BOX.w, height: BOX.h, rx: BOX.h / 2 }, hub);
    svg("text", { x: BOX.x + BOX.w / 2, y: BOX.y + 31, "class": "dg-mt-core-k" }, hub).textContent = "IGNITE 2026";
    svg("text", { x: BOX.x + BOX.w / 2, y: BOX.y + 50, "class": "dg-mt-core-s" }, hub).textContent = "환승역 · FRONTIER ECOSYSTEM";
    st.hub = hub;

    var train = svg("circle", { r: 8, "class": "dg-mt-train" }, s);

    // legend: the line index you'd find in a station
    var legend = el("div", "dg-mt-legend", stage);
    legend.setAttribute("aria-hidden", "true");
    el("b", "dg-mt-legend-title", legend, "IGNITE 2026 노선도");
    pillars.forEach(function (p) {
      if (p.key === "core") return;
      var row = el("span", "dg-mt-legend-row dg-pillar--" + p.key, legend);
      el("i", p.key === "infra" ? "is-loop" : "", row);
      el("span", "", row, p.num + "  " + p.name);
    });
    var sym = el("span", "dg-mt-legend-sym", legend);
    el("i", "is-station", sym);
    el("span", "", sym, "역 — 세션에서 나온 이야기");
    var sym2 = el("span", "dg-mt-legend-sym", legend);
    el("i", "is-hub", sym2);
    el("span", "", sym2, "환승역 — 키노트");


    /* ── behaviour ─────────────────────────────────────────────────── */

    function reduced() { return matchMedia(kit.REDUCED).matches; }

    function emphasise(key) {
      Object.keys(st.groups).forEach(function (k) {
        st.groups[k].classList.toggle("is-dim", !!key && key !== "core" && k !== key);
        st.groups[k].classList.toggle("is-on", !!key && k === key);
      });
      hub.classList.toggle("is-on", key === "core");
    }

    // Wide: move the map so the open line sits in the part of the stage the sheet leaves free.
    function camera() {
      var key = st.open, node = key === "core" ? hub : st.groups[key];
      if (!key || !node || !matchMedia(kit.WIDE).matches) { plane.style.transform = ""; return; }
      var b = node.getBBox(), pad = 40;
      var bw = b.width + pad * 2, bh = b.height + pad * 2;
      var k = kit.clamp(Math.min(620 / bw, 720 / bh), 0.9, 1.6);
      var tx = 330 - k * (b.x + b.width / 2), ty = 400 - k * (b.y + b.height / 2);
      plane.style.transform = "translate(" + round(tx / W * 100) + "%, " + round(ty / H * 100) + "%) scale(" + round(k) + ")";
    }

    function stopTrain() {
      cancelAnimationFrame(st.raf);
      clearTimeout(st.trainEnd);
      train.classList.remove("is-running");
    }

    function runTrain(key) {
      stopTrain();
      var line = st.lines[key];
      if (!line || reduced()) return;
      var len = line.getTotalLength(), t0 = performance.now(), dur = key === "infra" ? 2400 : 1700;
      train.classList.add("is-running");
      (function step(now) {
        var t = Math.min(1, (now - t0) / dur), p = line.getPointAtLength(kit.ease(t) * len);
        train.setAttribute("cx", round(p.x));
        train.setAttribute("cy", round(p.y));
        if (t < 1) st.raf = requestAnimationFrame(step);
        else st.trainEnd = setTimeout(stopTrain, 500);
      })(t0);
    }

    function open(key) {
      var p = byKey[key];
      if (!p) return;
      var was = st.open;
      st.open = key;
      bp.classList.add("is-open");
      bp.dataset.open = key;
      pillars.forEach(function (q) { q.block.classList.toggle("is-current", q === p); });
      emphasise(key);
      camera();
      if (was !== key) runTrain(key);
    }

    function close() {
      st.open = null;
      bp.classList.remove("is-open");
      delete bp.dataset.open;
      pillars.forEach(function (q) { q.block.classList.remove("is-current"); });
      emphasise(null);
      camera();
      stopTrain();
    }

    function hot(story, on) {
      story.li.classList.toggle("is-hot", on);
      if (story.station) story.station.classList.toggle("is-hot", on);
    }

    // A press goes to that step: the interchange to the keynote card, a line to its card, a station to its story.
    function activate(n, keyboard) {
      var key = n.dataset.core ? "core" : n.dataset.key, p = byKey[key];
      if (!p) return;
      var story = n.dataset.i != null ? p.stories[Number(n.dataset.i)] : null;
      st.panel.go(key, story ? story.li : null);
      if (story) kit.pick(story.li, false);
      if (keyboard) kit.focusOn(story ? story.li : p.block.querySelector("h2, h3"));
    }

    var PRESS = ".dg-mt-st, .dg-mt-end, .dg-mt-core, .dg-mt-hit, .dg-mt-label";
    function pressed(e) {
      var n = e.target.closest(PRESS);
      if (n && n.classList.contains("dg-mt-label")) n = n.closest(".dg-mt-st");
      return n;
    }
    stage.addEventListener("click", function (e) {
      var n = pressed(e);
      if (n) activate(n, false);
    });
    stage.addEventListener("keydown", function (e) {
      if (e.key !== "Enter" && e.key !== " ") return;
      var n = pressed(e);
      if (!n) return;
      e.preventDefault();
      activate(n, true);
    });
    stage.addEventListener("mouseover", function (e) {
      var n = e.target.closest(".dg-mt-st");
      pillars.forEach(function (p) { p.stories.forEach(function (x) { hot(x, !!n && x.station === n); }); });
    });
    stage.addEventListener("mouseleave", function () {
      pillars.forEach(function (p) { p.stories.forEach(function (x) { hot(x, false); }); });
    });
    pillars.forEach(function (p) {
      p.stories.forEach(function (x) {
        x.li.addEventListener("mouseenter", function () { hot(x, true); });
        x.li.addEventListener("mouseleave", function () { hot(x, false); });
      });
    });
    st.panel = kit.panelSteps(bp, stage, pillars, function (key) {
      if (key) open(key); else close();
    });

    // Draw the lines out of the interchange the first time the map is on screen.
    if (!reduced() && "IntersectionObserver" in window) {
      bp.classList.add("dg-mt-anim");
      st.io = new IntersectionObserver(function (entries) {
        if (!entries.some(function (e) { return e.isIntersecting; })) return;
        st.io.disconnect();
        st.introRaf = requestAnimationFrame(function () {
          if (reduced()) { bp.classList.remove("dg-mt-anim"); return; }
          bp.classList.add("is-drawn");
          st.timers.push(setTimeout(function () { bp.classList.remove("dg-mt-anim", "is-drawn"); }, 2200));
        });
      }, { threshold: 0.2 });
      st.io.observe(stage);
    }

    // Narrow: the map shrinks a lot, so stations and line badges grow (names give way to numbers in CSS).
    function fit() {
      var wide = matchMedia(kit.WIDE).matches;
      stage.querySelectorAll(".dg-mt-st circle").forEach(function (c) { c.setAttribute("r", wide ? 13 : 24); });
      stage.querySelectorAll(".dg-mt-badge").forEach(function (c) { c.setAttribute("r", wide ? 21 : 32); });
      camera();
    }
    var mq = matchMedia(kit.WIDE);
    if (mq.addEventListener) mq.addEventListener("change", fit);
    fit();

    // "reduce motion" switched on while here: no train, no drawing in
    var rm = matchMedia(kit.REDUCED);
    function still() {
      if (!rm.matches) return;
      stopTrain();
      if (st.io) st.io.disconnect();
      bp.classList.remove("dg-mt-anim", "is-drawn");
    }
    if (rm.addEventListener) rm.addEventListener("change", still);

    return {
      bp: bp,
      reveal: function (target) { return st.panel.reveal(target); },
      dispose: function () {
        stopTrain();
        cancelAnimationFrame(st.introRaf);
        st.panel.dispose();
        if (st.io) st.io.disconnect();
        st.timers.forEach(clearTimeout);
        if (mq.removeEventListener) mq.removeEventListener("change", fit);
        if (rm.removeEventListener) rm.removeEventListener("change", still);
      }
    };
  }

  HOME.concepts.metro = build;
})();
