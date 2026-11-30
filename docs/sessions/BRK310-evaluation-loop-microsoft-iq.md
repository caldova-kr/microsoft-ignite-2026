---
session_code: "BRK310"
title: "The evaluation loop for Microsoft IQ"
session_type: "Breakout"
topics: ["Microsoft IQ"]
catalog_tags: []
level: 200
speakers: ["Divya Chirasani", "Ahmad Qardahji"]
session_url: "https://ignite.microsoft.com/en-US/sessions/BRK310"
video_url: "https://medius.microsoft.com/Embed/video-nc/5206a819-5758-4701-ab12-d0f0ef80068f"
source_basis: ["catalog", "video", "slides"]
description: "출장 예약 데모로 검색 품질과 근거 사용을 구분하고, 골든 데이터셋과 운영 트레이스로 Microsoft IQ 에이전트를 평가하는 방법을 정리합니다."
tags: ["microsoft-iq", "foundry-iq", "evaluation", "grounding"]
status: "done"
last_updated: 2026-11-30
---

<!-- 범위: AI Apps 고객·아키텍트 관점에서 Microsoft IQ 에이전트의 검색·답변·도구 호출 평가 / 제외: 세션 밖 가격·리전·출시 상태, 데모의 실서비스 일반화 / 구성: 검색과 답변의 실패 구분 → 평가 기준 → 출장 예약 데모 -->

# [BRK310] The evaluation loop for Microsoft IQ

`Breakout` · `L200` · Microsoft IQ · 45 min · Speakers: Divya Chirasani, Ahmad Qardahji
{ .dg-factsheet }

## TL;DR

> **근거를 못 찾은 실패와 찾은 근거를 잘못 쓴 실패는 고치는 곳이 다릅니다.** 출장 정책을 연결한 데모에서도 통화를 환산하지 않자 숙박 상한을 넘겼습니다. 골든 데이터셋으로 배포 전 품질의 기준선을 만들고, 배포 후에는 운영 대화를 같은 기준으로 평가합니다. 미리 정의한 평가가 놓친 문제는 Insights가 찾아 다음 개선 후보로 넘길 수 있습니다.

<figure markdown="span">

  ![기업 지식에서 근거를 검색하고 순위를 매기는 단계와, 에이전트가 근거를 해석해 답하는 단계를 구분한 슬라이드입니다.](BRK310-evaluation-loop-microsoft-iq/retrieval-and-answer.jpg)

  <figcaption>슬라이드 #4 — Connecting context is just the start</figcaption>
</figure>

