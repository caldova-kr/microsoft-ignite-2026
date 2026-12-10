---
session_code: "INV642"
title: "Observability at every layer for every role"
session_type: "Innovation Session"
topics: ["Security"]
catalog_tags: ["Security", "Microsoft Agent 365", "Secure Agentic Insiders", "Secure your foundation", "Secure data", "Defend with agents"]
level: 200
speakers: ["Hayete Gallot", "Charles Lamanna"]
session_url: "https://ignite.microsoft.com/en-US/sessions/INV642"
video_url: "https://medius.microsoft.com/Embed/video-nc/18fe69f8-172e-4866-b36c-a8074b08b92d"
source_basis: ["catalog", "video"]
description: "IT와 보안 관제가 Agent 365와 Microsoft Perception의 공통 에이전트 목록을 바탕으로 다른 조치를 취하고, 사업부는 Business Analytics로 예산을 판단한다."
tags: []
status: "review"
last_updated: 2026-11-30
---

<!-- 범위: IT·보안 관제·사업부의 에이전트 운영 판단, 접근 통제와 승인 / 제외: 공격 재현, 세션 이후 제공 상태 / 구성: 운영 문제와 역할 → 실명 고객 사례 → 제공 범위와 기술 → 가상 데모 -->

# [INV642] 에이전트 인벤토리와 역할별 운영 판단

`Innovation Session` · `L200` · Security · 90 min · Speakers: Hayete Gallot, Charles Lamanna
{ .dg-factsheet }

## TL;DR

> IT와 보안 관제는 **같은 에이전트 인벤토리**를 보지만 조치는 다르다. IT는 소유자·도구·지출 정책을 관리하고, 보안 관제는 위험을 조사하고 접근을 제한한다. 사업부는 사용량과 비용을 보고 예산을 배분한다.

<figure markdown="span">
  ![Perception 데모 화면에 클라우드·로컬 에이전트와 적용된 보호 조치가 표시된다.](INV642-observability-every-layer-every-role/agent-inventory.jpg)
  <figcaption>▶ 영상 — Perception 데모의 AI estate &amp; risk</figcaption>
</figure>

## Why it matters

에이전트가 여러 플랫폼에서 돌아가면 어떤 에이전트가 있는지 파악하는 것부터 어렵다. 목록을 만들어도 누가 운영을 맡고, 어디까지 접근을 허용하며, 어떤 업무에 예산을 더 쓸지는 따로 결정해야 한다.

| 역할 | 운영 판단 |
|---|---|
| IT 관리자 | **Agent 365**에서 소유자가 없는 에이전트를 찾고, 어떤 도구를 쓰게 할지와 지출 한도를 정한다. Copilot Cowork는 지출 정책을 설정한 뒤 사용자에게 활성화한다. |
| 보안 관제(SOC) | **Microsoft Perception**에서 같은 목록을 기준으로 위험한 활동을 조사한다. 필요하면 에이전트를 격리하고, IT 권한이 필요한 변경은 해당 팀에 넘긴다. |
| 사업부 리더 | **Business Analytics**에서 Copilot Cowork·GitHub Copilot·에이전트의 사용량과 비용을 업무 가치와 비교한다. IT에서 위임받은 범위에서 예산 배분을 판단한다. |

Agent 365와 Perception에는 양쪽에서 취한 조치가 서로 반영된다. 목록과 조치 결과는 함께 보되, 누가 변경을 승인하고 실행하는지는 기존 권한에 따른다.

## Customer scenarios

### KPMG의 에이전트 활동 확인

**KPMG**는 Copilot 도입을 확대하면서 Agent 365로 에이전트 목록을 파악했다. 누가 어떤 목적으로 만들었는지와 실제 활동 기록을 함께 확인해, 처음 의도한 업무에 맞게 쓰이는지 살핀다.

### Bank of England의 보안 판단

Microsoft와 Perception 등을 함께 검토해 온 **Bank of England(영란은행)**는 보안 판단을 에이전트에 전부 맡기지 않는다. 여러 모델로 검토하더라도 최종 판단은 사람에게 돌려보낸다.

## Key announcements

