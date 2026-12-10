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
description: "Azure SRE Agent에 반복 장애 조사를 맡기는 세 가지 방식과 운영자 승인·실행 권한의 경계, InEight의 조사 기록 재사용 사례를 정리한다."
tags: ["azure-sre-agent", "sre", "operations", "agent-365", "multi-cloud", "security", "customer-case"]
status: "done"
last_updated: 2026-11-30
---

<!-- 범위: 운영자·아키텍트 관점의 반복 조사 위임, InEight의 지식 재사용, 세 가지 운영 모드와 Ignite 기능, 실행 경계와 감사, Moonshot Fest 예매 대기 기능 복구 / 제외: 전체 기능·고객 성과 나열, 가격, 공격 재현 / 구성: 위임 판단 → 고객 사례 → 운영 모드·발표 기능 → 아키텍처 → 데모 -->

# [BRK417] 장애 대응, AI에게 어디까지 맡길 수 있을까? — Ignite 2026에서 본 Azure SRE Agent

`Breakout` · `L200` · Cloud & AI · 45 min · Speakers: Nir Mashkowski, Sanchit Mehta, Babji Talluri
{ .dg-factsheet }

## TL;DR

> 장애 원인을 찾는 반복 조사는 **Azure SRE Agent**에 맡기고, 서비스에 영향을 줄 수 있는 조치는 운영자가 판단한다. 조사 기록을 남기면 InEight처럼 다음 조사에 쓸 지식으로 재사용할 수 있다.

<figure markdown="span">
  ![Microsoft 내부 Azure SRE Agent 도입 규모와 인시던트 완화 시간 비교를 보여 준다.](BRK417-scale-operations-not-toil-ai-sre-teammate/msft-internal-adoption.jpg)
  <figcaption>▶ 영상 — Adoption across Microsoft</figcaption>
</figure>

## Why it matters

운영하는 서비스가 늘수록 장애 때마다 반복해서 확인할 일도 늘어난다. 경보를 단서로 로그·설정·배포 이력을 대조하는 일은 에이전트에 맡긴다. 서비스에 영향을 줄 수 있는 조치는 운영자가 조사 근거를 보고 실행할지 결정한다.

