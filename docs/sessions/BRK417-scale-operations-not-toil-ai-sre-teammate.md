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
tags: ["azure-sre-agent", "sre", "operations", "agent-365", "multi-cloud", "security", "customer-case"]
status: "draft"
last_updated: 2026-11-25
---

# [BRK417] Scale operations, not toil, with your AI SRE teammate

`Breakout` · `L200` · Cloud & AI · 45 min · Speakers: Nir Mashkowski, Sanchit Mehta, Babji Talluri
{ .dg-factsheet }

## TL;DR

> 2026년 3월 GA 된 **Azure SRE Agent** 가 Microsoft 내부 3,384개 팀과 글로벌 엔터프라이즈 고객 환경에서 검증한 운영 수치, 프롬프트가 아니라 **격리된 실행 환경과 네트워크 경계로 안전성을 강제하는 프로덕션 아키텍처**, 그리고 Ignite 2026 신규 기능(Teams·Slack 연동, AWS/GCP 멀티클라우드 조사, Entra Agent ID·Agent 365 거버넌스, A2A 협업)을 다룹니다.

<figure markdown="span">
  ![Microsoft 내부 Azure SRE Agent 도입 현황 슬라이드. 3,384개 엔지니어링 팀 사용, 3.73M 인시던트 처리(380,091건 end-to-end 완화, 3.35M건 보강), 에이전트 완화 중앙값 4분 vs 사람 100분(25x)](BRK417-scale-operations-not-toil-ai-sre-teammate/msft-internal-adoption.jpg)
  <figcaption>▶ 영상 02:35 — Microsoft 내부 Azure SRE Agent 도입 및 인시던트 완화 수치</figcaption>
</figure>

