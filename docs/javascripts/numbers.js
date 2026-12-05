/* Ignite in numbers — counts docs/catalog/sessions.json (generated) and draws bubbles and bars.
   Bubbles use D3 force from docs/javascripts/vendor/ (ISC, see LICENSE-d3), loaded only when this page is shown. */
(function () {
  "use strict";

  var SVG_NS = "http://www.w3.org/2000/svg";
  var TOP_KEYWORDS = 30;
  var D3_FILES = ["d3-dispatch", "d3-quadtree", "d3-timer", "d3-force"];
  // Function words, generic verbs, and catalog labels such as "(Overflow Viewing)" are not topics.
  var STOP = new Set(("a an the and or of for to in on with your you how what why from by is are be at as it its into that this " +
    "can we our their them more new using use get make build building built vs via not no do does up out across over about " +
    "through when where who next now inside every one all any microsoft overflow viewing").split(" "));
  // Plural and singular count as one word; the label is whichever form appears more often.
  var MERGE = { agents: "agent", models: "model", apps: "app", partners: "partner", skills: "skill", tools: "tool",
    workflows: "workflow", workloads: "workload", customers: "customer", developers: "developer" };
  var AI_WORDS = new Set(["ai", "agent", "agentic", "model", "intelligence", "ai-powered", "llm", "genai"]);
  var PRODUCTS = new Set(["azure", "copilot", "foundry", "iq", "windows", "fabric", "github", "studio", "teams", "purview",
    "entra", "defender", "sentinel", "intune", "dynamics", "sharepoint", "sql", "postgresql", "cosmos", "office", "excel",
    "outlook", "onenote", "autopilot", "horizondb", "perception", "marketplace"]);
  var LAYOUT = { // viewBox per width bucket; the SVG scales to the column
    keywords: { wide: [960, 540], narrow: [480, 600] },
    topics: { wide: [960, 440], narrow: [480, 520] }
  };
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
    (String(title).match(/[A-Za-z][A-Za-z0-9+#.\-]*/g) || []).forEach(function (raw) {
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

  // Every catalog entry counts once, repeats and overflow rooms included; a word counts once per title.
  function count(rows) {
    var words = new Map(), topics = new Map(), types = new Map(), industries = new Map(), tagged = 0;
    rows.forEach(function (r) {
      titleWords(r.t).forEach(function (t) {
        var w = words.get(t.key) || { n: 0, forms: new Map() };
        w.n += 1;
        inc(w.forms, t.form);
        words.set(t.key, w);
      });
      (r.p || []).forEach(function (t) { inc(topics, t); });
      if (r.y) inc(types, r.y);
      if (r.i && r.i.length) { tagged += 1; r.i.forEach(function (t) { inc(industries, t); }); }
    });
    var keywords = Array.from(words.entries()).map(function (e) {
      var key = e[0], form = ranked(e[1].forms)[0][0];
      var keepCase = PRODUCTS.has(key) || form === form.toUpperCase();
      return { key: key, label: keepCase ? form : form.toLowerCase(), n: e[1].n,
        kind: AI_WORDS.has(key) ? "ai" : PRODUCTS.has(key) ? "product" : "other" };
    }).sort(function (a, b) { return b.n - a.n || (a.key < b.key ? -1 : 1); }).slice(0, TOP_KEYWORDS);
    return { keywords: keywords, topics: ranked(topics), types: ranked(types), industries: ranked(industries), tagged: tagged };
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
    if (window.d3 && window.d3.forceSimulation) return Promise.resolve(window.d3);
    if (!d3Request) {
      d3Request = D3_FILES.reduce(function (p, f) {
        return p.then(function () { return loadScript(new URL(f + ".min.js", base).href); });
      }, Promise.resolve()).then(function () { return window.d3; });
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

  function table(host, list, head) {
    var tbody = el("tbody", {}, list.map(function (d) {
      var name = d.href ? el("a", { href: d.href, text: d.label }) : d.label;
      return el("tr", {}, [el("td", {}, [name]), el("td", { text: fmt(d.n) })]);
    }));
    host.appendChild(el("details", { class: "dg-num-table" }, [
      el("summary", { text: "표로 보기" }),
      el("table", {}, [el("thead", {}, [el("tr", {}, [el("th", { text: head }), el("th", { text: "세션 수" })])]), tbody])
    ]));
  }

  function bars(host, list, hrefFor) {
    var max = list.length ? list[0][1] : 1;
    host.appendChild(el("ol", { class: "dg-num-bars" }, list.map(function (d) {
      var name = hrefFor ? el("a", { href: hrefFor(d[0]), text: d[0] }) : el("span", { text: d[0] });
      return el("li", {}, [
        el("span", { class: "dg-num-bar-label" }, [name]),
        el("span", { class: "dg-num-bar-track" }, [el("span", { class: "dg-num-bar-fill", style: "--w:" + (d[1] / max * 100).toFixed(2) + "%" })]),
        el("b", { class: "dg-num-bar-value", text: fmt(d[1]) })
      ]);
    })));
    live.push({ host: host, dispose: whenVisible(host, function () { host.classList.add("is-in"); }) });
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
    title.textContent = node.label + " · 세션 " + fmt(node.n) + "개";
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
        c.textContent = fmt(node.n);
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
      return { label: d.label, n: d.n, kind: d.kind, href: d.href, r: k * Math.sqrt(d.n),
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
    var d3req = loadD3(vendor); // in parallel with the data
    d3req.catch(function () {});

    fetch(src).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      return r.json();
    }).then(function (rows) {
      if (!root.isConnected) return;
      var c = count(rows);
      status.hidden = true;
      var topicItems = c.topics.map(function (t) {
        return { label: t[0], n: t[1], kind: t[1] / c.topics[0][1] > 0.6 ? "hi" : t[1] / c.topics[0][1] > 0.3 ? "mid" : "lo", href: filter("topic")(t[0]) };
      });
      bars(chart("types"), c.types, filter("type"));
      bars(chart("industries"), c.industries);
      root.querySelector('[data-chart="industries"] .dg-num-note').textContent = "산업 태그가 붙은 세션 " + fmt(c.tagged) + "개만 셉니다.";
      c.keywords.forEach(function (k) { k.href = filter("word")(k.key); });
      table(chart("keywords"), c.keywords, "단어");
      table(chart("topics"), topicItems, "토픽");
      d3req.then(function (d3) {
        if (!root.isConnected) return;
        bubbleChart(d3, chart("keywords"), c.keywords, LAYOUT.keywords, "세션 제목에 많이 나온 단어. 원의 크기가 세션 수이고, 같은 숫자를 표로 보기에서 볼 수 있습니다.");
        bubbleChart(d3, chart("topics"), topicItems, LAYOUT.topics, "토픽별 세션 수. 원의 크기가 세션 수이고, 같은 숫자를 표로 보기에서 볼 수 있습니다.");
      }).catch(function () {
        ["keywords", "topics"].forEach(function (n) {
          chart(n).prepend(el("p", { class: "dg-num-status" }, failText("그래프를 불러오지 못했습니다. 숫자는 표로 보기에 있고,", catalog.href)));
        });
      });
    }).catch(function () {
      status.textContent = "";
      failText("카탈로그를 불러오지 못했습니다.", catalog.href).forEach(function (n) { status.append(n); });
      status.hidden = false; // drawing may have failed after the loading note was hidden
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
