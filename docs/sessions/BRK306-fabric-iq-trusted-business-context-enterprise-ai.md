---
session_code: "BRK306"
title: "Fabric IQ: Trusted business context for enterprise AI"
session_type: "Breakout"
topics: ["Microsoft IQ"]
catalog_tags: []
level: 200
speakers: ["Bogdan Crivat", "Chafia Aouissi", "Sara Vredevoogd", "Hiroaki Kimura"]
session_url: "https://ignite.microsoft.com/en-US/sessions/BRK306"
video_url: "https://medius.microsoft.com/Embed/video-nc/51a2ee7e-cb8c-4710-a7cd-24aeccd14e6d"
source_basis: ["catalog", "video", "transcript", "slides"]
description: "Power BI 시맨틱 모델과 Fabric IQ 온톨로지, OptiGuide로 에이전트에 신뢰할 업무 컨텍스트를 연결하는 구조와 Toyota 사례를 정리합니다."
tags: ["fabric-iq", "ontology", "semantic-model", "data-agent", "grounding", "optiguide"]
status: "review"
last_updated: 2026-12-06
---

<!-- 범위: AI Apps 개발자·아키텍트 관점에서 에이전트용 업무 컨텍스트 전반(Microsoft IQ 4축, Power BI Semantic Model·에코시스템 확장, Fabric IQ Ontology·거버넌스·공유, McKinsey·Toyota 사례 및 아키텍처, Project OptiGuide)을 다루되 A·B(시맨틱 모델·온톨로지)를 중점적으로, C·D·E도 빠짐없이 정리하며 Ignite 2026 공식 블로그·Microsoft Learn 현재 상태를 supplement로 보충 / 제외: OneLake·Fabric 분석 엔진(Spark·Warehouse) 일반 소개와 FabCon 행사 안내 최소화 / 구성: 기능 흐름 + 아키텍처 중심 Breakout (흐름 표 + 사례·아키텍처 + 데모 패턴) -->

# [BRK306] Fabric IQ: Trusted business context for enterprise AI

`Breakout` · `L200` · Microsoft IQ · 45 min · Speakers: Bogdan Crivat, Chafia Aouissi, Sara Vredevoogd, Hiroaki Kimura
{ .dg-factsheet }

Microsoft Fabric 조직을 이끄는 Corporate Vice President Bogdan Crivat과 Fabric IQ Group Product Manager Chafia Aouissi가 에이전트용 업무 컨텍스트 구성을 소개했고, Toyota Motor Corporation의 Project General Manager Hiroaki Kimura가 차량 내 AI 에이전트 적용 사례를 발표했습니다.

## TL;DR

> **에이전트가 조직의 핵심 인력처럼 신뢰할 판단을 내리려면 데이터 접근만으로는 부족하며, 기존 BI 지표와 실시간 운영 의미·규칙을 하나의 계층으로 묶어 공유해야 합니다.** Fabric IQ는 OneLake 위에 이미 검증된 Power BI 시맨틱 모델(GA)과 운영 지능을 담는 온톨로지(Public Preview), 수리 최적화 도구 OptiGuide(Private Preview)를 얹어 Copilot과 외부 에이전트 어디서나 같은 업무 정의로 추론하게 합니다.

<figure markdown="span">

  ![Agent Experience(Microsoft Copilot Chat, Copilot Cowork, GitHub Copilot 등) 아래에 Fabric IQ Skills + Tools가 놓이고, 그 아래 Operational Intelligence(Ontologies), Business Intelligence(Power BI semantic models), Unified Data(OneLake)가 3계층으로 연결된 구조입니다.](BRK306-fabric-iq-trusted-business-context-enterprise-ai/fabric-iq-stack.png)

  <figcaption>슬라이드 #26 — Fabric IQ: Tools and skills powering agents</figcaption>
</figure>

