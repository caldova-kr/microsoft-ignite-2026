---
session_code: "BRK263"
title: "Master AI spend management with Agent 365: Govern your AI budget"
session_type: "Breakout"
topics: ["Agent Platform"]
catalog_tags: []
level: 200
speakers: ["Shilpi Sinha", "Caroline Stanford"]
session_url: "https://ignite.microsoft.com/en-US/sessions/BRK263"
video_url: "https://medius.microsoft.com/Embed/video-nc/a479496f-2a14-4c93-8b8a-492f1664e2a9"
source_basis: ["catalog", "video", "transcript"]
description: "Agent 365로 Microsoft·외부 AI 지출을 통합 관측하고, 계층형 위임·모델 템플릿·Action Center와 Business Analytics 앱으로 예산과 가치를 관리하는 방법을 정리합니다."
tags: ["agent-365", "finops", "business-analytics", "governance", "multi-tenant"]
status: "review"
last_updated: 2026-12-06
---

<!--
  범위: AI Apps · 클라우드 아키텍트 및 IT/FinOps 담당자(고객·팀 공유용) 관점에서 개별 앱 최적화와 조직 예산 제어를 구분해 Agent 365 AI 비용·가치 관리 체계를 정리.
  중점: 전체 8개 핵심 주제를 균형 있게 다루되, 조직 예산 제어·위임 축(Spending Policy, Action Center, Spend Policy Groups·Model Templates, Multi-tenant)과 가시성·가치 측정·비즈니스 리더 포털 축(Connected Platforms, 통합 Cost & Value, O*NET 가치 산정, Business Analytics 앱)을 구분해 정리.
  제외: 모의 데모 수치를 실제 단가나 고객 실측으로 일반화하는 서술.
  구성: Breakout 기능 흐름 중심 — 흐름 SVG + 두 축 구분 통합 표 + 아키텍처 + 데모 패턴 + 공식 블로그·Microsoft Learn 보충(supplement).
-->

# [BRK263] Master AI spend management with Agent 365: Govern your AI budget

`Breakout` · `L200` · Agent Platform · 45 min · Speakers: Shilpi Sinha, Caroline Stanford
{ .dg-factsheet }

## TL;DR

**Caroline Stanford**(GM Agent 365 Product Marketing)가 AI 비용 관리의 배경을 짚고, **Shilpi Sinha**(Partner Director Product Management Agent 365)가 IT 관리자와 비즈니스 리더 두 관점의 제품 데모를 이끌었습니다.

> **AI 비용 관리는 무조건 지출을 줄이는 일이 아니라, 한 곳에서 관측하고 중앙 IT 가드레일 아래 사업부에 예산을 위임해 지출 대비 비즈니스 가치를 최적화하는 일입니다.** Agent 365는 Microsoft와 외부 AI 플랫폼을 하나의 관측 레이어로 묶어, IT의 정책·이상 탐지·위임 제어와 비즈니스 리더의 O\*NET 기반 가치 분석을 같은 데이터 위에서 연결합니다.

<figure markdown="span">

  ![Core jobs to be done to drive business value 슬라이드. Plan(수요·예산 예측) → Control(정책·한도·알림 설정) → Optimize(지출과 성과 연결) 순환이 중앙의 Better business outcomes를 둘러싼 구조](BRK263-master-ai-spend-management-agent-365-govern-ai/plan-control-optimize.png)

  <figcaption>▶ 영상 — Core jobs to be done to drive business value</figcaption>
</figure>

