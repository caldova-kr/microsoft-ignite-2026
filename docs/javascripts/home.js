/* Home (docs/index.md) — one of four views per visit (see "views" below). This file also draws the first,
   the blueprint: a zoomable sunburst (the D3 pattern: d3-hierarchy partition + d3-shape arc, re-rooted on
   a step) with a sheet docked beside it — "overview first, zoom and filter, then details on demand".

   The pillar blocks in the markdown stay the content. This script reads them as MkDocs rendered them — kicker, title and the
   stories (li > strong) — into a tree: the keynote frame at the centre, the three pillars around it, their
   stories on the outer ring, and infrastructure as the band around the centre. The blocks go into the sheet,
   which is read by scrolling (panelSteps): the drawing stays pinned and re-roots on the section at the top of
   the sheet; pressing a pillar or a story scrolls the sheet there. D3 comes from docs/javascripts/vendor/
   (d3.min.js, the numbers page's bundle; ISC, see LICENSE-d3) and is loaded only when this view is shown.
   Without JS, or if D3 can't be loaded, the blocks read top to bottom as before. */
(function () {
  "use strict";

  var NS = "http://www.w3.org/2000/svg";
  var W = 1200, H = 800, CX = 600, CY = 400;
  var CORE_R = 76, BAND_IN = 84, BAND_OUT = 106;
  // Ring radii by depth, in re-rooted units (1 = inner ring, 2 = outer ring): where each ring starts and ends.
  var START = [0, 116, 258, 400];
  var END = [0, 110, 252, 344];
  var OFFSET = -Math.PI / 3;  // the first pillar (Human ambition) on top
  var FAR = 384;              // dimension lines and ticks just outside the outer ring
  var DURATION = 750;
  var D3_FILE = "d3.min.js";  // the D3 v7 bundle in docs/javascripts/vendor/ (shared with the numbers page)
  var WIDE = "(min-width: 56em)";  // same breakpoint as home.css: the sheet sits over the drawing
  var REDUCED = "(prefers-reduced-motion: reduce)";
  var TAU = 2 * Math.PI;

  var d3Request = null;
  var live = null;
  var uid = 0;

  /* ── small helpers ───────────────────────────────────────────────── */

  function svg(tag, attrs, parent) {
    var n = document.createElementNS(NS, tag);
    Object.keys(attrs || {}).forEach(function (k) { n.setAttribute(k, attrs[k]); });
    if (parent) parent.appendChild(n);
    return n;
  }

  function el(tag, cls, parent, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    if (parent) parent.appendChild(n);
    return n;
  }

  function round(n) { return Math.round(n * 100) / 100; }
  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
  function ease(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }  // cubic in-out

  // Piecewise-linear through the ring table, so a tweened depth between two rings lands between them.
  function ring(table, y) {
    var i = clamp(Math.floor(y), 0, table.length - 2);
    return table[i] + (y - i) * (table[i + 1] - table[i]);
  }

  // Angle 0 at twelve o'clock, clockwise — the convention d3.arc uses.
  function point(a, r) { return { x: CX + r * Math.sin(a), y: CY - r * Math.cos(a) }; }

  function headingText(h) { return h ? h.textContent.replace(/¶\s*$/, "").trim() : ""; }

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      var s = document.createElement("script");
      s.src = src;
      s.onload = resolve;
      s.onerror = function () { reject(new Error(src)); };
      document.head.appendChild(s);
    });
  }

  function loadD3(base) {
    var d3 = window.d3;
    if (d3 && d3.partition && d3.arc && d3.timer) return Promise.resolve(d3);
    if (!d3Request) {
      d3Request = loadScript(new URL(D3_FILE, base).href).then(function () { return window.d3; });
      d3Request.catch(function () { d3Request = null; });
    }
    return d3Request;
  }

  // Break a headline into short lines on spaces (Korean keeps its spaces), at most `lines` lines.
  // A one-letter word ("Copilot 이", "PostgreSQL 은") stays with the word before it.
  function wrap(text, width, lines) {
    var words = [];
    text.split(/\s+/).forEach(function (w) {
      if (w.length === 1 && words.length) words[words.length - 1] += " " + w; else words.push(w);
    });
    var out = [], cur = "";
    words.forEach(function (w) {
      if (cur && (cur + " " + w).length > width) { out.push(cur); cur = w; } else cur = cur ? cur + " " + w : w;
    });
    if (cur) out.push(cur);
    if (out.length > lines) {
      out = out.slice(0, lines);
      out[lines - 1] = out[lines - 1].replace(/.?$/, "…");
    }
    return out;
  }

  /* ── the content ─────────────────────────────────────────────────── */

  function readPillar(block) {
    var m = /dg-pillar--(\w+)/.exec(block.className);
    var kicker = block.querySelector(".dg-pillar-kicker");
    var parts = (kicker ? kicker.textContent : "").split("·").map(function (s) { return s.trim(); });
    return {
      key: m ? m[1] : "",
      block: block,
      num: parts[0] || "",
      name: parts[1] || parts[0] || "",
      title: headingText(block.querySelector("h2, h3")),
      stories: Array.prototype.map.call(block.querySelectorAll(".dg-pillar-story li"), function (li) {
        var s = li.querySelector("strong");
        return { li: li, title: (s ? s.textContent : li.textContent).trim() };
      })
    };
  }

  // centre → pillars (equal share each) → stories. Infrastructure is a child too, with a share too small
  // to see: it is drawn as the band around the centre, and only fans out when it is the root.
  function tree(d3, pillars) {
    var children = pillars.filter(function (p) { return p.key !== "core"; }).map(function (p) {
      var share = p.key === "infra" ? 1e-6 : 1;
      var n = p.stories.length;
      return {
        pillar: p,
        value: n ? 0 : share,
        children: p.stories.map(function (s, i) { return { pillar: p, story: s, i: i, value: share / n }; })
      };
    });
    // keep infrastructure last, so it sits (unseen) just before the first pillar
    children.sort(function (a, b) { return (a.pillar.key === "infra") - (b.pillar.key === "infra"); });
    var root = d3.hierarchy({ children: children }).sum(function (d) { return d.value || 0; });
    return d3.partition().size([TAU, 3])(root);
  }

  /* ── re-rooting (the zoomable sunburst) ──────────────────────────── */

  function target(d, p) {
    var span = p.x1 - p.x0;
    return {
      x0: clamp((d.x0 - p.x0) / span, 0, 1) * TAU,
      x1: clamp((d.x1 - p.x0) / span, 0, 1) * TAU,
      y0: Math.max(0, d.y0 - p.depth),
      y1: Math.max(0, d.y1 - p.depth)
    };
  }

  function shown(c) { return c.x1 - c.x0 > 1e-3 && c.y1 <= 3.001 && c.y0 >= 0.5; }

  // Fade a ring in as it moves out of the centre, rather than popping.
  function opacity(c) { return shown(c) ? clamp((c.y0 - 0.5) * 2, 0, 1) : 0; }

  /* ── the drawing ─────────────────────────────────────────────────── */

  function frame(s) {
    var g = svg("g", { "class": "dg-bp-frame" }, s);
    svg("rect", { x: 12, y: 12, width: W - 24, height: H - 24 }, g);
    svg("rect", { x: 34, y: 34, width: W - 68, height: H - 68 }, g);
    for (var i = 0; i < 6; i++) {
      var x = 100 + i * 200, col = String.fromCharCode(65 + i);
      svg("text", { x: x, y: 27 }, g).textContent = col;
      svg("text", { x: x, y: H - 18 }, g).textContent = col;
      if (i) {
        svg("line", { x1: i * 200, y1: 12, x2: i * 200, y2: 34 }, g);
        svg("line", { x1: i * 200, y1: H - 34, x2: i * 200, y2: H - 12 }, g);
      }
    }
    for (var j = 0; j < 4; j++) {
      var y = 100 + j * 200;
      svg("text", { x: 23, y: y + 4 }, g).textContent = String(j + 1);
      svg("text", { x: W - 23, y: y + 4 }, g).textContent = String(j + 1);
      if (j) {
        svg("line", { x1: 12, y1: j * 200, x2: 34, y2: j * 200 }, g);
        svg("line", { x1: W - 34, y1: j * 200, x2: W - 12, y2: j * 200 }, g);
      }
    }
  }

  // Construction lines: the reach of the rings, and a dimension line out along the middle of each pillar.
  function construction(s, root) {
    var g = svg("g", { "class": "dg-bp-range" }, s);
    svg("circle", { cx: CX, cy: CY, r: FAR }, g);
    svg("line", { x1: CX - FAR - 20, y1: CY, x2: CX + FAR + 20, y2: CY }, g);
    svg("line", { x1: CX, y1: CY - FAR - 6, x2: CX, y2: CY + FAR + 6 }, g);
    var axes = svg("g", { "class": "dg-bp-axes" }, s);
    root.children.forEach(function (d) {
      if (d.x1 - d.x0 < 1e-3) return;
      var a = (d.x0 + d.x1) / 2 + OFFSET;
      var p0 = point(a, END[3] + 8), p1 = point(a, FAR + 2);
      var gk = svg("g", { "class": "dg-pillar--" + d.data.pillar.key, "data-key": d.data.pillar.key }, axes);
      svg("line", { x1: round(p0.x), y1: round(p0.y), x2: round(p1.x), y2: round(p1.y) }, gk);
      svg("circle", { cx: round(p1.x), cy: round(p1.y), r: 4 }, gk);
      // ticks along the outer edge, every 6°
      for (var t = d.x0 + 0.05; t < d.x1 - 0.02; t += TAU / 60) {
        var q0 = point(t + OFFSET, END[3] + 6), q1 = point(t + OFFSET, END[3] + 12);
        svg("line", { x1: round(q0.x), y1: round(q0.y), x2: round(q1.x), y2: round(q1.y), "class": "dg-bp-tick" }, gk);
      }
    });
  }

  function drawing(state) {
    var id = "dg-bp-" + (++uid);
    state.id = id;
    var s = svg("svg", { viewBox: "0 0 " + W + " " + H, "class": "dg-bp-svg", role: "group", "aria-label": "Ignite 2026 한눈에 — 도면" });
    var defs = svg("defs", {}, s);
    var hatch = svg("pattern", { id: id + "-hatch", width: 7, height: 7, patternUnits: "userSpaceOnUse", patternTransform: "rotate(45)" }, defs);
    svg("line", { x1: 0, y1: 0, x2: 0, y2: 7, "class": "dg-bp-hatch" }, hatch);
    var mid = (BAND_IN + BAND_OUT) / 2;
    svg("path", { id: id + "-band", d: "M " + (CX - mid) + " " + CY + " a " + mid + " " + mid + " 0 1 1 " + 2 * mid + " 0 a " + mid + " " + mid + " 0 1 1 " + -2 * mid + " 0" }, defs);
    state.defs = defs;

    frame(s);
    construction(s, state.root);

    // the rings
    var arcsWrap = svg("g", { "class": "dg-sb-arcs" }, s);  // the draw-in animates this; d3.arc draws around (0, 0)
    state.arcsG = svg("g", { transform: "translate(" + CX + "," + CY + ")" }, arcsWrap);
    state.nodes.forEach(function (d, i) {
      var p = d.data.pillar;
      var path = svg("path", {
        "class": "dg-sb-arc dg-pillar--" + p.key + (d.data.story ? " dg-sb-arc--story" : " dg-sb-arc--pillar"),
        "data-node": i,
        "data-key": p.key,
        role: "button",
        "aria-controls": p.block.id,
        "aria-label": d.data.story
          ? p.name + " 이야기 " + (d.data.i + 1) + " — " + d.data.story.title
          : p.num + " " + p.name + " — " + p.title + " 펼치기"
      }, state.arcsG);
      d.path = path;
      if (d.data.story) d.data.story.arc = path;
    });
    state.labelsG = svg("g", { "class": "dg-sb-labels", "aria-hidden": "true" }, s);

    // infrastructure: the band everything stands on
    var infra = state.byKey.infra;
    if (infra) {
      var band = svg("g", {
        "class": "dg-sb-band dg-pillar--infra", "data-key": "infra", "data-band": "1", role: "button", tabindex: 0,
        "aria-controls": infra.block.id, "aria-label": infra.num + " " + infra.name + " — " + infra.title + " 펼치기"
      }, s);
      svg("circle", { cx: CX, cy: CY, r: mid, "class": "dg-sb-band-fill", stroke: "url(#" + id + "-hatch)", "stroke-width": BAND_OUT - BAND_IN }, band);
      svg("circle", { cx: CX, cy: CY, r: BAND_IN, "class": "dg-sb-band-edge" }, band);
      svg("circle", { cx: CX, cy: CY, r: BAND_OUT, "class": "dg-sb-band-edge" }, band);
      var spin = svg("g", { "class": "dg-bp-spin" }, band);
      var text = svg("text", { "class": "dg-sb-band-text", dy: 3.5 }, spin);
      var tp = svg("textPath", { href: "#" + id + "-band", textLength: round(TAU * mid - 4), lengthAdjust: "spacing" }, text);
      tp.textContent = new Array(4).join(infra.name + " · " + infra.num + " · ");
      state.band = band;
    }

    // the centre
    var core = state.byKey.core;
    var hub = svg("g", {
      "class": "dg-sb-core dg-pillar--core", "data-key": "core", "data-core": "1", role: "button", tabindex: 0,
      "aria-label": core ? core.title + " 펼치기" : "도면 전체 보기"
    }, s);
    if (core) hub.setAttribute("aria-controls", core.block.id);
    svg("circle", { cx: CX, cy: CY, r: CORE_R + 10, "class": "dg-bp-orbit" }, hub);
    svg("circle", { cx: CX, cy: CY, r: CORE_R, "class": "dg-sb-core-disc" }, hub);
    state.coreText = svg("text", { x: CX, y: CY, "class": "dg-sb-core-text", "aria-hidden": "true" }, hub);
    state.hub = hub;
    return s;
  }

  function arcPath(state) {
    var d3 = state.d3;
    return d3.arc()
      .startAngle(function (c) { return c.x0 + OFFSET; })
      .endAngle(function (c) { return c.x1 + OFFSET; })
      .padAngle(function (c) { return Math.min((c.x1 - c.x0) / 2, 0.008); })
      .padRadius(220)
      .cornerRadius(3)
      .innerRadius(function (c) { return ring(START, c.y0); })
      .outerRadius(function (c) { return Math.max(ring(START, c.y0), ring(END, c.y1)); });
  }

  function paint(state) {
    state.nodes.forEach(function (d) {
      var c = d.cur, o = opacity(c);
      if (o <= 0) {
        d.path.setAttribute("d", "");
        d.path.style.opacity = 0;
        d.path.removeAttribute("tabindex");
        d.path.setAttribute("aria-hidden", "true");
        return;
      }
      d.path.setAttribute("d", state.arc(c));
      d.path.style.opacity = o;
      d.path.setAttribute("tabindex", "0");
      d.path.removeAttribute("aria-hidden");
    });
  }

  // A curved line of text along a ring, kept upright on the lower half.
  function curved(state, g, c, r, cls, text) {
    var a0 = c.x0 + OFFSET, a1 = c.x1 + OFFSET, m = (a0 + a1) / 2;
    var flip = Math.cos(m) < 0;
    var p0 = point(flip ? a1 : a0, r), p1 = point(flip ? a0 : a1, r);
    var large = a1 - a0 > Math.PI ? 1 : 0;
    var pid = state.id + "-l" + (++uid);
    svg("path", { id: pid, d: "M " + round(p0.x) + " " + round(p0.y) + " A " + r + " " + r + " 0 " + large + " " + (flip ? 0 : 1) + " " + round(p1.x) + " " + round(p1.y) }, state.labelDefs);
    var t = svg("text", { "class": cls, dy: "0.35em" }, g);
    var tp = svg("textPath", { href: "#" + pid, startOffset: "50%" }, t);
    tp.textContent = text;
    return flip;
  }

  function labels(state) {
    state.labelsG.textContent = "";
    if (state.labelDefs) state.labelDefs.remove();
    state.labelDefs = svg("g", {}, state.defs);
    state.nodes.forEach(function (d) {
      var c = d.cur;
      if (!shown(c)) return;
      if (c.y0 > 1.5) {
        // outer ring (the overview): just the story's number
        var m = (c.x0 + c.x1) / 2 + OFFSET, pt = point(m, (START[2] + END[3]) / 2);
        var n = svg("text", { x: round(pt.x), y: round(pt.y), dy: "0.35em", "class": "dg-sb-num dg-pillar--" + d.data.pillar.key, "data-key": d.data.pillar.key }, state.labelsG);
        n.textContent = String(d.data.i + 1);
        return;
      }
      var g = svg("g", { "class": "dg-pillar--" + d.data.pillar.key, "data-key": d.data.pillar.key }, state.labelsG);
      if (d.data.story) {
        // a story on the inner ring (its pillar is the root): number and headline at the middle of the arc
        var mid = (c.x0 + c.x1) / 2 + OFFSET, at = point(mid, (START[1] + END[2]) / 2 - 6);
        var span = (c.x1 - c.x0) * 184;  // arc length at the label's radius
        var widths = matchMedia(WIDE).matches ? [12, 10, 7] : [10, 8, 6];  // narrow: bigger letters (home.css)
        var lines = wrap(d.data.story.title, span > 330 ? widths[0] : span > 240 ? widths[1] : widths[2], 3);
        var t = svg("text", { x: round(at.x), y: round(at.y - (lines.length * 17) / 2), "class": "dg-sb-story" }, g);
        var num = svg("tspan", { x: round(at.x), dy: "0", "class": "dg-sb-story-n" }, t);
        num.textContent = String(d.data.i + 1);
        lines.forEach(function (line) {
          svg("tspan", { x: round(at.x), dy: "1.35em" }, t).textContent = line;
        });
        return;
      }
      // a pillar on the inner ring: name · title · how many stories, along the arc
      var p = d.data.pillar, rows = [
        [226, "dg-sb-k", p.num + " · " + p.name],
        [186, "dg-sb-t", p.title],
        [148, "dg-sb-n", p.stories.length ? "이야기 " + p.stories.length + " →" : "→"]
      ];
      // on the lower half the text is turned over, so read the rows from the inside out
      var flip = Math.cos((c.x0 + c.x1) / 2 + OFFSET) < 0;
      rows.forEach(function (row, i) {
        var r = flip ? rows[rows.length - 1 - i][0] : row[0];
        curved(state, g, c, r, row[1], row[2]);
      });
    });
    coreLabel(state);
  }

  function coreLabel(state) {
    var t = state.coreText;
    t.textContent = "";
    var focus = state.focus, p = focus && focus.depth ? focus.data.pillar : null;
    var rows = p
      ? [["dg-sb-core-k", p.num], ["dg-sb-core-t", p.name.split(" ")[0]], ["dg-sb-core-s", "↺ 전체 보기"]]
      : [["dg-sb-core-k", "IGNITE"], ["dg-sb-core-k", "2026"], ["dg-sb-core-s", "FRONTIER ECOSYSTEM"]];
    rows.forEach(function (r, i) {
      svg("tspan", { x: CX, dy: i ? "1.3em" : "-0.95em", "class": r[0] }, t).textContent = r[1];
    });
    state.hub.setAttribute("aria-label", p ? "도면 전체 보기" : (state.byKey.core ? state.byKey.core.title + " 펼치기" : "도면 전체 보기"));
  }

  /* ── the rest of the sheet of drawing ────────────────────────────── */

  function chrome(state) {
    var legend = el("div", "dg-bp-legend", state.stage);
    legend.setAttribute("aria-hidden", "true");
    [["hub", "가운데 — 키노트가 묶은 세 가지"], ["axis", "안쪽 고리 — Human ambition · Intelligence · Trust"],
     ["dot", "바깥 고리 — 세션에서 나온 이야기"], ["ring", "가운데 띠 — 모두를 받치는 인프라"]].forEach(function (r) {
      var row = el("span", "dg-bp-legend-row", legend);
      el("i", "dg-bp-legend-" + r[0], row);
      el("span", "", row, r[1]);
    });

    var block = el("div", "dg-bp-title", state.stage);
    block.setAttribute("aria-hidden", "true");
    [["DWG", "BUILDING THE FRONTIER ECOSYSTEM"], ["PROJECT", "IGNITE 2026 · SESSION NOTES"],
     ["SITE", "SAN FRANCISCO · NOV 17–20"], ["SHEET", "01 / 01"]].forEach(function (r) {
      var row = el("span", "dg-bp-title-row", block);
      el("b", "", row, r[0]);
      el("span", "", row, r[1]);
    });
  }

  // The sheet beside the drawing, read by scrolling (scrollytelling with a pinned frame): the sheet's frame
  // stays with the pinned stage and its contents move 1:1 with the page, so the pillars read like one
  // document. The section at the top of the sheet is the current step; onStep(key) runs when it changes,
  // and onStep(null) before the drawing is pinned (wide) or above the first section (narrow, where the sheet
  // follows the pinned stage in the page instead).
  function panelSteps(bp, stage, pillars, onStep) {
    var byKey = {};
    pillars.forEach(function (p) { byKey[p.key] = p; });
    var panel = el("div", "dg-panel");
    var bar = el("div", "dg-panel-bar", panel);
    var tabBox = el("div", "dg-bp-tabs", bar);
    var tabs = pillars.map(function (p) {
      var t = el("button", "dg-bp-tab dg-pillar--" + p.key, tabBox);
      t.type = "button";
      t.dataset.key = p.key;
      t.setAttribute("aria-controls", p.block.id);
      t.title = p.title;
      el("b", "", t, p.num);
      el("span", "", t, p.name);
      return t;
    });
    var view = el("div", "dg-panel-view", panel);
    var body = el("div", "dg-panel-body", view);
    pillars.forEach(function (p) {
      body.appendChild(p.block);
      var h = p.block.querySelector("h2, h3");
      if (h) h.tabIndex = -1;
    });
    var track = el("div", "dg-panel-track", bp);
    track.setAttribute("aria-hidden", "true");
    var st = { current: undefined, offset: 0, max: 0, wide: null, lock: false, raf: 0, quiet: 0, giveUp: 0 };

    function reduced() { return matchMedia(REDUCED).matches; }
    function pinTop() { return parseFloat(getComputedStyle(stage).top) || 0; }
    function within(node) { return node.getBoundingClientRect().top - body.getBoundingClientRect().top; }

    function set(key) {
      if (key === st.current) return;
      st.current = key;
      panel.className = "dg-panel" + (key ? " dg-pillar--" + key : "");
      tabs.forEach(function (t) {
        if (t.dataset.key === key) t.setAttribute("aria-current", "step"); else t.removeAttribute("aria-current");
      });
      pillars.forEach(function (p) { p.block.classList.toggle("is-current", p.key === key); });
      onStep(key);
    }

    function sectionAt() {
      var key = null;
      if (st.wide) {
        // not pinned yet: the whole drawing, no sheet (as before scrolling in)
        if (pinTop() - bp.getBoundingClientRect().top < -2) return null;
        if (st.offset >= st.max - 2) return pillars[pillars.length - 1].key;
        var line = st.offset + view.clientHeight * 0.3;
        key = pillars[0].key;
        pillars.forEach(function (p) { if (within(p.block) <= line) key = p.key; });
        return key;
      }
      var bottom = stage.getBoundingClientRect().bottom, line2 = bottom + (window.innerHeight - bottom) * 0.4;
      pillars.forEach(function (p) { if (p.block.getBoundingClientRect().top <= line2) key = p.key; });
      return key;
    }

    function update() {
      st.raf = 0;
      if (st.wide) {
        st.offset = clamp(pinTop() - bp.getBoundingClientRect().top, 0, st.max);
        body.style.transform = "translateY(" + -Math.round(st.offset) + "px)";
      }
      if (!st.lock) set(sectionAt());
    }

    function measure() {
      bp.style.setProperty("--bp-stage-h", Math.round(stage.offsetHeight) + "px");
      if (st.wide) {
        st.max = Math.max(0, body.offsetHeight - view.clientHeight);
        // the page scrolls the sheet's length, then a little more on the last section
        track.style.height = Math.round(st.max + window.innerHeight * 0.2) + "px";
      } else {
        st.max = 0;
        track.style.height = "0px";
        body.style.transform = "";
      }
      update();
    }

    function layout() {
      st.wide = matchMedia(WIDE).matches;
      if (st.wide) stage.appendChild(panel); else bp.insertBefore(panel, track);
      measure();
    }

    function release() {
      st.lock = false;
      clearTimeout(st.quiet);
      clearTimeout(st.giveUp);
      update();
    }

    // Go to a section (or a line in it): the step changes at once, the page scrolls there, and the steps
    // on the way are not drawn.
    function go(key, target) {
      var p = byKey[key];
      if (!p) return;
      target = target || p.block;
      st.lock = true;
      set(key);
      var behavior = reduced() ? "auto" : "smooth";
      if (st.wide) {
        // within() is measured inside the sheet's contents, so it doesn't depend on where they are now
        var y = within(target) - (target === p.block ? 0 : view.clientHeight * 0.3);
        var want = clamp(Math.round(y), 0, st.max);
        var pinnedAt = bp.getBoundingClientRect().top + window.scrollY - pinTop();
        window.scrollTo({ top: pinnedAt + want, behavior: behavior });
      } else {
        // the drawing is pinned on top: line up under it (scroll-margin in home.css), not mid-screen
        target.scrollIntoView({ behavior: behavior, block: "start" });
      }
      clearTimeout(st.quiet);
      st.quiet = setTimeout(release, behavior === "smooth" ? 400 : 60);
      clearTimeout(st.giveUp);
      st.giveUp = setTimeout(release, 1800);
    }

    function onScroll() {
      if (st.lock) { clearTimeout(st.quiet); st.quiet = setTimeout(release, 140); }
      if (!st.raf) st.raf = requestAnimationFrame(update);
    }

    function blockOf(node) {
      var b = node.closest(".dg-pillar");
      return b && pillars.filter(function (p) { return p.block === b; })[0];
    }

    bar.addEventListener("click", function (e) {
      var t = e.target.closest(".dg-bp-tab");
      if (t) go(t.dataset.key);
    });
    // Tabbing to a link that is outside the sheet's window: bring it in.
    body.addEventListener("focusin", function (e) {
      // a go() is already on its way there (a press moved focus in with it)
      if (!st.wide || st.lock) return;
      var r = e.target.getBoundingClientRect(), v = view.getBoundingClientRect();
      if (r.top >= v.top && r.bottom <= v.bottom) return;
      var p = blockOf(e.target);
      if (p) go(p.key, e.target === p.block.querySelector("h2, h3") ? p.block : e.target);
    });

    window.addEventListener("scroll", onScroll, { passive: true });
    var ro = "ResizeObserver" in window ? new ResizeObserver(function () { measure(); }) : null;
    if (ro) { ro.observe(body); ro.observe(stage); }
    window.addEventListener("resize", measure);
    var mq = matchMedia(WIDE);
    if (mq.addEventListener) mq.addEventListener("change", layout);
    layout();

    return {
      go: go,
      // Bring an element of the sheet into view; true when done here.
      reveal: function (target) {
        var p = blockOf(target);
        if (!p) return null;
        go(p.key, target === p.block ? p.block : target);
        return true;
      },
      dispose: function () {
        cancelAnimationFrame(st.raf);
        clearTimeout(st.quiet);
        clearTimeout(st.giveUp);
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", measure);
        if (ro) ro.disconnect();
        if (mq.removeEventListener) mq.removeEventListener("change", layout);
      }
    };
  }

  /* ── state ───────────────────────────────────────────────────────── */

  // Re-root the sunburst on p (tweened), then redraw the labels for the new view.
  function zoom(state, p) {
    if (state.focus === p && !state.timer) return;
    state.focus = p;
    var to = state.nodes.map(function (d) { return target(d, p); });
    if (state.timer) { state.timer.stop(); state.timer = null; }
    state.labelsG.classList.add("is-moving");
    var instant = matchMedia(REDUCED).matches;
    if (instant) {
      state.nodes.forEach(function (d, i) { d.cur = to[i]; });
      paint(state);
      labels(state);
      state.labelsG.classList.remove("is-moving");
      return;
    }
    var from = state.nodes.map(function (d) { return d.cur; });
    state.timer = state.d3.timer(function (elapsed) {
      var t = Math.min(1, elapsed / DURATION), e = ease(t);
      state.nodes.forEach(function (d, i) {
        var a = from[i], b = to[i];
        d.cur = { x0: a.x0 + (b.x0 - a.x0) * e, x1: a.x1 + (b.x1 - a.x1) * e, y0: a.y0 + (b.y0 - a.y0) * e, y1: a.y1 + (b.y1 - a.y1) * e };
      });
      paint(state);
      if (t < 1) return;
      state.timer.stop();
      state.timer = null;
      labels(state);
      state.labelsG.classList.remove("is-moving");
    });
  }

  function nodeOf(state, key) {
    if (key === "core") return state.root;
    return state.root.children.filter(function (d) { return d.data.pillar.key === key; })[0] || state.root;
  }

  // Wide: slide the drawing over to the part of the stage the sheet leaves free.
  // Narrow: crop the drawing to a square around the circle so the rings stay large.
  function aim(state) {
    var wide = matchMedia(WIDE).matches;
    state.svg.setAttribute("viewBox", wide ? "0 0 " + W + " " + H : (CX - H / 2) + " 0 " + H + " " + H);
    state.plane.style.transform = state.open && wide ? "translateX(-21%)" : "";
  }

  function emphasise(state, key) {
    state.stage.querySelectorAll("[data-key]").forEach(function (n) {
      n.classList.toggle("is-dim", !!key && key !== "core" && n.dataset.key !== key && !n.dataset.core);
      n.classList.toggle("is-on", !!key && n.dataset.key === key);
    });
  }

  function open(state, key) {
    var p = state.byKey[key];
    if (!p) return;
    state.open = key;
    state.bp.classList.add("is-open");
    state.bp.dataset.open = key;
    state.pillars.forEach(function (q) { q.block.classList.toggle("is-current", q === p); });
    zoom(state, nodeOf(state, key));
    emphasise(state, key === "infra" ? "infra" : null);
    aim(state);
  }

  function close(state) {
    state.open = null;
    state.bp.classList.remove("is-open");
    delete state.bp.dataset.open;
    state.pillars.forEach(function (q) { q.block.classList.remove("is-current"); });
    zoom(state, state.root);
    emphasise(state, null);
    aim(state);
  }

  // Flash a story's line; scroll to it too unless the caller already moves there (the sheet's go()).
  function pick(li, scroll) {
    li.classList.remove("is-picked");
    void li.offsetWidth;
    li.classList.add("is-picked");
    setTimeout(function () { li.classList.remove("is-picked"); }, 1800);
    if (scroll === false) return;
    var r = li.getBoundingClientRect();
    if (r.top < 60 || r.bottom > window.innerHeight) {
      li.scrollIntoView({ behavior: matchMedia(REDUCED).matches ? "auto" : "smooth", block: "center" });
    }
  }

  function hot(story, on) {
    story.li.classList.toggle("is-hot", on);
    if (story.arc) story.arc.classList.toggle("is-hot", on);
  }

  // Keyboard presses move focus into the sheet: the story's line, or the pillar's heading.
  function focusOn(node) {
    if (!node) return;
    if (!node.hasAttribute("tabindex")) node.tabIndex = -1;
    node.focus({ preventScroll: true });
  }

  // A press on the drawing goes to that step: the centre to the keynote card, a ring or the band to its
  // pillar's card, a story to its line in the card.
  function activate(state, n, keyboard) {
    var key = n.dataset.core ? "core" : n.dataset.band ? "infra" : null, story = null;
    if (!key) {
      var d = state.nodes[Number(n.dataset.node)];
      if (!d) return;
      key = d.data.pillar.key;
      story = d.data.story;
    }
    var p = state.byKey[key];
    if (!p) return;
    state.panel.go(key, story ? story.li : null);
    if (story) pick(story.li, false);
    if (keyboard) focusOn(story ? story.li : p.block.querySelector("h2, h3"));
  }

  function wire(state) {
    var pressable = "[data-node], [data-core], [data-band]";
    state.stage.addEventListener("click", function (e) {
      var n = e.target.closest(pressable);
      if (n) activate(state, n, false);
    });
    state.stage.addEventListener("keydown", function (e) {
      if (e.key !== "Enter" && e.key !== " ") return;
      var n = e.target.closest(pressable);
      if (!n) return;
      e.preventDefault();
      activate(state, n, true);
    });

    state.stage.addEventListener("mouseover", function (e) {
      var n = e.target.closest("[data-node]");
      var d = n && state.nodes[Number(n.dataset.node)];
      state.nodes.forEach(function (x) { if (x.data.story) hot(x.data.story, !!d && x === d); });
    });
    state.stage.addEventListener("mouseleave", function () {
      state.nodes.forEach(function (x) { if (x.data.story) hot(x.data.story, false); });
    });
    state.stage.addEventListener("focusin", function (e) {
      var n = e.target.closest("[data-node]");
      var d = n && state.nodes[Number(n.dataset.node)];
      if (d && d.data.story) hot(d.data.story, true);
    });
    state.stage.addEventListener("focusout", function (e) {
      var n = e.target.closest("[data-node]");
      var d = n && state.nodes[Number(n.dataset.node)];
      if (d && d.data.story) hot(d.data.story, false);
    });

    state.pillars.forEach(function (p) {
      p.stories.forEach(function (s) {
        s.li.addEventListener("mouseenter", function () { hot(s, true); });
        s.li.addEventListener("mouseleave", function () { hot(s, false); });
      });
    });
  }

  // Draw the rings out from the centre the first time the drawing is on screen.
  function drawIn(state) {
    if (matchMedia(REDUCED).matches || !("IntersectionObserver" in window)) return;
    state.bp.classList.add("dg-bp-anim");
    var io = new IntersectionObserver(function (entries) {
      if (!entries.some(function (e) { return e.isIntersecting; })) return;
      io.disconnect();
      state.introRaf = requestAnimationFrame(function () {
        if (matchMedia(REDUCED).matches) { state.bp.classList.remove("dg-bp-anim"); return; }
        state.bp.classList.add("is-drawn");
        state.settle = setTimeout(function () { state.bp.classList.remove("dg-bp-anim", "is-drawn"); }, 1900);
      });
    }, { threshold: 0.2 });
    io.observe(state.stage);
    state.io = io;
  }

  function build(bp, d3) {
    var pillars = readPillars(bp);
    if (!pillars) return null;
    var state = { bp: bp, d3: d3, pillars: pillars, byKey: {}, open: null };
    pillars.forEach(function (p) { state.byKey[p.key] = p; });
    state.root = tree(d3, pillars);
    state.nodes = state.root.descendants().slice(1);
    state.nodes.forEach(function (d) { d.cur = target(d, state.root); });
    state.focus = state.root;
    state.arc = arcPath(state);

    state.stage = el("div", "dg-bp-stage", bp);
    state.plane = el("div", "dg-bp-plane", state.stage);
    state.svg = state.plane.appendChild(drawing(state));
    aim(state);
    paint(state);
    labels(state);
    chrome(state);
    // live first: the sheet measures itself against the live layout
    bp.classList.add("dg-blueprint--live");
    state.panel = panelSteps(bp, state.stage, state.pillars, function (key) {
      if (key) open(state, key); else close(state);
    });
    state.reveal = state.panel.reveal;
    wire(state);
    drawIn(state);
    state.mq = matchMedia(WIDE);
    state.onWide = function () { aim(state); if (!state.timer) labels(state); };
    if (state.mq.addEventListener) state.mq.addEventListener("change", state.onWide);
    return state;
  }

  function dispose(state) {
    if (state.io) state.io.disconnect();
    if (state.timer) state.timer.stop();
    if (state.panel) state.panel.dispose();
    clearTimeout(state.settle);
    cancelAnimationFrame(state.introRaf);
    if (state.mq && state.mq.removeEventListener) state.mq.removeEventListener("change", state.onWide);
  }

  function readPillars(bp) {
    var blocks = Array.prototype.filter.call(bp.children, function (n) { return n.classList.contains("dg-pillar"); });
    var pillars = blocks.map(readPillar).filter(function (p) { return p.key && p.block.id; });
    return pillars.some(function (p) { return p.key !== "core" && p.key !== "infra"; }) ? pillars : null;
  }

  /* ── views ───────────────────────────────────────────────────────── */
  // The home shows the same pillar blocks as one of four views, taking turns: each new page load shows the
  // next one (remembered in localStorage), while instant navigation back home keeps the view it had.
  // blueprint is drawn here; metro | scrolly | bento load javascripts/home-<name>.js, which registers a builder
  // in IgniteHome.concepts taking (bp, kit) and returning { bp, reveal(target) → element | true | null, dispose() }
  // (see revealIn below for what reveal's result means).
  // ?concept=<name> shows one view directly (for checking a view without counting a turn).
  var CONCEPTS = ["blueprint", "metro", "scrolly", "bento"];
  var TURN_KEY = "ignite-home-view";
  var chosen = null;

  function conceptName() {
    var q = new URLSearchParams(location.search).get("concept");
    if (q && CONCEPTS.indexOf(q) >= 0) return q;
    if (chosen) return chosen;
    var last = -1;
    try { last = CONCEPTS.indexOf(localStorage.getItem(TURN_KEY)); } catch (e) { /* storage blocked */ }
    chosen = CONCEPTS[(last + 1) % CONCEPTS.length];
    try { localStorage.setItem(TURN_KEY, chosen); } catch (e) { /* storage blocked */ }
    return chosen;
  }

  var KIT = {
    el: el, svg: svg, round: round, clamp: clamp, ease: ease, wrap: wrap, pick: pick,
    readPillars: readPillars, panelSteps: panelSteps, focusOn: focusOn, loadScript: loadScript, WIDE: WIDE, REDUCED: REDUCED
  };
  window.IgniteHome = window.IgniteHome || { concepts: {} };
  window.IgniteHome.kit = KIT;

  // An address inside a pillar ("#trust", a story's anchor, the Agent's highlight) is brought into view by the
  // view showing it: the sheet scrolls to it, the bento opens its tile. A view's reveal(target) returns an
  // element to scroll to, true when it scrolled there itself, or null when nothing is folded away.
  // Opening doesn't write the address: Material's navigation.tracking owns the hash while you scroll.
  function revealIn(target) {
    if (!live || !target || !live.bp.contains(target)) return null;
    return live.reveal ? live.reveal(target) : null;
  }

  function followHash() {
    var id;
    try { id = decodeURIComponent(location.hash.slice(1)); } catch (e) { return; }
    var target = id && document.getElementById(id);
    var to = revealIn(target);
    if (to === null && target && live && live.bp.contains(target)) to = target;
    if (to && to !== true) requestAnimationFrame(function () { to.scrollIntoView({ block: "start" }); });
  }

  function failed(bp, e) {
    // Leave the blocks readable as they are.
    bp.classList.remove("dg-blueprint--loading", "dg-blueprint--live", "dg-blueprint--concept");
    if (window.console) console.error(e);
  }

  function boot() {
    if (live && !live.bp.isConnected) {
      if (live.concept) { if (live.dispose) live.dispose(); } else dispose(live);
      live = null;
    }
    var bp = document.querySelector(".dg-blueprint:not(.dg-blueprint--live):not(.dg-blueprint--concept):not(.dg-blueprint--loading)");
    if (!bp) return;
    var vendor = new URL(bp.dataset.vendor || "javascripts/vendor/", location.href);
    var name = conceptName();
    bp.classList.add("dg-blueprint--loading");
    var ready = name === "blueprint"
      ? loadD3(vendor)
      : (window.IgniteHome.concepts[name] ? Promise.resolve() : loadScript(new URL("../home-" + name + ".js", vendor).href));
    ready.then(function (d3) {
      bp.classList.remove("dg-blueprint--loading");
      if (!bp.isConnected) return;
      if (name === "blueprint") live = build(bp, d3);
      else {
        live = window.IgniteHome.concepts[name](bp, KIT);
        if (live) live.concept = name;
      }
      followHash();
    }).catch(function (e) { failed(bp, e); });
  }

  window.addEventListener("hashchange", followHash);

  window.IgniteBlueprint = {
    // Open the pillar that holds this element (if any) so it can be shown or highlighted.
    // Open what holds this element; true when the view also scrolled it into view.
    reveal: function (target) { return revealIn(target) === true; }
  };

  if (typeof document$ !== "undefined") document$.subscribe(boot); else document.addEventListener("DOMContentLoaded", boot);
})();
