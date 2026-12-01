import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const A = require("../docs/javascripts/chat-agent.js");
const G = require("../docs/javascripts/chat-guide.js");
const ROOT = "https://caldova-kr.github.io/microsoft-ignite-2026/";

const INDEX = {
  docs: [
    { location: "", title: "Home", text: "<p>홈</p>" },
    { location: "sessions/", title: "세션 노트", text: "<p>목록 Foundry</p>" },
    { location: "sessions/KEY01-keynote/", title: "[KEY01] Opening keynote", text: "<p>Keynote</p>" },
    { location: "sessions/KEY01-keynote/#tldr", title: "TL;DR", text: "<p>Human Ambition · Intelligence · Trust</p>" },
    { location: "sessions/KEY01-keynote/#foundry", title: "Microsoft Foundry", text: "<p>에이전트 플랫폼 &amp; 평가 보안은 Perception</p>" },
    { location: "catalog/", title: "카탈로그", text: "<p>Foundry</p>" }
  ]
};
const CATALOG = [
  { c: "KEY01", t: "Microsoft Ignite opening keynote", y: "Keynote", p: ["Copilot"], s: ["Satya Nadella"], u: "https://ignite.microsoft.com/en-US/sessions/KEY01", o: true, n: "sessions/KEY01-keynote/", x: "abstract" },
  { c: "BRK220", t: "Build agents with Foundry", y: "Breakout", p: ["Agent Platform"], s: ["Jane Doe"], u: "https://ignite.microsoft.com/en-US/sessions/BRK220", o: true, n: "", x: "planned" }
];
const k = () => A.buildKnowledge(INDEX, CATALOG, ROOT);

test("search_notes only covers note pages and matches Korean words with particles", () => {
  const r = A.runTool(k(), "search_notes", JSON.stringify({ query: "보안을 Foundry" }));
  assert.equal(r.note_count, 1);
  assert.ok(r.results.length >= 1);
  assert.equal(r.results[0].url, ROOT + "sessions/KEY01-keynote/#foundry");
  assert.ok(r.results.every((x) => x.path === "sessions/KEY01-keynote/"));
});

