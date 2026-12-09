---
session_code: "ODSP2115"
title: "AI-supported decision making in transport: Optimizing split orders"
session_type: "Pre-recorded"
topics: ["Cloud & AI"]
catalog_tags: ["Agents", "Customer", "AI Transformation"]
level: 200
speakers: ["Hassan Rashid", "Kamil Zukowski"]
session_url: "https://ignite.microsoft.com/en-US/sessions/ODSP2115"
video_url: "https://medius.microsoft.com/Embed/video-nc/80bd51ae-7b36-499c-ab8d-3937069c4010"
source_basis: ["catalog", "transcript", "video"]
description: "Albert Heijn과 EPAM이 트럭 용량을 넘는 주문을 나누는 야간 planner를 돕는 AI 조언 에이전트를 Microsoft Agent Framework와 Azure OpenAI로 만든 PoC 사례입니다."
tags: ["customer-story", "retail", "supply-chain", "agent-framework", "human-in-the-loop"]
status: "done"
last_updated: 2026-12-09
---

<!-- 범위: 리테일 고객 사례 — Albert Heijn 공급망의 주문 분할(split order) 문제, 진단, 주문 분할을 고른 이유, Split Order Advisor 의 판단 방식과 구성, 현재 단계 / 제외: 없음(15분 세션 전체가 한 사례) / 구성: 고객 사례 노트(tags: customer-story) — 누가 → 문제 → 진단 → 선정 이유 → 적용 → 현재 단계, 이어서 아키텍처 · 데모 패턴 / 가정(autopilot): 세션 밖 보충(supplement) 없이 세션 내용만 -->

# [ODSP2115] Albert Heijn 고객 사례 — 트럭 주문 분할을 돕는 AI 조언 에이전트

`Pre-recorded` · `L200` · Cloud & AI · Speakers: Hassan Rashid, Kamil Zukowski
{ .dg-factsheet }

EPAM 의 Senior Solution Architect **Hassan Rashid** 와, Albert Heijn product organization 에서 공급망 도메인 product owner 를 맡고 있는 **Kamil Zukowski** 가 함께 진행한 사전 녹화 세션입니다.

## TL;DR

> **Albert Heijn 은 EPAM 과 함께, 트럭 용량을 넘은 주문을 다른 운행으로 나누는 야간 planner 의 판단을 돕는 AI 조언 에이전트를 PoC 로 만들었습니다.** 규칙 계산은 C# 도구가 하고 모델은 그 결과를 묶어 설명하며, 최종 결정은 planner 가 내립니다. 지금은 평가 단계입니다.

<figure markdown="span">

  ![적재율 112% 인 트럭과 실리지 못한 화물, planner 가 몇 분 안에 답해야 하는 질문들을 보여 준다.](ODSP2115-ai-supported-decision-making-transport-optimizing-split-orders/truck-over-capacity.jpg)

  <figcaption>▶ 영상 — One truck. More orders than space.</figcaption>
</figure>

## Why it matters

리테일 공급망에서 물류 판단 하나가 늦으면 매장 진열대가 빕니다. 세션은 결품 비용을 시장 평균 수치로 보여 주고, 물 하나가 빠지면 함께 사려던 감자칩 · 맥주도 팔리지 않는다고 설명합니다. 빈 진열대 하나가 장바구니 하나를 잃는 셈입니다.

<figure markdown="span">

  ![결품으로 인한 판매 손실, 운송비 증가, 매장 문의가 필요한 배송 건수, 약속 시간을 벗어난 배송 건수를 시장 평균 수치로 보여 준다.](ODSP2115-ai-supported-decision-making-transport-optimizing-split-orders/gap-on-shelf.jpg)

  <figcaption>▶ 영상 — And every gap ends up on the shelf. (based on market data averages)</figcaption>
</figure>

이 사례에서 가져갈 점은 에이전트를 사람 대신 결정하는 도구가 아니라 **숙련자의 판단을 모든 근무조에 나눠 주는 조언자**로 설계했다는 것입니다.

