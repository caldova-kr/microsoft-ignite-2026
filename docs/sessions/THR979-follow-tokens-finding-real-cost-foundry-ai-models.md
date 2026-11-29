---
session_code: "THR979"
title: "Follow the Tokens: Finding the Real Cost of Your Foundry AI Models"
session_type: "Theater"
topics: ["Cloud & AI"]
catalog_tags: ["MVP"]
level: 300
speakers: ["Toni Pohl"]
session_url: "https://ignite.microsoft.com/en-US/sessions/THR979"
video_url: "https://medius.microsoft.com/Embed/video-nc/04589485-2fd9-49a7-81e7-ee6de2253268"
source_basis: ["catalog", "video"]
description: "Azure Monitor로 Foundry 모델 배포별 토큰 사용량을 집계하고 단가를 적용한 추정치를 실제 청구액과 구분한다."
tags: []
status: "review"
last_updated: 2026-11-30
---

<!-- 범위: Azure AI & Apps 고객·아키텍트 관점의 Foundry 모델 배포별 사용량과 비용 추정 / 제외: 세션에서 확인되지 않은 모델·리전 지원 범위와 요금, Foundry 외 크레딧 / 구성: 운영 문제 → 집계 기준과 단가 → 테스트 요청·배포별 집계 데모 → 청구와의 차이 -->

# [THR979] Foundry 모델 배포별 비용 추적 — 토큰 사용량과 실제 청구액

`Theater` · `L300` · Cloud & AI · 25 min · Speakers: Toni Pohl
{ .dg-factsheet }

## TL;DR

> **Azure Monitor**에서 Foundry 모델 배포별 사용량을 확인하고, 개별 요청은 응답의 `usage`로 확인한다. 두 경우 모두 사용량에 단가를 적용해 비용을 추정하며, 실제 청구액과는 구분한다.

<figure markdown="span">
  ![캐시되지 않은 입력, 캐시된 입력, 출력과 도구 사용을 비용 항목으로 나눈다.](THR979-follow-tokens-finding-real-cost-foundry-ai-models/request-cost-formula.jpg)
  <figcaption>▶ 영상 — The Token Cost Formula</figcaption>
</figure>

## Why it matters

한 Foundry 프로젝트에서 여러 모델을 운영할 때 비용이 늘면 어느 배포부터 살펴볼지 판단해야 한다. 프로젝트 청구 총액만으로는 사용량이 어느 배포에 몰렸는지 알기 어렵다. 반대로 부서에서 에이전트가 특정 작업에 쓴 비용을 묻는다면 배포 전체가 아니라 그 요청의 사용량이 필요하다.

## Architecture

### 요청·배포·청구의 구분

| 확인할 것 | 데이터와 판단 기준 |
|---|---|
| 개별 요청이 쓴 토큰 | 응답의 `usage`에서 읽는다. 애플리케이션에 기록해 사용자에게 보여줄 수 있다. 필드 구조는 모델마다 다를 수 있으므로 캐시 사용량이나 도구 정보가 같은 형태로 반환된다고 가정하지 않는다. |
| 일정 기간의 배포별 사용량 | Azure Monitor에서 요청 수와 입·출력 토큰을 모델 배포별로 확인한다. 비용을 추정하려면 집계와 별도로 단가가 필요하다. |
| 실제 청구액 | Azure 청구 내역에서 확인한다. 프로젝트 단위 청구액을 배포별 비용으로 읽지 않는다. |

### 단가 출처와 요청 비용 계산

단가는 모델·리전과 구매 경로에 맞춰 고른다. 공개 소매가는 Azure Retail API, CSP(Cloud Solution Provider) 가격은 해당 가격표에서 확인한다. 데모의 소매가 조회에 Claude가 나오지 않은 것처럼, 모델이 조회 결과에 없다면 별도 가격표와 청구 경로를 확인한다.

<figure markdown="span">
  ![Azure Retail API의 조회 대상과 Claude의 Azure Marketplace 청구 경로를 비교한다.](THR979-follow-tokens-finding-real-cost-foundry-ai-models/retail-marketplace-billing.jpg)
  <figcaption>▶ 영상 — Azure Retail API와 Claude의 청구 경로</figcaption>
</figure>

전체 입력에서 캐시된 입력을 빼면 캐시되지 않은 입력을 구할 수 있다. 두 입력과 출력에 각각 토큰 100만 개당 단가를 적용해 실제 사용량만큼 환산한다. 별도로 과금되는 도구를 썼다면 해당 비용을 더한다.

<figure markdown="span">
  ![southcentralus에서 도구를 쓰지 않은 GPT-5 요청의 비용을 캐시가 전혀 없다고 가정한 비용과 비교한다.](THR979-follow-tokens-finding-real-cost-foundry-ai-models/cached-cost-example.jpg)
  <figcaption>▶ 영상 — GPT-5 단일 요청의 캐시 적용 비용 예시</figcaption>
