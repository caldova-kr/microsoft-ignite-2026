---
session_code: "BRK420"
title: "Deploy and run Microsoft Foundry models and agents on AKS"
session_type: "Breakout"
topics: ["Cloud & AI"]
catalog_tags: []
level: 200
speakers: ["Brendan Burns", "Jorge Palma"]
session_url: "https://ignite.microsoft.com/en-US/sessions/BRK420"
video_url: "https://medius.microsoft.com/Embed/video-nc/43846ccd-0d47-48cd-a0b0-b02bb589c916"
source_basis: ["catalog", "video", "slides"]
description: "Microsoft Foundry 의 오픈웨이트 모델과 hosted agent 를 기존 AKS 클러스터와 엣지(Flex nodes)에 배포·격리·통제하는 통합 경로와 관리형·직접 관리 선택 기준."
tags: ["aks", "aks-ai-manager", "foundry", "hosted-agents", "flex-nodes", "agent-grid", "open-weight"]
status: "done"
last_updated: 2026-11-30
---

# [BRK420] Deploy and run Microsoft Foundry models and agents on AKS

`Breakout` · `L200` · Cloud & AI · 45 min · Speakers: Brendan Burns, Jorge Palma
{ .dg-factsheet }

<!--
  범위: 고객 · 아키텍트 공유용(Azure AI & Apps — 런타임 선택 · 아키텍처 · 실행 제어 관점)과 팀 내부 기술 공유용(AI 개발자 + AKS 플랫폼 엔지니어 실무 관점)을 함께 담음.
  중점: AKS AI Manager for Foundry / Run Foundry models on AKS / Run Foundry hosted agents on AKS / Flex nodes for AKS & 베어메탈 온프레미스 이전 / Agent Grid 네트워크 · MCP 통제 및 최소 권한(Q&A) / Caldova Pharmaceuticals 엔드투엔드 데모 / 관리형(Foundry) vs 자체 관리(AKS) 선택 기준(Q&A) / Azure AI Core 프리미티브 & 아키텍처 비전.
  제외: 데모 클릭 · 화면 전환 중계, 마지막 Azure 전체 포트폴리오(Copilot · Fabric · Agent 365) 원론 설명.
  구성: 기능 흐름 중심 Breakout(Key announcements 를 Session summary 흐름 SVG + 표로 통합 + Architecture + Demo highlights 패턴).
  근거: on-demand 영상(플레이어 영어 자막 + 화면 확인) + 공식 슬라이드. 현재 상태 · 상세 문서는 Microsoft Learn · Ignite 2026 공식 블로그로 확인해 supplement 블록에 확인 일자와 함께 덧붙임.
-->

Microsoft Azure 의 클라우드 네이티브 · Kubernetes · 오픈소스 · Azure Linux 를 담당하는 Corporate Vice President **Brendan Burns** 와 Principal PM Lead **Jorge Palma** 가 함께 발표했습니다.

## TL;DR

> **Foundry 의 개발자 경험을 그대로 쓰면서, 모델과 에이전트를 내 AKS 클러스터와 온프레미스 엣지까지 직접 통제해 운영하는 경로를 소개한 세션입니다.** 중간 계층인 **AKS AI Manager for Foundry**(`Announcing`)를 통해 기존 AKS 에 오픈웨이트 모델 추론 · 파인튜닝(`Limited Public Preview`), micro-VM 격리 hosted agent(`Limited Public Preview`), Flex nodes(`Public Preview`) 기반 엣지 배포와 Agent Grid 통제를 한 흐름으로 묶었습니다.

<figure markdown="span">

  ![From cloud platform to AI infrastructure 슬라이드. 세 가지 NEW 항목으로 AKS AI Manager(GPU 활용 극대화와 추론·에이전트 통합 관리), Run Foundry models on Kubernetes(기존 Kubernetes 도구로 오픈웨이트 모델 추론·post-training 실행), Agents on infrastructure you govern(Foundry hosted agents on AKS, 세션별 micro-VM 격리 및 기존 네트워크·정책·용량 제어 적용)이 나열됨](BRK420-deploy-run-microsoft-foundry-models-agents-aks/foundry-aks-overview.jpg)

  <figcaption>▶ 영상 — From cloud platform to AI infrastructure: AKS AI Manager · 모델 · hosted agent 세 가지 신규 발표</figcaption>
