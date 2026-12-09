---
session_code: "BRK367"
title: "Designing the data layer for AI apps and agents with Azure Cosmos DB"
session_type: "Breakout"
topics: ["Data"]
catalog_tags: ["Azure Cosmos DB", "Customer", "Knowledge retrieval"]
level: 300
speakers: ["Madeline Egan", "Gahl Levy", "Nick Blake", "Loveleen Rekhi"]
session_url: "https://ignite.microsoft.com/en-US/sessions/BRK367"
video_url: "https://medius.microsoft.com/Embed/video-nc/8da8250f-49f1-414a-825a-da3ff532a190"
source_basis: ["catalog", "transcript", "slides"]
description: "Azure Cosmos DB 하나로 AI 에이전트의 운영 데이터·메모리·하이브리드 검색을 통합 설계하는 3축(Operate·Remember·Retrieve) 패턴과 Willis Towers Watson Violet 실전 사례를 정리합니다."
tags: ["cosmos-db", "agent-memory", "hybrid-search", "mcp", "rag", "data-layer"]
status: "review"
last_updated: 2026-12-09
---

<!-- 범위: Azure AI & Data 아키텍트·개발자 관점(고객·팀 공유용)의 기술 deep dive — Operate·Remember·Retrieve 3축 프레임워크와 신규 발표(Agent Kit·Managed MCP·Azure Backup·Agent Memory Toolkit·Semantic reranker·Score projection·Embedding generation·Microsoft-Embedding-1), Zava Retail Resolution Hub 데모 2건, Willis Towers Watson(Violet) 3단계 RAG 아키텍처·문서 스키마·운영 교훈 4가지, Cosmos DB vs Azure AI Search Q&A를 포함하고 공식 블로그·Microsoft Learn 현재 상태를 supplement로 보충 / 제외: 현장 Slido 퀴즈 진행·인형 경품·자격증 및 리뷰 프로모션 / 구성: 기능 흐름 + 아키텍처·데이터 모델 중심 Breakout (Session summary 통합 표 + Architecture + Demo highlights + Code & samples + Caveats) -->

# [BRK367] Designing the data layer for AI apps and agents with Azure Cosmos DB

`Breakout` · `L300` · Data · 45 min · Speakers: Madeline Egan, Gahl Levy, Nick Blake, Loveleen Rekhi
{ .dg-factsheet }

Azure Cosmos DB Product Manager **Madeline Egan**과 NoSQL DB AI/Search 총괄(Head of AI/Search, NoSQL DBs) **Gahl Levy**가 AI 에이전트용 데이터 레이어 설계 원칙과 신규 기능을 소개했고, Willis Towers Watson의 Senior Software Engineer **Nick Blake**가 복리후생 AI 컨시어지 **Violet**의 프로덕션 아키텍처와 운영 교훈을 공유했습니다.

## TL;DR

> **AI 에이전트의 성능은 모델 자체보다 모델이 닿을 수 있는 데이터 레이어가 결정합니다.** Azure Cosmos DB는 운영 데이터(Operate), 대화 이력과 장기 메모리(Remember), 실시간 하이브리드 검색·리랭킹(Retrieve)을 하나의 저장소로 통합해 별도 동기화 파이프라인 없이 멀티 에이전트와 프로덕션 RAG를 뒷받침합니다.

<figure markdown="span">

  ![에이전트 데이터베이스가 다뤄야 할 세 영역을 정리한 슬라이드. 1 Operate(에이전트가 DB를 직접 사용 — 무엇을 할 수 있는가), 2 Remember(컨텍스트와 메모리 — 무엇을 기억하는가), 3 Retrieve(최신 데이터 기반 그라운딩 — 데이터가 지금 무엇을 말하는가)가 나란히 제시되어 있습니다.](BRK367-designing-data-layer-ai-apps-agents-azure-cosmos/three-areas-agent-db.png)

  <figcaption>슬라이드 #2 — Three areas every agent database must cover</figcaption>
</figure>

