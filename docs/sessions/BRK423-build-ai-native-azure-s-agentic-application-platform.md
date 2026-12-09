---
session_code: "BRK423"
title: "Build AI-native with Azure's agentic application platform"
session_type: "Breakout"
topics: ["Cloud & AI"]
catalog_tags: []
level: 200
speakers: ["Bilal Alam", "Nir Mashkowski", "Paul Yuknewicz", "Bijoy Boban", "Greg Homen"]
session_url: "https://ignite.microsoft.com/en-US/sessions/BRK423"
video_url: "https://medius.microsoft.com/Embed/video-nc/f34f767f-e1de-40df-b136-1ca9ee519f59"
source_basis: ["catalog", "video", "transcript"]
description: "App Service Builder · Azure SRE Agent · ACA Sandboxes · Connector Namespace 중심의 관리형 에이전트 앱 플랫폼, 보안 격리 데모, KPMG 프로덕션 사례를 정리합니다."
tags: ["app-service-builder", "azure-sre-agent", "aca-sandboxes", "connector-namespace", "ai-gateway", "azure-functions", "durable-task-scheduler", "kpmg"]
status: "done"
last_updated: 2026-12-09
---

# [BRK423] Build AI-native with Azure's agentic application platform

`Breakout` · `L200` · Cloud & AI · 45 min · Speakers: Bilal Alam, Nir Mashkowski, Paul Yuknewicz, Bijoy Boban, Greg Homen
{ .dg-factsheet }

<!--
  범위: Azure AI & Apps 아키텍트 · 고객 공유용 (Kubernetes 외 관리형 PaaS 실행 선택지 관점).
  중점: 핵심 4축(최우선: Azure App Service Builder · Azure SRE Agent, 핵심 기반: ACA Sandboxes · Azure Connector Namespace)을 Top highlights에 전면 배치하고, Select→Solve→Share 설계 맥락, KPMG 프로덕션 사례, 전체 6개 빌딩 블록(Functions Hosted Skills · DTS · AI Gateway GA · Canvas 포함) 통합 표, 아키텍처 2종 및 데모 패턴 4종을 순차 연결.
  제외: 없음 (단, Azure SRE Agent 세부 운영 모드는 기존 BRK417 노트로 연결해 중복 최소화).
  구성: TL;DR → Top highlights(핵심 4축) → Why it matters(Select→Solve→Share·선택 기준) → Customer scenarios(KPMG) → Session summary(전체 통합 표·공식 보충) → Architecture(2종) → Demo highlights(Builder→Sandbox·Gateway→SRE Agent 4종).
  보충: Ignite 2026 공식 발표 블로그와 Microsoft Learn 기준 현재 제공 상태·리전·제약을 supplement 블록에 확인 일자(2026-12-09)와 함께 덧붙임.
-->

Microsoft CoreAI 소속 **Bilal Alam**(Technical Fellow), **Nir Mashkowski**(Partner Director of Product), **Paul Yuknewicz**(Member of Technical Staff)와 **Gregory Homen**(Partner, Tax · AI Transformation Leader, KPMG LLP)이 발표했습니다.

## TL;DR

> **Kubernetes를 직접 운영하지 않아도 기존 Azure PaaS와 Microsoft Foundry를 조합해 프로덕션 에이전트를 만들고 격리 · 운영하는 관리형 플랫폼 구성을 소개한 세션입니다.** 코드와 에이전트 협업에서 바로 앱을 띄우는 **Azure App Service Builder**(Public Preview)와 내부 대규모 운영에서 검증한 **Azure SRE Agent**를 양축으로, **Azure Container Apps Sandboxes**(GA) · **Azure Connector Namespace**(GA) · **Azure AI Gateway**(GA) 등 6가지 빌딩 블록과 KPMG의 세무 전문가 약 35,000명 대상 프로덕션 사례가 함께 공개됐습니다.

<figure markdown="span">

  ![Build your agentic systems on Azure 슬라이드. 상단의 Microsoft Foundry 아래 여섯 가지 관리형 빌딩 블록으로 Azure App Service Builder, Azure Container Apps Sandboxes, Hosted skills in Azure Functions, Durable Task Scheduler, Azure Connector Namespace, Azure AI Gateway가 나란히 배치됨](BRK423-build-ai-native-azure-s-agentic-application-platform/agentic-platform-overview.jpg)

  <figcaption>▶ 영상 — Build your agentic systems on Azure: Foundry와 결합하는 6가지 관리형 빌딩 블록</figcaption>
</figure>

