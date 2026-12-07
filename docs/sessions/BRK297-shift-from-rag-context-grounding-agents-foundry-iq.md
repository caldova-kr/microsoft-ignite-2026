---
session_code: "BRK297"
title: "The shift from RAG to context: Grounding agents with Foundry IQ"
session_type: "Breakout"
topics: ["Microsoft IQ"]
catalog_tags: []
level: 200
speakers: ["Pablo Castro"]
session_url: "https://ignite.microsoft.com/en-US/sessions/BRK297"
video_url: "https://medius.microsoft.com/Embed/video-nc/85bdce8d-1c2e-4d13-90d0-12d673dd09ee"
source_basis: ["catalog", "video", "transcript"]
description: "개별 앱용 RAG에서 공유 기업 컨텍스트 계층으로의 전환과 Foundry IQ Serverless, Knowledge Graphs, Microsoft Retriever 1, 문서 권한 전파를 정리합니다."
tags: ["foundry-iq", "microsoft-iq", "knowledge-graphs", "agentic-retrieval", "grounding", "serverless"]
status: "review"
last_updated: 2026-12-06
---

<!-- 범위: AI Apps 개발자·아키텍트 관점(고객·팀 공유 겸용)으로 공유 컨텍스트 아키텍처 전환, 관리형 Knowledge Base·Serverless, Knowledge Graphs(Entity·Topic), Microsoft Retriever 1·Ranker 3, 엔터프라이즈 데이터 소스·문서 권한 전파를 균형 있게 정리 / 제외: HTTP·GQL·플러그인 세부 호출 데모 / 구성: 기능 흐름 중심 기술 정리와 기술 deep dive의 중간 수준(아키텍처·발표 표·핵심 수치·데모 패턴 + 필요 시 공식 블로그·Learn supplement) -->

# [BRK297] The shift from RAG to context: Grounding agents with Foundry IQ

`Breakout` · `L200` · Microsoft IQ · 45 min · Speakers: Pablo Castro
{ .dg-factsheet }

Microsoft CVP 겸 Distinguished Engineer인 Pablo Castro가 개별 앱별 RAG에서 여러 에이전트가 함께 쓰는 공유 기업 컨텍스트 계층으로의 전환과 Foundry IQ(Azure AI Search의 진화형)의 새 기능을 소개했습니다.

## TL;DR

> **에이전트와 컨텍스트를 분리하고, 질문 성격에 맞는 검색 표현(텍스트·벡터·그래프)과 전용 검색 모델을 결합하는 것이 핵심입니다.** Foundry IQ는 Entity·Topic Knowledge Graphs와 1초 미만의 Microsoft Retriever 1(Public Preview), SharePoint·Entra 문서 권한 전파(GA)를 제공하며, 12월에는 Foundry IQ Serverless GA와 Foundry 프로젝트 내장 관리형 Knowledge Base(Public Preview)를 선보일 예정입니다.

<figure markdown="span">

  ![목적 특화 단일 에이전트마다 지식·도구·거버넌스를 따로 두던 구조에서, 범용 에이전트와 공유 기업 컨텍스트 계층으로 재편되는 아키텍처 대비를 보여 줍니다.](BRK297-shift-from-rag-context-grounding-agents-foundry-iq/agent-context-shift.png)

  <figcaption>▶ 영상 — The shift from single to general purpose agents</figcaption>
</figure>