**세션 다시 보기**: [온디맨드 영상과 영어 자막](https://medius.microsoft.com/Embed/video-nc/a479496f-2a14-4c93-8b8a-492f1664e2a9)

## Why it matters

기업이 다루는 AI 생태계는 직접 만든 에이전트뿐 아니라 모든 SaaS 벤더가 내장하는 에이전트까지 합쳐 빠르게 커지고 있습니다. 세션 발표 자료에 따르면 Microsoft 365 내 활성 에이전트는 전년 대비 **15배** 늘었고(Microsoft Work Trend Index Annual Report 2026), **93%** 의 조직이 AI 예산을 초과하고 있으며 AI 지출의 **80%** 는 이미 IT 예산 밖에서 발생하고 있습니다(McKinsey, July 2026 · BCG, Applied AI Index 2026).

<figure markdown="span">

  ![Finding the sweet spot between cost and value 슬라이드. 작업에 필요한 역량 곡선과 모델 역량 곡선이 교차한 뒤 상단에 프런티어 모델 사용이 추가 비용만 늘리는 구간(포화점)이 표시된 개념도](BRK263-master-ai-spend-management-agent-365-govern-ai/cost-value-saturation.png)

  <figcaption>▶ 영상 — Finding the sweet spot between cost and value (Illustrative only)</figcaption>
</figure>

- **포화점(Saturation Point)과 모델 선택의 문제**: 일정 수준을 넘으면 더 비싼 최신 모델이 업무 성과를 더 높여 주지 못합니다. 사용자에게 모델 선택을 전적으로 맡기면 "내 매니저가 누구인가" 같은 단순 질문에도 가장 비싼 최신 모델을 고르는 일이 생깁니다.
- **비용 최소화에서 가치 최적화로**: 1달러를 써서 얻는 것이 없으면 낭비지만 2~4달러의 가치를 돌려준다면 오히려 투자를 늘려야 합니다. 그러려면 지출과 성과를 함께 입증할 데이터가 필요합니다.
- **개별 앱 최적화와 조직 예산 제어의 구분**: 개발팀이 특정 에이전트의 프롬프트·토큰 효율을 다듬는 일과 별개로, 조직 차원에서는 IT·보안·개발자·비즈니스 리더가 함께 참여해 부서별 예산 상한과 모델 정책, 투자 대비 가치를 관리해야 합니다. 예산 상당수가 사업부에서 나오는 상황에서 중앙 IT 단독 통제는 확장되지 않기 때문입니다.

## Session summary

<figure markdown="span">

  ![Agent 365 AI 비용 관리 흐름도. Microsoft AI 플랫폼(한도 도달 시 차단)과 외부 Connected Platforms(알림 전용) 데이터가 공통 Agent 365 Observability 레이어로 모이고, 왼쪽의 조직 예산 제어·위임 영역(Spending Policy, Delegation·모델 템플릿, Action Center, Multi-tenant 관리)과 오른쪽의 가시성·가치 측정·비즈니스 리더 포털 영역(통합 Cost & Value, O*NET 가치 산정, Agent 365 Business Analytics 앱)으로 나뉘며, 중앙 IT의 가드레일이 비즈니스 리더 포털로 위임되는 구조](BRK263-master-ai-spend-management-agent-365-govern-ai/agent365-finops-flow.svg)

  <figcaption>▶ 영상 — Agent 365 AI 비용 관리 흐름 (예산 제어·위임과 가시성·가치 측정)</figcaption>
</figure>

세션의 기능은 크게 **조직 예산 제어 · 위임** 과 **가시성 · 가치 측정 · 비즈니스 리더 포털** 두 축으로 나뉩니다. 항목 이름을 누르면 관련 Ignite 2026 공식 발표 글이나 Microsoft Learn 문서로 이동합니다.

### 1. 조직 예산 제어 · 위임 — IT Admin

중앙 IT가 Microsoft 365 Admin Center에서 예산 상한·모델 제약·이상 급증 대응을 설정하고, 일상 정책 운영 권한을 사업부로 안전하게 넘기는 영역입니다.

| 항목 | 상태 | 설명 |
|---|---|---|
| [Spending Policy & Chargeback](https://learn.microsoft.com/en-us/copilot/implement/usage-based-billing-manage-copilot-credits) | 미언급 | 환경 전체(예: Copilot Studio 환경)나 개별 에이전트, Microsoft Foundry 에이전트, 외부 플랫폼 단위로 월 한도와 임계치 알림(예: 80%)을 설정합니다. Microsoft 플랫폼은 한도에 도달하면 관리자가 크레딧을 추가할 때까지 사용이 **강제 차단(binding)** 되지만, 외부 플랫폼은 알림만 보내고 과금·사용은 해당 플랫폼 정책을 따릅니다. Billing Method에서 사업부 Azure 구독을 지정해 직접 Chargeback할 수 있습니다. |
| [Delegation & Spend Policy Groups](https://techcommunity.microsoft.com/blog/agent-365-blog/whats-new-in-microsoft-agent-365-ignite-2026/4571753) | Announced | 일부 고객은 Spending Policy만 9,000개 이상 운영할 정도로 중앙 IT 부담이 큽니다. 조직 계층을 반영한 부모-자식 정책 그룹을 만들어 중앙 IT가 총 예산 상한, 위임 역할(Reader · Policy Creator · 재위임 가능한 Delegator), 사업부 자체 구독 연결 강제 여부, 허용 제품 범위를 가드레일로 고정하고 하위 정책 관리를 사업부에 넘깁니다. |
| [Model Templates](https://techcommunity.microsoft.com/blog/agent-365-blog/whats-new-in-microsoft-agent-365-ignite-2026/4571753) | Preview | 조직이나 위임 대상별로 노출할 모델 묶음을 제한해 단순 업무에 고가 모델이 남용되지 않도록 돕습니다. 기본으로 **Balanced(default)**, **Cost-optimized**, **Advanced reasoning** 세 템플릿을 제공하며, 위임자가 허용 목록에서 고르게 하거나 단일 템플릿으로 고정할 수 있습니다. |
| [Action Center](https://techcommunity.microsoft.com/blog/agent-365-blog/whats-new-in-microsoft-agent-365-ignite-2026/4571753) | Announced (12월/1월 순차 출시) | 수천~수만 개 에이전트 가운데 주의가 필요한 대상만 먼저 골라 보여 줍니다. 24시간 전일 대비 10%(설정 가능) 이상 급증한 에이전트를 80% 예산 경고 전에 포착해 사용량 증가와 모델 드리프트를 구분하고 소유자에게 바로 연락하게 해 줍니다. 또한 지출 대비 가치가 낮은 에이전트를 추려 모델 하향, 지식 정리, 실패 도구 수정, 활용 확대, 종료 같은 완화 조치를 제안합니다. |
| [Multi-tenant AI management](https://techcommunity.microsoft.com/blog/microsoft_365blog/multi-tenant-management-tenants-agents-and-ai-spend-in-one-place/4573372) | Public Preview | 자회사·지역별 등으로 여러 Microsoft 365 테넌트를 운영하는 조직이 부모-자식 테넌트 매핑을 완료하면, Microsoft 365 Admin Center 한곳에서 여러 테넌트의 에이전트와 관련 비용을 함께 관리합니다. |

!!! supplement "세션 외 보충 · Ignite 2026 공식 블로그 · Microsoft Learn (확인 2026-12-06)"
    [Multi-tenant 블로그](https://techcommunity.microsoft.com/blog/microsoft_365blog/multi-tenant-management-tenants-agents-and-ai-spend-in-one-place/4573372) (2026-11-17) · [What's new in Agent 365](https://techcommunity.microsoft.com/blog/agent-365-blog/whats-new-in-microsoft-agent-365-ignite-2026/4571753) · [Usage-based billing Learn](https://learn.microsoft.com/en-us/copilot/implement/usage-based-billing-manage-copilot-credits)

    - **Multi-tenant**: 테넌트 전환은 **GA**, 에이전트·AI 비용 관리는 **Public Preview** 이며, 파트너는 GDAP · 기업은 Entra Tenant Governance 기반으로 동작합니다.
    - **12월 확대**: Action Center(Preview)와 Business Analytics 내 위임 정책 생성·수정이 12월 예정입니다.
    - **정책 운영**: 월 한도 도달 시 매월 1일 초기화까지 이용이 중단되며, [Graph API `spendingPolicy`](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/api/admin-settings/cost-management/spendingpolicy-create) 로 자동화할 수 있습니다.

### 2. 가시성 · 가치 측정 · 리더 포털 — IT · 비즈니스 리더

Microsoft와 외부 플랫폼의 AI 자산·지출을 한 화면에 모으고, 직무 기반 가치 산정 모델로 ROI를 수치화해 비즈니스 리더에게 전용 포털로 공유하는 영역입니다.

| 항목 | 상태 | 설명 |
|---|---|---|
| [Connected Platforms](https://learn.microsoft.com/en-us/microsoft-agent-365/admin/connected-platforms) | 미언급 | Databricks, Google, Anthropic, Oracle, Salesforce 등 비-Microsoft 플랫폼의 연결 문자열과 자격 증명을 등록해 에이전트와 도구를 Agent 365 레지스트리로 동기화합니다. 연결 마법사에서 플랫폼별로 어떤 관측 데이터를 가져오는지 투명하게 확인하고 동기화 주기를 설정할 수 있습니다. |
| [통합 Cost & Value 뷰](https://techcommunity.microsoft.com/blog/agent-365-blog/whats-new-in-microsoft-agent-365-ignite-2026/4571753) | 미언급 | M365 Admin Center의 Agent 365 Overview와 레지스트리에서 Copilot Studio, Agent Builder, Foundry 및 연동된 외부 에이전트의 총 지출, 월말 예측, 비용 상위 유스케이스, 가치 대비 지출을 함께 조회합니다. 개별 에이전트 Cost 탭에서는 미터 기반 실제 지출, 정책 한도선 대비 월말 예측, 모델별 비용 분해를 확인합니다. |
| [O\*NET · BLS 기반 가치 산정](https://learn.microsoft.com/en-us/a365-business-analytics/use-cases) | 미언급 | 미국 노동통계국(Bureau of Labor Statistics, BLS)과 O\*NET의 공개 직무·임금 데이터(약 6,900개 직무 유스케이스 분류 프레임워크)를 사용해 에이전트 프롬프트 상호작용을 ISO 준수 방식으로 분류합니다. 여기에 **Task Completion** 평가를 결합하고 사람이 같은 업무를 수행할 때 드는 시간과 임금 배수(wage multiplier)를 곱해 생성 가치를 계산하며, 조직 현실에 맞게 소요 시간과 임금 배수를 직접 조정할 수 있습니다. |
| [Agent 365 Business Analytics 앱](https://techcommunity.microsoft.com/blog/ai-finops-blog/introducing-microsoft-agent-365-business-analytics-turn-ai-investment-into-busin/4574149) | Preview (Frontier) | 비즈니스 리더와 위임자에게 M365 Admin Center 접근 권한을 주지 않고 전용 포털을 제공합니다. IT와 동일한 관측 데이터 레이어를 해당 조직 범위로 필터링해 할당 예산 대비 지출·월말 예측, 모델·서비스·직군별 분포, O\*NET 4단계 분류(Domain → Category → Subcategory → Use case)별 비용과 AI 가치를 보여 주며, 리더가 직접 가치 산정 배수를 커스터마이징합니다. |

!!! supplement "세션 외 보충 · Ignite 2026 공식 블로그 · Microsoft Learn (확인 2026-12-06)"
    [Business Analytics 블로그](https://techcommunity.microsoft.com/blog/ai-finops-blog/introducing-microsoft-agent-365-business-analytics-turn-ai-investment-into-busin/4574149) (2026-11-17) · [Business Analytics Learn](https://learn.microsoft.com/en-us/a365-business-analytics/introduction) · [Connected platforms Learn](https://learn.microsoft.com/en-us/microsoft-agent-365/admin/connected-platforms)

    - **Connected Platforms**: 블로그(2026-11-17)는 시크릿리스 인증·가이드 마법사를 발표했으나, Learn 문서(2026-11-06 갱신)는 수동 동기화·키 기반 인증·고정 아웃바운드 IP 허용을 안내합니다.
    - **라이선스 · 일정**: 외부 AI 서비스 분석에는 Agent 365 또는 ME7 라이선스가 필요하고, 에이전트 단위 비용·가치 분석은 12월 확대 예정입니다.
    - **접근 · 지표**: Viva Insights 역할(상위 3계층 · 최소 인원 10명)을 승계하며, `Assisted hours` 는 실측 절감이 아닌 방향성 추정치입니다.

## Architecture

<figure markdown="span">

  ![Across your entire AI estate 슬라이드. Agent 365 observability 기반 위에 왼쪽 Microsoft services(Copilot, Copilot Studio, Foundry, GitHub)와 오른쪽 External services(Anthropic, Amazon Bedrock, Google, Databricks)가 나란히 놓인 구조](BRK263-master-ai-spend-management-agent-365-govern-ai/ai-estate-observability.png)

  <figcaption>▶ 영상 — Across your entire AI estate</figcaption>
</figure>

- **관측 플랫폼의 4번째 축 — Business Value**: Agent 365는 **Management(무엇이 있는가)** → **Governance(무엇을 하는가)** → **Security(리스크를 어떻게 막는가)** 에 이어 **Business Value(얼마를 쓰고 어떤 가치를 얻는가)** 를 완성하는 단일 관측 플랫폼으로 설계됐습니다.
- **실행 시점 제어 경계(Microsoft vs 외부 플랫폼)**: Microsoft가 런타임을 직접 제어하는 서비스(Copilot Studio, Foundry, Cowork 등)는 Spending Policy 한도가 강제 차단으로 작동합니다. 반대로 Connected Platforms로 연동한 외부 플랫폼은 관측·비용·가치 가시성과 임계치 알림을 통합하되 실제 과금 중단은 외부 플랫폼 정책에 맡깁니다.
- **단일 데이터 레이어, 역할별 분리 경험**: IT 관리자(M365 Admin Center)와 비즈니스 리더(Business Analytics 앱)가 따로 데이터를 추출·재가공하지 않고 동일한 Agent 365 Observability 백엔드와 O\*NET 가치 프레임워크(Microsoft 제공 AI인 Chat · Cowork · Code · Autopilot과 자체 구축 에이전트에 동일 적용)를 각자 권한 범위 안에서 공유합니다.

## Demo highlights

세션 후반부 데모의 핵심 장면에서 어떤 운영 문제를 어떻게 푸는지 **예산 제어 · 위임 · 이상 대응** 과 **통합 가시성 · 가치 산정 · 리더 포털** 두 영역으로 나눠 정리했습니다. 데모 화면의 달러 금액과 조직명(R&D Operations 등)은 시연용 모의 데이터입니다.

### 1. 예산 제어 · 위임 · 이상 대응 패턴

**계층형 정책 그룹과 모델 템플릿 위임**

<figure markdown="span">

  ![M365 Admin Center Cost management 화면. R&D Operations 부모 정책 그룹 아래 Discovery Research, Clinical Operations, Engineering 자식 정책이 계층으로 배치되고 상단에 Model templates (Preview) 탭이 표시된 모습](BRK263-master-ai-spend-management-agent-365-govern-ai/spend-policy-groups.png)

  <figcaption>▶ 영상 — 계층형 Spend Policy Groups와 Model templates (Preview)</figcaption>
</figure>

중앙 IT가 조직 계층에 맞춰 부모 Spend Policy Group을 만들고 총 예산 상한·위임자·허용 제품을 고정한 뒤, 하위 사업부가 자체 Azure 구독을 연결해 세부 정책을 나눠 운영하는 흐름을 보여 줬습니다. 복수 정책이 겹치면 **가장 높은 한도가 우선 적용**되므로, 공용 환경 전체 상한과 개별 에이전트 상한을 함께 두고 핵심 에이전트만 증액하는 이중화도 가능합니다. 상단 `Model templates (Preview)` 에서 위임자에게 노출할 모델 묶음(Balanced · Cost-optimized · Advanced reasoning)을 제한하면 단순 업무의 고가 모델 남용을 막을 수 있습니다.

**24시간 비용 급증과 모델 드리프트 조기 차단**

<figure markdown="span">

  ![Action center의 Agents with spike in cost 화면. 왼쪽 산점도가 24시간 10% 임계치 위에서 사용량 증가에 따른 급증과 모델 변경에 따른 급증을 구분하고, 오른쪽 차트가 급증 유지·모델 원복·기존 예측별 월말 누적 비용을 비교](BRK263-master-ai-spend-management-agent-365-govern-ai/action-center-cost-spike.png)

  <figcaption>▶ 영상 — Action Center: 24시간 비용 급증 원인 분석과 월말 예측 영향</figcaption>
</figure>

월 예산 80% 알림을 기다리면 이미 지출이 크게 불어난 뒤일 수 있어, Action Center는 전일 대비 10%(설정 가능) 이상 급증한 에이전트를 먼저 포착합니다. 단순 사용량 증가에 따른 정상 급증과 개발자가 더 비싼 모델로 바꾼 **모델 드리프트**를 분리해 월말 예측 영향을 비교하고, 문제 에이전트 소유자에게 바로 연락해 원복을 요청하는 선제 대응 흐름입니다.

**저가치 에이전트 분류와 5가지 완화 조치**

<figure markdown="span">

  ![Action center의 Agents with low impact 화면. 왼쪽에 30일 비용 대비 가치 산점도가 있고 오른쪽에 Right-size model, Trim knowledge, Fix failing tools, Drive adoption, Retire 5가지 개선 권고별 효과가 막대로 정리된 모습](BRK263-master-ai-spend-management-agent-365-govern-ai/action-center-low-impact.png)

  <figcaption>▶ 영상 — Action Center: 저가치 에이전트 분포와 5가지 완화 조치</figcaption>
</figure>

비용 대비 생성 가치가 낮은 에이전트를 무조건 종료하지 않고 원인에 따라 5가지 처방(**Right-size model · Trim knowledge · Fix failing tools · Drive adoption · Retire**)으로 분류해 보여 줍니다. 과도한 지식 소스 참조나 실패하는 커넥터 재시도로 토큰을 낭비하는 에이전트는 구조를 다듬고, 활용도가 낮은 에이전트는 도입을 독려하며, 방치된 에이전트만 정리하는 포트폴리오 최적화 방식입니다.

### 2. 통합 가시성 · 가치 산정 · 비즈니스 리더 포털 패턴

**O\*NET 4단계 유스케이스 분류와 비즈니스 리더 전용 포털**

<figure markdown="span">

  ![Agent 365 Business Analytics 앱의 Use cases 화면. R&D Operations 조직 범위에서 식별된 세션·비용·AI 가치 카드 아래 Domain → Category → Subcategory → Use case 4단계 O*NET 분류 계층이 연결된 모습](BRK263-master-ai-spend-management-agent-365-govern-ai/business-analytics-use-cases.png)

  <figcaption>▶ 영상 — Agent 365 Business Analytics: O*NET 4단계 유스케이스별 비용과 AI 가치</figcaption>
</figure>

M365 Admin Center 접근 권한을 열지 않고도 사업부 리더가 자기 조직 범위로 제한된 전용 포털에서 할당 예산, 모델·서비스 집중도, 유스케이스별 AI 가치를 직접 점검하는 장면입니다. O\*NET/BLS 약 6,900개 직무 체계를 **Domain → Category → Subcategory → Use case** 4단계로 내려다보며 실제 업무 활용도를 확인하고, 현업에 가까운 리더가 업무 소요 시간과 임금 배수를 조직 단가에 맞게 직접 조정합니다. IT 측면에서는 Connected Platforms로 Databricks 등 외부 플랫폼의 에이전트·도구를 주기 동기화해 Microsoft 에이전트와 같은 Cost · Value 기준으로 비교할 수 있습니다.

## Caveats & open questions

- **외부 플랫폼의 제어 한계**: Connected Platforms로 연동한 비-Microsoft 플랫폼은 Agent 365에서 비용·가치 가시성과 알림까지만 지원합니다. 실제 사용 차단과 과금 한도는 각 외부 플랫폼에서 별도로 걸어야 합니다.
- **가치 산정의 전제 조건**: O\*NET/BLS 기반 생성 가치는 공개 직무 데이터와 Task Completion 평가를 바탕으로 계산하는 추정 모델입니다. 조직의 실제 업무 시간과 임금 배수를 커스터마이징하지 않으면 현장 체감과 차이가 날 수 있습니다.
- **출시 일정과 GA 미확정**: Action Center는 12월/1월부터 순차 출시 예정이며, Agent 365 Business Analytics(Frontier Preview), Model Templates(Preview), Multi-tenant AI management(Public Preview)의 정식 출시(GA) 일정은 세션에서 언급되지 않았습니다.
- **시연 수치의 성격**: 데모 화면에 나타난 예산($300, $350,000 등)과 절감 추정치는 기능 설명용 모의 데이터이므로 실제 단가나 고객 실측 근거로 사용하지 않습니다.

## Resources

- 🎥 Session: https://ignite.microsoft.com/en-US/sessions/BRK263
- ▶️ Video: https://medius.microsoft.com/Embed/video-nc/a479496f-2a14-4c93-8b8a-492f1664e2a9

**공식 발표 글 (Ignite 2026)**

- [Introducing Microsoft Agent 365 Business Analytics: Turn AI investment into business value](https://techcommunity.microsoft.com/blog/ai-finops-blog/introducing-microsoft-agent-365-business-analytics-turn-ai-investment-into-busin/4574149) — Business Analytics 기능, Frontier 롤아웃, 라이선스 조건, 12월 확대 일정
- [What's new in Microsoft Agent 365: Ignite 2026](https://techcommunity.microsoft.com/blog/agent-365-blog/whats-new-in-microsoft-agent-365-ignite-2026/4571753) — Connected Platforms, Action Center, Cost Management, Multi-tenant 등 Agent 365 전반 발표
- [Multi-tenant management: Tenants, agents, and AI spend in one place](https://techcommunity.microsoft.com/blog/microsoft_365blog/multi-tenant-management-tenants-agents-and-ai-spend-in-one-place/4573372) — M365 Admin Center All tenants 기반 멀티 테넌트 에이전트·AI 비용 관리

**Microsoft Learn 문서**

- [Introduction to Agent 365 Business Analytics (Frontier)](https://learn.microsoft.com/en-us/a365-business-analytics/introduction) · [Use cases page](https://learn.microsoft.com/en-us/a365-business-analytics/use-cases) · [Cost & forecast page](https://learn.microsoft.com/en-us/a365-business-analytics/cost-forecast)
- [Connected platforms in Microsoft Agent 365](https://learn.microsoft.com/en-us/microsoft-agent-365/admin/connected-platforms)
- [Managing AI experiences enabled by usage-based billing](https://learn.microsoft.com/en-us/copilot/implement/usage-based-billing-manage-copilot-credits)

## Related sessions

- [BRK247 — Token economics: Get more from your production AI budget](BRK247-token-economics-get-more-from-production-ai-budget.md) — 개별 앱·에이전트 단위의 모델 선택·프롬프트 캐시·PTU 최적화로, 본 세션의 조직 단위 예산 거버넌스와 상호 보완 관계
- [BRK253 — Operate AI at enterprise scale with Microsoft Foundry](BRK253-operate-ai-enterprise-scale-microsoft-foundry.md) — Microsoft Foundry 운영과 Agent 365 거버넌스 정책 연계
- [BRK251 — Agents in production: Observe, evaluate, and optimize with Foundry](BRK251-agents-production-observe-evaluate-optimize-foundry.md) — 에이전트 트레이스 평가, Agent Optimizer 및 Fleet cost 운영 루프
- [KEY01 — Microsoft Ignite opening keynote](KEY01-microsoft-ignite-opening-keynote.md) — Agent 365 Business Analytics와 에이전트 control plane 발표 맥락
- [BRK260 — The next evolution of AI FinOps: From cost to value](https://ignite.microsoft.com/en-US/sessions/BRK260) — 비용에서 가치 중심으로 확장하는 AI FinOps 전략 세션
- [BRK345 — Master Agent Governance with Agent 365](https://ignite.microsoft.com/en-US/sessions/BRK345) — Agent 365의 거버넌스·라이프사이클 관리 심화 세션