## Customer scenarios

### 누가 — Albert Heijn 과 EPAM

- **Albert Heijn**: 여러 물류센터(DC)에서 전국 매장으로 상품을 나르는 리테일러입니다. 세션에는 공급망 도메인 product owner 가 나와 문제와 기대를 직접 설명합니다.
- **EPAM**: Albert Heijn 과 함께 PoC 를 만든 파트너입니다. 솔루션 아키텍트가 구성과 데모를 맡았습니다.

### 문제 — 몇 분 안에 끝내야 하는 주문 분할

평소에는 공급사 → 물류센터 → 운송 → 매장 흐름이 계획대로 돌아갑니다. 문제는 폭염 · 휴일 피크 · 지역 행사처럼 수요가 몇 시간 만에 바뀔 때입니다. 계획은 지난주 · 과거 데이터로 세워 두었기 때문에 트럭 적재율이 100% 를 넘는 운행이 생깁니다. 야간 근무 planner 는 출발 마감 전에 넘친 화물을 기존 운행으로 옮길지, 새 트럭을 배정할지 몇 분 안에 정해야 합니다.

- **여러 시스템**: planner 는 QUATRO · PTS · TD Matrix · TOM 같은 시스템과 스프레드시트, 전화 · 이메일을 오가며 운행 · 매장 · 물류센터 · 화물량 정보를 손으로 맞춰 봐야 합니다.
- **결과 차이**: 같은 정보를 받아도 신규 · 파트타임 planner 와 숙련 planner 의 판단이 다릅니다.
- **비용**: 추가 운행은 운송비를 올리고, 대기 트럭이 모자라면 주문이 늦게 출발합니다.

<figure markdown="span">

  ![신규 planner 는 비용이 드는 대기 트럭을 쓰고, 숙련 planner 는 경험으로 경로를 바꾼다는 대비를 보여 준다.](ODSP2115-ai-supported-decision-making-transport-optimizing-split-orders/depends-on-shift.jpg)

  <figcaption>▶ 영상 — So the outcome depends on who is on shift.</figcaption>
</figure>

### 진단 — 계획 로직이 아니라 공유 맥락의 부족

Albert Heijn 은 커뮤니케이션 · 실행 가능성 분석 · 예측 평가 · 실시간 모니터링 기능을 이미 갖추고 있었습니다. 다만 각각 따로 돌아가는 섬이었고, 이를 **business ontology** 로 묶어 AI 가 비즈니스 맥락을 이해하게 하는 것이 출발점이었습니다.

<figure markdown="span">

  ![커뮤니케이션, 실행 가능성 분석, 예측 평가, 실시간 모니터링이 business ontology 기반의 공유 맥락으로 연결되는 그림이다.](ODSP2115-ai-supported-decision-making-transport-optimizing-split-orders/shared-context.jpg)

  <figcaption>▶ 영상 — Not a lack of planning logic. A lack of shared context.</figcaption>
</figure>

### 선정 이유 — 왜 주문 분할부터

후보 업무를 비즈니스 가치와 실행 가능성으로 놓고 보니, 주문 분할은 가장 큰 비용 절감 건은 아니었습니다. 그래도 사람의 추론이 핵심인 업무라 먼저 골랐습니다. 숙련 planner 만큼 조언할 수 있다는 것이 확인되면, 숙련 직원이 하는 공급망의 다른 업무로도 넓힐 수 있기 때문입니다.

<figure markdown="span">

  ![Split Order advisor 를 비즈니스 가치와 실행 가능성이 모두 높은 위치에 두고, PoC 로 증명하려는 목표 네 가지를 함께 보여 준다.](ODSP2115-ai-supported-decision-making-transport-optimizing-split-orders/value-meets-feasibility.jpg)

  <figcaption>▶ 영상 — We started where value meets feasibility.</figcaption>
</figure>