Microsoft 내부의 동일 유형 인시던트 비교에서 완화 시간 중앙값은 **에이전트 4분, 사람 100분**이었다(슬라이드 #6).

## Customer scenarios

### InEight의 조사 기록 재사용

건설 프로젝트 관리 소프트웨어 기업 **InEight**는 Azure SRE Agent를 버그 분류와 환경·테넌트 상태 점검에 적용했다. 조사 결과를 한 번 쓰고 버리지 않도록, 자체 파이프라인에서 조사 스레드를 모아 분석·정리한 뒤 다음 조사에 쓸 **지식·스킬·지침 파일**을 만든다. 제품이 이미 저장된 메모리를 읽는 기능과는 별도로, InEight가 조사 기록에서 재사용할 자료를 만드는 방식이다.

<figure markdown="span">
  ![InEight가 조사 기록을 수집해 정리하고 재사용하는 순환 구조를 보여 준다.](BRK417-scale-operations-not-toil-ai-sre-teammate/ineight-roi-intelligence-loop.jpg)
  <figcaption>▶ 영상 — Every investigation builds what comes next</figcaption>
</figure>

## Session summary

### 조사를 시작하는 세 가지 방식

| 모드 | 조사 시작점 |
|---|---|
| Interactive | 운영자가 포털이나 Teams에서 질문하거나 진단을 요청한다. |
| Reactive | Azure Monitor, PagerDuty, ServiceNow 등의 경보가 들어오면 자동으로 분류하고 초기 원인을 조사한다. |
| Proactive | 예약된 작업이 상태를 점검하고 구성 차이와 같은 이상 징후를 찾는다. |

### Ignite 2026 기능

| 항목 | 상태 | 설명 |
|---|---|---|
| 협업 · [Teams 및 A2A](https://techcommunity.microsoft.com/blog/appsonazureblog/beyond-the-pilot-scaling-azure-sre-agent-across-your-enterprise/4573349) | Public Preview | Teams 스레드에서 함께 조사하고, 다른 팀의 확인이 필요하면 A2A로 그 팀 에이전트에 요청한다. |
| 협업 · [Slack](https://techcommunity.microsoft.com/blog/appsonazureblog/beyond-the-pilot-scaling-azure-sre-agent-across-your-enterprise/4573349) | Private Preview | Slack에서 에이전트와 협업한다. |
| [멀티클라우드 조사](https://techcommunity.microsoft.com/blog/AppsonAzureBlog/azure-sre-agent-now-natively-supports-aws-and-google-cloud/4569556) | Public Preview | Azure뿐 아니라 AWS와 Google Cloud(GCP)의 워크로드도 조사할 수 있다. |
| 관리 · [Entra Agent ID](https://learn.microsoft.com/en-us/azure/sre-agent/agent-identity)와 CMK | Public Preview | 에이전트 ID를 조직 관리와 연결한다. CMK(고객 관리형 키)로 영구 저장되는 고객 데이터를 암호화할 수 있다. |
| [접근·트리거](https://techcommunity.microsoft.com/blog/appsonazureblog/what%E2%80%99s-new-in-azure-sre-agent-at-microsoft-ignite-2026/4573607) | Public Preview | Azure Container Apps 포털과 [Azure Managed Grafana](https://learn.microsoft.com/en-us/azure/managed-grafana/how-to-integrate-with-sre-agent)에서 에이전트에 접근한다. Grafana 연동은 발표 당시 이미 제공 중이었다. Azure DevOps(ADO), GitHub, Outlook, Teams 이벤트로 대응 절차를 시작할 수 있다. |

!!! supplement "세션 외 보충 · Apps on Azure Blog (확인 2026-11-29)"
    [Ignite 2026 공식 발표 글](https://techcommunity.microsoft.com/blog/appsonazureblog/what%E2%80%99s-new-in-azure-sre-agent-at-microsoft-ignite-2026/4573607)도 Grafana를 Public Preview로 표기한다. 발표 당시 이미 접근할 수 있었다는 설명이 GA를 뜻하지는 않는다.

## Architecture

에이전트는 도구와 커넥터로 로그·지표를 조회하고, 필요하면 현재 설정과 배포 이력을 대조한다. 운영자는 다시 확인할 수 있는 이 기록과, 에이전트가 이를 바탕으로 제안한 원인·완화 방안을 구분해서 본다.

<figure markdown="span">
  ![격리 샌드박스 밖에서 도구 호출 정책과 자격 증명을 처리하는 구조를 보여 준다.](BRK417-scale-operations-not-toil-ai-sre-teammate/security-boundary-architecture.jpg)
  <figcaption>▶ 영상 — Now the environment is the boundary</figcaption>
</figure>

- **계획과 실행의 분리**: Brain의 하네스가 조사 상태를 유지하고 정책을 적용하며, 모델은 다음에 쓸 도구를 고른다. Hands는 실제 자격 증명이 없는 일회성 microVM에서 생성 코드를 실행한다. 외부 호출은 기본 차단되며 허용된 요청에만 VM 밖에서 자격 증명이 붙는다.
- **권한과 승인**: 설치 시 읽기 전용으로 시작하며, Azure 리소스 접근 범위는 Azure RBAC 역할이 제한한다. 운영자 승인은 특정 조치를 실행해도 되는지에 대한 판단이며 RBAC 권한을 대신하지 않는다.
- **감사와 관리**: 감사 로그는 추가만 가능하고 모델이 기존 기록을 수정할 수 없다. Entra Agent ID 관측 페이지에서 개별 작업과 관련 Teams 메시지를 추적한다. Agent 365에서는 관리자가 조직의 에이전트 목록과 활동을 확인하고 필요하면 에이전트를 차단할 수 있다.

## Demo highlights

### Moonshot Fest 예매 대기 기능

가상의 티켓 예매 서비스 **Moonshot Fest**에서는 Azure의 Storefront와 Data Platform을 서로 다른 팀이 운영하고, 결제는 AWS에서 처리한다. Azure Monitor 경보가 먼저 울렸고, 운영자는 Teams에서 대기열 정체를 알리고 원인을 물었다.

<figure markdown="span">
  ![Teams 스레드에서 운영자가 대기열 정체를 제보하고 에이전트가 작업을 시작한다.](BRK417-scale-operations-not-toil-ai-sre-teammate/demo-teams-intake.jpg)
  <figcaption>▶ 영상 — Teams의 장애 제보와 조사 시작</figcaption>
</figure>

**원인 교차 확인.** Storefront Agent는 저장된 메모리를 읽고 Log Analytics와 App Service 콘솔 로그를 조회했다. 인시던트 스레드에는 현재 설정을 확인하고 Git 커밋과 배포 시각을 대조한 기록이 남았다. Storefront Agent는 A2A로 Data Platform Agent에 확인을 요청했다. 실제 대기열 설정과 오류 기록을 교차 확인한 결과, AWS Lambda와 RDS 지표는 정상이었고 배포 전부터 기다리던 사용자의 리스(lease)가 이전 대기열에 남은 것이 원인이었다.

<figure markdown="span">
  ![인시던트 스레드에 다른 팀 에이전트로 보낸 대기열 설정 확인 요청이 표시된다.](BRK417-scale-operations-not-toil-ai-sre-teammate/demo-a2a-evidence.jpg)
  <figcaption>▶ 영상 — Data Platform Agent에 요청한 교차 확인</figcaption>
</figure>

**승인 후 실행과 복구 확인.** 운영자가 조사 근거를 확인하고 승인한 뒤 에이전트가 완화 조치를 실행했다. 에이전트가 별도로 만든 수정 PR은 이후 검토하기로 했다. 포털의 Communication Hub에서 같은 스레드를 열었을 때는 명령이 이미 실행됐지만, 에이전트는 앱 재시작을 기다리며 설정을 검증하고 있었다. Log Analytics 기반 **Waiting Room - Live** 리포트로 정체를 확인한 운영자는, 조치 후 예매 화면에서 순번이 앞으로 가는 것을 보고 **예매 대기 기능이 정상적으로 작동하는지** 확인했다.

<figure markdown="span">
  ![예매 화면에 대기열이 다시 움직인다는 안내와 앞으로 이동한 순번이 표시된다.](BRK417-scale-operations-not-toil-ai-sre-teammate/demo-queue-recovery.jpg)
  <figcaption>▶ 영상 — 예매 대기열 이동 재개</figcaption>
</figure>

## Caveats & open questions

- **GA 일정**: Azure Managed Grafana 연동을 포함한 Preview 기능의 GA 일정은 아직 공개되지 않음.

## Resources

- [BRK417 공식 세션 페이지](https://ignite.microsoft.com/en-US/sessions/BRK417)
- [온디맨드 영상 및 영어 자막](https://medius.microsoft.com/Embed/video-nc/63ebe7f8-f6b8-4a42-8bc8-5951587b9382)
- [공식 슬라이드](https://medius.microsoft.com/video/asset/PPT/63ebe7f8-f6b8-4a42-8bc8-5951587b9382)
- [What’s new in Azure SRE Agent at Microsoft Ignite 2026 — Apps on Azure Blog](https://techcommunity.microsoft.com/blog/appsonazureblog/what%E2%80%99s-new-in-azure-sre-agent-at-microsoft-ignite-2026/4573607)

<!--
T1 근거 위치 — BRK417 영상 영어 자막 및 공식 슬라이드:
- 반복 조사와 완화 중앙값: 02:35–02:50, 슬라이드 #6.
- InEight 소개와 운영 과제: 32:08–32:46, 34:28–35:14. 자체 파이프라인: 38:40–38:48, 39:12–39:28, 슬라이드 #25.
- 운영 모드: 03:55–04:59, 슬라이드 #8, #9. 기능과 제공 상태: 09:19–10:49, 슬라이드 #11 및 #15. Grafana의 발표 당시 제공 발언: 10:26–10:30.
- 읽기 전용 초기 설정·Azure RBAC: 07:06–07:40. 하네스·샌드박스·egress·append-only 감사 로그: 29:37–31:05, 슬라이드 #9, #15, #20. Entra Agent ID 작업 추적과 Agent 365 관리: 26:48–27:35.
- Moonshot Fest 구성: 15:44–16:34, 슬라이드 #17.
- Teams 제보·진행 공유: 16:51–17:25. Incident 스레드와 경보·메모리·로그·설정·배포 이력: 21:15–22:09.
- 대기열 교체와 기존 리스, 별도 수정 PR: 19:10–19:42. A2A 교차 확인: 22:16–23:41.
- 승인 요청과 운영자 승인: 20:23–20:31, 23:47–24:00.
- 라이브 리포트: 20:47–21:12, 24:01–24:41. Teams 문제·Communication Hub·설정 검증·대기열 복구: 24:43–26:22.
- 영상 캡처 위치: Microsoft 도입 02:35, InEight 39:10, 실행 경계 30:15, Teams 제보 17:18, A2A 22:44, 대기열 이동 재개 26:20.
-->
