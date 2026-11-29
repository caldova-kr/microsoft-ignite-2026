---
session_code: "BRK249"
title: "From traces to better agents: The Foundry improvement loop"
session_type: "Breakout"
topics: ["Agent Platform"]
catalog_tags: ["Microsoft Foundry", "Observability and evaluation"]
level: 200
speakers: ["Avinav Jami", "Charles Kim", "Takashi Okamoto", "Yuji Shono"]
session_url: "https://ignite.microsoft.com/en-US/sessions/BRK249"
video_url: "https://medius.microsoft.com/Embed/video-nc/25394d02-90b5-4b9c-a642-2ee6e7b042a6"
source_basis: ["catalog", "video", "slides"]
description: "Microsoft Foundry에서 운영 트레이스와 전문가 피드백을 평가 기준으로 바꾸고, 수정안을 비교해 다음 버전을 결정하는 과정을 데모와 PMO 사례로 살펴봅니다."
tags: ["foundry", "observability", "evaluation", "agent-optimization"]
status: "draft"
last_updated: 2026-11-29
---

<!-- 범위: AI Apps 고객·아키텍트 관점의 Foundry 개선 루프, 연구 에이전트 데모와 PMO 사례 / 제외: 세션 밖 제품 정보, 조직 전체 FinOps 정책 / 구성: 운영 문제와 의미 → PMO 사례 → 출시 상태 → 개선 루프와 데모 -->

# [BRK249] From traces to better agents: The Foundry improvement loop

`Breakout` · `L200` · Agent Platform · 45 min · Speakers: Avinav Jami, Charles Kim, Takashi Okamoto, Yuji Shono
{ .dg-factsheet }

## TL;DR

> Microsoft Foundry의 개선 루프는 **운영에서 발견한 실패를 다음 버전이 통과해야 할 테스트**로 바꿉니다. 업무 전문가가 기대 결과를 정하면, Insights로 반복 실패를 찾고 Agent Optimizer가 같은 기준으로 수정 후보를 비교합니다. 배포할 변경은 사람이 고르고, 배포 뒤에는 운영 대화를 샘플링해 다시 평가합니다. 연구 에이전트의 점수는 한 차례 개선 뒤 같은 질문·같은 평가에서 **36%에서 89%로** 올랐습니다.

<figure markdown="span">

  ![한 에이전트와 한 문제에서 시작하는 네 단계의 개선 루프가 표시된 슬라이드입니다.](BRK249-from-traces-better-agents-foundry-improvement-loop/improvement-loop.jpg)

  <figcaption>▶ 영상 35:44 — Start with one agent and one problem</figcaption>
</figure>

