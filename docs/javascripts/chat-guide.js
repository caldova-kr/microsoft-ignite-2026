/* Page-guide data and selection rules. Targets must exist in both the note and its search index. */
(function (root, factory) {
  var api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  else root.IgniteChatGuide = api;
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  var curated = {
    KEY01: {
      autoOpen: true,
      title: "오프닝 키노트에서 어떤 분야가 궁금하세요?",
      intro: "이번 키노트에서는 Human Ambition · Intelligence · Trust를 중심으로 AI 에이전트를 만들고, 운영 중에 개선하며, 안전하게 관리하는 방법을 다뤘습니다.",
      topics: [
        ["ai", "AI 모델·에이전트 개발", "키노트에서 AI 모델과 에이전트 개발에 관해 무엇을 발표했나요?"],
        ["infra", "GitHub·Azure 인프라", "키노트에서 GitHub와 Azure 인프라의 어떤 변화를 소개했나요?"],
        ["data", "데이터·데이터베이스", "키노트에서 HorizonDB와 Fabric에 관해 무엇을 소개했나요?"],
        ["trust", "보안·거버넌스", "키노트에서 에이전트의 보안과 거버넌스에 관해 무엇을 소개했나요?"],
        ["overview", "전체 흐름 보기", "오프닝 키노트의 세 가지 의제와 주요 발표를 짧게 정리해 주세요."]
      ],
      items: {
        "decision-1-1": ["Microsoft Decision 1.1"],
        foundry: ["Microsoft Foundry", "팀이 정한 기준으로 에이전트를 평가하면 Foundry가 개선안을 제안합니다. 개선안을 배포할지는 사람이 결정합니다."],
        "alaska-airlines-foundry-eval": ["Alaska Airlines", "정비 기록에서 ATA 코드를 추천하는 에이전트를 평가·최적화·학습한 사례입니다."],
        "github-azure-agent-scale": ["GitHub·Azure 에이전트 인프라"],
        horizondb: ["HorizonDB·Fabric"],
        perception: ["Perception"],
        "agent-365": ["Agent 365"],
        "artex-defender": ["Defender · ARTEX 테스트"],
        "att-agent-365": ["AT&T 사례"],
        tldr: ["키노트의 세 가지 의제"],
        ga: ["GA 발표"],
        preview: ["Preview 발표"]
      },
      legacyAnchors: {
        "intelligence-1-microsoft-decision-11": "decision-1-1",
        "intelligence-2-microsoft-foundry": "foundry",
        "intelligence-3-github-is-the-home-for-agents-github-azure": "github-azure-agent-scale",
        "intelligence-4-horizondb-postgresql-fabric": "horizondb",
        "trust-1-perception-agentic-security-system": "perception",
        "trust-2-agent-365-control-plane-finops": "agent-365",
        "att-6-agent-365": "att-agent-365"
      },
      next: {
        foundry: ["alaska-airlines-foundry-eval"],
        "alaska-airlines-foundry-eval": ["foundry"],
        "decision-1-1": ["foundry"],
        perception: ["artex-defender", "agent-365"],
        "artex-defender": ["perception"],
        "agent-365": ["att-agent-365"],
        "att-agent-365": ["agent-365"],
        tldr: ["ga", "preview"],
        ga: ["preview"],
        preview: ["ga"]
      },
      questions: {
        foundry: ["ai", "키노트에서 소개한 Microsoft Foundry의 개선 루프를 평가 기준, 개선안, 배포 결정 순서로 정리해 줘.", ["Foundry 평가와 최적화가 뭐야", "Foundry 평가 최적화"]],
        "decision-1-1": ["ai", "Microsoft Decision 1.1은 어떤 판단 작업에 쓰는 모델이야?"],
        "alaska-airlines-foundry-eval": ["ai", "Alaska Airlines는 Foundry로 에이전트를 어떻게 평가하고 개선했어?", [], ["RFT"]],
        "github-azure-agent-scale": ["infra", "에이전트 규모에 맞춰 GitHub와 Azure 인프라는 어떻게 바뀌어?"],
        horizondb: ["data", "키노트에서 소개한 HorizonDB와 Fabric은 각각 어떤 문제를 풀어?"],
        perception: ["trust", "Perception은 어떤 보안 작업을 에이전트로 처리해?"],
        "agent-365": ["trust", "Agent 365로 에이전트의 비용과 운영을 어떻게 관리해?"],
        "artex-defender": ["trust", "ARTEX 테스트에서 Defender는 어떤 공격을 막았어?"],
        "att-agent-365": ["trust", "AT&T는 Agent 365로 비용과 위험을 어떻게 관리했어?"],
        tldr: ["overview", "Human Ambition·Intelligence·Trust로 나눈 키노트의 전체 흐름을 정리해 줘."],
        ga: ["overview", "키노트에서 GA로 소개한 기능은 뭐야?"],
        preview: ["overview", "키노트에서 Preview로 소개한 기능은 뭐야?"]
      }
    }
  };

  var defaults = {
    "tldr": ["overview", "전체 흐름 보기", "이 세션의 핵심 내용을 정리해 줘."],
    "why-it-matters": ["overview", "배경과 문제", "이 세션은 어떤 문제에서 출발해?"],
    "top-highlights": ["details", "주요 내용", "이 세션에서 강조한 내용은 뭐야?"],
    "key-announcements": ["details", "발표 항목", "이 세션에서 소개한 발표를 정리해 줘."],
    "session-summary": ["details", "기능과 사용 흐름", "이 세션에서 소개한 기능을 어떤 흐름으로 사용해?"],
    "architecture": ["details", "아키텍처", "이 세션에서 소개한 구성 요소는 어떻게 연결돼?"],
    "demo-highlights": ["details", "데모", "이 세션의 데모에서 어떤 작업 흐름을 보여 줬어?"],
    "code-samples": ["details", "코드·샘플", "이 세션의 코드와 샘플은 무엇을 구현해?"],
    "customer-scenarios": ["details", "고객 사례", "이 세션의 고객 사례에서 어떤 문제를 어떻게 풀었어?"],
    "caveats-open-questions": ["details", "확인할 점", "이 노트에서 더 확인해야 할 조건은 뭐야?"]
  };

  function pageIdentity(siteRoot, href) {
    var base = new URL(siteRoot);
    if (!base.pathname.endsWith("/")) base.pathname += "/";
    var url = new URL(href, base);
    if (url.origin !== base.origin || !url.pathname.startsWith(base.pathname)) return null;
    var match = /^sessions\/(([A-Z]+\d+[A-Z0-9]*)-[a-z0-9-]+)(?:\/(?:index\.html)?)?$/.exec(url.pathname.slice(base.pathname.length));
    if (!match) return null;
    return { code: match[2], slug: match[1], path: "sessions/" + match[1] + "/" };
  }

  function autoOpen(identity) {
    return !!(identity && curated[identity.code] && curated[identity.code].autoOpen);
  }

  // `headings` comes from the current article, in DOM order.
  function build(knowledge, identity, headings) {
    if (!identity) return null;
    var page = knowledge.pages[identity.path];
    var meta = knowledge.notesMeta[identity.code];
    if (!page || !meta || meta.n !== identity.slug || !/^(review|done)$/.test(meta.pr)) return null;
    var data = curated[identity.code];
    var candidates = [];
    var sections = new Map();
    var groupTarget = new Map();
    var sectionGroup;
    function excerpt(text) {
      return text.split(/\n\s*\n/)[0].match(/^.{1,180}?(?:[.!?](?=\s|$)|$)/u)?.[0] || text.slice(0, 157).trim() + "…";
    }
    headings.forEach(function (heading) {
      if (heading.level === 2) sectionGroup = heading.id;
      var sec = knowledge.sectionByKey[identity.path + "#" + heading.id];
      if (!sec || !sec.text || sections.has(sec.anchor)) return;
      // Some standard headings have no text of their own; the first real subsection
      // supplies a grounded target without inventing a question about a missing section.
      var row = Object.hasOwn(defaults, sectionGroup) && defaults[sectionGroup];
      var key = data && Object.hasOwn(data.legacyAnchors, sec.anchor) ? data.legacyAnchors[sec.anchor] : sec.anchor;
      var custom = data && Object.hasOwn(data.questions, key) && data.questions[key];
      var url = knowledge.base + identity.path + "#" + sec.anchor;
      if (custom) {
        var item = data.items[key];
        candidates.push({ id: sec.anchor, key: key, group: custom[0], label: item[0], summary: item[1] || excerpt(sec.text), question: custom[1], aliases: custom[2] || [], keepTerms: custom[3] || [], next: Object.hasOwn(data.next, key) ? data.next[key] : [], url: url });
        sections.set(sec.anchor, sec.anchor);
      } else if (row && !data) {
        if (!groupTarget.has(sectionGroup)) {
          candidates.push({ id: sec.anchor, group: row[0], label: row[1], summary: excerpt(sec.text), question: row[2], url: url });
          groupTarget.set(sectionGroup, sec.anchor);
        }
        sections.set(sec.anchor, groupTarget.get(sectionGroup));
      }
    });
    var topics = data ? data.topics.map(function (row) {
      return { id: row[0], label: row[1], question: row[2], items: candidates.filter(function (c) { return c.group === row[0]; }).map(function (c) { return c.id; }) };
    }).filter(function (topic) {
      return topic.items.length;
    }) : candidates.map(function (c) { return { id: c.id, label: c.label, question: c.question, items: [c.id] }; });
    if (!topics.length) return null;
    return { path: identity.path, title: data ? data.title : "이 세션, 어디부터 볼까요?", intro: data && data.intro, topics: topics, candidates: candidates, sections: sections };
  }

  function normalizedQuestion(text) {
    return String(text || "").normalize("NFKC").toLowerCase()
      .replace(/(?:(?:설명해|알려|정리해|보여)\s*(?:줘|주세요)|무엇인가요|뭐야)[\p{P}\s]*$/u, "")
      .replace(/[\p{P}\p{Z}\s]/gu, "");
  }

  function isAsked(candidate, questions) {
    return questions.some(function (q) {
      return q.id === candidate.id || [candidate.question].concat(candidate.aliases || []).some(function (text) {
        var known = normalizedQuestion(text);
        return known && known === normalizedQuestion(q.text);
      });
    });
  }

  function available(guide, questions, anchor, target) {
    var selected = guide.candidates.find(function (c) { return c.id === anchor; });
    return guide.candidates.filter(function (c) {
      return c.id !== anchor && c.id !== target && (!selected || !selected.next || selected.next.indexOf(c.key) !== -1) && !isAsked(c, questions);
    });
  }

  function sourceIds(guide, base, urls) {
    var ids = new Set();
    urls.forEach(function (raw) {
      try {
        var url = new URL(raw, typeof raw === "string" && raw[0] === "#" ? new URL(guide.path, base) : base);
        var page = pageIdentity(base, url.href);
        var id = decodeURIComponent(url.hash.slice(1));
        if (page && page.path === guide.path && guide.sections.has(id)) ids.add(guide.sections.get(id));
      } catch (e) { /* invalid link */ }
    });
    return ids;
  }

  function followups(context, base, choices, urls) {
    var guide = context.guide;
    var relevant = available(guide, context.questions, context.anchor, context.target).filter(function (c) {
      return !context.topic || context.topic.items.indexOf(c.id) !== -1;
    });
    var cited = sourceIds(guide, base, urls);
    var result = [];
    if (Array.isArray(choices)) choices.forEach(function (id) {
      if (result.length >= 2 || result.indexOf(id) !== -1 || cited.has(id)) return;
      if (relevant.some(function (c) { return c.id === id; })) result.push(id);
    });
    if (result.length) return result;

    var citedGroups = new Set(guide.candidates.filter(function (c) { return cited.has(c.id); }).map(function (c) { return c.group; }));
    var selected = guide.candidates.find(function (c) { return c.id === context.target; });
    return relevant.filter(function (c) {
      return !cited.has(c.id) && (context.topic || citedGroups.has(c.group) || (selected && c.group === selected.group));
    }).sort(function (a, b) {
      return Number(citedGroups.has(b.group)) - Number(citedGroups.has(a.group));
    }).slice(0, 2).map(function (c) { return c.id; });
  }

  return { pageIdentity: pageIdentity, autoOpen: autoOpen, build: build, available: available, followups: followups };
});