**세션 다시 보기**: [온디맨드 영상과 영어 자막](https://medius.microsoft.com/Embed/video-nc/85bdce8d-1c2e-4d13-90d0-12d673dd09ee)

## Why it matters

**범용 에이전트가 늘어나면서 앱마다 RAG 파이프라인을 따로 만드는 구조는 유지하기 어려워졌습니다.** 6~12개월 전에는 특정 DB와 도구를 묶은 목적 특화 에이전트가 주류였지만, Copilot Cowork처럼 조직 전체 데이터를 탐색하는 범용 에이전트가 부상하면서 지식 베이스를 에이전트 밖의 독립 계층으로 분리해야 합니다. 그래야 여러 에이전트가 같은 기업 지식을 발견·재사용하고 Agent 365 같은 단일 체계로 거버넌스할 수 있습니다.

**단순 사실 조회는 기존 RAG로 충분하지만, 두 가지 질문 유형에서는 한계가 뚜렷합니다.** 세션에서는 10년 치 Microsoft 실적 발표 트랜스크립트를 예로 들어, 특정 조건에 해당하는 대상을 빠짐없이 세는 정량 질문(zoom-in)과 여러 분기·제품·리전에 걸친 맥락을 종합하는 질문(zoom-out)을 짚었습니다. 보험사의 수백만 건 계약서나 산업 현장의 규격서처럼 코퍼스가 커지면 에이전트가 파일을 직접 훑는 방식은 토큰과 비용 면에서 성립하지 않으므로, 데이터 구조에 맞는 검색 프리미티브가 필요합니다.

## Session summary

| 항목 | 상태 | 설명 |
| --- | --- | --- |
| [Managed Foundry IQ resource](https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/foundry-iq-introducing-knowledge-graphs-engineered-for-agents/4572683) | Public Preview 예정 (12월) | Foundry 프로젝트 안에서 별도 리소스 프로비저닝이나 권한 설정, 고정 비용 없이 Knowledge Base를 즉시 생성합니다. 파일을 올리면 청킹·벡터화·인덱싱을 자동으로 처리하며, 생성된 Knowledge Base는 기본 MCP 서버로 노출돼 외부 에이전트 하네스에서도 바로 연결합니다. |
| [Foundry IQ Serverless](https://learn.microsoft.com/en-us/azure/search/search-sku-tier) | GA 예정 (12월) | 유휴 시 스토리지 비용만 발생하는 scale-to-zero 방식과 즉시 프로비저닝, 프로덕션 SLA를 제공합니다. GA 시점에 **인덱스당 10 GB**, **인스턴스당 최대 10,000개 인덱스**(최대 **100 TB**)로 한도가 확대되며, 기존 Dedicated 티어와 핵심 검색 API를 코드 변경 없이 호환합니다. |
| [Knowledge Graphs (Entities · Topics)](https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/knowledge-graphs-in-foundry-iq-improve-evidence-recall-with-fewer-tokens/4573663) | Public Preview | 별도 그래프 DB 없이 Foundry IQ 안에서 텍스트·벡터와 함께 그래프를 네이티브 프리미티브로 구축합니다. Entity Graph는 온톨로지 기반 관계 추출·조회를, Topic Graph는 비지도 계층 분류와 결과 다양화를 담당하며, 자연어 질의와 GQL 직접 쿼리를 지원합니다. |
| [Microsoft Retriever 1](https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/microsoft-retriever-1-brings-sub-second-agentic-retrieval-to-foundry-iq/4573431) | Public Preview | Agentic retrieval 오케스트레이션에 특화된 경량 모델입니다. 별도 모델 배포나 용량 설정 없이 기존 인덱스의 `queryType=agentic` 또는 Knowledge Base에서 바로 실행되며, 1초 미만의 응답으로 검색 품질을 높이고 입력 토큰을 줄입니다. |
| Microsoft Ranker 3 | Public Preview | Azure AI Search와 Foundry IQ agentic retrieval의 검색 결과 관련성을 다시 정렬하는 모델입니다. 리랭킹할 소스와 쿼리당 effort를 고르는 retrieval settings(Preview)와 함께 제공합니다. (영상 36:20) |
| [엔터프라이즈 데이터 소스 및 권한 전파](https://learn.microsoft.com/en-us/azure/search/agentic-knowledge-source-how-to-sharepoint-indexed) | GA | SharePoint(사이트 그룹 포함), File upload, Azure SQL Database 인덱싱이 기존 Web·Search index·Blob·ADLS Gen2와 함께 GA로 제공됩니다. Entra 사용자·그룹 ACL과 컨테이너 RBAC를 인덱싱부터 검색 시점까지 그대로 전파합니다. |
| [Fabric · OneLake 및 Purview 연동](https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/foundry-iq-introducing-knowledge-graphs-engineered-for-agents/4572683) | Public Preview | OneLake shortcuts 및 mirrored items, Fabric Data Agent, Fabric Ontology, MCP server·Work IQ 소스를 연결해 정형·비정형 데이터를 함께 다룹니다. Purview 민감도 레이블과 OneLake 항목 수준 권한 보존도 지원합니다. |

### 1. Knowledge Graphs — 텍스트·벡터 위에 얹는 Entity와 Topic

<figure markdown="span">

  ![Knowledge Base의 Agentic retrieval 아래에 기존 Search indexes, 신규 Entity graph, 신규 Topic graph 세 표현이 나란히 배치된 구조와 역할 차이를 보여 줍니다.](BRK297-shift-from-rag-context-grounding-agents-foundry-iq/knowledge-graphs-entities-topics.png)

  <figcaption>▶ 영상 — Knowledge graphs: entities and topics</figcaption>
</figure>

- **Entity Graph**: 개발자가 관심 있는 도메인 스키마(온톨로지)를 정의하면, 사실 하나를 주어–서술어–목적어(예: 조직–개발–제품)로 묶은 그래프 간선 단위인 **트리플**(triple)을 직접 적재하거나 원본 문서에서 스키마 기반으로 자동 추출할 수 있습니다. 한 번의 파이프라인으로 청크 인덱스와 트리플 인덱스(추출 신뢰도·원본 청크 포인터 포함)가 함께 만들어집니다.
- **Entity Graph 평가 결과**: SEC 공시 문서 6개 질문 유형(집계·계산, 부정 진술, 출처 추적, 패턴·이상치, 공통 연결, 차이·누락)에 대한 Microsoft 평가에서 전체 정답률이 RAG 단독 **26.1%** 에서 **93.5%** 로 올랐고, 실행당 평균 토큰은 **64.3%** 줄었습니다(13,231 → 4,725). 특히 집계·계산(`100.0%` vs `17.6%`)과 부정 진술 확인(`83.3%` vs `0.0%`)처럼 빠짐없는 근거가 필요한 질문에서 차이가 컸습니다.
- **Topic Graph**: 온톨로지 없이 비지도 방식으로 코퍼스 전체를 계층적 토픽 클러스터로 묶습니다. 질문이 특정 주제에 집중된 로컬 질의인지 여러 주제를 가로지르는 글로벌 질의인지 자동으로 판단하며, 단순 벡터 검색이 비슷한 청크만 상위권에 몰아 주는 편중을 줄이는 결과 다양화(result diversification)에 쓰입니다. 사람이 읽거나 에이전트 탐색 지도·초기 온톨로지 초안으로 쓰는 Topic Map도 생성할 수 있습니다.
- **시작 도구**: 온톨로지 설계, 인덱싱, 데모 재현 워크플로는 코딩 에이전트용 [Foundry IQ Plugin](https://aka.ms/FIQ-plugin) 스킬 세트로 제공되며, 최상위 `/retrieve`·MCP 외에도 트리플·청크 인덱스, GQL 엔진, Topic Map 같은 하위 프리미티브에 직접 접근할 수 있습니다.

<figure markdown="span">

  ![AI 수요 초과 대응 질문(필수 사실 24개 기준)에서 RAG 단독 64%·213K 토큰, Entities 추가 81%·148K 토큰, Topics 추가 92%·102K 토큰으로 개선되는 비교 막대 그래프입니다.](BRK297-shift-from-rag-context-grounding-agents-foundry-iq/knowledge-graphs-progression.png)

  <figcaption>▶ 영상 — More facts with 52% fewer tokens</figcaption>
</figure>

### 2. Microsoft Retriever 1 — 1초 미만 Agentic retrieval과 토큰 절감

<figure markdown="span">

  ![Knowledge Base와 Search API 양쪽에서 Microsoft Retriever 1 적용 시 근거 재현율과 중앙값 지연 시간의 파레토 경계가 좌상단으로 이동하는 차트입니다.](BRK297-shift-from-rag-context-grounding-agents-foundry-iq/retriever1-pareto.png)

  <figcaption>▶ 영상 — Microsoft Retriever 1: sub-second agentic retrieval</figcaption>
</figure>

- **전용 오케스트레이터 접근**: 기존 agentic retrieval은 10~15초 지연이 발생해 대화형 앱에 쓰기 부담스러웠습니다. Microsoft Decision 1처럼 특정 작업에 특화한 경량 모델인 Retriever 1을 검색 내부 루프에 배치해 별도 프로비저닝 없이 저지연과 품질을 함께 챙기고, 최종 답변 생성은 팀이 선택한 LLM이 그대로 맡습니다.
- **토큰 및 질문 유형별 효과**: 에이전트가 검색을 Retriever 1에 위임한 공개·비공개 데이터셋 드래프트 평가에서 입력 토큰이 Keyword 대비 **32% 감소** (9,595 → 6,465)하면서 정답률은 **63.3% → 69.1%** 로 올랐습니다. 질문 유형별로는 여러 조건을 함께 만족하는 대상을 찾는 식별 질문(Identification)에서 Hybrid + semantic ranker 대비 근거 재현율이 **11p 상승** (44% → 55%)해 개선 폭이 가장 컸습니다.

### 3. 엔터프라이즈 데이터 소스 · 권한 전파 · 생태계

<figure markdown="span">

  ![Foundry IQ의 데이터 소스, 권한 제어, 연동 생태계를 GA와 Public Preview로 구분해 정리한 표형 슬라이드입니다.](BRK297-shift-from-rag-context-grounding-agents-foundry-iq/enterprise-security-ecosystem.png)

  <figcaption>▶ 영상 — Enterprise security and content ecosystem</figcaption>
</figure>

- **권한을 버리지 않는 인덱싱**: 문서를 폴더에 모아 벡터 DB에 적재하면서 원본 ACL을 떨어뜨리는 관행은 엔터프라이즈 환경에서 보안 공백을 만듭니다. 고객 요청 1위였던 SharePoint 인덱싱은 Knowledge Base 생성 시 체크박스 하나로 사이트 그룹 포함 Entra 권한 전파를 켤 수 있습니다.
- **정형·비정형 경계 축소**: Fabric과 OneLake 연동이 확대되면서 비정형 문서 중심의 Foundry IQ와 정형 비즈니스 데이터 간 하이브리드 그라운딩이 하나의 흐름으로 묶이고 있습니다.

!!! supplement "세션 외 보충 · Ignite 2026 공식 발표 블로그 (2026-11-17)"
    [Foundry IQ 공식 발표 글](https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/foundry-iq-introducing-knowledge-graphs-engineered-for-agents/4572683)에 따르면, Purview 민감도 레이블 정책은 에이전트 읽기 시점에 평가되며 정책을 검증할 수 없는 경우 호출을 차단(fail closed)합니다. 또한 MCP를 통해 외부 에이전트가 Knowledge Base에 접근할 때도 호출자 신원 기준으로 동일한 권한 제어가 적용됩니다.

## Architecture

<figure markdown="span">

  ![Agents가 Knowledge base의 Agentic retrieval engine을 거쳐 Keyword·Vector·Graph 인덱스와 Ingestion 파이프라인, 그리고 원격·인덱싱 소스로 연결되는 Foundry IQ 전체 스택을 보여 줍니다.](BRK297-shift-from-rag-context-grounding-agents-foundry-iq/foundry-iq-stack.png)

  <figcaption>▶ 영상 — Foundry IQ basics</figcaption>
</figure>

- **Microsoft IQ 안에서의 역할**: Microsoft IQ는 Work IQ(생산성 워크플로), Fabric IQ(운영·정형 데이터), Foundry IQ(비정형 콘텐츠), Web IQ(웹), 서드파티 커넥터를 하나의 진입점으로 묶는 기업 컨텍스트 관리 계층입니다. Foundry IQ에서 만든 Knowledge Base를 Microsoft IQ 비즈니스 플러그인에 등록해 두면, 사용자나 Copilot·Cowork가 내부 저장소를 몰라도 질문에 맞는 Knowledge Base로 자동 라우팅됩니다.
- **검색 엔진에서 컨텍스트 스택으로**: Foundry IQ는 Azure AI Search의 진화형으로 Azure 포털과 Foundry 양쪽에서 같은 기반을 씁니다. 원격 소스를 실시간 조회하거나 인제스천 파이프라인으로 텍스트·벡터·그래프 표현을 동시에 만든 뒤, 상단의 Agentic retrieval 엔진이 질문 성격에 따라 검색 경로를 고릅니다.
- **Dedicated vs. Serverless 선택 기준**: 수십억 문서 규모나 전용 컴퓨팅이 필요한 워크로드에는 기존 Dedicated 티어가 적합하고, 동적으로 생성·삭제하거나 유휴 구간이 많은 에이전트 워크로드에는 Serverless가 맞습니다. 두 모델은 핵심 검색 API를 공유해 애플리케이션 코드를 다시 쓸 필요가 없습니다.

!!! supplement "세션 외 보충 · Microsoft Learn (확인 2026-12-06)"
    [Choose a pricing model and service tier - Foundry IQ](https://learn.microsoft.com/en-us/azure/search/search-sku-tier) 문서 기준 Serverless는 Compute Units(CU/h)와 인덱싱된 스토리지(GB/월) 종량제로 과금됩니다. 아키텍처 설계 시 유의할 제약으로, Serverless와 Dedicated 등 다른 가격 티어 간 직접 마이그레이션은 지원하지 않으며, Serverless는 프라이빗 인덱서 실행과 아웃바운드 Shared Private Link를 지원하지 않습니다. 완전한 프라이빗 네트워크 기반 인덱싱이 필요하면 Dedicated 티어를 검토해야 합니다.

## Demo highlights

| 패턴 | 구성 | 쓸 곳 |
| --- | --- | --- |
| 조직 공통 Knowledge Base 라우팅 | Microsoft IQ 비즈니스 플러그인 + Foundry IQ Knowledge Base (10년 치 실적 발표 트랜스크립트) | Copilot·Cowork가 특정 Knowledge Base 이름을 지정하지 않고도 도메인별 비정형 지식을 자동 탐색·조회할 때 |
| 정량·관계 질의의 Passages vs. Graph 분기 | Knowledge Base Query Planner + 비정형 검색 + Entity Graph 쿼리 + Answer Synthesis | 문서 전체에 흩어진 특정 대상 목록·개수를 출처 포인터와 함께 정확히 집계해야 할 때 |
| 1초 미만 재검색(Sub-second agentic) | 기존 검색 인덱스 + `queryType=agentic` (Microsoft Retriever 1) | 대화형 검색 UI에서 첫 검색으로 새 단서를 얻어 후속 쿼리를 자동 재작성해야 할 때 |
| 문서 수준 권한 전파 활성화 | Foundry / Azure Knowledge Base 생성 + SharePoint·Blob 소스 + `Honor document-level security` 옵션 | 원본 저장소의 Entra ACL·사이트 그룹 권한을 별도 필터 코드 없이 검색 시점까지 유지할 때 |

### Passages 단독 vs. Knowledge Graph 비교

<figure markdown="span">

  ![Foundry IQ Knowledge Graph Playground에서 Dragon Copilot 관련 헬스케어 조직 수 질문에 Passages only는 650개 이상이라는 전체 수치를 답하고, With Knowledge Graph는 트랜스크립트에 언급된 3개 조직과 출처 포인터를 답하는 대비 화면입니다.](BRK297-shift-from-rag-context-grounding-agents-foundry-iq/kg-demo-passages-vs-graph.png)

  <figcaption>▶ 영상 — Foundry IQ Knowledge Graph Playground: Passages only vs. With Knowledge Graph</figcaption>
</figure>

- 질문 의도는 전체 도입 고객 수가 아니라 **트랜스크립트에서 실제로 언급된 조직 수**였습니다. Passages 단독 경로는 관련 문구 하나를 골라 질문 의도와 어긋난 전체 수치를 답한 반면, Knowledge Graph 경로는 내부적으로 Query Planner가 비정형 검색을 먼저 수행한 뒤 그래프 쿼리를 생성·실행하고 Answer Synthesis로 종합해 출처 포인터가 달린 목록을 돌려줬습니다.
- **Query Planner 언급 범위**: 세션에서는 Query Planner의 내부 구조나 별도 설정을 다루지 않고 데모 실행 이력에서만 짧게 보여 줬습니다. 발표자는 자연어로 질의하면 Knowledge Base가 일반 검색 인덱스와 그래프 중 경로를 선택하고 그래프 쿼리를 자동 생성·실행하는 흐름을 내부에서 처리한다고 설명했습니다.

### 대화형 인덱스 검색에서의 700ms 미만 재검색

- Xbox 게임의 타사 콘솔 실행 여부를 묻는 데모에서, Semantic 모드(벡터 + 키워드 + 리랭커)는 질문에 직접 없는 연관 개념을 놓쳤습니다. 같은 인덱스에 `queryType=agentic`만 지정하자 Retriever 1이 1차 검색에서 "Play Anywhere" 개념을 파악해 2차 쿼리를 재작성하고 충분한 근거를 확인한 뒤 종료했으며, LLM 추론을 포함한 전체 과정이 **700ms 미만** 에 끝났습니다.

## Caveats & open questions

- **단순 조회에는 plain RAG 유지**: 세션에서도 단순 검색으로 충분한 시나리오에서는 그래프를 추가해도 이미 품질이 포화 상태이므로 단순한 구성을 유지하라고 강조했습니다.
- **초대형 프론티어 모델과의 트레이드오프**: Retriever 1은 1초 미만 응답과 비용 효율에 초점을 둔 전용 모델이므로 모든 작업에서 초대형 프론티어 모델을 대체하지는 않습니다. Knowledge Base의 `Auto` 모드에서는 Retriever 1로 대부분의 질의를 처리하되 필요 시 선택한 LLM으로 품질을 높이는 트레이드오프를 조절할 수 있습니다.
- **드래프트 평가 수치의 전제 조건**: Knowledge Graphs와 Retriever 1의 평가 차트는 공개·비공개 데이터셋과 특정 질문 유형(SEC 공시 6개 유형, 실적 발표 24개 필수 사실 등)을 대상으로 한 드래프트 평가 기준입니다. 실제 도입 전 자사 문서와 질문 분포로 재현율·지연·토큰을 검증해야 합니다.
- **온톨로지 설계 및 가격·리전 확인**: Entity Graph 품질은 도메인 온톨로지 정의에 좌우되므로(Topic Graph로 초기 초안 생성 보조 가능) 핵심 질문 유형에 맞춘 스키마 검토가 필요하며, 도입 전 Serverless·Knowledge Graphs·Retriever 1의 세부 단가와 지원 리전 확인이 필요합니다.

## Resources

- [공식 세션 페이지](https://ignite.microsoft.com/en-US/sessions/BRK297)
- [온디맨드 영상과 영어 자막](https://medius.microsoft.com/Embed/video-nc/85bdce8d-1c2e-4d13-90d0-12d673dd09ee)
- [Ignite 2026 공식 발표: Foundry IQ — Knowledge graphs engineered for agents](https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/foundry-iq-introducing-knowledge-graphs-engineered-for-agents/4572683) (2026-11-17)
- [Ignite 2026 공식 발표: Microsoft IQ](https://azure.microsoft.com/en-us/blog/introducing-the-new-microsoft-iq-putting-your-organizations-intelligence-to-work-in-every-agent/) (2026-11-17)
- [평가 분석: Knowledge graphs in Foundry IQ (근거 재현율 및 토큰)](https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/knowledge-graphs-in-foundry-iq-improve-evidence-recall-with-fewer-tokens/4573663) (2026-11-17)
- [평가 분석: Microsoft Retriever 1 (sub-second agentic retrieval)](https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/microsoft-retriever-1-brings-sub-second-agentic-retrieval-to-foundry-iq/4573431) (2026-11-17)
- [Foundry IQ Plugin (코딩 에이전트 스킬 및 데모 재현)](https://github.com/microsoft/azure-skills/tree/main/.github/plugins/foundry-iq-skills)
- [Microsoft Learn: Foundry IQ 가격 모델 및 서비스 티어 (Dedicated vs. Serverless)](https://learn.microsoft.com/en-us/azure/search/search-sku-tier)
- [Microsoft Learn: SharePoint 인덱싱 지식 소스 및 권한 설정](https://learn.microsoft.com/en-us/azure/search/agentic-knowledge-source-how-to-sharepoint-indexed)

## Related sessions

- [BRK300: Building agentic retrieval: From DIY to Foundry IQ](BRK300-building-agentic-retrieval-from-diy-foundry-iq.md) — 직접 구현한 검색 루프와 Foundry IQ Auto · Microsoft Retriever 1의 지연·비용·재현율 비교
- [BRK310: The evaluation loop for Microsoft IQ](BRK310-evaluation-loop-microsoft-iq.md) — Microsoft IQ 컨텍스트 계층의 품질 평가 루프
- [BRK307: Foundry IQ: Knowledge graphs for better enterprise context](https://ignite.microsoft.com/en-US/sessions/BRK307) — Entity·Topic Knowledge Graphs와 GQL 심화 세션
- [INV641: Harnessing Your IQ with a continuously improving agent platform](https://ignite.microsoft.com/en-US/sessions/INV641) — Microsoft IQ와 지속 개선 에이전트 플랫폼 개요
- [LAB673: Foundry IQ: Hands-on with knowledge graphs and agentic retrieval](https://ignite.microsoft.com/en-US/sessions/LAB673) — Knowledge Graphs와 Agentic retrieval 실습 랩
- [LTG1218: Identity-aware knowledge retrieval with Foundry IQ](https://ignite.microsoft.com/en-US/sessions/LTG1218) — 신원 기반 문서 권한 전파 검색 집중 소개

