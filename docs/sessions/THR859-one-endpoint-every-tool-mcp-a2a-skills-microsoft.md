---
session_code: "THR859"
title: "One endpoint, every tool: MCP, A2A, and skills in Microsoft Foundry"
session_type: "Theater"
topics: ["Agent Platform"]
catalog_tags: []
level: 200
speakers: ["Glenn Condron"]
session_url: "https://ignite.microsoft.com/en-US/sessions/THR859"
video_url: "https://medius.microsoft.com/Embed/video-nc/b6a56d3c-069b-411c-994d-247d0e0847f3"
source_basis: ["catalog", "video"]
description: "Foundry toolbox 의 Ignite 업데이트 — skill · A2A · Web IQ 웹 검색 · 브라우저 자동화 GA/Preview, tool search, GitHub Copilot 설치, Azure Policy 도구 거버넌스."
tags: ["foundry", "toolbox", "mcp", "a2a", "agent-skills"]
status: "done"
last_updated: 2026-11-29
---

# [THR859] One endpoint, every tool: MCP, A2A, and skills in Microsoft Foundry

`Theater` · `L200` · Agent Platform · 25 min · Speakers: Glenn Condron
{ .dg-factsheet }

<!--
  범위: Azure AI & Apps 아키텍트 관점 · 고객 공유용. toolbox 는 이미 나와 있던 기능이므로 기본 개념은 짧게 두고, Ignite 에서 새로 GA · Preview 된 것 중심.
        중점: 새 도구 · 상태, tool search, 거버넌스, 모니터링 · OTel 추적(Learn 으로 보충), toolbox 설계 · Q&A 의 구현 포인트(OAuth consent · skill).
  제외: toolbox 기본 소개, 데모(기여자 요청으로 Demo highlights 생략).
  구성: Theater 짧은 요약. 다른 세션과 묶지 않음(기여자 결정).
  근거: on-demand 영상(플레이어 자막) + 영상 화면의 슬라이드. 공식 덱은 공개되지 않음. 현재 상태는 Ignite 2026 공식 블로그 · Microsoft Learn 으로 확인해 supplement 블록에.
-->

## TL;DR

> Foundry **toolbox** 는 MCP 서버 · OpenAPI · A2A 에이전트 · skill · 기본 제공 도구를 묶어 **MCP endpoint 하나**로 내주는 기능입니다. Ignite 에서는 그 안에 넣을 수 있는 도구가 늘었고, 공유한 도구를 **운영**하는 기능이 붙었습니다 — 도구가 많아도 컨텍스트를 아끼는 **tool search**, 허용 도구를 강제하는 **Azure Policy**, 호출을 끝까지 따라가는 **모니터 대시보드 · OpenTelemetry 추적**입니다.

<figure markdown="span">
  ![Toolbox 아키텍처. 왼쪽의 Foundry Agent Service(prompt agent · hosted agent), Microsoft Agent Framework, LangGraph, GitHub Copilot 이 가운데 Toolbox — 하나의 MCP 호환 endpoint — 로 모이고, Toolbox 는 Build(선별한 도구 · skill · 에이전트), Discover(tool search 로 토큰 사용과 컨텍스트 절감), Consume(거버넌스 · guardrail 이 붙은 단일 endpoint) 세 역할을 맡으며, 오른쪽의 MCP, A2A, OpenAPI, Microsoft IQ, Skills, Agents(A2A) 등으로 이어짐. 전체가 Microsoft Foundry 안에서 기본으로 거버넌스됨](THR859-one-endpoint-every-tool-mcp-a2a-skills-microsoft/toolbox-architecture.png)
  <figcaption markdown="span">📘 Microsoft Learn · [What is Toolbox in Microsoft Foundry?](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/toolbox-overview) (확인 2026-11-29)</figcaption>
</figure>

## Top highlights

### 1. toolbox 에 넣을 수 있는 것 — skill · A2A · Web IQ · 브라우저

