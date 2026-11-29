---
session_code: "BRK417"
title: "Scale operations, not toil, with your AI SRE teammate"
session_type: "Breakout"
topics: ["Cloud & AI"]
catalog_tags: []
level: 200
speakers: ["Nir Mashkowski", "Sanchit Mehta", "Babji Talluri"]
session_url: "https://ignite.microsoft.com/en-US/sessions/BRK417"
video_url: "https://medius.microsoft.com/Embed/video-nc/63ebe7f8-f6b8-4a42-8bc8-5951587b9382"
source_basis: ["catalog", "slides", "video"]
description: "Azure SRE Agent가 멈춘 대기열의 원인을 조사하고, 운영자 승인 후 완화 조치를 실행하는 흐름과 권한 경계를 살펴봅니다."
tags: ["azure-sre-agent", "sre", "operations", "agent-365", "multi-cloud", "security", "customer-case"]
status: "review"
last_updated: 2026-11-29
---

<!-- 범위: 운영자·아키텍트 관점의 Moonshot Fest 장애 조사·승인·복구, 실행 경계와 감사, InEight의 지식 재사용, Ignite 기능과 제공 상태 / 제외: 전체 기능·고객 성과 나열, 가격, 공격 재현 / 구성: 반복 조사에서 출발해 한 장애의 대응 흐름을 따르고 기능 4개 그룹으로 마무리 -->

# [BRK417] 장애 대응, AI에게 어디까지 맡길 수 있을까? — Ignite 2026에서 본 Azure SRE Agent

## TL;DR

> 경보와 로그, 설정과 배포 이력을 대조하는 반복 조사는 **Azure SRE Agent**에 맡기고, 서비스에 영향을 줄 수 있는 조치는 운영자가 결정합니다. 가상의 Moonshot Fest 데모에서는 운영자가 조치를 승인한 뒤 대기열이 실제로 다시 움직이는지 확인했습니다.

<figure markdown="span">
  ![Microsoft 내부 Azure SRE Agent 활용과 인시던트 완화 시간을 비교한 슬라이드.](BRK417-scale-operations-not-toil-ai-sre-teammate/msft-internal-adoption.jpg)
  <figcaption>▶ 영상 02:35 — Adoption across Microsoft</figcaption>
</figure>

## Why it matters