test("get_note resolves code, URL and path to the same note with section links", () => {
  const kn = k();
  const byCode = A.runTool(kn, "get_note", { path: "key01" });
  const byUrl = A.runTool(kn, "get_note", { path: ROOT + "sessions/KEY01-keynote/#tldr" });
  assert.equal(byCode.url, ROOT + "sessions/KEY01-keynote/");
  assert.deepEqual(byUrl, byCode);
  assert.match(byCode.content, /## Microsoft Foundry \(https:\/\/caldova-kr\.github\.io\/microsoft-ignite-2026\/sessions\/KEY01-keynote\/#foundry\)/);
  assert.match(byCode.content, /에이전트 플랫폼 & 평가/);
  assert.ok(A.runTool(kn, "get_note", { path: "BRK220" }).error, "sessions without a note have no note");
});

test("search_catalog filters and exposes note links; get_session marks the abstract as planned", () => {
  const kn = k();
  assert.deepEqual(A.runTool(kn, "search_catalog", { has_note: true }).results.map((s) => s.code), ["KEY01"]);
  const r = A.runTool(kn, "search_catalog", { query: "foundry agents" });
  assert.equal(r.results[0].code, "BRK220");
  assert.equal(r.results[0].note_url, null);
  const s = A.runTool(kn, "get_session", { code: "brk220" });
  assert.equal(s.catalog_abstract_planned, "planned");
  assert.ok(A.runTool(kn, "unknown_tool", {}).error);
});

function sse(events) {
  const enc = new TextEncoder();
  // Split mid-line to exercise buffering across chunks.
  const text = events.map((e) => "data: " + JSON.stringify(e) + "\n\n").join("") + "data: [DONE]\n\n";
  const chunks = [text.slice(0, 17), text.slice(17)];
  return new ReadableStream({ start(c) { chunks.forEach((x) => c.enqueue(enc.encode(x))); c.close(); } });
}

function fakeFetch(responses, seen) {
  return async (url, init) => {
    seen.push({ url, body: JSON.parse(init.body) });
    return { ok: true, status: 200, body: sse(responses.shift()) };
  };
}

test("runAgent executes streamed tool calls and returns the final answer", async () => {
  const seen = [];
  const fetchImpl = fakeFetch([
    [
      { choices: [{ index: 0, delta: { tool_calls: [{ index: 0, id: "c1", function: { name: "search_notes", arguments: "{\"que" } }] } }] },
      { choices: [{ index: 0, delta: { tool_calls: [{ index: 0, function: { arguments: "ry\":\"Foundry\"}" } }] } }] }
    ],
    [{ choices: [{ index: 0, delta: { content: "답: " } }] }, { choices: [{ index: 0, delta: { content: "Foundry" } }] }]
  ], seen);
  const tools = [];
  let streamed = "";
  const r = await A.runAgent({
    fetchImpl, token: "t", model: "m", knowledge: k(), history: [{ role: "user", content: "Foundry?" }],
    page: { title: "KEY01", url: ROOT + "sessions/KEY01-keynote/" },
    onText: (d) => { streamed += d; },
    onToolStart: (e) => { if (!e.auto) tools.push(["start", e.name, e.kind]); }, onToolEnd: (e) => { if (!e.auto) tools.push(["end", e.name, e.result.results.length]); }
  });
  assert.equal(r.text, "답: Foundry");
  assert.equal(streamed, r.text);
  assert.deepEqual(tools, [["start", "search_notes", "tool"], ["end", "search_notes", 1]]);
  assert.equal(seen[0].url, "https://api.githubcopilot.com/chat/completions");
  assert.match(seen[0].body.messages[0].content, /현재 페이지: KEY01/);
  const second = seen[1].body.messages;
  assert.equal(second.at(-2).tool_calls[0].function.name, "search_notes");
  assert.equal(second.at(-1).role, "tool");
  assert.equal(JSON.parse(second.at(-1).content).results[0].path, "sessions/KEY01-keynote/");
});

test("runAgent stops offering tools after the round limit", async () => {
  const seen = [];
  const loop = () => [{ choices: [{ index: 0, delta: { tool_calls: [{ index: 0, id: "x", function: { name: "get_session", arguments: "{\"code\":\"KEY01\"}" } }] } }] }];
  const fetchImpl = fakeFetch([loop(), loop(), loop(), loop(), loop(), [{ choices: [{ index: 0, delta: { content: "끝" } }] }]], seen);
  const r = await A.runAgent({ fetchImpl, token: "t", model: "m", knowledge: k(), history: [{ role: "user", content: "?" }] });
  assert.equal(r.text, "끝");
  assert.equal(seen.length, 6);
  assert.equal(seen.at(-1).body.tools, undefined);
});

test("API errors map to user-facing kinds", async () => {
  const fetchImpl = async () => ({ ok: false, status: 401, text: async () => "bad" });
  await assert.rejects(A.listModels(fetchImpl, "t"), (e) => e.kind === "auth");
});

test("listModels keeps only picker-enabled chat models with tool calls on /chat/completions", async () => {
  const data = [
    { id: "a", name: "A", model_picker_enabled: true, supported_endpoints: ["/chat/completions"], capabilities: { type: "chat", supports: { tool_calls: true } } },
    { id: "b", model_picker_enabled: true, supported_endpoints: ["/responses"], capabilities: { type: "chat", supports: { tool_calls: true } } },
    { id: "c", model_picker_enabled: false, capabilities: { type: "chat", supports: { tool_calls: true } } },
    { id: "d", model_picker_enabled: true, capabilities: { type: "embeddings", supports: {} } }
  ];
  const fetchImpl = async () => ({ ok: true, status: 200, json: async () => ({ data }) });
  assert.deepEqual((await A.listModels(fetchImpl, "t")).map((m) => m.id), ["a"]);
  const c = { type: "chat", supports: { tool_calls: true } };
  const legacy = [{ id: "gpt-4o", capabilities: c }, { id: "gpt-4o-2024-11-20", capabilities: c }, { id: "gpt-3.5-turbo-0613", capabilities: c }, data[3]];
  const fetchLegacy = async () => ({ ok: true, status: 200, json: async () => ({ data: legacy }) });
  assert.deepEqual((await A.listModels(fetchLegacy, "t")).map((m) => m.id), ["gpt-4o", "gpt-3.5-turbo-0613"]);
});

test("renderMarkdown escapes HTML and only allows safe links", () => {
  const html = A.renderMarkdown("<img src=x onerror=alert(1)> **굵게** `code`\n- [노트](sessions/KEY01-keynote/)\n- [x](javascript:alert(1))\n- [y](/\\evil.example)\n- https://ignite.microsoft.com/a?b=1&c=2", ROOT);
  assert.ok(!html.includes("<img"));
  assert.match(html, /&lt;img/);
  assert.match(html, /<strong>굵게<\/strong> <code>code<\/code>/);
  assert.match(html, new RegExp('<a href="' + ROOT + 'sessions/KEY01-keynote/">노트</a>'));
  assert.ok(!/href="javascript/i.test(html));
  assert.ok(!/evil\.example/.test(html.match(/href="[^"]*"/g).join(" ")));
  assert.match(html, /<a href="https:\/\/ignite\.microsoft\.com\/a\?b=1&amp;c=2" target="_blank" rel="noopener">/);
});

const RELAY = "https://relay.test/api/github";

test("device-flow login polls the relay until approval, honouring slow_down", async () => {
  const replies = [
    { device_code: "dev", user_code: "ABCD-1234", verification_uri: "https://github.com/login/device", interval: 5, expires_in: 900 },
    { error: "authorization_pending" }, { error: "slow_down", interval: 10 },
    { access_token: "ghu_x", refresh_token: "ghr_y", expires_in: 28800 }
  ];
  const calls = [];
  const fetchImpl = async (url, init) => { calls.push([url.replace(RELAY, ""), JSON.parse(init.body)]); return { ok: true, status: 200, json: async () => replies.shift() }; };
  const d = await A.startDeviceLogin(fetchImpl, RELAY);
  assert.equal(d.userCode, "ABCD-1234");
  const sleeps = [];
  const t = await A.pollDeviceLogin(fetchImpl, d, { relay: RELAY, sleep: async (ms) => { sleeps.push(ms); }, now: () => 1000 });
  assert.deepEqual(t, { access: "ghu_x", refresh: "ghr_y", expiresAt: 1000 + 28800 * 1000 });
  assert.deepEqual(sleeps, [5000, 5000, 10000]);
  assert.deepEqual(calls.map((c) => c[0]), ["/device/code", "/token", "/token", "/token"]);
  assert.ok(calls.slice(1).every((c) => c[1].device_code === "dev" && Object.keys(c[1]).length === 1));
});

test("device-flow errors and refresh go through the relay", async () => {
  const one = (reply, status = 200) => async () => ({ ok: status < 400, status, json: async () => reply });
  const d = { deviceCode: "dev", interval: 1, expiresIn: 900 };
  await assert.rejects(A.pollDeviceLogin(one({ error: "access_denied" }), d, { relay: RELAY, sleep: async () => {} }), (e) => e.kind === "denied");
  await assert.rejects(A.startDeviceLogin(one({ error: "relay_not_configured" }, 503), RELAY), (e) => e.kind === "relay");
  await assert.rejects(A.startDeviceLogin(one({})), (e) => e.kind === "relay");
  const n = await A.refreshLogin(one({ access_token: "ghu_new", expires_in: 60 }), { refresh: "ghr_y" }, RELAY, () => 0);
  assert.deepEqual(n, { access: "ghu_new", refresh: "", expiresAt: 60000 });
  await assert.rejects(A.refreshLogin(one({}), { refresh: "" }), (e) => e.kind === "auth");
});

const call = (id, name, args, index = 0) => ({ choices: [{ index: 0, delta: { tool_calls: [{ index, id, function: { name, arguments: JSON.stringify(args) } }] } }] });
const say = (text) => ({ choices: [{ index: 0, delta: { content: text } }] });

function guideFixture() {
  const slug = "BRK251-foundry";
  const path = `sessions/${slug}/`;
  const headings = [
    { id: "session-summary", level: 2 },
    { id: "workflow-detail", level: 3 },
    { id: "demo-highlights", level: 2 },
    { id: "customer-scenarios", level: 2 },
    { id: "customer-example", level: 3 },
    { id: "tldr", level: 2 },
    { id: "architecture", level: 2 } // exists in the DOM but not in the index
  ];
  const index = { docs: [
    ...INDEX.docs,
    { location: path, title: "Foundry", text: "Introduction" },
    ...headings.slice(0, -1).map(({ id }) => ({
      location: `${path}#${id}`, title: id, text: id === "customer-scenarios" ? "" : `Section text for ${id}`
    })),
    { location: `${path}#code-samples`, title: "Indexed only", text: "Missing DOM heading" }
  ] };
  const knowledge = A.buildKnowledge(index, CATALOG, ROOT, {
    BRK251: { n: slug, pr: "review" },
    KEY01: { n: "KEY01-keynote", pr: "done" }
  });
  const page = G.pageIdentity(ROOT, `${ROOT}${path}index.html?view=landing#demo-highlights`);
  const guide = G.build(knowledge, page, headings);
  return { knowledge, page, headings, guide, path };
}

test("page guide uses stable note identity and only targets real indexed headings in reviewed notes", () => {
  const { knowledge, page, headings, guide, path } = guideFixture();
  assert.equal(page.path, path);
  assert.equal(G.pageIdentity(ROOT, `https://elsewhere.example/${path}`), null);
  assert.deepEqual(guide.topics.flatMap((x) => x.items), ["session-summary", "demo-highlights", "customer-example", "tldr"]);
  assert.equal(G.autoOpen(page), false);
  const keynote = G.pageIdentity(ROOT, ROOT + "sessions/KEY01-keynote/");
  assert.equal(G.autoOpen(keynote), true);
  assert.deepEqual(G.build(knowledge, keynote, [{ id: "tldr", level: 2 }]).topics.map((x) => x.id), ["overview"]);
  const itemAnchors = ["decision-1-1", "foundry", "alaska-airlines-foundry-eval"];
  for (const id of itemAnchors) {
    knowledge.sectionByKey[keynote.path + "#" + id] = { anchor: id, text: `Evidence for ${id}` };
  }
  const keynoteGuide = G.build(knowledge, keynote, itemAnchors.map(id => ({ id, level: 3 })));
  assert.match(keynoteGuide.intro, /Human Ambition · Intelligence · Trust/);
  assert.equal(guide.intro, undefined);
  assert.deepEqual(keynoteGuide.topics[0].items, itemAnchors);
  assert.match(keynoteGuide.candidates.find(c => c.id === "foundry").summary, /배포할지는 사람이/);
  knowledge.notesMeta.BRK251.pr = "draft";
  assert.equal(G.build(knowledge, page, headings), null);
});

test("page identity treats the site root as a whole directory segment", () => {
  const root = "https://example.test/docs";
  assert.equal(G.pageIdentity(root, "https://example.test/docssessions/KEY01-opening/"), null);
  assert.equal(G.pageIdentity(root, "https://example.test/docs/sessions/KEY01-opening/").code, "KEY01");
  assert.equal(G.pageIdentity(root, "sessions/KEY01-opening/").code, "KEY01");
});

test("the answer round renders sources before returning valid follow-ups, independent of tool order", async () => {
  const { knowledge, guide, path } = guideFixture();
  const seen = [];
  const events = [];
  const fetchImpl = fakeFetch([[
    say("세션의 기능 흐름입니다."),
    call("f1", "select_followups", { ids: ["session-summary", "demo-highlights"] }),
    call("f2", "select_followups", { ids: ["unknown", "customer-example"] }, 1),
    call("s1", "show_sources", { urls: [`${ROOT}${path}#session-summary`] }, 2),
    call("f3", "select_followups", { ids: ["tldr", "customer-example"] }, 3)
  ]], seen);
  const response = await A.runAgent({
    fetchImpl, token: "t", model: "m", knowledge, history: [{ role: "user", content: "..." }],
    guide: { guide, target: "demo-highlights", questions: [{ id: "demo-highlights" }] },
    onToolEnd: (e) => events.push({ name: e.name, urls: e.result.items.map((item) => item.url) })
  });
  assert.equal(seen.length, 1);
  assert.deepEqual(response, { text: "세션의 기능 흐름입니다.", followups: ["customer-example", "tldr"] });
  assert.deepEqual(events, [{ name: "show_sources", urls: [`${ROOT}${path}#session-summary`] }]);
  const spec = seen[0].body.tools.find((t) => t.function.name === "select_followups");
  assert.ok(!spec.function.parameters.properties.ids.items.enum.includes("demo-highlights"));
});

test("model choices cannot repeat the selected target when it differs from the answer anchor", async () => {
  const { knowledge, guide } = guideFixture();
  const seen = [];
  const result = await A.runAgent({
    fetchImpl: fakeFetch([[say("고객 사례를 정리했습니다."), call("f1", "select_followups", { ids: ["demo-highlights", "tldr"] })]], seen),
    token: "t", model: "m", knowledge, history: [{ role: "user", content: "고객 사례가 궁금해" }],
    guide: { guide, target: "demo-highlights", anchor: "customer-example", questions: [] }
  });
  assert.deepEqual(result.followups, ["tldr"]);
  const spec = seen[0].body.tools.find((t) => t.function.name === "select_followups");
  assert.ok(!spec.function.parameters.properties.ids.items.enum.includes("demo-highlights"));
});

test("a topic question uses only that topic's sections and recommends an item within it", async () => {
  const { knowledge, guide, path } = guideFixture();
  const topic = { items: ["session-summary", "demo-highlights"] };
  const seen = [];
  const sources = [];
  const result = await A.runAgent({
    fetchImpl: fakeFetch([[say("기능의 사용 흐름과 데모를 소개했습니다.")]], seen),
    token: "t", model: "m", knowledge, history: [{ role: "user", content: "이 분야에서 무엇을 소개했어?" }],
    guide: { guide, topic, questions: [] },
    onToolEnd: (e) => sources.push(...e.result.items.map((item) => item.url))
  });
  const system = seen[0].body.messages[0].content;
  assert.match(system, /Section text for session-summary/);
  assert.match(system, /Section text for demo-highlights/);
  assert.doesNotMatch(system, /Section text for customer-example/);
  assert.deepEqual(sources, topic.items.map((id) => ROOT + path + "#" + id));
  assert.deepEqual(result.followups, topic.items);
  assert.equal(seen.length, 1);
});

test("follow-up fallback requires a recognized citation or selection and skips an equivalent starter", async () => {
  const { knowledge, guide, path } = guideFixture();
  const run = (text, target = "") => A.runAgent({
    fetchImpl: fakeFetch([[say(text)]], []), token: "t", model: "m", knowledge,
    history: [{ role: "user", content: "..." }],
    guide: {
      guide, target, questions: [{ text: "이 세션의 데모에서 어떤 작업 흐름을 보여 줬어!" }]
    }
  });
  assert.deepEqual((await run("기능은 [기능 흐름](#workflow-detail)을 참고하세요.")).followups, ["customer-example"]);
  assert.deepEqual((await run("기능 흐름입니다.", "demo-highlights")).followups, ["session-summary", "customer-example"]);
  assert.deepEqual((await run(`다른 페이지의 [링크](https://elsewhere.example/${path}#session-summary)입니다.`)).followups, []);
});

test("an unedited guide question supplies its exact section and returns a deep source link", async () => {
  const { knowledge, guide, path } = guideFixture();
  const seen = [];
  const sources = [];
  const target = "customer-example";
  const displayed = [];
  guide.candidates.find((candidate) => candidate.id === target).keepTerms = ["RFT"];
  const result = await A.runAgent({
    fetchImpl: fakeFetch([[say("RFT (Resilient Fine Tuning)를 적용했습니다.")]], seen),
    token: "t", model: "m", knowledge, history: [{ role: "user", content: "고객 사례가 궁금해" }],
    guide: { guide, target, anchor: target, questions: guide.candidates.map((candidate) => ({ id: candidate.id })) },
    onText: (text) => displayed.push(text),
    onToolEnd: (e) => sources.push(...e.result.items.map((item) => item.url))
  });
  const system = seen[0].body.messages[0].content;
  assert.ok(system.includes(knowledge.sectionByKey[`${path}#${target}`].text));
  assert.ok(!system.includes(knowledge.sectionByKey[`${path}#demo-highlights`].text));
  assert.deepEqual(sources, [ROOT + path + "#" + target]);
  assert.ok(!Object.hasOwn(seen[0].body, "tool_choice"));
  assert.equal(result.text, "RFT를 적용했습니다.");
  assert.deepEqual(displayed, [result.text]);
});

test("a recommendation-only reply discards premature choices and recovers the answer", async () => {
  const { knowledge, guide } = guideFixture();
  const seen = [];
  const opts = {
    token: "t", model: "m", knowledge, history: [{ role: "user", content: "..." }],
    guide: { guide, target: "demo-highlights", questions: [] }
  };
  const r = await A.runAgent({ ...opts, fetchImpl: fakeFetch([
    [say("먼저 검색해 보겠습니다."), call("s1", "search_notes", { query: "Foundry" })],
    [call("f1", "select_followups", { ids: ["tldr"] })],
    [say("먼저 기능을 설정한 뒤 데모의 순서대로 진행합니다.")]
  ], seen) });
  assert.match(r.text, /데모의 순서대로/);
  assert.deepEqual(r.followups, ["customer-example"]);
  assert.equal(seen.length, 3);
  assert.ok(!seen[2].body.tools.some((t) => t.function.name === "select_followups"));

  const controller = new AbortController();
  await assert.rejects(A.runAgent({
    ...opts, signal: controller.signal, onText: () => controller.abort(),
    fetchImpl: fakeFetch([[say("답변."), call("f1", "select_followups", { ids: ["tldr"] })]], [])
  }), { name: "AbortError" });
});

test("component tools render from site data and end the turn once text was written", async () => {
  const seen = [];
  const fetchImpl = fakeFetch([[say("두 세션입니다."), call("u1", "show_sessions", { codes: ["key01", "BRK220", "NOPE1", "KEY01"] })]], seen);
  const ends = [];
  const r = await A.runAgent({ fetchImpl, token: "t", model: "m", knowledge: k(), history: [{ role: "user", content: "?" }], onToolEnd: (e) => ends.push(e) });
  assert.equal(seen.length, 1, "no extra model round after a display-only component");
  assert.equal(r.text, "두 세션입니다.");
  const d = ends[0].result;
  assert.deepEqual(d.items.map((s) => [s.code, s.note_url]), [["KEY01", ROOT + "sessions/KEY01-keynote/"], ["BRK220", null]]);
  assert.deepEqual(d.missing, ["NOPE1"]);
  assert.equal(ends[0].kind, "render");
});

test("show_sources keeps only real note sections and tells the model what was shown", async () => {
  const seen = [];
  const fetchImpl = fakeFetch([
    [call("s1", "show_sources", { urls: [ROOT + "sessions/KEY01-keynote/#foundry", "sessions/KEY01-keynote/#foundry", "https://example.com/x"] })],
    [say("끝")]
  ], seen);
  const ends = [];
  await A.runAgent({ fetchImpl, token: "t", model: "m", knowledge: k(), history: [{ role: "user", content: "?" }], onToolEnd: (e) => ends.push(e) });
  assert.deepEqual(ends[0].result.items.map((s) => [s.section, s.url]), [["Microsoft Foundry", ROOT + "sessions/KEY01-keynote/#foundry"]]);
  assert.deepEqual(JSON.parse(seen[1].body.messages.at(-1).content), { shown: 1, missing: ["https://example.com/x"] });
});

test("ask_user_choice waits for the user and returns the pick to the model", async () => {
  const seen = [];
  const fetchImpl = fakeFetch([[call("q1", "ask_user_choice", { question: "어느 토픽?", options: ["Security", "Data", "", "Copilot"] })], [say("Security 기준으로 답합니다.")]], seen);
  let asked;
  const r = await A.runAgent({
    fetchImpl, token: "t", model: "m", knowledge: k(), history: [{ role: "user", content: "?" }],
    onInteract: async (e) => { asked = e.args; return { chosen: e.args.options[0] }; }
  });
  assert.deepEqual(asked, { question: "어느 토픽?", options: ["Security", "Data", "Copilot"] });
  assert.deepEqual(JSON.parse(seen[1].body.messages.at(-1).content), { chosen: "Security" });
  assert.equal(r.text, "Security 기준으로 답합니다.");
  assert.ok(seen[0].body.tools.some((t) => t.function.name === "ask_user_choice"));
});

test("page tools from extraTools run as their own kind and failures go back to the model", async () => {
  const seen = [];
  const fetchImpl = fakeFetch([[call("p1", "open_page", { path: "KEY01", anchor: "ga" }), ], [call("p2", "highlight_section", { anchor: "x" })], [say("이동합니다.")]], seen);
  const ran = [];
  const extraTools = {
    prompt: "9. 사이트 탐색 규칙",
    specs: [{ type: "function", function: { name: "open_page", parameters: { type: "object", properties: {} } } }, { type: "function", function: { name: "highlight_section", parameters: { type: "object", properties: {} } } }],
    has: (n) => n === "open_page" || n === "highlight_section",
    run: async (n, a) => { ran.push([n, a]); if (n === "highlight_section") throw new Error("no such section"); return { navigating: ROOT + "sessions/KEY01-keynote/#ga" }; }
  };
  const kinds = [];
  const r = await A.runAgent({ fetchImpl, token: "t", model: "m", knowledge: k(), history: [{ role: "user", content: "?" }], extraTools, onToolEnd: (e) => kinds.push([e.name, e.kind]) });
  assert.equal(r.text, "이동합니다.");
  assert.deepEqual(ran, [["open_page", { path: "KEY01", anchor: "ga" }], ["highlight_section", { anchor: "x" }]]);
  assert.deepEqual(kinds, [["open_page", "page"], ["highlight_section", "page"]]);
  assert.match(seen[0].body.messages[0].content, /9\. 사이트 탐색 규칙/);
  assert.ok(seen[0].body.tools.some((t) => t.function.name === "open_page"));
  assert.deepEqual(JSON.parse(seen[2].body.messages.at(-1).content), { error: "no such section" });
});

test("renderMarkdown turns pipe tables into escaped HTML tables", () => {
  const html = A.renderMarkdown("앞\n| 항목 | 상태 |\n|---|:---:|\n| **Perception** | GA |\n| <b>x</b> | [노트](sessions/KEY01-keynote/#ga) |\n뒤", ROOT);
  assert.match(html, /<p>앞<\/p><div class="icn-table"><table><thead><tr><th>항목<\/th><th>상태<\/th><\/tr><\/thead><tbody>/);
  assert.match(html, /<td><strong>Perception<\/strong><\/td><td>GA<\/td>/);
  assert.match(html, /<td>&lt;b&gt;x&lt;\/b&gt;<\/td>/);
  assert.match(html, /<\/tbody><\/table><\/div><p>뒤<\/p>$/);
});

test("get_site_overview lists notes with their TL;DR and catalog counts", () => {
  const o = A.runTool(k(), "get_site_overview", {});
  assert.deepEqual(o.notes.map((n) => [n.code, n.url]), [["KEY01", ROOT + "sessions/KEY01-keynote/"]]);
  assert.match(o.notes[0].summary, /Human Ambition/);
  const withMeta = A.runTool(A.buildKnowledge(INDEX, CATALOG, ROOT, { KEY01: { ds: "한 문장 요약" } }), "get_site_overview", {});
  assert.equal(withMeta.notes[0].summary, "한 문장 요약");
  assert.deepEqual([o.catalog.sessions, o.catalog.online], [2, 2]);
  assert.equal(A.TOOL_SPECS[0].function.name, "get_site_overview");
});

test("notes the agent read become an automatic sources card unless it showed sources itself", async () => {
  const run = async (script) => {
    const ends = [];
    await A.runAgent({ fetchImpl: fakeFetch(script, []), token: "t", model: "m", knowledge: k(), history: [{ role: "user", content: "?" }], onToolEnd: (e) => ends.push(e) });
    return ends;
  };
  const auto = await run([[call("a", "search_notes", { query: "Foundry" })], [call("b", "get_note", { path: "KEY01" })], [say("답")]]);
  assert.deepEqual(auto.map((e) => [e.name, !!e.auto]), [["search_notes", false], ["get_note", false], ["show_sources", true]]);
  assert.deepEqual(auto.at(-1).result.items.map((s) => s.url), [ROOT + "sessions/KEY01-keynote/#foundry"]);
  const own = await run([[call("a", "get_note", { path: "KEY01" })], [say("답"), call("s", "show_sources", { urls: [ROOT + "sessions/KEY01-keynote/#tldr"] })]]);
  assert.equal(own.filter((e) => e.name === "show_sources").length, 1);
  const none = await run([[call("a", "get_session", { code: "BRK220" })], [say("답")]]);
  assert.ok(!none.some((e) => e.name === "show_sources"));
});
