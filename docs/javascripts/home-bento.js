/* Home concept "벤토" (one of the home views; ?concept=bento shows it directly) — the pillars as a bento grid that opens tile by tile.
   Pattern: the bento grid (tiles of different sizes on one board) and the container transform from Material
   motion — a tile grows into the page it opens, drawn with the View Transitions API (the same API as the home
   view switch). The keynote tile sits in the middle, the three pillars and infrastructure around it; each tile
   shows its story headlines. Opening a tile morphs it into the pillar's block; the bar above it moves between
   pillars and back to the board. */
(function () {
  "use strict";

  var HOME = window.IgniteHome;
  if (!HOME) return;

  var AREA = { core: "c", ambition: "a", intelligence: "i", trust: "t", infra: "f" };
  var NAME = "dg-bento";

  function build(bp, kit) {
    var el = kit.el;
    var pillars = kit.readPillars(bp);
    if (!pillars) return null;
    var byKey = {};
    pillars.forEach(function (p) { byKey[p.key] = p; });
    // want: the tile being opened, known at once (a view transition applies the change a frame later)
    var st = { open: null, want: null, dead: false, tiles: {}, timers: [] };

    bp.classList.add("dg-blueprint--concept", "dg-concept--bento");
    var grid = el("div", "dg-bt-grid", bp);
    var detail = el("div", "dg-bt-detail", bp);
    detail.hidden = true;
    detail.setAttribute("role", "region");
    detail.setAttribute("aria-label", "펼친 영역");

    pillars.forEach(function (p) {
      var tile = el("div", "dg-bt-tile dg-pillar--" + p.key, grid);
      tile.style.gridArea = AREA[p.key] || "auto";
      var open = el("button", "dg-bt-open", tile);
      open.type = "button";
      open.dataset.key = p.key;
      open.setAttribute("aria-controls", p.block.id);
      open.setAttribute("aria-expanded", "false");
      open.setAttribute("aria-label", p.num + " " + p.name + " — " + p.title + " 펼치기");
      var num = el("span", "dg-bt-num", tile, p.num);
      num.setAttribute("aria-hidden", "true");
      if (p.key === "core") {
        var img = p.block.querySelector("img");
        if (img) {
          var bg = el("img", "dg-bt-bg", tile);
          bg.src = img.currentSrc || img.src;
          bg.alt = "";
          bg.loading = "lazy";
        }
      }
      el("p", "dg-bt-k", tile, p.num + " · " + p.name);
      el("p", "dg-bt-t", tile, p.title);
      if (p.key === "core") {
        var q = p.block.querySelector("blockquote p");
        if (q) el("p", "dg-bt-quote", tile, q.textContent.trim());
      }
      if (p.stories.length) {
        var list = el("ol", "dg-bt-stories", tile);
        p.stories.forEach(function (story, i) {
          var b = el("button", "dg-bt-story", el("li", "", list));
          b.type = "button";
          b.dataset.key = p.key;
          b.dataset.i = i;
          el("span", "dg-bt-story-n", b, String(i + 1));
          el("span", "", b, story.title);
        });
      }
      el("span", "dg-bt-more", tile, p.stories.length ? "이야기 " + p.stories.length : "인용 · 키노트 슬라이드");
      st.tiles[p.key] = tile;
    });

    // the opened tile: a bar to move between pillars, then the pillar's own block
    var bar = el("div", "dg-bt-bar", detail);
    var back = el("button", "dg-bt-back", bar, "← 전체 보기");
    back.type = "button";
    var tabBox = el("div", "dg-bp-tabs", bar);
    var tabs = pillars.map(function (p) {
      var t = el("button", "dg-bp-tab dg-pillar--" + p.key, tabBox);
      t.type = "button";
      t.dataset.key = p.key;
      t.setAttribute("aria-controls", p.block.id);
      t.setAttribute("aria-pressed", "false");
      el("b", "", t, p.num);
      el("span", "", t, p.name);
      return t;
    });
    var body = el("div", "dg-bt-body", detail);
    pillars.forEach(function (p) {
      body.appendChild(p.block);
      var h = p.block.querySelector("h2, h3");
      if (h) h.tabIndex = -1;
    });

    /* ── opening and closing ──────────────────────────────────────── */

    function reduced() { return matchMedia(kit.REDUCED).matches; }

    // Run a DOM change as a view transition: `from` carries the shared name before, `to()` after.
    function morph(change, from, to) {
      if (!document.startViewTransition || reduced()) { change(); return Promise.resolve(); }
      if (from) from.style.viewTransitionName = NAME;
      var vt = document.startViewTransition(function () {
        if (from) from.style.viewTransitionName = "";
        change();
        var t = to && to();
        if (t) t.style.viewTransitionName = NAME;
      });
      return vt.finished.catch(function () {}).then(function () {
        bp.querySelectorAll("[style*='view-transition-name']").forEach(function (n) { n.style.viewTransitionName = ""; });
      });
    }

    function show(key) {
      st.open = st.want = key;
      detail.className = "dg-bt-detail dg-pillar--" + key;
      pillars.forEach(function (q) { q.block.classList.toggle("is-active", q.key === key); });
      tabs.forEach(function (t) { t.setAttribute("aria-pressed", String(t.dataset.key === key)); });
      grid.querySelectorAll(".dg-bt-open").forEach(function (b) { b.setAttribute("aria-expanded", String(b.dataset.key === key)); });
    }

    function expand(key, opts) {
      opts = opts || {};
      if (!byKey[key]) return Promise.resolve();
      if (st.open) { show(key); focusHead(key, opts); return Promise.resolve(); }  // already open: swap in place
      st.want = key;
      return morph(function () {
        if (st.want !== key || st.dead) return;  // Escape before the change landed
        show(key);
        grid.hidden = true;
        detail.hidden = false;
        bp.classList.add("is-expanded");
        if (opts.scroll !== false) {
          var top = bp.getBoundingClientRect().top;
          if (top < 0 || top > window.innerHeight * 0.4) bp.scrollIntoView({ block: "start" });
        }
      }, st.tiles[key], function () { return detail; }).then(function () { if (st.open === key) focusHead(key, opts); });
    }

    function focusHead(key, opts) {
      if (!opts.focus) return;
      var h = byKey[key].block.querySelector("h2, h3");
      if (h) h.focus({ preventScroll: true });
    }

    function collapse() {
      var key = st.open;
      if (!key) return;
      st.want = null;
      morph(function () {
        if (st.dead) return;
        st.open = null;
        detail.hidden = true;
        grid.hidden = false;
        bp.classList.remove("is-expanded");
        pillars.forEach(function (q) { q.block.classList.remove("is-active"); });
        grid.querySelectorAll(".dg-bt-open").forEach(function (b) { b.setAttribute("aria-expanded", "false"); });
        var r = st.tiles[key].getBoundingClientRect();
        if (r.top < 0 || r.bottom > window.innerHeight) st.tiles[key].scrollIntoView({ block: "center" });
      }, detail, function () { return st.tiles[key]; }).then(function () {
        if (st.dead) return;
        var b = st.tiles[key].querySelector(".dg-bt-open");
        if (b && (bp.contains(document.activeElement) || document.activeElement === document.body)) b.focus({ preventScroll: true });
      });
    }

    grid.addEventListener("click", function (e) {
      var s = e.target.closest(".dg-bt-story");
      if (s) {
        var story = byKey[s.dataset.key].stories[Number(s.dataset.i)];
        expand(s.dataset.key).then(function () {
          if (st.dead) return;
          st.timers.push(setTimeout(function () {
            if (st.dead || st.open !== s.dataset.key || detail.hidden) return;  // closed (Escape, 전체 보기) meanwhile
            kit.pick(story.li);
            kit.focusOn(story.li);  // the pressed tile is hidden now: focus goes on to what it opened
          }, 60));
        });
        return;
      }
      var o = e.target.closest(".dg-bt-open");
      if (o) expand(o.dataset.key, { focus: true });
    });
    detail.addEventListener("click", function (e) {
      var t = e.target.closest(".dg-bp-tab");
      if (t) { expand(t.dataset.key, { focus: true }); return; }
      if (e.target.closest(".dg-bt-back")) collapse();
    });
    // On the document: focus may be outside the board (the page, the tabs) when Escape is pressed.
    function onKey(e) {
      if (e.key !== "Escape" || !st.want || !bp.isConnected) return;
      if (e.target.closest && e.target.closest("input, textarea, select, .icn-chat")) return;
      e.preventDefault();
      if (st.open) collapse(); else st.want = null;  // still opening: call it off
    }
    document.addEventListener("keydown", onKey);

    return {
      bp: bp,
      reveal: function (target) {
        var block = target.closest(".dg-pillar");
        var p = block && byKey[(/dg-pillar--(\w+)/.exec(block.className) || [])[1]];
        if (!p) return null;
        if (st.open !== p.key) {
          // no morph here: the caller scrolls right away
          show(p.key);
          grid.hidden = true;
          detail.hidden = false;
          bp.classList.add("is-expanded");
        }
        return target === p.block ? bp : target;
      },
      dispose: function () {
        st.dead = true;
        st.timers.forEach(clearTimeout);
        document.removeEventListener("keydown", onKey);
      }
    };
  }

  HOME.concepts.bento = build;
})();