</figure>

**세션 다시 보기**: [온디맨드 영상과 영어 자막](https://medius.microsoft.com/Embed/video-nc/43846ccd-0d47-48cd-a0b0-b02bb589c916) · [공식 발표 슬라이드](https://medius.microsoft.com/video/asset/PPT/43846ccd-0d47-48cd-a0b0-b02bb589c916) — 데모 클릭 절차와 마지막 Azure 전체 포트폴리오(Copilot · Fabric · Agent 365) 개요는 영상에서 확인할 수 있습니다.

## Why it matters

**에이전트는 기존 앱과 성격이 다른 완전히 새로운 워크로드입니다.** 정해진 코드를 반복 실행하는 대신 실행 중에 스스로 작업(워크로드)을 만들어 냅니다. 실시간 컨텍스트를 유지하려면 컴퓨트 · 스토리지 · 네트워크에 고속으로 접근해야 하고, 다루는 데이터와 업무 프로세스 가까이 놓여야 하므로 실행 위치도 클라우드 · 온프레미스 · 엣지로 넓어집니다. 비용과 통제권 때문에 오픈소스 · 오픈웨이트를 찾는 흐름도 커지고 있습니다.

애플리케이션을 만들고 운영하는 방식 자체도 바뀌고 있습니다.

<figure markdown="span">

  ![AI is changing how applications are built and run 슬라이드. Gartner 인용 수치 네 가지 — 인프라 지출의 55% 가 추론 지원(2026-08), AI 워크로드의 95% 가 Kubernetes 에서 실행(2025), 2028년까지 워크로드의 50% 를 오픈웨이트 모델이 처리(2026-09), 조직의 80% 가 온프레미스·클라우드·엣지에 걸쳐 AI 배포(2026-09)](BRK420-deploy-run-microsoft-foundry-models-agents-aks/ai-workloads-shift.jpg)

  <figcaption>▶ 영상 — AI is changing how applications are built and run (Gartner 조사 인용)</figcaption>
</figure>

- **처음부터 분산 시스템**: 과거에는 모놀리스를 마이크로서비스로 쪼개며 분산 구조로 넘어갔습니다. 반면 AI 워크로드는 대형 모델의 멀티 GPU 분산 추론이든 에이전트 병렬 플릿 실행이든 출발점부터 분산 시스템입니다.
- **GPU 부족과 빠른 변화 속 Kubernetes**: CPU 예산이 GPU 추론으로 옮겨 가고, 컨테이너 생태계 초창기처럼 새 프로젝트와 모델이 쏟아지고 있습니다. GPU 용량을 구하기 어려운 현실에서 용량이 있는 클라우드 · 온프레미스로 옮길 수 있는 이식성과 빠른 반복, GPU 인식 스케줄링이 Kubernetes 선택의 이유입니다.
- **Helm 차트 하나의 이론과 운영 현실의 간극**: 시작은 Helm 차트 하나로 쉬워 보입니다. 하지만 실제 운영에서는 Ray · KAITO · vLLM · Kueue 같은 프로젝트 10여 개를 직접 조합하고 GPU 풀(MIG · GB200 · GB300) · 캐싱 · 격리 · egress 통제 · 관측성까지 맞춰야 합니다.

이미 규제 승인을 마친 AKS 를 운영하는 조직이 **Foundry 의 개발자 경험을 쓰면서도 인프라 · 네트워크 · 데이터 주권을 그대로 쥐게** 하는 것이 이번 통합의 출발점입니다.

세션 Q&A 에서는 관리형과 직접 관리 런타임을 양자택일이 아닌 **슬라이더(continuum)** 로 설명했습니다.

- **서버리스 모델 API (토큰 과금)**: 초기 도입이나 간헐적 호출에 맞습니다. 모델을 상시 띄워 둘 필요 없이 필요한 토큰만 쓰고 끝냅니다.
- **BYO AKS (자체 관리 GPU)**: 호출량이 임계치를 넘어 상시 서빙 비중이 커지면 유리합니다. 기존 AKS GPU 풀에 Reserved Instances · Savings Plans 나 자체 하드웨어(Flex nodes)를 결합해 월별 비용을 예측 가능하게 통제합니다. 같은 모델과 배포 흐름으로 두 모드를 오갈 수 있습니다.
- **엣지 로컬 전처리**: 공장에서 소형 비전 모델로 영상을 먼저 텍스트로 바꿉니다. 민감한 원본 영상이 외부로 나가지 않고, 네트워크 전송량과 상위 LLM 처리 비용도 함께 줄어듭니다.

## Customer scenarios

### Caldova Pharmaceuticals(가상 기업) — 규제 제조 현장의 장애 조사 단축

세션의 엔드투엔드 데모는 **Caldova Pharmaceuticals** 라는 가상 제약 제조사를 배경으로 진행됩니다(실제 고객사가 아닌 데모 시나리오입니다). 여러 지역에 걸쳐 이미 규제 승인을 마친 AKS 를 클라우드와 온프레미스에서 함께 운영 중입니다. 문제는 생산라인의 반복적인 미세 중단(micro-stop)으로, 수동 근본 원인 분석(RCA)에 최장 40시간 이상, 장비 재시작만 해도 최소 20분이 걸렸습니다.

<figure markdown="span">

  ![Fix the incidents behind recurring micro-stops 슬라이드. 왼쪽 The problem 에 가상 제약사 규모(4 plants, 120 lines, 2 shifts, 라인·교대당 약 40회 중단·약 70초, 중단 시간 절반 단축 시 하루 47 line-hours 회복 — 거의 3개 라인 분량), 오른쪽 Why Caldova chose an open-weight model 에 Open weights(자체 검토 장애 이력 튜닝), Sovereignty(모델과 데이터 위치 직접 결정), Flexibility(GPU·리전·서빙 구성 선택)가 정리됨](BRK420-deploy-run-microsoft-foundry-models-agents-aks/caldova-scenario.jpg)

  <figcaption>▶ 영상 — Fix the incidents behind recurring micro-stops: 가상 제약사 Caldova 시나리오</figcaption>
</figure>

데모에서는 기존 AKS 클러스터를 Foundry 에 연결해 추론 · 파인튜닝 · 엣지 비전 분석 · 격리 에이전트를 한 운영 모델로 묶었습니다. 기본 `Llama 3.3 70B Instruct` 는 공장 설비 맥락이 부족해 검토된 사내 장애 이력으로 SFT LoRA 파인튜닝을 거쳤습니다(데모 학습 지표 기준 Loss 0.43, 70% 감소). 공장 CCTV 영상은 로컬 엣지 비전 모델에서 처리해 원본이 클라우드로 나가지 않게 했습니다.

에이전트는 AKS micro-VM 샌드박스에서 실행하며 외부 공급사 진단 호출을 차단했습니다. 그 결과 장애 조사 시간이 수 시간에서 **4분**으로 줄었고, 규제 변경을 가정한 온프레미스 베어메탈 이전까지 한 흐름으로 검증했습니다(세부 구성 패턴은 [Demo highlights](#demo-highlights) 참고).

*적용 아이디어* — 이미 AKS 규제 승인을 마쳤고 CCTV · 센서 같은 현장 데이터를 외부로 보내기 어려운 제조 · 의료 · 금융 고객이 참고할 만한 구조입니다. 중앙 LLM 추론 · 에이전트 통제와 현장 로컬 전처리를 하나의 AKS 운영 모델로 묶을 수 있습니다.

## Session summary

<figure markdown="span">

  ![Microsoft Foundry 에서 개발 · 평가 · 튜닝한 모델과 에이전트를 관리형(Foundry managed compute)에 위임하거나, AKS AI Manager for Foundry(Announcing)를 거쳐 고객 소유 AKS 클러스터의 Foundry models on AKS(Limited Public Preview)와 Hosted agents on AKS(Limited Public Preview)로 배포하는 흐름도. 에이전트는 모델을 호출하고 Agent Grid 가 샌드박스 밖에서 아웃바운드와 MCP 를 통제하며, Flex nodes for AKS(Public Preview)는 온프레미스 · 엣지 머신을 AKS 워커 노드로 편입함](BRK420-deploy-run-microsoft-foundry-models-agents-aks/foundry-aks-flow.svg)

  <figcaption>슬라이드 #7 · #13 · #14–#16 을 바탕으로 다시 그린 흐름</figcaption>
</figure>

표의 상태는 세션 발표 기준이며(현재 제공 상태는 아래 보충 블록 참고), 항목 이름을 누르면 공식 발표 글 또는 Microsoft Learn 문서로 이동합니다.

| 항목 | 상태 | 설명 |
|------|------|------|
| [AKS AI Manager for Foundry](https://learn.microsoft.com/en-us/azure/aks/ai-manager/concepts) | Announcing | Ray · KAITO · vLLM · Kueue 같은 오픈소스 스택을 Helm 차트 10여 개로 직접 조합하지 않아도 됩니다. 모델 요구사항에 맞춰 GPU SKU · 레플리카 · autoscaling · model streaming · image caching 을 자동 구성합니다. |
| [Run Foundry models on AKS](https://techcommunity.microsoft.com/blog/appsonazureblog/run-models-and-agents-on-your-own-kubernetes-clusters-aks-at-microsoft-ignite-20/4573912) | Limited Public Preview | Foundry 카탈로그의 오픈웨이트 모델(또는 BYOK 기반 Hugging Face 모델)을 기존 AKS 와 자체 GPU 에 올립니다. 개발자는 기존 Foundry 워크플로를 쓰고, 플랫폼 팀은 AKS 에서 노드 풀 · 지연 · 처리량 · GPU 메모리 효율 · 모델별 비용을 함께 봅니다. |
| [Flex nodes for AKS](https://learn.microsoft.com/en-us/azure/aks/flex-nodes-for-aks-overview) | Public Preview | Azure 밖의 온프레미스 · 엣지 Linux 머신(VM · 베어메탈, CPU · GPU 포함)을 단일 Azure-hosted AKS 컨트롤 플레인으로 묶습니다. 모델 접근은 정적 API 키 대신 Microsoft Entra ID 단기 토큰으로 인증합니다. |
| [Run Foundry hosted agents on AKS](https://devblogs.microsoft.com/foundry/hosted-agents-foundry-agent-service-ignite-2026/) | Limited Public Preview | Foundry 리소스의 에이전트 호스팅 대상을 Foundry managed compute 대신 내 AKS 클러스터로 지정합니다. VS Code 와 Foundry 배포 흐름을 유지하면서 기존 VNet · 프라이빗 연결 · DNS · 방화벽 · egress 정책 · ACR(또는 서드파티 레지스트리) · 스토리지 · 모니터링을 그대로 씁니다. |
| [Agent Grid](https://learn.microsoft.com/en-us/azure/agent-grid/overview) | 미언급 | 에이전트 샌드박스 바깥의 네트워크 계층에서 아웃바운드 FQDN 필터링과 MCP 도구별 정책(예: 읽기 허용, 쓰기 차단)을 강제합니다. 허용 · 차단 내역이 Foundry 트레이스와 Azure Portal Flow Map 양쪽에 함께 남습니다. |

<figure markdown="span">

  ![Microsoft Foundry 포털의 Llama 3.3 70B Instruct 모델 배포 패널. Deployment type 을 Azure Kubernetes Service (AKS) 로 선택하고 Connected AKS cluster(aks-caldova-inference-westus2)를 지정하자 Recommended GPU SKU 로 Standard_NC80adis_H100_v5(NVIDIA H100 NVL GPU 2개, 총 188 GB, VM 당 1 serving replica)와 gpupool 노드 풀 생성이 자동 추천됨](BRK420-deploy-run-microsoft-foundry-models-agents-aks/model-deploy-aks.jpg)

  <figcaption>▶ 영상 — Foundry 에서 AKS 를 배포 대상으로 고르면 GPU SKU 와 노드 풀 구성이 자동 추천</figcaption>
</figure>

!!! supplement "세션 외 보충 · Microsoft Learn · Ignite 2026 공식 블로그 (확인 2026-11-30)"
    - **BYO-AKS hosted agents 프리뷰 일정 · 책임 분담**: [Apps on Azure 블로그](https://techcommunity.microsoft.com/blog/appsonazureblog/run-models-and-agents-on-your-own-kubernetes-clusters-aks-at-microsoft-ignite-20/4573912)(2026-11-17)와 [Microsoft Foundry 블로그](https://devblogs.microsoft.com/foundry/hosted-agents-foundry-agent-service-ignite-2026/)(2026-11-18) 기준 Limited Preview 등록([aka.ms/byoaks-foundry-registration](https://aka.ms/byoaks-foundry-registration))이 열려 있고 **12월 초 Public Preview** 가 목표입니다. Foundry 가 에이전트 수명주기와 통합 컴포넌트를, 고객이 클러스터 · 노드 풀 · 네트워크 · 컨테이너 레지스트리 · 스토리지를 운영합니다.
    - **AI Manager 리소스 모델 · RBAC**: [AI Manager concepts (preview)](https://learn.microsoft.com/en-us/azure/aks/ai-manager/concepts)(Learn, 2026-11-18 갱신) 기준 네임스페이스별 OpenAI 호환 엔드포인트를 제공하며, 플랫폼 관리자(`Azure AIManager Contributor`) · 모델 운영자 · 앱 개발자(`Azure AIManager Inference User`)로 역할을 나눕니다. `deletePolicy`(`Delete`/`Keep`)로 AI Manager 삭제 시 하위 AKS 클러스터 유지 여부를 정합니다.
    - **Flex nodes 지원 호스트 · 인증**: [What are flex nodes for AKS? (preview)](https://learn.microsoft.com/en-us/azure/aks/flex-nodes-for-aks-overview)(Learn) 기준 오픈소스 `AKSFlexNode` 에이전트가 `amd64` · `arm64` 호스트를 지원하며, Azure Arc 관리 ID · Azure VM 관리 ID · 서비스 주체 중 환경에 맞는 인증을 씁니다.
    - **Agent Grid 상태 · 기능**: [What is Azure Agent Grid? (limited preview)](https://learn.microsoft.com/en-us/azure/agent-grid/overview)(Learn, 2026-11-18 갱신) · [Introducing Agent Grid](https://techcommunity.microsoft.com/blog/AzureNetworkingBlog/introducing-agent-grid/4573407)(2026-11-17) 기준 ACI AI 샌드박스와 AKS 대상으로 **Limited Preview**([aka.ms/AG_RequestAccess](https://aka.ms/AG_RequestAccess)) 진행 중입니다. SPIFFE X.509 워크로드 신원(SVID) · mTLS, FQDN/URL/MCP 정책, TLS 검사, 자체 Azure AI Content Safety 기반 Prompt Shields 를 제공합니다.
    - **함께 공개된 AKS 확장**: Apps on Azure 블로그에서 [Agent Sandbox extension for AKS](https://learn.microsoft.com/en-us/azure/aks/agent-sandbox-cluster-extension)(Preview — Kubernetes Agent Sandbox 기반 Kata microVM 또는 서버리스 ACI 런타임)와 [Pod Snapshot cluster extension](https://learn.microsoft.com/en-us/azure/aks/pod-snapshot-cluster-extension)(Preview — Blob Storage 기반 Pod 메모리 · 프로세스 스냅숏 복원)도 함께 발표됐습니다.
    - **Foundry 관리형 배포 과금 구분**: [Managed compute in Microsoft Foundry](https://learn.microsoft.com/en-us/azure/foundry/concepts/managed-compute-overview)(Learn, 2026-11-17 갱신) 기준 토큰 과금(Standard pay-per-token)은 Azure 직접 판매 모델에 적용되고, 오픈소스 모델용 **Managed compute** 는 전용 GPU 의 accelerator 패밀리별 **시간 과금**입니다. 세션 Q&A 에서는 관리형 서버리스 토큰 호출과 자체 GPU(AKS) 운영을 대비해 설명했습니다.

## Architecture

### 1. Foundry · AKS · 엣지 엔드투엔드 통합 구조

<figure markdown="span">

  ![One AI system spans Azure and the planet 아키텍처 슬라이드. 왼쪽 Microsoft Foundry(Develop·evaluate·tune) → AKS AI Manager for Foundry(Deploy·profile·scale)가 오른쪽 Azure Kubernetes Service 클러스터에 연결됨. AKS 내부에 Fine-tuning → Model streaming(DACS warm weights) · Context Cache(Reusable KV)와 Inference gateway(Routing + policy)가 Model service(Llama 3.3 70B · H100)로 이어지고, Snapshot Restore(Durable agent state)가 Agent sandbox 안의 Investigation agent 로 연결되며, 에이전트에서 Agent Grid(Routing + egress)를 거쳐 Supplier diagnostics 로 나가는 요청이 빨간 Blocked 로 차단됨. 하단에 Security + operations(Azure Monitor · Defender for Cloud · Fleet Manager), Flex nodes(Vision inference Qwen3-VL-4B-Instruct), Bare-metal AKS(On-premises deployment of the solution)가 배치됨](BRK420-deploy-run-microsoft-foundry-models-agents-aks/e2e-architecture.jpg)

  <figcaption>▶ 영상 — One AI system spans Azure and the planet: Foundry · AKS · Flex nodes · 베어메탈 AKS 통합 구조</figcaption>
</figure>

- **Foundry 와 AKS 의 대칭 관측**: 개발자는 Foundry 에서 파인튜닝과 에이전트 트레이스를 봅니다. 플랫폼 엔지니어는 같은 리소스를 AKS AI Manager 와 Azure Portal 에서 노드 풀(system · GPU serving · autoscale-to-0 학습 풀 · edge Flex node), 성능 모드(예: balanced), 모델별 비용으로 추적합니다.
- **기동 단축과 추론 가속**: 컨테이너 이미지 캐싱 · 스트리밍으로 모델 컨테이너 풀링을 분 단위에서 초 단위로 줄이고, DACS warm weights 기반 model streaming 으로 서빙을 가속합니다. 별도 수동 설정 없이 배포 경로에 기본 포함됩니다.
- **Day-2 운영 자동화**: Azure Monitor · Defender for Cloud · Fleet Manager 에 SRE agent 를 연결해 멀티클러스터 운영과 장애 대응 부담을 줄입니다.

### 2. Azure AI Core 프리미티브

<figure markdown="span">

  ![AI core 아키텍처 슬라이드. 최상단 Azure 아래 AI core 영역에 Agent Grid(Agent networking and security), Agent Sandbox(Isolation and confidentiality), Context Cache(Caching and state) 세 블록이 나란히 놓이고, 그 아래 Silicon · Compute · Storage · Networking 기반 계층과 하단 Agentic operations 가 배치됨](BRK420-deploy-run-microsoft-foundry-models-agents-aks/ai-core-primitives.jpg)

  <figcaption>▶ 영상 — AI core: Azure 공통 프리미티브(Agent Grid · Agent Sandbox · Context Cache)와 기반 계층</figcaption>
</figure>

- **AKS 단독이 아닌 Azure 공통 프리미티브**: Agent Grid · Agent Sandbox · Context Cache 를 하부 인프라 위에 모듈식으로 쌓았습니다. 같은 AKS 컨트롤 플레인에서 AKS(Kata)와 ACI 샌드박스를 함께 활용할 수 있습니다.
- **락인 없는 점진적 조합**: 과거 컨테이너 환경에서는 한 번 고른 런타임에서 옮기기 어려웠습니다. Foundry 와 AKS 를 모듈형 프리미티브로 이어 필요한 구성요소만 조합 · 교체하는 것이 방향입니다.
- **관측 · 거버넌스 · 모델 교체**: AKS 위에서 OpenTelemetry 로 토큰 사용량을 보고 Agent 365 거버넌스를 연동합니다. 모델 효율이 떨어지면 같은 Foundry 배포 흐름으로 다른 모델(예: 당일 발표된 MAI 모델 등)로 바꿀 수 있습니다.

## Demo highlights

Caldova 데모에서 실무에 그대로 가져갈 만한 패턴은 네 가지입니다.

| 패턴 | 구성 | 쓸 곳 |
|---|---|---|
| 모델 자동 배포 + 도메인 파인튜닝 | Foundry 에 AKS 클러스터 연결 → 오픈웨이트 모델 자동 배포 → 사내 장애 이력으로 SFT LoRA 파인튜닝 후 재배포 | 기본 모델에 사내 맥락이 부족해 자체 GPU 에 맞춰 서빙할 때 |
| 데이터 반출 없는 엣지 비전 추론 | 공장 `NVIDIA Jetson AGX Thor` 를 Flex node 로 편입해 `Qwen3-VL-4B-Instruct` 실행 → 클라우드 에이전트가 Entra ID 단기 토큰으로 호출 | CCTV · 현장 영상 반출이 금지되거나 엣지 요약으로 비용을 줄일 때 |
| 최소 권한 네트워크 · MCP 통제 | Agent Grid 에 내부 FQDN 만 명시적 허용(`allow-*`), MCP 서버는 읽기 도구(`get_work_order` 등)만 허용 · 쓰기 도구(`create_work_order` · `close_work_order`) 차단 | 에이전트의 외부 데이터 유출이나 MCP 쓰기 호출을 막을 때 |
| 클라우드 → 베어메탈 온프레미스 이전 | Ubuntu 하드웨어에 베어메탈 AKS 배포 → Copilot 으로 매니페스트 차이 반영 및 PR → Argo CD GitOps 동기화 | 규제 변경으로 클라우드에서 검증한 AI 앱을 온프레미스로 옮길 때 |

<figure markdown="span">

  ![Azure Portal 의 Deploy model 화면. Existing AI workload manager(ai-manager-caldova-prod)와 namespace(model-serving)에서 GPU SKU 탭을 Flex nodes 로 선택해 plant2-line7-local-vision 풀의 NVIDIA Jetson AGX Thor(Blackwell, 128 GB LPDDR5X, 14 Arm Neoverse-V3AE 코어)에 Qwen/Qwen3-VL-4B-Instruct 를 배포하며 오른쪽 예상 비용에 Not billed by Azure 로 표시됨](BRK420-deploy-run-microsoft-foundry-models-agents-aks/flex-node-deploy.jpg)

  <figcaption>▶ 영상 — Flex nodes 로 공장 내 NVIDIA Jetson AGX Thor 에 Qwen3-VL-4B-Instruct 배포 (Azure 코어 미과금)</figcaption>
</figure>

<figure markdown="span">

  ![Azure Portal 의 Agent Grid Flow map 화면. caldova-microstop-investigator 에이전트의 총 77개 흐름(허용 68건, 차단 9건) 중 records·maintenance·telemetry·evidence·tracing·llama33-70b 등 내부 도메인 호출은 초록색 허용으로, 외부 공급사 도메인 remote-support.nivaramarking.com 요청은 빨간색 차단으로 표시됨](BRK420-deploy-run-microsoft-foundry-models-agents-aks/agent-grid-flow.jpg)

  <figcaption>▶ 영상 — Agent Grid Flow Map: 내부 허용 트래픽과 외부 공급사 진단 요청 차단</figcaption>
</figure>

**에이전트 보안은 전면 차단에서 시작합니다(Q&A).** 발표자들은 에이전트 샌드박스 사고 상당수가 "전부 허용한 뒤 일부만 막으려다 빠뜨린 경우"에서 비롯된다고 짚었습니다. 처음부터 모든 아웃바운드를 막아 두고 필요한 FQDN 과 MCP 도구만 점진적으로 여는 **explicit allow-list** 를 권장했습니다.

## Caveats & open questions

- **Flex nodes 관리 수수료**: 로컬 컴퓨트 코어는 Azure 가 과금하지 않지만 Azure 측 관리 수수료(management fee)가 있습니다. 구체적인 단가와 과금 기준은 공개되지 않았습니다.
- **파인튜닝 "70% 개선"의 범위**: 구두로는 "70% improvement" 라고 설명했지만 화면 지표는 학습 **Loss 0.43(↓ 70%)** 이었습니다. 별도 평가 데이터셋이나 운영 정확도 수치는 나오지 않았습니다.
- **가상 시나리오 데모**: Caldova Pharmaceuticals(수 시간 → 4분)는 가상 제약사 시나리오입니다. 실제 고객사(Harvey AI)의 AKS 에이전트 사례는 후속 세션 `BRK422` 에서 다룹니다.
- **허용 API 의 간접 프록시 위험**: explicit allow-list 로 막아도 허용된 내부 API 자체가 다른 시스템으로 이어지는 프록시로 쓰일 위험은 Q&A 에서도 남아 있는 과제로 언급됐습니다.

## Resources

- 🎥 [공식 세션 페이지 (BRK420)](https://ignite.microsoft.com/en-US/sessions/BRK420)
- ▶️ [온디맨드 영상 및 영어 자막](https://medius.microsoft.com/Embed/video-nc/43846ccd-0d47-48cd-a0b0-b02bb589c916)
- 🖼️ [공식 발표 자료 (PowerPoint)](https://medius.microsoft.com/video/asset/PPT/43846ccd-0d47-48cd-a0b0-b02bb589c916)

**슬라이드 공식 리소스**

- [AKS AI Manager 개념 문서 (aka.ms/aks/ai-manager)](https://learn.microsoft.com/en-us/azure/aks/ai-manager/concepts)
- [Flex nodes for AKS 개요 (aka.ms/aks/flexnodeforaks)](https://learn.microsoft.com/en-us/azure/aks/flex-nodes-for-aks-overview)
- [AKS Hands-on Labs (aka.ms/aks/labs)](https://azure-samples.github.io/aks-labs/)

**Ignite 2026 공식 소개 글 · 문서**

- [Run models and agents on your own Kubernetes clusters: AKS at Microsoft Ignite 2026](https://techcommunity.microsoft.com/blog/appsonazureblog/run-models-and-agents-on-your-own-kubernetes-clusters-aks-at-microsoft-ignite-20/4573912) (2026-11-17)
- [Hosted agents in Foundry Agent Service at Ignite 2026](https://devblogs.microsoft.com/foundry/hosted-agents-foundry-agent-service-ignite-2026/) (2026-11-18)
- [Introducing Agent Grid](https://techcommunity.microsoft.com/blog/AzureNetworkingBlog/introducing-agent-grid/4573407) (2026-11-17)
- [What is Azure Agent Grid? (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/agent-grid/overview)
- [Hosted agents in Foundry Agent Service (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/hosted-agents)

## Related sessions

- [BRK422 — Run open-weight models, post-training, and agents on AKS](https://ignite.microsoft.com/en-US/sessions/BRK422) — 오픈웨이트 모델 서빙 · Ray 분산 파인튜닝 · Harvey AI 고객 사례와 세부 빌딩 블록 심화
- [BRK421 — Operate a global AKS fleet across regions, edge, and sovereign clouds](https://ignite.microsoft.com/en-US/sessions/BRK421) — Fleet Manager 기반 리전 · 엣지 · 소버린 클라우드 멀티클러스터 운영
- [LTG1298 — Run clusters at the edge with AKS Flex Nodes](https://ignite.microsoft.com/en-US/sessions/LTG1298) — AKS Flex Nodes 기반 엣지 클러스터 구성
- [BRK542 — Inside Azure with Mark Russinovich](BRK542-inside-azure-mark-russinovich.md) — DACS 모델 가중치 캐시, ACI AI 샌드박스, Agent Grid 아키텍처 심화
- [BRK243 — How much should you own? Choosing the right agent architecture](BRK243-how-much-should-you-own-choosing-right-agent.md) — 에이전트 아키텍처 소유 범위(관리형 vs 직접 관리) 선택 프레임워크