- **검증된 운영 수치**: Microsoft 내부 **3,384개 팀**이 **3.73M 건**의 인시던트를 처리했으며, 동일 유형 인시던트 기준 완화 중앙값을 **100분 → 4분(25x)** 으로 줄였습니다(슬라이드 #6).
- **엔터프라이즈 실전 ROI(InEight)**: **80K+ Azure 리소스·일 ~2 TB 텔레메트리** 환경에서 21개 에이전트·100+ 서브에이전트를 운영해 인시던트 조사 공수 **60% 절감**, 비용 $1당 추정 효과 **$1.80**(2027년 목표 4x ROI)을 기록했습니다(슬라이드 #22, #25).
- **보안 경계의 재정의**: 모델에 "삭제하지 마라"고 부탁하는 대신, **Brain(하네스)과 Hands(일회성 microVM, 시크릿 0개)를 분리**하고 외부 Egress Proxy 와 Hyper-V 격리 Governance 계층에서 모든 호출을 검증·토큰 주입·감사합니다(슬라이드 #16, #20).

🎥 **세션 다시 보기**: [On-demand 영상](https://medius.microsoft.com/Embed/video-nc/63ebe7f8-f6b8-4a42-8bc8-5951587b9382) · 🖼️ **공식 슬라이드**: [PPTX](https://medius.microsoft.com/video/asset/PPT/63ebe7f8-f6b8-4a42-8bc8-5951587b9382)

## Why it matters

- **파일럿을 넘어 프로덕션 운영 ROI 제시**: "AI 에이전트가 장애를 볼 수 있는가"가 아니라 실제 엔터프라이즈 환경에서 건당 수십 달러 수준의 실행 비용으로 수 시간짜리 조사를 수 분으로 단축한 구체적 수치(비용 대비 효과 **9.1x ~ 21.0x**)가 공개됐습니다.
- **프롬프트 의존에서 플랫폼 강제로**: 프로덕션 운영 에이전트에 권한을 줄 때 가장 큰 장벽인 보안·오작동 문제를 프롬프트 튜닝이 아니라 **기본 거부(Default-deny) Egress, 브로커 자격 증명, Entra Agent ID, Agent 365 감사**로 푸는 참조 구조를 보여 줍니다.
- **멀티클라우드·협업 도구로의 확장**: Azure 포털에 갇히지 않고 Teams/Slack 스레드에서 동료처럼 호출하고, AWS·GCP 리소스와 타 팀 에이전트(A2A)까지 단일 조사 흐름으로 연결할 수 있게 됐습니다.

## Customer scenarios

### Microsoft 내부 도입 (Azure PaaS 운영 팀)

Azure App Service(8.3M apps), Container Apps(1.9M apps), API Management(6.2T requests), Logic Apps(312M workflows), Functions(9M apps)를 소규모(low 3-digit) 엔지니어링 팀이 8자리 수 VM 코어 규모로 운영해야 하는 과제에서 출발했습니다(슬라이드 #3, #4).

| 지표 | 수치 | 비고 (슬라이드 #6 · 영상 02:35) |
|---|---|---|
| 도입 팀 수 | **3,384** Microsoft engineering teams | 인시던트 관리에 SRE Agent 사용 |
| 처리 인시던트 | **3.73M** incidents processed | **380,091건** end-to-end 완화, **3.35M건** 보강(enriched) |
| 완화 중앙값 (MTTR) | **4 min** (vs 사람 100 min) | 동일 인시던트 클래스 기준 **25x** 단축 |

### 엔터프라이즈 고객 4사 요약

<figure markdown="span">
  ![Azure SRE Agent 도입 고객 4사 성과 슬라이드. Provation triage 시간 80% 단축(5분 미만), Ecolab RCA·자동화 60% 단축, InEight 인시던트 조사 공수 60% 절감, Zafin triage 수 시간에서 수 분으로 단축](BRK417-scale-operations-not-toil-ai-sre-teammate/customer-impact-summary.jpg)
  <figcaption>▶ 영상 08:45 — 고객 4사(Provation · Ecolab · InEight · Zafin) 운영 성과 요약</figcaption>
</figure>

| 고객사 | 발표된 운영 성과 | 근거 |
|---|---|---|
| **Provation** | triage 시간 **80% 단축** (5분 미만으로 단축) | 슬라이드 #10 · 영상 08:45 |
| **Ecolab** | RCA 및 자동화 **60% 고속화** | 슬라이드 #10 · 영상 08:45 |
| **InEight** | 인시던트 조사 공수 **60% 절감** | 슬라이드 #10, #25 · 영상 08:45 |
| **Zafin** | 인시던트 triage **수 시간 → 수 분** 단축, 관측성·헬스 모니터링 전반으로 자동화 확장 | 슬라이드 #10 · 영상 08:45 |

### InEight 심층 사례 — 80K+ Azure 리소스 환경의 에이전트 운영과 ROI

건설 프로젝트 관리 SaaS 기업 **InEight**(850+ 고객사, 전 세계 $1T+ 규모 프로젝트)의 Sr DevOps Engineer Babji Talluri 가 직접 발표한 프로덕션 적용 결과입니다(슬라이드 #22–#25).

- **운영 환경 규모**: **80K+ Azure 리소스**, **30+ Azure 리전**, **일 ~2 TB 텔레메트리** (App Service, Azure SQL, Service Bus, Redis, Storage, Monitor)(슬라이드 #22).
- **도입 타임라인**: 2025년 10월 Think tank → 2026년 4월 Production workshop → 2026년 10월 **21개 에이전트 · 100+ 서브에이전트** 프로덕션 확장(슬라이드 #23).
- **적용 영역**: 운영(인시던트·성능·보안·빌드/릴리스 triage, 환경·테넌트 헬스), 엔지니어링 속도(Agentic SDLC, 테스트 환경 승인, 성능 랩, 릴리스 검증), 엔지니어링 인텔리전스(SQL/EF/C# 성능 분석, GitHub Copilot 분석, 클라우드 비용 최적화, 통합 운영 대시보드)(슬라이드 #23).

<figure markdown="span">
  ![InEight 실전 5개 사례 성과 슬라이드. Calculation logic regression 2m58s(12.9x), Browser memory leak 8m10s(9.1x), API performance 264.8s에서 1.26s로 210x 고속화, Queue bottleneck 9m11s(12.8x), CI pipeline failure 15m51s(21.0x)](BRK417-scale-operations-not-toil-ai-sre-teammate/ineight-engineering-impact.jpg)
  <figcaption>▶ 영상 36:50 — InEight 실전 5개 조사·개선 사례의 소요 시간·비용·효과</figcaption>
</figure>

| 사례 | 에이전트 소요 시간 / 결과 | 기존 수작업 기준 | 추정 비용 / 프록시 | 비용 대비 효과 |
|---|---|---|---|---|
| **Calculation logic regression** | **2m 58s** (요청 → 코드 진단) | 4h manual effort | $23.23 cost estimate | **12.9x** |
| **Browser memory leak** | **8m 10s** (코드 요청 → 패치 후보) | 4h manual effort | $32.82 cost estimate | **9.1x** |
| **API performance** | **264.8s → 1.26s** (테스트 평균) | — | — | **210x faster** |
| **Queue processing bottleneck** | **9m 11s** (요청 → 큐 진단) | 4h manual effort | $23.49 cost proxy | **12.8x** |
| **CI pipeline failure** | **15m 51s** (예약 리뷰 → 진단) | 4h manual effort | $14.31 cost proxy | **21.0x** |

<figure markdown="span">
  ![InEight ROI 및 지능 루프 슬라이드. 비용 $1당 추정 효과 $1.80(2027 목표 4x ROI), 인시던트 조사 공수 60% 절감, 8,000+ 스레드, 230k+ 모델 호출, 570k+ 도구 호출, 300+ 버전 관리 아티팩트 기반 Capture-Distill-Reuse-Evaluate 루프](BRK417-scale-operations-not-toil-ai-sre-teammate/ineight-roi-intelligence-loop.jpg)
  <figcaption>▶ 영상 39:10 — InEight 누적 운영 규모·ROI 및 InEight intelligence loop</figcaption>
</figure>

- **누적 운영 규모 및 ROI**: **8,000+ 스레드**, **230k+ 모델 호출**, **570k+ 도구 호출**을 운영하며 비용 **$1당 $1.80**의 추정 효과를 달성했고, **2027년 목표는 4x ROI**입니다(슬라이드 #25).
- **지식 재사용 루프(InEight intelligence loop)**: 조사 결과를 일회성으로 버리지 않고 **300+ 버전 관리 아티팩트**를 기반으로 `Capture → Distill → Memory + Context → Reuse → Evaluate` 순환 구조를 구축했습니다. 지역·역할별 에이전트(US TST+PRD, R&D Specialists, AUE Regional, 차기 CANC)를 연결하고 Identity+Scope, Hooks+Approval, Evidence+Audit 의 심층 방어를 적용했습니다(슬라이드 #25).

## Key announcements

<figure markdown="span">
  ![What's new in Azure SRE Agent 슬라이드. Public Preview 기준으로 Teams 연동, Slack(Private Preview), 멀티클라우드 조사, Entra Agent ID, A2A, CMK, Azure Container Apps 내장, Grafana 확장, ADO/GitHub/Outlook/Teams 트리거 표시](BRK417-scale-operations-not-toil-ai-sre-teammate/whats-new-ignite-2026.jpg)
  <figcaption>▶ 영상 10:15 — Ignite 2026 Azure SRE Agent 신규 기능 발표</figcaption>
</figure>

!!! ga "GA"
    **Azure SRE Agent** — 2026년 3월 GA (슬라이드 #7: `Generally Available — March 2026`).

| 항목 | 상태 | 근거 | 비고 |
|---|---|---|---|
| Azure SRE Agent (코어 플랫폼) | **GA** | 슬라이드 #7 (`Generally Available — March 2026`) | Azure 네이티브, Azure Arc 하이브리드, 커넥터 기반 확장 |
| Microsoft Teams 연동 | **Public Preview** | 슬라이드 #11 · 영상 10:15 | 스레드에서 `@SRE Agent` 멘션·승인 협업 |
| Slack 연동 | **Private Preview** | 슬라이드 #11 · 영상 10:15 | — |
| 멀티클라우드 조사 (AWS · GCP) | **Public Preview** | 슬라이드 #11 · 영상 10:15 | Azure 외 타 클라우드 워크로드까지 단일 조사 |
| Agent identity (Entra Agent ID) | **Public Preview** | 슬라이드 #11, #15 · 영상 10:15 | Agent 365 레지스트리·거버넌스 연동 |
| Agent to Agent (A2A) 협업 | **Public Preview** | 슬라이드 #11, #15 · 영상 10:15 | 타 팀 에이전트와 개방형 프로토콜로 협업 |
| CMK (Customer Managed Keys) | **Public Preview** | 슬라이드 #11, #15 · 영상 10:15 | 모든 영속 고객 데이터 암호화 |
| Azure Container Apps 내장 | **Public Preview** | 슬라이드 #11 · 영상 10:15 | ACA 포털에서 즉시 디버깅 시작 |
| Grafana 대시보드 확장 | **Public Preview** | 슬라이드 #11 · 영상 10:15 | 대시보드 내 메트릭 질의·스파이크 추적 |
| ADO / GitHub / Outlook / Teams 트리거 | **Public Preview** | 슬라이드 #11 · 영상 10:15 | 이슈·워크아이템·메일·메시지에서 워크플로 시작 |
| 30일 평가판 (always-on 과금 면제) | **제공 중** | 슬라이드 #26 | 신규 고객 대상 30일간 always-on 비용 없음(consumption 과금은 적용) |

!!! supplement "세션 외 보충 · Apps on Azure Blog (2026-11-17)"
    [What’s new in Azure SRE Agent at Microsoft Ignite 2026](https://techcommunity.microsoft.com/blog/appsonazureblog/what%E2%80%99s-new-in-azure-sre-agent-at-microsoft-ignite-2026/4573607) 에 정리된 세부 사항:

    - **AWS · GCP 커넥터**: Azure Managed Identity 로 페더레이션하므로 별도 액세스 키를 관리하지 않으며, 대상 클라우드의 IAM 정책으로 접근 범위를 제한합니다.
    - **Azure Container Apps 포털**: `Debug with Azure SRE Agent` 를 누르면 별도 배포 없이 사용자 본인 Azure 권한의 읽기 전용 세션으로 바로 조사합니다.
    - **Azure CLI (Public Preview)**: 터미널과 스크립트에서 직접 SRE Agent 를 호출할 수 있습니다.
    - **Agent 365 연동**: Entra Agent ID 로 에이전트 행위가 자체 이름으로 Entra 및 Azure Activity Log 에 기록되며, Defender · Purview 모니터링과 연동됩니다.

## Session summary

### 1. 세 가지 운영 모드 — Interactive · Reactive · Proactive

Azure SRE Agent 는 단일 챗봇이 아니라 운영 방식에 따라 세 가지 모드로 동작합니다(슬라이드 #8, #9).

- **Interactive (Ask & Collaborate)**: 포털·CLI·GitHub Copilot·Teams 에서 자연어로 질의하고 진단을 실행하며, 이미지·파일·HAR 트레이스를 올려 함께 분석합니다.
- **Reactive (Alert-Driven Response)**: Azure Monitor 알림, PagerDuty, ServiceNow, 릴리스·HTTP 트리거에 반응해 자동 triage 와 초기 RCA 를 수행하고, 승인 후 완화 조치를 실행합니다.
- **Proactive (Scheduled & Autonomous)**: `cron` 기반 예약 작업으로 지속적 헬스·컴플라이언스 점검, 이상 탐지, 리소스·비용 최적화를 자율 수행합니다.

### 2. 프로덕션 에이전트의 4대 설계 원칙

<figure markdown="span">
  ![Compound around the agent 슬라이드. 1. Give it a computer(Brain/Hands 분리, microVM), 2. Constrain that computer(세션 격리, Default-deny egress, 브로커 자격 증명), 3. Govern & Audit it(Entra Agent ID, Agent 365, Append-only audit, CMK), 4. Make it collaborative(Teams/Slack, A2A, 스레드 내 사람 승인)](BRK417-scale-operations-not-toil-ai-sre-teammate/compound-agent-principles.jpg)
  <figcaption>▶ 영상 14:20 — 프로덕션 에이전트를 둘러싼 4대 설계 원칙</figcaption>
</figure>

2025년 5월의 에이전트가 모델·도구·루프 10줄짜리 코드로 매 도구 호출마다 사람에게 허락을 구했다면, 2026년에는 **중요한 시점에만 사람을 부르는 자율 운영**으로 전환됐습니다(슬라이드 #12, #13). 이를 가능하게 한 4대 원칙입니다(슬라이드 #14, #15):

1. **Give it a computer**: 코드·파일·도구를 실행할 전용 격리 컴퓨트(microVM)를 제공하고 중단 지점에서 이어서 작업합니다.
2. **Constrain that computer**: 세션 격리, Default-deny egress, 브로커 자격 증명(샌드박스 내 시크릿 0개)으로 아무도 보지 않을 때도 자격 증명과 데이터를 보호합니다.
3. **Govern & Audit it**: Agent 365 에 등록된 독립 Entra Agent ID, allow/ask/deny 정책, 모델이 수정할 수 없는 append-only 감사 로그, CMK 암호화를 적용합니다.
4. **Make it collaborative**: Teams·Slack 스레드에서 팀원과 함께 조사·승인하고, A2A 로 조직 내 다른 팀 에이전트와 협업합니다.

## Architecture

<figure markdown="span">
  ![Now the environment is the boundary 아키텍처 슬라이드. Trusted Brain(Harness, LLM, Append-only Audit log) → Untrusted Hands(ephemeral microVM, Zero secrets) → Default-deny Egress → Trusted Outside the VM(Egress proxy, Hyper-V isolated Governance layer) → Target(ARM, Log Analytics, GitHub, AWS, A2A)](BRK417-scale-operations-not-toil-ai-sre-teammate/security-boundary-architecture.jpg)
  <figcaption>▶ 영상 30:15 — Now the environment is the boundary (보안 경계 아키텍처)</figcaption>
</figure>

핵심 설계 명제는 **"The model isn't a security boundary. The sandbox never holds a real token. Every call is checked and logged."** 입니다(슬라이드 #20). 초기 단일 박스(모델·생성 코드·시크릿이 같은 신뢰 경계 공유) → Brain/Hands 분리 단계를 거쳐 현재의 환경 기반 경계로 진화했습니다(슬라이드 #18–#20).

1. **Trusted | Brain (Harness + LLM + Audit log)**: 하네스가 루프를 돌리고 상태를 유지하며 정책을 강제합니다. 자격 증명은 보유하지 않으며, 모든 행위는 모델이 편집할 수 없는 **append-only 감사 로그**에 기록됩니다.
2. **Untrusted | Hands (Sandbox)**: 일회성(ephemeral) **microVM** 안에서 생성된 코드를 실행합니다. **실제 시크릿이나 토큰은 단 하나도 존재하지 않습니다(Zero secrets)**.
3. **Default-deny Egress → Egress Proxy (Trusted | Outside the VM)**: 샌드박스 밖으로 나가는 모든 호출의 엔드포인트·HTTP 메서드(verb)·경로(path)를 검사해 쓰기나 시크릿 읽기를 차단하고, 서명된 에이전트 토큰을 붙여 감사합니다.
4. **Governance Layer (Hyper-V isolated)**: 에이전트 토큰을 검증하고 ARM 호출 등을 엔드포인트·verb·path 단위로 필터링한 뒤 **실제 대상 토큰을 주입**합니다.
5. **Target**: ARM, Log Analytics, GitHub, AWS/GCP, 타 A2A 에이전트가 에이전트 고유 ID(Agent 365 거버넌스 대상)로 발급된 실제 토큰을 수신합니다.

## Demo highlights

가상의 티켓팅 서비스 **Moonshot Fest** (Azure Storefront 웹·큐 + Data Platform API/Redis/Cosmos DB + AWS Billing Lambda/RDS)에서 대기열 정체 장애를 조사·복구하는 라이브 데모가 진행됐습니다(슬라이드 #17).

- ⏱️ 16:43–20:00 — Teams 스레드에서 `@SRE Agent` 를 멘션해 대기열 정체 조사를 시작합니다. Storefront Agent 가 로그·배포 이력·앱 설정을 분석하고, A2A 로 Data Platform Agent 와 협업해 최근 배포로 큐 설정이 바뀌며 기존 대기 사용자가 구 큐에 갇힌 원인을 특정합니다.
- ⏱️ 24:15 — SRE Agent 포털에서 자동 생성된 실시간 리포트(**Waiting Room - Live**)로 `~1,795명 대기`, `HTTP 409 QUEUE_NOT_CONFIGURED (704 failures)` 상태와 복구 감시(Recovery watch)를 확인하고, 사람 승인 후 완화 조치 및 PR 생성을 진행합니다.

<figure markdown="span">
  ![Azure SRE Agent 포털의 Build Waiting Room Live Report 화면. Monitor Workspace Log Query 실행 결과와 함께 waitingroom-standard 큐가 STUCK 상태이며 약 1,795명 대기, HTTP 409 QUEUE_NOT_CONFIGURED 704건 실패가 표시됨](BRK417-scale-operations-not-toil-ai-sre-teammate/demo-waiting-room-live-report.jpg)
  <figcaption>▶ 영상 24:15 — SRE Agent 가 생성한 Waiting Room 실시간 장애 리포트</figcaption>
</figure>

- ⏱️ 27:20 — **Microsoft 365 admin center (Agent 365)** 의 All agents 레지스트리에서 `Moonshot Storefront (SRE Agent)` 의 최근 30일 활동(Active users 12, Sessions 271, Exceptions 0, Agent run-time 3.81 hrs)과 Defender·Purview 감사 추적을 확인합니다.

<figure markdown="span">
  ![Microsoft 365 admin center Agent 365 레지스트리의 Moonshot Storefront SRE Agent 상세 화면. 최근 30일 Active users 12, Sessions 271, Exceptions 0, Agent run-time 3.81 hrs 및 시간대별 세션 추이 그래프 표시](BRK417-scale-operations-not-toil-ai-sre-teammate/demo-agent365-governance.jpg)
  <figcaption>▶ 영상 27:20 — Agent 365 레지스트리에서 SRE Agent 활동 및 거버넌스 모니터링</figcaption>
</figure>

## Code & samples

세션에서는 "로컬 에이전트에서 자율성은 플래그 하나지만, 프로덕션에서는 그 10줄의 루프를 감싸는 모든 것" 이라며 프로덕션 하네스 구조를 의사코드로 정리했습니다(슬라이드 #21).

<figure markdown="span">
  ![The ten lines are still in there 슬라이드. STARTS ITSELF(on_event, router, queue.turn), REMEMBERS(sessions.resume, Budget, Memory), CONTAINED(MicroVM egress=DENY, Broker, AGENT_ID), ACCOUNTABLE(POLICY, on_behalf_of, approvals, AppendOnlyLog) 구조로 await s.run()을 감싼 의사코드](BRK417-scale-operations-not-toil-ai-sre-teammate/production-agent-harness-code.jpg)
  <figcaption>▶ 영상 31:20 — 프로덕션 에이전트 하네스 의사코드 (10줄 루프를 감싸는 4개 계층)</figcaption>
</figure>

## Caveats & open questions

- **InEight 비용 프록시·ROI 산정 기준**: 슬라이드 #24–#25 의 건당 비용 추정치($14.31~$32.82)와 $1 → $1.80 ROI 의 세부 산정 공식(수작업 단가, 토큰·컴퓨트 포함 범위)은 세션에서 별도로 공개되지 않았습니다.
- **30일 평가판 과금 범위**: 신규 고객 대상 30일간 always-on 비용 면제가 제공되지만 consumption 과금은 적용됩니다(슬라이드 #26). 실제 월간 비용 추정은 워크로드별 호출량 기준 확인이 필요합니다.
- **Public / Private Preview GA 일정**: Teams·멀티클라우드·Entra Agent ID·A2A·CMK·ACA·Grafana·트리거(Public Preview) 및 Slack(Private Preview)의 GA 시점은 세션에서 언급되지 않았습니다.
- **슬라이드 내 InEight 사례 단축 링크**: 슬라이드 #25 에 표기된 `aka.ms/srea/InEight` 는 2026-11-25 확인 시 다른 고객 사례(Ecolab)로 리다이렉트되므로, 공식 InEight 사례 페이지 URL 은 추후 재확인이 필요합니다.

## Resources

- 🎥 Session: https://ignite.microsoft.com/en-US/sessions/BRK417
- ▶️ Video: https://medius.microsoft.com/Embed/video-nc/63ebe7f8-f6b8-4a42-8bc8-5951587b9382
- 🖼️ Slides: https://medius.microsoft.com/video/asset/PPT/63ebe7f8-f6b8-4a42-8bc8-5951587b9382
- 📘 30-day Evaluation Guide (Microsoft Learn): https://learn.microsoft.com/en-us/azure/sre-agent/evaluate
- 📰 What’s new in Azure SRE Agent at Microsoft Ignite 2026 (Apps on Azure Blog): https://techcommunity.microsoft.com/blog/appsonazureblog/what%E2%80%99s-new-in-azure-sre-agent-at-microsoft-ignite-2026/4573607
- 📰 Beyond the pilot: Scaling Azure SRE Agent across your enterprise: https://techcommunity.microsoft.com/blog/appsonazureblog/beyond-the-pilot-scaling-azure-sre-agent-across-your-enterprise/4573349
- 📰 AWS & Google Cloud native support: https://techcommunity.microsoft.com/blog/appsonazureblog/azure-sre-agent-now-natively-supports-aws-and-google-cloud/4569556
- 📰 SRE Agent in Azure Managed Grafana: https://techcommunity.microsoft.com/blog/appsonazureblog/introducing-azure-sre-agent-in-azure-managed-grafana-the-dashboard-as-command-ce/4575039

## Related sessions

- [KEY01 — Microsoft Ignite opening keynote](KEY01-microsoft-ignite-opening-keynote.md)
- [BRK415 — Put AI agents to work in Azure cloud operations](https://ignite.microsoft.com/en-US/sessions/BRK415)
- [BRK423 — Build AI-native with Azure's agentic application platform](https://ignite.microsoft.com/en-US/sessions/BRK423)
- [THRSP1109 — Deploy intelligent SRE for autonomous cloud ops](https://ignite.microsoft.com/en-US/sessions/THRSP1109)