| 항목 | 발표 당시 상태 | 설명 |
|---|---|---|
| Agent 365 Action Center | Preview · 유형 미언급 | Microsoft 365 admin center에서 권한·비용·소유자 등 조치할 항목을 모아 본다. (영상 09:24) |
| Agent 365 Business Analytics, Users & groups 인사이트, Copilot Cowork MCP 연결 | Frontier Public Preview 배포 중 | 사용자·그룹별 사용량과 비용을 보고, Copilot Cowork에서 MCP로 분석 결과를 가져온다. (영상 32:32) |
| Business Analytics의 business impact reports | 12월 예정 | 조직이 정한 성과 지표를 AI 사용량과 함께 본다. (영상 30:23, 32:42) |
| Microsoft Perception · Defend with Agents | GA | 에이전트가 경보 분류·조사·탐지 규칙 작성을 맡는다. Perception의 세 시나리오 중 GA는 이 범위에 한정된다. (영상 1:00:03, 1:36:42) |
| Microsoft Perception · Secure Agentic Insiders, Secure your Foundations | Preview · 유형 미언급 | 각각 에이전트의 활동과 접근 위험, 인프라 노출과 보안 설정을 다룬다. (영상 1:36:51) |

## Architecture

<figure markdown="span">
  ![보안 구조의 세 층이 신호와 센서, 보안 컨텍스트, 에이전트와 모델로 나뉜다.](INV642-observability-every-layer-every-role/security-stack.jpg)
  <figcaption>▶ 영상 — The new cyber stack</figcaption>
</figure>

- **조사에 쓰는 보안 그래프.** Defender·Entra·Purview·Intune·Sentinel과 외부 커넥터의 신호를 묶어 자산 간 관계와 위험을 파악한다. Perception의 Playbook은 이 정보를 바탕으로 조사나 보안 설정 개선에 필요한 작업을 연결한다.
- **사용자와 에이전트의 권한 분리.** 에이전트에 별도 ID를 부여하고, 사용자 권한 전체가 아니라 작업에 필요한 권한만 준다. 디바이스에서는 Microsoft Execution Container(MXC)로 에이전트를 격리하고, 활동에서 파악한 위험도에 따라 조건부 액세스로 접근을 제한한다.

## Demo highlights

### IT와 사업부 · 소유권 정리와 모델 변경 판단

IT 관리자는 Azure Databricks 연결 화면에서 수집 범위를 확인하고, 동기화할 워크스페이스를 골라 에이전트와 도구를 등록했습니다. 이후 자주 쓰는 MCP 서버는 통째로 차단하지 않고 도구별로 허용 여부를 정했습니다. Action Center에서는 소유자가 없는 에이전트를 이전 소유자의 상급자에게 재할당하고 알리도록 자동화를 켰습니다.

Cowork 지출 알림은 비용 추정 결과를 보고 설정했고, 청구는 R&D 팀에 귀속시켰습니다. 규모를 파악하는 일과 지출을 어느 부서가 책임질지 정하는 일이 별도 단계였습니다.

가상의 R&D 팀은 `Cost & forecast`에서 서비스 비용을 모델까지 따라가고, `Users & groups`에서 상위 5% 사용자가 전체 비용의 49%를 쓴다는 것을 확인했습니다. 다시 비용 전망으로 돌아와 더 저렴한 모델 조합을 비교했습니다. 모델은 바로 바꾸지 않고, 출력 품질과 업무 연속성을 파일럿에서 검증할 수 있도록 엔지니어링 책임자에게 전망을 공유했습니다.

<figure markdown="span">
  ![기존 비용 전망과 모델 조합을 바꾼 뒤의 월별 비용 전망을 나란히 표시한다.](INV642-observability-every-layer-every-role/model-mix.jpg)
  <figcaption>▶ 영상 — 모델 조합 변경 전후의 비용 전망</figcaption>
</figure>

### 보안 관제 · 탐지 규칙 게시 승인

가상의 계정 침해 데모에서는 기존 규칙이 이미 경보를 올렸습니다. Triage Agent가 경보를 분류하고 Attack Investigation Agent가 조사하자, 분석가는 조사 그래프에서 계정 침해 판단의 근거를 확인할 수 있었습니다. Detection Authoring Agent는 분류와 조사 결과를 받아 후속 탐지를 위한 규칙을 제안했습니다. 일정이나 경보로 조사를 시작할 수 있지만, Microsoft Defender XDR에 새 규칙을 게시하는 단계에는 분석가의 승인이 필요했습니다.

<figure markdown="span">
  ![Microsoft Defender XDR에 새 탐지 규칙을 게시할지 분석가에게 묻는 승인 카드다.](INV642-observability-every-layer-every-role/detection-approval.jpg)
  <figcaption>▶ 영상 — 탐지 규칙 게시 승인 요청</figcaption>
</figure>

### 접근과 설정 변경 · 에이전트 차단과 팀 간 인계