- 오른쪽 수치는 PoC 가 **증명하려고 세운 목표**(What we set out to prove)입니다. 성공 기준은 planner 가 조언을 믿고 쓰는지, 비즈니스 규칙이 항상 지켜지는지, KPI 가 개선되거나 유지되는지입니다.

### 적용 — Split Order Advisor

Split Order Advisor 는 넘친 운행 하나를 고르면 옮길 후보를 좁혀 가며 조언합니다. 숙련 planner 의 추론 방식을 따라 하도록 만들었습니다.

<figure markdown="span">

  ![같은 물류센터, 운영 규칙, 순위, 경로 검증을 거쳐 후보를 좁히고 AI 가 설명하는 다섯 단계와 strict · relaxed 두 모드를 보여 준다.](ODSP2115-ai-supported-decision-making-transport-optimizing-split-orders/rules-in-code-reasoning-ai.jpg)

  <figcaption>▶ 영상 — Rules in code. Reasoning by AI.</figcaption>
</figure>

- **relaxed 모드가 필요한 이유**: 마감은 지키되, 예를 들어 2분 늦는 배송은 매장에 알리면 운영에 영향이 없을 수 있습니다. 이런 판단은 기존 ML 로는 어려워 GenAI 를 썼다고 설명합니다.

### 현재 단계

PoC 는 평가 단계입니다. planner 와 에이전트가 같은 건을 어떻게 추론하는지 나란히 비교했고, Albert Heijn 은 "really promising results" 라고 평가했습니다. 에이전트는 조언만 하고 실행은 하지 않습니다. 앞으로 에이전트가 직접 결정하는 단계도 검토할 수 있지만, 지금은 최종 결정을 planner 에게 둡니다.

## Architecture

