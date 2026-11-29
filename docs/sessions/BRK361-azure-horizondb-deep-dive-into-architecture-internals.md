---
session_code: "BRK361"
title: "Azure HorizonDB: Deep dive into architecture and internals"
session_type: "Breakout"
topics: ["Data"]
catalog_tags: []
level: 200
speakers: ["Sandeep Lingam", "Rajesh Setlem", "Dave Byrne"]
session_url: "https://ignite.microsoft.com/en-US/sessions/BRK361"
video_url: "https://medius.microsoft.com/Embed/video-nc/423556a5-885c-42f0-993a-3b8057c6613c"
source_basis: ["catalog", "video"]
description: "Azure HorizonDB GA — compute · storage 를 나눈 아키텍처, Flexible Server 와의 차이 · 비용, PostgreSQL 안의 AI 기능, Fabric HorizonDB(Preview)까지 HorizonDB 세션 5개를 한 노트로."
tags: ["horizondb", "postgresql", "database", "architecture", "fabric"]
status: "done"
last_updated: 2026-11-29
---

# [BRK361] Azure HorizonDB: Deep dive into architecture and internals

`Breakout` · `L200` · Data · 45 min · Speakers: Sandeep Lingam, Rajesh Setlem, Dave Byrne
{ .dg-factsheet }

HorizonDB 는 이번 Ignite 의 주요 발표 중 하나로, 아래 세션들에서 다뤄졌습니다. 이 노트에서 종합해 정리합니다.