장애 경보를 받으면 경보 시각과 로그가 달라진 시점을 맞춰 보고, 그때 설정 변경이나 배포가 있었는지 확인합니다. Azure SRE Agent가 먼저 맡는 일은 이 반복 조사입니다. Microsoft 내부에서 동일 유형의 인시던트를 비교했을 때 완화 시간 중앙값은 **에이전트 4분, 사람 100분**이었습니다(슬라이드 #6).

가상의 티켓 예매 서비스 **Moonshot Fest**에서는 대기열이 멈췄습니다. Azure의 Storefront와 Data Platform을 서로 다른 팀이 운영하고, 결제는 AWS에서 처리합니다(슬라이드 #17). 대기열 하나를 조사하는 데도 팀과 클라우드의 경계를 넘어 확인할 일이 생깁니다.

## Session summary

### Teams 제보와 포털의 조사 근거

운영자는 **Teams** 스레드에서 대기열이 멈췄다고 알리고 에이전트의 조사 진행을 봅니다. 포털의 **Incident 스레드**에서는 그 판단에 쓰인 기록을 확인합니다. **Communication Hub**는 같은 Teams 대화를 포털에서 이어 볼 수 있게 합니다.

<figure markdown="span">
  ![Teams에서 운영자가 대기열 정체를 알리자 에이전트가 요청을 받고 작업을 시작합니다.](BRK417-scale-operations-not-toil-ai-sre-teammate/demo-teams-intake.jpg)
  <figcaption>▶ 영상 17:18 — Teams의 장애 제보와 조사 시작</figcaption>
</figure>

Azure Monitor 경보는 Teams에서 제보하기 전에 이미 울렸습니다. Storefront Agent는 내장 메모리를 읽고 Log Analytics와 App Service 콘솔 로그를 조회했습니다. 현재 앱 설정을 확인하고, Git 커밋 시각을 실제 배포 시각과 대조했습니다.

### 다른 팀 에이전트의 교차 확인

Storefront Agent는 **A2A**로 Data Platform Agent에 현재 운영 중인 대기열 설정과 오류 기록을 확인해 달라고 요청했습니다. Data Platform Agent는 실제 설정을 점검하고 AWS Lambda와 RDS 지표도 살펴봤습니다. AWS 지표에는 이상이 없었고, 두 에이전트의 조사 결과는 대기열 설정 변경을 가리켰습니다.

<figure markdown="span">
  ![인시던트 스레드에 다른 팀 에이전트에 보낸 질문과 실제 대기열 설정을 확인한 결과가 함께 표시됩니다.](BRK417-scale-operations-not-toil-ai-sre-teammate/demo-a2a-evidence.jpg)
  <figcaption>▶ 영상 22:44 — Data Platform Agent의 교차 확인</figcaption>
</figure>

배포에서 기존 대기열을 새 대기열로 교체했지만, 이미 기다리던 사용자는 이전 대기열에 리스(lease)가 남아 있어 앞으로 갈 수 없었습니다.

### 조치 승인과 실행 권한

에이전트는 완화 방안을 제안했지만 바로 실행하지 않았습니다. 운영자는 조사 근거를 확인한 뒤 서비스에 영향을 줄 수 있는 조치를 실행하도록 승인했습니다.

<figure markdown="span">
  ![격리 샌드박스와 외부 호출 정책이 에이전트 실행을 제한하는 구조.](BRK417-scale-operations-not-toil-ai-sre-teammate/security-boundary-architecture.jpg)
  <figcaption>▶ 영상 30:15 — Now the environment is the boundary</figcaption>
</figure>

승인과 실행 권한은 별개입니다. 생성된 코드는 실제 자격 증명이 없는 일회성 microVM에서 격리해 실행합니다. 외부 호출은 기본 차단되며, 프록시가 허용한 대상과 요청에만 샌드박스 밖에서 자격 증명이 붙습니다. Azure 리소스에서 읽거나 변경할 수 있는 범위는 Azure RBAC 역할로 제한됩니다(슬라이드 #9, #15, #20).

### 복구 기준: 다시 움직이는 대기열

완화 조치가 실행됐다는 기록만으로 복구를 판단하지 않았습니다. Log Analytics 질의로 만든 **Waiting Room - Live** 리포트에서 정체를 확인하고, 대기열이 다시 움직이는지를 복구 기준으로 삼았습니다.

<figure markdown="span">
  ![Waiting Room 실시간 리포트에 대기열이 정체 상태로 표시됩니다.](BRK417-scale-operations-not-toil-ai-sre-teammate/demo-waiting-room-live-report.jpg)
  <figcaption>▶ 영상 24:15 — Waiting Room 실시간 리포트</figcaption>
</figure>

Teams에서 문제가 생기자 발표자는 포털로 옮겼습니다. Communication Hub에는 에이전트가 조치를 실행한 뒤 앱 설정을 검증하는 과정이 남았습니다. 예매 화면에서는 대기열이 다시 움직였고 발표자의 순번도 앞으로 갔습니다.

<figure markdown="span">
  ![예매 화면에 대기열이 다시 움직인다는 안내와 앞으로 이동한 순번이 표시됩니다.](BRK417-scale-operations-not-toil-ai-sre-teammate/demo-queue-recovery.jpg)
  <figcaption>▶ 영상 26:20 — 대기열 이동 재개</figcaption>
</figure>

### 개별 조치 감사와 조직 단위 관리

**Entra Agent ID**의 관측 페이지에서는 에이전트가 한 작업을 추적하고 관련 Teams 메시지까지 따라갈 수 있습니다. **Agent 365**에서는 조직 내 에이전트 목록과 사용 활동을 보고, 관리자가 필요하면 에이전트를 차단할 수 있습니다.

<figure markdown="span">
  ![Microsoft 365 admin center의 Agent 365에서 에이전트 사용 활동을 보여 줍니다.](BRK417-scale-operations-not-toil-ai-sre-teammate/demo-agent365-governance.jpg)
  <figcaption>▶ 영상 27:20 — Agent 365의 에이전트 인벤토리와 활동</figcaption>
</figure>

### InEight의 조사 기록 재사용

Moonshot Fest에서는 에이전트가 조사에 앞서 **이미 저장된 메모리를 읽었습니다**. 건설 프로젝트 관리 소프트웨어 기업 **InEight**는 이와 별도로, 조사 스레드에서 다음 작업에 쓸 자료를 만드는 자체 파이프라인을 구축했습니다. 파이프라인은 스레드 내용을 모아 분석·정리한 뒤 재사용할 지식(knowledge), 스킬(skill), 지침(instruction) 파일을 만듭니다(슬라이드 #25).

<figure markdown="span">
  ![InEight가 조사 기록을 수집해 정리하고 재사용하는 순환 구조.](BRK417-scale-operations-not-toil-ai-sre-teammate/ineight-roi-intelligence-loop.jpg)
  <figcaption>▶ 영상 39:10 — Every investigation builds what comes next</figcaption>
</figure>

### Ignite 2026에서 소개된 기능

발표 슬라이드 #11은 기능을 **Public Preview** 아래 묶고 **Slack은 Private Preview**로 별도 표시했습니다. Azure Managed Grafana 연동은 발표 당시 이미 사용할 수 있었습니다.

<figure markdown="span">
  ![Azure SRE Agent의 협업, 멀티클라우드 조사, 관리, 접근과 트리거 기능을 정리한 슬라이드.](BRK417-scale-operations-not-toil-ai-sre-teammate/whats-new-ignite-2026.jpg)
  <figcaption>▶ 영상 10:15 — What’s new in Azure SRE Agent</figcaption>
</figure>

| 항목 | 상태 | 설명 |
|---|---|---|
| 협업 | Teams·A2A: Public Preview<br>Slack: Private Preview | Teams와 Slack에서 에이전트와 협업합니다. 다른 팀의 확인이 필요하면 A2A로 그 팀의 에이전트에 조사를 요청합니다. |
| 조사 | Public Preview | Azure뿐 아니라 AWS와 Google Cloud(GCP)의 워크로드까지 조사 범위에 넣을 수 있습니다. |
| 관리 | Entra Agent ID·CMK: Public Preview<br>Agent 365: 관리 연계 | Entra Agent ID로 에이전트의 작업을 추적하고, Agent 365에서 조직 내 에이전트를 관리합니다. CMK(고객 관리형 키)로 영구 저장되는 고객 데이터를 암호화할 수 있습니다. |
| 접근·트리거 | Azure Container Apps·이벤트 트리거: Public Preview<br>Grafana: Public Preview, 발표 당시 이미 제공 | Azure Container Apps 포털과 Grafana 대시보드에서 에이전트에 접근합니다. Azure DevOps(ADO), GitHub, Outlook, Teams 이벤트로 대응 절차를 시작할 수 있습니다. |

!!! supplement "세션 외 보충 · Apps on Azure Blog (확인 2026-11-29)"
    [Ignite 2026 공식 발표 글](https://techcommunity.microsoft.com/blog/appsonazureblog/what%E2%80%99s-new-in-azure-sre-agent-at-microsoft-ignite-2026/4573607)도 Grafana를 Public Preview로 표기합니다. 발표 당시 이미 접근할 수 있었다는 설명이 GA를 뜻하지는 않습니다.

## Caveats & open questions

- **복구 판단 기준**: 대기열이 다시 움직인 것은 이 데모의 완화 확인 기준입니다. 다른 장애의 복구 여부나 소요 시간까지 보장하지는 않습니다.
- **GA 일정**: Preview 기능의 GA 일정과 Azure Managed Grafana 연동의 GA 여부는 미언급입니다.

## Resources

- [BRK417 공식 세션 페이지](https://ignite.microsoft.com/en-US/sessions/BRK417)
- [온디맨드 영상 및 영어 자막](https://medius.microsoft.com/Embed/video-nc/63ebe7f8-f6b8-4a42-8bc8-5951587b9382)
- [공식 슬라이드](https://medius.microsoft.com/video/asset/PPT/63ebe7f8-f6b8-4a42-8bc8-5951587b9382)
- [What’s new in Azure SRE Agent at Microsoft Ignite 2026 — Apps on Azure Blog](https://techcommunity.microsoft.com/blog/appsonazureblog/what%E2%80%99s-new-in-azure-sre-agent-at-microsoft-ignite-2026/4573607)

<!--
T1 근거 위치 — BRK417 영상 영어 자막 및 공식 슬라이드:
- 반복 조사와 완화 중앙값: 02:35–02:50, 슬라이드 #6. Moonshot Fest 구성: 15:44–16:34, 슬라이드 #17.
- Teams 제보·진행 공유: 16:51–17:25. Incident 스레드와 경보·메모리·로그·설정·배포 이력: 21:15–22:09.
- 대기열 교체와 기존 리스: 19:10–19:26. A2A 교차 확인: 22:16–23:41.
- 승인 요청과 운영자 승인: 20:23–20:31, 23:47–24:00. 샌드박스·egress·Azure RBAC: 07:06–07:40, 29:37–31:05, 슬라이드 #9, #15, #20.
- 라이브 리포트: 20:47–21:12, 24:01–24:41. Teams 문제·Communication Hub·설정 검증·대기열 복구: 24:43–26:22.
- Entra Agent ID 작업 추적과 Agent 365 관리: 26:48–27:35.
- 내장 메모리 읽기: 21:36. InEight의 별도 파이프라인: 38:40–38:48, 39:12–39:28, 슬라이드 #25.
- 기능과 제공 상태: 09:19–10:49, 슬라이드 #11 및 #15. Grafana의 발표 당시 제공 발언: 10:26–10:30.
-->