**세션 다시 보기**: [온디맨드 영상과 영어 자막](https://medius.microsoft.com/Embed/video-nc/f34f767f-e1de-40df-b136-1ca9ee519f59) — 라이브 데모의 세부 조작과 전체 발표 흐름은 영상에서 확인할 수 있습니다.

## Top highlights

이 세션에서 가장 비중 있게 다뤄진 핵심 4축입니다. 앱을 빠르게 만들어 띄우는 **App Service Builder**와 24시간 운영 · 보안 설계의 출발점인 **Azure SRE Agent**, 그 아래에서 격리와 사내 시스템 연계를 맡는 **ACA Sandboxes** · **Connector Namespace**가 한 흐름으로 맞물립니다.

### 1. Azure App Service Builder — 코드와 에이전트 협업에서 바로 앱 배포

<figure markdown="span">

  ![Introducing: Azure App Service Builder(In Public Preview) 슬라이드. Fastest path from your code to a running app on Azure 부제 아래 4가지 원칙으로 01 Start from code(인프라 구성 대신 앱부터 시작), 02 Fewer decisions(빌드·배포·런타임·스케일링·수명주기 위임), 03 Rapid deployment(워크로드 허용 시 1분 미만 목표의 빠른 반복 배포), 04 Scale to zero(유휴 시 절전 후 빠르게 복귀)와 우측 Builder 포털 화면이 배치됨](BRK423-build-ai-native-azure-s-agentic-application-platform/app-service-builder.jpg)

  <figcaption>▶ 영상 — Azure App Service Builder(Public Preview): 에이전트와 사람이 협업해 빌드·배포하는 신규 호스팅 옵션</figcaption>
</figure>

- **코딩에서 배포·운영으로 넘어가는 간극 해소**: Stack Overflow 조사 기준 개발자의 약 60%는 코딩에 LLM을 신뢰하지만 인프라 배포와 유지 관리를 맡기는 비율은 아직 낮습니다. App Service Builder는 "사람과 에이전트가 함께 만들고 배포하는" 워크플로를 전제로 설계한 신규 App Service 호스팅 옵션입니다.
- **ACA Sandboxes 기반 실행과 코드 소유권 유지**: 하부에서 ACA Sandboxes 위에서 동작해 빠른 콜드 스타트, scale-to-zero, 보안 격리를 그대로 얻습니다. GitHub Copilot 앱의 Azure App Platform Canvas · CLI · 내장 CI/CD · ZIP deploy를 모두 지원하며, 생성된 소스 코드는 언제든 VS Code에서 열어 직접 소유 · 수정할 수 있습니다.
- **의미**: 기존 App Service를 대체하지 않으면서도, GenAI 웹 프론트엔드와 HTTP API를 인프라 조립 없이 가장 빠르게 올리고 뒤에 붙는 게이트웨이 · 커넥터를 단계적으로 확장하는 진입점이 됩니다.

### 2. Azure SRE Agent — 내부 대규모 운영에서 검증한 자율 운영과 보안 설계의 원형

<figure markdown="span">

  ![With Azure SRE Agent 내부 도입 지표 슬라이드. 좌측에 3,384개 Microsoft 엔지니어링 팀 도입, 373만 건 인시던트 처리(380,091건 에이전트 직접 완화, 335만 건 컨텍스트 보강), 동일 유형 인시던트 완화 시간 중앙값 4분(사람 중앙값 100분 대비 25배 단축)이 제시되고, 우측 그래프에 2025년 9월부터 2026년 10월까지 프로덕션 에이전트가 약 12,000개 가까이 증가한 추이가 표시됨](BRK423-build-ai-native-azure-s-agentic-application-platform/sre-agent-adoption.jpg)

  <figcaption>▶ 영상 — Microsoft 내부 3,384개 팀과 약 12,000개 프로덕션 에이전트로 검증된 Azure SRE Agent 성과</figcaption>
</figure>

- **대규모 PaaS 운영 부담에서 출발한 실전 에이전트**: 발표 팀은 App Service(830만 앱) · Functions(900만 앱) · Container Apps(190만 앱) · API Management(6.2조 요청) · Logic Apps(3.12억 워크플로)에 걸친 수천만 VM 코어와 수백만 VM을 세 자릿수 초반 인력으로 24시간 운영하며 쌓인 운영 부담(toil)을 줄이기 위해 Azure SRE Agent를 직접 구축했습니다.
- **내부 자발적 확산과 비즈니스 감시 확장**: 별도 사내 영업 없이 Microsoft 전반으로 확산해 최근 한 달 373만 건의 인시던트를 처리했고, 자동 완화 적용 시 완화 시간 중앙값을 100분에서 4분으로 줄였습니다. 세션 후반 데모에서는 기술 장애뿐 아니라 딜러십 차종별 재고 부족을 감지해 발주 워크플로를 기안하고 관리자 승인을 기다리는 자율 운영까지 보여 줬습니다.
- **의미**: 고객이 바로 도입해 운영 부담을 덜 수 있는 제품(세부 운영 모드와 승인 경계는 [BRK417 노트](BRK417-scale-operations-not-toil-ai-sre-teammate.md) 참고)이자, 이번 세션에 공개된 Zero trust · Governance · Identity 빌딩 블록을 실전 프로덕션에서 검증해 낸 출발점입니다.

### 3. Azure Container Apps Sandboxes — 에이전트 실행을 코드가 아닌 하이퍼바이저로 격리

<figure markdown="span">

  ![Azure Container Apps Sandboxes Generally Available 슬라이드. 좌측에 Secure microVMs(하드웨어 격리·네트워킹·ID), 컨텍스트 보존 장·단기 워크로드, 유휴 비용 없는 초고속 버스트 실행이 정리되고, 하단에 채택 고객(Nous Research, KPMG, Templafy, Cognite, 남호주 교육부)과 우측에 이를 기반 계층으로 쓰는 Microsoft 제품군(Microsoft Foundry hosted agents, Microsoft Copilot Studio, GitHub Copilot experience, Azure SRE Agent, Azure Container Apps Express)이 나열됨](BRK423-build-ai-native-azure-s-agentic-application-platform/aca-sandboxes-ga.jpg)

  <figcaption>▶ 영상 — Azure Container Apps Sandboxes(GA): Microsoft 에이전트 제품군과 고객 플랫폼의 공통 실행 기반</figcaption>
</figure>

- **하이퍼바이저 격리 microVM과 초고속 탄력성**: 신뢰할 수 없는 외부 문서 처리나 에이전트가 생성한 코드 실행을 독립된 microVM에 가둡니다. 캐시된 이미지에서 1초 미만으로 기동하고 유휴 시 컴퓨트 비용이 발생하지 않으며, 단기 도구 호출부터 컨텍스트를 유지하는 장기 세션까지 모두 처리합니다.
- **Microsoft 자체 에이전트 제품군이 공유하는 토대**: Microsoft Foundry Hosted Agents, GitHub Copilot, Copilot Studio, Azure SRE Agent, App Service Builder, ACA Express가 모두 이 동일한 샌드박스 인프라 위에서 동작합니다.
- **의미**: 애플리케이션 코드의 경로 검사에만 의존하지 않고 인프라 계층에서 격리와 무단 egress 차단을 강제할 수 있어, KPMG 같은 멀티테넌트 프로덕션 에이전트 플랫폼의 핵심 실행 기반이 됩니다.

### 4. Azure Connector Namespace — Logic Apps 밖으로 꺼낸 1,500+ 엔터프라이즈 커넥터

<figure markdown="span">

  ![Azure Connector Namespace Generally Available 슬라이드. The Logic Apps connector ecosystem is now available across Azure 부제 아래 세 가지 기능으로 Connect to business systems(Logic Apps의 1,500+ 관리형 커넥터로 데이터·이벤트·액션 접근), Use connectors anywhere(워크플로 엔진 없이 Azure Functions·Container Apps·App Service·AI 에이전트·커스텀 앱에서 직접 호출), Make agents more capable(커스텀 API 클라이언트나 도구 래퍼 없이 MCP 프로토콜로 엔터프라이즈 액션 실행)가 정리됨](BRK423-build-ai-native-azure-s-agentic-application-platform/connector-namespace-ga.jpg)

  <figcaption>▶ 영상 — Azure Connector Namespace(GA): Logic Apps 없이 Azure 전역과 MCP 에이전트에서 직접 쓰는 1,500+ 커넥터</figcaption>
</figure>

- **워크플로 엔진에서 해방된 독립 리소스**: 그동안 Logic Apps 안에 묶여 있던 1,500개 이상 SaaS · 클라우드 · 커스텀 커넥터를 독립 Azure 리소스로 분리했습니다. 시스템 할당 또는 사용자 할당 Managed Identity를 붙여 어느 앱에서나 안전하게 연결을 재사용합니다.
- **MCP 기반 에이전트 도구 연결**: 사내 시스템마다 API 클라이언트와 인증 갱신 래퍼를 직접 작성하지 않고도, AI 에이전트가 MCP 프로토콜을 통해 엔터프라이즈 데이터 조회와 업무 액션을 작은 도구 단위로 호출할 수 있습니다.
- **의미**: App Service Builder · Functions · Container Apps로 만든 에이전트 앱에 사내 업무 시스템 연결을 가장 적은 보일러플레이트로 붙여 주는 접착제 역할을 합니다.

## Why it matters

**에이전트를 로컬 개발 PC에서 기업 프로덕션 환경으로 옮길 때 부딪히는 보안 · 격리 · 운영 문제를, Microsoft가 스스로 먼저 겪고 검증한 뒤 기존 PaaS 위에 빌딩 블록으로 풀어냈습니다.**

Bilal Alam은 에이전트 인프라를 설계한 과정을 **Select → Solve → Share** 세 단계로 설명했습니다.

1. **Step 1 · Select (고난도 실전 문제 선정)**: 데모용 에이전트가 아니라, 수천만 VM 코어를 소수 엔지니어로 운영하는 Azure PaaS 팀 자체의 24시간 운영 부담(toil)을 줄이는 문제에 **Azure SRE Agent**를 투입했습니다.
2. **Step 2 · Solve (프로덕션 4대 보안 난제 해결)**: 로컬 PC에서는 무시되기 쉬운 네 가지 난제를 실서비스 조건으로 풀었습니다. 에이전트마다 최소 권한을 주는 **Per-agent identity**, 추론(Brain)과 코드 · 도구 실행(Hands)을 나누어 하이퍼바이저 격리 샌드박스에 가두는 **Brain/Hands 분리**, 샌드박스 바깥에서 모든 입출력 트래픽을 검사 · 차단하는 **Brokered egress**, 샌드박스 안에 비밀 키나 토큰을 아예 두지 않는 **Secretless Sandbox**입니다.
3. **Step 3 · Share (검증된 빌딩 블록을 고객에게 공유)**: 내부 프로덕션에서 검증을 마친 Azure SRE Agent와 하부 보안 · 거버넌스 · ID 계층을 고객이 직접 조합할 수 있는 관리형 Azure 서비스로 공개했습니다.

<figure markdown="span">

  ![Step 3 Share — Share the benefits with customers 슬라이드. 가운데 Azure SRE Agent를 둘러싸고 Zero trust(Hardware Isolation, Secretless, Brokered egress), Governance(API: Azure Policy와 A365, Data: AI Gateway와 Purview), Identity(Agent ID) 세 축의 고객용 빌딩 블록이 제시됨](BRK423-build-ai-native-azure-s-agentic-application-platform/zero-trust-primitives.jpg)

  <figcaption>▶ 영상 — Step 3(Share): 내부 SRE Agent로 4대 난제를 해결한 뒤 고객용으로 제품화한 Zero trust · Governance · Identity 세 축</figcaption>
</figure>

아키텍트 관점에서 이번 발표의 실질적인 가치는 두 가지입니다. 첫째, AI 에이전트를 도입하려고 기존 App Service · Container Apps · Functions 애플리케이션을 다른 플랫폼으로 전면 이전할 필요가 없습니다. 둘째, Kubernetes 클러스터와 오픈소스 스택을 직접 통제해야 한다면 [BRK420(AKS 기반 Foundry 모델 · 에이전트 운영)](BRK420-deploy-run-microsoft-foundry-models-agents-aks.md) 경로가 적합하지만, 클러스터 운영 부담 없이 관리형 PaaS 위에서 격리 · 거버넌스 · 자율 운영까지 한 번에 갖추려는 조직에는 이 플랫폼 조합이 현실적인 실행 선택지가 됩니다.

## Customer scenarios

### KPMG — 세무 전문가 35,000명을 위한 프라이빗 샌드박스 기반 프로덕션 운영

전 세계 약 27만 명이 근무하는 글로벌 회계법인 **KPMG**는 규칙과 데이터 밀도가 높고 작은 실수도 큰 법적 · 사업적 파급으로 이어지는 세무 영역에 에이전트 AI를 도입했습니다. 2023년 Microsoft와 20억 달러 규모의 다년 전략 제휴를 맺고 Microsoft Fabric 기반 거버넌스 데이터 레이어와 Azure OpenAI 기반 채팅을 거쳐, 2026년 5월 Anthropic Claude 모델과 Azure 기반 격리 런타임을 결합한 자체 플랫폼 **Digital Gateway Powered by Claude**를 정식 출시했습니다. 최근에는 Microsoft와 7년 공동 투자의 Frontier Innovation Hub도 개소했습니다.

이 플랫폼은 단순 질의응답 챗봇이 아니라 세무 전문가와 함께 일하는 AI 동료(coworker)를 지향합니다. 사용자가 목표를 입력하면 하네스가 적절한 도구와 스킬을 골라 Microsoft Fabric의 법인 엔터티 정보와 SharePoint의 고객 문서를 조회하고, 그 결과를 결정론적 세무 계산기 · 세무 엔진으로 넘긴 뒤 사람 검토용 Word · Excel · PowerPoint 초안을 생성합니다. 중간 단계마다 사용자 확인 질문이 끼어들고, 세무 전문가가 직접 만든 스킬과 워크플로도 조직의 거버넌스 절차를 거쳐 공유됩니다.

KPMG는 초기 설계 단계에서 모든 사용자가 하나의 공용 서비스를 나누어 쓰는 전형적인 챗봇 구조를 의도적으로 배제했습니다. 파일 열기, 코드 실행, 사내 시스템 호출까지 수행하는 에이전트가 `cat`이나 `curl`을 실행할 수 있는 환경에서는 애플리케이션 코드 수준의 경로 검사가 사실상 권고 사항에 불과하기 때문입니다. 고객 문서 하나에 숨어 있던 악성 지시가 같은 서버의 다른 고객 데이터로 번지면 회계법인의 핵심 자산인 고객 신뢰가 무너집니다. 그래서 KPMG는 Microsoft와 협업해 사용자 × 고객사(user × client) 조합마다 독립된 커널과 디스크를 가진 **ACA Sandbox microVM**을 할당했고, 격리를 코드가 아니라 머신 자체의 속성으로 옮겼습니다.

<figure markdown="span">

  ![Proof points: adoption at scale 슬라이드. 글로벌 Digital Gateway Cowork 접근 가능 인원 약 35K(미국 중심 도입 후 EU·일본 차기 확산 계획), 피크 시 동시 실행 프라이빗 샌드박스 7,000+개, 최근 5~7주간 도구 실행 약 1.7M회(대부분 DG 앱 MCP 도구), 미국 최근 5~7주 27K+ 세션 및 약 140K 턴, 플랫폼 지표로 일시 중지 후 재개 약 1.3초, OCI 이미지 부팅 1초 미만, 유휴 시 컴퓨트 비용 0달러, 1개 컨트롤 플레인 위 3개 리전 운영 수치가 정리됨](BRK423-build-ai-native-azure-s-agentic-application-platform/kpmg-proof-points.jpg)

  <figcaption>▶ 영상 — KPMG Digital Gateway Cowork 프로덕션 도입 규모와 ACA Sandboxes 운영 지표</figcaption>
</figure>

발표자 Gregory Homen은 속도 개선 자체보다 세무 전문가가 여러 앱 사이를 오가며 복사 · 붙여넣기하던 반복 업무에서 벗어나 난도 높은 세무 판단, 결과물 검증, 고객 자문에 시간을 쓰게 된 점을 핵심 변화로 꼽았습니다. 발표 중 도구 호출 규모를 "최근 몇 주간 약 200만 회"로 언급했으며, 슬라이드 기준 정확한 수치는 최근 5~7주간 약 170만 회(`~1.7M`)입니다.

수천 개 규모의 프라이빗 샌드박스를 실제 운영하며 KPMG 엔지니어링 팀이 정리한 다섯 가지 교훈은 관리형 샌드박스 플릿을 설계하는 조직에 그대로 참고 기준이 됩니다.

<figure markdown="span">

  ![Learnings from running agents on ACA Sandboxes 슬라이드. 5가지 프로덕션 운영 원칙 표: 1. 사용자×고객사 단위 커널 격리(Cosmos DB에 user OID + client ref 키 할당), 2. 박스 내부가 아닌 VNet에서 네트워크 통제(Azure Firewall Premium FQDN·카테고리·IDPS), 3. 유휴 무과금과 SIGTERM 기반 자동 일시 중지 대비(5분 유휴 시 suspend, 약 1.3초 재개, 종료 시 진행 중 턴을 Cosmos DB로 플러시), 4. 상태와 컴퓨트 분리(사용자별 DataDisk + 공유 읽기 전용 자산, 업그레이드 시 재생성 후 재부착), 5. 분산 시스템 관점의 프로비저닝(Cosmos 조건부 쓰기로 슬롯 확보, 대량 작업 동시 5건 제한)](BRK423-build-ai-native-azure-s-agentic-application-platform/kpmg-sandbox-learnings.jpg)

  <figcaption>▶ 영상 — KPMG 엔지니어링 팀의 ACA Sandboxes 프로덕션 운영 5가지 교훈</figcaption>
</figure>

발표자는 비엔지니어 시각에서 특히 두 가지를 인상 깊은 점으로 짚었습니다. 첫째, "Micro"라는 이름과 달리 각 microVM은 실제 세무 연산과 문서 처리를 감당할 충분한 컴퓨트와 메모리를 제공합니다. 둘째, 에이전트가 선의대로 행동하기를 기대하는 대신 설계 단계부터 격리와 거버넌스가 강제되므로 프로덕션 환경에서도 신뢰할 수 있습니다. 요청 흐름과 이중 볼륨 마운트 구조는 [Architecture](#kpmg-architecture)에서 이어서 정리합니다.

*적용 아이디어* — 금융 · 법률 · 회계 · 컨설팅처럼 고객사 간 데이터 혼입이 절대 허용되지 않거나 멀티테넌트 SaaS에서 테넌트별 에이전트 실행 환경을 분리해야 하는 조직이라면, 공용 멀티테넌트 앱 서버 대신 사용자 × 테넌트 단위 ACA Sandbox와 퍼시스턴트 DataDisk 분리 패턴을 우선 검토할 수 있습니다.

## Session summary

앞선 핵심 4축을 포함해 **Microsoft Foundry** 아래 조합되는 전체 관리형 빌딩 블록 6종과 개발자용 캔버스를 한 표에 정리했습니다. 특히 `Top highlights`에서 자세히 다루지 않은 **Hosted skills in Azure Functions**, **Durable Task Scheduler**, **Azure AI Gateway(GA)**, **Azure App Platform Canvas**의 역할과 동작 방식을 함께 확인할 수 있습니다. 표의 상태는 세션 슬라이드 및 발표 기준이며(최신 제공 범위 · 리전 · 가격 · 제약은 아래 보충 블록 참고), 항목 이름을 누르면 공식 발표 글 또는 Microsoft Learn 문서로 이동합니다.

| 항목 | 상태 | 설명 |
|---|---|---|
| [Azure App Service Builder](https://techcommunity.microsoft.com/blog/AppsonAzureBlog/introducing-azure-app-service-builder-public-preview/4572180) | Public Preview | 개발자와 AI 코딩 에이전트가 협업해 GenAI 웹 앱 · HTTP API를 빌드 · 배포 · 관리하는 신규 App Service 호스팅 옵션입니다. ACA Sandboxes 기반 scale-to-zero와 빠른 반복 배포(1분 미만 목표)를 제공합니다. |
| [Azure Container Apps Sandboxes](https://techcommunity.microsoft.com/blog/appsonazureblog/whats-new-in-azure-container-apps-at-ignite26/4573042) | GA | 비신뢰 코드와 에이전트 도구를 실행하는 하이퍼바이저 격리 microVM 프리미티브입니다. 1초 미만 기동과 유휴 무과금, 장 · 단기 세션 컨텍스트 보존을 지원합니다. |
| [Azure Connector Namespace](https://techcommunity.microsoft.com/blog/integrationsonazureblog/connector-namespace-is-generally-available/4573019) | GA | Logic Apps에서 분리된 1,500개 이상 커넥터를 독립 리소스로 제공합니다. Managed Identity를 붙여 Azure 전역 앱과 MCP 에이전트에서 워크플로 엔진 없이 직접 호출합니다. |
| [Azure AI Gateway](https://techcommunity.microsoft.com/blog/IntegrationsonAzureBlog/azure-ai-gateway-is-now-generally-available-ship-faster-stay-in-control/4572644) | GA | 모델 · 에이전트 · 도구를 단일 경로에서 제어하는 완전 관리형 게이트웨이입니다. 프롬프트 인젝션 · PII 차단 정책, 호출자와 분리된 에이전트 ID 위임, 토큰 소비 가시성과 스로틀링을 제공하며 Foundry 모델 엔드포인트 생성 시 바로 별칭으로 연결할 수 있습니다(세션에서 함께 소개된 내장 Model Router는 공식 발표 기준 Preview — 아래 보충 참고). |
| [Hosted skills in Azure Functions](https://learn.microsoft.com/en-us/azure/azure-functions/functions-hosted-skills) | Public Preview | 로컬에서 작성한 Markdown 기반 스킬 정의를 Azure Functions로 배포해 큐 · 타이머 · 웹훅 · 이메일 같은 트리거와 바인딩으로 실행하는 프로그래밍 모델입니다. 기존 함수 앱에 삽입해 런타임 오류를 모델이 분석하고 정상 복구하도록 맡길 수 있으며, 세션 마무리 슬라이드에는 내구성 있는 LLM 루프 · Hosted Skills 바인딩 · .NET 및 TypeScript 지원이 함께 표기됐습니다(공식 문서 기준 현재 언어 지원 범위는 아래 보충 참고). |
| [Durable Task Scheduler](https://techcommunity.microsoft.com/blog/appsonazureblog/whats-new-in-azure-functions-durable-task-scheduler-durable-agents-disaster-reco/4573351) | 미언급 | 휘발성 클라우드 컴퓨트 환경에서 에이전트 대화 이력과 장기 워크플로 상태를 보존하고 장애 복구 · scale-to-zero 재개 · 사람 승인(human-in-the-loop)을 처리하는 관리형 백엔드입니다. Functions · App Service · Container Apps · AKS 전반에서 지원되며, Hosted Skills의 Markdown 지침을 결정론적 DAG 워크플로로 컴파일해 반복 실행 시 토큰 소모를 줄이는 기능도 소개됐습니다. |
| Azure App Platform Canvas | 미언급 | GitHub Copilot 앱 마켓플레이스에 공개된 시각적 캔버스 확장으로, 채팅 옆에서 결정론적 UI와 백엔드 도구를 호출해 보안 모범 사례가 반영된 앱과 인프라 코드를 생성합니다. 불필요한 프롬프트 턴과 토큰을 줄이면서 실제 소스 코드를 VS Code로 열어 소유 · 수정할 수 있습니다 (영상 24:26). |

!!! supplement "세션 외 보충 · Ignite 2026 공식 블로그 · Microsoft Learn (확인 2026-12-09)"
    - **Azure App Service Builder (Public Preview · 제약)**: [Apps on Azure 블로그](https://techcommunity.microsoft.com/blog/AppsonAzureBlog/introducing-azure-app-service-builder-public-preview/4572180)(2026-11-17), [상세 소개 글](https://builder.appservice.azure.com/blog/posts/introducing-app-service-builder.html), [Learn 시작 가이드](https://learn.microsoft.com/en-us/azure/app-service/app-service-builder-get-started) 기준 초기 Public Preview는 **개발 · 테스트 워크로드 전용**이며 재정적 SLA가 없고 프로덕션 사용은 권장되지 않습니다. 초기 지원 리전은 **West US 2**이며 정적 사이트 · 웹 앱 · HTTP API를 대상으로 무료(서비스 한도 내, 별도 프로비저닝 Azure 리소스 제외) 제공됩니다. 기존 App Service를 대체하지 않으며 Windows · Java나 성숙한 네트워킹이 필요한 프로덕션 워크로드는 기존 App Service를 유지합니다.
    - **Azure Container Apps Sandboxes & Express (GA)**: [Apps on Azure 블로그](https://techcommunity.microsoft.com/blog/appsonazureblog/whats-new-in-azure-container-apps-at-ignite26/4573042)(2026-11-17) 및 [Learn 개요](https://learn.microsoft.com/en-us/azure/container-apps/sandboxes-overview) 기준 Sandboxes는 `apps` · `jobs` · `dynamic sessions`와 나란한 1급 리소스로 GA 출시됐습니다. 수명주기 제어, 메모리 · 디스크 전체 스냅숏 및 1초 미만 일시 중지/재개, 호스트 허용 목록 · 거부 정책 · 자격 증명 주입을 지원하는 egress 프록시, VNet 통합, 퍼시스턴트 볼륨, Python/TypeScript SDK · `aca` CLI · Bicep(Terraform 공급자는 Preview)을 포함하며, 단일 샌드박스 그룹에서 수천 개 동시 버스트가 가능합니다. Sandboxes 위에서 동작하는 **Azure Container Apps Express**도 40개 이상 리전에서 GA 출시됐습니다.
    - **Azure Connector Namespace (GA · 로드맵)**: [Azure Integration Services 블로그](https://techcommunity.microsoft.com/blog/integrationsonazureblog/connector-namespace-is-generally-available/4573019)(2026-11-17) 기준 GA에 MCP 커넥터용 사용자별 On-behalf-of(OBO) 인증, 커스텀 커넥터 · 커스텀 MCP 서버 통합, Polling 트리거, 엔드투엔드 Managed Identity가 포함됐습니다(컨테이너 이미지 기반 Hosted MCP는 Public Preview). **진단 로그 · OpenTelemetry 관측성과 VNet 통합(Inbound Private Link · Outbound VNet)은 아직 미지원으로 후속 로드맵 항목**입니다.
    - **Azure AI Gateway (GA · 가격 · 리전)**: [Azure Integration Services 블로그](https://techcommunity.microsoft.com/blog/IntegrationsonAzureBlog/azure-ai-gateway-is-now-generally-available-ship-faster-stay-in-control/4572644)(2026-11-17, 12-04 갱신) 기준 기존 API Management의 티어에서 **독립 Azure 서비스**로 승격해 17개 리전(Japan East · Southeast Asia 포함, 한국 리전 미포함)에서 GA 출시됐습니다. 구독당 월 10,000건 무료이며, 유료 과금은 2027년 1월 1일부터 시작됩니다(월 1만~1,000만 건 게이트웨이당 월 $500 시간 비례 과금, 초과 시 100만 건당 $20). 다만 Model Router, Private Link(인바운드), VNet 통합(백엔드), Foundry 프롬프트 에이전트 모델 연결, Agent 365 연동 Defender/Purview 오염 도구 차단 기능은 **Preview**입니다.
    - **Azure Functions & Durable Task Scheduler (GA · Public Preview 구분)**: [Apps on Azure 블로그](https://techcommunity.microsoft.com/blog/AppsonAzureBlog/whats-new-in-azure-functions-and-durable-task-scheduler-at-microsoft-ignite-2026/4573933)(2026-11-17) 기준 **GA** 항목은 Azure Functions Managed Connectors(`ConnectorTrigger` Webhook/Polling 및 .NET · Python · Node.js SDK), Durable Extension for Microsoft Agent Framework, DTS Customer-managed keys(Dedicated SKU), DTS Private Endpoints(Consumption · Dedicated SKU)입니다. **Public Preview** 항목은 Python 3.13+용 Hosted Skill 바인딩(`app.hosted_skill`) 및 Agent 바인딩(`app.markdown_agent` — Microsoft Agent Framework 또는 GitHub Copilot SDK), DTS LangGraph 연동, Native Disaster Recovery, Task Queues, Go용 Durable Task SDK입니다. 세션 마무리 슬라이드에는 Hosted Skills 리프레시에 `.NET + TypeScript` 지원이 표기됐으나, 2026-12-09 확인 기준 공식 블로그와 [Microsoft Learn 문서](https://learn.microsoft.com/en-us/azure/azure-functions/functions-hosted-skills)는 Hosted Skills 앱과 Hosted Skill 바인딩을 **Python 3.13+** 기준으로만 안내합니다.

## Architecture

### 1. 엔드투엔드 에이전트 앱 참조 아키텍처

라이브 데모에서 구축한 자동차 딜러십(Auto Dealership) 앱은 앞단의 **App Service Builder**부터 중앙 **AI Gateway**, 격리 실행(**ACA Sandboxes** · **Functions** · **Connectors**), 하단 **Azure SRE Agent**까지 5개 계층과 운영 평면으로 결합한 표준 참조 구조를 보여 줍니다.

<figure markdown="span">

  ![Dealership reference architecture 다이어그램. 1. FRONT END(App Service Builder의 Next.js 웹 driveline-web)에서 2. AGENT(Foundry Hosted Agent 또는 ACA Express의 deal-finder)를 거쳐 3. GATEWAY(AI Gateway — Model Routing, Sandbox Mediation, MCP & Tool Policy, Safety & Telemetry, Workflow & Comms, Zero direct bypass)가 모든 아웃바운드 호출을 중계함. 우측 4. MODELS, SANDBOXES & SKILLS에는 Foundry Models(gpt-5.4·gpt-5-mini), ACA Sandboxes(prequal, 기본 거부 egress·공유 비밀 없음·원본 PII 외부 미유출), Hosted Skills · Functions MCP(inventory-search, trade-in-value, rate-sheet, deal-doc), Durable Workflows & Teams(DTS LoanApprovalOrchestrator 체크포인트 및 사람 승인)가 배치되고, 5. SYSTEMS(Inventory & EPA, Dealer & Lenders, Customer Email)는 Connectors로 연결됨. 하단에는 SRE Agent · Self-Awareness Plane이 전 계층의 OTel 트레이스·지표·평가를 감시함](BRK423-build-ai-native-azure-s-agentic-application-platform/demo-reference-architecture.jpg)

  <figcaption>▶ 영상 — 자동차 딜러십 엔드투엔드 참조 아키텍처: AI Gateway 단일 경유와 하단 SRE Agent 자가 감시 평면</figcaption>
</figure>

- **단일 제어 지점(Zero direct bypass)**: 프론트엔드와 에이전트 호스트가 모델이나 도구를 직접 부르지 않고 모든 아웃바운드 호출을 AI Gateway 한 곳으로 통과시킵니다. 새 도구나 모델을 게이트웨이에 동적으로 추가해도 앞단 앱 코드를 수정하지 않습니다.
- **민감 데이터와 일반 도구의 실행 분리**: 대출 신청서처럼 비신뢰 외부 파일과 개인정보(PII)를 다루는 단계는 기본 거부 egress · secretless 조건의 ACA Sandbox로 격리하고, 재고 조회 · 시세 평가 같은 업무 로직은 Azure Functions Hosted Skills(MCP)로 분리해 결정론적 도구를 호출하게 합니다.
- **장기 승인과 24×7 운영 결합**: 금융 담당자 승인이 필요한 계약 절차는 Durable Task Scheduler(`LoanApprovalOrchestrator`)로 상태를 체크포인트하고, 하단의 Azure SRE Agent 평면은 기술적 장애뿐 아니라 재고 부족 같은 비즈니스 지표까지 함께 감시합니다.

### 2. KPMG 프로덕션 멀티테넌트 격리 아키텍처 {#kpmg-architecture}

KPMG의 Digital Gateway Powered by Claude는 단일 공용 에이전트 서버 대신 사용자 × 고객사별 ACA Sandbox 플릿을 3개 리전에 걸쳐 운영하는 실전 구조를 제시합니다.

<figure markdown="span">

  ![KPMG Digital Gateway Powered by Claude High-level architecture 다이어그램. 좌측 Web app(Digital Gateway UI, 사내 로그인) → Edge gateway(WAF·DDoS·속도 제한) → 읽기 전용 .NET Router(Redis→Cosmos DB 라우트 캐시로 사용자 샌드박스 조회) → ACA SANDBOX PER USER × CLIENT(하드웨어 격리 microVM 내부에 Agent runtime과 /mnt/state 읽기-쓰기 개인 DataDisk, /mnt/system 읽기 전용 사내 거버넌스 스킬·에이전트 마운트) → MCP Gateway layer(세무 앱·세무 엔진·Fabric·SharePoint·SQL·Functions)로 이어짐. 하단에는 Governed network(VNet·Azure Firewall Premium FQDN/IDPS), Provisioning service(모든 쓰기·생성/부팅/노출/라우팅·사용자별 잠금·플릿 일시중지/재개·롤링 업그레이드), Three regions(North Central US, North Europe, Japan East)가 표시됨](BRK423-build-ai-native-azure-s-agentic-application-platform/kpmg-architecture.jpg)

  <figcaption>▶ 영상 — KPMG 프로덕션 고수준 아키텍처: 사용자×고객사별 microVM과 읽기/쓰기 이중 마운트 구조</figcaption>
</figure>

- **읽기/쓰기 경로의 철저한 분리**: 요청을 전달하는 `.NET` Router는 Redis → Cosmos DB 캐시만 읽는 읽기 전용으로 유지하고, 샌드박스 생성 · 부팅 · 사용자별 잠금 · 일시 중지/재개 · 롤링 업그레이드 같은 모든 쓰기 제어는 별도의 Provisioning Service가 전담합니다.
- **이중 볼륨 마운트를 통한 거버넌스 강제**: microVM 안의 `/mnt/state`는 사용자별 DataDisk(읽기 · 쓰기)로 세션 · 개인 스킬 · 작업 파일을 보관하고, `/mnt/system`은 읽기 전용으로 마운트해 중앙 GenAI 리더십 팀이 사내 거버넌스 스킬과 지침을 실시간 배포하되 누구도 변조할 수 없게 막습니다.
- **VNet 기반 중앙 네트워크 통제**: 모든 샌드박스 그룹을 위임된 서브넷에 묶어 아웃바운드 트래픽이 예외 없이 Azure Firewall Premium(FQDN 정책 · 웹 카테고리 · IDPS)을 거치게 구성했고, 단일 컨트롤 플레인 아래 3개 리전(`North Central US` · `North Europe` · `Japan East`)으로 글로벌 배포를 확장했습니다.

## Demo highlights

라이브 데모는 **만들고(Builder + Canvas) → 격리 · 차단하고(ACA Sandbox + AI Gateway) → 자율 감시 · 승인하는(Azure SRE Agent)** 순서로 네 가지 재사용 패턴을 검증했습니다.

| 패턴 | 구성 | 쓸 곳 |
|---|---|---|
| 프론트엔드 + 게이트웨이 결합 | App Service Builder + AI Gateway + Azure App Platform Canvas | 웹 UI와 백엔드 도구 · 모델을 느슨하게 결합해 프론트엔드 재배포 없이 도구와 모델 별칭을 교체할 때 |
| 비신뢰 문서 처리 격리 및 무단 egress 차단 | ACA Sandboxes + 기본 거부 egress 프록시 + Secretless microVM | 외부 업로드 문서나 에이전트 생성 코드를 실행하면서 데이터 반출과 Managed Identity 토큰 탈취를 인프라 차원에서 차단할 때 |
| 샌드박스 PII 정제 + 게이트웨이 프롬프트 방어 | ACA Sandboxes + AI Gateway Prompt Shields | 문서 안의 개인정보(SSN · 카드 · 이메일 등)는 샌드박스에서 먼저 가리고, 숨어 있는 jailbreak 프롬프트는 모델 도달 전 게이트웨이에서 막을 때 |
| 자율 운영 감시 + 사람 승인 루프 | Azure SRE Agent + Durable Workflows | 기술 지표와 비즈니스 지표(재고 임계치 등)를 상시 감시하되 발주 · 비용 집행 전에는 반드시 담당자 승인을 거치도록 설계할 때 |

### 패턴 검증 1 — App Service Builder와 Azure App Platform Canvas로 앱 · 게이트웨이 결합

<figure markdown="span">

  ![GitHub Copilot 앱의 Azure App Platform Canvas에서 Create a new app 템플릿을 고르는 화면. 좌측에 Sandboxes & AI Gateway Starter, Sandboxes Minimal Starter, App Service Builder - Vite Starter와 선택된 App Service Builder - Agent & AI Gateway(Python FastAPI + Microsoft Agent Framework)가 나열되고, 우측 Starter architecture에 Web & Agent Experience(App Service Builder · FastAPI + Agent Framework · Streaming chat)가 Gateway · AI Gateway(Governed Model Routing · OpenAI Responses API · Central auth)로 연결되는 구조가 표시됨](BRK423-build-ai-native-azure-s-agentic-application-platform/demo-builder-canvas.jpg)

  <figcaption>▶ 영상 — Azure App Platform Canvas에서 App Service Builder와 AI Gateway 스타터를 선택해 앱·인프라 골격 생성</figcaption>
</figure>

GitHub Copilot 채팅만으로 인프라 코드를 매번 시행착오하며 생성하는 대신, 결정론적 UI와 검증된 템플릿을 제공하는 Azure App Platform Canvas로 **App Service Builder + AI Gateway** 조합을 바로 조립하는 장면입니다. 스타터를 고르고 앱 요구사항만 입력하면 토큰이나 하드코딩된 비밀 없이 Managed Identity와 게이트웨이 라우팅이 반영된 실제 소스 코드가 생성됩니다. 생성 직후 로컬 실행과 VS Code 편집은 물론 ZIP deploy · 포털 로그 및 스케일링 관측까지 한 흐름으로 이어집니다.

### 패턴 검증 2 — ACA Sandbox 무단 egress 차단과 Secretless 확인

<figure markdown="span">

  ![Azure App Platform Canvas에서 Loan Document Redaction 실행이 정책으로 차단된 화면. Document tool / sandbox 단계가 Rejected · unauthorized-egress(HTTP STATUS 422)로 중단됐고, PLATFORM MANAGED IDENTITY 항목에 Token probe HTTP 401(safe: no sandbox group identity)이 표시되며 우측 로그에 verdict=rejected reason=unauthorized-egress 후 일회용 microVM이 즉시 파기된 기록이 남음](BRK423-build-ai-native-azure-s-agentic-application-platform/demo-egress-blocked.jpg)

  <figcaption>▶ 영상 — ACA Sandbox의 무단 아웃바운드(egress) 차단과 microVM 내 Managed Identity 토큰 발급 불가 검증</figcaption>
</figure>

외부 대출 문서를 처리하는 도구가 허용되지 않은 외부 엔드포인트로 데이터를 내보내려 할 때, 애플리케이션 코드가 아니라 샌드박스 경계의 egress 프록시가 요청을 즉시 중단하는지 검증하는 장면입니다. 화면 중앙의 `PLATFORM MANAGED IDENTITY` 점검 결과에서 `Token probe HTTP 401 (safe: no sandbox group identity)`이 확인되어, 악성 코드가 microVM 내부에서 Managed Identity 엔드포인트를 호출해 토큰을 발급받으려 해도 원천 차단됨을 보여 줍니다. 우측 로그에서는 `status=422` · `reason=unauthorized-egress` 판정 직후 일회용 microVM이 즉시 파기되어 후속 에이전트 단계로 비신뢰 데이터가 넘어가지 않도록 막습니다.

### 패턴 검증 3 — 샌드박스 PII 정제와 AI Gateway jailbreak 다층 방어

<figure markdown="span">

  ![Azure App Platform Canvas에서 jailbreak 프롬프트가 포함된 대출 문서를 테스트한 화면. Document tool / sandbox 단계는 Approved and sanitized(Succeeded)로 이메일·결제카드·전화번호·SSN 각 1건을 마스킹한 뒤 microVM을 파기했으나, 이어진 AI Gateway 모델 호출에서 status=400 reason=gateway-jailbreak-filtered로 전체 실행이 차단됨](BRK423-build-ai-native-azure-s-agentic-application-platform/demo-jailbreak-blocked.jpg)

  <figcaption>▶ 영상 — 샌드박스 PII 마스킹 통과 후 AI Gateway가 문서 내 jailbreak 시도를 HTTP 400으로 차단</figcaption>
</figure>

샌드박스 격리만으로는 막을 수 없는 문서 내 간접 프롬프트 인젝션(jailbreak) 공격을 AI Gateway와 결합해 다층 방어하는 설정을 보여 주는 장면입니다. 1차로 ACA Sandbox가 문서의 개인정보(`email` · `paymentCard` · `phone` · `ssn` 각 1건)를 마스킹한 뒤 일회용 microVM을 정리하고, 정제된 텍스트가 모델로 전달되기 직전 AI Gateway의 안전성 정책이 jailbreak 시도를 탐지해 차단합니다. 발표자는 구두로 "429 오류"라고 말했으나 실제 실행 로그 기준 반환 코드는 `status=400` · `reason=gateway-jailbreak-filtered`입니다.

### 패턴 검증 4 — Azure SRE Agent의 비즈니스 지표 감시와 사람 승인 대기

<figure markdown="span">

  ![Azure SRE Agent의 Contoso Auto Dealership Inventory Health Check 실행 기록. sre-dealership-agent가 start_inventory_replenishment_workflow 도구를 호출하며 3열 EV 재고 2/4(부족 2), 하이브리드 3/5(부족 2), 전체 재고 25/28 확인 결과에 따라 총 166,400달러 규모 4대 도매 발주를 준비하되, 명시적 관리자 승인을 위해 ReplenishmentApprovalDecision 단계에서 일시 중지하고 승인 전 확정하지 말라고 기록함](BRK423-build-ai-native-azure-s-agentic-application-platform/demo-sre-inventory-alert.jpg)

  <figcaption>▶ 영상 — Azure SRE Agent가 재고 부족을 감지해 발주 워크플로를 준비하고 관리자 승인 단계에서 일시 중지</figcaption>
</figure>

대화형 프론트엔드를 넘어 24시간 자율 동작하는 운영 에이전트가 앱 가용성뿐 아니라 비즈니스 임계치(차종별 최소 재고 미달)까지 함께 감시하도록 구성한 사례입니다. `sre-dealership-agent`가 실시간 재고 점검 후 부족분 4대(총 $166,400 규모)의 보충 발주 워크플로(`start_inventory_replenishment_workflow`)를 자동 기안하지만, 실제 도매 배정이나 재고 확정은 수행하지 않고 `ReplenishmentApprovalDecision` 지점에서 멈춰 사람 관리자의 명시적 승인을 기다립니다. 자율 감시와 비용 · 업무 영향이 큰 조치의 실행 권한 경계를 어떻게 나누는지 명확히 보여 줍니다.

## Caveats & open questions

- **App Service Builder 프로덕션 전환 일정 및 기능 패리티**: 세션에서는 Public Preview 출시와 코드 중심 빠른 배포 경험을 소개했으나, GA 시점과 기존 App Service 기능(고급 네트워킹 · 다양한 런타임 등)과의 패리티 범위는 제시되지 않았습니다.
- **ACA Sandboxes의 스토리지 · 네트워크 포함 총비용 구조**: 유휴 시 컴퓨트 비용이 `$0`이라는 점은 강조됐으나, KPMG 사례처럼 사용자별 퍼시스턴트 DataDisk · 스냅숏 · Azure Firewall Premium을 함께 운영할 때의 전체 비용 비중은 워크로드별 확인이 필요합니다.
- **리전별 가용성 및 한국 리전 지원 범위**: KPMG는 `North Central US` · `North Europe` · `Japan East` 3개 리전 구성을 공개했으나, 세션에서 6개 빌딩 블록 각각의 전체 지원 리전과 한국 리전 가용 일정은 다루지 않았습니다(현재 공식 발표 기준 리전 · 제약은 `Session summary`의 보충 블록 참고).
- **Azure App Platform Canvas의 배포 범위와 지원 환경**: 발표 직전 마켓플레이스 공개 사실과 GitHub Copilot 앱 내 사용 장면만 소개됐으며, 정식 지원 호스트 범위와 엔터프라이즈 배포 정책은 추가 확인이 필요합니다.

## Resources

- 🎥 Session: https://ignite.microsoft.com/en-US/sessions/BRK423
- ▶️ Video: https://medius.microsoft.com/Embed/video-nc/f34f767f-e1de-40df-b136-1ca9ee519f59
- 📰 [What's new in Azure Container Apps at Ignite'26](https://techcommunity.microsoft.com/blog/appsonazureblog/whats-new-in-azure-container-apps-at-ignite26/4573042) · 📘 [ACA Sandboxes overview](https://learn.microsoft.com/en-us/azure/container-apps/sandboxes-overview)
- 📰 [Azure AI Gateway is now generally available: Ship faster, stay in control](https://techcommunity.microsoft.com/blog/IntegrationsonAzureBlog/azure-ai-gateway-is-now-generally-available-ship-faster-stay-in-control/4572644)
- 📰 [Connector Namespace is generally available](https://techcommunity.microsoft.com/blog/integrationsonazureblog/connector-namespace-is-generally-available/4573019) · 📘 [Create a connector namespace](https://learn.microsoft.com/en-us/azure/connector-namespace/create-connector-namespace)
- 📰 [What's new in Azure Functions and Durable Task Scheduler at Microsoft Ignite 2026](https://techcommunity.microsoft.com/blog/AppsonAzureBlog/whats-new-in-azure-functions-and-durable-task-scheduler-at-microsoft-ignite-2026/4573933) · 📰 [Durable Task Scheduler Ignite 2026 updates](https://techcommunity.microsoft.com/blog/appsonazureblog/whats-new-in-azure-functions-durable-task-scheduler-durable-agents-disaster-reco/4573351) · 📘 [Azure Functions Hosted Skills](https://learn.microsoft.com/en-us/azure/azure-functions/functions-hosted-skills)
- 📰 [Introducing Azure App Service Builder (Public Preview)](https://techcommunity.microsoft.com/blog/AppsonAzureBlog/introducing-azure-app-service-builder-public-preview/4572180) · 📰 [App Service Builder 상세 소개](https://builder.appservice.azure.com/blog/posts/introducing-app-service-builder.html) · 📘 [Get started with App Service Builder](https://learn.microsoft.com/en-us/azure/app-service/app-service-builder-get-started)

## Related sessions

- [BRK420 — Deploy and run Microsoft Foundry models and agents on AKS](BRK420-deploy-run-microsoft-foundry-models-agents-aks.md) — 관리형 PaaS 대신 고객 소유 AKS 클러스터와 온프레미스 엣지에서 모델 · 에이전트를 직접 통제하는 대응 경로
- [BRK417 — Scale operations, not toil, with your AI SRE teammate](BRK417-scale-operations-not-toil-ai-sre-teammate.md) — 이 세션에서 인프라 원칙의 출발점으로 소개된 Azure SRE Agent의 운영 모드 · 승인 경계 · 고객 사례 심화
- [BRK284 — Production-ready Microsoft Foundry agents with Azure AI Landing Zones](BRK284-production-ready-microsoft-foundry-agents-azure-ai-landing.md) — Foundry 에이전트를 엔터프라이즈 네트워크 · 보안 · 거버넌스 경계 안에 배치하는 랜딩 존 기준
- [BRK243 — How much should you own? Choosing the right agent architecture](BRK243-how-much-should-you-own-choosing-right-agent.md) — 완전 관리형부터 자체 호스팅까지 에이전트 아키텍처 소유 범위 선택 기준
- [BRK448 — Run secure agent loops in production with isolated sandboxes at scale](https://ignite.microsoft.com/en-US/sessions/BRK448) — 세션 중 예고된 격리 샌드박스 대규모 프로덕션 운영 심화 세션
- [BRK425 — Secure and manage AI workloads at enterprise scale with AI Gateway](https://ignite.microsoft.com/en-US/sessions/BRK425) — 이번에 GA 출시된 Azure AI Gateway의 엔터프라이즈 정책 · 거버넌스 심화 세션
- [THR901 — The agentic path from legacy apps to AI-native on Azure Container Apps](https://ignite.microsoft.com/en-US/sessions/THR901) — 기존 레거시 앱을 Azure Container Apps 기반 AI 네이티브 앱으로 전환하는 실전 경로