| 세션 | 다룬 내용 |
|---|---|
| **BRK361** Azure HorizonDB: Deep dive into architecture and internals | 아키텍처, 성능, 고객 사례(LSEG) |
| [THR884](https://ignite.microsoft.com/en-US/sessions/THR884) Two PostgreSQL services, one confident architecture decision | Flexible Server 와의 비교 · 비용 · 선택 기준 |
| [BRK370](https://ignite.microsoft.com/en-US/sessions/BRK370) Build integrated AI apps with Azure HorizonDB | PostgreSQL 안의 AI 기능 |
| [BRK359](https://ignite.microsoft.com/en-US/sessions/BRK359) Build intelligent PostgreSQL apps with Microsoft Fabric HorizonDB · [THR881](https://ignite.microsoft.com/en-US/sessions/THR881) Microsoft Fabric HorizonDB: One PostgreSQL endpoint for AI apps | Fabric HorizonDB (간단히) |

<!--
  범위: Azure AI & Apps 아키텍트 관점 · 고객 공유용. HorizonDB 가 무엇이고 언제 쓰나 + 데이터베이스로서의 특징(아키텍처) + PostgreSQL Flexible Server 와의 차이 · 비용 + AI 기능.
        Azure HorizonDB 자체를 먼저 다루고, Fabric HorizonDB 는 Key announcements 아래에 따로 간단히. 기여자 요청으로 HorizonDB 세션 5개를 BRK361 노트 하나에 모은 예외(이슈 #63 #17 #18 #64 #65, 라벨 horizondb).
  제외: 포털 · VS Code 데모 진행 과정, BRK370 의 고객 데모(의료 업무 에이전트) 세부, 업계 일반론.
  구성: 세션 발언을 옮기지 않고 서비스 자체를 소개하는 문체. 이미지 캡션에 캡처 시점은 쓰지 않음(출처 세션만).
  근거: 다섯 세션의 on-demand 영상(BRK370 은 공식 트랜스크립트, 나머지는 플레이어 자막) + 영상 화면의 슬라이드. 공식 덱은 공개되지 않음.
        성능 데모 애니메이션(brk361-tpcc-demo.webp)은 세션에서 재생된 녹화와 같은 원본 영상으로 만들었음(발표자 화면 없이 선명하게). 세션에 나오지 않은 자료는 쓰지 않음.
        현재 상태는 Ignite 2026 공식 블로그(Microsoft Community Hub)로 확인해 supplement 블록에 덧붙임.
-->

## TL;DR

> **Azure HorizonDB 가 GA** 됐습니다. 핵심은 **compute 와 storage 의 완전한 분리**입니다. 엔진은 그대로 PostgreSQL 이지만, 모든 compute 가 storage 하나를 공유해 노드를 늘려도 데이터를 복사하지 않고 storage 는 데이터만큼 자동으로 커집니다. 클라우드에 맞게 다시 설계한 이 구조에서 **zone 간 1ms 미만 commit, 약 5초 failover, 99.995% SLA, 최대 128 TB** 를 냅니다. 고가용성 · 대규모 · AI 를 함께 요구하는 Tier-1 워크로드를 겨냥하고, 비용은 vCore 단가가 아니라 HA · replica · storage · IOPS 를 포함한 전체 구성으로 비교해야 합니다.

## Top highlights

### 1. 아키텍처 — compute 와 storage 를 완전히 분리 {#architecture}

<figure markdown="span">
  ![Azure HorizonDB Architecture 슬라이드. 왼쪽에 commit latency 1ms 미만, 노드당 최대 192 vCores, 최대 storage 128 TB, read node 최대 15, failover 약 5초, availability SLA 99.995%. 오른쪽 클러스터에 Read-Write endpoint 가 Default Pool(Writer Node 와 HA Reader Node), Read-Only endpoint 가 Read Pool 1 · 2 를 가리키고, 그 아래 Zone Redundant WAL Storage, Zone Redundant Shared Data Storage, Zone Redundant Azure Storage 세 층](BRK361-azure-horizondb-deep-dive-into-architecture-internals/brk361-architecture.jpg)
  <figcaption>▶ BRK361 영상 — Azure HorizonDB Architecture</figcaption>
</figure>

**compute 와 storage 의 완전한 분리가 HorizonDB 를 cloud-native 로 만드는 핵심**이고, 아래의 성능 · 가용성 · 확장 · 비용 구조가 모두 여기서 나옵니다.

<figure markdown="span">
  ![PostgreSQL Architecture Evolution 슬라이드. On-premises 는 한 서버에 compute 와 storage 가 묶여 있고(Tightly coupled, Limited scalability, Management complexity), Azure Database for PostgreSQL 은 compute 에 managed disk 를 붙여 따로 키우고(External managed disk, Scale compute + storage separately, PaaS management), Azure HorizonDB 는 여러 compute 가 WAL 과 shared storage 를 공유(True compute / storage separation, Shared storage architecture, Zero data copy)](BRK361-azure-horizondb-deep-dive-into-architecture-internals/brk361-evolution.jpg)
  <figcaption>▶ BRK361 영상 — PostgreSQL Architecture Evolution</figcaption>
</figure>

- **이전 구조**: Flexible Server 는 compute 와 managed disk 를 따로 키울 수는 있지만, compute 를 하나 더 붙이려면 데이터를 복사해야 합니다.
- **HorizonDB**: 모든 compute 가 **WAL 과 storage 하나를 공유**합니다. compute 노드는 상태를 갖지 않아(stateless), compute 가 필요하면 compute 만, storage 가 필요하면 storage 만 늘립니다.
- **결과**: 노드 추가 · failover 가 데이터 복사 없이 끝나고(약 5초), replica 가 늘어도 storage 는 한 벌이며, storage 는 미리 정할 필요 없이 커집니다.

| 층 | 구성 | 특징 |
|---|---|---|
| Compute | **compute pool** 안의 stateless 노드. 클러스터에 writer 1개, reader 최대 15개 | 커뮤니티 PostgreSQL 그대로(같은 wire protocol · 확장, 지금 약 70개 확장). Read-Write endpoint 는 항상 writer 를, pool 마다 붙는 Read-Only endpoint 는 reader 로 연결을 분산합니다. read pool 은 크기를 달리해 여러 개 둘 수 있습니다. |
| WAL storage | zone redundant WAL 전용 서비스(Rust) | log 가 WAL storage 에 기록되면 commit 이 끝납니다("log as a database"). 페이지 flush 를 기다리지 않습니다. |
| Shared data storage | page server fleet. 데이터를 shard 로 나눠 로컬 NVMe 에 캐시 | WAL 을 받아 페이지를 최신으로 유지하고, 1ms 안팎으로 페이지를 내줍니다. |
| Azure Storage | zone redundant Blob | 내구성. 시작은 8MB 이고 데이터만큼 자동으로 커집니다. |

storage 의 세 층은 **기본으로 모두 zone redundant** 이고, 선택하는 옵션이 아닙니다. 사용자는 **클러스터**(인증 · 네트워크 · 백업 · PostgreSQL 버전)를 정하고 **pool** 의 크기(vCore, 노드 수, HA, parameter group)를 정하면 되며, 노드는 서비스가 관리합니다.

<figure markdown="span">
  ![Low Commit Latency 슬라이드. PostgreSQL 은 Primary 의 WAL write, Standby 로 WAL send, Standby 의 WAL write, ACK 까지 4번의 직렬 hop 이 필요하고, Azure HorizonDB 는 Writer Node 가 zone 세 곳에 걸친 Zone Resilient WAL Storage 에 majority quorum write 한 번으로 commit. 아래에 WAL storage 의 commit latency 1ms 미만(여러 availability zone)과 Append-only writes, io_uring and Kimojio, Optimized for tail reads, WAL Archival](BRK361-azure-horizondb-deep-dive-into-architecture-internals/brk361-commit-latency.jpg)
  <figcaption>▶ BRK361 영상 — Low Commit Latency</figcaption>
</figure>

**성능을 만드는 설계**

- **storage 일을 compute 에서 떼어 냄**: checkpoint, dirty page flush 같은 storage 작업을 전용 서비스로 옮겨, compute 는 쿼리에만 씁니다. 이것만으로 order of magnitude 수준의 성능 여유가 생깁니다.
- **commit 은 한 번의 round trip**: 일반 PostgreSQL HA 는 primary 와 standby 가 각자 WAL 을 써서 4 hop 이 필요합니다. HorizonDB 는 WAL 을 여러 zone 의 storage 노드에 동시에 보내고 과반이 받으면 commit 합니다. 모든 가용 리전에서 zone 간 1ms 미만입니다.
- **WAL 경로 최적화**: append-only 쓰기, NVMe 에 직접 쓰기, io_uring 위의 자체 async runtime 을 씁니다. 오래된 WAL 은 geo-redundant storage 로 내려보냅니다.
- **write amplification 감소**: checkpoint 뒤 처음 건드린 페이지를 통째로 WAL 에 쓰는 full page write 대신 delta 만 보냅니다.
- **캐시 계층**: shared buffers → compute 의 on-disk 확장 캐시 → page server 의 메모리 · NVMe → Azure Storage 순서입니다. 데이터가 compute 메모리에 다 안 들어가도 낮은 지연으로 읽습니다.

<figure markdown="span">
  ![Fast Failover 슬라이드. PostgreSQL 은 failover 뒤 old primary 의 WAL 이 갈라져(Diverged WAL) rewind 하거나 다시 초기화해야 해서 downtime window 가 길고, Azure HorizonDB 는 zone 2 의 New Writer Node 로 failover 한 뒤 예전 노드가 Reader Node 로서 공유 WAL 을 읽어 바로 다시 합류(Old Writer Node rejoins directly, stateless compute)](BRK361-azure-horizondb-deep-dive-into-architecture-internals/brk361-failover.jpg)
  <figcaption>▶ BRK361 영상 — Fast Failover</figcaption>
</figure>

**가용성과 확장**

- **failover 와 되돌리기**: 일반 PostgreSQL 은 old primary 가 돌아오면 `pg_rewind` 로 timeline 을 맞춰야 해서 오래 걸립니다. HorizonDB 는 WAL 을 공유하므로, 돌아온 노드는 WAL 을 다시 읽기만 하면 됩니다. failover 와 되돌리기를 여러 번 해도 긴 중단이 없습니다.
- **zone 장애**: WAL 은 과반 기록이라 zone 하나가 죽어도 쓰기가 계속됩니다. page server 도 다른 zone 으로 넘어가고, 돌아온 zone 은 Azure Storage 에서 캐시만 다시 채웁니다.
- **storage 자동 확장 · 재배치**: 데이터가 늘면 shard 를 자동으로 추가합니다. 특정 page server 가 바빠지면 hot shard 를 옮기고, shard 하나가 너무 뜨거우면 잘게 나눠 흩어 놓습니다. 모두 워크로드가 모르게 진행됩니다.
- **보안**: storage 서비스는 모두 Rust 로 만들었고, page server 의 WAL 재적용은 Hyperlight 기반 격리 컨테이너 안에서 돌려 tenant 간 영향을 막습니다. 사용자 쪽으로는 Entra 인증, private endpoint, customer-managed key 를 지원합니다.

<figure markdown="span">
  ![Azure HorizonDB Smart Storage Scaling 슬라이드. stateless compute 가 GetPage@LSN 으로 page server 에서 페이지를 가져오고, page server 들에 shard 가 나뉘어 있으며, 한 page server 가 뜨거워지면 shard 를 통째로 여유 있는 page server 로 옮겨 rebalance](BRK361-azure-horizondb-deep-dive-into-architecture-internals/brk361-storage-scaling.jpg)
  <figcaption>▶ BRK361 영상 — Azure HorizonDB Smart Storage Scaling</figcaption>
</figure>

### 2. 성능 — 같은 compute 에서 8배 {#performance}

<figure markdown="span">
  ![HammerDB TPROC-C 테스트 결과 화면. new orders per minute 기준 self-hosted PostgreSQL 52,167 NOPM, Azure HorizonDB 427,770 NOPM. Azure HorizonDB is up to 8x faster than self-hosted PostgreSQL on identical compute & cost-equivalent storage. 조건: 같은 64-vCore Intel Xeon Platinum 8573C(Azure Edsv6), PostgreSQL 17.11, HA across 2 availability zones, warehouse 95,000개(9.1 TB), 가상 사용자 512. 각주: 공식 TPC-C 결과 아님, 15분 ramp-up 뒤 45분 측정, 427,770 ÷ 52,167 ≈ 8.2x](BRK361-azure-horizondb-deep-dive-into-architecture-internals/brk361-tpcc-result.jpg)
  <figcaption>▶ BRK361 영상 — 녹화 데모 결과: self-hosted PostgreSQL vs Azure HorizonDB</figcaption>
</figure>

??? example "녹화 데모 재생 — 적재 · 검증 · 동시 실행 과정 (애니메이션, 시간 압축)"
    <figure markdown="span">
      ![HammerDB TPROC-C 녹화 데모(애니메이션). 같은 구성의 self-hosted PostgreSQL(primary · standby, 각자 Premium SSD v2)과 Azure HorizonDB(writer · reader, 공유 zone-resilient storage)를 2개 zone 에 두고, warehouse 95,000개(9.1 TB)를 양쪽에 적재해 VS Code 에서 9개 테이블 · 약 476억 행이 같은지 확인한 뒤, 가상 사용자 512로 HammerDB TPROC-C 를 동시에 실행. 마지막 결과는 self-hosted PostgreSQL 52,167 NOPM, Azure HorizonDB 427,770 NOPM 으로 up to 8x faster. 조건: 64-vCore Intel Xeon Platinum 8573C(Azure Edsv6), PostgreSQL 17.11, HA across 2 availability zones, 공식 TPC-C 결과 아님, 시간 압축](BRK361-azure-horizondb-deep-dive-into-architecture-internals/brk361-tpcc-demo.webp)
      <figcaption>▶ BRK361 영상 — 녹화 데모: self-hosted PostgreSQL vs Azure HorizonDB (시간 압축)</figcaption>
    </figure>

같은 compute 와 비용이 같은 storage 위에서 **2개 zone HA 구성끼리** 비교한 결과입니다. 공식 TPC-C 결과가 아니라 TPC-C 에서 파생한 HammerDB 워크로드입니다.

!!! supplement "세션 외 보충 · Microsoft Community Hub (2026-11-17)"
    [HorizonDB: PostgreSQL for enterprises, developers, and agents on Azure and Fabric](https://techcommunity.microsoft.com/blog/adforpostgresql/horizondb-postgresql-for-enterprises-developers-and-agents-on-azure-and-fabric/4573498) — 같은 8배 벤치마크는 **Korea Central** AZ 1 · 2 에서 돌렸습니다.

### 3. Flexible Server 와의 차이 · 비용 {#vs-flexible}

<figure markdown="span">
  ![Side by Side, by the Numbers 슬라이드. Flexible Server 는 Burstable · D · E series 서버당 최대 192 vCores, vCore 당 메모리 4 GiB(D) · 6.75–9.5 GiB(E), storage 32 GiB–64 TiB 를 직접 할당, read replica 최대 5개(각자 사본), failover 60–120초, zone-redundant HA 일 때 SLA 99.99%, PostgreSQL 11–18, vCore 시간당 $0.112(D) · $0.149(E). Azure HorizonDB 는 노드당 최대 192 vCores, vCore 당 8 GiB + vCore 당 40 GiB NVMe cache, storage 최대 128 TB 자동 증가 · IOPS 설정 없음, readable replica 최대 15개(공유 사본 하나), failover 약 5초, SLA 99.995%, PostgreSQL 17(18 은 GA 시점 Preview), vCore 시간당 $0.183(E series 대비 +23%). 출처는 Microsoft Learn 과 Azure Retail Prices API(East US, pay-as-you-go, compute only, 2026년 11월)](BRK361-azure-horizondb-deep-dive-into-architecture-internals/thr884-side-by-side.jpg)
  <figcaption>▶ THR884 영상 — Side by Side, by the Numbers (가격: East US, pay-as-you-go, compute only)</figcaption>
</figure>

두 서비스는 **같은 PostgreSQL dialect · driver · library** 를 쓰고, 둘 다 완전 관리형에 엔터프라이즈 보안을 갖췄습니다. 차이는 **누가 용량을 계획하느냐**와 **고가용성 · 확장을 어떻게 얻느냐**입니다.

- **운영**: Flexible Server 는 VM 계열 · storage 크기 · IOPS · HA · replica 를 사용자가 정하고, IOPS 를 낮게 잡으면 성능이 떨어집니다. HorizonDB 는 vCore 만 고르면 메모리는 1:8 로 따라오고, storage 와 IOPS 는 서비스가 관리합니다.
- **비용 구조**: vCore 단가만 비교할 수 없습니다(슬라이드의 compute 단가는 HorizonDB 가 E series 대비 약 23% 높음). Flexible Server 는 primary · standby · replica 가 각자 storage 를 가져, primary + standby + replica 구성이면 storage 를 세 벌 냅니다. 프로비저닝한 IOPS 도 쓰지 않아도 냅니다. HorizonDB 는 **데이터 한 벌만, IOPS 는 따로 내지 않습니다.** 그래서 HA · 성능 요구가 같은 구성에서는 HorizonDB 가 더 쌀 수도 있습니다.
- **AI**: 둘 다 `azure_ai` 확장으로 SQL 에서 모델을 부를 수 있습니다. Flexible Server 는 Foundry 에 모델을 배포하고 PostgreSQL 에 등록해야 하고, HorizonDB 는 체크박스로 모델을 붙입니다 → [AI 기능](#ai)
- **옮겨 가기**: Azure PostgreSQL 마이그레이션 도구로 Flexible Server 에서 HorizonDB 로 사실상 중단 없이 옮길 수 있어, **작게 Flexible Server 로 시작해 커지면 HorizonDB 로** 가는 길도 열려 있습니다.

<figure markdown="span">
  ![Lead with Azure HorizonDB When 슬라이드. Oracle workloads(노드당 192 vCores, Oracle → PG), New AI applications(relational, vector, graph, document 를 한 엔진에서 4-in-1), Fast failover and HA(약 5초, 99.995% SLA), Read scale-out(공유 사본 하나 위 readable replica 15개), Write-heavy spiky IO(1ms 미만 commit, IOPS 프로비저닝 없음), Unpredictable storage(128 TB 까지 자동 증가). The better fit for memory-optimized, Tier-1 workloads](BRK361-azure-horizondb-deep-dive-into-architecture-internals/thr884-horizondb-when.jpg)
  <figcaption>▶ THR884 영상 — Lead with Azure HorizonDB When…</figcaption>
</figure>

**Flexible Server 로 시작할 때**: 오픈소스 PostgreSQL 과의 완전한 호환이 가장 중요할 때, 새 PostgreSQL 버전을 바로 쓰고 싶을 때(PostgreSQL 11–18, 새 버전 day-zero), 단일 서버를 가장 싸게(Burstable · D series, stop/start) 돌릴 때입니다. 작고 burst 가 있는 워크로드나 일반 OLTP 가 여기에 맞습니다.

### 4. PostgreSQL 안의 AI 기능 {#ai}

바뀌는 운영 데이터를 바탕으로 AI 가 답하는 데 필요한 임베딩 생성 · 검색 · 그래프 탐색 · 모델 호출을 **데이터베이스 하나 안에서** 처리합니다.

| 기능 | 상태 | 설명 |
|---|---|---|
| [AI model management](https://learn.microsoft.com/en-us/azure/horizondb/ai/ai-model-management) | Public Preview | limited public preview 에서 public preview 로 넓어졌습니다. 클러스터를 만들 때 켜면 Foundry 의 기본 chat · embedding · reranking 모델이 연결되고, 필요한 확장과 AI 함수가 설치됩니다. endpoint 등록이나 key 관리 없이 SQL 에서 바로 모델을 부르고, 쓴 만큼 냅니다. Foundry 모델을 직접 등록해 함께 쓸 수도 있습니다. |
| [AI pipelines](https://learn.microsoft.com/en-us/azure/horizondb/ai/ai-pipelines) | 미언급 | 문서를 자르고(chunk) 임베딩해 테이블에 쓰는 과정을 SQL 한 문장으로 정의해 데이터베이스 안에서 돌립니다. 데이터가 바뀔 때 자동으로 돌게 할 수 있고, `pg_durable`(Durable Functions)로 단계마다 checkpoint 를 남겨 모델 호출이 실패해도 재시도합니다. 요청 시점이 아니라 **미리** 맥락을 만들어 두는 방식입니다. |
| [Vector · full-text · hybrid search](https://learn.microsoft.com/en-us/azure/horizondb/ai/ai-search-overview) | 미언급 | vector 검색(DiskANN)은 뜻으로, `pg_textsearch` 의 BM25 는 인증서 번호 같은 정확한 용어로 찾습니다. `ai.search()` 함수 하나가 두 결과를 순위 위치로 합치고(Reciprocal Rank Fusion), 옵션 하나로 cross-encoder 재정렬까지 붙입니다. DiskANN 은 spherical quantization 으로 vector 를 메모리에 압축해 담아, HNSW 보다 throughput 은 높고 latency 는 낮습니다(Microsoft 자체 측정). |
| [Knowledge graph (Apache AGE)](https://learn.microsoft.com/en-us/azure/horizondb/ai/ai-overview) | 미언급 | 관계를 그래프로 이어 검색만으로는 놓치는 조건을 찾습니다. 예를 들어 공급업체 → 공장 → 점검 결과를 따라가면, 검색으로는 3위였던 공급업체가 공장의 미해결 점검 결과 때문에 후보에서 빠집니다. 그래프를 만드는 primitive 가 새로 들어갔고, AGE 의 merge 가 약 190배 빨라졌습니다(입력 100만 건, distinct vertex 10만 개 ingestion 테스트). |

<figure markdown="span">
  ![AI pipelines 슬라이드. ai.create_pipeline 으로 source(documents 테이블, updated_at 기준 증분), steps(ai.chunk, ai.embed), trigger on_change, sink(doc_chunks)를 정의하고 ai.run 으로 실행. Durable pipeline graph 에서 embed 단계가 재시도 후 완료되고 checkpoint 가 유지됨. Powered by Durable Functions(pg_durable)](BRK361-azure-horizondb-deep-dive-into-architecture-internals/brk370-ai-pipelines.jpg)
  <figcaption>▶ BRK370 영상 — AI pipelines</figcaption>
</figure>

<figure markdown="span">
  ![Hybrid search and semantic ranking 슬라이드. Vector rank(DiskANN)와 Full-text rank(BM25) 두 목록을 1/(60+rank) 합으로 융합(Reciprocal Rank Fusion)하면 두 검색 모두에 나온 Supplier F 가 3위로 오르고, 선택적인 2단계 Semantic ranking(ai.rank)이 상위 결과를 다시 정렬. 한 SQL 함수 SELECT ai.search('gmp cert')](BRK361-azure-horizondb-deep-dive-into-architecture-internals/brk370-hybrid-search.jpg)
  <figcaption>▶ BRK370 영상 — Hybrid search and semantic ranking</figcaption>
</figure>

<figure markdown="span">
  ![Faster graph writes 슬라이드. Merge ingestion(입력 100만 건, distinct vertex 10만 개) 테스트에서 약 190배 빨라져 906.3초에서 4.8초로 단축](BRK361-azure-horizondb-deep-dive-into-architecture-internals/brk370-graph-writes.jpg)
  <figcaption>▶ BRK370 영상 — Faster graph writes</figcaption>
</figure>


## Why it matters

- PostgreSQL 을 클라우드에서 크게 쓰려면 지금까지는 **HA 를 위해 데이터를 한 벌 더 두고, 읽기를 늘리려면 replica 마다 복사**해야 했습니다. HorizonDB 는 이 비용과 복잡도를 storage 계층으로 옮겨, 애플리케이션 입장에서는 여전히 커뮤니티 PostgreSQL 입니다.
- **에이전트가 데이터베이스에 바라는 것도 결국 성능 · 확장 · 보안 · 가용성**입니다. HorizonDB 는 여기에 vector · 전문 검색 · 그래프 · 모델 호출을 한 엔진에 넣어, 별도 검색 · 벡터 · 그래프 저장소를 붙이지 않는 구성을 가능하게 합니다.
- 고객 입장에서는 **"Flexible Server 냐 HorizonDB 냐"** 를 비용표가 아니라 워크로드 신호(HA 요구, 읽기 확장, 쓰기 burst, 데이터 증가, AI 기능)로 고르게 됐습니다.

## Customer scenarios

### London Stock Exchange Group (LSEG)

<figure markdown="span">
  ![Faster, more predictable API performance 슬라이드(LSEG Data & Analytics). 비교한 시스템 대비 지연 개선 P50 +27.8%, P95 +34.0%, P99 +39.4%, median throughput +38.7%, 평가 데이터셋 20 TB 이상(인덱스 전 약 8 TB 단일 테이블 포함)](BRK361-azure-horizondb-deep-dive-into-architecture-internals/brk361-lseg-results.jpg)
  <figcaption>▶ BRK361 영상 — LSEG: Faster, more predictable API performance</figcaption>
</figure>

- **누구인지**: 매출의 상당 부분을 데이터 상품 판매에서 내는 금융 데이터 기업입니다. Microsoft 와 10년 전략 제휴를 맺었고, private preview(약 1년 전)부터 HorizonDB 를 함께 검증했습니다.
- **문제**: 수 PB 의 데이터, 시간당 수십억 행이 바뀌는 데이터 플랫폼을 lakehouse(Delta Parquet) 중심으로 운영해 왔는데, 고객이 **API 와 MCP 로 AI 에서 데이터를 쓰려면** 지연이 낮은 서빙 계층이 필요했습니다. lakehouse 위에 바로 MCP 서버를 얹는 대신 별도 서빙 계층을 두기로 했습니다.
- **HorizonDB 를 고른 이유**: 표준 PostgreSQL, 수요에 따라 늘리는 compute, 자동으로 커지는 storage, 직접 관리할 storage 가 없음(sharding 이 내부에서 처리됨). 부하가 들쭉날쭉해 탄력적 확장이 비용 관리에도 중요했습니다.
- **결과**: 기존 PostgreSQL 솔루션보다 성능이 크게 좋았고, 내년부터 HorizonDB 에 워크로드를 계속 옮길 계획입니다.

### Pediatric Associates Family of Companies

의료 그룹 Pediatric Associates 는 업무를 모듈형 **skill** 로 나눈 에이전트 플랫폼을 HorizonDB 위에 만들었습니다. HorizonDB 에서 DiskANN 으로 요청의 뜻에 맞는 skill 을 찾고, BM25 로 정확한 용어를 보강하고, Apache AGE 로 skill 사이의 의존 관계를 따라갑니다. 카탈로그에 없는 skill 이 필요한 요청은 실패하고, skill 을 등록하면 곧바로 찾아 씁니다.

## Key announcements

| 항목 | 상태 | 설명 |
|---|---|---|
| [Azure HorizonDB](https://techcommunity.microsoft.com/blog/adforpostgresql/horizondb-postgresql-for-enterprises-developers-and-agents-on-azure-and-fabric/4573498) | GA | → [아키텍처](#architecture) · [성능](#performance) · [Flexible Server 와의 차이](#vs-flexible) |
| [Microsoft Fabric HorizonDB](https://techcommunity.microsoft.com/blog/ADforPostgreSQL/introducing-microsoft-fabric-horizondb-serverless-postgresql-for-applications-an/4572455) | Public Preview | → [아래에서 따로 소개](#fabric) |
| [AI model management](https://learn.microsoft.com/en-us/azure/horizondb/ai/ai-model-management) | Public Preview | → [AI 기능](#ai) |

!!! supplement "세션 외 보충 · Microsoft Community Hub (2026-11-17)"
    [HorizonDB: PostgreSQL for enterprises, developers, and agents on Azure and Fabric](https://techcommunity.microsoft.com/blog/adforpostgresql/horizondb-postgresql-for-enterprises-developers-and-agents-on-azure-and-fabric/4573498)

    - Azure HorizonDB 는 GA 시점에 **13개 Azure 리전**(Americas · Europe · Asia Pacific)에서 제공되고, Fabric HorizonDB 는 Fabric 리전 전반에서 Preview 입니다. 리전 목록은 글에 나오지 않습니다.
    - 새 **Azure Database Migration Service** 가 AWS · Google Cloud · 온프레미스 · Azure VM 의 PostgreSQL 을 HorizonDB 로 온라인 이전합니다.

### Microsoft Fabric HorizonDB — serverless PostgreSQL in Fabric {#fabric}

!!! preview "Public Preview"
    Microsoft Fabric HorizonDB — Fabric 안의 serverless PostgreSQL

<figure markdown="span">
  ![Microsoft Fabric HorizonDB 슬라이드(Public Preview). 프로비저닝은 수 초, 5분 idle 뒤 auto-pause, 최대 storage 4 TB, Fabric 과 3가지 데이터 경로, 확장 5개 사전 설치. Fabric HorizonDB 는 serverless compute 와 PostgreSQL 최적화 storage(최대 4 TB) 위에 vector · pg_diskann · pg_textsearch · pg_fabric_fdw · azure_ai 확장을 두고, OneLake 와는 Mirroring(비동기 변경 복제), Query Fabric data(로컬 사본 없이), Load Fabric data(Copy job)로 연결. Microsoft Foundry 의 AI 모델을 사용](BRK361-azure-horizondb-deep-dive-into-architecture-internals/thr881-fabric-horizondb.jpg)
  <figcaption>▶ THR881 영상 — Microsoft Fabric HorizonDB</figcaption>
</figure>

Azure HorizonDB 와 **같은 아키텍처**를 쓰지만, vCore 를 정하고 늘 켜 두는 PaaS 가 아니라 Fabric 안의 **serverless** 데이터베이스입니다.

- **쓰는 만큼만**: 몇 초 만에 만들어지고, 쿼리가 없으면 5분 뒤 compute 가 멈춥니다. 멈춰 있는 동안에는 저장 용량만 냅니다. 데이터베이스 이름만 정하면 만들어집니다.
- **OneLake 와 연결**: 넣은 데이터는 거의 실시간으로 OneLake 에 mirroring 됩니다. warehouse · lakehouse 의 테이블은 메타데이터만 가져와 PostgreSQL 에서 로컬 테이블과 join 할 수 있고(`pg_fabric_fdw`), 분석이 끝난 데이터는 다시 PostgreSQL 로 가져올 수 있습니다.
- **Preview 제약**: 데이터베이스는 **4 TB** 까지이고, GA 무렵(몇 달 뒤) Azure HorizonDB 수준으로 늘릴 계획입니다. Fabric tenant 관리자가 preview 워크로드를 켜 줘야 쓸 수 있습니다.

**언제 쓰나**: 운영 데이터와 Fabric 의 분석 데이터를 한 PostgreSQL 연결로 다루는 앱, 그리고 쓰는 시간이 들쭉날쭉해 늘 켜 둘 필요가 없는 데이터베이스입니다. 늘 켜 두고 크게 키우는 미션 크리티컬 워크로드는 Azure HorizonDB 쪽입니다.

## Caveats & open questions

- 성능 수치는 모두 Microsoft · 고객의 자체 테스트입니다. 8배는 [위 조건](#performance)에서 돌린 HammerDB TPROC-C 결과(공식 TPC-C 결과 아님)이고, LSEG 수치는 "comparable systems tested" 대비이고 비교 대상 시스템은 밝히지 않았습니다.
- **PostgreSQL 버전**: 17 · 18 을 고를 수 있지만, Flexible Server 와의 비교표(THR884)는 18 을 "GA 시점 Preview" 로 표시합니다. 새 버전이 필요하면 지원 상태를 먼저 확인해야 합니다.
- 가격은 THR884 슬라이드 기준 **East US, pay-as-you-go, compute 만**입니다. storage · 백업 · AI 모델 사용료는 포함되지 않았고, 한국 리전 가격과 제공 여부는 따로 확인해야 합니다.
- AI pipelines · hybrid search · knowledge graph 의 제공 상태(GA · Preview)는 확인되지 않았습니다.
- 확장은 "약 70개" 로, Flexible Server 의 확장 목록과 같지 않을 수 있습니다. 쓰는 확장이 있는지 먼저 확인해야 합니다.

## Resources

- 🎥 Session: https://ignite.microsoft.com/en-US/sessions/BRK361
- ▶ On-demand video: https://medius.microsoft.com/Embed/video-nc/423556a5-885c-42f0-993a-3b8057c6613c

**연계 세션 영상**

- THR884 — https://ignite.microsoft.com/en-US/sessions/THR884
- BRK370 — https://ignite.microsoft.com/en-US/sessions/BRK370
- BRK359 — https://ignite.microsoft.com/en-US/sessions/BRK359
- THR881 — https://ignite.microsoft.com/en-US/sessions/THR881

**공식 소개 글**

- [HorizonDB: PostgreSQL for enterprises, developers, and agents on Azure and Fabric](https://techcommunity.microsoft.com/blog/adforpostgresql/horizondb-postgresql-for-enterprises-developers-and-agents-on-azure-and-fabric/4573498) (2026-11-17)
- [Introducing Microsoft Fabric HorizonDB: Serverless PostgreSQL for applications, analytics, and AI](https://techcommunity.microsoft.com/blog/ADforPostgreSQL/introducing-microsoft-fabric-horizondb-serverless-postgresql-for-applications-an/4572455) (2026-11-17)

## Related sessions

- [THR923 — What's new for open-source data on Azure?](https://ignite.microsoft.com/en-US/sessions/THR923) — HorizonDB 를 포함한 오픈소스 데이터 서비스 전체 소식
- [LIVE127 — Azure HorizonDB: Enterprise-Scale PostgreSQL](https://ignite.microsoft.com/en-US/sessions/LIVE127) — GA 인터뷰와 짧은 데모
