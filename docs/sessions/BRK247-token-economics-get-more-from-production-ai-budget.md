---
session_code: "BRK247"
title: "Token economics: Get more from your production AI budget"
session_type: "Breakout"
topics: ["Agent Platform"]
catalog_tags: ["Microsoft Foundry", "Customer", "FinOps"]
level: 200
speakers: ["Chris Hoder", "Kosti Vasilakakis", "SukYeon Jung", "Alex Tyrrell"]
session_url: "https://ignite.microsoft.com/en-US/sessions/BRK247"
video_url: "https://medius.microsoft.com/Embed/video-nc/67297ad2-a05f-44b5-96dd-3c742107e1e0"
source_basis: ["catalog", "video", "slides"]
description: "같은 품질 기준을 유지하면서 업무 건당 비용을 낮추는 모델 선택, 프롬프트 캐시, 처리 옵션, 예약 용량과 예산 제어를 정리합니다."
tags: ["foundry", "finops", "prompt-caching", "model-routing"]
status: "draft"
last_updated: 2026-11-30
---

<!-- 범위: AI Apps 고객·아키텍트 관점에서 업무 건당 비용과 품질·지연의 균형 / 제외: 모의 수치를 실측으로 해석하거나 세션 예시를 현재 가격·리전으로 일반화하는 설명 / 구성: 비용 문제 → 고객 사례 → 네 가지 비용 조정 수단 → 예산 제어 -->

# [BRK247] Token economics: Get more from your production AI budget

`Breakout` · `L200` · Agent Platform · 45 min · Speakers: Chris Hoder, Kosti Vasilakakis, SukYeon Jung, Alex Tyrrell
{ .dg-factsheet }

## TL;DR

> **토큰 단가가 아니라 품질 기준을 통과한 업무 한 건의 비용**을 봅니다. Foundry에서 버전별 비용 차이를 트레이스로 좁힌 뒤, 단계별 모델·프롬프트 캐시·처리 옵션·용량을 하나씩 바꾸고 같은 평가를 다시 돌립니다. 절감이 확인돼도 운영에선 비용이나 토큰 예산을 따로 설정해 다음 급증에 대비합니다.

<figure markdown="span">

  ![토큰 지출의 위치를 찾고, 같은 품질로 비용을 낮춘 뒤, 예산으로 제한하는 세 단계가 표시됩니다.](BRK247-token-economics-get-more-from-production-ai-budget/token-spend-workflow.jpg)

  <figcaption>슬라이드 #48 — See it. Fix it. Keep it in bounds.</figcaption>
</figure>

