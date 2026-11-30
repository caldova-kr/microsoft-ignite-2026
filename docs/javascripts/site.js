/* Site-wide enhancements — vanilla JS, no dependencies.
 * Session notes: catalog meta card (speaker tooltips), Key announcements as status cards, Related sessions as
 * teaser cards, supplements as tooltips, section heads and term lists laid out, status badges in tables, image lightbox.
 * Home, notes index, session notes: blocks fade up as they scroll into view.
 * Everywhere: in-page links scroll smoothly.
 * Everywhere: ⌘K / Ctrl+K opens search (catalog page: focuses the catalog search box). */
(function () {
  "use strict";

  // A finished note needs no label; only an unfinished one says so.
  var PROGRESS = { review: "🔍 검토 중", draft: "✍️ 작성 중" };
  // What the note was written from (frontmatter source_basis), session material first.
  var BASIS = { video: "▶ 세션 영상", transcript: "📝 트랜스크립트", slides: "🖼 슬라이드", resources: "🔗 세션 자료", catalog: "🗂 카탈로그" };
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

  function loadNotes() {
    notesReq = notesReq || fetch(new URL("sessions/notes.json", siteRoot())).then(function (r) { return r.ok ? r.json() : {}; })
      .catch(function () { return {}; });
    return notesReq;
  }

  /* ── note meta card ─────────────────────────────────────────────── */
  // Speaker names. A speaker with a C-level title (catalog/speakers.json) or on the hand-kept list
  // (catalog/notable-speakers.yml) gets a tooltip on hover or focus: title, company, and the official
  // Microsoft profile if there is one. Everyone else stays plain text.
  // Escape puts the tooltip away without moving the pointer or focus; it comes back when the pointer
  // or the focus next enters the name.
  var tips = 0;
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    Array.prototype.forEach.call(document.querySelectorAll(".dg-who:hover, .dg-who:focus-within"), function (who) {
      // Focus on the profile link inside goes back to the name before the bubble is hidden under it.
      var name = who.querySelector(".dg-who-name");
      if (who.contains(document.activeElement) && document.activeElement !== name) name.focus();
      who.classList.add("dg-who--off");
    });
  });
  // The tooltip hangs under its own name, so the pointer reaches it without leaving. Near the edge
  // of the card it is pulled back in.
  function placeTip(wrap) {
    var tip = wrap.querySelector(".dg-tip"), card = wrap.closest(".dg-meta-card") || document.documentElement;
    tip.style.removeProperty("--dg-tip-shift");
    var over = tip.getBoundingClientRect().right - (card.getBoundingClientRect().right - 8);
    if (over > 0) tip.style.setProperty("--dg-tip-shift", over + "px");
  }
  function speakerList(n) {
    var out = [];
    n.s.forEach(function (name, i) {
      var who = (n.sp || {})[name];
      if (i) out.push(", ");
      if (!who) { out.push(name); return; }
      var id = "dg-tip-" + (++tips);
      var wrap = el("span", { class: "dg-who" }, [
        el("button", { type: "button", class: "dg-who-name", "aria-describedby": id, text: name }),
        el("span", { class: "dg-tip", role: "tooltip", id: id }, [
          el("strong", { text: name }),
          who.j || who.c ? el("span", { class: "dg-tip-role", text: [who.j, who.c].filter(Boolean).join(" · ") }) : null,
          who.u ? el("a", { class: "dg-tip-link", href: who.u, target: "_blank", rel: "noopener", text: "Microsoft 공식 프로필 ↗" }) : null
        ])
      ]);
      var visit = function () { wrap.classList.remove("dg-who--off"); placeTip(wrap); };
      wrap.addEventListener("mouseenter", visit);
      wrap.addEventListener("focusin", function (e) { if (!wrap.contains(e.relatedTarget)) visit(); });
      out.push(wrap);
    });
    return out;
  }

  function metaCard(article) {
    var sheet = article.querySelector(".dg-factsheet");
    var h1 = article.querySelector("h1");
    var m = h1 && h1.textContent.match(/^\s*\[([^\]]+)\]/);
    if (!sheet || !m || sheet.dataset.enhanced) return;
    sheet.dataset.enhanced = "1";
    var code = m[1];
    loadNotes().then(function (notes) {
      var n = notes[code];
      if (!n) return;
      var chars = article.textContent.replace(/\s+/g, "").length;
      var readMin = Math.max(1, Math.round(chars / 500));
      var facts = el("div", { class: "dg-meta-facts" }, [
        el("span", { class: "dg-meta-type", text: n.y }),
        n.l ? el("span", { text: "Level " + n.l }) : null,
        n.d ? el("span", { text: "⏱ 세션 " + n.d + "분" }) : null,
        el("span", { text: "📖 읽기 약 " + readMin + "분" }),
        PROGRESS[n.pr] ? el("span", { class: "dg-meta-status dg-meta-status--" + n.pr, text: PROGRESS[n.pr] }) : null
      ]);
      var actions = el("div", { class: "dg-meta-actions" }, [
        n.v ? el("a", { class: "dg-meta-btn dg-meta-btn--primary", href: n.v, target: "_blank", rel: "noopener", text: "▶ 영상 보기" }) : null,
        el("a", { class: "dg-meta-btn", href: n.u, target: "_blank", rel: "noopener", text: "세션 페이지 ↗" }),
        n.k ? el("a", { class: "dg-meta-btn", href: n.k, target: "_blank", rel: "noopener", text: "🖼 슬라이드 ↗" }) : null
      ]);
      var card = el("aside", { class: "dg-meta-card", "aria-label": "세션 정보" }, [
        el("div", { class: "dg-meta-main" }, [
          facts,
          n.s.length ? el("p", { class: "dg-meta-speakers" }, [el("strong", { text: "Speakers " })].concat(speakerList(n))) : null,
          n.p.length ? el("p", { class: "dg-meta-topics" }, n.p.map(function (t) { return el("span", { class: "dg-chip", text: t }); })) : null,
          el("p", { class: "dg-meta-basis" }, [
            el("strong", { text: "정리에 쓴 자료 " }),
            Object.keys(BASIS).filter(function (b) { return n.sb.indexOf(b) >= 0; }).map(function (b) { return BASIS[b]; }).join(" · ") || "—",
            n.up ? "  ·  업데이트 " + n.up : ""
          ])
        ]),
        actions
      ]);
      sheet.after(card);
      sheet.classList.add("dg-factsheet--replaced");
      aim();   // the card is taller than the line it replaces
      alignHash();
    });
  }

  /* ── Key announcements → status cards ───────────────────────────── */
  // Only a status stated as such gets a status colour: the text has to be the status itself, with at
  // most a qualifier in brackets ("Public Preview (Frontier)"). "GA 예정", "GA 명시 없음" and the like
  // mention a status without being in it, so they stay plain.
  var STATUS = {
    "ga": "ga", "generally available": "ga", "preview": "preview", "public preview": "preview",
    "private preview": "preview-private", "limited availability": "limited", "roadmap": "roadmap"
  };
  function statusClass(text) {
    return STATUS[text.toLowerCase().replace(/\s*[(（][^)）]*[)）]\s*$/, "").trim()] || "other";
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

  /* ── supplements → tooltips ─────────────────────────────────────── */
  // A note from outside the session interrupts the reading, so it shrinks to a small trigger.
  // A short one opens as a tooltip over the text: on hover or focus, and a click keeps it open
  // until a click elsewhere or Escape. One with a table is too much for a tooltip and opens in place.
  // Find-in-page still reaches a closed one where the browser supports hidden="until-found".
  var sups = 0, shown = null;   // shown: the tooltip that is up
  document.addEventListener("click", function (e) { if (shown && !shown.box.contains(e.target)) shown.set(""); });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape" || !shown) return;
    var me = shown, inside = me.box.contains(document.activeElement);
    me.set("");
    // Focus was on a link inside the bubble, which is hidden now: hand it back to the trigger, without peeking again.
    if (inside) { me.quiet = true; me.title.focus(); me.quiet = false; }
  });

  function supplements(article) {
    shown = null;
    Array.prototype.forEach.call(article.querySelectorAll(".admonition.supplement"), function (box) {
      var title = box.querySelector(".admonition-title");
      if (!title || title.parentNode !== box || box.dataset.enhanced) return;
      box.dataset.enhanced = "1";
      var body = el("div", { class: "dg-sup-body", id: "dg-sup-" + (++sups) });
      while (title.nextSibling) body.appendChild(title.nextSibling);
      box.appendChild(body);
      var text = body.textContent.replace(/\s+/g, " ").trim();
      var tip = text.length <= 800 && !body.querySelector("table, pre, figure, mark");
      var label = el("span", { class: "dg-sup-label" });
      while (title.firstChild) label.appendChild(title.firstChild);
      title.appendChild(label);
      if (!tip) title.appendChild(el("span", { class: "dg-sup-preview", "aria-hidden": "true", text: text.slice(0, 160) }));
      title.setAttribute("role", "button");
      title.setAttribute("tabindex", "0");
      title.setAttribute("aria-controls", body.id);
      box.classList.add("dg-sup", tip ? "dg-sup--tip" : "dg-sup--fold");
      var timer = 0, state = "";
      var me = { box: box, title: title, set: set, quiet: false, pinned: false };
      // A tooltip pinned by a click stays until a click elsewhere or Escape: passing over another one does not replace it.
      function free() { return !shown || shown === me || !shown.pinned; }

      // Keep the bubble on screen: pull it left when it would run off, put it above when there is no room below.
      function place() {
        body.style.removeProperty("--dg-sup-shift");
        box.classList.remove("dg-sup--up");
        var r = body.getBoundingClientRect();
        var over = r.right - (document.documentElement.clientWidth - 8);
        if (over > 0) body.style.setProperty("--dg-sup-shift", over + "px");
        if (r.bottom > window.innerHeight - 8 && box.getBoundingClientRect().top - r.height - 16 > 110) box.classList.add("dg-sup--up");
      }

      function set(next) {   // "" closed · "peek" shown while hovered or focused · "open" kept open
        clearTimeout(timer);
        state = next;
        me.pinned = state === "open";
        box.classList.toggle("dg-sup--open", state === "open");
        box.classList.toggle("dg-sup--peek", state === "peek");
        title.setAttribute("aria-expanded", String(!!state));
        if (state) body.removeAttribute("hidden"); else body.setAttribute("hidden", "until-found");
        if (!tip) return;
        if (!state) { if (shown === me) shown = null; return; }
        if (shown && shown !== me) shown.set("");
        shown = me;
        place();
      }

      // One tooltip is up at a time, so a note with a search hit opens in place instead: every hit on
      // the page stays readable. Material marks the hits after the page is enhanced, hence the observer.
      function inline() {
        if (!tip) return;
        tip = false;
        if (shown === me) shown = null;
        body.style.removeProperty("--dg-sup-shift");
        box.classList.remove("dg-sup--tip", "dg-sup--peek", "dg-sup--up");
        box.classList.add("dg-sup--fold");
        title.appendChild(el("span", { class: "dg-sup-preview", "aria-hidden": "true", text: text.slice(0, 160) }));
      }
      new MutationObserver(function () {
        if (!body.querySelector("mark")) return;
        inline();
        if (state !== "open") set("open");
      }).observe(body, { childList: true, subtree: true });

      title.addEventListener("click", function () { set(state === "open" ? "" : "open"); });
      title.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); set(state === "open" ? "" : "open"); }
      });
      body.addEventListener("beforematch", function () { set("open"); });
      if (tip) {
        title.addEventListener("focus", function () { if (tip && !state && !me.quiet && free()) set("peek"); });
        box.addEventListener("focusout", function (e) { if (tip && state === "peek" && !box.contains(e.relatedTarget)) set(""); });
        if (matchMedia("(hover: hover)").matches) {
          box.addEventListener("mouseenter", function () {
            clearTimeout(timer);
            if (tip && !state) timer = setTimeout(function () { if (tip && free()) set("peek"); }, 120);
          });
          box.addEventListener("mouseleave", function () {
            clearTimeout(timer);
            if (tip && state === "peek" && !box.contains(document.activeElement)) timer = setTimeout(function () { set(""); }, 220);
          });
        }
      }
      // A search hit inside (Material marks them) must not stay closed.
      set(body.querySelector("mark") ? "open" : "");
    });
  }

  /* ── TL;DR ──────────────────────────────────────────────────────── */
  // When the summary opens with a whole sentence in bold, that sentence is the note's claim: it
  // gets a line of its own, set larger (notes.css).
  function tldrClaim(article) {
    var first = article.querySelector("h2#tldr + blockquote > p:first-child");
    var claim = first && first.firstChild;
    if (claim && claim.nodeType === 1 && claim.tagName === "STRONG" && /[.!?。]["”’)]?$/.test(claim.textContent.trim())) claim.classList.add("dg-tldr-claim");
  }

  /* ── section heads · lead-in lists · status pills ───────────────── */
  // Text that only separates two parts on one line ("A — B", "term: text") stays in the page for
  // copying, search and the Agent, but is not drawn once the parts are laid out apart.
  function sep(text) { return el("span", { class: "dg-sep", text: text }); }

  // "### Intelligence ① Product — what it means" is three things on one line: where it belongs, the
  // name, and the point. They are set apart: a small label, the name, and the point as a line below.
  function sectionHeads(article) {
    Array.prototype.forEach.call(article.querySelectorAll("h3"), function (h) {
      if (h.dataset.parts || h.closest(".admonition, .dg-next-list")) return;
      h.dataset.parts = "1";
      var link = h.querySelector(":scope > .headerlink");
      var first = h.firstChild;
      var k = first && first.nodeType === 3 && first.textContent.match(/^\s*(?:((?:[^\s\d①-⑳][^①-⑳]{0,23}\s)?[①-⑳])\s+|(\d+)\.\s+)/);   // the category may be in any script
      if (k) {
        first.textContent = first.textContent.slice(k[0].length);
        h.insertBefore(el("span", { class: "dg-head-kicker", text: k[1] || ("0" + k[2]).slice(-2) }), first);
        h.insertBefore(sep(k[1] ? " " : ". "), first);
      }
      var cut = null;
      Array.prototype.some.call(h.childNodes, function (n) {
        var at = n.nodeType === 3 ? n.textContent.search(/\s[—–]\s/) : -1;
        if (at >= 0) cut = n.splitText(at);
        return at >= 0;
      });
      if (!k && !cut) return;
      h.classList.add("dg-head");
      var name = el("span", { class: "dg-head-title" });
      h.insertBefore(name, first);
      while (name.nextSibling && name.nextSibling !== cut && name.nextSibling !== link) name.appendChild(name.nextSibling);
      if (!cut) return;
      var dash = cut.textContent.match(/^\s[—–]\s*/)[0];
      cut.textContent = cut.textContent.slice(dash.length);
      var deck = el("span", { class: "dg-head-deck" });
      h.insertBefore(sep(dash), cut);
      h.insertBefore(deck, cut);
      while (deck.nextSibling && deck.nextSibling !== link) deck.appendChild(deck.nextSibling);
    });
  }

  // "**term**: explanation" bullets.
  //  - a list made only of them reads as a table: term in one column, explanation in the other
  //    (a numbered list becomes steps: number, title, text);
  //  - "**의미**: …" is the so-what of its section and stands out as a box;
  //  - elsewhere a long one gets its term on a line of its own.
  function leadOf(li) {
    var holder = li.firstElementChild && li.firstElementChild.tagName === "P" ? li.firstElementChild : li;
    var term = holder.firstChild;
    while (term && term.nodeType === 3 && !term.textContent.trim()) term = term.nextSibling;
    var rest = term && term.nextSibling;
    if (!term || term.nodeType !== 1 || term.tagName !== "STRONG" || !rest || rest.nodeType !== 3) return null;
    var m = rest.textContent.match(/^\s*([:：—–])\s*/);
    return m ? { holder: holder, term: term, rest: rest, mark: m[0], colon: /[:：]/.test(m[1]), takeaway: term.textContent.trim() === "의미" } : null;
  }

  function leadIns(article) {
    Array.prototype.forEach.call(article.querySelectorAll("ul, ol"), function (list) {
      if (list.dataset.lead || list.closest("table, .dg-next-list, .dg-sup-body, .dg-meta-card")) return;
      list.dataset.lead = "1";
      var items = Array.prototype.filter.call(list.children, function (li) { return li.tagName === "LI"; });
      var leads = items.map(leadOf);
      var rows = leads.filter(function (l) { return l && !l.takeaway; }).length;
      var plain = items.some(function (li, i) {
        return !leads[i] || li.querySelector("ul, ol, pre, table, figure, .admonition") || li.querySelectorAll(":scope > p").length > 1;
      });
      var kind = plain || rows < 2 ? "" : list.tagName === "OL" ? "dg-steps" : "dg-spec";
      if (kind) list.classList.add(kind);
      leads.forEach(function (lead, i) {
        if (!lead || !(kind || lead.takeaway || (lead.colon && lead.holder.textContent.length >= 90))) return;
        lead.rest.textContent = lead.rest.textContent.slice(lead.mark.length);
        var term = el("span", { class: "dg-term" });
        lead.holder.insertBefore(term, lead.term);
        term.appendChild(lead.term);
        term.appendChild(sep(lead.mark));
        if (lead.takeaway) { items[i].classList.add("dg-takeaway"); return; }
        if (!kind) return;
        var text = el("span", { class: "dg-desc" });
        while (term.nextSibling) text.appendChild(term.nextSibling);
        lead.holder.appendChild(text);
        lead.holder.classList.add("dg-row");
      });
    });
  }

  // A 상태 column reads faster as badges (GA · Preview …) than as words among words.
  function statusPills(article) {
    Array.prototype.forEach.call(article.querySelectorAll("table"), function (table) {
      if (table.dataset.pills) return;
      table.dataset.pills = "1";
      var col = Array.prototype.map.call(table.querySelectorAll("thead th"), function (th) { return th.textContent.trim(); }).indexOf("상태");
      if (col < 0) return;
      Array.prototype.forEach.call(table.querySelectorAll("tbody tr"), function (tr) {
        var cell = tr.children[col], text = cell ? cell.textContent.trim() : "";
        var kind = text && text.length <= 24 ? statusClass(text) : "other";
        if (kind === "other" || cell.children.length) return;
        cell.textContent = "";
        cell.appendChild(el("span", { class: "dg-status dg-status--" + kind, text: text }));
      });
    });
  }

  /* ── Related sessions → teaser cards ────────────────────────────── */
  // A related session that has a note here becomes a card into that note: what it is about in one
  // line (its home story, else the note's description), what it covers on hover. The others keep
  // their link to the session page. The list stays a list, so it works without this as well.
  function relatedCards(article) {
    var h2 = article.querySelector("h2#related-sessions");
    var h1 = article.querySelector("h1");
    var own = h1 && h1.textContent.match(/^\s*\[([^\]]+)\]/);
    if (!h2 || !own || h2.dataset.enhanced) return;
    h2.dataset.enhanced = "1";
    var list = h2.nextElementSibling;
    while (list && list.tagName !== "UL" && list.tagName !== "H2") list = list.nextElementSibling;
    if (!list || list.tagName !== "UL") return;
    loadNotes().then(function (notes) {
      var rel = (notes[own[1]] || {}).rel || {};
      var codes = [];
      Array.prototype.forEach.call(list.children, function (li) {
        var link = li.querySelector("a[href]");
        var m = link && link.href.match(/\/sessions\/([A-Z]+\d+[A-Z0-9]*)(?=[-\/?#]|$)/);
        if (!m || m[1] === own[1]) return;
        var code = m[1], note = notes[code] && notes[code].n ? notes[code] : null, facts = note || rel[code] || {};
        var name = link.textContent.replace(new RegExp("^\\s*" + code + "\\s*[—–:-]\\s*"), "").trim();
        // What the author wrote after the link: why this session follows from the note.
        var why = el("p", { class: "dg-next-why" });
        while (link.nextSibling) why.appendChild(link.nextSibling);
        if (why.firstChild && why.firstChild.nodeType === 3) why.firstChild.textContent = why.firstChild.textContent.replace(/^\s*[—–:·-]\s*/, "");
        var meta = el("p", { class: "dg-next-meta" }, [
          el("code", { text: code }),
          facts.y ? el("span", { text: facts.y }) : null,
          facts.d ? el("span", { text: facts.d + "분" }) : null,
          note ? el("span", { class: "dg-next-tag", text: "📖 노트 있음" }) : null
        ]);
        var body = el("div", { class: "dg-next-body" }, [meta]);
        li.textContent = "";
        li.className = "dg-next " + (note ? "dg-next--note" : "dg-next--session");
        if (note) {
          var hook = note.hk || { t: name || note.t, x: note.ds };
          if (note.im) li.appendChild(el("span", { class: "dg-next-thumb" }, [el("img", { src: new URL("sessions/" + note.im, siteRoot()).href, alt: "", loading: "lazy" })]));
          body.appendChild(el("a", { class: "dg-next-title", href: new URL("sessions/" + note.n + "/", siteRoot()).href, text: hook.t }));
          if (hook.x) body.appendChild(el("p", { class: "dg-next-hook", text: hook.x }));
          if (note.hk) body.appendChild(el("p", { class: "dg-next-name", text: name || note.t }));
          if (note.h && note.h.length) body.appendChild(el("div", { class: "dg-next-more" }, [el("ul", { class: "dg-next-points" }, note.h.map(function (h) { return el("li", { text: h }); }))]));
        } else {
          link.className = "dg-next-title";
          link.textContent = name;
          body.appendChild(link);
        }
        if (why.textContent.trim()) body.appendChild(why);
        if (note) body.appendChild(el("p", { class: "dg-next-foot" }, [
          el("span", { class: "dg-next-cta", text: "노트 읽기 " }, [el("span", { "aria-hidden": "true", text: "→" })]),
          el("a", { class: "dg-next-ext", href: note.u, target: "_blank", rel: "noopener", text: "세션 페이지 ↗" })
        ]));
        li.appendChild(body);
        codes.push(code);
      });
      if (!codes.length) return;
      list.classList.add("dg-next-list");
      // The Agent answers on the reader's own Copilot requests, so the question is only handed over.
      // chat.js loads after this script, and may be ready before or after notes.json arrives.
      var askRow = function () {
        if (!list.isConnected || list.querySelector(".dg-next-ask-row")) return;
        var ask = el("button", { type: "button", class: "dg-next-ask", text: "💬 다음에 볼 세션, Agent 에게 물어보기" });
        ask.addEventListener("click", function () {
          window.IgniteChat.ask("이 노트(" + own[1] + ") 다음에 볼 만한 세션을 추천해 줘. 관련 세션은 " + codes.join(", ") + " 이야. 각각 이 노트와 어떻게 이어지는지도 알려 줘.");
        });
        list.appendChild(el("li", { class: "dg-next-ask-row" }, [ask]));
      };
      if (window.IgniteChat && window.IgniteChat.ask) askRow();
      else document.addEventListener("icn:chatready", askRow, { once: true });
      aim();   // the cards are taller than the list they replace
      alignHash();
    });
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
    // The re-render below swaps the page under the scroll and can end it early: in that case the
    // scroll is only over once it has been aimed again (smoothAgain).
    if (viaCss) root.style.scrollBehavior = "smooth"; else window.addEventListener("scrollend", me.off);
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
    window.addEventListener("scrollend", smooth.off);
    aim();
  }

  // The page moved under a scroll that is still on its way: aim at where the target is now.
  function aim() {
    var target = smooth && smooth.page === pageKey() && document.getElementById(smooth.id);
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  // Arriving at "#section" (a full load, or a link from another page): the browser jumps there
  // first, then the page is enhanced (cards go in, supplements fold), which moves the section. Put
  // it back — unless the reader has moved on. The section is remembered at the time of the request,
  // because Material rewrites the URL's hash to whatever heading is on screen (navigation.tracking).
  var arrival = location.hash ? { page: pageKey(), id: hashId(location.hash) } : null;
  var touched = false;
  ["wheel", "touchmove", "keydown", "mousedown"].forEach(function (type) {
    window.addEventListener(type, function () { touched = true; }, { passive: true, capture: true });
  });
  function hashId(hash) {
    try { return decodeURIComponent(hash.slice(1)); } catch (err) { return ""; }
  }
  // Back / forward is different: Material puts the page at the scroll position it saved for that
  // history entry, on the page as fetched, and enhancing the page then moves what was there. So the
  // saved position is put back instead. When the entry carries none (navigation.tracking replaces
  // the entry's state when it rewrites the hash, and Material then shows the top of the page), the
  // heading the URL names is the nearest thing to where the reader was. An anchor asked for earlier
  // is forgotten either way. (A clicked "#link" fires popstate too, right after the click: not that one.)
  var restore = null, clickAt = -1e4;
  window.addEventListener("popstate", function (e) {
    if (performance.now() - clickAt < 500) return;
    var id = hashId(location.hash);
    restore = e.state && typeof e.state.y === "number" ? { page: pageKey(), y: e.state.y } : null;
    arrival = !restore && id ? { page: pageKey(), id: id } : null;
  });
  function alignHash() {
    if (touched || smooth) return;
    if (restore && restore.page === pageKey()) {
      if (Math.abs(window.scrollY - restore.y) > 2) window.scrollTo({ top: restore.y, behavior: "instant" });
      return;
    }
    if (!arrival || arrival.page !== pageKey()) return;
    var target = document.getElementById(arrival.id);
    if (!target || !target.getClientRects().length) return;
    var gap = target.getBoundingClientRect().top - parseFloat(getComputedStyle(target).scrollMarginTop);
    if (Math.abs(gap) > 2) target.scrollIntoView();
  }

  // Before Material: note where the page is.
  document.addEventListener("click", function (e) {
    clicked = null;
    var link = e.target.closest ? e.target.closest("a[href]") : null;
    if (!link || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    clickAt = performance.now();
    restore = null;
    // A new navigation takes over from a scroll that is still on its way.
    if (smooth) smooth.off();
    // Material's instant navigation rewrites "#id" to an absolute URL, so compare the parts.
    var id = link.host === location.host ? hashId(link.hash) : "";
    var here = link.pathname + link.search === pageKey();
    // Kept for this page as well: if Material re-renders it, alignHash() puts the section back.
    arrival = id ? { page: link.pathname + link.search, id: id } : null;
    if (!id || !here || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    clicked = { id: id, y: window.scrollY };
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
    touched = false;
    var article = document.querySelector(".md-content__inner");
    if (!article) return;
    if (article.querySelector(".dg-factsheet")) {
      metaCard(article);
      announcementCards(article);
      relatedCards(article);
      supplements(article);
      tldrClaim(article);
      sectionHeads(article);
      leadIns(article);
      statusPills(article);
    }
    lightbox(article);
    reveal(article);
    if (smooth) setTimeout(smoothAgain, 0);
    alignHash();
  }
  if (typeof document$ !== "undefined") document$.subscribe(boot); else document.addEventListener("DOMContentLoaded", boot);
  // The home page swapped its landing / chat view (chat.js): blocks that were hidden come back through the reveal.
  document.addEventListener("icn:homeview", function () {
    var article = document.querySelector(".md-content__inner");
    if (article) reveal(article);
  });
})();