| 항목 | 상태 | 설명 |
|---|---|---|
| [Shell tool for skills](https://learn.microsoft.com/azure/foundry/agents/how-to/tools/skills-shell-tool) | Public Preview | 작업별 지침 · 예시를 skill 로 만들어 여러 에이전트가 나눠 씁니다. prompt agent 는 Shell tool 로 skill 을 불러 코드를 실행합니다. |
| [Skills CRUD API](https://learn.microsoft.com/azure/foundry/agents/how-to/tools/skills) | GA 예정(coming soon) | skill 을 API 로 만들고 관리합니다. |
| [Web Search](https://learn.microsoft.com/azure/foundry/agents/how-to/tools/web-search) | GA | 웹 검색이 Web IQ 기반으로 바뀌어, 출처를 붙인 최신 웹 정보를 짧은 컨텍스트로 돌려줍니다. 에이전트에서 바로 쓰고, toolbox 에서 쓰는 것은 곧 지원됩니다. |
| [A2A tool · prompt agent endpoint](https://learn.microsoft.com/azure/foundry/agents/how-to/tools/agent-to-agent) | GA | Foundry 에이전트가 다른 Foundry · 외부 에이전트에 일을 맡기거나(A2A tool), prompt agent 를 A2A endpoint 로 내놓습니다. toolbox 에 넣으면 다른 도구와 같은 묶음 · 거버넌스 아래에서 연결됩니다. |
| [hosted agent A2A endpoint](https://learn.microsoft.com/azure/foundry/agents/how-to/tools/agent-to-agent) | Public Preview | hosted agent 도 A2A endpoint 로 내놓습니다. |
| [Browser Automation](https://learn.microsoft.com/azure/foundry/agents/how-to/tools/browser-automation) | GA | 에이전트가 브라우저로 웹 앱을 조작합니다. MCP 기반으로 도구 동작이 늘었고, 사람이 넘겨받기(take control), 세션 녹화, private 웹사이트 · VNet injection, proxy, secret 관리를 지원합니다. |
| [Computer Use](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/tools/computer-use) | GA | OpenAI 모델로 Computer Use 를 씁니다. 자체 하네스와 대상 앱을 정해 Computer Use action 을 받습니다. |
| [Fabric IQ](https://learn.microsoft.com/azure/foundry/agents/how-to/tools/fabric-iq) | Public Preview | Fabric item 60종 이상을 찾아 연결하고, 데이터의 업무 의미를 함께 가져옵니다. 지연이 줄고 추적이 명확해졌습니다. |
| [Work IQ tool in Foundry](https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/mcp/quickstart/foundry) | Public Preview | Microsoft IQ 의 통합 endpoint 로, 사용자 권한을 따르는 조직의 업무 맥락을 에이전트에 연결합니다. |
| [새 카탈로그 파트너](https://devblogs.microsoft.com/foundry/build-once-reuse-across-your-agent-fleet-tools-and-toolboxes-in-foundry/) | — | 분석 · 애플리케이션 데이터 파트너의 도구가 카탈로그에 들어왔습니다. 설정 · 인증은 파트너마다 따릅니다. |

!!! supplement "세션 외 보충 · Microsoft Foundry Blog (2026-11-18)"
    [Build once, reuse across your agent fleet: Tools and Toolboxes in Foundry](https://devblogs.microsoft.com/foundry/build-once-reuse-across-your-agent-fleet-tools-and-toolboxes-in-foundry/)

    - hosted agent 의 A2A endpoint 를 블로그는 "public preview (coming soon)" 으로 적습니다. 세션 화면은 Public Preview 로 표시했습니다.
    - 새 카탈로그 파트너는 Snowflake · MongoDB · Databricks 입니다.

### 2. Tool search — 도구가 늘어도 컨텍스트는 그대로

<figure markdown="span">
  ![Discover: Tool Search 슬라이드. Grow the catalog, not the prompt. Tokens saved using tool search 그래프에서 도구 수가 늘수록 baseline 토큰은 늘지만 tool search 는 일정하고, 1,180개 도구에서 baseline 541k, tool search 15k 로 36x fewer tokens](THR859-one-endpoint-every-tool-mcp-a2a-skills-microsoft/tool-search-tokens.jpg)
  <figcaption>▶ 영상 — Discover: Tool Search</figcaption>
</figure>

- toolbox 에서 tool search 를 켜면 에이전트는 모든 도구 정의 대신 **검색용 메타 도구**만 받고, 작업에 필요한 도구 정의만 찾아 모델로 보냅니다.
- 도구 1,180개 기준 **541k → 15k tokens(36x)** 입니다.

!!! supplement "세션 외 보충 · Microsoft Learn (2026-11-29 확인)"
    [Tool search](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/tools/tool-search)

    - 켜면 `pin` 하지 않은 toolbox 도구는 목록에서 숨겨지고, 모델은 `tool_search`(필요한 기능을 자연어로 검색) · `call_tool`(찾은 도구를 이름으로 호출) 두 메타 도구와 `pin` 한 도구만 받습니다. 한 턴에 여러 번 검색할 수 있고, 한 번에 기본 5개 · 최대 10개를 돌려줍니다.
    - 검색은 도구의 **이름 · 설명 · 파라미터**를 BM25 로 매칭합니다. 설명이 없거나 모호한 도구는 잘 걸리지 않으므로, 도구가 하는 일과 다루는 작업을 설명에 적습니다. `additional_search_text` 로 검색어를 보강하고, 자주 쓰는 도구는 `pin` 으로 항상 보이게 둡니다.
    - 모델이 `tool_search` 를 부르지 않으면, system prompt 에 **"필요한 기능이 현재 도구 목록에 없으면 `tool_search` 를 호출하라"** 는 지시를 넣으라고 안내합니다.

### 3. Foundry 밖에서 쓰기 — GitHub Copilot 에 한 번에 설치 (GA)

- toolbox 는 원격 MCP endpoint 이므로, **MCP 를 쓸 수 있는 하네스면 어디서 돌든** 연결됩니다. 포털은 Agent Framework · LangGraph · Copilot SDK 예시 코드를 함께 보여 줍니다.
- VS Code 는 Toolboxes → Get code → **Install in VS Code** 로 설치하고 Foundry / Entra 계정으로 로그인한 뒤, tool search 로 도구를 찾아 부릅니다. 사용자 identity 는 toolbox 경계에서 쓰이고, 각 도구는 설정된 인증을 그대로 씁니다.
- Foundry 밖 하네스는 환경에 맞는 인증 방식을 골라야 합니다(경우에 따라 토큰).

### 4. 거버넌스 — Azure Policy 로 허용 도구 강제 (Public Preview)

<figure markdown="span">
  ![Manage: approved tools with Azure Policy (preview) 슬라이드. Azure Policy 로 허용 도구 정의(tool type, MCP endpoint 패턴, connector ID), Azure Policy 로 agent / toolbox 구성을 생성 · 수정 시 Audit 또는 Deny, 런타임에서 프로젝트 구성이 agent 와 toolbox runtime 을 통제. Start with Audit. Use Deny to reject configurations outside the approved set](THR859-one-endpoint-every-tool-mcp-a2a-skills-microsoft/tool-policy.jpg)
  <figcaption>▶ 영상 — Manage: approved tools with Azure Policy (preview)</figcaption>
</figure>

- 허용할 tool type · MCP endpoint 패턴 · connector ID 를 Azure Policy 로 정하면, agent · toolbox 구성을 만들거나 고칠 때 Audit · Deny 로 검사합니다. 런타임에는 그 **프로젝트 구성**이 agent · toolbox runtime 을 통제해, toolbox 를 거친 호출에도 같은 기준이 적용됩니다.
- 에이전트마다 체크리스트를 두는 대신 조직 전체에 "이 도구는 금지, 이 도구는 건별 허용" 을 걸 수 있습니다. Audit 으로 시작해 Deny 로 넓힙니다.

### 5. 모니터링 · 추적 — toolbox 대시보드 (GA) 와 OpenTelemetry

<figure markdown="span">
  ![toolbox 의 Monitor 탭. Errors over time 그래프(11/11–11/19, 오류 0)와 Consumption breakdown 표. 도구별 이름 · 유형 · 호출 수 · 성공률 · 마지막 사용 시각이 나오고, incidents 검색 도구 172회, site_systems 의 get_site_profile 87회, get_work_plan · get_deliveries · get_road_closures 각 86회, 모두 성공률 100%. All · Tools · Skills · Agents (A2A) 로 나눠 볼 수 있음](THR859-one-endpoint-every-tool-mcp-a2a-skills-microsoft/toolbox-monitor.jpg)
  <figcaption>▶ 영상 — toolbox Monitor 탭: 오류 추이와 도구별 호출</figcaption>
</figure>

- **toolbox 단위로 봅니다**: toolbox 하나를 여러 에이전트가 쓰면, 대시보드는 그 toolbox 를 거친 모든 호출을 모아 보여 줍니다 — 총 호출 · 성공률 · 활성 에이전트, 에이전트별 호출, 도구 선택(tool search 를 쓸 때 어떤 도구를 찾고 골랐는지), skill · A2A 사용량, 오류 추이, 도구별 호출 표입니다.
- **trace 는 OpenTelemetry 로 끝까지 이어집니다**: 모든 구간이 OpenTelemetry 와 Semantic Conventions for AI 를 따르므로, 에이전트가 toolbox 를 거쳐 도구나 다른 에이전트(A2A)를 부르는 흐름을 하나의 end-to-end trace 로 봅니다.
- 쓰는 흐름은 **대시보드에서 문제 있는 도구 · 기간 · 에이전트를 찾고 → 그 에이전트의 trace 에서 개별 호출을 확인**하는 순서입니다.

!!! supplement "세션 외 보충 · Microsoft Learn (2026-11-29 확인)"
    [Monitor toolbox usage](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/tools/monitor-toolbox) · [Set up tracing](https://learn.microsoft.com/en-us/azure/foundry/observability/how-to/trace-agent-setup)

    - 대시보드는 Foundry 프로젝트에 연결한 **Application Insights** 의 telemetry 를 읽습니다. 연결 · 조회 권한(Log Analytics Reader 등)이 있어야 보이고, 선택한 **toolbox 버전**의 호출만 집계합니다.
    - Foundry 는 trace 를 OpenTelemetry semantic conventions 로 Application Insights 에 저장합니다. 포털의 **Traces** 탭에서 최근 90일 trace 를 span 단위로 따라가며, 도구의 인자 · 결과 · 오류를 확인합니다.
    - 검증된 agent identity 없이 들어온 호출은 **Unattributed agent** 로 묶여, 총 호출에는 들어가지만 활성 에이전트 수에는 들어가지 않습니다.
    - trace 에는 사용자 입력 · 도구 인자 · 도구 결과가 담길 수 있어, 켜기 전에 접근 권한을 검토해야 합니다. 저장 · 보존 · 비용은 Application Insights 설정을 따릅니다.
    - 로컬 개발 중에는 Foundry Toolkit for VS Code 의 로컬 OTLP collector 로 Application Insights 없이 trace 를 볼 수 있습니다.

### 6. 구현 포인트 — toolbox 설계 · skill 전달 · OAuth consent

- **toolbox 는 업무 영역 단위로**: 에이전트마다 하나씩 만들기보다, 한 업무 영역의 API 도구와 그 API 를 어떻게 써야 하는지 적은 skill 을 한 toolbox 에 묶고 그 영역의 에이전트들이 붙여 쓰는 방식을 권합니다. OpenAPI 문서로 만든 도구는 API 의 버전이 많아도 tool search 가 필요한 것만 꺼냅니다.
- **skill · A2A 전달 방식**: toolbox 의 skill 은 MCP **resource** 로 나갑니다. 하네스가 MCP 에서 skill 을 내려받을 줄 알아야 하고, A2A 정보도 MCP primitive 로 전달됩니다. Foundry 에이전트를 A2A 로 연결할 때는 호출하는 에이전트에 Foundry Agent Consumer 역할이 필요합니다.
- **OAuth consent**: MCP 에는 consent 를 넘기는 표준이 없어, toolbox 는 **consent URL 을 담은 MCP 오류**를 돌려줍니다. 앱이 이 오류를 잡아 사용자에게 URL 을 띄우면, 사용자가 동의해 OBO 연결이 완성됩니다.
- **데이터 소스**: MCP 가 있는 서비스(예: Azure SQL)는 무엇이든 넣을 수 있고, 카탈로그 커넥터의 상당수는 Logic Apps · Power Apps 커넥터와 같은 것입니다.

## Why it matters

- 에이전트 팀마다 같은 도구 · API · 인증을 다시 붙이던 일을 **한 번 통합하고 여러 에이전트 · 개발 도구가 나눠 쓰는** 구조로 바꿉니다. 소비하는 쪽은 Foundry 에이전트가 아니어도 됩니다.
- 이번 업데이트는 그 공유를 **운영할 수 있게** 만드는 쪽입니다 — 도구 정의를 매번 모두 넘기는 부담을 줄이고(tool search), 허용 도구를 정책으로 강제하고(Azure Policy), 어느 도구가 실패하는지 봅니다(대시보드).
- 고객과 이야기할 때는 "MCP 서버를 몇 개 붙이느냐" 보다 **어떤 단위로 toolbox 를 나누고 누가 승인하느냐** 가 설계 질문이 됩니다.

## Caveats & open questions

- tool search 의 36x 는 Microsoft 측정값이고, 효과는 도구 수 · 작업에 따라 다릅니다. tool search 자체의 GA · Preview 상태는 화면에 나오지 않았습니다.
- **Skills CRUD API** 는 GA 목록에 있지만 "coming soon" 이고, **Web Search 를 toolbox 에서 쓰는 것**도 곧 지원 예정입니다.
- 다른 곳(예: Work IQ, Business Central)에 이미 만든 skill 을 가져오는 커넥터는 아직 없어, toolbox 에 다시 추가해야 합니다.
- OAuth consent 오류 처리는 MCP 표준 밖의 동작이라, 직접 만든 하네스는 이 오류를 처리하도록 구현해야 합니다.

## Resources

- 🎥 Session: https://ignite.microsoft.com/en-US/sessions/THR859
- ▶️ Video: https://medius.microsoft.com/Embed/video-nc/b6a56d3c-069b-411c-994d-247d0e0847f3

**공식 소개 글 · 문서**

- [Build once, reuse across your agent fleet: Tools and Toolboxes in Foundry](https://devblogs.microsoft.com/foundry/build-once-reuse-across-your-agent-fleet-tools-and-toolboxes-in-foundry/) (2026-11-18)
- [Toolbox overview (Microsoft Learn)](https://learn.microsoft.com/azure/foundry/agents/concepts/toolbox-overview)
- [Tool search (Microsoft Learn)](https://learn.microsoft.com/azure/foundry/agents/how-to/tools/tool-search)
- [Use a toolbox in VS Code (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/tools/use-toolbox-vs-code)
- [Monitor a toolbox (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/tools/monitor-toolbox)
- [Govern tools with Azure Policy (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/foundry/control-plane/govern-tools)
