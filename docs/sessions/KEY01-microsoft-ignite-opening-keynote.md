---
session_code: "KEY01"
title: "Microsoft Ignite opening keynote"
session_type: "Keynote"
topics: ["Security", "Frontier Transformation", "Agent Platform", "Cloud & AI", "Microsoft IQ", "Copilot"]
catalog_tags: ["Defend with AI"]
level:
speakers: ["Satya Nadella", "Judson Althoff"]
session_url: "https://ignite.microsoft.com/en-US/sessions/KEY01"
video_url: "https://medius.microsoft.com/Embed/video-nc/03c19114-cb6e-42d3-9be3-f8b310426589"
source_basis: ["catalog", "transcript", "video"]
description: "Ignite 2026 오프닝 키노트 참관 후기 — Copilot Workspaces · 역할별 plugin, Decision 1.1 · HorizonDB · Perception GA 를 Human Ambition · Intelligence · Trust 순서로 정리."
tags: ["azure", "copilot", "microsoft-iq", "foundry", "decision-model", "github", "horizondb", "perception", "agent-365", "finops"]
status: "done"
last_updated: 2026-11-30
---

# [KEY01] Microsoft Ignite opening keynote

`Keynote` · Security · Frontier Transformation · Agent Platform · Cloud & AI · Microsoft IQ · Copilot · 120 min · Speakers: Satya Nadella, Judson Althoff
{ .dg-factsheet }

<!--
  범위: Azure AI & Apps 관점의 참관 후기. 세 의제(Human Ambition · Intelligence · Trust)를 모두 다루되 Copilot 은 핵심 발표만 짧게.
  구성: 핵심 발표(TL;DR) → 의제별 제품 소개(Top highlights, 항목 끝에 관련 세션 노트) → 고객·현장 사례(Customer scenarios) → GA/Preview 정리(Key announcements).
  근거: 공식 트랜스크립트 + on-demand 영상. 세션 밖 정보(공식 블로그)는 supplement 블록에만.
-->

## TL;DR

> **이번 키노트에서 꼭 전하고 싶은 발표는 네 가지입니다.** Copilot 이 사람과 에이전트가 함께 일하는 **Workspaces** 와 Dynamics 365 · Salesforce 를 잇는 **역할별 plugin** 으로 넓어졌고, 판단만 맡는 모델 **Decision 1.1**, 에이전트를 위한 PostgreSQL **HorizonDB**, 에이전트로 공격을 막는 보안 시스템 **Perception** 이 모두 GA 됐습니다.

- **Copilot** — Chat · Cowork · Code · Autopilot 을 한곳에 모은 "new OS for work". 혼자 쓰던 Copilot 이 Workspaces 로 팀의 공간이 됐고, Copilotforce 로 Salesforce 까지 들어왔습니다.
- **Decision 1.1** — LLM 보다 10x 넘게 빠르고 200x 저렴하게 라우팅 · 분류 같은 판단을 처리합니다. 이미 4,000곳 넘는 고객이 쓰고 있습니다.
- **HorizonDB** — self-managed Postgres 대비 8x. Fabric 에도 들어와(Public Preview) 트랜잭션과 분석이 한곳에서 만납니다. Satya 가 "25년을 해 온 일" 이라고 한 대목입니다.
- **Perception** — Red · Blue · Green team 에이전트가 공격 시뮬레이션, 탐지, 수정을 나눠 맡고, 건당 비용과 결과까지 보여 줍니다.

키노트 전체는 **Human Ambition · Intelligence · Trust** 세 의제로 짜여 있었습니다. Satya Nadella 가 먼저 전체 그림을 훑고, Judson Althoff 가 고객들과 함께 같은 순서로 데모를 이어 갔습니다.

<figure markdown="span">
  ![Building the frontier ecosystem 슬라이드. Human Ambition(Copilot 등), Intelligence(Your IQ, Microsoft IQ, GitHub, Foundry, Fabric, Azure), Trust(Agent 365, Foundry, Perception, Defender, Entra, Purview) 세 기둥과 하단의 Open, Model diverse, Heterogeneous](KEY01-microsoft-ignite-opening-keynote/frontier-ecosystem-three-pillars.jpg)
  <figcaption>▶ 영상 — Building the frontier ecosystem</figcaption>
</figure>

