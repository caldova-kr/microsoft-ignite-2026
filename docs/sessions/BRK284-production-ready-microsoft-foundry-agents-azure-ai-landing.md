---
session_code: "BRK284"
title: "Production-ready Microsoft Foundry agents with Azure AI Landing Zones"
session_type: "Breakout"
topics: ["Agent Platform"]
catalog_tags: ["Microsoft Foundry", "Foundry IQ"]
level: 300
speakers: ["Ofek Ben Eliezer", "Vlad Borys", "Ben Brauer", "Paulo Lacerda"]
session_url: "https://ignite.microsoft.com/en-US/sessions/BRK284"
video_url: "https://medius.microsoft.com/Embed/video-nc/2121bda7-fb7d-4c71-a23e-e5ab0fc37bec"
source_basis: ["catalog", "video", "slides"]
description: "Microsoft Foundry 에이전트를 POC에서 프로덕션으로 옮기기 위한 Azure AI Landing Zones의 6대 설계 결정, 두 참조 아키텍처, 현장 Q&A 실무 판단을 정리합니다."
tags: ["foundry", "ai-landing-zones", "ai-gateway", "hosted-agents", "private-networking", "foundry-iq"]
status: "done"
last_updated: 2026-12-06
---

<!-- 범위: 아키텍트·플랫폼 엔지니어(고객 공유 + 팀 내부 구현·운영 레퍼런스) 관점에서 6대 아키텍처 설계 결정과 참조 아키텍처 2종을 중심으로, 도입 배경·파트너 인터뷰와 현장 Q&A 실무 판단을 상세 정리 / 제외: Waypoint 구현·데모 상세(영상 링크로 안내) / 구성: 3계층 배경·인터뷰 → Caldova 시나리오 → 6대 설계 결정 → 참조 아키텍처 2종 → Q&A 실무 판단·제약 (세션 밖 최신 문서·GA 상태는 supplement 블록에만 표기) -->

# [BRK284] Production-ready Microsoft Foundry agents with Azure AI Landing Zones

`Breakout` · `L300` · Agent Platform · 45 min · Speakers: Ofek Ben Eliezer, Vlad Borys, Ben Brauer, Paulo Lacerda
{ .dg-factsheet }

## TL;DR

> **AI 에이전트가 POC에서 멈추는 이유는 모델이나 코드가 아니라, 팀마다 반복해서 새로 짓는 보안·네트워크·거버넌스 기반 때문입니다.** Azure AI Landing Zones는 이 문제를 **Agent Landing Zone(워크로드 스포크)**과 **AI Gateway Landing Zone(중앙 모델·정책 허브)** 두 블록으로 나눠 풉니다. 세션은 Foundry 구조·데이터·네트워크·런타임·그라운딩·게이트웨이 **6가지 기본 설계 결정**과 두 참조 아키텍처, 그리고 현장 Q&A를 통해 공유·전용 경계와 APIM 대 신규 AI Gateway 선택 기준까지 짚어 줍니다.

<figure markdown="span">

  ![중앙 모델·정책 허브 역할을 하는 AI Gateway Landing Zone과 사업부·유스케이스별 에이전트 스포크인 Agent Landing Zones가 Access Contracts와 Publish Contracts로 연결되는 구조를 보여 주는 슬라이드입니다.](BRK284-production-ready-microsoft-foundry-agents-azure-ai-landing/ai-landing-zones-overview.png)

  <figcaption>슬라이드 #25 — AI Landing Zones: AI Gateway Landing Zone(허브)과 Agent Landing Zones(스포크)</figcaption>
</figure>