**세션 다시 보기**: [온디맨드 영상과 영어 자막](https://medius.microsoft.com/Embed/video-nc/5206a819-5758-4701-ab12-d0f0ef80068f) · [공식 발표 슬라이드](https://medius.microsoft.com/video/asset/PPT/5206a819-5758-4701-ab12-d0f0ef80068f)

## Why it matters

Microsoft IQ는 웹(Web IQ), 업무 맥락(Work IQ), 비즈니스 데이터(Fabric IQ), 사내 지식(Foundry IQ)을 연결하는 플랫폼입니다. 이 세션의 출장 데모는 그중 **Web IQ와 Foundry IQ**를 썼습니다.

올바른 정책이 검색 결과에 없거나 순위가 낮다면 문서 준비·청크 분할·검색 설정을 살펴봅니다. 근거를 가져왔는데도 해석이 틀렸다면 에이전트 지침·모델·검색 호출 시점을 점검합니다. **검색과 근거 사용을 따로 평가해야** 어느 변경이 효과가 있었는지 구분할 수 있습니다.

## Session summary

<figure markdown="span">

  ![에이전트 관측의 Build, Monitor, Detect, Improve 단계와 다음 Build로 돌아가는 흐름입니다.](BRK310-evaluation-loop-microsoft-iq/evaluation-loop.svg)

  <figcaption>슬라이드 #8 — The agent observability lifecycle을 바탕으로 다시 그린 흐름</figcaption>
</figure>

| 항목 | 상태 | 설명 |
| --- | --- | --- |
| [외부 에이전트 tracing](https://learn.microsoft.com/en-us/azure/foundry/observability/how-to/trace-agent-framework) | GA | Foundry 밖에서 만든 에이전트도 OpenTelemetry로 계측해 실행 경로를 확인합니다. Prompt agent와 hosted agent의 자동 추적과는 계측 방식이 다릅니다. |
| [Golden datasets](https://learn.microsoft.com/en-us/azure/foundry/observability/how-to/human-in-the-loop-golden-datasets) · [Annotations](https://learn.microsoft.com/en-us/azure/foundry/observability/how-to/human-in-the-loop-annotate) · [Evaluation datasets](https://learn.microsoft.com/en-us/azure/foundry/observability/how-to/human-in-the-loop-create-datasets) | Preview | 실제 실행에 붙인 평가·의견·기대 결과를 테스트 사례로 남깁니다. 새 실패를 기존 데이터셋에 추가하면 여러 버전을 같은 사례로 비교할 수 있습니다. |
| [Safety in rubric evaluators](https://learn.microsoft.com/en-us/azure/foundry/concepts/evaluation-evaluators/rubric-evaluators) | Preview | 업무에 맞춰 허용·비허용 행동과 예시를 정의하고, 에이전트 행동을 그 기준으로 평가합니다. |
| [Fleet overview · Fleet cost](https://learn.microsoft.com/en-us/azure/foundry/control-plane/monitor-fleet) | Preview | 프로젝트 내 여러 에이전트의 상태·품질을 훑고, 프로젝트·에이전트·실행별 추정 비용을 확인합니다. |
| Continuous evaluation의 Decision Model 1.1 | 미언급 | 운영 대화를 평가할 때 채팅 모델 대신 정해진 질문에 판정과 신뢰도를 반환하는 모델을 선택할 수 있습니다. 모델이 판단 이유를 문장으로 설명하지는 않습니다. (영상 32:00) |
| [Insights](https://learn.microsoft.com/en-us/azure/foundry/observability/how-to/agent-insights) | GA | 운영 트레이스를 정기적으로 분석해 기존 평가 항목이 놓친 반복 문제를 찾습니다. 발견 항목에서 연결된 트레이스로 돌아가 판단 근거를 확인할 수 있습니다. |
| [Agent Optimizer](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/agent-optimizer-overview) · Insights to Optimizer · Optimize skills from traces · Optimize for cost | Preview | 실패 원인에 맞는 지침·스킬 수정안을 비교하거나, 품질 기준을 지키면서 토큰을 줄이는 후보를 시험합니다. 후보를 고른 뒤 운영 승격은 팀이 결정합니다. |

## Demo highlights

### 출장 예약의 평가 기준

항공편과 호텔 예약은 각각 별도의 MCP 도구가 맡았습니다. 답변 문장만 보면 놓칠 수 있는 **이전 도구 호출에서 확인한 항공편을 실제 예약 요청에 사용했는지**도 평가 기준에 넣었습니다.

<figure markdown="span">

  ![도구 호출과 스키마에는 코드 검사, 근거와 관련성에는 모델 평가, 애매하거나 중요한 판단에는 전문가 검토를 적용하는 기준입니다.](BRK310-evaluation-loop-microsoft-iq/evaluator-selection.jpg)

  <figcaption>슬라이드 #12 — Identify what is important to measure</figcaption>
</figure>

- 데모 대화의 트레이스에 ‘정책을 지키는 항공편과 예산 이내의 호텔을 제시’라는 기대 결과를 남기고, 이를 골든 데이터셋에 추가했습니다.
- 자동 생성한 품질 루브릭의 초기 결과가 낮자, 곧바로 에이전트를 바꾸지 않았습니다. 먼저 **필수 기준과 있으면 좋은 기준이 평가에 섞였는지** 확인하고, 업무 맥락을 더 제공해 루브릭을 다시 잡았습니다.

### 운영 트레이스에서 드러난 통화 환산 오류

- 항공편 결과에는 환산되지 않은 여러 통화가 섞였고, 호텔은 **1박 $200** 상한을 영국 파운드 금액에 환산 없이 적용했습니다. 두 문제에 남긴 수정 기준은 **정렬하거나 한도를 적용하기 전에 통화를 통일하는 것**이었습니다.
- 문제 트레이스에 기대 행동을 적고 Agent Optimizer로 넘겨 수정 후보를 비교했습니다. 운영 트래픽의 지속 평가에는 **오프라인과 같은 평가기**를 쓰는 것을 권장했습니다. 비교 기준이 같아도 운영 대화와 골든 데이터셋의 구성은 다를 수 있습니다.

## Caveats & open questions

- **$200 상한은 데모의 정책값**입니다. 자체 에이전트에서도 통화와 한도를 어떤 정책으로 비교할지 먼저 정하고, 그 기대 결과를 고정된 사례로 검증해야 합니다.

## Resources

- [공식 세션 페이지](https://ignite.microsoft.com/en-US/sessions/BRK310)
- [온디맨드 영상 및 영어 자막](https://medius.microsoft.com/Embed/video-nc/5206a819-5758-4701-ab12-d0f0ef80068f)
- [공식 발표 자료 다운로드 (PowerPoint)](https://medius.microsoft.com/video/asset/PPT/5206a819-5758-4701-ab12-d0f0ef80068f)
- [세션에서 안내한 Foundry 지속 개선 소개](https://azure.microsoft.com/en-us/blog/continuous-improvement-comes-to-microsoft-foundry/)

## Related sessions

- [BRK249: From traces to better agents: The Foundry improvement loop](BRK249-from-traces-better-agents-foundry-improvement-loop.md)
- [BRK416: Drive modern operations with Azure Monitor](BRK416-drive-modern-operations-azure-monitor.md)