**세션 다시 보기**: [온디맨드 영상과 영어 자막](https://medius.microsoft.com/Embed/video-nc/51a2ee7e-cb8c-4710-a7cd-24aeccd14e6d) · [공식 발표 슬라이드](https://medius.microsoft.com/video/asset/PPT/51a2ee7e-cb8c-4710-a7cd-24aeccd14e6d)

## Why it matters

**테이블 이름과 컬럼 설명만으로는 에이전트가 회사가 실제로 일하는 방식을 알 수 없습니다.** 기업은 고객·제품·공급업체·재고·배송이 실시간으로 얽혀 돌아가는 연결 시스템입니다. 모델 성능이 매주 높아져도 에이전트가 지표 정의나 운영 제약조건을 스스로 추측해야 한다면 일관된 의사결정을 맡기기 어렵습니다.

<figure markdown="span">

  ![Microsoft IQ가 Work IQ(협업과 워크플로), Foundry IQ(정책과 공식 문서), Web IQ(웹과 실세계 정보), Fabric IQ(비즈니스 엔티티와 시스템 오브 레코드, 상태와 액션) 네 축으로 엔터프라이즈 AI 컨텍스트를 통합하는 그림입니다.](BRK306-fabric-iq-trusted-business-context-enterprise-ai/microsoft-iq-pillars.png)

  <figcaption>슬라이드 #6 — Microsoft IQ: Unified context and intelligence for enterprise AI</figcaption>
</figure>

Microsoft는 사람이 쓰는 Copilot과 에이전트를 관리하는 Agent 365 사이에 **Microsoft IQ** 컨텍스트 계층을 둡니다. 이 가운데 **Fabric IQ**는 비즈니스의 현재 상태와 운영 규칙을 맡으며, 바닥에는 Azure·AWS·GCP·Snowflake·Databricks·SAP·Salesforce·Dataverse 등의 데이터를 복사 없이 연결하는 OneLake(Shortcuts · 무료 Mirroring · 스토리지 레벨 보안)가 자리합니다.

- **기존 BI 투자의 즉각 재사용**: 전 세계 2,200만 개 이상의 Power BI 시맨틱 모델(정기 사용자 3,500만 명 이상)에는 이미 검증된 비즈니스 지표·계층·보안 권한이 들어 있습니다. 별도 에이전트용 스택을 중복 구축하지 않고 같은 정의를 그대로 연결할 수 있습니다.
- **지표에서 운영 지능으로 확장**: 시맨틱 모델이 "얼마나 자주·얼마나 남았는가"를 말해 준다면, 온톨로지는 실시간 스트림과 업무 규칙·제약을 더해 "왜 이런 일이 생겼고 지금 무엇을 우선해야 하는가"까지 판단하게 합니다.

## Customer scenarios

### Toyota — "아무도 적어 두지 않은 컨텍스트"를 학습하는 차량 내 AI 에이전트

Toyota Motor Corporation은 운전 중 음성으로 소통하는 차량 내 AI 에이전트에 Fabric IQ 온톨로지를 적용한 데모를 공개했습니다. 여름철 운전자가 "It's hot"이라고 말하면 기존 에이전트는 실내 온도를 22°C로 낮추자고 제안하지만, 어떤 운전자는 24°C를 유지한 채 팬 속도만 2에서 4로 올립니다. 다른 날에는 통풍 시트나 창문·선셰이드를 원할 수도 있습니다. 차량은 운전자가 무엇을 조작했는지는 알지만 그 이유는 알지 못하며, 운전 중 어긋난 제안이 반복되면 운전자의 주의가 분산되고 안심감(peace of mind)이 떨어집니다.

Toyota는 이 문제를 해결하기 위해 운전자의 수정을 실패가 아닌 학습 신호로 다루는 4단계 루프(**Correct → Discover → Approve → Next drive**)를 설계했습니다. 한 번의 주행에서 발화("It's hot")·상황(강한 햇볕, 더운 실내)·에이전트 제안(22°C 하향)·실제 조작(24°C 유지, 팬 2→4) 네 가지를 하나의 경험으로 묶어 기록한 뒤, 다수 주행 데이터를 분석해 "강한 햇볕 아래에서는 온도 하향보다 팬 증속을 우선한다" 같은 후보 패턴을 찾습니다.

<figure markdown="span">

  ![Raw RAG, 모델 재학습·프롬프트 추가, 앱별 하드코딩 규칙, BI 시맨틱 모델 단독 방식의 한계를 Fabric IQ 온톨로지와 비교한 표입니다. 오른쪽 아래에 데모 설계 범위인 66개 엔티티 유형과 77개 관계가 표시되어 있습니다.](BRK306-fabric-iq-trusted-business-context-enterprise-ai/toyota-why-ontology.png)

  <figcaption>슬라이드 #46 — Toyota: Why ontologies in Fabric IQ</figcaption>
</figure>

이 후보를 프롬프트에 넣지 않고 온톨로지에 저장하는 핵심 이유는 변경 추적과 승인, 롤백 때문입니다. Fabric의 Ontology Agent가 Plan 모드로 변경안을 작성하면 엔지니어가 검토·승인한 뒤 버전(v1.3)으로 반영합니다. 다음 주행에서는 강한 햇볕 아래 같은 발화에 24°C 유지와 팬 증속을 먼저 제안해 첫 번째 시도에서 수락되었고(2회 상호작용 → 1회), 운전자가 이유를 물으면 온톨로지 규칙·일조 조건·운전자 이력을 근거로 설명했습니다.

- **프라이버시 분리 원칙**: "Patterns, not people" 기준에 따라 다수 주행에서 검증된 보편 패턴만 공유 온톨로지에 올리고, 개별 운전자의 선호 이력은 운전자별로 분리해 공유 온톨로지에 넣지 않습니다. 덕분에 운전자가 늘어도 공유 온톨로지 크기는 작게 유지됩니다.
- **단계적 확장과 실무 조언**: Toyota는 실수 비용이 낮은 공조 제어에서 먼저 학습 루프를 검증했고, 다음 단계로 운전자 보조(driver assistance)처럼 오판 비용이 큰 영역으로 넓힐 계획입니다. 현업 적용을 위한 세 가지 조언으로 ① 전체 모델이 아닌 한 가지 케이스부터 시작할 것, ② 모든 규칙을 처음부터 다 적으려 하지 말고 학습 루프를 만들 것, ③ 개인이 아닌 공통 의미를 공유할 것을 제시했습니다.

### McKinsey — EcliptOS 플랫폼의 산업 전문성 코드화

컨설팅 기업 McKinsey의 자체 플랫폼인 **EcliptOS**는 Microsoft Fabric IQ와 Microsoft Foundry IQ를 함께 사용해 비즈니스 데이터와 기업 지식을 연결합니다. 여기에 McKinsey가 축적한 산업 전문성을 온톨로지 안의 **impact recipes**로 코드화해 비즈니스 컨텍스트를 지속적인 성과로 전환하는 데 활용하고 있습니다. (슬라이드 #34)

- **적용 아이디어**: AI Apps 팀이라면 이미 운영 중인 Power BI 시맨틱 모델을 Fabric IQ MCP로 에이전트에 먼저 연결해 신뢰할 지표 질의를 확보하고, 실시간 운영 시그널·승인 가능한 업무 규칙·프라이버시 분리가 필요한 핵심 시나리오 하나를 골라 온톨로지 학습 루프를 덧붙이는 단계적 접근이 현실적입니다.

## Session summary

Fabric IQ는 기존 Power BI 시맨틱 모델을 외부 AI 도구와 에이전트 생태계로 열어 주는 축과, 실시간 운영 데이터·업무 규칙·그래프·최적화를 통합하는 온톨로지 축으로 함께 확장됩니다.

<figure markdown="span">

  ![Tables and streams 및 Operational systems의 실시간 데이터가 Ontology 계층으로 통합되어 Agents와 Teams에 공유되는 구조와, 모델링·공유·거버넌스·확장의 4대 역량을 보여 주는 슬라이드입니다.](BRK306-fabric-iq-trusted-business-context-enterprise-ai/ontologies-fabric-iq.png)

  <figcaption>▶ 영상 — Ontologies in Fabric IQ</figcaption>
</figure>

| 항목 | 상태 | 설명 |
| --- | --- | --- |
| [Fabric IQ with Power BI](https://learn.microsoft.com/en-us/fabric/iq/connectors/overview) | GA | 기존 Power BI 시맨틱 모델의 지표·정의·보안 권한을 중복 구축 없이 Copilot Chat, Copilot Cowork 플러그인, Fabric IQ MCP server, Data agents에 바로 연결합니다. Microsoft Copilot Chat에서 Power BI 데이터에 질의할 때 드는 토큰은 라이선스에 포함되어 추가 비용이 없습니다. |
| [Fabric IQ in Excel](https://aka.ms/FabricIQ-Ignite26) | Announcing | 재무·현업 사용자가 별도 보고서를 열지 않고 Excel 워크북 안에서 데이터 질문을 던져 근거 있는 답을 얻습니다. 필드 이름을 직접 지정하지 않아도 시맨틱 모델에 연결된 피벗 테이블을 만들 수 있습니다. |
| [Fabric IQ plugin in ChatGPT · Claude](https://aka.ms/FabricIQ-Ignite26) | Preview | Power BI 보고서를 열지 않고도 ChatGPT와 Claude에서 조직의 검증된 시맨틱 모델·측정값·비즈니스 로직에 기반해 바로 질의합니다. 세션에서는 ChatGPT 연동 발표와 함께 Claude 지원도 곧 이어진다고 소개했습니다. |
| [Semantic Views (Apache Ossie)](https://learn.microsoft.com/en-us/fabric/fundamentals/semantic-views-overview) | Preview | Snowflake와 협력하는 오픈 시맨틱 표준 Apache Ossie(incubating)를 통해 비즈니스 지표를 개방형 파일로 분리해 재사용합니다. Snowflake Semantic View와 Power BI 시맨틱 모델 간 양방향 변환을 지원해 특정 플랫폼에 종속되지 않고 일관된 답을 얻습니다. |
| [Ontologies in Fabric IQ](https://learn.microsoft.com/en-us/fabric/iq/ontology/overview) | Public Preview | 엔티티·관계·지표·자연어 비즈니스 규칙을 한 모델에 담고, Power BI 시맨틱 모델(Import·DirectQuery·DirectLake, DAX measure 포함)과 Lakehouse·Warehouse·SQL DB·Shortcuts·Mirroring을 데이터 복사 없이 바인딩합니다. AI 초안 생성, 선택적 Graph 분석(multi-hop·최단 경로), Namespace·상속, 내장 버전 관리·롤백, Git·CI/CD, RDF import/export(추후 Ossie)를 제공하며 세션에서 곧 GA 예정임을 밝혔습니다. |
| IQ sharing for ontologies | Public Preview | 조직 내 팀은 물론 고객·파트너와 크로스 테넌트로 거버넌스된 데이터·에이전트 지침·온톨로지를 직접 공유합니다. 받는 쪽은 정의를 다시 만들지 않고 Fabric IQ에서 바로 활용할 수 있으며, OneLake 카탈로그에서 ISV 온톨로지도 탐색할 수 있습니다. (슬라이드 #41) |
| Fabric IQ Ontology in Copilot Chat | Private Preview | Copilot Chat이 Power BI 시맨틱 모델에 더해 온톨로지의 실시간 운영 텔레메트리와 자연어 비즈니스 규칙을 함께 추론합니다. 같은 공급망 리스크 질문이라도 재고 수치뿐 아니라 지연·온도 위반 규칙까지 교차 판단합니다. (슬라이드 #32 · #33) |
| Project "OptiGuide" | Private Preview | Fabric Data Agent에 추가되는 수리 최적화 및 What-if 분석 도구입니다. 자연어 질문을 온톨로지 관계 기반의 수학적 최적화 계획으로 자동 구성하고, 검토·승인 뒤 최적해와 시나리오별 변동 이유를 설명합니다. (슬라이드 #64 · #66) |

!!! supplement "세션 외 보충 · Microsoft Learn · Ignite 2026 공식 블로그 (확인 2026-12-06)"
    - **[Fabric IQ MCP server](https://learn.microsoft.com/en-us/fabric/iq/connectors/fabric-iq-mcp) (GA)**: Power BI 리포트·시맨틱 모델 메타데이터 탐색과 DAX 실행을 지원하는 읽기 전용 원격 MCP 서버입니다. 2026-12-06 기준 Power BI 대시보드·페이지 매김 리포트(RDL)·앱과 Fabric 온톨로지·Data Agent는 지원하지 않으며, 모든 Fabric 워크로드를 지원하는 테넌트 홈 리전이 필요합니다.
    - **[Fabric Data Agent](https://learn.microsoft.com/en-us/fabric/data-science/concept-data-agent) (GA)**: 유료 F2 이상 Fabric 용량(또는 P1+)이 필요하며, Lakehouse·Warehouse·KQL(Eventhouse)·Power BI 시맨틱 모델·온톨로지·Microsoft Graph 중 최대 5개 데이터 소스를 읽기 전용으로 연결합니다.
    - **[Ontologies in Fabric IQ](https://learn.microsoft.com/en-us/fabric/iq/ontology/overview) (Preview)**: 2026-12-06 기준 Preview 상태이며, 구버전 온톨로지 경험은 2027-01-31 종료 예정입니다. [Graph 구체화](https://learn.microsoft.com/en-us/fabric/iq/ontology/how-to-use-ontology-graph)는 모든 온톨로지에 자동 생성되지 않고 다중 홉 탐색이 필요한 엔티티만 선택(opt-in)해 실행합니다.
    - **[Semantic Views](https://learn.microsoft.com/en-us/fabric/fundamentals/semantic-views-overview) (Preview)**: Lakehouse의 `Context/Semantic Views/`에 Apache Ossie 기반 YAML을 두고 게시하면 읽기 전용 Direct Lake 시맨틱 모델을 생성합니다. 2026-12-06 기준 Lakehouse에서만 생성할 수 있고 게시 지표는 DAX가 필요하며, Git·배포 파이프라인 CI/CD, 워크스페이스 Private Link, Semantic View 기반 모델에서의 온톨로지 생성은 지원하지 않습니다.
    - **[Ignite 2026 공식 Fabric IQ 블로그](https://aka.ms/FabricIQ-Ignite26) (2026-11-17) · [Book of News 2026](https://news.microsoft.com/events/ignite/2026/book-of-news/)**: ChatGPT·Claude용 Fabric IQ 플러그인과 IQ sharing의 온톨로지 지원은 블로그에서 프리뷰 예정(coming soon to preview)으로 안내하고 있습니다.

## Architecture

### 한 번 정의해 모든 에이전트에서 재사용하는 소비 구조

Fabric IQ는 하단의 **Data Agent**, **Semantic Model**, **Ontology**를 **Fabric IQ Tools and Skills** 계층으로 감싸, Copilot Chat·Copilot Cowork·GitHub Copilot·MCP 클라이언트·Microsoft Foundry·Copilot Studio 등 어느 소비자에서도 동일한 업무 컨텍스트를 재사용하게 합니다. (슬라이드 #63) 데이터는 OneLake의 단일 사본 위에 머물며 스토리지 레벨 보안 규칙이 엔진 전반에 일관되게 적용됩니다.

### Toyota의 Fabric + Foundry 폐루프 학습 아키텍처

Toyota 사례는 Fabric IQ가 분석 플랫폼을 넘어 **Microsoft Foundry 에이전트와 결합해 지속 개선 루프를 이루는 구조**를 구체적으로 보여 줍니다.

<figure markdown="span">

  ![Toyota 차량 데이터(CAN 신호, 음성 발화, 날씨·일조)가 OneLake 기반 Microsoft Fabric(Eventstream, Eventhouse, SQL DB, Lakehouse, Notebook, Data Agent, Ontology in Fabric IQ, Ontology Agent)을 거쳐 Microsoft Foundry(Agent Service, Models, Evaluations)와 차량 내 Toyota AI Agent로 이어지고, 운전자의 수락·수정 피드백이 다시 Fabric으로 돌아오는 순환 아키텍처입니다.](BRK306-fabric-iq-trusted-business-context-enterprise-ai/toyota-fabric-loop-architecture.png)

  <figcaption>▶ 영상 — Toyota: One loop, built on Fabric.</figcaption>
</figure>

- **역할 분담**: Microsoft Foundry(`BRK240`)가 EvalOps와 추적으로 "에이전트 동작이 올바른가"를 검증한다면, Fabric IQ는 "이 사람에게 무엇이 맞는가"를 주행 데이터에서 학습해 버전 관리된 의미로 공급합니다.
- **데모 구현과 다음 단계**: 데모 환경에서도 실제 프로덕션 신호 정의를 그대로 사용했고, 전체 설계 범위(66개 엔티티·77개 관계) 중 시연용으로 9개 엔티티를 우선 구성했습니다. Foundry Agent Service가 온톨로지를 직접 읽도록 연결하고 전체 루프를 실제 프로덕션으로 옮기는 작업이 다음 단계입니다.

## Demo highlights

| 패턴 | 구성 | 쓸 곳 |
| --- | --- | --- |
| **BI 지표 → 운영 온톨로지 단계적 확장** | Power BI Semantic Model + 실시간 냉동고 텔레메트리 + 자연어 업무 규칙 + Copilot Chat | 기존 KPI 질의에 실시간 현장 예외·지연 규칙을 결합해 우선순위 판단이 필요할 때 |
| **AI 기반 온톨로지 부트스트랩 & 거버넌스** | 비정형 문서·워크스페이스 자산 → AI 초안 + 다중 소스 0-copy 바인딩 + Namespace·상속·버전 관리 | 빈 화면에서 온톨로지를 시작하는 비용을 줄이고 여러 부서가 공통 개념을 확장할 때 |
| **Plan 모드 승인 기반 학습 루프** | 수정 신호 축적 → Notebook 후보 도출 → Ontology Agent(Plan mode) → 엔지니어 승인·버전 배포 | 프롬프트 하드코딩 대신 감사·롤백 가능한 방식으로 현장 암묵지를 에이전트에 반영할 때 |
| **자연어 수리 최적화 & What-if 검증** | Fabric Data Agent + Retail Ontology + Project "OptiGuide" → M365 배포 | 다중 제약조건(콜드체인·배송 기한·운송사 수)을 만족하는 최적안 도출과 가중치 민감도 검증이 필요할 때 |

### BI 지표에서 실시간 운영 판단으로: 식료품 콜드체인 데모

첫 번째 데모에서는 식료품 체인 운영 관리자가 Power BI 시맨틱 모델만 연결된 Copilot Chat에 매장별 진열 가용성(on-shelf availability)과 안전 재고(safety stock) 미달 품목(Portland·Seattle·Denver 매장의 Vanilla bean ice cream), 재고 잔여일 기준 공급망 Top 5 리스크를 질의했습니다. Copilot은 기존 보고서의 지표와 보안 권한을 그대로 인용해 아직 안전 재고 아래로 떨어지지 않은 품목(Denver의 wild blueberries·four cheese pizza, 2~3일 내 소진 예상)까지 선제적으로 짚어 냈습니다.

<figure markdown="span">

  ![Copilot Chat이 Seattle, Portland, San Francisco 매장의 Vanilla Bean Ice Cream 안전 재고 대비 보유량과 영하 18도 초과 시간(규칙: 20분 초과)을 비교 차트로 보여 주며, 재고 부족과 냉동고 온도 위반·배송 5시간 지연(SH-1001)이 모두 겹친 Seattle을 최우선 조치 대상으로 제시한 화면입니다.](BRK306-fabric-iq-trusted-business-context-enterprise-ai/copilot-ontology-risks.png)

  <figcaption>슬라이드 #33 (삽입 영상 152초) — Fabric IQ Ontology in Copilot Chat</figcaption>
</figure>

두 번째 데모에서는 같은 질문을 온톨로지가 연결된 Copilot Chat에 던졌습니다. 재고 부족량(12개)만 보면 Seattle과 Portland가 같았지만, 온톨로지가 냉동고 실시간 온도 텔레메트리와 배송 지연 규칙(4시간 초과 시 지연으로 판정 — Seattle SH-1001은 5시간 지연), 콜드체인 예외 규칙을 함께 적용하자 두 리스크가 모두 겹친 Seattle이 최우선 대응 매장으로 좁혀졌습니다.

### AI 저작과 다중 소스 0-copy 바인딩: 온톨로지 구축 데모

세 번째 데모에서는 "빈 화면 증후군(blank page syndrome)"을 줄이는 워크스페이스 구축 패턴을 보여 줬습니다. 비정형 문서와 기존 워크스페이스 자산(시맨틱 모델·Lakehouse·Eventhouse)을 입력해 AI로 리테일 온톨로지 초안을 생성한 뒤, `Region` 엔티티에 Power BI 시맨틱 모델의 DAX 지표와 실시간 날씨 데이터를 함께 0-copy 바인딩했습니다. 이어서 운영(shipping)·조달(suppliers) 도메인별 Namespace를 나누고 상속과 동의어·메타데이터로 팀별 확장을 얹는 흐름을 시연했습니다.

### 자연어 수리 최적화와 가중치 민감도 검증: Project "OptiGuide" 데모

마지막 데모에서는 Fabric Data Agent에 리테일 온톨로지와 **Project "OptiGuide"** 를 연결해 "냉장 품목 온도를 유지하면서 정시 배송하도록 운송사를 어떻게 배정할까?"라고 물었습니다. 에이전트는 온톨로지 관계에서 입력 데이터와 결정 변수(배송별 운송사 배정·사용 운송사 수), 필수 제약조건(배송당 운송사 1곳, 콜드체인 준수), 목적함수(긴급 주문·정시 배송 우선, 운송사 수 최소화)를 담은 최적화 계획을 먼저 제안했고, 사용자가 계획을 확인·승인한 뒤에야 실행해 운송사 3곳을 쓰는 최적안을 계산했습니다.

<figure markdown="span">

  ![Fabric Data Agent 화면에서 Project OptiGuide로 긴급 주문 가중치를 높인 What-if 시나리오와 기준안을 비교한 결과입니다. 목적함수 점수는 156,396.02에서 179,500.04(+14.77%)로 변했지만 사용 운송사 3곳과 180건 주문 배정은 전혀 바뀌지 않았음을 설명하고, 하단에 RetailOperationsOntology와 OptiGuide 도구 호출 내역이 표시됩니다.](BRK306-fabric-iq-trusted-business-context-enterprise-ai/optiguide-whatif-demo.png)

  <figcaption>슬라이드 #66 (삽입 영상 112초) — Project "OptiGuide" What-if 최적화 분석</figcaption>
</figure>

이어서 긴급 주문 가중치를 높이는 What-if 시나리오를 실행하자, 점수가 올라간 이유가 실제 배송 성능 개선이 아니라 가중치 변경 때문이며 기존 3개 운송사·180건 배정안이 여전히 최적이라는 설명까지 함께 제시했습니다. 완성된 Data Agent는 재무팀 등 현업이 바로 쓰도록 Microsoft 365로 게시할 수 있습니다.

## Caveats & open questions

- **단계별 출시 상태 차이**: Power BI 시맨틱 모델 기반 Fabric IQ(Copilot Chat·Cowork·MCP·Data Agent)는 GA이지만, Ontologies는 Public Preview(곧 GA 예정), Copilot Chat 온톨로지 통합과 Project "OptiGuide"는 Private Preview입니다. 프로덕션 도입 시 어떤 소비 경로가 GA 범위인지 먼저 구분해야 합니다.
- **Toyota 사례의 프로덕션 검증 범위**: 시연은 데모 환경에서 검증되었으며, Eventstream을 통한 실시간 차량 스트리밍 수집과 Foundry Agent Service의 온톨로지 직접 연동, 양산 차량 환경의 운영 지연·비용 검증은 후속 과제로 남아 있습니다.
- **시맨틱 모델과 온톨로지의 적용 경계**: 기존 집계·KPI 중심 질의는 GA인 Power BI 시맨틱 모델과 Fabric IQ MCP만으로 바로 시작할 수 있습니다. 실시간 스트림·자연어 업무 규칙·다중 홉 그래프 탐색이 꼭 필요한 업무를 선별해 온톨로지를 도입하는 편이 초기 모델링 부담을 줄입니다.
- **세션 외 확인이 필요한 영역**: Fabric의 분석 엔진(Data Warehouse·Spark) 상세나 OneLake 마이그레이션 절차는 이 세션에서 간략히만 다루었으므로, 더 궁금하면 [온디맨드 세션 영상](https://medius.microsoft.com/Embed/video-nc/51a2ee7e-cb8c-4710-a7cd-24aeccd14e6d)과 아래 관련 세션을 참고하세요.

## Resources

- 🎥 [공식 세션 페이지 (BRK306)](https://ignite.microsoft.com/en-US/sessions/BRK306)
- ▶️ [온디맨드 영상과 영어 자막](https://medius.microsoft.com/Embed/video-nc/51a2ee7e-cb8c-4710-a7cd-24aeccd14e6d)
- 🖼️ [공식 발표 슬라이드 다운로드 (PowerPoint)](https://medius.microsoft.com/video/asset/PPT/51a2ee7e-cb8c-4710-a7cd-24aeccd14e6d)
- 📰 [Ignite 2026 공식 발표 블로그: Fabric IQ](https://aka.ms/FabricIQ-Ignite26) · [Microsoft Fabric](https://aka.ms/Fabric-Ignite26) · [Book of News 2026](https://news.microsoft.com/events/ignite/2026/book-of-news/)
- 📘 Microsoft Learn: [What is Fabric IQ?](https://learn.microsoft.com/en-us/fabric/iq/overview) · [What is ontology (preview)?](https://learn.microsoft.com/en-us/fabric/iq/ontology/overview) · [Fabric IQ integrations](https://learn.microsoft.com/en-us/fabric/iq/connectors/overview) · [Fabric IQ MCP server](https://learn.microsoft.com/en-us/fabric/iq/connectors/fabric-iq-mcp) · [Semantic views (preview)](https://learn.microsoft.com/en-us/fabric/fundamentals/semantic-views-overview) · [Fabric data agent](https://learn.microsoft.com/en-us/fabric/data-science/concept-data-agent) · [Ontology tutorial](https://learn.microsoft.com/en-us/fabric/iq/ontology/tutorial-0-introduction)

## Related sessions

- [BRK300 — Building agentic retrieval: From DIY to Foundry IQ](BRK300-building-agentic-retrieval-from-diy-foundry-iq.md) — 비정형 문서·지식 검색을 맡는 Foundry IQ를 직접 구현과 비교한 세션
- [BRK310 — The evaluation loop for Microsoft IQ](BRK310-evaluation-loop-microsoft-iq.md) — Microsoft IQ 기반 에이전트의 평가·개선 루프를 다룬 세션
- [BRK360 — The semantic layer for the AI era with Power BI and Microsoft Fabric](https://ignite.microsoft.com/en-US/sessions/BRK360) — Power BI 시맨틱 모델과 Apache Ossie Semantic Views를 깊이 다룬 세션
- [BRK240 — Build and scale the next generation of AI agents in Microsoft Foundry](https://ignite.microsoft.com/en-US/sessions/BRK240) — Toyota 사례에서 온톨로지와 함께 언급된 Foundry 기반 에이전트 검증·평가 세션
- [BRK298 — Bringing conversational analytics to where decisions happen](https://ignite.microsoft.com/en-US/sessions/BRK298) — 업무 흐름 속 대화형 분석과 데이터 에이전트 활용을 다룬 세션
- [INV641 — Harnessing Your IQ with a continuously improving agent platform](https://ignite.microsoft.com/en-US/sessions/INV641) — Microsoft IQ 전반과 지속 개선 에이전트 플랫폼을 다룬 이노베이션 세션
- [LAB670 — Build your first Microsoft IQ playbook](https://ignite.microsoft.com/en-US/sessions/LAB670) — Microsoft IQ를 직접 실습하는 랩 세션