**세션 다시 보기**: [온디맨드 영상과 영어 자막](https://medius.microsoft.com/Embed/video-nc/2121bda7-fb7d-4c71-a23e-e5ab0fc37bec) · [공식 발표 슬라이드](https://medius.microsoft.com/video/asset/PPT/2121bda7-fb7d-4c71-a23e-e5ab0fc37bec)

## Why it matters

세션 오프닝을 맡은 Ben Brauer는 에이전트 POC가 며칠 만에 완성되고도 프로덕션 전환에 수개월씩 걸리는 현실을 짚었습니다. 보안·프라이빗 엔드포인트·용량 계획을 팀마다 수작업으로 다시 만들고, 그 결과 **모델 난립(model sprawl)**, **비용 귀속 부재**, **보안 통제 지점 부재**가 쌓이면서 데모 너머로 확장하지 못한다는 것입니다. 발표에서는 전형적인 사례로 2주 만에 만든 소매업 반품 어시스턴트 POC가 4개월 뒤에도 보안 승인을 받지 못해 배포되지 못하는 상황을 들었습니다.

Microsoft의 엔터프라이즈 AI 도입 프레임워크는 **AI CoE · AI Governance · AI Landing Zones · AI Security and Trust · AgentOps · Solution Optimization** 6개 관문으로 구성되며, AI Landing Zones는 그중 인프라·네트워크·복원력·플랫폼 운영을 표준화하는 축입니다. 핵심 지표(KPI)로는 **새 에이전트 환경 프로비저닝 소요 시간 × 거버넌스 존 내 에이전트 비율**을 제시했습니다.

<figure markdown="span">

  ![Platform Infrastructure(Azure Landing Zone), Workload Infrastructure(AI Landing Zone), Application Development(AI Use Case) 세 계층의 역할 구분을 보여 주는 슬라이드입니다.](BRK284-production-ready-microsoft-foundry-agents-azure-ai-landing/three-layer-architecture.png)

  <figcaption>슬라이드 #12 — AI Landing Zones 3계층 구조 (Platform · Workload · Application)</figcaption>
</figure>

AI Landing Zones는 기존 Azure Landing Zone을 대체하는 별도 플랫폼이 아니라, **Platform Landing Zone의 정책을 위임·연합(delegation & federation)받아 AI 워크로드 전용 정책을 덧붙이는 중간 다리**입니다. Cloud Adoption Framework · Well-Architected Framework · Azure Architecture Center 기반의 **Design Framework**, Foundry/Agent · AI Gateway · Platform 지원을 아우르는 **Reference Architecture**, 그리고 Terraform · Bicep · Portal 형태의 **Extensible Implementation** 세 축으로 제공됩니다. 현장에서 청중의 약 75% 이상이 이미 Azure Landing Zone을 운영 중이었으며, 발표자는 AI Landing Zone을 얹기 전에 기존 Platform Landing Zone의 정책 드리프트와 범위 확장을 먼저 점검하라고 조언했습니다.

### 현장 파트너 관점 — TeraSky MVP 인터뷰

2019년부터 Azure Landing Zones를 구축해 온 TeraSky의 Sr. Cloud Solution Architect이자 Microsoft MVP인 Ofek Ben Eliezer는 현장 도입 패턴을 세 가지로 정리했습니다.

- **기존 기반 확장**: 자사 고객의 95%는 이미 Azure Landing Zone을 보유하고 있어, 처음부터 새로 짓기보다 기존 기반을 점검한 뒤 AI 확장 계층을 얹는 흐름이 주류입니다.
- **기업 규모가 아니라 환경 복잡도가 기준**: 규모가 작은 조직이라도 5~6개 POC에서 20개 에이전트 배포로 확장할 때는, 별도 네트워크 격리 없이 퍼블릭 엔드포인트로 연결해 시험하던 POC 환경만으로는 쿼터·관측성·거버넌스·보안 컴플라이언스를 감당할 수 없어 랜딩 존이 필요합니다.
- **과잉 데이터 연결과 비용 가시성 부족**: PDF 몇 개만 필요한 에이전트에 SharePoint 전체나 Fabric 전체를 연결해 버리는 사례가 흔하며, 프로덕션 전환 전부터 APIM · MCP Gateway · Prompt Caching 등으로 비용 단위와 사용량을 관측·통제해야 합니다.

- **의미**: 이미 Azure Landing Zone을 운영 중인 조직이라면, 워크로드 팀이 매번 네트워크·보안 체크리스트를 반복하지 않도록 AI Landing Zone을 "정책이 상속되는 기본 실행 구역"으로 먼저 표준화하는 편이 프로덕션 전환 기간을 가장 크게 줄여 줍니다.

## Customer scenarios

설계 프레임워크와 아키텍처 설명은 가상 제약사 **Caldova Pharmaceuticals**의 시나리오를 기준으로 전개됩니다. 실제 고객 도입 성과가 아니라, 전사 요구사항이 설계 결정과 아키텍처로 이어지는 과정을 보여 주기 위한 예시입니다.

<figure markdown="span">

  ![가상 제약사 Caldova의 CTO 요구사항을 팀이 원하는 셀프서비스·배포 속도와 아키텍트가 보장해야 할 격리·보안·통제·관측성 항목으로 대비한 슬라이드입니다.](BRK284-production-ready-microsoft-foundry-agents-azure-ai-landing/caldova-brief.png)

  <figcaption>슬라이드 #15 — Caldova's brief: one AI platform for every agent team</figcaption>
</figure>

이 시나리오를 Finance 부서용 송장 조사 앱 **Waypoint**로 구현·배포한 데모가 더 궁금하면 [세션 영상](https://medius.microsoft.com/Embed/video-nc/2121bda7-fb7d-4c71-a23e-e5ab0fc37bec)을 참고하세요.

## Session summary

Microsoft의 Cloud Solution Architect인 Vlad Borys는 Caldova 아키텍트 역할로 **6가지 핵심 설계 결정**을 순서대로 풀었습니다. AI Landing Zones는 여섯 항목 모두에 기본 청사진(default blueprint)을 제공하며, 조직 요구에 따라 기본값에서 벗어날 때는 반드시 아키텍처 결정(ADR)으로 기록하라는 원칙을 강조했습니다.

<figure markdown="span">

  ![Foundry 구조, Agent 데이터, 네트워크, Agent 런타임, Grounding, AI Gateway 여섯 가지 기본 설계 결정을 한눈에 요약한 슬라이드입니다.](BRK284-production-ready-microsoft-foundry-agents-azure-ai-landing/six-design-decisions.png)

  <figcaption>슬라이드 #18 — Six decisions that shape your agent platform</figcaption>
</figure>

### 1. Foundry 구조 — 사업부·환경별 분리와 Regulated Enclave

<figure markdown="span">

  ![Entra 테넌트부터 관리 그룹, 환경별 구독, 사업부별 Foundry 계정·프로젝트 분리와 하단 공유 플랫폼 서비스 구성을 보여 주는 슬라이드입니다.](BRK284-production-ready-microsoft-foundry-agents-azure-ai-landing/foundry-structure-teams.png)

  <figcaption>슬라이드 #19 — Structure Foundry for many teams</figcaption>
</figure>

가장 나중에 바꾸기 어려운 결정이므로 첫 단계에서 경계를 확정해야 합니다.

- **사업부·환경별 분리**: 사업부(Customer Service · Finance · HR) 간에는 Foundry 계정을 공유하지 않습니다. 같은 사업부 안에서도 Non-prod에서는 여러 에이전트 프로젝트가 하나의 계정과 연계 리소스(AI Search · Storage · Cosmos DB · Key Vault)를 함께 쓸 수 있지만, Prod에서는 에이전트마다 전용 계정과 전용 리소스를 둬서 장애나 쿼터 소진이 다른 에이전트로 번지지 않게 막습니다.
- **Regulated Enclave**: HR처럼 민감한 규제 데이터를 다루는 영역은 Non-prod와 Prod 모두 어떤 리소스도 공유하지 않는 완전 격리 환경으로 분리합니다.
- **Keyless 연결**: 보안 관점에서 프로젝트 연결에는 API 키 대신 **Microsoft Entra ID**를 사용합니다. 연결에 저장된 API 키는 같은 프로젝트 구성원 누구나 쓸 수 있기 때문입니다.
- **의미**: 단일 계정에 여러 프로젝트를 일괄로 묶기보다, Non-prod는 공유로 속도를 내고 Prod와 규제 영역은 계정·리소스 경계로 장애 반경과 쿼터를 끊어 주는 편이 실무적으로 안전합니다.

### 2. Agent 데이터 — Standard Setup과 변경 불가 제약

Foundry Agent Service가 생성하는 대화 스레드·파일·벡터 스토어를 어디에 둘지 결정하는 단계입니다. AI Landing Zones의 기본값은 고객 구독 안에 저장소를 두는 **Standard Setup**입니다.

- **데이터 배치(Standard Setup)**: 대화 이력과 에이전트 메타데이터(Threads)는 **Azure Cosmos DB**, 개발자·사용자가 올린 파일(Files)은 **Azure Storage**, 에이전트가 생성하는 벡터 스토어(Vectors)는 **Azure AI Search**에 저장합니다. 모두 고객 구독 안에 있어 고객이 데이터·자체 키·프라이빗 엔드포인트를 직접 통제합니다.
- **Basic Setup을 피하는 이유**: Basic Setup은 구성이 단순하지만 Microsoft 관리 스토리지와 키를 사용하므로 조직의 데이터·키 통제 범위 밖에 놓입니다.
- **생성 후 변경 불가**: 프로젝트의 데이터 저장소 구성은 **나중에 바꿀 수 없고 프로젝트를 새로 만들어야 합니다.** 구축 전에 반드시 확정해야 합니다.
- **Hosted Agent의 `$HOME` 예외**: 기본 런타임인 Hosted Agent도 위 Standard Setup 저장소를 쓰지만, **각 세션의 `$HOME` 폴더와 세션 내 업로드 파일은 Microsoft 관리 스토리지와 키에 저장**됩니다. 장기 보관이 필요한 데이터는 반드시 고객 소유 저장소로 빼야 합니다.

### 3. 네트워크 — 자체 VNet과 위임 서브넷으로 프라이빗 격리

<figure markdown="span">

  ![Platform Hub의 Firewall·Private DNS·Bastion과 Agent Spoke의 App Gateway+WAF·Container Apps·위임 에이전트 서브넷·Private Endpoint 서브넷, 그리고 Public access가 차단된 Foundry 및 데이터 리소스 연결 구조입니다.](BRK284-production-ready-microsoft-foundry-agents-azure-ai-landing/network-isolated-landing-zone.png)

  <figcaption>슬라이드 #21 — Private from day one: why the landing zone brings its own network</figcaption>
</figure>

- **Managed Network 대신 자체 VNet을 쓰는 이유**: Foundry 관리형 네트워크가 구성은 간편하지만, 현재 **커스텀 방화벽 연동과 아웃바운드 트래픽 로깅을 지원하지 않습니다.** 엔터프라이즈 송신 검사와 감사가 필요하면 자체 VNet(BYO VNet)을 선택해야 합니다.
- **허브-스포크 격리 흐름**: Foundry 계정과 모든 데이터 의존성(AI Search · Cosmos DB · Storage · Key Vault · Container Registry)은 **Public access를 차단**하고 Private Endpoint 서브넷을 통해서만 통신합니다. 에이전트는 위임 서브넷(delegated agent subnet)에 주입되어 동작하며, 모든 아웃바운드 트래픽은 피어링된 Platform Hub의 **Azure Firewall**과 **Private DNS zones**를 거칩니다.
- **생성 시점 확정**: 에이전트 위임 서브넷은 Foundry 생성 시점에 지정해야 합니다.

!!! supplement "세션 외 보충 · Microsoft Learn (확인 2026-11-30)"
    [Set up private networking for Foundry Agent Service](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/virtual-networks) 문서에 따르면, BYO VNet의 위임 에이전트 서브넷은 `Microsoft.App/environments`로 위임되어야 하며 최소 `/27`(프로덕션 권장 `/24` 이상) 크기가 필요합니다. 여러 Foundry 리소스가 같은 VNet을 재사용할 수는 있지만, **각 Foundry 리소스마다 전용 에이전트 런타임 서브넷**을 따로 둬야 합니다. 또한 ARM/Bicep 배포 시 호출자(배포 ID)에는 `Storage Blob Data Contributor`와 `Cosmos DB Operator` 역할이, 런타임에는 프로젝트 Managed Identity에 데이터 평면 역할이 별도로 필요합니다.

### 4. Agent 런타임 — Prompt · Hosted · Self-hosted 책임 분담

<figure markdown="span">

  ![Prompt agents, Hosted agents, Self-hosted agents 세 가지 런타임 유형별로 지침·도구, 코드·컨테이너, 런타임·스케일링, 엔드포인트·인증, 세션·버전 관리 책임을 팀과 Microsoft로 구분한 비교 표입니다.](BRK284-production-ready-microsoft-foundry-agents-azure-ai-landing/agent-runtime-matrix.png)

  <figcaption>슬라이드 #22 — Choose the agent runtime you can operate</figcaption>
</figure>

- **Foundry 관리형 런타임 우선**: 선언적 구성만으로 충분하면 **Prompt agents**가 가장 빠르며, 커스텀 코드가 필요한 AI Landing Zones의 **기본 선택은 Hosted agents**입니다. 팀은 Agent Framework · LangGraph · Semantic Kernel 등으로 코드와 컨테이너만 작성하고, 엔드포인트 · Entra ID · 스케일링 · 버전 관리 · 세션별 샌드박스는 Foundry가 맡습니다.
- **Self-hosted 선택 기준**: Container Apps · AKS · Functions에 직접 호스팅하는 방식은 추가 인프라 제어가 반드시 필요할 때만 선택합니다. 직접 호스팅하더라도 트레이싱과 평가를 일관되게 유지하려면 **Foundry Control Plane에 연결**해야 합니다.
- **공통 팀 책임**: 어떤 런타임을 고르든 **평가(evaluation), 권한 설계, 비용 관리**는 여전히 팀의 책임입니다.

!!! supplement "세션 외 보충 · Microsoft Learn (확인 2026-11-30)"
    [Hosted agents in Foundry Agent Service](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/hosted-agents) 문서는 Hosted agents를 Azure Container Registry 이미지 배포 → 전용 Entra Agent Identity 부여 → 세션별 VM 격리 샌드박스 실행 구조로 설명합니다. 커스텀 프로토콜(Invocations)이나 CPU/메모리 지정, 장기 실행 작업 복구가 필요할 때 Prompt agents 대신 Hosted agents를 선택하는 기준으로 제시합니다.

### 5. Grounding — 권한을 넓히지 않는 지식·도구 연결

<figure markdown="span">

  ![사용자가 채널·앱을 거쳐 Foundry 에이전트를 호출한 뒤 지식 경로(Foundry IQ)와 도구 경로(Toolbox)로 이어지는 각 홉에서 User·Agent·Project ID가 어떻게 전파되는지 보여 주는 슬라이드입니다.](BRK284-production-ready-microsoft-foundry-agents-azure-ai-landing/grounding-identity-hops.png)

  <figcaption>슬라이드 #23 — Ground agents without widening access</figcaption>
</figure>

세션이 강조한 핵심 원칙은 **"Grounding은 절대 접근 권한을 넓혀서는 안 되며, 모든 홉(hop)은 명시된 ID를 전달해야 한다"**입니다.

- **지식 경로(Knowledge path)**: 여러 에이전트가 **Foundry IQ**(Azure AI Search 기반 지식 베이스)를 공유하며, 쿼리 계획·병렬 검색·출처 인용을 수행합니다. 로그인한 **사용자 ID(User)**가 요청과 함께 전달되어, 데이터 소스가 권한을 지원하는 경우 사용자가 볼 수 있는 문서만 걸러집니다(security trimming).
- **도구 경로(Tool path)**: 승인된 MCP 서버 · OpenAPI API · A2A 에이전트는 단일 거버넌스 MCP 엔드포인트인 **Foundry Toolbox**로 묶고, 도구 검색과 호출 가드레일을 적용합니다. 이때 각 도구마다 **User(로그인 사용자) · Agent(Entra Agent ID) · Project(프로젝트 Managed Identity)** 중 어느 ID로 실행할지 도구별로 지정합니다.
- **네트워크 격리 제약**: 슬라이드 각주에 명시된 대로 **Fabric IQ와 Work IQ는 네트워크 격리(network-isolated) 프로젝트에서 지원되지 않습니다.** 프라이빗 격리가 필수인 스포크에서는 인덱싱 기반 Blob · OneLake · SharePoint 등 지원 소스를 우선 설계해야 합니다.

!!! supplement "세션 외 보충 · Microsoft Learn (확인 2026-11-30)"
    [Connect Agents to Foundry IQ Knowledge Bases](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/foundry-iq-connect) 문서에 따르면 Azure AI Search는 포털·문서 전반에서 `Foundry IQ (Azure AI Search)`로 명칭이 통합됐으며, Foundry Agent Service와는 RemoteTool 연결(preview)을 통해 MCP 엔드포인트(`knowledge_base_retrieve` 도구)로 연동합니다.

### 6. AI Gateway — 워크로드별 Local에서 중앙 허브로 확장

AI Gateway는 **호출자 인증 · 토큰 제한 및 쿼터 강제 · 멀티 백엔드 라우팅 및 페일오버 · 안전 정책 적용 · 사용량 및 비용 귀속** 다섯 가지 역할을 맡습니다.

- **Local Gateway vs 중앙 AI Gateway Landing Zone**: 한 팀이나 단일 워크로드로 시작할 때는 워크로드 스포크 자체 서브넷에 Azure API Management(APIM) 인스턴스를 두는 **Local Gateway**로 해당 Foundry 리소스와 프로젝트의 모델 쿼터를 통제합니다. 사업부와 Foundry 계정이 늘어나면 여러 팀이 공유하는 **중앙 AI Gateway Landing Zone**으로 통합해 리전 간 로드밸런싱·페일오버, 커스텀 정책, Access/Publish Contract, 전사 차지백 분석을 일원화합니다.
- **프로덕션 경로 단일화**: "작게는 로컬로 시작하되 확장 시 중앙화하고, **게이트웨이를 프로덕션 트래픽의 유일한 경로로 고정**하라"가 세션의 권고입니다.

## Architecture

6대 설계 결정을 실제 Azure 리소스 배치로 옮긴 두 가지 참조 아키텍처가 세션의 핵심입니다. 두 랜딩 존은 함께 조합하거나 독립적으로 배포할 수 있습니다.

### Agent Landing Zone with Platform Hub (워크로드 스포크)

<figure markdown="span">

  ![Platform Hub(방화벽·Private DNS·Bastion)와 피어링된 Agent Landing Zone 스포크의 전체 참조 아키텍처로, 채널·Hosted Agent·Foundry 계정·Foundry IQ·분리된 Agent Service 의존성·프라이빗 엔드포인트와 Build Agent VM 배치를 보여 줍니다.](BRK284-production-ready-microsoft-foundry-agents-azure-ai-landing/ref-arch-agent-landing-zone.png)

  <figcaption>슬라이드 #27 — Reference architecture: Agent Landing Zone with Platform Hub</figcaption>
</figure>

단일 사업부나 유스케이스에 배포되는 워크로드 스포크 구조이며, 그림의 6가지 설계 포인트를 중심으로 봐야 합니다.

1. **이중 채널 진입**: 같은 에이전트를 Foundry에서 바로 **Teams · Microsoft 365 Copilot**으로 게시하거나, **Application Gateway(WAF)** 뒤의 **Container Apps** 웹 UI로 노출합니다.
2. **Hosted Agent 오케스트레이터**: Agent Framework 기반 메인 오케스트레이터가 Foundry Agent Service의 Hosted Agent로 실행되며, 세션마다 격리된 샌드박스가 위임 에이전트 서브넷에 연결됩니다.
3. **계정 스코프 모델과 로컬 게이트웨이**: Public access를 끈 Foundry 계정 수준에 모델을 배포해 하위 프로젝트들이 공유하고, 각 프로젝트는 자체 연결과 평가를 유지합니다. 이 단독 스포크 구성에서는 자체 서브넷의 APIM이 로컬 AI Gateway 역할을 맡습니다.
4. **지식 계층(Foundry IQ)**: Azure AI Search 위 Foundry IQ 지식 베이스가 Blob Storage·기존 검색 인덱스 등을 묶어 그라운딩을 제공합니다(워크로드 요구와 격리 조건에 따라 웹·Microsoft IQ 소스 선택).
5. **의존성의 의도적 분리(Separate dependencies)**: 그림에서 Key Vault · Azure Storage · AI Search가 두 곳에 따로 등장하는 것이 핵심 설계입니다. Foundry Agent Service 전용 Cosmos DB · Storage · AI Search · Key Vault를 앱 및 지식 계층과 물리적으로 분리해, **애플리케이션 변경이나 실수 삭제가 Agent Service 런타임을 망가뜨리지 않도록** 격리했습니다.
6. **폐쇄망 배포와 기존 보안 도구 연동**: 모든 서비스가 Private Endpoint와 Managed Identity를 사용하며, 운영자는 Platform Hub의 Bastion을 거쳐 스포크 내 Jumpbox에 접근합니다. Public access가 꺼져 있으므로 CI/CD **Build Agent VM을 스포크 VNet 내부**에 배치해 배포가 끊기지 않게 했습니다. 그림 하단의 Agent 365 · Defender for Cloud · Entra ID · Purview(톱니바퀴 표시)는 템플릿 밖에서 기존 엔터프라이즈 설정과 별도로 연결해 사용합니다.

### AI Gateway Landing Zone (엔터프라이즈 중앙 허브)

<figure markdown="span">

  ![기존 Platform Hub와 신규 AI Gateway Hub 이중 허브 구조 아래에서 여러 Agent Landing Zone 스포크가 중앙 API Management, 멀티리전 모델 백엔드, Access/Publish Contract, 통합 사용량·비용 분석에 연결되는 참조 아키텍처입니다.](BRK284-production-ready-microsoft-foundry-agents-azure-ai-landing/ref-arch-ai-gateway-landing-zone.png)

  <figcaption>슬라이드 #34 — Reference architecture: AI Gateway Landing Zone</figcaption>
</figure>

여러 사업부(Customer Service · Finance · HR 등)로 확장할 때 스포크에서 로컬 게이트웨이를 빼고 중앙 **AI Gateway Hub**로 올린 구조입니다.

- **이중 허브 역할 분리**: 기존 **Platform Hub**는 네트워크(방화벽 · Bastion · Private DNS)를 계속 담당하고, 새로 추가되는 **AI Gateway Hub**가 공유 AI 모델·게이트웨이·안전 정책을 전담합니다.
- **중앙 게이트웨이와 멀티리전 백엔드**: 모든 스포크의 모델 호출이 중앙 APIM을 통과하며 ID 검증·토큰 쿼터·Content Safety·PII 탐지·라우팅을 거칩니다. 앱은 모델 키나 정책을 직접 갖지 않고, 게이트웨이 뒤에는 여러 리전에 분산된 공유 Foundry 모델이 로드밸런싱·페일오버 구성으로 배치됩니다.
- **코드 기반 계약(Contracts)**: 허브와 스포크는 두 가지 코드 선언형 계약으로 연결됩니다. **Access Contract**는 팀별로 허용 모델·쿼터·정책을 정의해 프라이빗 엔드포인트로 게이트웨이에 온보딩하고, **Publish Contract (preview)**는 한 팀이 만든 도구와 에이전트를 전사 다른 팀과 안전하게 공유하는 통로입니다.
- **통합 Insights**: 모든 호출이 중앙 게이트웨이를 지나므로 전 스포크의 사용량·비용·감사 로그를 한 곳에서 집계할 수 있습니다.

!!! supplement "세션 외 보충 · Azure AI Landing Zones 공식 사이트 (확인 2026-11-30)"
    세션이 안내한 [`aka.ms/ailz`](https://azure.github.io/AI-Landing-Zones/) 사이트에는 Azure Verified Modules(AVM) 기반의 Bicep · Terraform · Azure Portal 구현체가 공개되어 있습니다.
    - **Agent Landing Zone**: [`Azure/agent-landing-zone`](https://github.com/Azure/agent-landing-zone) (`azd init --template Azure/agent-landing-zone .`, 인프라 전용 또는 풀스택 배포 지원). 공식 문서에 따르면 Agent Landing Zone 템플릿은 AI Gateway를 자동 프로비저닝하지 않으므로, 중앙 게이트웨이 연동 시 별도 배포·연결이 필요합니다.
    - **AI Gateway Landing Zone (Citadel Governance Hub)**: Bicep([`Azure-Samples/ai-hub-gateway-solution-accelerator`](https://github.com/Azure-Samples/ai-hub-gateway-solution-accelerator))과 Terraform([`Azure/terraform-ai-gateway-landing-zone`](https://github.com/Azure/terraform-ai-gateway-landing-zone))으로 제공되며, APIM 외에 실시간 사용량 스트리밍·분석을 위한 Event Hub · Logic Apps · Cosmos DB, 유니버설 레지스트리용 API Center를 함께 구성합니다.
    - **원본 초대형 다이어그램**: 리소스 아이콘을 확대해 보거나 편집해야 할 때는 공식 사이트의 [Reference architectures 섹션](https://azure.github.io/AI-Landing-Zones/#reference-architectures)에서 원본 PNG 및 편집 가능한 `.drawio` 파일을 내려받을 수 있습니다.

## Caveats & open questions

본 발표 뒤 이어진 10분간의 현장 Q&A에서 엔터프라이즈 아키텍트들이 가장 많이 부딪히는 4가지 실무 판단 기준이 구체적으로 확인됐습니다.

- **공유 vs 전용 Foundry 배포 기준**: 무조건 "팀당 1개 Foundry 계정"이 아니라 **워크로드 성격과 격리 요구**가 기준입니다. 모델이 Foundry 계정 스코프에 배포되기 때문에 여러 팀이 한 계정을 프로젝트로 나눠 쓰면 다른 팀의 모델 쿼터를 잠식할 위험이 있습니다. 따라서 공유 계정을 쓸 때도 **최소 Local Gateway**를 앞단에 둬서 소비·토큰·비용을 통제하거나, 완전 격리가 필요하면 별도 Foundry 계정과 스포크로 분리해야 합니다.
- **APIM 기반 AI Gateway vs Ignite에서 GA된 신규 AI Gateway 리소스**: 세션의 참조 아키텍처는 현재 APIM(`Standard v2` 등)을 사용합니다. 발표자는 신규 AI Gateway 리소스가 모델 · 에이전트 도구 · 토큰 소비 · 재시도 로직 등 생성형 AI 워크로드에 초점을 맞춘 기능 집합이라면, **커스텀 API 정책과 라이선스·API 제한이 추가로 필요할 때는 APIM 자체를 선택**해야 한다고 구분했습니다. 또한 신규 AI Gateway를 Agent/AI Gateway Landing Zone에 통합할 계획은 있으나, Content Safety 정책 등 일부 기능이 아직 Preview 단계여서 엔터프라이즈 GA 이후 반영할 예정이라고 밝혔습니다.
- **기존 공유 APIM 재사용과 다수 사업부 차지백**: 이미 비-AI 워크로드용 공유 APIM을 운영 중이라면 중앙 게이트웨이로 시작하되, 거버넌스 계층을 추가하려면 프록시 접근 방식을 검토할 수 있습니다. 다수 사업부(질문 예시: 13개 BU) 대상 차지백은 APIM 게이트웨이의 로그와 메트릭을 수집해 부서별 사용량으로 정산하는 구조로 설계합니다.
- **기존 Platform Hub와 AI Gateway Hub 역할 및 구독 배치**: 기존 Platform Hub의 방화벽 · WAF · Private DNS · Bastion은 그대로 재사용합니다. AI Gateway Hub에는 중앙 통제·모니터링이 필요한 공유 모델과 게이트웨이를 두고, 에이전트와 워크로드별 자원은 각 Agent Spoke에 배치합니다. 이때 스포크마다 반드시 별도 Azure 구독을 만들 필요는 없으며, **Prod / Non-prod 구독 안에서 여러 워크로드 스포크를 운영**할 수 있습니다.

!!! supplement "세션 외 보충 · Azure Integration Services 공식 블로그 (2026-11-17)"
    Q&A에서 언급된 신규 리소스는 Ignite 2026에서 독립 Azure 서비스로 GA 발표된 **Azure AI Gateway**입니다([What's new in Azure API Management at Microsoft Ignite 2026](https://techcommunity.microsoft.com/blog/integrationsonazureblog/whats-new-in-azure-api-management-at-microsoft-ignite-2026/4574194)). 이전에는 Azure API Management의 AI Gateway 티어(Preview)로 제공되었으며, 이번 발표로 모델·MCP 도구 통합 관리, Agent 365 연동(GA), 구독당 월 10,000건 무료 요청 등이 함께 공개됐습니다. 같은 글에서 APIM v2 SKU의 Unified Model API(GA)와 Applications 기능(Public Preview)도 발표되었습니다.

세션에서 향후 일정이 확정되지 않아 도입 전 추가로 확인해야 할 항목은 다음과 같습니다.

- **미확정 일정(Open questions)**: AI Gateway Landing Zone의 **Publish Contract**(슬라이드 기준 Preview) GA 시점, 신규 Azure AI Gateway 리소스의 AI Landing Zones 공식 템플릿 통합 시기, 그리고 Foundry Managed Network의 커스텀 방화벽·아웃바운드 로깅 지원 및 네트워크 격리 프로젝트의 Fabric IQ·Work IQ 지원 일정은 세션에서 구체적인 날짜가 제시되지 않았습니다.

## Resources

- 🎥 [공식 세션 페이지 (BRK284)](https://ignite.microsoft.com/en-US/sessions/BRK284)
- ▶️ [온디맨드 영상 및 영어 자막](https://medius.microsoft.com/Embed/video-nc/2121bda7-fb7d-4c71-a23e-e5ab0fc37bec)
- 🖼️ [공식 발표 슬라이드 (PowerPoint)](https://medius.microsoft.com/video/asset/PPT/2121bda7-fb7d-4c71-a23e-e5ab0fc37bec)
- 🌐 [Azure AI Landing Zones 공식 사이트 (`aka.ms/ailz`)](https://azure.github.io/AI-Landing-Zones/) · [Design Checklist](https://azure.github.io/AI-Landing-Zones/architecture/design-checklist/)
- 💻 구현 저장소: [Agent Landing Zone (GitHub)](https://github.com/Azure/agent-landing-zone) · [AI Gateway Landing Zone Bicep (GitHub)](https://github.com/Azure-Samples/ai-hub-gateway-solution-accelerator) · [AI Gateway Landing Zone Terraform (GitHub)](https://github.com/Azure/terraform-ai-gateway-landing-zone)
- 📘 Microsoft Learn: [Foundry Agent Service Private Networking](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/virtual-networks) · [Hosted agents](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/hosted-agents) · [Foundry IQ 연결](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/foundry-iq-connect) · [CAF AI 시나리오](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/scenarios/ai/) · [WAF AI 워크로드](https://learn.microsoft.com/en-us/azure/well-architected/ai/)
- 📰 Ignite 2026 공식 블로그: [What's new in Azure API Management at Microsoft Ignite 2026](https://techcommunity.microsoft.com/blog/integrationsonazureblog/whats-new-in-azure-api-management-at-microsoft-ignite-2026/4574194)

## Related sessions

- [BRK243 — How much should you own? Choosing the right agent architecture](BRK243-how-much-should-you-own-choosing-right-agent.md) — 설계 결정 4(Prompt · Hosted · Self-hosted 런타임 선택)를 실행 순서와 하네스 관리 책임 기준으로 더 깊이 비교합니다.
- [BRK253 — Operate AI at enterprise scale with Microsoft Foundry](BRK253-operate-ai-enterprise-scale-microsoft-foundry.md) — Foundry 구독 거버넌스, AI Gateway, Microsoft Agent 365 테넌트 정책의 운영 경계를 시연으로 살펴봅니다.
- [BRK300 — Building agentic retrieval: From DIY to Foundry IQ](BRK300-building-agentic-retrieval-from-diy-foundry-iq.md) — 설계 결정 5(Grounding)의 핵심인 Foundry IQ 지식 베이스와 에이전트 검색 구조를 자세히 다룹니다.
- [BRK251 — Agents in production: Observe, evaluate, and optimize with Foundry](BRK251-agents-production-observe-evaluate-optimize-foundry.md) — 프로덕션 에이전트의 관측성과 품질 유지를 위한 Foundry 트레이싱 · 모니터링 · 평가 · 최적화 루프를 상세히 설명합니다.
- [BRK425 — Secure and manage AI workloads at enterprise scale with AI Gateway](https://ignite.microsoft.com/en-US/sessions/BRK425) — Q&A에서 논의된 AI Gateway의 엔터프라이즈 보안 · 트래픽 · 비용 제어를 집중적으로 다룹니다.
- [BRK433 — How Azure Networking is ready for the next generation of AI solutions](https://ignite.microsoft.com/en-US/sessions/BRK433) — AI 워크로드를 위한 Azure 네트워킹과 프라이빗 격리 아키텍처를 함께 살펴볼 수 있습니다.