- **사용자 접근 유지.** Snowflake 데모에서 Microsoft Access Orchestrator는 `Allow always`를 선택해도 요청별로 필요한 권한만 줬다. Defender는 위험한 요청을, Purview는 민감 데이터 요청을 모델에 닿기 전에 차단했다. 위험도가 높아지자 에이전트의 Snowflake 접근만 막혔고 사용자는 기존 권한으로 직접 접근할 수 있었다.
- **보고 전용 정책.** 보안 담당자가 관리자 계정의 패스키 등록 현황을 확인하고 Playbook의 작업 계획을 검토한 뒤 실행했습니다. Identity Risk Reduction Agent는 별도로 조건부 액세스 정책 변경 승인을 요청했습니다. 승인 대상은 강제 적용이 아닌 보고 전용 정책이었습니다.
- **기존 역할 기반 액세스 제어(RBAC) 유지.** 보안 담당자는 인터넷에 노출된 서버 중 고객 주문 정보로 이어질 수 있는 웹 포털을 우선으로 골랐습니다. 보안 담당자의 권한만으로 조치할 수 없어 ServiceNow 티켓으로 IT에 넘겼고, IT가 승인한 뒤에야 에이전트가 해당 포털의 조치를 마쳤습니다.

<figure markdown="span">
  ![정책에 따라 에이전트 세션의 Snowflake 접근이 차단됐다는 알림이 표시된다.](INV642-observability-every-layer-every-role/agent-blocked.jpg)
  <figcaption>▶ 영상 — 에이전트 세션의 Snowflake 접근 차단</figcaption>
</figure>

## Caveats & open questions

- **등록과 제어 범위.** Azure Databricks 연결 화면에서 등록·활동 추적은 지원됐지만 에이전트 차단·소유자 지정·Purview 보호는 지원 항목이 아니었다. Agent 365는 여러 Entra 테넌트를 연결해 스캔할 수 있지만, 테넌트 간 정책 적용과 권한 위임 범위는 미언급이다.
- **추정치와 실적.** Business Analytics에서 사업부가 자체 시간·비용을 넣어 계산한 업무 가치는 현금 절감액이 아닙니다. 모델 변경 비용도 실제 청구액이 아니라 전망치입니다. 사용량이 많은 팀의 성과가 더 좋게 나타난 보고서만으로 AI 사용이 성과 차이의 원인이라고 볼 수는 없습니다.
- **데모 기능의 제공 범위.** `AI estate & risk` 화면에는 `Limited preview`로 표시됐다. Preview 기능의 GA 일정은 미언급이다.

## Resources

- [INV642 공식 세션 페이지](https://ignite.microsoft.com/en-US/sessions/INV642)
- [온디맨드 영상 및 영어 자막](https://medius.microsoft.com/Embed/video-nc/18fe69f8-172e-4866-b36c-a8074b08b92d)

<!--
T1 근거 위치 — INV642 영상 영어 자막 및 영상 화면:
- 운영 문제와 역할: 01:36–02:24, 13:20–14:56, 26:49–26:54, 27:18–28:36, 1:17:32–1:18:36, 1:20:45–1:21:38, 1:33:08–1:34:28.
- 실명 고객: KPMG 16:29–18:14, Bank of England 49:54–50:05 및 52:44–53:24.
- 발표 상태: Action Center 화면 09:39, Business Analytics 30:23–30:33, 31:13–31:43 및 32:32–32:42, Perception 47:43–47:50 및 1:36:38–1:36:51.
- 보안 그래프·Playbook: 40:20–43:10, 59:23–59:59. ID와 통제: 1:15:27–1:16:45, 1:18:30–1:18:55.
- 데모: 워크스페이스·도구·소유권·지출 11:42–14:50, R&D 비용 추적과 전망 27:49–28:06 및 29:00–30:12, 조사 시작 조건과 탐지 게시 1:00:03–1:00:50 및 1:02:13–1:04:02, Snowflake 접근 1:22:16–1:25:29, 보고 전용 1:28:24–1:29:44(화면 1:29:41), IT 승인 1:31:05–1:32:45.
- 제약: Azure Databricks 화면 11:52, 복수 테넌트 15:56–16:19, 업무 가치 28:25–28:36, 사용량별 성과 비교 30:23–30:49.
- 사용한 영상 캡처: AI estate & risk 1:17:55, 보안 스택 40:24, 모델 조합 전망 29:57, 탐지 규칙 게시 승인 1:03:53, Snowflake 접근 차단 1:25:14.
-->