<figure markdown="span">

  ![planner 브라우저, .NET 10 Blazor Server 대시보드, Microsoft Agent Framework 와 Azure OpenAI 기반 AI Advisor, C# 도구 다섯 개, 입력 파일 네 개, 세션 데이터, 출하 분석, 경로 검증으로 이어지는 구성도다.](ODSP2115-ai-supported-decision-making-transport-optimizing-split-orders/built-on-dotnet-azure-openai.jpg)

  <figcaption>▶ 영상 — Built on .NET and Azure OpenAI.</figcaption>
</figure>

에이전트는 [Microsoft Agent Framework](https://learn.microsoft.com/en-us/agent-framework/overview/) 와 Azure OpenAI 로 만들었고, 세션은 이를 Microsoft Foundry 를 바탕으로 한 작업으로 소개합니다.

- **계산은 코드, 설명은 모델**: "The model never guesses capacity or routes." 용량 · 규칙 · 경로 계산은 테스트한 C# 도구가 하고, 모델은 도구를 골라 부르고 결과를 설명하는 일만 맡습니다. 규칙을 모두 지키는 탐색과 일부 완화하는 탐색도 별도 도구로 나눴습니다.
- **데모 데이터와 실제 데이터**: 데모는 mock 데이터 파일을 올려 planner 세션 메모리에 두는 방식입니다. 실제 데이터로는 여러 시스템의 데이터를 ontology 형태로 옮기는 데 많은 시간을 들였다고 합니다.

## Demo highlights

<figure markdown="span">

  ![AI Advisor 의 전체 분석 끝에 실행 전 재검증할 항목, 제공되지 않은 데이터, 추천의 범위를 밝히는 문장이 나오는 데모 화면이다.](ODSP2115-ai-supported-decision-making-transport-optimizing-split-orders/demo-full-analysis.jpg)

  <figcaption>▶ 영상 — AI Advisor 의 Full analysis (데모용 mock 데이터)</figcaption>
</figure>

| 패턴 | 구성 | 쓸 곳 |
|---|---|---|
| 예외만 먼저 보여 주기 | 전체 출하 중 용량을 넘은 건만 따로 표시하고, 건마다 `Advise`(strict) · `Try`(relaxed) 버튼을 둡니다. | 사람이 개입해야 하는 건이 정해져 있는 운영 화면 |
| 빠른 답 + 전체 분석 | 옮길 주문, 옮긴 뒤 두 운행의 적재율, 예상 주행 시간을 Quick Answer 로 주고, 추론 과정은 Full analysis 로 펼쳐 봅니다. | 조언을 검증하고 신뢰를 쌓아야 하는 평가 단계 |
| 조건부 추천과 선택지 | 경로가 배송 시간 조건을 벗어나면 "Conditional recommendation" 으로 재검증이 필요하다고 표시하고, 합칠 수 있는 운행 두 개를 선택지로 줍니다. | 규칙 예외를 사람이 판단해야 하는 곳 |
| 가정과 범위를 답에 밝히기 | 전체 분석 끝에 실행 전 다시 확인할 것(늦은 출발의 주행 시간, 창고 출발 가능 여부), 제공되지 않은 데이터(창고 복귀 구간), 추천의 범위("capacity-feasible split recommendation, not a dispatch-ready timing approval")를 적고, 주문을 옮기지 않았다고 밝힙니다. | 데이터가 일부 빠진 채로 조언해야 하는 운영 판단 |

## Caveats & open questions

- 20% · +10% 는 PoC 가 증명하려던 목표로 소개됐습니다. 평가에서 실제로 얻은 수치는 무엇인가요?
- 실제 데이터를 ontology 로 옮긴 작업은 어떤 범위와 방식이었나요?
- relaxed 모드에서 허용할 예외(늦어도 되는 시간, 더 큰 차량, 두 운행 분할)의 기준은 누가 어떻게 정하나요?

## Resources

- [ODSP2115 공식 세션 페이지](https://ignite.microsoft.com/en-US/sessions/ODSP2115)
- [온디맨드 영상](https://medius.microsoft.com/Embed/video-nc/80bd51ae-7b36-499c-ab8d-3937069c4010)
- [Microsoft Agent Framework Overview — Microsoft Learn](https://learn.microsoft.com/en-us/agent-framework/overview/)

## Related sessions

- [THR897 — Cloud management for every Windows Server](https://ignite.microsoft.com/en-US/sessions/THR897) — 매장 수백 곳을 운영하며 ERP · SQL Server 를 옮긴 Levi Strauss 사례
- [BRK476 — Activate your retail intelligence: High-value agentic AI use cases](https://ignite.microsoft.com/en-US/sessions/BRK476) — Columbia Sportswear 와 함께 본 리테일 에이전트 AI 활용 사례

<!--
T1 근거 위치 — ODSP2115 영상 · 공식 트랜스크립트:
- 발표자 소개 · PoC 와 Microsoft Foundry: 00:20–01:00.
- 평소 흐름과 불확실성(폭염 · 휴일 · 지역 행사), 야간 근무 주문 분할: 01:00–02:40 (슬라이드 04/15).
- 여러 시스템 · 신규/숙련 planner 차이: 03:00–05:00 (슬라이드 06/15).
- 운송비 · 대기 트럭 · 빈 진열대, 시장 평균 수치: 05:20–06:40 (슬라이드 07/15).
- 공유 맥락 · business ontology: 07:00–07:30 (슬라이드 08/15). advisory · human-in-the-loop: 07:30–08:20.
- 주문 분할 선정 이유와 목표: 08:20–09:50 (슬라이드 10/15).
- hard rules · 순위 · 경로 검증 · strict/relaxed · 2분 예시: 10:40–11:50 (슬라이드 12/15).
- .NET · Agent Framework · Azure OpenAI · 도구 다섯 개: 12:00–12:30 (슬라이드 13/15).
- 여러 시스템(QUATRO 등) · ontology 이전: 03:00–04:00 (슬라이드 05/15), 12:40–13:00.
- 데모(mock 데이터, ontology 이전 작업 언급, Quick Answer · Full analysis · 선택지 두 개): 12:40–15:50. Full analysis 의 가정 · 범위 문장: 15:30. 마무리 평가 "really promising results": 15:50.
-->