**세션 다시 보기**: [온디맨드 영상](https://medius.microsoft.com/Embed/video-nc/8da8250f-49f1-414a-825a-da3ff532a190) · [공식 발표 슬라이드](https://medius.microsoft.com/video/asset/PPT/8da8250f-49f1-414a-825a-da3ff532a190)

## Why it matters

**에이전트에 도구를 쥐여 주고 실제 운영 데이터에 연결하는 순간, 데이터베이스는 단순 읽기 저장소가 아니라 권한·감사·동시성·검색 품질을 동시에 책임지는 플랫폼이 됩니다.** 에이전트 앱은 일반 앱보다 사용자당 요청 수가 훨씬 많고, 대화 맥락과 장기 기억, 실시간 트랜잭션 데이터가 맞물려 움직입니다.

- **프롬프트는 보안 경계가 아닙니다**: 에이전트가 실수하더라도 데이터를 보호하려면 Entra ID 인증, 최소 권한 RBAC, 읽기 전용 도구 분리, 호출자 기록 같은 가드레일이 프롬프트가 아니라 데이터 플랫폼 계층에 있어야 합니다.
- **시스템 간 복제·동기화 비용 제거**: 대화 이력, 추출된 장기 메모리, 운영 레코드와 벡터 임베딩을 서로 다른 저장소로 쪼개면 동기화 지연과 운영 포인트가 늘어납니다. 이미 운영 데이터가 들어 있는 데이터베이스 안에서 하이브리드 검색과 리랭킹까지 처리하면 아키텍처 이음매를 크게 줄일 수 있습니다.
- **Azure AI Search와의 역할 경계(Q&A)**: 세션 질의응답에서 Gahl Levy는 Cosmos DB와 Azure AI Search 선택의 출발점을 "**데이터가 어디에 살고 있는가**"로 정리했습니다. 이미 Cosmos DB에 담긴 운영·트랜잭션 데이터를 검색한다면 Cosmos DB에서 바로 시작하는 편이 맞고, SharePoint·PDF 등 조직 곳곳에 흩어진 문서와 다양한 커넥터가 필요하다면 Azure AI Search가 적합한 출발점입니다.

## Customer scenarios

### Willis Towers Watson — 수백만 임직원의 복리후생 AI 컨시어지 Violet

기업 리스크·자본·인사 분야의 글로벌 기업 **Willis Towers Watson**(WTW)은 복리후생 아웃소싱 조직을 통해 대형 고용주 고객사의 임직원 복리후생 제도를 운영하며, 자체 플랫폼을 구축·통합·운영합니다. WTW가 자체 개발한 AI 도구 모음 **Violet**은 임직원용 웹 앱 안에서 AI 채팅 및 복리후생 컨시어지 역할을 맡아 수백만 명의 가입자가 연례 가입(enrollment)과 연중 복리후생 의사결정을 내리도록 돕습니다.

Violet은 약 10년 전 Microsoft Bot Framework와 초기 Cognitive Services(Language Understanding, QnA Maker) 기반의 인텐트·FAQ 챗봇으로 출발했습니다. 그러나 세션 직전 여름에 생성형 AI와 에이전트 기반 오케스트레이션으로 전환하면서 데이터 계층 요구사항이 근본적으로 달라졌습니다. 복리후생은 임직원의 중요한 재무적 선택과 직결되므로 일반론이 아니라 고용주별 제도 설계, 전용 용어, 가입 자격 규칙에 맞춘 개별화된 답이 필요했기 때문입니다.

WTW는 LLM에 공급할 데이터를 성격에 따라 두 갈래로 나누었습니다. 임직원별 인적·트랜잭션 데이터는 기존 관계형 데이터베이스와 플랫폼에 두고 **결정론적 MCP 도구**로 조회합니다. 반면 규정 문서·FAQ·교육 자료 같은 지식 데이터는 대화 맥락 속 의미 검색이 필요하면서도 고용주, 임직원, 자격, 접근 권한으로 엄격하게 걸러 내야 합니다. 이를 뒷받침할 단일 저장소를 PoC로 검증한 끝에 WTW는 Azure Cosmos DB를 선택했습니다.

<figure markdown="span">

  ![Willis Towers Watson이 Cosmos DB를 선택한 다섯 가지 이유(One operational store, Hybrid retrieval, Reactive ingestion, Existing platform fit, Lower cost)와 단일 조회 레코드(Content·Metadata·Vector) 및 하이브리드 검색(vector + keyword → RRF) 구조를 요약한 슬라이드입니다.](BRK367-designing-data-layer-ai-apps-agents-azure-cosmos/violet-why-cosmos.png)

  <figcaption>슬라이드 #26 — Why Cosmos DB</figcaption>
</figure>

기존 Bot Framework 챗봇 시절부터 봇 상태와 대화 이력을 Cosmos DB에 두고 있었기 때문에 시맨틱 검색용 컨테이너만 추가해 기존 Azure 리소스·DevOps 체계를 그대로 이어 갈 수 있었습니다. 또한 원본 문서가 예고 없이 자주 바뀌는 환경에서 Change Feed로 비동기 재임베딩을 자동 트리거해 벡터를 거의 실시간으로 맞출 수 있었고, 별도 고정 검색 티어나 독립 벡터 클러스터 없이 사용한 RU만큼만 과금되는 소비형 비용 구조가 결정적이었습니다.

다만 Nick Blake는 "**저장소를 통합해 아키텍처 이음매를 줄였을 뿐, 인덱스·쿼리 형태·처리량 튜닝이 사라진 것은 아니다**"라고 강조하며 프로덕션 구축 과정에서 체득한 네 가지 실전 교훈을 공유했습니다.

- **벡터·전문 검색 정책은 초기에 확정할 것**: 컨테이너에 운영 데이터가 가득 찬 뒤에 벡터나 전문 검색(full-text) 정책을 바꾸려면 컨테이너를 삭제(drop)하고 다시 만들어야 하므로 무중단 변경이 어렵습니다.
- **전체 하이브리드 쿼리 기준으로 RU 비용을 측정할 것**: 벡터 단독 검색은 빠르고 저렴하지만, 전문 검색과 Reciprocal Rank Fusion(RRF)을 결합하면 RU 소비가 체감될 정도로 크게 늘어납니다.
- **현실적인 동시성 부하에서 반드시 테스트할 것**: 단일 사용자 해피 패스에서는 매끄럽게 동작하지만, 수백만 건의 대화 요청과 Change Feed 기반 비동기 임베딩 배치가 동시에 몰리면 처리량 경합이 발생해 성능이 급격히 저하될 수 있습니다.
- **텔레메트리로 압력 신호를 상시 감시할 것**: 지연 시간(latency), 재시도(retries), 특히 스로틀링(`429`) 응답을 핵심 지표로 모니터링해야 합니다.

- **적용 아이디어**: 이미 Cosmos DB에 대화 이력이나 앱 상태를 두고 있는 팀이라면, 트랜잭션 조회는 결정론적 도구(MCP·API)로 분리하고 테넌트·접근 권한 필터링이 필수인 지식 문서는 Cosmos DB 단일 레코드(본문 + 메타데이터 + 벡터)로 통합해 WTW의 4가지 사전 검증 항목(정책 확정·하이브리드 RU 측정·동시성 부하·429 감시)부터 점검하는 경로가 현실적입니다.

## Session summary

세션은 에이전트 데이터 레이어가 갖춰야 할 기능을 **Operate(운영·거버넌스) → Remember(컨텍스트·메모리) → Retrieve(검색·리랭킹·임베딩)** 흐름으로 정리했습니다.

| 항목 | 상태 | 설명 |
| --- | --- | --- |
| [Agent Kit](https://learn.microsoft.com/en-us/azure/cosmos-db/gen-ai/agent-kit) | GA | 데이터 모델링, 파티션 키 설계, 쿼리 최적화 등 130개 이상의 Cosmos DB 모범 사례를 코딩 에이전트용 스킬로 제공합니다. Copilot, ChatGPT, Claude, Cursor에 불러와 파티션 오류 같은 초기 설계 실수를 줄이는 데 씁니다. |
| [Managed MCP server](https://learn.microsoft.com/en-us/azure/cosmos-db/gen-ai/hosted-mcp-server) | Preview | 별도 MCP 서버를 배포·운영하지 않고 에이전트를 Cosmos DB에 직접 연결하는 관리형 엔드포인트입니다. Microsoft Entra ID 인증과 읽기 전용(read-only) 접근을 기본으로 제공합니다. |
| [Azure Backup for Azure Cosmos DB](https://learn.microsoft.com/en-us/azure/cosmos-db/long-term-retention-backup-introduction) | GA | 동일 계정 내 최대 35일에 머무는 네이티브 백업의 한계를 보완해 최대 10년 장기 보존과 일일 백업(1일 RPO)을 제공합니다. 논리적 에어갭이 적용된 불변(immutable) 볼트에 격리 저장하며 교차 리전·교차 구독 복원, 다중 사용자 승인, Soft delete, Azure RBAC, 고객 관리형 키(CMK)를 지원합니다. |
| [Agent Memory Toolkit](https://learn.microsoft.com/en-us/azure/cosmos-db/gen-ai/agent-memory-toolkit) | Preview | 팀마다 메모리 파이프라인을 수작업으로 짜지 않도록 캡처·추출·리콜·큐레이션 4단계 수명주기를 자동화하는 Python SDK입니다. Microsoft Agent Framework에 플러그인 형태로 연결되며 에피소드 메모리에는 90일 TTL이 적용됩니다. |
| [Semantic reranker](https://learn.microsoft.com/en-us/azure/cosmos-db/gen-ai/semantic-reranker) | GA | 1차 검색으로 모은 후보 문서를 질문 의도와 의미 관련성 기준으로 다시 정렬해 가장 적합한 결과를 상단에 올립니다. 별도 외부 시스템으로 데이터를 복사하지 않고 최신 운영 데이터 위에서 바로 2단계 검색을 구성합니다. |
| [Score projection for full-text search](https://learn.microsoft.com/en-us/azure/cosmos-db/gen-ai/full-text-search) | GA | 전문 검색(full-text search) 결과와 함께 관련성 점수를 반환하는 기능이 GA되었습니다. |
| [Embedding generation](https://learn.microsoft.com/en-us/azure/cosmos-db/gen-ai/generate-embedding) | Public Preview | Cosmos DB 환경에서 검색용 벡터 임베딩을 직접 생성하는 기능입니다. 첫 번째 데모에서 해결된 버그 지식을 라이브로 임베딩해 즉시 검색 가능하게 저장하는 흐름으로 시연되었습니다. |
| [Microsoft-Embedding-1](https://devblogs.microsoft.com/cosmosdb/microsoft-embedding-one/) | Public Preview | Microsoft 연구팀이 선보인 멀티모달 임베딩 모델로 텍스트, 이미지, 시각 요소가 풍부한 문서를 8k 입력 컨텍스트로 임베딩합니다. 슬라이드 기준으로 ViDoRe v3 67.2(공개 리더보드 최고 점수)와 NanoBEIR 69.1을 기록했으며, 사용량 기반 과금은 텍스트 100만 입력 토큰당 $0.12, 이미지 100만 입력 토큰당 $0.40입니다. |

!!! supplement "세션 외 보충 · Microsoft Learn · Ignite 2026 공식 블로그 (확인 2026-12-09)"
    - **[Hosted MCP Server](https://learn.microsoft.com/en-us/azure/cosmos-db/gen-ai/hosted-mcp-server) (Preview)**: 2026-12-09 Learn 문서 기준 현재 프리뷰는 읽기 전용 7개 도구(`listDatabases`, `listCollections`, `getApproximateSchema`, `findDocument`, `getRecentDocuments`, `queryDocuments`, `textSearch`)만 지원하며, 쓰기·벡터 검색·하이브리드 검색은 아직 지원하지 않습니다. 도구별 Azure RBAC 데이터 액션으로 권한을 세분화할 수 있으나, 네트워크 격리 계정의 방화벽·VNet 서비스 태그 준수와 전용 하드웨어 격리는 미지원입니다. 또한 Hosted MCP를 켜면 Semantic Reranker도 함께 활성화됩니다(프리뷰 기간 추가 과금 없음). 오픈소스 셀프 호스팅 `Azure Cosmos DB MCP Toolkit`과는 별개 서비스입니다.
    - **[Semantic Reranker](https://learn.microsoft.com/en-us/azure/cosmos-db/gen-ai/semantic-reranker) (GA) · [Score projection](https://devblogs.microsoft.com/cosmosdb/improve-search-relevance-with-semantic-reranking-and-bm25-score-projection-in-azure-cosmos-db/) (공식 블로그 2026-11-17)**: Semantic Reranker는 `Microsoft.InferenceService` 리소스 프로바이더를 등록하고 Entra ID에 `Semantic Reranker User` 역할을 부여한 뒤 독립 `Azure Data AI SDK`로 호출합니다. 2026-12-09 기준 호출당 최대 50개 문서, 단일 컨텍스트-문서 쌍 최대 2,048토큰을 지원하며 추가 추론 호출이 발생하므로 지연·비용과 품질 개선 폭을 실제 트래픽으로 검증해야 합니다. Score projection은 전문 검색의 BM25 관련성 점수를 쿼리 결과에 직접 투영해 임계치 적용·랭킹 튜닝·디버깅에 활용할 수 있게 합니다. 같은 블로그에서는 2027년 초 전문 검색의 22개 언어 확대, 커스텀 불용어, 히트 하이라이팅, 퍼지 매칭 강화, 가중 BM25 스코어링 로드맵도 함께 안내했습니다.
    - **[Embedding generation](https://learn.microsoft.com/en-us/azure/cosmos-db/gen-ai/generate-embedding) & [Microsoft-Embedding-1](https://learn.microsoft.com/en-us/azure/cosmos-db/gen-ai/microsoft-embedding-1) (Preview)**: 모델 이름은 `microsoft-embedding-1-large`이며 Qwen 3.5 기반으로 검색용 파인튜닝되었습니다. 2026-12-09 Learn 문서 기준 Dense(1,024·1,536·2,048·2,560차원 Matryoshka)와 Multi-vector(128·256·512·1,024차원 MaxSim, 32벡터 캡 시 페이지당 약 8 KiB) 출력을 지원하며, 지원 언어는 영어·스페인어·프랑스어·포르투갈어·이탈리아어 5개, 지원 리전은 미국 6개(`eastus`, `eastus2`, `northcentralus`, `westcentralus`, `westus2`, `westus3`)와 `polandcentral`입니다(Microsoft Foundry는 추후 지원 예정). 또한 공식 블로그·Learn 문서(2026-11-13/11-16 기준)는 ViDoRe v3를 `66.24 nDCG@10`(multi-vector 1,024차원), BEIR를 `55.29`(dense 2,560차원)로 보고하고 있어 세션 슬라이드(#20)의 `67.2` 표기와 집계 시점·기준이 다릅니다.
    - **[Agent Memory Toolkit](https://learn.microsoft.com/en-us/azure/cosmos-db/gen-ai/agent-memory-toolkit) (Preview)**: `turn`, `summary`, `fact`, `user_summary` 4가지 메모리 유형을 지원합니다. 프로덕션 백그라운드 처리는 Cosmos DB Change Feed + Azure Durable Functions + Microsoft Foundry 조합을 쓰고, PoC·개발 환경에서는 로컬 인메모리 저장소와 수동 호출을 선택할 수 있습니다.
    - **[Azure Backup for Azure Cosmos DB](https://learn.microsoft.com/en-us/azure/backup/backup-azure-cosmos-db-overview) (GA)**: 네이티브 연속 백업(PITR)을 대체하지 않고 병행 동작하며, 연동을 위해 계정에 네이티브 연속 백업(PITR)이 먼저 활성화되어 있어야 합니다. 정책에는 주간 전체 백업이 필수입니다(증분 전용 정책 미지원).

### 1. Operate — 에이전트 거버넌스와 글로벌 프로덕션 스케일

에이전트를 위한 별도 보안 체계를 새로 만들 필요는 없습니다. 일반 엔터프라이즈 애플리케이션과 똑같은 네 가지 플랫폼 통제 원칙을 그대로 적용합니다.

<figure markdown="span">

  ![에이전트를 기존 앱과 같은 4단계 플랫폼 통제(1 Identity: Entra ID, 2 Authenticate: 모든 호출이 에이전트 신원으로 실행, 3 Limit: 역할·권한·읽기 전용 도구 제한, 4 Record: 모든 요청에 호출자 Entra ID 기록)로 제어하는 슬라이드. 하단에 Guardrails belong in the platform, not just your prompt 문구가 강조되어 있습니다.](BRK367-designing-data-layer-ai-apps-agents-azure-cosmos/agent-governance-controls.png)

  <figcaption>슬라이드 #6 — Agents run under the same controls as your apps</figcaption>
</figure>

- **쓰기 전 핵심 경계**: 에이전트가 운영 데이터에 쓰기를 수행하기 전 가장 중요한 요소는 권한(permissions), 검증(validation), 감사 가능성(auditability)입니다. 모든 호출은 호출자 Entra ID와 함께 진단 로그에 남아 사후 추적이 가능합니다.
- **글로벌 확장과 가용성**: 에이전트 워크로드는 전 세계 사용자와 에이전트가 동시에 높은 빈도로 호출합니다. Cosmos DB는 미주·유럽·아시아 등 선택한 모든 리전에 로컬 읽기·쓰기(multi-region writes)와 리전 간 복제를 제공하며, 멀티 리전 계정 기준 **99.999% 가용성 SLA**, 자동 페일오버, 무중단 리전 추가, 수요에 따라 RU/s를 조절하는 Autoscale 또는 Serverless 옵션을 지원합니다(슬라이드 #9).

### 2. Remember — 대화 이력·메모리·운영 데이터 분리와 수명주기

세션은 에이전트가 다루는 데이터를 **대화 이력(Conversation history)**, **메모리(Memory)**, **운영 데이터(Operational data)** 세 가지로 엄격히 구분하고, 각각 다른 수명주기를 부여하되 모두 하나의 Cosmos DB에 담는 설계를 권장합니다(슬라이드 #12).

- **무엇을 장기 메모리로 남길 것인가**: "간결한 답변을 선호한다", "스시를 좋아하지 않는다"처럼 대화가 바뀌어도 계속 유효한 사용자 선호, 학습된 기술, 과거 해결 결과만 장기 메모리(durable memory)로 추출합니다. 반면 현재 턴의 도구 출력, 재시도 횟수, 일시 오류, UI 스피너 같은 작업 상태는 작업이 끝나면 사라져야 하며, 제품 문서나 공개 콘텐츠는 에이전트 메모리가 아니라 별도 지식 영역으로 봅니다.

<figure markdown="span">

  ![Agent Memory Toolkit의 4단계 메모리 수명주기(1 Capture: 사용자·스레드별 매 턴 수집, 2 Extract: 사실·규칙·요약·프로필 추출, 3 Recall: 하이브리드 검색·신뢰도 필터, 4 Curate: 사실 조정 및 에피소드 90일 TTL)를 나타낸 슬라이드. 하단에 Python SDK 프리뷰이며 Microsoft Agent Framework에 연동된다고 명시되어 있습니다.](BRK367-designing-data-layer-ai-apps-agents-azure-cosmos/agent-memory-lifecycle.png)

  <figcaption>슬라이드 #13 — Agent Memory Toolkit runs the memory lifecycle</figcaption>
</figure>

### 3. Retrieve — 질문에 맞는 검색 방식 선택과 2단계 리랭킹

모든 질의에 한 가지 검색 방식만 획일적으로 적용하지 말고 질문의 성격에 따라 조회 방식을 고르는 것이 원칙입니다.

<figure markdown="span">

  ![질문 유형에 따라 검색 방식을 고르는 흐름도 슬라이드. 정확한 키·필터가 있으면 일반 Queries, 키워드 정밀도가 중요하면 Full-text, 유사한 의미가 중요하면 Vector, 둘 다 필요하면 정밀도와 의미를 결합하는 Hybrid 검색을 선택하도록 정리되어 있습니다.](BRK367-designing-data-layer-ai-apps-agents-azure-cosmos/retrieval-method-selection.png)

  <figcaption>슬라이드 #17 — Use the retrieval method that matches the question</figcaption>
</figure>

- **Search → Rank 2단계 구성**: 1단계(Search)에서 벡터·전문·하이브리드 검색으로 후보군을 넓게 건져 올리고, 2단계(Rank)에서 GA된 **Semantic reranker**로 의미 관련성이 가장 높은 결과를 최상단에 재배치합니다(슬라이드 #19).
- **멀티모달 검색 확장**: 대부분의 데이터가 텍스트와 이미지가 섞인 멀티모달 형태라는 점에서, 텍스트·이미지·시각 요소가 풍부한 문서를 함께 임베딩해 시맨틱 검색에 활용하는 **Microsoft-Embedding-1** 이 Public Preview로 소개되었습니다(세부 수치·과금은 상단 표 참고).

## Architecture

### 멀티 에이전트 공유 데이터 레이어

여러 에이전트가 같은 문제를 협업해 풀 때는 각 에이전트가 별도 저장소를 갖지 않고 **단일 Cosmos DB 데이터 레이어**를 공유합니다.

<figure markdown="span">

  ![Agent A, Agent B, Agent C가 단일 Azure Cosmos DB 레이어 위에서 Shared memory(모든 에이전트가 리콜 가능), Shared state(누가 무엇을 처리 중인지 추적), Operational data(항상 최신 상태)를 공유하면서도 각 에이전트가 고유한 신원·역할·권한을 유지하는 아키텍처 슬라이드입니다.](BRK367-designing-data-layer-ai-apps-agents-azure-cosmos/multi-agent-shared-layer.png)

  <figcaption>슬라이드 #14 — Multi-agent systems share one data layer</figcaption>
</figure>

- **제로 스타트 방지와 작업 조율**: 한 에이전트가 학습한 사용자 선호나 해결 지식을 다른 에이전트가 즉시 리콜하고, 동일한 데이터베이스의 공유 상태로 완료된 작업과 진행 중인 작업을 확인합니다.
- **에이전트별 독립 보안 경계**: 데이터 레이어는 공유하되 보안 권한은 묶지 않습니다. 단일 에이전트와 동일하게 각 에이전트마다 개별 Entra ID, 역할, 권한을 분리해 도달 범위를 통제합니다.

### Willis Towers Watson(Violet)의 3단계 RAG 아키텍처

WTW는 임직원 질의에 고용주별·자격별 최신 규정으로 답하기 위해 **Populate → Embed automatically → Search & ground** 3단계 파이프라인을 Cosmos DB 중심으로 구성했습니다.

<figure markdown="span">

  ![Willis Towers Watson의 Violet RAG 아키텍처를 3단계로 도식화한 슬라이드. 1 Populate(복리후생 교육 자료·고객사 맞춤 규정·PDF 플랜 문서를 배포 파이프라인으로 변경분만 Cosmos DB에 적재), 2 Embed automatically(Change feed가 Azure Function을 트리거해 Document Intelligence 섹션 청킹과 Azure OpenAI 1536차원 임베딩을 생성해 레코드에 다시 저장), 3 Search & ground(임직원 질의를 DiskANN cosine + 전문 검색 RRF 하이브리드로 조회하고 접근 규칙 필터링과 Semantic reranker를 거쳐 상위 발췌문을 LLM 프롬프트에 주입) 흐름이 표시되어 있습니다.](BRK367-designing-data-layer-ai-apps-agents-azure-cosmos/violet-rag-architecture.png)

  <figcaption>슬라이드 #27 — Violet RAG Architecture</figcaption>
</figure>

- **문서 크기에 따른 적재 전략**: 짧은 FAQ나 지식 문서는 개별 아티클 그대로 저장하고, 분량이 큰 플랜 설계 PDF는 Azure Document Intelligence로 섹션 경계를 인식해 청킹한 뒤 출처(provenance)·귀속(attribution)·테넌트 파티셔닝·접근 필터링용 메타데이터를 덧붙입니다.
- **대화 맥락 기반 재정렬**: 런타임에는 임직원 발화를 벡터화해 테넌트 파티션·접근 조건을 건 하이브리드 검색을 수행한 뒤, 1차 결과를 메타데이터로 다시 거르고 이전 대화 맥락을 반영한 Semantic reranker로 최종 상위 N건만 LLM 프롬프트에 넣습니다.

## Demo highlights

| 패턴 | 구성 | 쓸 곳 |
| --- | --- | --- |
| **검증된 해결 지식만 팀 메모리로 승격** | Copilot + Managed MCP server(읽기 전용) + Cosmos DB 라이브 Embedding generation + 리뷰 승인 UI | 디버깅·장애 대응 과정에서 대화 전문 대신 검증된 원인·해결책만 팀 공용 메모리로 자산화할 때 |
| **스코프 한정 시맨틱 검색으로 크로스 세션 핸드오프** | 새 대화 + Hosted MCP 스코프 검색(`published findings only`) + 코드·라이브 데이터 교차 검증 | 다른 담당자가 새 세션에서 유사 증상을 만나 과거 팀 해결 지식을 재사용하되 중복 문서를 막고 싶을 때 |

### 데모 1: Zava Retail Resolution Hub — 버그 해결 후 핵심 지식만 메모리로 저장

가상의 소매업체 Zava Retail에서 "고객에게 모든 주문이 보이지 않는다"는 지원 에스컬레이션이 들어온 시나리오입니다. 개발자(Gahl)는 로컬 앱과 Cosmos DB 사이에 Managed MCP server를 연결해 실시간 데이터를 조회하고, 주문 이력이 첫 페이지만 반환하고 continuation token을 버리는 버그를 수정합니다.

<figure markdown="span">

  ![Zava Retail Resolution Hub 데모 화면. 왼쪽에서 페이지네이션 회귀 테스트 12/12 통과와 빈 중간 페이지 검증 완료를 확인한 뒤, 오른쪽 Share a finding 패널에서 대화 로그 전체가 아닌 검증된 원인·해결책(Order history dropped the continuation token)만 zava:retail-app 스코프로 팀에 공유하기 위해 검토 체크 후 게시하는 장면입니다.](BRK367-designing-data-layer-ai-apps-agents-azure-cosmos/demo-share-finding.png)

  <figcaption>슬라이드 #7 삽입 영상 — Zava Retail Resolution Hub: 검증된 버그 원인·수정안만 팀 메모리로 게시</figcaption>
</figure>

이 화면은 **대화 전문이 아니라 검증된 해결 결과만 선별해 장기 메모리로 승격하는 운영 패턴**을 보여 줍니다. 오른쪽 공유 패널 하단에 명시된 것처럼 대화 로그는 비공개로 남기고 검토 체크를 거친 `What went wrong · Why it happened · Approach · Fix & validation` 구조화 지식만 라이브 임베딩과 함께 `zava:retail-app` 스코프에 저장합니다. 덕분에 메모리 저장소가 잡음으로 오염되지 않고 향후 다른 팀원이 정확하게 찾아 쓸 수 있습니다.

### 데모 2: 새 대화에서 과거 팀 지식을 스코프 검색해 관련 버그 해결

이어서 두 번째 개발자(Madeline)가 대화 이력이 완전히 비어 있는 새 세션을 열고, "매출 리포트가 성공적으로 끝나는데 일부 거래가 누락된다"고 자신의 표현으로 문제를 설명합니다.

<figure markdown="span">

  ![두 번째 개발자(Madeline)의 새 대화 화면. salesReport 함수가 첫 페이지 항목만 yield해 예상 주문 12건 중 9건이 누락되는 코드를 진단하고, 과거 주문 이력 수정 지침과 연결된 continuation token 반복 수정안을 제시하며 하단에 Hosted MCP 2 tool calls와 6 sources, Fix and test 실행 버튼이 표시되어 있습니다.](BRK367-designing-data-layer-ai-apps-agents-azure-cosmos/demo-scoped-retrieval.png)

  <figcaption>슬라이드 #18 삽입 영상 — Zava Retail Resolution Hub: Hosted MCP 스코프 검색으로 과거 팀 지식을 재사용해 salesReport 버그 진단</figcaption>
</figure>

이 화면은 랭킹 이전에 스코프(`published findings only`)를 먼저 걸어 **과거 팀 지식을 안전하게 재사용하는 패턴**을 보여 줍니다. Hosted MCP 호출이 첫 번째 데모에서 게시된 finding ID를 정확히 찾아 단서로 넘기고, 어시스턴트는 현재 `salesReport` 코드와 라이브 데이터를 대조해 같은 페이지네이션 누락 패턴의 수정안을 도출합니다. 수정 후 12개 회귀 테스트가 모두 통과하자 이미 동일한 원인이 팀 지식으로 등록되어 있으므로 중복 finding을 새로 게시하지 않고 작업을 마무리합니다.

## Code & samples

### WTW Violet의 단일 조회 Cosmos DB 문서 스키마

Nick Blake는 이 슬라이드에서 오래 머물지는 않았지만, **본문 텍스트·벡터·테넌트 및 접근 제어용 메타데이터가 하나의 조회 가능한 Cosmos DB 레코드에 함께 들어 있다**는 점을 핵심으로 짚었습니다.

<figure markdown="span">

  ![WTW Violet이 Cosmos DB에 저장하는 FAQ JSON 레코드 예시와 각 필드의 역할(ArticleId: 인용·감사·텔레메트리, Type: 출처·계보, ClientId: 테넌트 파티셔닝, ContentGroups: 관련성 필터링·접근 제어, Content·Questions: 전문 검색 및 LLM 컨텍스트 주입, Vector: 시맨틱 검색, EmbeddingRequired: 벡터 재임베딩 트리거)이 실제 Violet 답변 카드와 연결된 슬라이드입니다.](BRK367-designing-data-layer-ai-apps-agents-azure-cosmos/violet-cosmos-record.png)

  <figcaption>슬라이드 #28 — From Stored (meta)Data to a Grounded Answer</figcaption>
</figure>

## Caveats & open questions

- **컨테이너 정책 변경 제약**: WTW 사례에서 강조했듯이 벡터·전문 검색 정책은 운영 데이터가 적재된 뒤에 변경하려면 컨테이너를 삭제하고 다시 만들어야 합니다. 프로덕션 전환 전 초기에 정책을 확정하는 것이 중요합니다.
- **하이브리드 + RRF 및 동시성 RU 예산**: 벡터 단독 쿼리 벤치마크만으로 용량을 산정하면 프로덕션에서 하이브리드 검색 + RRF + 비동기 임베딩 배치가 겹칠 때 `429` 스로틀링이 발생할 수 있습니다. 세션에서 구체적인 RU 배수나 권장 처리량 공식은 제시되지 않았으므로 워크로드별 동시성 부하 테스트가 필수입니다.
- **Preview 기능의 로드맵 미확정 사항**: Managed MCP server의 쓰기·고급 검색 확장 일정, Agent Memory Toolkit의 GA 일정과 Python 외 언어(.NET·TypeScript 등) 지원 계획, Embedding generation과 Microsoft-Embedding-1의 GA 일정 및 지원 언어·리전 확대 계획은 세션에서 확정되지 않았습니다.
- **리더보드 세부 비교 미공개**: 세션에서는 Microsoft-Embedding-1의 리더보드 차트 슬라이드(#21)를 화면 가독성 이유로 건너뛰며 온라인 공개 리더보드를 참고하라고 안내했습니다. 세부 모델 비교 결과는 공개 리더보드에서 별도로 확인해야 합니다.

## Resources

- 🎥 Session: https://ignite.microsoft.com/en-US/sessions/BRK367
- ▶️ Video: https://medius.microsoft.com/Embed/video-nc/8da8250f-49f1-414a-825a-da3ff532a190
- 🖼️ Slides: https://medius.microsoft.com/video/asset/PPT/8da8250f-49f1-414a-825a-da3ff532a190
- 📰 [What's new in Azure Cosmos DB at Microsoft Ignite 2026](https://devblogs.microsoft.com/cosmosdb/whats-new-azure-cosmos-db-ignite-2026/) — Ignite 2026 Cosmos DB 발표 총정리 (2026-11-17)
- 📰 [Accelerate development and AI agent integration with Azure Cosmos DB](https://devblogs.microsoft.com/cosmosdb/azure-cosmos-db-ai-agent-developer-tools/) — AI 데이터 모델러·Cosmos DB Shell·Managed MCP Server 소개 (2026-11-17)
- 📰 [Improve search relevance with semantic reranking and BM25 score projection in Azure Cosmos DB](https://devblogs.microsoft.com/cosmosdb/improve-search-relevance-with-semantic-reranking-and-bm25-score-projection-in-azure-cosmos-db/) — Semantic reranker·BM25 score projection GA 및 2027년 초 로드맵 (2026-11-17)
- 📰 [Simplify AI retrieval with embedding generation using Microsoft-Embedding-1](https://devblogs.microsoft.com/cosmosdb/microsoft-embedding-one/) — Microsoft-Embedding-1 멀티모달·Matryoshka·Multi-vector 벤치마크와 코드 예제 (2026-11-17)
- 📘 [Azure Cosmos DB Agent Kit](https://learn.microsoft.com/en-us/azure/cosmos-db/gen-ai/agent-kit) · [Hosted MCP Server (Preview)](https://learn.microsoft.com/en-us/azure/cosmos-db/gen-ai/hosted-mcp-server) · [Agent Memory Toolkit (Preview)](https://learn.microsoft.com/en-us/azure/cosmos-db/gen-ai/agent-memory-toolkit)
- 📘 [Semantic reranker](https://learn.microsoft.com/en-us/azure/cosmos-db/gen-ai/semantic-reranker) · [Generate embeddings](https://learn.microsoft.com/en-us/azure/cosmos-db/gen-ai/generate-embedding) · [Microsoft Embedding 1 (Preview)](https://learn.microsoft.com/en-us/azure/cosmos-db/gen-ai/microsoft-embedding-1) · [Azure Backup for Cosmos DB](https://learn.microsoft.com/en-us/azure/cosmos-db/long-term-retention-backup-introduction)

## Related sessions

- [BRK365 — Build self-optimizing AI agents with Azure Cosmos DB and Fabric](https://ignite.microsoft.com/en-US/sessions/BRK365) — Cosmos DB와 Microsoft Fabric을 결합해 멀티 에이전트의 성능·비용·지연을 관측하고 자기 최적화 피드백 루프를 구축하는 세션
- [BRK300 — Building agentic retrieval: From DIY to Foundry IQ](BRK300-building-agentic-retrieval-from-diy-foundry-iq.md) — Q&A에서 대비된 Azure AI Search·Foundry IQ 기반 분산 기업 데이터 대상 agentic retrieval 설계
- [BRK297 — The shift from RAG to context: Grounding agents with Foundry IQ](BRK297-shift-from-rag-context-grounding-agents-foundry-iq.md) — 단순 RAG를 넘어 다중 지식 소스를 에이전트 컨텍스트로 통합하는 Foundry IQ 접근법
- [BRK361 — Azure HorizonDB: Deep dive into architecture and internals](BRK361-azure-horizondb-deep-dive-into-architecture-internals.md) — PostgreSQL 기반 클라우드 네이티브 AI 데이터 레이어 선택지인 Azure HorizonDB(GA)의 아키텍처와 AI 기능
- [BRK306 — Fabric IQ: Trusted business context for enterprise AI](BRK306-fabric-iq-trusted-business-context-enterprise-ai.md) — Power BI 시맨틱 모델과 Fabric IQ 온톨로지로 운영 비즈니스 규칙·컨텍스트를 에이전트에 공급하는 구조

