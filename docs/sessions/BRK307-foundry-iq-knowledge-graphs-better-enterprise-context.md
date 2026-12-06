---
session_code: "BRK307"
title: "Foundry IQ: Knowledge graphs for better enterprise context"
session_type: "Breakout"
topics: ["Microsoft IQ"]
catalog_tags: []
level: 300
speakers: ["Matt Gotteiner", "Lewis Liu"]
session_url: "https://ignite.microsoft.com/en-US/sessions/BRK307"
video_url: "https://medius.microsoft.com/Embed/video-nc/95336c31-5288-4a05-87fd-5a92c6dffc40"
source_basis: ["catalog", "transcript", "slides"]
description: "Foundry IQ의 Entity Graph와 Topic Graph 아키텍처, 질문 유형별 선택 기준, SEC·실적 발표 평가 수치, Private Preview 도입 팁을 정리합니다."
tags: ["foundry-iq", "knowledge-graph", "entity-graph", "topic-graph", "agentic-retrieval", "grounding"]
status: "done"
last_updated: 2026-12-06
---

<!-- 범위: Azure AI Apps 아키텍트·개발자 관점에서 Foundry IQ Knowledge Graph(Entity·Topic Graph) 아키텍처, 선택 기준, 평가 결과, Private Preview 도입 팁, 공식 발표·Learn 기반 현재 제공 상태 보충 / 제외: 데모 상세 중계(패턴만 간결하게 정리), 코드·샘플 / 구성: 표현 스펙트럼 → 선택 기준·시나리오 → 기능·평가·도입 팁 → Entity·Topic 아키텍처 → 데모 패턴 -->

# [BRK307] Foundry IQ: Knowledge graphs for better enterprise context

`Breakout` · `L300` · Microsoft IQ · 45 min · Speakers: Matt Gotteiner, Lewis Liu
{ .dg-factsheet }

Agentic Knowledge 담당 Lewis Liu가 Entity Graph의 구조와 평가 결과를, Foundry IQ PM인 Matt Gotteiner가 Topic Graph와 시작 방법을 소개했습니다.

## TL;DR

> **별도 그래프 데이터베이스를 띄우지 않고 기존 Foundry IQ 지식 베이스에 Entity Graph와 Topic Graph를 통합했습니다.** 관계·집계·부정 조건처럼 정밀한 연결이 필요한 질문은 Entity Graph가, 코퍼스 전반의 주제와 다양성이 필요한 질문은 Topic Graph가 담당합니다. 기존 키워드·벡터 검색을 대체하는 것이 아니라 질문 난이도에 따라 얹는 확장 계층으로 동작하며, 내부 평가(SEC 공시·실적 발표)에서는 정답률과 근거 재현율을 높이면서 실행당 토큰을 최대 64.3%까지 줄였습니다.

<figure markdown="span">

  ![Foundry IQ Knowledge base의 에이전틱 검색이 기존 Vector/Lexical 인덱스와 새로 추가된 Entity Graph, Topic Graph를 함께 활용해 복합 질의에 답하는 구조입니다.](BRK307-foundry-iq-knowledge-graphs-better-enterprise-context/one-query-two-graphs.png)

  <figcaption>슬라이드 #8 — One query, powered by two new graphs</figcaption>
</figure>