**세션 다시 보기**: [온디맨드 영상과 영어 자막](https://medius.microsoft.com/Embed/video-nc/25394d02-90b5-4b9c-a642-2ee6e7b042a6) · [공식 발표 슬라이드](https://medius.microsoft.com/video/asset/PPT/25394d02-90b5-4b9c-a642-2ee6e7b042a6)

## Why it matters

**실행 성공과 업무 성공은 다릅니다.** R&D 검토 에이전트가 오류 없이 답해도 제조·재무·규제 부서의 근거를 확인하지 않았다면, 그 답을 투자 판단에 쓰기 어렵습니다. 발표는 사용자 불만이 들어온 뒤 트레이스를 한 건씩 읽고 수정안을 추측해 배포하는 방식에서 벗어나, 역할별로 같은 증거를 쓰는 흐름을 제안했습니다.

- **업무 전문가**는 실제 실행에 빠진 확인 절차와 기대 결과를 남깁니다. 한 번의 불만이 다음 버전에서도 돌려 볼 테스트로 바뀝니다.
- **개발자**는 반복 실패를 묶어 봅니다. 호출 자체를 건너뛴 문제와 호출했지만 설정이 빠져 실패한 문제는 고쳐야 할 곳이 다릅니다.
- **배포 책임자**는 최적화 도구의 제안을 그대로 내보내지 않습니다. 기준선과 비교해 개선이 확인됐는지 보고, 무엇을 배포할지 결정합니다.

*적용 아이디어*: 첫 적용부터 모든 에이전트를 평가하기보다, 실패했을 때 재작업이 생기는 업무 하나를 고릅니다. 예를 들어 투자 검토라면 답변에 필요한 부서 확인을 마쳤는지부터 채점합니다.

## Customer scenarios

### PMO 에이전트: 조회는 정확하게, 확인되지 않은 결정은 보류

PMO 팀이 원한 것은 더 그럴듯한 요약이 아니라 **올바른 업무 항목을 찾아, 확인된 근거만으로 답하는 에이전트**였습니다. 에이전트는 프로젝트 현황·위험을 정리하고 후속 조치를 제안하지만, 실행 여부는 PM·PMO 담당자가 판단합니다.

<figure markdown="span">

  ![PMO 에이전트의 기준선과 최적화 후 가중 품질 점수 및 평가 조건을 비교합니다.](BRK249-from-traces-better-agents-foundry-improvement-loop/pmo-evaluation.jpg)

  <figcaption>▶ 영상 30:48 — Business-Defined Evaluation Improved Agent Quality</figcaption>
</figure>

- **실패 원인**: 기존 에이전트는 사용자가 부르는 작업 키를 Azure DevOps의 Work Item ID로 해석했습니다. 조회부터 틀려 답변을 뒷받침할 기록을 가져오지 못했습니다.
- **수정 후 행동**: 올바른 작업 항목을 찾아 상태와 관련 맥락을 확인했습니다. 다만 팀이 승인했다고 볼 근거는 없었으므로, 진행 상태를 최종 결정으로 바꿔 말하지 않았습니다.
- **품질 측정**: 업무 기준 **14개**에 가중치를 둔 100점 척도에서 **68.6 → 83.3점**으로 올랐습니다. 데이터셋은 학습 **90건**·평가 **30건**이며, 시스템 프롬프트와 스킬은 함께 개선했습니다.
- **업무 시간 추정**: 10개월 참조 프로젝트의 선별된 PMO 업무에서, 사람만 수행하는 경우 **907.3시간**과 에이전트 지원 후 사람의 검토를 유지하는 경우 **364.7시간**을 비교했습니다. 이 범위의 절감 폭은 **약 60%로 추정했습니다.**

## Key announcements

세션에서 명시한 출시 상태만 나눴습니다. Preview의 세부 유형은 발표에서 구분하지 않았습니다.

### GA

| 항목 | 근거 | 비고 |
| --- | --- | --- |
| Insights | 영상 18:14 · 슬라이드 #15 | 트레이스에서 반복 실패를 묶고 우선순위를 매깁니다. |
| Foundry 외부 에이전트 tracing | 영상 18:27–18:31 · 슬라이드 #15, #30 | Foundry 밖에서 실행되는 에이전트의 OpenTelemetry 트레이스도 가져옵니다. |

### Preview

| 항목 | 근거 | 비고 |
| --- | --- | --- |
| 트레이스 주석, Rubric evaluators, 평가·골든 데이터셋 | 영상 17:37–18:04 · 슬라이드 #14 | 현업의 피드백을 다음 버전에도 적용할 평가 기준과 사례로 남깁니다. |
| Insights에서 Agent Optimizer로 전달 | 영상 18:49–18:57 · 슬라이드 #16 | 반복 실패를 수정 후보 평가로 연결합니다. |
| 스킬·프롬프트 최적화 | 영상 19:00–19:16 · 슬라이드 #16 | 과거 실행과 피드백을 기반으로 에이전트 지침을 개선합니다. |
| 비용 최적화, 라우팅, 학습 | 영상 19:08–19:16 · 슬라이드 #16 | 발표에서 최적화 선택지로 소개한 범위입니다. |

## Session summary

### Establish · 좋은 실행의 기준

먼저 “좋은 답변”의 뜻을 팀의 업무 기준으로 정합니다. 전문가가 트레이스에 기대한 행동과 결과를 주석으로 남기면, 루브릭은 **무엇을 채점할지**, 골든 데이터셋은 **어떤 사례로 매번 비교할지**를 정하는 데 쓰입니다.

### Identify · 트레이스에서 반복 실패의 우선순위

Insights는 오답·느린 실행·비용 급증·위험한 출력처럼 팀이 살펴볼 패턴을 여러 트레이스에서 찾습니다. 비용은 낮은지 높은지만 보는 대신, 어떤 실행에서 급증이 반복되는지 짚고 최적화할 후보로 삼을 수 있습니다.

### Optimize · 같은 평가로 수정 후보 비교

Agent Optimizer는 스킬이나 프롬프트 변경 등의 후보를 기존 평가 기준과 가드레일을 놓고 시험합니다. 발표가 제시한 비용 측면의 목표는 **품질을 낮추지 않고 비용을 줄이는 것**입니다. 평가 결과는 배포 판단의 근거이지, 배포 승인 자체가 아닙니다.

### Validate and repeat · 배포 전 기준선과 배포 후 운영 평가

<figure markdown="span">

  ![기준선 설정, 실패 식별, 최적화, 검증을 반복하는 루프에서 배포 전 비교와 배포 후 지속 평가를 강조한 슬라이드입니다.](BRK249-from-traces-better-agents-foundry-improvement-loop/validate-and-repeat.jpg)

  <figcaption>▶ 영상 19:53 — Is the new version better?</figcaption>
</figure>

배포 전에는 새 버전을 기준선과 비교합니다. 발표는 GitHub Actions나 Azure DevOps에서 평가를 릴리스 조건으로 삼는 방법을 제시했습니다. 배포 후에는 운영 트래픽에서 대화를 샘플링해 채점하고, 더 나은 버전을 다음 비교의 기준선으로 삼습니다.

## Demo highlights

### 연구 에이전트: 같은 질문에서 갈린 답변 근거

Charles Kim이 던진 질문은 R&D 프로그램의 현황을 알려 달라는 것이었습니다. 답에 필요한 부서는 **임상·제조·재무·규제**였지만, 처음에는 임상만 확인한 뒤 답했습니다. 사용자가 놓친 부서를 일일이 되묻는 대신, 무엇을 고쳐야 하는지 트레이스에 남기는 데모입니다.

<figure markdown="span">

  ![같은 질문에 대해 개선 전후의 확인 부서, 추가 프롬프트 횟수, 평가 점수를 비교하는 슬라이드입니다.](BRK249-from-traces-better-agents-foundry-improvement-loop/research-agent-before-after.jpg)

  <figcaption>▶ 영상 17:13 — The same question, a better agent</figcaption>
</figure>

- **주석에서 스킬로**: 답변 전에 사용자가 접근할 수 있는 부서를 확인하라는 피드백을 남겼습니다. *Learn from past activity*는 주석과 과거 트레이스를 바탕으로 Fabric IQ를 통해 부서를 확인하도록 스킬 변경을 제안했습니다.
- **별도 실패의 진단**: Insights는 부서 호출을 시도했지만 설정 누락으로 실패한 트레이스도 찾았습니다. 첫 문제는 스킬 수정, 두 번째 문제는 설정 수정이 필요한 경우였습니다.
- **다시 측정**: 최적화 한 차례 뒤 네 부서를 모두 확인하고 답했습니다. 같은 질문을 같은 평가로 비교한 결과, **추가 프롬프트 20 → 3회**, **평가 점수 36% → 89%**.

### 지속 평가: 운영 대화 샘플링

<figure markdown="span">

  ![Foundry 평가 설정에서 데이터 원본으로 Live traffic을 선택하고 실행 간격과 실행당 트레이스 수를 지정하는 화면입니다.](BRK249-from-traces-better-agents-foundry-improvement-loop/continuous-evaluation-live-traffic.jpg)

  <figcaption>▶ 영상 15:02 — Foundry의 Live traffic 지속 평가 설정</figcaption>
</figure>

발표자는 운영 대화 일부에 직접 만든 업무 루브릭을 적용했습니다. 배포 전의 동일 질문 비교가 특정 수정의 효과를 보여 줬다면, 이 설정은 **새 버전이 이후의 운영 대화에서도 기준을 충족하는지** 확인하기 위한 것입니다.

## Caveats & open questions

- 연구 에이전트 수치는 동일 질문의 데모 비교입니다. 다른 업무나 실제 운영 트래픽에서도 그 개선 폭이 유지되는지는 별도 검증이 필요합니다.
- PMO는 시스템 프롬프트와 스킬을 함께 개선했으므로, 둘 중 어느 변경이 점수에 얼마나 기여했는지는 이 결과만으로 알 수 없습니다.
- 지속 평가는 시연됐지만 발표에서 출시 상태를 별도로 명시하지 않았습니다.

## Resources

- [공식 세션 페이지](https://ignite.microsoft.com/en-US/sessions/BRK249)
- [온디맨드 영상 및 영어 자막](https://medius.microsoft.com/Embed/video-nc/25394d02-90b5-4b9c-a642-2ee6e7b042a6)
- [공식 발표 자료 다운로드 (PowerPoint)](https://medius.microsoft.com/video/asset/PPT/25394d02-90b5-4b9c-a642-2ee6e7b042a6)

## Related sessions

- [BRK251: Agents in production: Observe, evaluate, and optimize with Foundry](https://ignite.microsoft.com/en-US/sessions/BRK251)
- [THR860: Make every agent better: The continuous optimization loop](https://ignite.microsoft.com/en-US/sessions/THR860)