**세션 다시 보기**: [온디맨드 영상과 영어 자막](https://medius.microsoft.com/Embed/video-nc/67297ad2-a05f-44b5-96dd-3c742107e1e0) · [공식 발표 슬라이드](https://medius.microsoft.com/video/asset/PPT/67297ad2-a05f-44b5-96dd-3c742107e1e0)

## Why it matters

<figure markdown="span">

  ![토큰 단가는 떨어지지만 작업당 토큰 사용량과 청구액은 오르는 문제를 나타낸 개념도입니다.](BRK247-token-economics-get-more-from-production-ai-budget/cost-per-task.jpg)

  <figcaption>슬라이드 #5 — Price per token is falling. Your bill isn't.</figcaption>
</figure>

모델이 싸져도 에이전트가 더 길게 추론하고 도구를 여러 번 호출하면 지출은 늘 수 있습니다. 운영팀은 먼저 에이전트나 모델 중 어디에서 비용이 늘었는지 좁힙니다. 개발팀은 해당 실행의 트레이스로 원인을 찾고, 재무팀은 토큰 사용량뿐 아니라 업무 결과에 들어간 비용을 봅니다.

## Customer scenarios

### Wolters Kluwer · 반복해서 보내는 컨텍스트의 재사용

Wolters Kluwer는 임상 전문가의 판단을 돕는 UpToDate Expert AI의 평가를 유지하면서, 여러 에이전트가 지침과 도구 정의를 반복해서 보내는 비용에 주목했습니다.

<figure markdown="span">

  ![여러 에이전트가 컨텍스트를 반복하는 방식과 도구 정책·검색 전략을 하나의 캐시 가능한 접두부로 재사용하는 방식을 비교합니다.](BRK247-token-economics-get-more-from-production-ai-budget/shared-prefix.jpg)

  <figcaption>슬라이드 #15 — Got token costs? Cache all the things…</figcaption>
</figure>

이 사례에서 중요한 것은 캐시 적중률만 높이는 일이 아니었습니다. 공유 접두부와 모델을 조정할 때마다 전문가 평가로 확인했고, 도구·검색 결과의 의미 기반 캐시는 **맥락과 최신성 조건이 맞을 때** 재사용하는 방식으로 소개했습니다.

### Enhans · 계획과 실행의 모델 분리

Enhans의 자체 제품 AgentOS는 기업 데이터와 업무 규칙을 온톨로지로 연결합니다. Foundry는 후보 모델을 같은 평가로 비교하는 데 쓰고, 통과한 모델을 AgentOS 작업에 지정합니다.

- 복잡한 계획·오케스트레이션에는 frontier 모델, 반복 실행에는 소형 모델을 썼습니다. 발표의 작업 비중은 각각 **약 10%**와 **약 90%**입니다.
- 저비용 모델은 기존과 같거나 더 높은 Foundry 평가 기준을 충족해야 운영에 반영했습니다. 비용을 낮출 수 있다는 이유만으로 모델을 교체하지 않았습니다.

## Session summary

| 항목 | 상태 | 설명 |
| --- | --- | --- |
| 단계별 모델 선택 | 미언급 | 이미 판단이 끝난 사례로 품질 기준을 정한 다음, 같은 사례에서 모델과 Model Router의 Cost 모드를 비교합니다. 가장 저렴한 후보라도 평가 기준 미달이면 제외합니다. (슬라이드 #21) |
| 프롬프트 캐시 | 미언급 | 시스템 지침과 도구 정의처럼 변하지 않는 입력을 앞에, 요청 시각과 사례 데이터는 뒤에 둡니다. 재사용할 수 있는 접두부가 같을 때 캐시를 활용합니다. (슬라이드 #23) |
| 처리 옵션과 데이터 처리 위치 | 미언급 | 사람이 기다리는 요청인지 먼저 판단해 실시간과 비동기·지연 허용 업무를 나눕니다. 그다음 데이터 처리 위치 요건을 대입해 Global, Data Zone, Regional 중 검토할 범위를 좁힙니다. (슬라이드 #26) |
| 예약 용량과 초과 트래픽 | 미언급 | 꾸준한 실시간 요청은 Provisioned throughput(PTU)로, 기준 용량을 넘는 요청은 Standard 등으로 처리하는 구성을 검토합니다. 피크만큼 모두 예약하기 전에 기저 부하와 초과 부하를 따로 측정합니다. (슬라이드 #30 · #32) |

## Architecture

<figure markdown="span">

  ![평상시 요청은 예약 PTU로 보내고 PTU가 가득 찼을 때 Standard로 넘기는 제안 구성을 보여 줍니다.](BRK247-token-economics-get-more-from-production-ai-budget/ptu-spillover.jpg)

  <figcaption>슬라이드 #32 — A PTU base with Standard spillover</figcaption>
</figure>

이 구성은 **배포하거나 부하 테스트한 결과가 아니라 제안**입니다. Standard로 넘긴 요청도 HTTP 429를 받을 수 있으므로, 용량은 초과 구간의 실제 요청량과 지연을 측정한 뒤 정합니다.

## Demo highlights

### 비용 급증에서 변경 지점까지

가상 은행 Woodgrove의 사기 심사 에이전트는 분석가에게 비슷한 결과를 냈지만, 실행당 비용은 약 5센트에서 약 20센트로 올랐습니다. Foundry의 Fleet·Cost 화면에서 지출이 늘어난 에이전트를 찾고, 트레이스로 들어가 어느 버전과 실행에서 토큰이 늘었는지 살폈습니다.

| 패턴 | 세션의 비교 조건 |
| --- | --- |
| 모델을 바꾸기 전에 합격선 고정 | 슬라이드의 모의 화면에서 과거 종결 사례 **50건**을 동일 기준으로 비교했습니다. `gpt-6-sol`, `gpt-oss-120b`, `model-router` Cost 모드는 각각 **50건**, `gpt-6-luna`는 **46건**을 통과했습니다. |
| 캐시를 깨는 가변 입력을 뒤로 이동 | 데모에서 요청 시각을 접두부에서 뒤로 옮긴 뒤 캐시된 입력 비중이 **0%에서 약 60%로** 바뀌었습니다. 캐시 비중이지 전체 청구액 절감률은 아닙니다. |

### 비용·토큰 예산의 임계치

최적화와 별개로 Foundry에서 리소스·프로젝트·모델·에이전트·세션 범위에 비용 또는 토큰 예산을 두는 흐름을 보여 줬습니다. 한도를 넘길 때 기록·경고·차단 중 어느 동작이 필요한지는 업무 중단을 감당할 수 있는지에 따라 정할 수 있습니다.

## Caveats & open questions

- 모델 비교는 Woodgrove의 사례 분류 단계에 한정됩니다. 같은 모델 순위나 절감 폭이 다른 단계에도 유지된다고 볼 수 없습니다.
- 슬라이드의 캐시 비용 계산과 PTU 비용 예시는 현재 단가나 고객 실측으로 사용하지 않습니다. 처리 옵션은 모델·배포 범위별 지원 여부를 배포 전에 확인해야 합니다.
- 세션에서 발표한 구성과 시연을 정리했습니다. 현재 제공 범위나 GA·Preview 여부는 표에서 단정하지 않았습니다.

## Resources

- [공식 세션 페이지](https://ignite.microsoft.com/en-US/sessions/BRK247)
- [온디맨드 영상 및 영어 자막](https://medius.microsoft.com/Embed/video-nc/67297ad2-a05f-44b5-96dd-3c742107e1e0)
- [공식 발표 자료 다운로드 (PowerPoint)](https://medius.microsoft.com/video/asset/PPT/67297ad2-a05f-44b5-96dd-3c742107e1e0)

## Related sessions

- [BRK249: From traces to better agents: The Foundry improvement loop](BRK249-from-traces-better-agents-foundry-improvement-loop.md)
- [BRK253: Operate AI at enterprise scale with Microsoft Foundry](BRK253-operate-ai-enterprise-scale-microsoft-foundry.md)
