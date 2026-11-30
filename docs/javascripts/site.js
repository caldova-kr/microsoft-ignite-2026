/* Site-wide enhancements — vanilla JS, no dependencies.
 * Session notes: catalog meta card, Key announcements as status cards, image lightbox.
 * Home, notes index, session notes: blocks fade up as they scroll into view.
 * Everywhere: in-page links scroll smoothly.
 * Everywhere: ⌘K / Ctrl+K opens search (catalog page: focuses the catalog search box). */
(function () {
  "use strict";

  var PROGRESS = { done: "✅ 완료", review: "🔍 검토 중", draft: "✍️ 작성 중" };
  var BASIS = { transcript: "📝 transcript", video: "▶ video", slides: "🖼 slides", resources: "🔗 resources", catalog: "🗂 catalog" };
  var notesReq = null;

  function el(tag, attrs, children) {
    var n = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === "text") n.textContent = attrs[k];
      else if (k === "class") n.className = attrs[k];
      else n.setAttribute(k, attrs[k]);
    });
    (children || []).forEach(function (c) { if (c) n.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return n;
  }

  function siteRoot() {
    return (typeof __md_scope !== "undefined") ? __md_scope : new URL("../../", location.href);
  }

  /* ── note meta card ─────────────────────────────────────────────── */
  function metaCard(article) {
    var sheet = article.querySelector(".dg-factsheet");
    var h1 = article.querySelector("h1");
    var m = h1 && h1.textContent.match(/^\s*\[([^\]]+)\]/);
    if (!sheet || !m || sheet.dataset.enhanced) return;
    sheet.dataset.enhanced = "1";
    var code = m[1];
    notesReq = notesReq || fetch(new URL("sessions/notes.json", siteRoot())).then(function (r) { return r.ok ? r.json() : {}; })
      .catch(function () { return {}; });
    notesReq.then(function (notes) {
      var n = notes[code];
      if (!n) return;
      var chars = article.textContent.replace(/\s+/g, "").length;
      var readMin = Math.max(1, Math.round(chars / 500));
      var facts = el("div", { class: "dg-meta-facts" }, [
        el("span", { class: "dg-meta-type", text: n.y }),
        n.l ? el("span", { text: "Level " + n.l }) : null,
        n.d ? el("span", { text: "⏱ 세션 " + n.d + "분" }) : null,
        el("span", { text: "📖 읽기 약 " + readMin + "분" }),
        el("span", { class: "dg-meta-status dg-meta-status--" + n.pr, text: PROGRESS[n.pr] || n.pr })
      ]);
      var actions = el("div", { class: "dg-meta-actions" }, [
        n.v ? el("a", { class: "dg-meta-btn dg-meta-btn--primary", href: n.v, target: "_blank", rel: "noopener", text: "▶ 영상 보기" }) : null,
        el("a", { class: "dg-meta-btn", href: n.u, target: "_blank", rel: "noopener", text: "세션 페이지 ↗" }),
        n.k ? el("a", { class: "dg-meta-btn", href: n.k, target: "_blank", rel: "noopener", text: "🖼 슬라이드 ↗" }) : null
      ]);
      var card = el("aside", { class: "dg-meta-card", "aria-label": "세션 정보" }, [
        el("div", { class: "dg-meta-main" }, [
          facts,
          n.s.length ? el("p", { class: "dg-meta-speakers" }, [el("strong", { text: "Speakers " }), n.s.join(", ")]) : null,
          n.p.length ? el("p", { class: "dg-meta-topics" }, n.p.map(function (t) { return el("span", { class: "dg-chip", text: t }); })) : null,
          el("p", { class: "dg-meta-basis" }, [
            el("strong", { text: "근거 " }),
            n.sb.map(function (b) { return BASIS[b] || b; }).join(" · ") || "—",
            n.up ? "  ·  업데이트 " + n.up : ""
          ])
        ]),
        actions
      ]);
      sheet.after(card);
      sheet.classList.add("dg-factsheet--replaced");
      aim();   // the card is taller than the line it replaces
    });
  }

  /* ── Key announcements → status cards ───────────────────────────── */
  function statusClass(text) {
    var t = text.toLowerCase();
    if (/\bga\b|generally available/.test(t)) return "ga";
    if (t.indexOf("private") >= 0) return "preview-private";
    if (t.indexOf("preview") >= 0) return "preview";
    if (t.indexOf("limited") >= 0) return "limited";
    if (t.indexOf("roadmap") >= 0) return "roadmap";
    return "other";
  }

  function announcementCards(article) {
    var h2 = article.querySelector("h2#key-announcements");
    if (!h2 || h2.dataset.enhanced) return;
    h2.dataset.enhanced = "1";
    var group = "";
    for (var node = h2.nextElementSibling; node && node.tagName !== "H2"; node = node.nextElementSibling) {
      if (node.tagName === "H3") { group = node.textContent.replace(/¶$/, "").trim(); continue; }
      // Material may already have wrapped the table in .md-typeset__scrollwrap.
      var table = node.tagName === "TABLE" ? node : node.classList.contains("md-typeset__scrollwrap") ? node.querySelector("table") : null;
      if (!table) continue;
      var heads = Array.prototype.map.call(table.querySelectorAll("thead th"), function (th) { return th.textContent.trim(); });
      var col = function (name) { return heads.indexOf(name); };
      if (col("항목") < 0) continue;
      var grid = el("div", { class: "dg-announce-grid" });
      table.querySelectorAll("tbody tr").forEach(function (tr) {
        var cells = tr.children;
        var status = col("상태") >= 0 ? cells[col("상태")].textContent.trim() : group;
        var title = el("strong", { class: "dg-announce-title" });
        title.innerHTML = cells[col("항목")].innerHTML;
        var note = col("비고") >= 0 ? cells[col("비고")] : null;
        var basis = col("근거") >= 0 ? cells[col("근거")] : null;
        var noteP = null, basisP = null;
        if (note && note.textContent.trim() && note.textContent.trim() !== "—") {
          noteP = el("p", { class: "dg-announce-note" }); noteP.innerHTML = note.innerHTML;
        }
        if (basis && basis.textContent.trim()) {
          basisP = el("p", { class: "dg-announce-basis" }); basisP.innerHTML = basis.innerHTML;
        }
        grid.appendChild(el("div", { class: "dg-announce dg-announce--" + statusClass(status) }, [
          el("span", { class: "dg-announce-badge", text: status || "—" }), title, noteP, basisP
        ]));
      });
      node.replaceWith(grid);
      node = grid;
    }
  }

  /* ── image lightbox (<dialog>) ──────────────────────────────────── */
  var dialog = null, figures = [], current = 0;

  function ensureDialog() {
    if (dialog) return dialog;
    dialog = el("dialog", { class: "dg-lightbox", "aria-label": "이미지 크게 보기" }, [
      el("button", { type: "button", class: "dg-lb-close", "aria-label": "닫기", text: "✕" }),
      el("button", { type: "button", class: "dg-lb-prev", "aria-label": "이전 이미지", text: "‹" }),
      el("figure", {}, [el("img", { alt: "" }), el("figcaption")]),
      el("button", { type: "button", class: "dg-lb-next", "aria-label": "다음 이미지", text: "›" }),
      el("span", { class: "dg-lb-count" })
    ]);
    document.body.appendChild(dialog);
    dialog.querySelector(".dg-lb-close").addEventListener("click", function () { dialog.close(); });
    dialog.querySelector(".dg-lb-prev").addEventListener("click", function () { show(current - 1); });
    dialog.querySelector(".dg-lb-next").addEventListener("click", function () { show(current + 1); });
    dialog.addEventListener("click", function (e) { if (e.target === dialog) dialog.close(); });
    // Capture phase: Material's global keyboard handler would otherwise swallow Escape / arrows.
    document.addEventListener("keydown", function (e) {
      if (!dialog.open) return;
      if (e.key === "Escape") { e.preventDefault(); dialog.close(); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); show(current - 1); }
      else if (e.key === "ArrowRight") { e.preventDefault(); show(current + 1); }
      else return;
      e.stopPropagation();
    }, true);
    return dialog;
  }

  function show(i) {
    if (!figures.length) return;
    current = (i + figures.length) % figures.length;
    var img = figures[current].querySelector("img");
    var cap = figures[current].querySelector("figcaption");
    var d = ensureDialog();
    d.querySelector("img").src = img.currentSrc || img.src;
    d.querySelector("img").alt = img.alt;
    d.querySelector("figcaption").innerHTML = cap ? cap.innerHTML : "";
    d.querySelector(".dg-lb-count").textContent = (current + 1) + " / " + figures.length;
    var multi = figures.length > 1;
    d.querySelector(".dg-lb-prev").hidden = !multi;
    d.querySelector(".dg-lb-next").hidden = !multi;
    if (!d.open) d.showModal();
  }

  function lightbox(article) {
    figures = Array.prototype.filter.call(article.querySelectorAll("figure"), function (f) {
      var img = f.querySelector("img");
      return img && !img.closest("a") && !f.closest(".dg-lightbox");  // a linked image keeps its link
    });
    figures.forEach(function (f, i) {
      var img = f.querySelector("img");
      if (img.dataset.zoom) return;
      img.dataset.zoom = "1";
      img.tabIndex = 0;
      img.setAttribute("role", "button");
      img.setAttribute("aria-label", "크게 보기: " + img.alt);
      img.addEventListener("click", function () { show(i); });
      img.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); show(i); } });
    });
  }

  /* ── scroll reveal ──────────────────────────────────────────────── */
  // Blocks fade up each time they scroll in from below. A block is only ever hidden while it is off
  // screen, so nothing that has already painted flickers; without JS or with reduced motion nothing is hidden.
  var REVEAL_HOME = ".dg-hero-copy > *, .dg-hero-visual, .dg-home > .dg-section-heading, .dg-home > .dg-overview, " +
    ".dg-pillar-head, .dg-pillar-story, .dg-pillar-foot, .dg-home > .dg-source, .dg-home > .dg-cta";
  var revealer = null, revealNodes = [];

  function revealTargets(article) {
    if (article.querySelector(".dg-home")) return article.querySelectorAll(REVEAL_HOME);
    if (article.querySelector(".dg-note-list")) return article.querySelectorAll(".dg-note-card");
    if (!article.querySelector(".dg-factsheet")) return [];
    return Array.prototype.filter.call(article.children, function (n) {
      return !n.matches("h1, .dg-factsheet, .md-content__button, script, style");
    });
  }

  // Back to the untouched state: no reveal class, no stagger delay.
  function settle(node) {
    node.classList.remove("dg-reveal", "dg-reveal-in");
    node.style.animationDelay = "";
    if (!node.getAttribute("style")) node.removeAttribute("style");
  }

  function hide(node) {
    node.classList.remove("dg-reveal-in");
    node.classList.add("dg-reveal");
  }

  function rise(node, step) {
    node.style.animationDelay = step ? Math.min(step, 5) * 70 + "ms" : "";
    node.classList.replace("dg-reveal", "dg-reveal-in");
    // Something else owns the block's animation (the Agent's highlight, or motion was just reduced):
    // show it as it is, or the fade would start late, once that lets go.
    if (getComputedStyle(node).animationName.indexOf("dg-reveal-in") < 0) return settle(node);
    function done(e) {
      if (e.target !== node || e.animationName !== "dg-reveal-in") return;
      node.removeEventListener("animationend", done);
      node.removeEventListener("animationcancel", done);
      if (!node.classList.contains("dg-reveal")) settle(node);
    }
    node.addEventListener("animationend", done);
    node.addEventListener("animationcancel", done);
  }

  function reveal(article) {
    if (revealer) { revealer.disconnect(); revealer = null; }
    var nodes = Array.prototype.slice.call(revealTargets(article));
    revealNodes = [];
    if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // Nothing will bring a hidden block back, so leave none behind.
      nodes.forEach(settle);
      return;
    }
    if (!nodes.length) return;
    var fold = window.innerHeight;
    nodes.forEach(function (n) {
      var r = n.getBoundingClientRect();
      // Below the fold, or not rendered at all (the home page opened in its chat view).
      if (r.top >= fold || (!r.width && !r.height)) hide(n);
    });
    revealer = new IntersectionObserver(function (entries) {
      var step = 0;
      entries.forEach(function (e) {
        var node = e.target, top = e.boundingClientRect.top;
        // Coming in: fade up, in steps when several arrive together.
        if (e.isIntersecting) { if (node.classList.contains("dg-reveal")) rise(node, step++); }
        // Gone back below the screen: hide again, so it fades up the next time down.
        else if (top > 0) hide(node);
        // Scrolled past (anchor jump, restored scroll position): show it as it is.
        else if (top < 0) node.classList.remove("dg-reveal");
      });
    });
    nodes.forEach(function (n) { revealer.observe(n); });
    revealNodes = nodes;
  }

  // A jump (back to top, Home key) passes blocks without ever crossing the screen, so the observer
  // stays silent: hide again whatever ended up below.
  window.addEventListener("scrollend", function () {
    if (!revealer) return;
    var fold = window.innerHeight;
    revealNodes.forEach(function (n) { if (n.getBoundingClientRect().top >= fold) hide(n); });
  });

  /* ── in-page links scroll smoothly ──────────────────────────────── */
  // Material jumps to the target itself. The jump is undone and replaced by a smooth scroll within
  // the same click, before anything is painted. No page-wide scroll-behavior: that would also
  // animate Material's own jumps (instant navigation, restored scroll positions).
  var smooth = null;   // { id, page, off } while a link's scroll is on its way
  var clicked = null;  // { id, y } between the two click listeners below
  var boots = 0;       // how often Material has handed over a page since the full load

  // A different query is a different view (home mode, catalog filters), not a place on this page.
  function pageKey() { return location.pathname + location.search; }

  function smoothTo(id, viaCss) {
    var target = document.getElementById(id);
    if (!target) return;
    var root = document.documentElement;
    var me = { id: id, page: pageKey(), off: function () {
      clearTimeout(timer);
      window.removeEventListener("scrollend", me.off);
      root.style.scrollBehavior = "";
      if (smooth === me) smooth = null;
    } };
    var timer = setTimeout(me.off, 3000);   // no scrollend event, or nothing to scroll
    window.addEventListener("scrollend", me.off);
    if (viaCss) root.style.scrollBehavior = "smooth";
    smooth = me;
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  // The first in-page click after a full load: Material fetches and re-renders the page, then
  // jumps — too late to undo unseen, and aimed at the page before it is enhanced again (meta card,
  // announcement cards). Until then its jump is made smooth through CSS; here, once the page is
  // back, that is switched off and the scroll aimed at where the target really is.
  function smoothAgain() {
    if (!smooth) return;
    document.documentElement.style.scrollBehavior = "";
    aim();
  }

  // The page moved under a scroll that is still on its way: aim at where the target is now.
  function aim() {
    var target = smooth && smooth.page === pageKey() && document.getElementById(smooth.id);
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  // Before Material: note where the page is.
  document.addEventListener("click", function (e) {
    clicked = null;
    var link = e.target.closest ? e.target.closest("a[href]") : null;
    if (!link || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    // A new navigation takes over from a scroll that is still on its way.
    if (smooth) smooth.off();
    // Material's instant navigation rewrites "#id" to an absolute URL, so compare the parts.
    if (!link.hash || link.host !== location.host || link.pathname + link.search !== pageKey()) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    try { clicked = { id: decodeURIComponent(link.hash.slice(1)), y: window.scrollY }; } catch (err) { /* malformed hash */ }
  }, true);

  // After Material: take the jump back and scroll there instead. Scrolling directly also covers
  // Chrome dropping a link's own scroll when it starts while another smooth scroll is still running.
  window.addEventListener("click", function () {
    var c = clicked;
    clicked = null;
    if (!c || !document.getElementById(c.id)) return;
    var jumped = window.scrollY !== c.y;
    if (jumped) window.scrollTo({ top: c.y, behavior: "instant" });
    smoothTo(c.id, !jumped && boots === 1);
  });

  /* ── ⌘K / Ctrl+K ────────────────────────────────────────────────── */
  document.addEventListener("keydown", function (e) {
    if (!(e.metaKey || e.ctrlKey) || e.key.toLowerCase() !== "k") return;
    e.preventDefault();
    var catalogSearch = document.querySelector(".dg-catalog input[name=q]");
    if (catalogSearch) { catalogSearch.focus(); catalogSearch.select(); return; }
    var toggle = document.querySelector('[data-md-toggle="search"]');
    var input = document.querySelector(".md-search__input");
    if (toggle && input) {
      toggle.checked = true;
      toggle.dispatchEvent(new Event("change"));
      setTimeout(function () { input.focus(); input.select(); }, 50);
    }
  });

  // Material doesn't switch content tabs for anchors inside a hidden tab (e.g. TOC links), so open that tab first.
  function revealHash() {
    var id;
    try { id = decodeURIComponent(location.hash.slice(1)); } catch (e) { return; }
    var target = id && document.getElementById(id);
    var block = target && target.closest(".tabbed-block");
    if (!block) return;
    for (; block; block = block.parentElement.closest(".tabbed-block")) {  // nested tabs: open every ancestor tab
      var set = block.closest(".tabbed-set");
      var idx = Array.prototype.indexOf.call(block.parentElement.children, block);
      var input = set.querySelectorAll(":scope > input")[idx];
      if (input && !input.checked) {
        input.checked = true;
        input.dispatchEvent(new Event("change"));
      }
    }
    target.scrollIntoView();
  }
  window.addEventListener("hashchange", revealHash);
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href*="#"]');
    if (a && a.pathname === location.pathname) setTimeout(revealHash, 0);
  });

  function boot() {
    revealHash();
    boots++;
    var article = document.querySelector(".md-content__inner");
    if (!article) return;
    if (article.querySelector(".dg-factsheet")) {
      metaCard(article);
      announcementCards(article);
    }
    lightbox(article);
    reveal(article);
    if (smooth) setTimeout(smoothAgain, 0);
  }
  if (typeof document$ !== "undefined") document$.subscribe(boot); else document.addEventListener("DOMContentLoaded", boot);
  // The home page swapped its landing / chat view (chat.js): blocks that were hidden come back through the reveal.
  document.addEventListener("icn:homeview", function () {
    var article = document.querySelector(".md-content__inner");
    if (article) reveal(article);
  });
})();