**세션 다시 보기**: [온디맨드 영상과 영어 자막](https://medius.microsoft.com/Embed/video-nc/95336c31-5288-4a05-87fd-5a92c6dffc40) · [공식 발표 슬라이드](https://medius.microsoft.com/video/asset/PPT/95336c31-5288-4a05-87fd-5a92c6dffc40)

## Why it matters

**에이전트가 운영 업무에 들어가면서 유사도 검색만으로 풀기 어려운 질문이 빠르게 늘고 있습니다.** 세션은 현장에서 자주 부딪히는 세 가지 한계를 짚었습니다. 첫째는 지난 분기 장애와 연결된 공급사처럼 답이 단일 패시지가 아니라 문서 간 관계에 숨어 있는 경우입니다. 둘째는 바늘 하나를 찾는 대신 방대한 문서에서 전체 주제와 패턴을 파악해야 하는 분석 과제입니다. 셋째는 뒤에 데이터베이스가 없는 비정형 문서에 상위 공급사 순위나 장애 건수처럼 데이터베이스식 집계를 묻는 질문입니다.

<figure markdown="span">

  ![Keyword, Vectors, Topics, Entities로 이어지는 데이터 표현 스펙트럼과 비용 대 정밀도 트레이드오프를 보여 줍니다.](BRK307-foundry-iq-knowledge-graphs-better-enterprise-context/keywords-to-topics-entities.png)

  <figcaption>슬라이드 #7 — From keywords to topics &amp; entities</figcaption>
</figure>

Foundry IQ는 데이터 연결, 인증·권한, 자동 변환과 임베딩을 재사용 가능한 지식 소스로 묶어 두었습니다. 여기에 별도 그래프 DB를 구축하거나 보안·운영 체계를 이중화하지 않고, 기존 Foundry IQ 엔진 안에서 그래프 표현을 확장할 수 있게 했습니다. 아키텍트 입장에서는 모든 문서에 그래프를 일괄 적용하기보다 질문 난이도와 구축 비용의 균형을 보고 표현 계층을 고르는 기준이 중요해집니다.

## Customer scenarios

세션이 제시한 실제 업무 질문 패턴에 따라 **Entity Graph**와 **Topic Graph**를 구분해 적용합니다.

| 질문 유형 | 권장 그래프 | 세션에서 소개한 시나리오 |
| --- | --- | --- |
| 집합과 교집합 | Entity Graph | 에너지 플랜트 설비 장애 분석에서 조건 A와 조건 B를 모두 만족하는 장애 목록을 빠짐없이 조회 |
| 목록과 집계 | Entity Graph | 제조업 비정형 문서에서 매출 기준 상위 5개 공급사 산출이나 특정 조건의 사건 건수 계산 |
| 누락된 속성과 연결 | Entity Graph | 헬스케어에서 초기 단계 증상이 없는 질환처럼 문서에 특정 속성이 빠진 항목 탐색 |
| 명시적 근거와 설명 가능성 | Entity Graph | 엔티티·관계와 구조화 쿼리를 따라 원문 근거까지 결정론적으로 추적 |
| 전체 그림·거시적 주제 파악 | Topic Graph | 여러 분기 실적 발표 전반을 관통하는 핵심 주제와 흐름 요약 |
| 개방형·다양성 확보 질의 | Topic Graph | 주요 헤드라인 지표 외에 놓치고 있는 제품·고객 사례(예: Copilot Studio, Cineplex, LinkedIn)를 폭넓게 탐색 |
| 낯선 코퍼스 탐색·부트스트랩 | Topic Graph | 잘 모르는 HR 데이터 등에서 전체 목차를 먼저 파악하고, Entity Graph용 온톨로지 초안을 설계 |

## Session summary

| 항목 | 상태 | 설명 |
| --- | --- | --- |
| [Entity Graph](https://learn.microsoft.com/en-us/azure/search/agentic-knowledge-source-how-to-entity-graph) | Announcing | 문서 간에 흩어진 사실을 온톨로지 기준의 엔티티와 관계로 연결해 정밀한 집계·교집합·추적 질의에 답합니다. 자연어(NL2GQL)와 직접 GQL 질의를 모두 지원합니다. |
| [Topic Graph](https://learn.microsoft.com/en-us/azure/search/agentic-knowledge-source-how-to-topic-graph) | Announcing | 코퍼스를 계층형 주제 목차로 구조화해 유사 패시지 반복을 줄이고 다양한 주제의 근거를 함께 회수합니다. 낯선 데이터셋에서 초기 온톨로지를 제안하는 출발점으로도 쓰입니다. |
| [Foundry IQ Graph Plugin](https://github.com/microsoft/azure-skills/tree/main/.github/plugins/foundry-iq-skills) | 미언급 | Azure Skills Marketplace에서 설치하는 Python 기반 에이전트 스킬 플러그인입니다. 코딩 에이전트와 자연어로 대화하며 구독 설정, 온톨로지 설계·정제, 그래프 구축을 진행할 수 있습니다. |

!!! supplement "세션 외 보충 · Ignite 2026 공식 발표 & Microsoft Learn (확인 2026-12-06)"
    - **현재 제공 상태**: [Ignite 2026 공식 발표 블로그](https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/foundry-iq-introducing-knowledge-graphs-engineered-for-agents/4572683)(2026-11-17) 및 Microsoft Learn ([Knowledge graph features overview](https://learn.microsoft.com/en-us/azure/search/knowledge-graph-features-overview)) 기준 Entity Graph와 Topic Graph 모두 **Public Preview**입니다.
    - **API·도구 및 과금**: REST API `2026-11-01-preview`와 preview SDK(.NET · Python · Java · JavaScript)로 제공되며, Azure Portal과 Microsoft Foundry Portal UI는 아직 지원하지 않는 API 전용 릴리스입니다(시각 탐색 UI는 Foundry IQ Skills Plugin에 포함). 프리뷰 기간 중 Entity Graph 기능 자체의 별도 추가 과금은 없으며, 사용된 모델 토큰 비용이 청구됩니다.
    - **Entity Graph 프리뷰 제약** ([Create and query an entity graph](https://learn.microsoft.com/en-us/azure/search/agentic-knowledge-source-how-to-entity-graph)): 새 Knowledge Base가 필요하며 기존 Knowledge Base에는 활성화할 수 없습니다. 현재 텍스트가 담긴 Azure Blob Storage 소스 기준이며 ADLS Gen2, ACL, 민감도 레이블 인제스천은 미지원입니다. 첫 인덱싱 전 Native Blob soft delete를 켜고 Blob versioning을 꺼야 하며, 사후 온톨로지 변경은 소스 생성 시 재처리 가능 캐시를 구성한 경우에만 지원됩니다. Learn 문서는 `gpt-5.6-luna`와 `low` retrieval reasoning effort 조합을 권장합니다.
    - **Topic Graph 프리뷰 제약** ([Configure topic graph retrieval](https://learn.microsoft.com/en-us/azure/search/agentic-knowledge-source-how-to-topic-graph) · [Diversify vector query results with a topic graph](https://learn.microsoft.com/en-us/azure/search/vector-search-how-to-topic-graph)): 프리뷰에서는 Knowledge Base가 질문의 다양성 필요 여부를 자동 판별하지 않으므로 요청 시 `topicGraph.kind`를 `diverse`로 지정해야 합니다(`balanced`는 `diversityFactor` `0.2` 고정, `diverse`는 `0`~`1` 지정, `minDiversityPoolSize` 기본 `1000`). 콘텐츠·토픽 인덱스 모두 문서 수준 접근 제어(document-level access control)는 미지원입니다.

### 평가 결과: 정답률 · 근거 재현율 · 토큰 효율

기존 공개 벤치마크는 지식 그래프가 필요한 난이도에 미치지 못해, Foundry IQ 팀은 실제 고객이 제기한 고난도 질의로 내부 평가 데이터셋을 구성했습니다.

<figure markdown="span">

  ![SEC 공시 6개 질문 유형에서 RAG와 Entity Graph의 정답률 및 평균 토큰 사용량을 비교한 결과입니다. 전체 정답률은 26.1%에서 93.5%로 오르고 평균 토큰은 64.3% 줄었습니다.](BRK307-foundry-iq-knowledge-graphs-better-enterprise-context/entity-graph-sec-eval.png)

  <figcaption>슬라이드 #17 — More correct answers, fewer tokens</figcaption>
</figure>

- **선행 구축 비용과 런타임 절감의 맞교환**: 그래프를 만들 때 먼저 비용을 들여 코퍼스 내 연결 지도를 정리해 두면, 이후 다단계(multi-hop) 질의마다 에이전트가 문서를 반복 탐색하지 않아도 되어 런타임 토큰이 크게 줄어듭니다.
- **전수 확인 질문에서의 격차**: 부정 조건이나 집계처럼 하나라도 빠지면 오답이 되는 질문에서는 에이전트가 많은 토큰을 써도 유사도 기반 검색만으로 누락을 막기 어렵습니다.

<figure markdown="span">

  ![Microsoft AI 수요 대응 질의(필수 사실 24개 기준)에서 RAG 단독, +Entities, +Topics 순으로 근거 재현율이 64%에서 92%로 오르고 실행당 토큰이 213K에서 102K로 52% 줄어드는 비교 차트입니다.](BRK307-foundry-iq-knowledge-graphs-better-enterprise-context/combined-rag-entities-topics-eval.png)

  <figcaption>슬라이드 #26 — More facts with 52% fewer tokens</figcaption>
</figure>

- **세 계층의 상보적 결합**: 패시지 검색(RAG), Entity Graph, Topic Graph를 차례로 더할수록 필요한 근거 회수율이 계단식으로 높아지고, 검색에 소모하는 토큰을 줄여 에이전트가 실제 추론에 토큰을 쓸 여지를 넓힙니다.

!!! supplement "세션 외 보충 · Foundry IQ Knowledge Graph 평가 블로그 (2026-11-17)"
    [평가 상세 블로그](https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/knowledge-graphs-in-foundry-iq-improve-evidence-recall-with-fewer-tokens/4573663)(`aka.ms/FoundryIQ-KG-Evals`)에는 세션에 요약된 수치의 비교 조건과 추가 결과가 공개돼 있습니다.

    - **비교 기준과 단순 조회 질문**: SEC 공시 6개 유형 평가는 하이브리드 검색과 시맨틱 랭커를 적용한 단일 콘텐츠 인덱스(RAG)와 Entity 지식 소스를 `gpt-5.6-luna`로 비교했습니다. 본문에 답이 직접 적힌 단순 사실 조회·타임라인·인수·기업 구조 질문에서는 Entities **98%** 대 RAG **96%** 로 정확도가 비슷했지만, RAG가 토큰을 **3.1배** 더 사용했습니다.
    - **Topic Graph 6개 데이터셋 평가**: Customer, FDA, DAYI, Leukemia Papers, MIML, SEC 6개 데이터셋의 주제형 질문에서 Topic Graph는 Classic Vector Search 대비 Evidence Recall을 질의 가중 평균 **+7.8%p** (71.2% → 79.1%, 데이터셋별 +3.6~+13.2%p) 높였습니다. 3개 데이터셋 비교에서는 MMR 대비 **+16.3%p** 앞섰고, 동일 상위 50개 청크 예산에서 고유 원본 문서 수를 19.8%~43.1% 더 넓게 가져왔습니다.
    - **온톨로지 정제 효과**: SEC 공시에서 Topic Graph로 자동 생성한 초기 온톨로지(엔티티 38종 · 관계 78종 · 고유 사실 5,474.6건)를 1차 정제(43종 · 100종 · 7,235.2건)하는 것만으로 최종 온톨로지(49종 · 134종 · 7,656.2건)까지 확보된 고유 사실 증가분의 **81%** 를 얻었습니다(5회 추출 평균).

### Private Preview 도입 팁

수개월간 여러 산업의 고객과 Private Preview를 진행하며 정리한 네 가지 도입 원칙입니다.

- **질문에서 시작**: 기존 키워드·벡터 검색을 대체하려 들지 말고, 실제 사용자가 던질 고난도 질의 몇 개를 먼저 정해 그래프가 꼭 필요한지 가립니다. `Who is Ben?` 같은 단순 조회에는 굳이 그래프가 필요하지 않습니다.
- **소규모 코퍼스로 시작**: 전사 모든 사업부의 합의를 거쳐 거대한 온톨로지를 한 번에 만들려 하면 시작 단계에서 막힙니다. 작은 문서 집합과 제한된 온톨로지로 반복 검증한 뒤 확장합니다.
- **선택적으로 추출**: 트리플을 생성할 때 출력 토큰 비용이 많이 들기 때문에 문서의 모든 사실을 그래프에 넣을 필요는 없습니다. 원문 코퍼스는 디스크에 두고, 그래프에는 질의 해결과 탐색에 꼭 필요한 엔티티와 관계만 담습니다.
- **모델 선택**: 정밀도와 재현율, 비용 사이의 균형 측면에서 **`gpt-5.6-luna`** 를 권장 모델로 제시했습니다.

## Architecture

### Entity Graph: 온톨로지 기반 관리형 파이프라인과 NL2GQL

Entity Graph는 사람·조직·계약·장애 같은 현실 세계 대상을 고유 ID가 붙은 타입 기반 노드와 관계로 연결합니다. 여러 문서에 걸쳐 등장하는 같은 인물을 동일 ID로 묶어 두므로, 검색 결과를 훑어보는 대신 도서관 분류 체계처럼 정밀하게 조회할 수 있습니다.

온톨로지는 비정형 데이터 위에 업무 어휘와 관계를 정의하는 시맨틱 레이어이며, 세 가지 방식으로 Foundry IQ에 올릴 수 있습니다.

- **Fabric IQ 온톨로지 재사용**: 이미 Fabric IQ를 쓰고 있다면 기존 온톨로지를 내보내 그대로 업로드합니다.
- **자체 온톨로지 파일**: 서드파티 도구나 코딩 에이전트로 작성한 온톨로지 파일을 직접 올립니다.
- **내장 온톨로지 활용**: 플러그인에 포함된 제품·고객 등 공통 도메인 온톨로지로 빠르게 시작합니다.

<figure markdown="span">

  ![Entity Graph 구축의 6단계 파이프라인(문서 파싱, 콘텐츠 이해, 온톨로지 인제스천, 가이드 추출, 구조화 데이터 그라운딩, 그래프 조인)과 프로덕션 운영 요건 5축을 보여 줍니다.](BRK307-foundry-iq-knowledge-graphs-better-enterprise-context/entity-graph-pipeline.png)

  <figcaption>슬라이드 #13 — Building an entity graph takes more than a pipeline</figcaption>
</figure>

- **프로덕션 전환의 병목 해소**: 발표자는 PoC가 운영으로 넘어가지 못하고 멈추는 지점이 6단계 로직 자체가 아니라 하단 다섯 축이라고 짚었습니다. 지저분한 기업 문서 정제(Robust), 단계마다 모델 오차가 누적되지 않게 막는 품질 관리(Quality), 원본 접근 권한 승계(Compliance), 수백만 문서 확장(Scale), 문서 변경 시 전체를 다시 짓지 않는 증분 갱신(Incremental update)을 Foundry IQ의 관리형 파이프라인으로 흡수하는 것이 설계 목표입니다. Blob Storage에 문서를 올리면 26종 문서 포맷 커넥터를 통해 파이프라인을 실행할 수 있습니다.
- **이중 질의 인터페이스**: 일반 에이전트나 사용자는 자연어로 질문하고 Foundry IQ가 온톨로지 기반 GQL로 변환(NL2GQL)해 구조화 행을 가져온 뒤 LLM 답변의 근거로 씁니다. 결정론적 제어가 필요한 개발자는 GQL을 직접 작성해 호출할 수 있습니다.

### Topic Graph: Leiden 클러스터링, 다양성 샘플링, 온톨로지 부트스트랩

Topic Graph는 코퍼스 전체의 **목차(table of contents / sitemap)** 역할을 합니다. 문서 청크의 임베딩을 Microsoft Research의 GraphRAG에서 영감을 받은 **Leiden 클러스터링** 알고리즘으로 묶어 상위 광범위 토픽과 하위 세부 토픽 계층을 만들고, 각 토픽의 제목·요약·코퍼스 점유 비율·중심 벡터(centroid)를 인덱스에 저장합니다.

- **계층 탐색과 Centroid 역탐색**: 검색에는 주로 하위 토픽이 쓰이지만, 상위 토픽은 에이전트가 코퍼스 전체 지도를 파악하는 데 쓰입니다. GQL로 상위→하위 토픽을 내려간 뒤, 해당 토픽의 Centroid로 벡터 검색을 수행해 연관 패시지를 꺼낼 수 있습니다.
- **세 가지 검색 다양성 모드**: 기본 벡터 검색(`Nearest Neighbor`)은 코사인 유사도가 높은 소수 토픽에 결과가 몰립니다. Topic Graph는 토픽별 라운드 로빈으로 후보를 고르는 `Diverse`와, 벡터 유사도의 강점을 살리면서 토픽을 분산하는 `Balanced` 모드를 제공합니다. `diversity factor` 기본값은 `0.2`이며, 코퍼스 전반을 고르게 훑어야 할 때 값을 높입니다. 세션은 대부분의 시작점으로 **`Balanced`** 를 권장했습니다.

<figure markdown="span">

  ![인덱스 패시지에서 Topic Graph를 만들고, 대표 패시지 근거로 온톨로지 초안을 제안·반복 정제·승인한 뒤 Entity Graph를 추출하는 연결 흐름입니다.](BRK307-foundry-iq-knowledge-graphs-better-enterprise-context/topics-to-ontology-loop.png)

  <figcaption>슬라이드 #22 — Using topics to form ontologies</figcaption>
</figure>

- **온톨로지 부트스트랩의 이중 역할**: 도메인을 잘 모르는 데이터(예: HR 문서)로 Entity Graph를 만들 때 가장 어려운 작업이 온톨로지 설계입니다. Topic Graph를 먼저 돌리면 코퍼스 주제를 파악할 수 있고, 에이전트와 피드백을 주고받으며 온톨로지 초안을 다듬어 Entity Graph 구축으로 이어 갈 수 있습니다.

## Demo highlights

세션의 세 가지 데모에서 실무에 바로 가져갈 패턴만 추렸습니다.

| 패턴 | 구성 | 쓸 곳 |
| --- | --- | --- |
| 관계 매핑 · 집계 질의 (Agentic Search vs KG) | Microsoft 실적 발표 코퍼스 + Foundry IQ Entity Graph (NL2GQL) | 애널리스트-임원 1:N 답변 매핑(기존 Agentic Search는 1쌍만 반환)이나 문서에 숫자가 직접 적히지 않은 건수 집계(예: 7건)처럼 결정론적 전수 조회가 필요한 업무 |
| 주제 탐색 · 다양성 제어 | FY14–FY26 실적 발표 코퍼스(841개 패시지) + Python SDK + GQL + `Balanced` / `Diverse` (`diversity factor`) | 상위→하위 토픽 탐색 후 Centroid로 패시지를 역추출하거나, 헤드라인 주제 편중을 줄이고 다양한 관점의 근거를 모아야 하는 분석 앱 |
| 에이전트 주도 그래프 구축 · 시각 디버깅 | Foundry IQ Graph Plugin + Copilot + 내장 Knowledge Graph Playground | Passage-only RAG와 KG 결과를 나란히 비교하고, Entity Graph 브라우저·그래프형 Ontology 뷰(XML 대신 시각화)·Topic Sitemap 브라우저로 그래프 품질을 점검할 때 |

## Caveats & open questions

- **선행 구축 비용 대비 효과 검증 필요**: 엔티티·관계 추출에 LLM 출력 토큰이 크게 들어가므로, 단순 사실 조회 비중이 높은 서비스라면 기존 하이브리드 검색이나 Agentic Retrieval(BRK300)만으로 충분한지 먼저 비교해야 합니다.
- **내부 평가 수치의 일반화 주의**: SEC 공시 6개 유형(93.5% vs 26.1%)과 24개 필수 사실 기준(92% vs 64%, 토큰 52% 절감)은 Microsoft 내부 평가 코퍼스와 고난도 질문 세트 기준입니다. 실제 도입 시에는 자체 온톨로지 완성도와 도메인 질문 세트로 별도 기준선을 잡아야 합니다.
- **권한 승계·증분 갱신 지원 범위 확인**: 세션은 프로덕션 핵심 요건으로 원본 권한 승계와 증분 갱신을 강조했습니다. 실제 워크로드에 적용하기 전에는 사용할 데이터 소스의 ACL·민감도 레이블 지원 여부와 온톨로지 변경 시 재처리 요건을 공식 문서에서 최신 상태로 확인해야 합니다.

## Resources

- [공식 세션 페이지](https://ignite.microsoft.com/en-US/sessions/BRK307)
- [온디맨드 영상과 영어 자막](https://medius.microsoft.com/Embed/video-nc/95336c31-5288-4a05-87fd-5a92c6dffc40)
- [공식 발표 자료 다운로드 (PowerPoint)](https://medius.microsoft.com/video/asset/PPT/95336c31-5288-4a05-87fd-5a92c6dffc40)
- [Ignite 2026 공식 발표: Foundry IQ Knowledge Graphs](https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/foundry-iq-introducing-knowledge-graphs-engineered-for-agents/4572683) (`aka.ms/FoundryIQ`)
- [Foundry IQ Knowledge Graph 평가 블로그](https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/knowledge-graphs-in-foundry-iq-improve-evidence-recall-with-fewer-tokens/4573663) (`aka.ms/FoundryIQ-KG-Evals`)
- [Foundry IQ Graph Plugin 저장소](https://github.com/microsoft/azure-skills/tree/main/.github/plugins/foundry-iq-skills) (`aka.ms/FIQ-plugin`)
- Microsoft Learn: [Knowledge graph features overview](https://learn.microsoft.com/en-us/azure/search/knowledge-graph-features-overview) · [Create and query an entity graph](https://learn.microsoft.com/en-us/azure/search/agentic-knowledge-source-how-to-entity-graph) · [Configure topic graph retrieval](https://learn.microsoft.com/en-us/azure/search/agentic-knowledge-source-how-to-topic-graph) · [Diversify vector query results with a topic graph](https://learn.microsoft.com/en-us/azure/search/vector-search-how-to-topic-graph)

## Related sessions

- [BRK300: Building agentic retrieval: From DIY to Foundry IQ](BRK300-building-agentic-retrieval-from-diy-foundry-iq.md) — Knowledge Graph 이전 단계의 에이전틱 검색(Auto · Microsoft Retriever 1)과 DIY 비교
- [BRK310: The evaluation loop for Microsoft IQ](BRK310-evaluation-loop-microsoft-iq.md) — 검색 품질과 답변 근거 활용을 분리해 평가하는 Microsoft IQ 운영 루프
- [LAB673: Foundry IQ: Hands-on with knowledge graphs and agentic retrieval](https://ignite.microsoft.com/en-US/sessions/LAB673) — Knowledge Graph와 에이전틱 검색을 직접 구성하는 실습 세션
- [INV641: Harnessing Your IQ with a continuously improving agent platform](https://ignite.microsoft.com/en-US/sessions/INV641) — Microsoft IQ와 지속 개선 에이전트 플랫폼을 다루는 이노베이션 세션

