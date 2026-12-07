/* Home concept "별자리 스크롤" (one of the home views; ?concept=scrolly shows it directly) — the pillars as a scrollytelling piece.
   Pattern: scrollytelling with a sticky graphic (the Scrollama / NYT layout): the text scrolls in steps
   while a graphic beside it stays put and changes with the step being read. The pillar blocks are the steps,
   unchanged and fully readable; the graphic is a constellation — the keynote at the centre, a spoke out to each
   pillar, its stories as stars, infrastructure as the orbit around the centre. Reading moves the camera from
   the centre out to each pillar in turn, lights the stories as you pass them, and ends on the whole sky. */
(function () {
  "use strict";

  var HOME = window.IgniteHome;
  if (!HOME) return;

  var S = 800, C = 400;
  var ANGLE = { ambition: -150, intelligence: -30, trust: 90 };
  var NODE_R = 232, STAR_R = 96, RING_R = 120, SPREAD = 56;

  function at(a, r, cx, cy) {
    var t = a * Math.PI / 180;
    return { x: (cx == null ? C : cx) + r * Math.cos(t), y: (cy == null ? C : cy) + r * Math.sin(t) };
  }

  // A small seeded generator, so the star field is the same on every visit.
  function seeded(n) {
    return function () {
      n = (n * 1664525 + 1013904223) % 4294967296;
      return n / 4294967296;
    };
  }

  function build(bp, kit) {
    var el = kit.el, svg = kit.svg, round = kit.round;
    var pillars = kit.readPillars(bp);
    if (!pillars) return null;
    var byKey = {};
    pillars.forEach(function (p) { byKey[p.key] = p; });
    var st = { step: null, raf: 0 };

    bp.classList.add("dg-blueprint--concept", "dg-concept--scrolly");
    var wrap = el("div", "dg-sc");
    var graphic = el("div", "dg-sc-graphic", wrap);
    var steps = el("div", "dg-sc-steps", wrap);
    pillars.forEach(function (p) {
      p.block.classList.add("dg-sc-step");
      steps.appendChild(p.block);
    });
    bp.appendChild(wrap);

    var s = svg("svg", { viewBox: "0 0 " + S + " " + S, "class": "dg-sc-svg", role: "group",
      "aria-label": "Ignite 2026 별자리 — 읽는 단계에 따라 바뀝니다", preserveAspectRatio: "xMidYMid meet" });
    graphic.appendChild(s);
    var defs = svg("defs", {}, s);
    var glow = svg("filter", { id: "dg-sc-glow", x: "-50%", y: "-50%", width: "200%", height: "200%" }, defs);
    svg("feGaussianBlur", { stdDeviation: 5, result: "b" }, glow);
    var merge = svg("feMerge", {}, glow);
    svg("feMergeNode", { "in": "b" }, merge);
    svg("feMergeNode", { "in": "SourceGraphic" }, merge);

    // the star field drifts a little with the camera, slower than the constellation
    var field = svg("g", { "class": "dg-sc-field", "aria-hidden": "true" }, s);
    var rnd = seeded(2026);
    for (var i = 0; i < 140; i++) {
      var c = svg("circle", { cx: round(rnd() * 1000 - 100), cy: round(rnd() * 1000 - 100), r: round(0.5 + rnd() * 1.3) }, field);
      c.style.opacity = round(0.25 + rnd() * 0.6);
      if (i % 7 === 0) { c.classList.add("is-twinkle"); c.style.animationDelay = round(rnd() * 6) + "s"; }
    }

    var cam = svg("g", { "class": "dg-sc-cam" }, s);
    var groups = {}, focusAt = {}, relabels = [];

    // infrastructure: the orbit around the centre, its stories on it between the spokes
    var infra = byKey.infra;
    if (infra) {
      var g = svg("g", { "class": "dg-sc-g dg-pillar--infra", "data-key": "infra" }, cam);
      svg("circle", { cx: C, cy: C, r: RING_R, "class": "dg-sc-orbit" }, g);
      var gaps = Object.keys(ANGLE).map(function (k) { return ANGLE[k] + 60; });
      infra.stories.forEach(function (story, i) {
        var a = gaps[i % gaps.length] + Math.floor(i / gaps.length) * 24, p = at(a, RING_R);
        story.star = star(g, p, i, infra, a * Math.PI / 180);
      });
      label(g, at(90, RING_R + 4), infra, "dg-sc-label--ring");
      groups.infra = g;
      focusAt.infra = { x: C, y: C, k: 1.6 };  // room for the labels beside the orbit
    }

    Object.keys(ANGLE).forEach(function (key) {
      var p = byKey[key];
      if (!p) return;
      var a = ANGLE[key], node = at(a, NODE_R);
      var g = svg("g", { "class": "dg-sc-g dg-pillar--" + key, "data-key": key }, cam);
      var from = at(a, 58), to = at(a, NODE_R - 20);
      svg("line", { x1: round(from.x), y1: round(from.y), x2: round(to.x), y2: round(to.y), pathLength: 1, "class": "dg-sc-spoke" }, g);
      var n = p.stories.length, pts = [], dirs = [];
      p.stories.forEach(function (story, i) {
        var sa = a + (n > 1 ? -SPREAD + (2 * SPREAD * i) / (n - 1) : 0);
        pts.push(at(sa, STAR_R, node.x, node.y));
        dirs.push(sa * Math.PI / 180);
      });
      // constellation lines: node to every star, and star to star
      pts.forEach(function (q, i) {
        svg("line", { x1: round(node.x), y1: round(node.y), x2: round(q.x), y2: round(q.y), "class": "dg-sc-link" }, g);
        if (i) svg("line", { x1: round(pts[i - 1].x), y1: round(pts[i - 1].y), x2: round(q.x), y2: round(q.y), "class": "dg-sc-link dg-sc-link--chain" }, g);
      });
      p.stories.forEach(function (story, i) { story.star = star(g, pts[i], i, p, dirs[i]); });
      var hit = svg("g", { "class": "dg-sc-node", role: "button", tabindex: 0, "data-key": key,
        "aria-label": p.num + " " + p.name + " — " + p.title + " 읽기" }, g);
      svg("circle", { cx: round(node.x), cy: round(node.y), r: 17, filter: "url(#dg-sc-glow)" }, hit);
      svg("text", { x: round(node.x), y: round(node.y), dy: "0.36em", "class": "dg-sc-node-n" }, hit).textContent = p.num;
      label(g, at(a + 180, 50, node.x, node.y), p, "");  // on the centre side, away from its stars
      groups[key] = g;
      var cx = pts.concat([node]).reduce(function (m, q) { return m + q.x; }, 0) / (pts.length + 1);
      var cy = pts.concat([node]).reduce(function (m, q) { return m + q.y; }, 0) / (pts.length + 1);
      focusAt[key] = { x: cx, y: cy, k: 1.75 };
    });

    // the centre
    var core = svg("g", { "class": "dg-sc-g dg-sc-core dg-pillar--core", "data-key": "core", role: "button", tabindex: 0,
      "aria-label": byKey.core ? byKey.core.title + " 읽기" : "처음으로" }, cam);
    svg("circle", { cx: C, cy: C, r: 74, "class": "dg-sc-halo" }, core);
    svg("circle", { cx: C, cy: C, r: 46, "class": "dg-sc-sun", filter: "url(#dg-sc-glow)" }, core);
    svg("text", { x: C, y: C - 4, "class": "dg-sc-core-k" }, core).textContent = "IGNITE";
    svg("text", { x: C, y: C + 15, "class": "dg-sc-core-k" }, core).textContent = "2026";
    groups.core = core;
    focusAt.core = { x: C, y: C, k: 1.9 };
    focusAt.intro = focusAt.all = { x: C, y: C, k: 1 };

    // A star: its number and a short title, on the far side of the star from what it hangs off
    // (`out`, radians). The title shows while its pillar is being read; the number always.
    function star(g, p, i, pillar, out) {
      var story = pillar.stories[i];
      var sg = svg("g", { "class": "dg-sc-star", "data-key": pillar.key, "data-i": i, role: "button", tabindex: 0,
        "aria-label": pillar.name + " 이야기 " + (i + 1) + " — " + story.title }, g);
      svg("circle", { cx: round(p.x), cy: round(p.y), r: 6.5, filter: "url(#dg-sc-glow)" }, sg);
      var draw = function () { starLabel(sg, p, i, story.title, out); };
      draw();
      relabels.push(draw);
      return sg;
    }

    // Narrow screens get bigger letters (home-concepts.css), so shorter lines further apart: redrawn on crossing.
    function starLabel(sg, p, i, title, out) {
      var old = sg.querySelector(".dg-sc-star-l");
      if (old) old.remove();
      var ux = Math.cos(out), uy = Math.sin(out);
      var x = round(p.x + ux * 15), anchor = ux > 0.35 ? "start" : ux < -0.35 ? "end" : "middle";
      var narrow = !matchMedia(kit.WIDE).matches;
      var rows = kit.wrap(title, narrow ? 8 : 10, 4), LH = narrow ? 16 : 12;
      // below the star the lines run down from it, above it they end at it, beside it they centre on it
      var top = uy > 0.35 ? p.y + uy * 15 + 4 : uy < -0.35 ? p.y + uy * 15 - (rows.length) * LH : p.y - (rows.length * LH) / 2 + 2;
      var t = svg("text", { x: x, y: round(top + 9), "text-anchor": anchor, "class": "dg-sc-star-l", "aria-hidden": "true" }, sg);
      svg("tspan", { "class": "dg-sc-star-n" }, t).textContent = String(i + 1);
      rows.forEach(function (row, r) {
        var a = r ? { x: x, dy: LH } : { dx: 4 };
        a["class"] = "dg-sc-star-t";
        svg("tspan", a, t).textContent = row;
      });
    }

    function label(g, p, pillar, cls) {
      var t = svg("text", { x: round(p.x), y: round(p.y), dy: "0.36em", "class": "dg-sc-label " + cls, "aria-hidden": "true" }, g);
      t.textContent = pillar.num + " · " + pillar.name;
    }

    // what's being read, under the sky
    var hud = el("div", "dg-sc-hud", graphic);
    hud.setAttribute("aria-hidden", "true");
    var hudText = el("span", "dg-sc-hud-text", hud);
    var dots = el("span", "dg-sc-hud-dots", hud);
    pillars.forEach(function (p) { el("i", "dg-pillar--" + p.key, dots).dataset.key = p.key; });

    /* ── reading ──────────────────────────────────────────────────── */

    function reduced() { return matchMedia(kit.REDUCED).matches; }

    function aim(key) {
      var f = focusAt[key] || focusAt.all;
      var t = "translate(" + round(C - f.k * f.x) + "px, " + round(C - f.k * f.y) + "px) scale(" + f.k + ")";
      cam.style.transform = t;
      var k2 = 1 + (f.k - 1) * 0.25;
      field.style.transform = "translate(" + round(C - k2 * (C + (f.x - C) * 0.3)) + "px, " + round(C - k2 * (C + (f.y - C) * 0.3)) + "px) scale(" + round(k2) + ")";
    }

    function setStep(key) {
      if (st.step === key) return;
      st.step = key;
      graphic.dataset.step = key;
      var order = pillars.map(function (p) { return p.key; });
      var idx = order.indexOf(key);
      Object.keys(groups).forEach(function (k) {
        var i = order.indexOf(k);
        groups[k].classList.toggle("is-active", k === key);
        groups[k].classList.toggle("is-lit", key === "all" || key === "intro" || (idx >= 0 && i <= idx));
      });
      pillars.forEach(function (p) { p.block.classList.toggle("is-current", p.key === key); });
      Array.prototype.forEach.call(dots.children, function (d, i) {
        d.classList.toggle("is-on", d.dataset.key === key);
        d.classList.toggle("is-past", key === "all" || (idx >= 0 && i < idx));
      });
      var p = byKey[key];
      hudText.textContent = p ? p.num + " · " + p.name : key === "all" ? "전체 — 세 축과 기반" : "IGNITE 2026";
      aim(key);
    }

    var hotStory = null;
    function setHot(story) {
      if (hotStory === story) return;
      if (hotStory) { hotStory.li.classList.remove("is-hot"); hotStory.star.classList.remove("is-hot"); }
      hotStory = story;
      if (story) { story.li.classList.add("is-hot"); story.star.classList.add("is-hot"); }
    }

    // The step whose top has passed the reading line is the one being read; past the last one, the whole sky.
    function update() {
      st.raf = 0;
      // narrow: a little way below the pinned sky, so a block that lands right under it (scroll-margin) has passed it
      var sky = graphic.getBoundingClientRect().bottom;
      var line = matchMedia(kit.WIDE).matches ? window.innerHeight * 0.45 : sky + Math.max(48, (window.innerHeight - sky) * 0.3);
      var current = null;
      pillars.forEach(function (p) { if (p.block.getBoundingClientRect().top <= line) current = p; });
      var last = pillars[pillars.length - 1];
      var key = !current ? "intro" : current === last && last.block.getBoundingClientRect().bottom < line ? "all" : current.key;
      setStep(key);
      var story = null;
      if (current && key !== "all") {
        current.stories.forEach(function (x) {
          var r = x.li.getBoundingClientRect();
          if (r.top <= line && r.bottom > line - 40) story = x;
        });
      }
      setHot(story);
    }
    function onScroll() { if (!st.raf) st.raf = requestAnimationFrame(update); }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    // Pressing the sky takes the reading there.
    function go(n) {
      var key = n.dataset.key, p = byKey[key];
      if (!p) return;
      var story = n.dataset.i != null, target = story ? p.stories[Number(n.dataset.i)].li : p.block;
      // narrow: the sky is pinned on top, so a story lines up under it (scroll-margin) rather than mid-screen
      var block = story && matchMedia(kit.WIDE).matches ? "center" : "start";
      target.scrollIntoView({ behavior: reduced() ? "auto" : "smooth", block: block });
      if (story) kit.pick(target, false);
    }
    graphic.addEventListener("click", function (e) {
      var n = e.target.closest(".dg-sc-star, .dg-sc-node, .dg-sc-core");
      if (n) go(n);
    });
    // Tab can reach stars the camera has left out of view: look at the focused one's pillar meanwhile.
    graphic.addEventListener("focusin", function (e) {
      var n = e.target.closest(".dg-sc-star, .dg-sc-node, .dg-sc-core");
      if (!n) return;
      var r = n.getBoundingClientRect(), v = graphic.getBoundingClientRect();
      if (r.left < v.left || r.right > v.right || r.top < v.top || r.bottom > v.bottom) aim(n.dataset.key || "all");
    });
    graphic.addEventListener("focusout", function (e) {
      if (!graphic.contains(e.relatedTarget)) aim(st.step);
    });
    graphic.addEventListener("keydown", function (e) {
      if (e.key !== "Enter" && e.key !== " ") return;
      var n = e.target.closest(".dg-sc-star, .dg-sc-node, .dg-sc-core");
      if (!n) return;
      e.preventDefault();
      go(n);
    });
    pillars.forEach(function (p) {
      p.stories.forEach(function (x) {
        x.li.addEventListener("mouseenter", function () { x.star.classList.add("is-near"); });
        x.li.addEventListener("mouseleave", function () { x.star.classList.remove("is-near"); });
      });
    });

    var wide = matchMedia(kit.WIDE), rm = matchMedia(kit.REDUCED);
    function relabel() { relabels.forEach(function (draw) { draw(); }); }
    function still() { graphic.classList.toggle("is-still", rm.matches); }
    if (wide.addEventListener) { wide.addEventListener("change", relabel); rm.addEventListener("change", still); }
    still();
    update();

    return {
      bp: bp,
      reveal: function () { return null; },  // nothing is folded away
      dispose: function () {
        cancelAnimationFrame(st.raf);
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onScroll);
        if (wide.removeEventListener) { wide.removeEventListener("change", relabel); rm.removeEventListener("change", still); }
      }
    };
  }

  HOME.concepts.scrolly = build;
})();
