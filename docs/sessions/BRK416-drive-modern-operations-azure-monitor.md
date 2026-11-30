---
session_code: "BRK416"
title: "Drive modern operations with Azure Monitor"
session_type: "Breakout"
topics: ["Cloud & AI"]
catalog_tags: []
level: 200
speakers: ["Rahul Bagaria", "Evgeny Ternovsky"]
session_url: "https://ignite.microsoft.com/en-US/sessions/BRK416"
video_url: "https://medius.microsoft.com/Embed/video-nc/2d28c6b3-346b-491e-84fb-526dd3fa4fe2"
source_basis: ["catalog", "video", "slides"]
description: "Azure Monitor로 에이전트의 도구 호출 지연을 앱과 인프라에서 진단하고, 건강 모델과 Fabric으로 서비스 상태와 고객 영향을 판단하는 흐름을 정리합니다."
tags: ["azure-monitor", "observability", "sre", "fabric"]
status: "done"
last_updated: 2026-11-30
---

<!-- 범위: Azure 운영자·아키텍트 관점에서 에이전트·앱·인프라를 잇는 진단과 고객 영향 분석 / 제외: 세션 밖 가격·리전, 데모의 실서비스 일반화 / 구성: 관측 범위 → 고객 사례 → 운영 흐름 → 진단 및 고객 영향 시연 -->

# [BRK416] Drive modern operations with Azure Monitor

`Breakout` · `L200` · Cloud & AI · 45 min · Speakers: Rahul Bagaria, Evgeny Ternovsky
{ .dg-factsheet }

## TL;DR

> **응답이 느려졌다고 해서 모델이 원인인 것은 아닙니다.** 가전 지원 에이전트 데모는 느린 도구 호출에서 출발해 Application Insights의 의존성 맵과 AKS 신호로 Redis 병목을 좁혔습니다. Azure Monitor health models는 이 의존성을 서비스 상태로 설명하고, Fabric은 운영 로그와 고객 데이터를 연결해 **누가 영향을 받았고 어디부터 대응할지** 판단하는 데 쓰였습니다.

<figure markdown="span">

  ![Azure Monitor로 에이전트, 애플리케이션, 데이터, 인프라의 관측 신호를 살펴보는 범위를 보여 줍니다.](BRK416-drive-modern-operations-azure-monitor/monitor-stack.jpg)

  <figcaption>슬라이드 #4 — Azure Monitor powers operational outcomes at every layer of the stack</figcaption>
</figure>

