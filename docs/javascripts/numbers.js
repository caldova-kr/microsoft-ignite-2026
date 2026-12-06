/* Ignite in numbers — counts docs/catalog/sessions.json (generated) and draws the stat strip, keyword and topic bubbles,
   a topic scatter, bars and rings.
   Bubbles use D3 force from docs/javascripts/vendor/ (ISC, see LICENSE-d3), loaded only when this page is shown. */
(function () {
  "use strict";

  var SVG_NS = "http://www.w3.org/2000/svg";
  var TOP_KEYWORDS = 30;
  var D3_FILE = "d3.min.js"; // D3 v7 bundle in docs/javascripts/vendor/
  // Function words, generic verbs and filler, and catalog labels such as "(Overflow Viewing)" are not topics.
  var STOP = new Set(("a an the and or of for to in on with your you how what why from by is are be at as it its into that this " +
    "can we our their them more new using use get make build building built vs via not no do does up out across over about " +
    "through when where who next now inside every one all any microsoft overflow viewing beyond turn era action lessons live").split(" "));
  var LABEL_PREFIX = /^\s*Digital Lab\s*:\s*/i; // the catalog's format label at the start of a title
  // Plural and singular count as one word; the label is whichever form appears more often.
  var MERGE = { agents: "agent", models: "model", apps: "app", partners: "partner", skills: "skill", tools: "tool",
    workflows: "workflow", workloads: "workload", customers: "customer", developers: "developer" };
  // The keyword chart leaves out what every visitor already expects (AI and agent words) and product names, so the
  // themes behind them show. The catalog's word filter still knows these words.
  var AI_WORDS = new Set(["ai", "agent", "agentic", "model", "intelligence", "ai-powered", "llm", "genai"]);
  var PRODUCTS = new Set(["azure", "copilot", "foundry", "iq", "windows", "fabric", "github", "studio", "teams", "purview",
    "entra", "defender", "sentinel", "intune", "dynamics", "sharepoint", "sql", "postgresql", "cosmos", "office", "excel",
    "outlook", "onenote", "autopilot", "horizondb", "perception", "marketplace", "power"]);
  // Themes the remaining title words fall into; a word outside them is drawn plain.
  var THEMES = [
    { kind: "scale", label: "규모 · 운영", words: ["scale", "scaling", "enterprise", "operations", "operate", "production", "management", "fleet"] },
    { kind: "trust", label: "보안 · 신뢰", words: ["secure", "securing", "security", "trust", "trusted", "governance", "govern", "governed", "compliance", "protect"] },
    { kind: "value", label: "비즈니스 가치", words: ["business", "value", "impact", "growth", "accelerate", "roi", "outcomes"] }
  ];
  function themeOf(key) {
    for (var i = 0; i < THEMES.length; i++) if (THEMES[i].words.indexOf(key) >= 0) return THEMES[i];
    return null;
  }
  var LAYOUT = { // viewBox per width bucket; the SVG scales to the column
    keywords: { wide: [960, 540], narrow: [480, 600] },
    topics: { wide: [960, 440], narrow: [480, 520] }
  };
  var SHORT_MIN = 25; // Theater and Lightning Talk lengths in the catalog
  var WIDE_MIN = 640;
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var d3Request = null;
  var live = []; // charts on screen: { host, dispose } — disposed when instant navigation swaps the page

  function el(tag, attrs, children) {
    var n = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === "text") n.textContent = attrs[k]; else n.setAttribute(k, attrs[k]);
    });
    (children || []).forEach(function (c) { if (c) n.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return n;
  }

  function svgEl(tag, attrs) {
    var n = document.createElementNS(SVG_NS, tag);
    Object.keys(attrs || {}).forEach(function (k) { n.setAttribute(k, attrs[k]); });
    return n;
  }

  function fmt(n) { return n.toLocaleString("en-US"); }

  function inc(map, key) { map.set(key, (map.get(key) || 0) + 1); }

  function ranked(map) {
    return Array.from(map.entries()).sort(function (a, b) { return b[1] - a[1] || (a[0] < b[0] ? -1 : 1); });
  }

  // The words a title counts for: [{ key, form }], each key once. The catalog's "제목 단어" filter uses this too,
  // so a keyword bubble and the catalog it links to always agree.
  function titleWords(title) {
    var seen = new Set(), out = [];
    (String(title).replace(LABEL_PREFIX, "").match(/[A-Za-z][A-Za-z0-9+#.\-]*/g) || []).forEach(function (raw) {
      var form = raw.replace(/[.\-]+$/, ""), low = form.toLowerCase();
      if (low.length < 2 || STOP.has(low)) return;
      var key = MERGE[low] || low;
      if (seen.has(key)) return;
      seen.add(key);
      out.push({ key: key, form: form });
    });
    return out;
  }
  window.IgniteTitleWords = titleWords;

  var OVERFLOW = /\(Overflow Viewing\)/i; // the same session shown in another room
  var LEVELS = ["100", "200", "300", "400"];

  function share(n, total) { return Math.round(n / (total || 1) * 100); }

  // Counts only what the catalog says. Overflow rooms are left out; a session held again under its own code counts
  // again. A word counts once per title.
  function count(all) {
    var rows = all.filter(function (r) { return !OVERFLOW.test(r.t); });
    var words = new Map(), topics = new Map(), types = new Map(), industries = new Map(), audiences = new Map();
    var speakers = new Map(), themed = new Map(); // themed: per count() call — THEMES is shared across page visits
    var c = { rows: rows, total: rows.length, overflow: all.length - rows.length, video: 0, slides: 0,
      tagged: 0, audienced: 0, topiced: 0, timed: 0, short: 0 };
    rows.forEach(function (r) {
      var tw = titleWords(r.t);
      tw.forEach(function (t) {
        var w = words.get(t.key) || { n: 0, forms: new Map() };
        w.n += 1;
        inc(w.forms, t.form);
        words.set(t.key, w);
      });
      THEMES.forEach(function (th) {
        if (tw.some(function (t) { return th.words.indexOf(t.key) >= 0; })) inc(themed, th.kind);
      });
      if (r.p && r.p.length) c.topiced += 1;
      (r.p || []).forEach(function (t) {
        var d = topics.get(t) || { n: 0, leveled: 0, lv: {} };
        d.n += 1;
        if (r.l) { d.leveled += 1; d.lv[r.l] = (d.lv[r.l] || 0) + 1; }
        topics.set(t, d);
      });
      if (r.y) {
        var y = types.get(r.y) || { n: 0, slides: 0, minutes: new Map(), length: { short: 0, long: 0, untimed: 0 } };
        y.n += 1;
        if (r.k) y.slides += 1;
        if (r.d) inc(y.minutes, r.d);
        y.length[!r.d ? "untimed" : r.d <= SHORT_MIN ? "short" : "long"] += 1;
        types.set(r.y, y);
      }
      if (r.i && r.i.length) { c.tagged += 1; r.i.forEach(function (t) { inc(industries, t); }); }
      if (r.a && r.a.length) { c.audienced += 1; r.a.forEach(function (t) { inc(audiences, t); }); }
      (r.s || []).forEach(function (n) { inc(speakers, n); });
      if (r.v) c.video += 1;
      if (r.k) c.slides += 1;
      if (r.d) { c.timed += 1; if (r.d <= SHORT_MIN) c.short += 1; }
    });
    c.keywords = Array.from(words.entries()).filter(function (e) {
      return !AI_WORDS.has(e[0]) && !PRODUCTS.has(e[0]);
    }).map(function (e) {
      var key = e[0], form = ranked(e[1].forms)[0][0], theme = themeOf(key);
      return { key: key, label: form === form.toUpperCase() ? form : form.toLowerCase(), n: e[1].n, kind: theme ? theme.kind : "other" };
    }).sort(function (a, b) { return b.n - a.n || (a.key < b.key ? -1 : 1); }).slice(0, TOP_KEYWORDS);
    c.topics = Array.from(topics.entries()).map(function (e) {
      var d = e[1];
      return { label: e[0], n: d.n, leveled: d.leveled, lv: LEVELS.map(function (l) { return d.lv[l] || 0; }),
        deep: share((d.lv[300] || 0) + (d.lv[400] || 0), d.leveled), intro: share(d.lv[100] || 0, d.leveled) };
    }).sort(function (a, b) { return b.n - a.n; });
    c.types = Array.from(types.entries()).map(function (e) {
      var d = e[1];
      return { label: e[0], n: d.n, slides: d.slides, length: d.length, minutes: ranked(d.minutes) };
    }).sort(function (a, b) { return b.n - a.n; });
    c.industries = ranked(industries);
    c.audiences = ranked(audiences);
    c.themes = THEMES.map(function (th) { return { kind: th.kind, label: th.label, n: themed.get(th.kind) || 0 }; })
      .sort(function (a, b) { return b.n - a.n; });
    c.speakers = speakers.size;
    c.repeatSpeakers = Array.from(speakers.values()).filter(function (n) { return n > 1; }).length;
    return c;
  }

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
    if (window.d3 && window.d3.forceSimulation && window.d3.scaleLinear) return Promise.resolve(window.d3);
    if (!d3Request) {
      d3Request = loadScript(new URL(D3_FILE, base).href).then(function () { return window.d3; });
      d3Request.catch(function () { d3Request = null; });
    }
    return d3Request;
  }

  // Runs fn once host scrolls into view; returns a function that stops waiting.
  function whenVisible(host, fn) {
    if (reduced || !("IntersectionObserver" in window)) { fn(); return function () {}; }
    var io = new IntersectionObserver(function (entries) {
      if (entries.some(function (e) { return e.isIntersecting; })) { io.disconnect(); fn(); }
    }, { threshold: 0.2 });
    io.observe(host);
    return function () { io.disconnect(); };
  }

  // rows: arrays of cells (text or node); numbers are right-aligned by the stylesheet.
  function table(host, heads, rows) {
    host.appendChild(el("details", { class: "dg-num-table" }, [
      el("summary", { text: "표로 보기" }),
      el("table", {}, [
        el("thead", {}, [el("tr", {}, heads.map(function (h) { return el("th", { text: h }); }))]),
        el("tbody", {}, rows.map(function (cells) {
          return el("tr", {}, cells.map(function (x) { return el("td", {}, [x]); }));
        }))
      ])
    ]));
  }

  // list: [[value, count]]; labelFor shows a value differently from the one in the catalog link.
  function bars(host, list, hrefFor, labelFor) {
    var max = Math.max.apply(null, list.map(function (d) { return d[1]; }).concat(1));
    host.appendChild(el("ol", { class: "dg-num-bars" }, list.map(function (d) {
      var label = labelFor ? labelFor(d[0]) : d[0];
      var name = hrefFor ? el("a", { href: hrefFor(d[0]), text: label }) : el("span", { text: label });
      return el("li", { class: d[1] === max ? "is-top" : "" }, [
        el("span", { class: "dg-num-bar-label" }, [name]),
        el("span", { class: "dg-num-bar-track" }, [el("span", { class: "dg-num-bar-fill", style: "--w:" + (d[1] / max * 100).toFixed(2) + "%" })]),
        el("b", { class: "dg-num-bar-value", text: fmt(d[1]) })
      ]);
    })));
    reveal(host);
  }

  function reveal(host) {
    live.push({ host: host, dispose: whenVisible(host, function () { host.classList.add("is-in"); }) });
  }

  function stats(host, items) {
    host.appendChild(el("ul", { class: "dg-num-stats" }, items.map(function (d) {
      var body = [el("b", { text: fmt(d.n) }), el("span", { text: d.label }), d.sub ? el("small", { text: d.sub }) : null];
      return el("li", {}, [d.href ? el("a", { class: "dg-num-stat", href: d.href }, body) : el("span", {}, body)]);
    })));
  }

  // Bars made of parts. With byShare every bar is full width (the parts are shares); otherwise length follows the total.
  function stackRows(host, rows, byShare) {
    var max = Math.max.apply(null, rows.map(function (r) { return r.total; }).concat(1));
    host.appendChild(el("ol", { class: "dg-num-bars dg-num-bars--stack" }, rows.map(function (r) {
      var name = r.href ? el("a", { href: r.href, text: r.label }) : el("span", { text: r.label });
      return el("li", {}, [
        el("span", { class: "dg-num-bar-label" }, [name, r.sub ? el("small", { text: r.sub }) : null]),
        el("span", { class: "dg-num-bar-track" }, [el("span", {
          class: "dg-num-bar-fill", style: "--w:" + (byShare ? 100 : r.total / max * 100).toFixed(2) + "%"
        }, r.parts.map(function (p) {
          return p.n ? el("span", { class: "dg-num-seg dg-num-seg--" + p.kind, style: "flex-grow:" + p.n, title: p.label + " · " + fmt(p.n) + "개" }) : null;
        }))]),
        el("b", { class: "dg-num-bar-value", text: r.value })
      ]);
    })));
    reveal(host);
  }

  // Topics placed by their L100 share (x) and L300+ share (y); the circle area is the topic's session count, so a
  // large share of a small topic stays a small circle. D3 scales, axes and a data join; redrawn only when the column
  // crosses the wide/narrow line.
  function scatter(d3, host, items, axes, label) {
    var bucket = null, observer = null, svg = null;
    function draw() {
      if (!host.isConnected) { if (observer) observer.disconnect(); return; }
      if (!host.clientWidth) return;
      var next = host.clientWidth >= WIDE_MIN ? "wide" : "narrow";
      if (next === bucket) return;
      bucket = next;
      if (svg) svg.remove();
      var wide = next === "wide", W = wide ? 960 : 480, H = wide ? 430 : 460, fs = wide ? 13 : 12;
      var m = { l: 44, r: wide ? 20 : 12, t: 14, b: 42 };
      var x = d3.scaleLinear([0, d3.max(items, function (d) { return d.x; }) + 4], [m.l, W - m.r]).nice();
      var y = d3.scaleLinear([0, d3.max(items, function (d) { return d.y; }) + 4], [H - m.b, m.t]).nice();
      var r = d3.scaleSqrt([0, d3.max(items, function (d) { return d.n; })], [0, wide ? 30 : 20]);
      var pct = function (v) { return v + "%"; };
      var root = d3.create("svg").attr("class", "dg-num-svg dg-num-scatter").attr("viewBox", [0, 0, W, H].join(" "))
        .attr("role", "group").attr("aria-label", label);
      var grid = function (g) { g.attr("font-size", fs - 1).attr("font-family", null).call(function (a) { a.select(".domain").remove(); }); };
      root.append("g").attr("class", "dg-num-axis-g").attr("aria-hidden", "true").attr("transform", "translate(0," + (H - m.b) + ")")
        .call(d3.axisBottom(x).ticks(wide ? 10 : 5).tickFormat(pct).tickSize(-(H - m.t - m.b)).tickPadding(8)).call(grid);
      root.append("g").attr("class", "dg-num-axis-g").attr("aria-hidden", "true").attr("transform", "translate(" + m.l + ",0)")
        .call(d3.axisLeft(y).ticks(5).tickFormat(pct).tickSize(-(W - m.l - m.r)).tickPadding(6)).call(grid);
      root.append("text").attr("class", "dg-num-axis").attr("aria-hidden", "true").attr("x", W - m.r).attr("y", H - 6)
        .attr("text-anchor", "end").attr("font-size", fs).text(axes[0]);
      root.append("text").attr("class", "dg-num-axis").attr("aria-hidden", "true").attr("x", m.l + 6).attr("y", m.t + fs)
        .attr("font-size", fs).text(axes[1]);

      var pts = items.map(function (d) {
        return { d: d, cx: x(d.x), cy: y(d.y), r: Math.max(4, r(d.n)), w: d.label.length * fs * 0.56 + 2 };
      });
      placeLabels(pts, fs, [m.l, m.t, W - m.r, H - m.b]);
      var a = root.append("g").selectAll("a").data(pts).join("a")
        .attr("class", "dg-num-point").attr("href", function (p) { return p.d.href; })
        .attr("style", function (p, i) { return "--d:" + i * 40 + "ms"; });
      a.append("title").text(function (p) { return p.d.title; });
      a.filter(function (p) { return p.leader; }).append("line").attr("class", "dg-num-leader")
        .attr("x1", function (p) { return p.leader[0]; }).attr("y1", function (p) { return p.leader[1]; })
        .attr("x2", function (p) { return p.leader[2]; }).attr("y2", function (p) { return p.leader[3]; });
      a.append("circle").attr("cx", function (p) { return p.cx; }).attr("cy", function (p) { return p.cy; }).attr("r", function (p) { return p.r; });
      a.append("text").attr("x", function (p) { return p.lx; }).attr("y", function (p) { return p.ly; }).attr("font-size", fs)
        .text(function (p) { return p.d.label; });
      svg = root.node();
      host.insertBefore(svg, host.firstChild);
    }
    draw();
    if (!host.isConnected) return; // the page changed while data or D3 was loading
    if ("ResizeObserver" in window) {
      observer = new ResizeObserver(draw);
      observer.observe(host);
      live.push({ host: host, dispose: function () { observer.disconnect(); } });
    }
    reveal(host);
  }

  // D3 has no rectangle label layout, so each label takes the first spot beside its circle — right, left, above,
  // below, then the diagonals, a little further each round — that clears every circle, every placed label and the frame.
  function placeLabels(pts, fs, frame) {
    var boxes = [], hh = fs * 1.1, g = 4, dirs = [[1, 0], [-1, 0], [0, -1], [0, 1], [1, -1], [-1, -1], [1, 1], [-1, 1]];
    var hitsCircle = function (b) {
      return pts.some(function (p) {
        var nx = clamp(p.cx, b[0], b[2]), ny = clamp(p.cy, b[1], b[3]);
        return (nx - p.cx) * (nx - p.cx) + (ny - p.cy) * (ny - p.cy) < p.r * p.r;
      });
    };
    var hitsBox = function (b) { return boxes.some(function (o) { return b[0] < o[2] && o[0] < b[2] && b[1] < o[3] && o[1] < b[3]; }); };
    pts.slice().sort(function (a, b) { return b.d.n - a.d.n; }).forEach(function (p) {
      var pick = null, step;
      for (step = 0; step < 8 && !pick; step++) {
        dirs.some(function (dv) {
          var dist = p.r + g + step * hh * 0.7, ax = p.cx + dv[0] * dist, ay = p.cy + dv[1] * dist;
          var x0 = dv[0] > 0 ? ax : dv[0] < 0 ? ax - p.w : ax - p.w / 2, y0 = dv[1] > 0 ? ay : dv[1] < 0 ? ay - hh : ay - hh / 2;
          var b = [x0, y0, x0 + p.w, y0 + hh];
          if (b[0] < frame[0] || b[2] > frame[2] || b[1] < frame[1] || b[3] > frame[3] || hitsCircle(b) || hitsBox(b)) return false;
          pick = b;
          return true;
        });
      }
      pick = pick || [p.cx + p.r + g, p.cy - hh / 2, p.cx + p.r + g + p.w, p.cy + hh / 2];
      boxes.push(pick);
      p.lx = pick[0];
      p.ly = pick[1] + hh * 0.78;
      // A label pushed away from its circle gets a leader line from the circle edge to the nearest point of the label.
      p.leader = null;
      if (step > 1) {
        var nx = clamp(p.cx, pick[0], pick[2]), ny = clamp(p.cy, pick[1], pick[3]), dx = nx - p.cx, dy = ny - p.cy, len = Math.hypot(dx, dy) || 1;
        p.leader = [p.cx + dx / len * p.r, p.cy + dy / len * p.r, nx - dx / len * 2, ny - dy / len * 2];
      }
    });
  }

  // One ring per value; a session may count in several, so each ring is its own share, not a slice of a pie.
  // d3.arc draws the ring; the arc sweeps in with a D3 transition once the chart scrolls into view.
  function rings(d3, host, items, denom) {
    var arc = d3.arc().innerRadius(29).outerRadius(38).cornerRadius(4.5), full = 2 * Math.PI;
    var list = d3.select(host).append("ul").attr("class", "dg-num-rings");
    var li = list.selectAll("li").data(items).join("li");
    var svg = li.append("svg").attr("viewBox", "-40 -40 80 80").attr("role", "img")
      .attr("aria-label", function (d) { return d[0] + " " + share(d[1], denom) + "%"; });
    svg.append("path").attr("class", "dg-num-ring-track").attr("d", arc({ startAngle: 0, endAngle: full }));
    var value = svg.append("path").attr("class", "dg-num-ring-arc")
      .attr("d", function (d) { return arc({ startAngle: 0, endAngle: reduced ? share(d[1], denom) / 100 * full : 0 }); });
    svg.append("text").attr("class", "dg-num-ring-pct").attr("y", 6).text(function (d) { return share(d[1], denom) + "%"; });
    li.append("span").attr("class", "dg-num-ring-label").text(function (d) { return d[0]; });
    li.append("small").text(function (d) { return fmt(d[1]) + "개"; });
    live.push({ host: host, dispose: whenVisible(host, function () {
      if (reduced) return;
      value.transition().duration(900).ease(d3.easeCubicOut).attrTween("d", function (d) {
        var to = share(d[1], denom) / 100 * full;
        return function (t) { return arc({ startAngle: 0, endAngle: to * t }); };
      });
    }) });
  }

  function splitLabel(label) {
    var parts = label.split(" ");
    if (parts.length === 1) return [label];
    var best = null;
    for (var i = 1; i < parts.length; i++) {
      var a = parts.slice(0, i).join(" "), b = parts.slice(i).join(" "), m = Math.max(a.length, b.length);
      if (!best || m < best[0]) best = [m, [a, b]];
    }
    return best[1];
  }

  // Break near the middle between two consonants (transfor-mation, intel-ligence); else at the middle.
  function hyphenAt(word) {
    var mid = Math.ceil(word.length / 2), consonant = /[b-df-hj-np-tv-z]/i;
    for (var step = 0; step <= 3; step++) {
      for (var sign = 1; sign >= -1; sign -= 2) {
        var i = mid + step * sign;
        if (i >= 3 && i <= word.length - 3 && consonant.test(word[i - 1]) && consonant.test(word[i])) return i;
      }
    }
    return mid;
  }

  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }

  function seeded(seed) { // mulberry32 — same start, same picture on every load
    return function () {
      seed |= 0; seed = seed + 0x6D2B79F5 | 0;
      var t = Math.imul(seed ^ seed >>> 15, 1 | seed);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }

  function bubble(node, delay) {
    var g = svgEl("g", { class: "dg-num-bubble dg-num-bubble--" + node.kind });
    var inner = svgEl("g", { class: "dg-num-bubble-in", style: "--d:" + delay + "ms" });
    var title = svgEl("title");
    title.textContent = node.label + " · 세션 " + fmt(node.n) + "개" + (node.sub ? " · " + node.sub : "");
    g.appendChild(title);
    inner.appendChild(svgEl("circle", { r: node.r.toFixed(1) }));
    function fit(ls) {
      var longest = Math.max.apply(null, ls.map(function (l) { return l.length; }));
      return Math.min(node.r * 0.52, (2 * node.r * 0.86) / (longest * 0.56), (2 * node.r * 0.8) / (ls.length * 1.08 + 0.5));
    }
    var lines = splitLabel(node.label), fs = fit(lines);
    // Only when one line would be too small to read, a long single word breaks onto two lines with a hyphen.
    if (fs < 9 && lines.length === 1 && node.label.length >= 9) {
      var h = hyphenAt(node.label), broken = [node.label.slice(0, h) + "-", node.label.slice(h)];
      if (fit(broken) > fs) { lines = broken; fs = fit(broken); }
    }
    if (fs >= 6) {
      var showCount = node.r >= 24 && fs >= 9;
      var small = Math.max(8, fs * 0.42);
      var top = -((lines.length - 1) * fs * 1.08) / 2 - (showCount ? small * 0.55 : 0);
      lines.forEach(function (l, i) {
        var t = svgEl("text", { class: "dg-num-word", y: (top + i * fs * 1.08 + fs * 0.34).toFixed(1), "font-size": fs.toFixed(1) });
        t.textContent = l;
        inner.appendChild(t);
      });
      if (showCount) {
        var c = svgEl("text", { class: "dg-num-count", y: (top + (lines.length - 1) * fs * 1.08 + fs * 0.34 + small * 1.25).toFixed(1), "font-size": small.toFixed(1) });
        c.textContent = node.sub || fmt(node.n);
        inner.appendChild(c);
      }
    }
    g.appendChild(inner);
    if (!node.href) return g;
    var a = svgEl("a", { href: node.href });
    a.appendChild(g);
    return a;
  }

  // Bubbles settle by pushing each other apart (collide) while two weak forces pull them to the middle.
  function drawBubbles(d3, host, items, size, label) {
    var W = size[0], H = size[1];
    var total = items.reduce(function (s, d) { return s + d.n; }, 0);
    var k = Math.sqrt(0.5 * W * H / (Math.PI * total));
    var rand = seeded(26);
    var nodes = items.map(function (d) {
      return { label: d.label, n: d.n, sub: d.sub, kind: d.kind, href: d.href, r: k * Math.sqrt(d.n),
        x: W / 2 + (rand() - 0.5) * W * 0.25, y: H / 2 + (rand() - 0.5) * H * 0.25 };
    });
    // With links inside, "img" would hide them from screen readers; a labelled group keeps each link reachable.
    var linked = items.some(function (d) { return d.href; });
    var svg = svgEl("svg", { class: "dg-num-svg", viewBox: "0 0 " + W + " " + H, role: linked ? "group" : "img", "aria-label": label });
    var gs = nodes.map(function (d, i) {
      var g = bubble(d, i * 22);
      svg.appendChild(g);
      return g;
    });
    host.insertBefore(svg, host.firstChild);

    function place() {
      if (!svg.isConnected) { sim.stop(); return; }
      nodes.forEach(function (d, i) {
        gs[i].setAttribute("transform", "translate(" + d.x.toFixed(1) + "," + d.y.toFixed(1) + ")");
      });
    }

    var sim = d3.forceSimulation(nodes)
      .force("x", d3.forceX(W / 2).strength(0.05 * H / W))
      .force("y", d3.forceY(H / 2).strength(0.05))
      .force("collide", d3.forceCollide(function (d) { return d.r + 2.5; }).iterations(3))
      // Keep every bubble inside the picture. D3 adds velocity to the position after the forces run, so limit the
      // next position (x + vx) here rather than x alone; collide then settles the bubbles against the edge.
      .force("frame", function () {
        nodes.forEach(function (d) {
          d.x = clamp(d.x, d.r, W - d.r);
          d.y = clamp(d.y, d.r, H - d.r);
          d.vx = clamp(d.x + d.vx, d.r, W - d.r) - d.x;
          d.vy = clamp(d.y + d.vy, d.r, H - d.r) - d.y;
        });
      })
      .alphaDecay(0.03)
      .on("tick", place)
      .stop();

    // swallowClick: the bubble whose next click ends a real drag, so it neither navigates nor toggles.
    var drag = null, swallowClick = null;
    function point(ev) {
      var box = svg.getBoundingClientRect();
      return [(ev.clientX - box.left) * W / box.width, (ev.clientY - box.top) * H / box.height];
    }
    // Linked bubbles are wrapped in <a>; the highlight goes on the bubble itself.
    var bubbles = gs.map(function (g) { return g.classList.contains("dg-num-bubble") ? g : g.querySelector(".dg-num-bubble"); });
    gs.forEach(function (g, i) {
      var d = nodes[i], bubble = bubbles[i], lastPointer = "";
      g.addEventListener("pointerdown", function (ev) {
        lastPointer = ev.pointerType;
        // Touch scrolls the page, so touch never drags.
        if (reduced || ev.pointerType === "touch" || ev.button !== 0) return;
        ev.preventDefault();
        g.setPointerCapture(ev.pointerId);
        drag = { d: d, x: ev.clientX, y: ev.clientY, moved: false };
        swallowClick = null;
        d.fx = d.x; d.fy = d.y;
        sim.alphaTarget(0.3).restart();
      });
      g.addEventListener("pointermove", function (ev) {
        if (!drag || drag.d !== d) return;
        if (Math.abs(ev.clientX - drag.x) + Math.abs(ev.clientY - drag.y) > 4) drag.moved = true;
        var p = point(ev);
        d.fx = clamp(p[0], d.r, W - d.r); d.fy = clamp(p[1], d.r, H - d.r);
      });
      function release(ev) {
        if (ev.type === "pointercancel") lastPointer = ""; // e.g. a touch that turned into a scroll
        if (!drag || drag.d !== d) return;
        swallowClick = ev.type === "pointerup" && drag.moved ? g : null;
        d.fx = null; d.fy = null;
        drag = null;
        sim.alphaTarget(0);
      }
      g.addEventListener("pointerup", release);
      g.addEventListener("pointercancel", release);
      g.addEventListener("click", function (ev) {
        // detail is 0 for a click from the keyboard, which is never a touch tap
        var swallow = swallowClick === g, touch = lastPointer === "touch" && ev.detail > 0;
        swallowClick = null;
        lastPointer = "";
        if (swallow) { ev.preventDefault(); return; }
        // On touch the first tap highlights (there is no hover); tapping the highlighted bubble again follows the link.
        if (d.href && !(touch && !bubble.classList.contains("is-active"))) return;
        if (d.href) ev.preventDefault();
        bubbles.forEach(function (o) { if (o !== bubble) o.classList.remove("is-active"); });
        bubble.classList.toggle("is-active");
      });
    });

    var started = false;
    // Final layout at once: with reduced motion, or when printing before the chart has settled or been scrolled to.
    function settle() {
      if (!svg.isConnected) { window.removeEventListener("beforeprint", settle); return; }
      started = true;
      host.classList.add("is-in");
      if (sim.alpha() <= sim.alphaMin()) return;
      sim.stop();
      sim.tick(300);
      place();
    }
    var unwatch = function () {};
    var dispose = function () { sim.stop(); unwatch(); window.removeEventListener("beforeprint", settle); };
    if (reduced) { settle(); return dispose; }
    place();
    window.addEventListener("beforeprint", settle);
    unwatch = whenVisible(host, function () {
      if (started || !svg.isConnected) return;
      started = true;
      host.classList.add("is-in");
      sim.alpha(1).restart();
    });
    return dispose;
  }

  // Redraw only when the column crosses the wide/narrow line, so a bubble picture stays put while resizing.
  function bubbleChart(d3, host, items, layout, label) {
    var bucket = null, current = null, observer = null;
    function dispose() {
      if (observer) observer.disconnect();
      if (current) current();
      observer = current = null;
    }
    function draw() {
      if (!host.isConnected) { dispose(); return; }
      if (!host.clientWidth) return;
      var next = host.clientWidth >= WIDE_MIN ? "wide" : "narrow";
      if (next === bucket) return;
      bucket = next;
      if (current) current();
      Array.from(host.querySelectorAll(".dg-num-svg")).forEach(function (n) { n.remove(); });
      host.classList.remove("is-in");
      current = drawBubbles(d3, host, items, layout[bucket], label);
    }
    draw();
    if (!host.isConnected) return; // the page changed while data or D3 was loading
    if ("ResizeObserver" in window) {
      observer = new ResizeObserver(draw);
      observer.observe(host);
    }
    live.push({ host: host, dispose: dispose });
  }

  function failText(text, catalogUrl) {
    return [text + " ", el("a", { href: catalogUrl, text: "세션 카탈로그" }), "에서 세션 목록을 볼 수 있습니다."];
  }

  function init(root) {
    if (root.dataset.ready) return;
    root.dataset.ready = "1";
    var src = new URL(root.dataset.src, location.href);
    var catalog = new URL("./", src);
    var vendor = new URL(root.dataset.vendor, location.href);
    var status = root.querySelector(".dg-num-status");
    status.hidden = false; // hidden in the markup so a page without JS shows only the <noscript> note
    var chart = function (name) { return root.querySelector('[data-chart="' + name + '"] .dg-num-chart'); };
    var filter = function (key) {
      return function (value) {
        var q = new URLSearchParams({ scope: "all" });
        q.set(key, value);
        return catalog.href + "?" + q.toString();
      };
    };
    // The one-line takeaway above a chart; numbers in it are bold.
    var finding = function (name, parts) {
      var p = root.querySelector('[data-chart="' + name + '"] .dg-num-finding');
      parts.forEach(function (x) { p.append(typeof x === "number" ? el("b", { text: String(x) }) : /^[\d,]+$/.test(x) ? el("b", { text: x }) : x); });
    };
    var d3req = loadD3(vendor); // in parallel with the data
    d3req.catch(function () {});

    var loaded = false; // the catalog arrived, so a later failure is in drawing, not loading
    fetch(src).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      return r.json();
    }).then(function (rows) {
      if (!root.isConnected) return;
      loaded = true;
      var c = count(rows);
      var link = function (params) { return catalog.href + "?" + new URLSearchParams(params).toString(); };
      stats(chart("stats"), [
        { label: "세션", n: c.total, sub: "다른 방 중계 " + fmt(c.overflow) + "개 제외", href: link({ scope: "all" }) },
        { label: "발표자", n: c.speakers, sub: fmt(c.repeatSpeakers) + "명은 2개 이상 세션" },
        { label: "다시보기 영상", n: c.video, sub: "전체의 " + share(c.video, c.total) + "%", href: link({ scope: "all", media: "video" }) },
        { label: "공개 슬라이드", n: c.slides, sub: "전체의 " + share(c.slides, c.total) + "%", href: link({ scope: "all", media: "slides" }) }
      ]);

      // A takeaway line goes only where the data says something the chart does not show by itself.
      var times = function (a, b) { return Math.round(a / b * 10) / 10; };
      var th = c.themes;
      if (th[1] && th[1].n) finding("keywords", ["AI · 에이전트와 제품 이름을 빼면 ", th[0].label, " 단어가 세션 제목의 ", share(th[0].n, c.total), "%, ", th[1].label,
        " 단어가 ", share(th[1].n, c.total), "%에 나옵니다"].concat(th[0].kind === "scale" && th[1].kind === "trust" ?
        [" — 기업 규모로 안전하게 운영하는 이야기가 많습니다."] : ["."]));
      c.keywords.forEach(function (k) { k.href = filter("word")(k.key); });
      table(chart("keywords"), ["단어", "세션 수"], c.keywords.map(function (k) { return [el("a", { href: k.href, text: k.label }), fmt(k.n)]; }));

      var topicPct = function (n) { return share(n, c.topiced); };
      var top3 = c.topics.slice(0, 3).map(function (t) { return t.label; });
      var inTop3 = c.rows.filter(function (r) { return (r.p || []).some(function (t) { return top3.indexOf(t) >= 0; }); }).length;
      if (topicPct(inTop3) >= 50) {
        // topicPct counts only sessions with a topic, so the claim is about those, not the whole event.
        finding("topics", ["토픽이 붙은 세션의 절반이 세 토픽에 몰려 있습니다 — ", topicPct(inTop3), "% 에 ", top3.join(" · "),
          " 중 하나가 붙어 있습니다."]);
      }
      var topicItems = c.topics.map(function (t) {
        var r = t.n / c.topics[0].n;
        return { label: t.label, n: t.n, sub: topicPct(t.n) + "%", kind: r > 0.6 ? "hi" : r > 0.3 ? "mid" : "lo", href: filter("topic")(t.label) };
      });
      table(chart("topics"), ["토픽", "세션 수", "비중"], c.topics.map(function (t) {
        return [el("a", { href: filter("topic")(t.label), text: t.label }), fmt(t.n), topicPct(t.n) + "%"];
      }));

      // "Other" is a catch-all topic, so it is left out of the sentence (it stays in the chart). Sorted from the topics
      // leaning deepest to those leaning most introductory.
      var leveled = c.topics.filter(function (t) { return t.leveled; }).sort(function (a, b) { return (b.deep - b.intro) - (a.deep - a.intro); });
      var named = leveled.filter(function (t) { return t.label !== "Other"; });
      var names = function (list) { return list.map(function (t) { return t.label; }).join(" · "); };
      finding("depth", ["기술 깊이를 원하면 ", names(named.slice(0, 3)), " 세션부터, 개념부터 잡으려면 ", names(named.slice(-2).reverse()), " 세션부터 보면 됩니다."]);
      var depthItems = leveled.map(function (t) {
        return { label: t.label, href: filter("topic")(t.label), n: t.leveled, x: t.intro, y: t.deep,
          title: t.label + " · 레벨 있는 세션 " + fmt(t.leveled) + "개 · L100 " + t.intro + "% · L300 이상 " + t.deep + "%" };
      });
      table(chart("depth"), ["토픽"].concat(LEVELS.map(function (l) { return "L" + l; }), ["L100", "L300+"]), leveled.map(function (t) {
        return [el("a", { href: filter("topic")(t.label), text: t.label })].concat(t.lv.map(fmt), [t.intro + "%", t.deep + "%"]);
      }));

      var withSlides = c.types.filter(function (t) { return t.slides; });
      if (withSlides.length === 1 && withSlides[0].slides === c.slides) {
        finding("formats", ["슬라이드까지 받아 보려면 ", withSlides[0].label, " 세션이어야 합니다 — 공개 슬라이드 ", fmt(c.slides), "개가 모두 ",
          withSlides[0].label, " 입니다."]);
      }
      // Each session falls in its own length band; the label names one length only when every session shares it.
      var LENGTHS = [{ kind: "short", label: SHORT_MIN + "분 이하" }, { kind: "long", label: "그보다 긴 세션" }, { kind: "untimed", label: "길이 없음" }];
      stackRows(chart("formats"), c.types.map(function (t) {
        var m = t.minutes, mins = m.map(function (e) { return +e[0]; });
        var sub = !m.length ? "길이 없음" : m.length === 1 && !t.length.untimed ? m[0][0] + "분"
          : m[0][1] / t.n >= 0.75 ? "대부분 " + m[0][0] + "분" : Math.min.apply(null, mins) + "–" + Math.max.apply(null, mins) + "분";
        if (m.length && t.length.untimed) sub += " · 길이 없음 " + fmt(t.length.untimed);
        return { label: t.label, href: filter("type")(t.label), total: t.n, value: fmt(t.n), sub: sub,
          parts: LENGTHS.map(function (l) { return { kind: l.kind, label: l.label, n: t.length[l.kind] }; }) };
      }), false);

      var audience = function (name) { return c.audiences.filter(function (a) { return a[0] === name; })[0]; };
      var tp = audience("Technical Practitioner"), bdm = audience("Business Decision Maker");
      if (tp && bdm && tp === c.audiences[0] && tp[1] > bdm[1]) {
        finding("audiences", ["직접 만들고 운영하는 사람을 향한 세션이 중심입니다 — ", tp[0], " 대상이 ", bdm[0], " 대상의 ", times(tp[1], bdm[1]), "배입니다."]);
      }
      if (share(c.tagged, c.total) < 20) {
        // The tag undercounts: some industry sessions (insurance, manufacturing, healthcare …) carry no industry tag.
        finding("industries", ["산업 태그는 전체 세션의 ", share(c.tagged, c.total), "%에만 붙어 있어, 이 그래프는 산업별 세션의 일부만 보여 줍니다."]);
      }
      bars(chart("industries"), c.industries);
      // Hidden only once everything drawn without D3 is in place, so a failure above leaves the note (and its error) visible.
      status.hidden = true;
      d3req.then(function (d3) {
        if (!root.isConnected) return;
        bubbleChart(d3, chart("topics"), topicItems, LAYOUT.topics, "토픽 비중. 원의 크기가 세션 수, 숫자가 토픽이 붙은 세션 중 비율이고, 같은 숫자를 표로 보기에서 볼 수 있습니다.");
        bubbleChart(d3, chart("keywords"), c.keywords, LAYOUT.keywords, "세션 제목에 많이 나온 단어. 원의 크기가 세션 수이고, 같은 숫자를 표로 보기에서 볼 수 있습니다.");
        scatter(d3, chart("depth"), depthItems, ["L100 입문 비율 →", "↑ L300 이상 심화 비율"],
          "토픽별 입문 · 심화 비율. 오른쪽일수록 입문, 위쪽일수록 심화 세션 비율이 높고, 원의 크기가 세션 수입니다. 같은 숫자를 표로 보기에서 볼 수 있습니다.");
        rings(d3, chart("audiences"), c.audiences, c.audienced);
      }).catch(function () {
        ["keywords", "topics", "depth"].forEach(function (n) {
          chart(n).prepend(el("p", { class: "dg-num-status" }, failText("그래프를 불러오지 못했습니다. 숫자는 표로 보기에 있고,", catalog.href)));
        });
        bars(chart("audiences"), c.audiences); // the rings need D3; the same numbers as plain bars
      });
    }).catch(function () {
      status.textContent = "";
      failText(loaded ? "그래프를 그리지 못했습니다." : "카탈로그를 불러오지 못했습니다.", catalog.href).forEach(function (n) { status.append(n); });
    });
  }

  function boot() {
    live = live.filter(function (c) {
      if (c.host.isConnected) return true;
      c.dispose();
      return false;
    });
    document.querySelectorAll(".dg-numbers").forEach(init);
  }
  if (typeof document$ !== "undefined") document$.subscribe(boot); else document.addEventListener("DOMContentLoaded", boot);
})();