🎥 **키노트 다시 보기**: [On-demand 영상](https://medius.microsoft.com/Embed/video-nc/03c19114-cb6e-42d3-9be3-f8b310426589) · 📰 **주요 발표 모음**: [Microsoft Ignite 2026 Book of News](https://news.microsoft.com/events/ignite/2026/book-of-news/)

## Top highlights

세 의제 순서대로 정리했습니다. 무대에 오른 고객 사례는 [Customer scenarios](#customer-scenarios) 에 따로 모았습니다.

### Human Ambition ① Copilot — 혼자 쓰는 도구에서 팀이 함께 일하는 곳으로 {#copilot}

<figure markdown="span">
  ![Copilot 을 가운데 두고 Every form factor(Home, Code, Autopilot, Office), Every task(Quick questions, Delegated tasks, Long-running business process jobs), Every model 세 원이 겹치고 Cloud 와 Local 이 위아래로 이어진 슬라이드](KEY01-microsoft-ignite-opening-keynote/copilot-form-factor-task-model.jpg)
  <figcaption>▶ 영상 — Copilot: every form factor, every task, every model</figcaption>
</figure>

!!! ga "GA"
    **Copilot Home · Office in Copilot**

Satya 는 Copilot 을 "the new operating system for work" 라고 불렀습니다. Chat · Cowork · Code · Autopilot 을 한 경험으로 묶고, 앱은 Copilot 의 plugin 이 된다는 구상입니다.

- **Home · Office**: composer 하나에서 간단한 질문과 여러 단계 작업을 함께 시작하고, Word · Excel · PowerPoint 는 기능 그대로 Copilot 안에 들어왔습니다.
- **Code · Autopilot**: Code 는 말로 설명한 앱을 만들어 테넌트 안에서 호스팅하고, Autopilot 은 자기 identity · 메모리 · 메일을 가진 장기 실행 에이전트로 반복 업무를 이어 갑니다. 슬라이드에는 "Frontier public" 으로 표시됐습니다.
- **Workspaces**: Satya 가 "true multiplayer form factor" 라고 소개했습니다. 사람과 각자의 Autopilot 이 같은 목표와 컨텍스트를 두고 한 공간에서 일합니다. Jacob Andreou 는 "rolling out over the next couple weeks" 라고 했습니다.
- **역할별 plugin**: 영업 · 법무 · 재무 · 서비스 업무의 skill · connector 를 묶은 것으로, IT 가 한 번 승인하면 Copilot 어디서나 동작합니다. Dynamics 365 business plugin 과 함께 Salesforce 와 만든 **Copilotforce** 가 발표됐고, Accenture 가 첫 고객으로 무대에 섰습니다.
- **의미**: Judson 은 일요일 두 시간 동안 Copilot 으로 다음 키노트의 스토리보드 · 발표 자료 · 고객 트래커를 만든 자신의 실제 환경을 보여 줬습니다. 든 비용은 약 $100 였습니다. 일의 시작점이 앱에서 Copilot 으로 옮겨 가고, 업무 시스템은 plugin 으로 붙습니다.

!!! supplement "세션 외 보충 · Microsoft 365 Copilot Blog · Microsoft Source (2026-11-17)"
    - [Copilot at Microsoft Ignite: Expanding what's possible with intelligence built for work](https://www.microsoft.com/en-us/copilot/blog/2026/11/17/copilot-at-microsoft-ignite-expanding-whats-possible-with-intelligence-built-for-work/) — Home · Office in Copilot · Copilot Managed Runtime 은 GA, Code 는 수 주 안에 GA 예정, Autopilot 은 Frontier 고객부터 롤아웃, Today 는 private preview.
    - [Microsoft and Salesforce Announce Copilotforce](https://news.microsoft.com/source/2026/11/17/microsoft-and-salesforce-announce-copilotforce-bringing-trusted-customer-context-and-action-into-microsoft-ai-experiences/) — Salesforce in Copilot plugin 은 public preview, 영업용 skill 38개 이상 포함.

### Human Ambition ② GitHub Projects · Copilot Fusion — 여러 모델을 엮어 더 높은 점수를 더 싸게 {#github-copilot-fusion}

<figure markdown="span">
  ![GitHub Copilot Fusion, #1 on Terminal-Bench 4.1 표. GitHub Copilot Fusion(Max) 정확도 71.2% ± 2.9%, 비용 $2.0k. Claude Code Opus 5.5 65.8%·$4.7k, Claude Code Fable 5.2 65.8%·$16.5k, Antigravity CLI Gemini 4 Carbon 64.5%·$1.4k, Claude Code Sonnet 5.5 63.9%·$7.3k, Codex GPT-6.1 Sol 60.9%·$634.24, Codex GPT-6 Astra 60.3%·$3.3k](KEY01-microsoft-ignite-opening-keynote/copilot-fusion-terminal-bench.jpg)
  <figcaption>▶ 영상 — GitHub Copilot Fusion: #1 on Terminal-Bench 4.1</figcaption>
</figure>

개발자에게는 GitHub 이 그 자리입니다. Satya 는 몇 주 전 GitHub Universe 에서 발표한 두 가지를 다시 짚었습니다.

- **Projects**: 목표를 정하고 repo 를 하나 이상 연결하면 Copilot 이 task · session · 반복 작업을 그 목표에 맞춰 조율합니다.
- **Copilot Fusion**: 여러 모델을 orchestrate 하는 composite model family 입니다. 키노트 당일 Terminal-Bench 4.1 에서 Fusion(Max effort)이 coding agent 1위에 올랐고, Satya 는 Claude Code 보다 5 points 높은 점수를 절반이 안 되는 비용으로 냈다고 했습니다. 표에서 바로 아래 순위는 Claude Code 의 Opus 5.5 와 Fable 5.2 입니다.
- **의미**: 모델 하나를 고르는 대신 **여러 모델을 엮은 시스템**으로 품질과 비용을 함께 잡습니다. 뒤에 나오는 Decision 1.1 · model router 도 같은 흐름입니다.

📖 **세션 노트** — [BRK290 · Copilot Fusion 과 거버넌스](BRK290-humans-agents-game-plan-ai-governance-github-enterprise.md) · [BRK278 · Copilot code review](BRK278-inside-copilot-code-review-from-context-approval.md)

### Intelligence ① Microsoft IQ — 조직의 컨텍스트를 한곳에 모아 어디서나 쓰기 {#microsoft-iq}

<figure markdown="span">
  ![IQ 구조도. 왼쪽 Copilot 과 오른쪽 Agent 365 사이에 Your IQ, Business plugins(Work IQ, Fabric IQ, Foundry IQ, Web IQ, Third-party IQ), Multi-model system 이 층으로 놓이고 Continuous improvement 로 순환](KEY01-microsoft-ignite-opening-keynote/microsoft-iq-architecture.jpg)
  <figcaption>▶ 영상 — Microsoft IQ</figcaption>
</figure>

"Not artificial, yours." Intelligence 의 첫 발표는 **Microsoft IQ** 였습니다. Copilot 밑에 만들어 둔 시스템을 꺼내 **enterprise context management platform** 으로 내놓은 것입니다.

- **재료**: Work IQ(Microsoft 365 협업 데이터), Fabric IQ(Power BI semantic model 의 지표), Foundry IQ(문서 knowledge base), Web IQ(웹 콘텐츠)에 ERP · CRM 을 포함한 **350+ third-party connector** 가 더해집니다.
- **business plugin**: 업무 프로세스 단위로 skill · 문서 · 데이터를 묶고 전사 기준을 팀이 상속합니다. IT 가 인증하고 Agent 365 로 관리하며, Copilot · Foundry 는 물론 ChatGPT · Claude 에서도 씁니다. 실제 모습은 [Unilever 사례](#unilever-iq) 에 있습니다.
- **의미**: Arun Ulag 은 혜택이 "not to Microsoft, not to the model companies", 고객에게 쌓여야 한다고 했습니다. 모델은 바뀌어도 **컨텍스트는 조직의 자산으로 남습니다.**

📖 **세션 노트** — [BRK300 · Foundry IQ agentic retrieval](BRK300-building-agentic-retrieval-from-diy-foundry-iq.md) · [BRK310 · Microsoft IQ 에이전트 평가](BRK310-evaluation-loop-microsoft-iq.md)

### Intelligence ② Microsoft Decision 1.1 — "판단" 만 전문으로 하는 모델 {#decision-1-1}

<figure markdown="span">
  ![Artificial Analysis decision index score 와 task 당 시간을 비교한 산점도에서 Microsoft Decision 1.1 이 Decision 1 대비 +6 points, 2.2x faster 로 표시됨](KEY01-microsoft-ignite-opening-keynote/decision-1-1-benchmark.jpg)
  <figcaption>▶ 영상 — Microsoft Decision 1.1</figcaption>
</figure>

!!! ga "GA"
    **Microsoft Decision 1.1**

Satya 는 "relational database 가 software engineering 을 바꿨듯 **decision engineering** 이 소프트웨어를 바꿀 것" 이라며 Decision Models 를 소개했습니다. 소프트웨어 안에 판단을 core primitive 로 심는 모델입니다.

- **속도 · 비용**: "more than 10x faster and 200 times less expensive than using an LLM." 1.1 에서 multimodal 입력을 지원하고 정확도 · 응답 속도가 좋아졌습니다.
- **쓰는 곳**: Copilot 은 요청을 어떤 mode · model · effort 로 보낼지 이 모델로 정하고, Xbox 는 게임 출시 피드백 수만 건을 주제별로 분류합니다.
- **의미**: "어느 모델로 보낼까, 사람이 봐야 하나" 같은 판단을 frontier LLM 에서 **작고 빠른 전용 모델로 떼어 내** 비용과 지연을 줄일 수 있습니다.

!!! supplement "세션 외 보충 · Microsoft Command Line 블로그 (2026-11-17)"
    [Microsoft-Decision-1.1 is now generally available for fast, low-cost decision making](https://commandline.microsoft.com/microsoft-decision-model-ga/)

    - Microsoft Foundry, OpenRouter, Vercel 에서 사용 가능. 용도는 routing, classification, prioritization, verification, workflow control.
    - 개발자가 정한 **허용된 action 안에서만** 고르고 **calibrated confidence** 를 돌려주며, 정보가 부족하면 **abstain** 합니다.
    - 가격(Foundry input): Global Standard $0.042 / 1M tokens, US Data Zone $0.046, EU·APAC Data Zone $0.05. **Output tokens 무료**.

### Intelligence ③ Microsoft Foundry — 모델을 고르는 곳에서 "계속 좋아지는" 곳으로 {#foundry}

<figure markdown="span">
  ![Foundry Hosted Agents 슬라이드. Quality up. Cost down. Every iteration. Continuous improvement 루프 안에 Evaluate(Define what good looks like), Optimize(Foundry finds the best configuration), Train(Extend your ROI by training a model) 이 놓이고 Repeat 로 되돌아감](KEY01-microsoft-ignite-opening-keynote/foundry-continuous-improvement.jpg)
  <figcaption>▶ 영상 — Foundry Hosted Agents: Quality up. Cost down. Every iteration.</figcaption>
</figure>

!!! ga "GA"
    **GPT-6.2 series in Foundry** (GPT-6.2 Astra · GPT-6.2 Sol)

!!! preview "Public Preview"
    **MAI Image 2.7 · Image 2.7 Flash**

Jay Parikh 의 정리는 이렇습니다. **"GitHub is where you build, Fabric is where your data is organized, and Foundry is where your agents run in production and keep getting better."**

- **모델 선택**: 11,000+ 모델을 한곳에서 평가하고, 더 나은 모델이 나오면 에이전트를 다시 만들지 않고 바꿉니다. **model router** 를 쓰면 전부 frontier 로 보낼 때보다 up to 65% 저렴합니다.
- **managed agent harness**: "The same harness we use to power Copilot and GitHub Copilot is now available to you."
- **개선 루프**: 직접 정의한 private benchmark · eval 로 측정하고, Foundry 가 찾은 개선안의 **배포 여부는 사람이 정합니다.** "All of this learned intelligence stays with you."
- **MAI 모델**: Code 2 / Code 2 Flash(agentic coding), Cyber 2 Flash(보안), Image 2.7 을 소개했고, **MAI Licensed Weights** 로 MAI 모델을 자사 데이터로 커스터마이즈해 고객의 Azure 환경에서 운영하는 길도 열었습니다.
- **의미**: 모델은 계속 바뀌니 **우리 기준(eval)으로 측정하고 개선하는 루프**가 자산이 됩니다. 이 루프를 실제로 돌린 것이 [Alaska Airlines 데모](#alaska-airlines-foundry-eval) 입니다.

!!! supplement "세션 외 보충 · Microsoft Foundry Blog (2026-11-17)"
    [From model choice to your durable advantage: Build AI that keeps improving](https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/from-model-choice-to-your-durable-advantage-build-ai-that-keeps-improving/4573609) 에 나온 상태:

    - **MAI-Code-2 / MAI-Code-2-Flash**: GitHub 에서 사용 가능, Foundry 의 Code-2-Flash 는 **limited access preview**. **MAI-Cyber-2-Flash** 는 Codename MDASH 를 통해 제공 예정.
    - Meta Muse Wonder · Muse Spark 1.3 · Muse Ember 는 **coming soon**.
    - **model router**: 지원 프로젝트에서 자동 모델 선택이 기본값, 44개 모델에서 선택.
    - **학습**: Managed Training(SFT · RFT), **Programmed Training public preview**, **Managed Compute GA**.

📖 **세션 노트** — [BRK243 · 에이전트 아키텍처](BRK243-how-much-should-you-own-choosing-right-agent.md) · [BRK251 · 관측 · 평가 · 최적화](BRK251-agents-production-observe-evaluate-optimize-foundry.md) · [BRK249 · 개선 루프](BRK249-from-traces-better-agents-foundry-improvement-loop.md) · [BRK252 · 모델 학습](BRK252-turn-data-into-ai-advantage-training-microsoft-foundry.md) · [BRK247 · 토큰 비용](BRK247-token-economics-get-more-from-production-ai-budget.md)

### Intelligence ④ "GitHub is the home for agents" — 에이전트 규모로 다시 짜는 GitHub 과 Azure {#github-azure-agent-scale}

<figure markdown="span">
  ![GitHub is the home for agents 슬라이드. 2024, 2025, 2026 비교 막대그래프로 Pushes 17.9B, Commits 34.3B, Action jobs 45.4B, Merged pull requests 1.3B](KEY01-microsoft-ignite-opening-keynote/github-home-for-agents-keynote.jpg)
  <figcaption>▶ 영상 — GitHub is the home for agents</figcaption>
</figure>

인프라 이야기는 GitHub 의 숫자에서 시작했습니다. push · commit · Actions · PR 이 모두 에이전트 때문에 급증하고 있습니다.

- **GitHub 재설계**: Git 아키텍처부터 다시 짜고 있습니다. 테스트에서 에이전트 약 5,000개를 한 repo 에 붙여 **초당 7,200 writes** 를 유지했고, 현재 처리량의 **180x** 라고 했습니다.
- **Azure agent primitives**: 1초 안에 뜨는 **MicroVM**, 에이전트마다 접근 대상과 통신 상대를 제어하는 **Agent grid**, 모델 로딩을 앞당기는 **Context cache** 를 AKS · AKS Flex · Foundry hosted agents 로 감싸 제공합니다.
- **실리콘**: Maia 300 은 leading GPU 시스템 대비 tokens per watt 가 40% 넘게 높다고 했고, 범용 VM 인 Cobalt 200 VMs 는 GA 됐습니다.
- **의미**: 에이전트 트래픽은 사람 트래픽과 규모도 패턴도 달라, Azure 는 **에이전트 단위의 격리 · 네트워크 정책 · 캐시**를 인프라에 넣고 있습니다.

!!! supplement "세션 외 보충 · Apps on Azure Blog (2026-11-17)"
    [Run models and agents on your own Kubernetes clusters: AKS at Microsoft Ignite 2026](https://techcommunity.microsoft.com/blog/appsonazureblog/run-models-and-agents-on-your-own-kubernetes-clusters-aks-at-microsoft-ignite-20/4573912) — Foundry hosted agents 를 고객 AKS 클러스터에서 실행하는 **AKS AI Manager for Foundry**, Kata microVM 격리 또는 ACI 기반 serverless 런타임을 고르는 **Agent Sandbox extension** 등 세부 내용.

📖 **세션 노트** — [BRK542 · 에이전트 샌드박스와 Agent Grid](BRK542-inside-azure-mark-russinovich.md)

### Intelligence ⑤ HorizonDB — 에이전트를 위한 PostgreSQL, 그리고 Fabric {#horizondb}

<figure markdown="span">
  ![Copilot 에 What is happening in my business right now? 라고 묻자 만들어진 Contoso Retail 실시간 대시보드. Fabric HorizonDB 의 주문·결제, OneLake 의 재고, Eventstream 의 clickstream 을 합쳐 분당 주문 44,732, 오늘 매출 $51.48M, end-to-end latency 960 ms 와 Agent insights, Live transactions 를 표시](KEY01-microsoft-ignite-opening-keynote/fabric-horizondb-live-dashboard.jpg)
  <figcaption>▶ 영상 — Fabric HorizonDB 의 실시간 주문 위에서 Copilot 이 만든 대시보드</figcaption>
</figure>

!!! ga "GA"
    **Azure HorizonDB**

!!! preview "Public Preview"
    **Fabric HorizonDB**

"Agents need databases that can keep up with their speed and scale." 데이터 레이어의 답이 **HorizonDB** 입니다.

- **Azure HorizonDB**: 분산 managed PostgreSQL 입니다. ultra-low latency, scalable reads, built-in Search, AI 기능을 갖췄고 self-managed Postgres 대비 **8x 빠릅니다.**
- **Fabric HorizonDB**: HorizonDB 를 Fabric 으로 가져와 **트랜잭션과 분석을 하나로** 합쳤습니다. serverless 로 수 초 안에 프로비저닝됩니다.
- **의미**: 운영 DB 와 분석 시스템을 따로 두고 잇던 구조 대신, **에이전트가 실시간 주문과 페타바이트급 이력을 함께 보고 판단**하는 구조를 겨냥합니다.

!!! supplement "세션 외 보충 · Microsoft Blog for PostgreSQL (2026-11-17)"
    [HorizonDB: PostgreSQL for enterprises, developers, and agents on Azure and Fabric](https://techcommunity.microsoft.com/blog/adforpostgresql/horizondb-postgresql-for-enterprises-developers-and-agents-on-azure-and-fabric/4573498)

    - Azure HorizonDB 는 **13개 Azure region** 에서 GA. 최대 128 TB, sub-millisecond commit latency, 5초 미만 failover.
    - **8x 의 조건**: HammerDB TPROC-C(95K warehouses, 512 users), Edsv6 64 vCores, PostgreSQL 17.11, Korea Central 에서 HA 구성의 self-managed PostgreSQL 과 비교한 내부 벤치마크.
    - 에이전트용 기능: pgvector 호환 + DiskANN, BM25, RRF 하이브리드 검색, Apache AGE 그래프, AI Functions · AI Pipelines, PostgreSQL MCP Server.
    - Fabric HorizonDB: 5분 비활성 시 compute 자동 pause, OneLake 기본 mirroring, Fabric Data Warehouse 로 넘겨 실행하는 translytical query.

📖 **세션 노트** — [BRK361 · HorizonDB 아키텍처와 내부 구조](BRK361-azure-horizondb-deep-dive-into-architecture-internals.md)

### Trust ① Perception — 에이전트 팀이 먼저 막고 사람이 승인하는 보안 {#perception}

<figure markdown="span">
  ![Perception 의 Cost & usage 화면. 이번 달 지출 $7,530, 예측 $14,727(예산 $12,000)과 함께 Security outcome breakdown 에 Alert triage 997건(평균 $0.50), Investigations 75건($25), Detection reports 8건($70), Web penetration tests 1건($2,860) 등 outcome 별 건수와 비용](KEY01-microsoft-ignite-opening-keynote/perception-cost-outcomes.jpg)
  <figcaption>▶ 영상 — Perception: Cost & usage</figcaption>
</figure>

!!! ga "GA"
    **Perception**

공격이 먼저 달라졌습니다. Aleš Holeček 에 따르면 이번 달 Patch Tuesday 취약점은 **1,000개 이상**(3월에는 100개 미만)이었고, 약 $300,000 급 바운티 취약점을 AI 로 **$5 미만**에 찾습니다. 그래서 방어도 machine speed 여야 한다는 것이 출발점입니다.

- **세 팀**: Red team 에이전트는 공격을 시뮬레이션하고, Blue team 은 탐지 · 조사, Green team 은 posture · 코드 · detection 을 고칩니다.
- **playbook**: 에이전트를 팀으로 묶어 트리거로 자율 실행합니다. 실행 전에 비용과 소요 시간을 보여 주고, 사람의 승인이 필요한 작업은 kanban 에 모읍니다.
- **기반**: Defender · Entra · Purview · Sentinel 과 **500+ 보안 커넥터**, 하루 **165조가 넘는 시그널**이 컨텍스트가 됩니다. 작업마다 맞는 모델로 라우팅하며 여기에 MAI Cyber 2 가 통합됩니다. Mustafa Suleyman 에 따르면 MAI Cyber 2 Flash 는 CyberGym end-to-end 에서 GPT-6 Astra 를 앞서고 task 당 비용은 2% 미만입니다.
- **의미**: 보안 운영이 "알림을 사람이 하나씩 처리" 에서 "**에이전트 팀이 먼저 처리하고 사람이 승인**" 으로 넘어갑니다. 자율 공격이 실제로 막힌 장면은 [ARTEX 사례](#artex-defender) 에 있습니다.

!!! supplement "세션 외 보충 · Microsoft Perception Blog (2026-11-17)"
    [What's new with Microsoft Perception at Ignite 2026](https://techcommunity.microsoft.com/blog/perception-blog/whats-new-with-microsoft-perception-at-ignite-2026/4571834) — Project Perception 이 Microsoft Perception 으로 GA. Triage Agent 가 일반적인 Defender 큐 알림의 약 80% 를 triage, Okta · Salesforce · AWS 서드파티 시그널 지원, Web App Pen Test Agent 의 독립 벤치마크 결과 등.

### Trust ② Agent 365 — 에이전트의 control plane, 이제 FinOps 까지 {#agent-365}

<figure markdown="span">
  ![Agent 365 Business Analytics 의 Cost & forecast 화면. Copilot Cowork, GitHub Copilot 등 서비스별 비용이 Claude Opus 5.5, GPT-6 Astra, Claude Sonnet 5.5, GPT-6.1 Sol 등 모델로 흘러가는 Sankey 다이어그램](KEY01-microsoft-ignite-opening-keynote/agent365-business-analytics-model-mix.jpg)
  <figcaption>▶ 영상 — Agent 365 Business Analytics</figcaption>
</figure>

!!! preview "Public Preview"
    **Agent 365 Business Analytics**

Agent 365 는 기존 governance · identity · security · management 를 에이전트로 넓히는 **control plane** 입니다. 다른 클라우드와 모델 회사의 에이전트까지 하나의 registry 로 관리하고, 이미 **5천만 개 에이전트**가 등록돼 있습니다.

- **비용 통제**: 에이전트 · 부서 · 개인 단위로 한도와 알림을 걸고, Microsoft 에이전트는 **hard limit** 로 바로 멈출 수 있습니다. 비용이 뛰면 사용량 때문인지 **모델 변경 때문인지** 구분해 보여 줍니다([AT&T 사례](#att-agent-365)).
- **Business Analytics**: Satya 의 표현으로 "**an ERP system of AI usage**". 토큰이 아니라 완료된 작업 · 절약 시간 · 만든 가치를 측정하고, 저비용 모델 mix 로 forecast 를 돌려 본 뒤 예산을 Azure subscription 으로 chargeback 합니다. Frontier 고객부터 제공하고, delegated spending policies 와 non-Microsoft agent cost visibility 는 12월 예정입니다.
- **보안**: 로컬 디바이스의 Shadow AI 탐지(65종 로컬 에이전트), 에이전트별 dynamic agent risk, Intune 연동 차단.
- **의미**: 에이전트가 수만 개가 되면 질문이 "몇 개 있나" 에서 "**누가, 어떤 모델로, 얼마를 쓰고, 그만한 가치가 있나**" 로 바뀝니다.

!!! supplement "세션 외 보충 · Microsoft Tech Community (2026-11-17)"
    - [Introducing Microsoft Agent 365 Business Analytics: Turn AI investment into business value](https://techcommunity.microsoft.com/blog/ai-finops-blog/introducing-microsoft-agent-365-business-analytics-turn-ai-investment-into-busin/4574149) — Frontier 고객 대상 롤아웃, 라이선스 조건, 12월 기능.
    - [What's new in Microsoft Agent 365: Ignite 2026](https://techcommunity.microsoft.com/blog/agent-365-blog/whats-new-in-microsoft-agent-365-ignite-2026/4571753) — 에이전트 트레이스를 Azure Monitor · Application Insights 로 내보내는 Export Agent Activity 등.

📖 **세션 노트** — [BRK253 · Foundry 운영과 Agent 365 정책](BRK253-operate-ai-enterprise-scale-microsoft-foundry.md)

## Customer scenarios

무대에서 기억에 남은 네 장면입니다.

### Unilever — 청구를 계약과 맞춰 보는 trade claims 에이전트 (Microsoft IQ) {#unilever-iq}

Unilever 는 한 해 주문 2천만 건, claim 5백만 건을 처리합니다. 그 규모의 계약 · 데이터 · 사람의 판단을 모은 것이 **Unilever IQ** 이고, 무대에서는 그 위에서 도는 trade claims 에이전트를 보여 줬습니다.

- 에이전트가 deal sheet(Foundry IQ)와 청구 파일 · POS 데이터(Fabric IQ)를 three-way match 로 맞춰, 계약 요율보다 $2,000 넘게 청구된 줄을 찾았습니다.
- 지급 여부는 사람이 정합니다. 담당 Account Lead 의 결정은 Unilever IQ 에 저장돼, 같은 패턴이 다시 나오면 에이전트가 참고합니다.
- 이 claim 하나에서 $12,000 가까이 지켰다고 했습니다.

### Alaska Airlines — Foundry 로 eval → 최적화 → 학습 {#alaska-airlines-foundry-eval}

정비 리포트를 읽고 **ATA 코드**(항공 정비 분류 코드)를 추천하는 에이전트를 Foundry 의 Evaluate → Optimize → Train 순서로 개선한 데모입니다. 추천은 에이전트가, 최종 결정은 정비 엔지니어가 합니다.

- **출발**: gpt-6-astra baseline 의 정확도는 87% 였습니다. 채점 기준에는 Alaska 사내 house rule 준수까지 들어갑니다.
- **프롬프트 최적화**: Agent Optimizer 로 94% 까지 올렸지만 instruction 이 길어져 **비용은 약 4배**가 됐습니다.
- **모델 학습**: 긴 instruction 을 가중치로 옮기려고 MAI-Code-2-Flash 를 RFT 로 학습해 **97%**, 비용은 baseline 대비 **98% 절감**했습니다.
- **조건**: synthetic 정비 기록 150건 × 5 run 평가이고, 비용은 fine-tuned 모델 호스팅을 뺀 예시 추론 비용입니다.

📖 **세션 노트** — [BRK252 · 모델 학습](BRK252-turn-data-into-ai-advantage-training-microsoft-foundry.md) · [BRK249 · 개선 루프](BRK249-from-traces-better-agents-foundry-improvement-loop.md)

### 보안 연구자의 ARTEX 테스트 — 자율 AI 공격을 막아 낸 Defender {#artex-defender}

<figure markdown="span">
  ![키노트 화면에 소개된 보안 연구자의 ARTEX 테스트 게시물과 Microsoft Defender 알림 목록](KEY01-microsoft-ignite-opening-keynote/artex-x-post-keynote.jpg)
  <figcaption>▶ 영상 — ARTEX × Microsoft Defender 테스트</figcaption>
</figure>

Satya 가 Perception 을 소개하기 직전에 보여 준 사례입니다. 독립 보안 연구자가 자율 AI 공격 프레임워크 **ARTEX** 로 Microsoft Defender 가 보호하는 환경을 공격했습니다.

- 에이전트가 계속 lateral movement 를 시도했지만 Defender 의 **automated attack disruption** 이 탈취된 계정을 격리하고 디바이스를 고립시키며 공격이 이어지는 동안에도 막아 냈습니다.
- 공격이 agentic · autonomous 해지는 만큼 방어도 **machine speed 의 agentic response** 여야 한다는 것이 Perception 을 만든 이유입니다.
- 전할 때는 "Defender 가 다 막는다" 보다 "방어 posture 가 갖춰진 환경에서는 자율 공격도 탐지 · 차단된다" 가 정확합니다. Microsoft 벤치마크가 아니라 한 연구자의 테스트입니다.

!!! supplement "세션 외 보충 · Microsoft Security Blog (2026-11-06)"
    [ARTEX abuse expands as cybercriminals target financial sector](https://www.microsoft.com/en-us/security/blog/2026/11/06/artex-abuse-expands-as-cybercriminals-target-financial-sector/) — Microsoft Threat Intelligence 가 관찰한 ARTEX 악용 사례(금융 섹터 대상 Storm-3358), 탐지 신호, honeypot · tarpit · "fake win" 같은 대응 방법, Defender 탐지 목록과 hunting query.

### AT&T — 6만 개 에이전트의 비용·리스크 관리 (Agent 365) {#att-agent-365}

AT&T 는 **60,000+ 에이전트**를 Agent 365 로 관리합니다. Jeremy Legg(AT&T)의 말: "Forgotten agents can become rogue agents."

- 에이전트마다 Entra 의 고유 ID 가 있고, **agent map** 으로 도구 · 리소스 · 사람 · 모델과의 연결과 오류 지점을 봅니다.
- **Action center** 가 보안 · 권한 · 비용 이슈를 우선순위로 묶어 줍니다. 90일 미사용 에이전트는 소유자 알림 → 차단 → 삭제까지 자동화합니다.

<figure markdown="span">
  ![Agents with spike in cost 화면. 24시간 내 비용이 10% 이상 오른 에이전트 10개, 예상치 못한 비용 $1,063, 월말 예상 $68,126, 모델 변경을 되돌리면 절감 가능한 $6,984](KEY01-microsoft-ignite-opening-keynote/agent365-cost-spike.jpg)
  <figcaption>▶ 영상 — Agents with spike in cost</figcaption>
</figure>

- 데모에서는 비용이 뛴 10건 중 **3건이 사용량이 아니라 더 비싼 모델로 바뀐 것**이 원인이었고, 세션당 비용이 1.6–3.4배로 올랐습니다.
- Jeremy Legg: CIO · CTO 가 CFO 에게 토큰 비용을 설명할 때 "you don't want to guess at those numbers."

## Key announcements

키노트에서 GA · Preview 라고 밝힌 항목입니다.

### GA

| 항목 | 설명 |
|------|------|
| [Copilot Home · Office in Copilot](https://www.microsoft.com/en-us/copilot/blog/2026/11/17/copilot-at-microsoft-ignite-expanding-whats-possible-with-intelligence-built-for-work/) | Chat 과 Cowork 를 composer 하나로 묶은 시작 화면과, Copilot 안에서 그대로 쓰는 Word · Excel · PowerPoint 입니다. |
| [Microsoft Decision 1.1](https://commandline.microsoft.com/microsoft-decision-model-ga/) | 라우팅 · 분류 같은 판단을 맡는 전용 모델입니다. multimodal 입력을 지원하고 LLM 대비 10x 넘게 빠르고 200x 저렴합니다. |
| [GPT-6.2 series in Foundry](https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/from-model-choice-to-your-durable-advantage-build-ai-that-keeps-improving/4573609) | 까다로운 작업용 GPT-6.2 Astra 와 운영 에이전트용 GPT-6.2 Sol 을 Foundry 에서 씁니다. |
| [Azure HorizonDB](https://techcommunity.microsoft.com/blog/adforpostgresql/horizondb-postgresql-for-enterprises-developers-and-agents-on-azure-and-fabric/4573498) | built-in Search 와 AI 기능을 갖춘 분산 managed PostgreSQL 입니다. self-managed Postgres 대비 8x 빠릅니다. |
| [Perception](https://techcommunity.microsoft.com/blog/perception-blog/whats-new-with-microsoft-perception-at-ignite-2026/4571834) | Red · Blue · Green team 에이전트를 playbook 으로 묶어 자율 실행하는 agentic security system 입니다. |
| [Cobalt 200 VMs](https://azure.microsoft.com/en-us/blog/azure-cobalt-200-vms-now-available-proven-on-real-workloads-and-built-for-the-agentic-era/) | Azure 의 최고 성능 범용 VM 입니다. |

### Preview

| 항목 | 상태 | 설명 |
|------|------|------|
| [Fabric HorizonDB](https://techcommunity.microsoft.com/blog/adforpostgresql/horizondb-postgresql-for-enterprises-developers-and-agents-on-azure-and-fabric/4573498) | Public Preview | HorizonDB 를 Fabric 으로 가져와 트랜잭션과 분석을 합쳤습니다. serverless 로 수 초 안에 프로비저닝됩니다. |
| [MAI Image 2.7 · Image 2.7 Flash](https://microsoft.ai/news/microsoft-ignite-2026/) | Public Preview | Microsoft 자체 이미지 모델입니다. Mustafa Suleyman 은 Image 2.7 이 이미지 편집 1위 모델이며 비용은 경쟁 모델의 5분의 1이라고 소개했습니다. |
| [Agent 365 Business Analytics](https://techcommunity.microsoft.com/blog/ai-finops-blog/introducing-microsoft-agent-365-business-analytics-turn-ai-investment-into-busin/4574149) | Public Preview (Frontier) | AI 사용 비용을 작업 · 가치와 연결해 보여 줍니다. delegated spending policies 와 non-Microsoft agent cost visibility 는 12월 예정입니다. |

## Resources

- 🎥 Session: https://ignite.microsoft.com/en-US/sessions/KEY01
- ▶ On-demand video: https://medius.microsoft.com/Embed/video-nc/03c19114-cb6e-42d3-9be3-f8b310426589
- 📄 Transcript: https://medius.microsoft.com/video/asset/Transcript/03c19114-cb6e-42d3-9be3-f8b310426589
- 📰 주요 발표 모음: [Microsoft Ignite 2026 Book of News](https://news.microsoft.com/events/ignite/2026/book-of-news/)

**제품별 공식 소개 글**

- Copilot — [Copilot at Microsoft Ignite: Expanding what's possible with intelligence built for work](https://www.microsoft.com/en-us/copilot/blog/2026/11/17/copilot-at-microsoft-ignite-expanding-whats-possible-with-intelligence-built-for-work/) · [Microsoft and Salesforce Announce Copilotforce](https://news.microsoft.com/source/2026/11/17/microsoft-and-salesforce-announce-copilotforce-bringing-trusted-customer-context-and-action-into-microsoft-ai-experiences/)
- Decision 1.1 — [Microsoft-Decision-1.1 is now generally available for fast, low-cost decision making](https://commandline.microsoft.com/microsoft-decision-model-ga/)
- Foundry Models · MAI — [From model choice to your durable advantage: Build AI that keeps improving](https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/from-model-choice-to-your-durable-advantage-build-ai-that-keeps-improving/4573609) · [Microsoft AI 뉴스 · Ignite 2026](https://microsoft.ai/news/microsoft-ignite-2026/)
- AKS · agent sandbox — [Run models and agents on your own Kubernetes clusters: AKS at Microsoft Ignite 2026](https://techcommunity.microsoft.com/blog/appsonazureblog/run-models-and-agents-on-your-own-kubernetes-clusters-aks-at-microsoft-ignite-20/4573912)
- HorizonDB — [HorizonDB: PostgreSQL for enterprises, developers, and agents on Azure and Fabric](https://techcommunity.microsoft.com/blog/adforpostgresql/horizondb-postgresql-for-enterprises-developers-and-agents-on-azure-and-fabric/4573498)
- Cobalt 200 — [Azure Blog · Cobalt 200 VMs GA](https://azure.microsoft.com/en-us/blog/azure-cobalt-200-vms-now-available-proven-on-real-workloads-and-built-for-the-agentic-era/)
- Perception — [What's new with Microsoft Perception at Ignite 2026](https://techcommunity.microsoft.com/blog/perception-blog/whats-new-with-microsoft-perception-at-ignite-2026/4571834)
- ARTEX — [ARTEX abuse expands as cybercriminals target financial sector](https://www.microsoft.com/en-us/security/blog/2026/11/06/artex-abuse-expands-as-cybercriminals-target-financial-sector/)
- Agent 365 — [Introducing Microsoft Agent 365 Business Analytics](https://techcommunity.microsoft.com/blog/ai-finops-blog/introducing-microsoft-agent-365-business-analytics-turn-ai-investment-into-busin/4574149) · [What's new in Microsoft Agent 365: Ignite 2026](https://techcommunity.microsoft.com/blog/agent-365-blog/whats-new-in-microsoft-agent-365-ignite-2026/4571753)
- AI Transparency Initiative — [Microsoft Source 발표](https://news.microsoft.com/source/2026/11/17/microsoft-and-organizations-across-industries-launch-ai-transparency-initiative-to-strengthen-enterprise-trust-in-ai-models-and-agents/)

## Related sessions

키노트에서 한두 문장으로 지나간 발표를 깊이 다룬 세션입니다.

- [BRK361 — Azure HorizonDB: Deep dive into architecture and internals](https://ignite.microsoft.com/en-US/sessions/BRK361) — HorizonDB 가 8x 를 내는 구조
- [BRK542 — Inside Azure with Mark Russinovich](https://ignite.microsoft.com/en-US/sessions/BRK542) — 에이전트 샌드박스와 Agent Grid 의 실제 모습
- [BRK251 — Agents in production: Observe, evaluate, and optimize with Foundry](https://ignite.microsoft.com/en-US/sessions/BRK251) — Foundry 개선 루프의 기능별 상태
- [BRK252 — Turn your data into AI advantage with Training in Microsoft Foundry](https://ignite.microsoft.com/en-US/sessions/BRK252) — Alaska 데모의 Train 단계
- [BRK300 — Building agentic retrieval: From DIY to Foundry IQ](https://ignite.microsoft.com/en-US/sessions/BRK300) — Microsoft IQ 의 검색 쪽
- [BRK290 — Humans, agents, and a game plan: AI governance with GitHub Enterprise](https://ignite.microsoft.com/en-US/sessions/BRK290) — Copilot Fusion 과 에이전트 거버넌스