**세션 다시 보기**: [온디맨드 영상과 영어 자막](https://medius.microsoft.com/Embed/video-nc/2d28c6b3-346b-491e-84fb-526dd3fa4fe2) · [공식 발표 슬라이드](https://medius.microsoft.com/video/asset/PPT/2d28c6b3-346b-491e-84fb-526dd3fa4fe2)

## Why it matters

에이전트 팀은 모델과 평가를, 운영팀은 API와 인프라를 주로 봅니다. 사용자에게 느려 보이는 응답은 어느 한쪽 화면만으로는 원인을 알기 어렵습니다. 반대로 원인을 찾았다고 해서 어떤 고객부터 지원할지 결정할 수 있는 것도 아닙니다. 발표는 **실행 경로를 좁히는 진단**과 **고객 영향을 판단하는 분석**을 같은 장애를 놓고 이어 보여 줬습니다.

## Customer scenarios

- **KPMG**는 Observability agent를 활용해 장애 해결 속도를 높이고, 엔지니어링 업무 시간을 **월 약 250시간** 절약했다고 추정했습니다. 세션에서 인용한 고객 자체 추정치입니다. (슬라이드 #13)
- **Ecolab**은 health models로 이슈를 **30% 더 일찍** 파악했다고 소개했습니다. **50개 이상 서비스**에서 고객 영향 장애를 줄였다는 설명도 있었지만, 30%는 장애 감소율이 아니라 **발견 시점**에 대한 수치입니다. (슬라이드 #20)

## Session summary

### 서비스 상태의 기준부터 정하기

<figure markdown="span">

  ![Azure Monitor health models에서 리소스 범위, 하위 상태 모델, 가용성과 지연 목표를 구성하는 방법입니다.](BRK416-drive-modern-operations-azure-monitor/health-models.jpg)

  <figcaption>슬라이드 #19 — Azure Monitor health models</figcaption>
</figure>

가용성·지연 같은 서비스 수준 지표(SLI)와 목표(SLO)부터 시작합니다. 지원 앱이 커지면 챗봇·예약 서비스 등 구성요소의 상태 모델을 연결해, 하위 의존성의 문제가 사용자 흐름에 어떤 영향을 주는지 볼 수 있습니다.

| 항목 | 발표 시점 상태 | 운영에서 달라지는 점 |
| --- | --- | --- |
| Azure Monitor health models | GA | 리소스나 Service Group 범위로 시작해 상위 서비스 상태로 합산할 수 있습니다. (슬라이드 #19) |
| Azure Monitor trace analytics · evaluations view | Public Preview | 트레이스 집합을 조회하고, Foundry 평가 결과를 Azure Monitor에서 살펴볼 수 있습니다. (슬라이드 #10) |
| Azure Copilot Observability agent의 자동 알림 분류 | Preview | 관련 알림을 묶고 우선 대응할 장애를 드러냅니다. 이 상태는 자동 분류 기능에 해당합니다. (슬라이드 #12) |
| Azure Monitor 로그의 Fabric 연결 | Public Preview | 운영 로그를 고객·거래 데이터와 함께 분석합니다. (슬라이드 #23) |
| Azure Monitor pipeline · 수집과 라우팅 | Public Preview | K8s 또는 VM·서버에 배포해 원격 분석 데이터를 수집하고, 클라우드에 보내기 전에 필터링·집계하거나 목적지로 라우팅합니다. (슬라이드 #26) |
| Azure Monitor pipeline · 데이터 흐름 상태와 Cache/Replay | GA | 데이터 흐름의 상태를 확인하고, 목적지별 캐시와 재전송으로 전송 장애에 대응합니다. (슬라이드 #26) |

## Architecture

<figure markdown="span">

  ![로그·메트릭·트레이스 등 데이터에서 범용 조사 기능을 거쳐 AKS와 Foundry 같은 영역별 스킬로 이어지는 구조입니다.](BRK416-drive-modern-operations-azure-monitor/investigation-layers.jpg)

  <figcaption>슬라이드 #16 — Deep investigation: One layered model across the full stack</figcaption>
</figure>

OpenTelemetry는 수집에 쓰이는 공통 기반입니다. 에이전트 개발자는 Foundry에서 빌드·평가 결과를 보고, 운영자는 Azure Monitor와 Application Insights에서 앱·인프라 의존성까지 내려갑니다. 조사 에이전트는 여러 신호를 연결해 원인 후보와 근거를 제시합니다. **수정할지, 운영 환경에 반영할지는 사람이 판단**합니다.

## Demo highlights

### 가전 지원 에이전트의 지연과 업무 오류 분리

가전 보증·수리를 돕는 가상 지원 앱은 Foundry 에이전트가 AKS의 Redis 캐시에서 매뉴얼을 찾고, Azure Functions로 예약을 확인하는 구성이었습니다.

- **예약 오류**: 특정 지역에 가능한 기사가 없었는데 도구가 `null`을 반환했습니다. 발표의 설명은 도구 실패로 처리하기보다 업무상 정상적인 ‘예약 가능 기사 없음’을 명시적으로 반환해야 한다는 것이었습니다.
- **도구 호출 지연**: 별도로 Redis 경로에서 **20초 지연**을 확인했습니다. 조사 에이전트는 **250 millicores** CPU 제한으로 인한 스로틀링을 원인 후보로 제시했습니다. 최근 **12시간**의 트레이스에서 반복 패턴을 확인한 뒤 수정·검증 흐름을 보여 줬습니다.
- 같은 고객 화면에서 드러난 문제라도 하나는 **도구의 응답 계약**, 다른 하나는 **인프라 용량** 문제였습니다. 트레이스는 둘을 구분하는 출발점이었습니다.

### Fabric에서 고객 영향 판단

<figure markdown="span">

  ![Azure Monitor 로그와 Fabric의 업무 데이터를 연결해 고객 영향, 추가 분석, 공유 지표에 사용하는 흐름입니다.](BRK416-drive-modern-operations-azure-monitor/monitor-fabric.jpg)

  <figcaption>슬라이드 #23 — Azure Monitor logs mirrored to Fabric</figcaption>
</figure>

데모에서는 Application Insights 로그를 Fabric에서 조회하고, Redis 문제가 있었던 제품 모델을 CRM의 구매 기록과 연결했습니다. 대상 고객을 좁힌 뒤 가상의 비즈니스 지표로 잠재 영향을 계산해 **어느 고객부터 대응할지** 판단하는 용도였습니다. 계산값은 실제 매출 손실이 아닙니다.

## Caveats & open questions

- 발표에서 추가 비용이 없다고 설명한 범위는 Azure Monitor 로그를 Fabric에 **바로가기로 노출하는 것**입니다. Fabric의 후속 분석과 에이전트 사용까지 무료라는 뜻은 아닙니다.
- 데모에서 추정한 Redis 원인과 검증 결과는 해당 워크로드의 것입니다. 운영에 적용할 때는 자체 트래픽과 SLO로 재측정해야 합니다.

## Resources

- [공식 세션 페이지](https://ignite.microsoft.com/en-US/sessions/BRK416)
- [온디맨드 영상 및 영어 자막](https://medius.microsoft.com/Embed/video-nc/2d28c6b3-346b-491e-84fb-526dd3fa4fe2)
- [공식 발표 자료 다운로드 (PowerPoint)](https://medius.microsoft.com/video/asset/PPT/2d28c6b3-346b-491e-84fb-526dd3fa4fe2)

## Related sessions

- [BRK247: Token economics: Get more from your production AI budget](BRK247-token-economics-get-more-from-production-ai-budget.md)
- [BRK253: Operate AI at enterprise scale with Microsoft Foundry](BRK253-operate-ai-enterprise-scale-microsoft-foundry.md)