</figure>

같은 문서를 먼저 요약하고 다음 요청에서 위험 요소를 찾는다면, 공통 지시·도구 정의·문서는 앞에 고정하고 바뀌는 질문만 끝에 둔다. 도구가 많은 에이전트는 Foundry Toolbox로 필요한 도구 정의만 가져온다. RAG 검색 결과나 도구 응답에서 필요한 내용만 남기고, 길이나 형식을 지정해 불필요한 출력을 줄인다.

## Demo highlights

### 모델 배포별 30일 사용량 조회

C# 데모에서는 서비스 주체의 `Monitoring Reader` 역할을 확인한 뒤 최근 30일 사용량을 조회한다. 프로그램은 코드에 넣어 둔 예시 단가로 배포별 추정치를 표시한다. 집계 데이터는 Power BI에서 월과 모델을 골라 볼 때도 썼다.

<figure markdown="span">
  ![C# 콘솔에 gpt-5와 gpt-5.1 배포의 요청 수, 입·출력 토큰과 추정 비용이 표시된다.](THR979-follow-tokens-finding-real-cost-foundry-ai-models/monitor-deployment-usage.jpg)
  <figcaption>▶ 영상 — C# 데모의 모델 배포별 사용량과 예상 비용</figcaption>
</figure>

!!! supplement "세션 외 보충 · 공식 공개 샘플 (확인 2026-11-30)"
    [데모의 C# 샘플](https://github.com/microsoft/ignite26-THR979-follow-the-tokens-finding-the-real-cost-of-your-foundry-ai-models/blob/main/src/dotnet/README.md)은 프로젝트 ID를 입력해도 상위 Foundry **계정**의 메트릭을 조회한다. 따라서 조회 결과는 프로젝트 전용이 아니며, `Monitoring Reader` 역할은 계정 범위(또는 상위 범위)에 필요하다.

### 날씨 요청의 응답 JSON

샌프란시스코 날씨를 묻는 테스트에서는 Playground의 YAML에 비용이 표시되지 않았다. 같은 에이전트를 PowerShell에서 호출해 응답 JSON을 저장했다. `tools`에 표시된 Toolbox 정보는 도구 과금액이 아니다.

<figure markdown="span">
  ![첫 날씨 요청의 응답 JSON에서 입력, 캐시, 출력 및 전체 토큰 수를 보여 준다.](THR979-follow-tokens-finding-real-cost-foundry-ai-models/agent-token-usage.jpg)
  <figcaption>▶ 영상 — 날씨 요청 응답의 usage 필드</figcaption>
</figure>

### 공개 소매가 조회

PowerShell로 `westus2`의 USD 소매가를 조회해 CSV와 JSON으로 저장한다. `NextPageLink`가 있으면 마지막 페이지까지 따라가 누락을 막는다.

## Caveats & open questions

- C# 데모의 추정치는 **청구액과 대조한 결과가 아니다**. 실제 청구 내역과 비교하려면 계약 단가를 확인하고, 배포별 집계에서 캐시된 입력과 별도 도구 비용을 어떻게 반영할지 확인한다.

## Resources

- [공식 세션 페이지](https://ignite.microsoft.com/en-US/sessions/THR979)
- [온디맨드 영상 · 영어 자막](https://medius.microsoft.com/Embed/video-nc/04589485-2fd9-49a7-81e7-ee6de2253268)
- [발표 자료와 샘플 저장소](https://github.com/microsoft/ignite26-THR979-follow-the-tokens-finding-the-real-cost-of-your-foundry-ai-models)

<!--
T1 근거 위치 — THR979 영상 영어 자막 및 영상 캡처:
- 부서별 요청 비용·프로젝트 청구 범위: 01:06–02:01, 20:30–21:08.
- 소매가와 CSP 가격표·PowerShell 페이지 처리: 06:00–07:46. Claude의 별도 청구 경로: 09:32–10:07(캡처 09:46).
- 날씨 요청·Playground YAML·응답 파일: 12:09–14:36. 캐시와 Toolbox: 14:43–15:25(usage 캡처 14:43). 모델별 응답 차이와 저장: 15:31–16:22.
- 비용식: 16:23–16:50(캡처 16:36). GPT-5 예시: 16:51–17:38(캡처 17:27). 공통 입력 캐싱·도구 정의·RAG·출력 제한: 17:42–18:44, 19:05–19:53.
- Azure Monitor 조회 권한·예시 단가: 22:02–22:49. 배포별 집계: 23:17–24:05(캡처 23:55). Power BI: 24:10–24:31. 샘플 안내: 25:13–25:18.
-->
