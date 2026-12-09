---
session_code: "INV643"
title: "AI infrastructure from cloud to edge"
session_type: "Innovation Session"
topics: ["Windows"]
catalog_tags: []
level: 100
speakers: ["Pavan Davuluri", "Mark Russinovich"]
session_url: "https://ignite.microsoft.com/en-US/sessions/INV643"
video_url: "https://medius.microsoft.com/Embed/video-nc/ae841bed-af6f-4af9-859e-4f6ed34ae775"
source_basis: ["catalog", "transcript", "video"]
description: "Azure AI Core·Foundry-AKS·Azure Catalyst·Confidential/Sovereign Cloud·Azure Local 에어갭과 Windows MXC 에이전트 격리·하이브리드 컴퓨트·Windows Server 2028 을 정리합니다."
tags: ["ai-infrastructure", "aks", "azure-catalyst", "confidential-computing", "sovereign-cloud", "azure-local", "hybrid-intelligence", "mxc", "windows-server-2028"]
status: "review"
last_updated: 2026-12-09
---

# [INV643] AI infrastructure from cloud to edge

`Innovation Session` · `L100` · Windows · 60 min · Speakers: Pavan Davuluri, Mark Russinovich
{ .dg-factsheet }

<!--
  범위: AI Apps · 클라우드 아키텍트 및 고객 공유용 (Cloud~Edge AI 실행 · 격리 · 인프라 방향 중심 — Azure + Windows AI 인프라·에이전트 런타임 균형 정리).
  중점: Azure 파트(Azure Core AI 프리미티브, Foundry + AKS AI Manager + AKS Flex Node 데모, Azure Catalyst 현대화, Confidential Computing 확장 & Sovereign Cloud / Azure Local 에어갭 + Foundry Local) + Windows 파트(엔드포인트 신뢰 기반, MXC 단계별 에이전트 격리 데모 · Windows 365 for Agents · Agent 365, 역할별 AI PC · GitHub Copilot Fusion · Windows 365 Direct Stream · Windows Server 2028 + Foundry · One Path, PwC · Christie's/Replit · Adobe · OpenAI · Meta 사례).
  제외·축소: Windows 엔드포인트 관리 세부(Autopatch · Intune 앱 자동 업데이트 · 선언적 관리)와 일반 작업표시줄 Search/Copilot 로컬 진단·파일 정리 UX 는 세션 영상 참고로 안내.
  구성: 발표 · 아키텍처 · 데모 중심 (TL;DR · Top highlights · Why it matters · Customer scenarios · Key announcements · Architecture · Demo highlights · Caveats & open questions · Resources · Related sessions).
  근거: 공식 트랜스크립트(.docx) + 온디맨드 영상 화면 확인(슬라이드 덱 미공개). 공식 명칭 · 현재 제공 상태 보강은 Ignite 2026 공식 블로그 · Microsoft Learn 기준으로 supplement 블록에 확인 일자와 함께 수록.
-->

Microsoft Azure 의 CTO · Deputy CISO · Technical Fellow 인 **Mark Russinovich** 가 전반부 Azure 클라우드~엣지 AI 인프라를, Windows 리더 **Pavan Davuluri** 와 Windows Product Leader **Navjot Virk** 가 후반부 Windows 하이브리드 인텔리전스 및 서버 확장을 맡아 진행한 60분짜리 Innovation Session 입니다.

## TL;DR

> **AI 에이전트가 프로덕션으로 넘어가면서 인프라는 GPU 한 장을 넘어 고속 데이터 경로, 초고속 격리 샌드박스, 앱 현대화, 기밀·주권 실행을 클라우드부터 엣지와 디바이스까지 하나의 시스템으로 묶는 단계에 들어섰습니다.**

- **Azure AI Core 신규 프리미티브**: 0.5초 미만으로 기동하는 **ACI Agent Sandboxes**, 네트워크 경계를 강제하는 **Agent Grid**, 추론 컨텍스트를 Azure Storage 에 유지하는 **Context Cache** 와 Storage→GPU **Blob over RDMA**(전송 GB 당 CPU 사용률 95% 절감)를 발표했습니다.
- **Foundry–AKS–엣지 단일 실행 경로**: **AKS AI Manager** 와 **AKS Flex Node** 로 기존 AKS 클러스터와 공장 현장 온프레미스 노드를 Foundry 에 바로 붙여 오픈웨이트 모델 추론과 에이전트를 운영합니다.
- **에이전트 주도 현대화와 기밀·주권 AI**: **Azure Catalyst** 로 레거시 앱·데이터·인프라 현대화 기간을 수개월에서 수일로 줄이고, **Confidential Computing** 확장과 **Azure Local** 완전 단절(air-gapped) + **Foundry Local** 로 규제·에어갭 환경까지 같은 경험을 확장했습니다.
- **Windows 에이전트 격리와 하이브리드 컴퓨트 확장**: OS 내장 **Microsoft Execution Containers**(MXC) 기반 6단계 에이전트 격리, **Windows 365 for Agents** 와 **Direct Stream**, **GitHub Copilot Fusion** 로컬 코딩 라우팅, 그리고 Microsoft Foundry 를 서버로 넓히는 **Windows Server 2028**(Public Preview)까지 PC → Server → Azure 단일 경로로 연결했습니다.

<figure markdown="span">

  ![Azure is driving the highest performance 슬라이드. 네 가지 핵심 지표가 카드로 제시됨 — MicroVMs: 생성·복원 500ms 미만(Faster response), Azure Managed Lustre: 체크포인트 쓰기 처리량 642 GiB/s(Better performance), Azure Blob over RDMA: 전송 GB 당 CPU 사용률 95% 절감(Lower cost), Azure Integrated HSM: 서버당 초당 25,000건 이상 서명 연산(More secure)](INV643-ai-infrastructure-from-cloud-edge/azure-ai-performance.jpg)

  <figcaption>▶ 영상 — Azure AI 인프라 4대 핵심 성능 지표 (MicroVMs · Managed Lustre · Blob over RDMA · Integrated HSM)</figcaption>
</figure>

**세션 다시 보기**: [온디맨드 영상](https://medius.microsoft.com/Embed/video-nc/ae841bed-af6f-4af9-859e-4f6ed34ae775) · [Microsoft Ignite 2026 Book of News](https://news.microsoft.com/events/ignite/2026/book-of-news/) — 이 노트는 Azure 와 Windows 의 AI 실행·격리·인프라 축을 중심으로 정리했습니다. Windows Autopatch · Intune 앱 자동 업데이트 · 선언적 관리 세부와 작업표시줄 Search/Copilot 로컬 진단·파일 정리 UX 가 더 궁금하면 세션 영상 후반부를 참고하세요.

## Top highlights

### 1. 실리콘부터 AI Core 까지 — 에이전트 전용 인프라 프리미티브 {#ai-core}

모델 하나를 GPU 에 올리는 것만으로 프로덕션 에이전트를 운영할 수 없습니다. Mark Russinovich 는 에이전트를 "내부자 위험(insider risk)"으로 전제하고, 대규모 추론 데이터 공급과 격리·보안을 플랫폼 기본 프리미티브로 끌어내렸습니다(항목별 수치와 제공 상태는 아래 [Key announcements](#key-announcements) 표 참고).

- **데이터 경로와 보안 하드웨어**: 파인튜닝 체크포인트 저장(**Azure Managed Lustre**), CPU 를 거치지 않는 스토리지→GPU 전송(**Azure Blob over RDMA**), 모델과 분리된 서버 내장 키·토큰 보호(**Azure Integrated HSM**)로 AI 추론·학습의 하부 병목과 자격증명 노출을 줄였습니다.
- **신규 Azure Core 3대 프리미티브**: 기본 컴퓨트·스토리지·네트워킹·실리콘 위에 네트워크 경계(**Agent Grid**), 서버리스 격리 실행(**Agent Sandboxes from Azure Container Instances**), 리전 단위 추론 컨텍스트 재사용(**Context Cache**)을 통합해 Foundry 와 연결합니다.
- **의미**: 애플리케이션 팀마다 샌드박스 기동, 컨텍스트 캐싱, 아웃바운드 차단 프록시를 따로 구축하지 않고 Azure 핵심 계층에서 공통으로 끌어다 쓸 수 있게 됩니다.

### 2. Foundry 와 AKS 의 단일 스펙트럼 — AKS AI Manager · AKS Flex Node {#foundry-aks}

완전 관리형 서버리스(Foundry)와 직접 구축하는 오픈소스 스택(AKS) 사이의 단절을 없애는 발표입니다.

- **운영 통제권 스펙트럼**: 완전 서버리스(Foundry 가 모두 관리) → 중간 지점(**AKS AI Manager** 로 Foundry 가 기존 AKS 위 모델·에이전트를 관리) → 완전 자체 관리(AKS 에서 오픈소스 프레임워크로 직접 구성)까지 하나의 흐름으로 오갈 수 있습니다.
- **온프레미스 엣지 확장**: **AKS Flex Node** 를 쓰면 공장 현장 등 온프레미스 물리 GPU 서버까지 기존 AKS 와 Foundry 배포 파이프라인 안에 편입할 수 있습니다.
- **의미**: 플랫폼 엔지니어링 팀이 보안·규제 승인을 마쳐 둔 기존 AKS 와 온프레미스 하드웨어를 버리지 않고도 AI 팀에 Foundry 개발·배포 경험을 열어 줄 수 있습니다.

📖 **세션 노트** — [BRK420 · Foundry 모델·에이전트를 AKS 와 Flex nodes 로 운영](BRK420-deploy-run-microsoft-foundry-models-agents-aks.md) · [BRK542 · RDMA · ACI 샌드박스 · Agent Grid 아키텍처 심화](BRK542-inside-azure-mark-russinovich.md)

### 3. AI 로 AI 시대의 현대화를 앞당기다 — Azure Catalyst {#azure-catalyst}

온프레미스 인프라의 GPU 조달난·비용 상승, 에이전트 속도(agentic speed)로 빨라진 보안 공격, 패치가 밀린 구형 OS·SQL 환경은 AI 전환의 가장 큰 걸림돌입니다. 기존에는 작은 앱 하나를 파악하고 전환하는 데도 팀 간 인수인계로 수개월에서 반년이 걸렸습니다.

- **엔드투엔드 에이전트 워크플로**: 이번에 발표한 **Azure Catalyst** 는 기존 마이그레이션·현대화 구성요소를 에이전트로 묶어 **탐색(Discovery) → 계획 수립(종속성·비용·보안 케이스·CAF 랜딩존 매핑) → 실행(런북·SQL 관리자·GitHub Copilot 협업) → 검증** 을 자동화합니다.
- **통제와 속도**: 전 과정을 에이전트가 밀고 나가되 필요한 지점마다 사람이 개입해 승인·조정할 수 있으며, 수개월 걸리던 현대화 작업을 수일(days) 단위로 줄이는 것을 목표로 합니다.
- **의미**: 레거시를 먼저 손으로 다 뜯어고친 뒤 AI 를 도입하려던 순서를 뒤집어, 에이전트를 투입해 기존 앱·데이터·인프라를 클라우드 네이티브와 AI-ready 상태로 빠르게 끌어올리는 전환 전략이 현실화됐습니다.

### 4. "어떻게, 어디서 실행할까" — Confidential Computing 확장과 Sovereign Cloud / Azure Local {#confidential-sovereign}

규제 산업과 민감 데이터를 다루는 조직이 AI 를 프로덕션에 올릴 때 남는 마지막 질문은 **사용 중 데이터 보호**와 **실행 위치의 주권**입니다. Azure 는 하드웨어 기반 신뢰 실행 환경(TEE)을 컴퓨트·컨테이너·데이터 전 계층으로 넓히고, 퍼블릭 클라우드에서 완전 단절(air-gapped) 온프레미스까지 이어지는 주권 클라우드 연속선을 제시했습니다.

<figure markdown="span">

  ![Security roadmap 슬라이드. Azure Confidential Computing 포트폴리오가 Compute, Containers, Data 세 행으로 정리됨. Compute: AMD Turin v7 confidential VMs(Public preview), Intel EMR v6 CVM updates(General availability), Nested CVMs AMD Gen9(Private preview). Containers: Confidential AKS worker nodes(General availability), AKS confidential containers (Kata)(Public preview). Data: Confidential PostgreSQL(General availability), Confidential data disk encryption(Private preview), Confidential backups(Public preview)](INV643-ai-infrastructure-from-cloud-edge/confidential-roadmap.jpg)

  <figcaption>▶ 영상 — Azure Confidential Computing 확장 로드맵 (Compute · Containers · Data)</figcaption>
</figure>

- **Confidential Computing 풀스택 확장**: 저장 중(at rest)·전송 중(in transit) 암호화에 더해 메모리 처리 중(in use) 데이터를 보호합니다. 최신 AMD·Intel 기반 CVM, 중첩 워크로드를 보호하는 **Confidential Nested VM**, **AKS Confidential Nodes** 와 **Kata Confidential Containers**, 그리고 **Confidential Backup · Disk Encryption · PostgreSQL** 까지 엔터프라이즈 운영 요건을 채웠습니다.
- **Sovereign Cloud 와 Air-gapped Azure Local**: Sovereign Public Cloud, Sovereign Private Cloud, 파트너 생태계로 이어지는 연속선 위에서 **Sovereign Control Panel** 로 데이터 레지던시·암호화·비즈니스 연속성을 점검합니다. 워크로드를 **Azure Local** 로 옮긴 뒤 퍼블릭 Azure 연결을 스크립트로 완전히 끊어도 **Foundry Local** 기반 에이전트와 로컬 SharePoint 연동이 자급자족 형태로 계속 동작합니다.
- **의미**: 데이터가 외부로 나갈 수 없거나 망 분리·연속성 요건이 엄격한 금융·공공·헬스케어·제조 현장에서도 퍼블릭 Azure 와 같은 Foundry 개발 모델을 유지한 채 온프레미스 단절 환경으로 옮길 수 있습니다.

### 5. Windows 에이전트 격리와 엔드포인트 거버넌스 — MXC · Windows 365 for Agents · Agent 365 {#windows-mxc}

후반부에서 Pavan Davuluri 는 최신 Microsoft Digital Defense Report 를 인용하며, 과거 전문가 역량이 필요하던 취약점 무기화가 이제 프롬프트 한 번으로 줄고 업계 신규 취약점 발생 속도도 올해 두 배로 빨라졌다고 짚었습니다. Microsoft 는 먼저 Windows 자체의 신뢰 기반을 다진 뒤, 그 위에 OS 네이티브 에이전트 격리 런타임과 거버넌스를 올리는 구조를 제시했습니다.

- **엔드포인트 신뢰 기반**: 보안 제품의 핵심 보호 기능을 Windows 커널 모드에서 사용자 모드로 옮기는 **Windows Endpoint Security Platform**(GA), Secure Boot · VBS · Memory Integrity 를 IT 가 한눈에 판단하는 yes/no 시그널로 통합하는 **Windows Baseline Protection**(Announcing), 작업 단위 Windows Hello 검증 후 한시적으로만 권한을 여는 **Windows Administrator Protection**(GA)을 갖췄습니다. 내부적으로도 AI 취약점 스캐닝 에이전트를 투입해 10월 한 달에만 2025년 전체를 넘는 1,100건 이상의 CVE 패치를 배포했습니다.

<figure markdown="span">

  ![Microsoft Execution Containers 슬라이드. 에이전트 격리 스펙트럼이 왼쪽에서 오른쪽으로 Process, Session, WSLc, Micro VM, VM, Windows 365 여섯 단계로 나열되고, Windows 365 단계가 강조 표시됨](INV643-ai-infrastructure-from-cloud-edge/windows-mxc-containment.jpg)

  <figcaption>▶ 영상 — Microsoft Execution Containers(MXC) 6단계 에이전트 격리 스펙트럼</figcaption>
</figure>

- **OS 내장 에이전트 격리(MXC)**: 지난달 GA 된 **Microsoft Execution Containers**(MXC)는 Windows · Linux · macOS 에서 동작하며, Windows 에서는 OS 자체에 내장돼 가장 깊은 제어와 Intune 기반 런타임 정책 강제를 제공합니다. 세션에서는 Process · Session(Entra 신원 분리) · WSLc · 로컬 Micro VM · VM · Windows 365 로 이어지는 6단계 격리 스펙트럼을 제시했습니다(유형별 현재 GA · Preview · Experimental 구분은 [Key announcements](#key-announcements) 아래 보충 블록 참고). 현재는 잘 설계된 에이전트가 작업에 맞춰 격리 단계를 고르지만, 향후에는 IT 가 정책만 두면 Windows 가 실행 중 자동으로 적절한 격리를 배정할 예정입니다(단계별 실행 흐름은 [Demo highlights](#demo-highlights) 참고).
- **전용 Cloud PC 와 전사 거버넌스**: 사용자 PC 와 완전히 분리된 환경이 필요한 에이전트에는 **Windows 365 for Agents** 로 보안 Cloud PC 를 할당해 기존 Windows 플릿과 동일하게 관리합니다(Copilot Studio computer-use 도구 제공, Microsoft Foundry 지원 예정, Copilot Credits 적용). **Agent 365 Governance** 역시 Windows 엔드포인트로 확장돼 IT 가 정책을 한 번 설정하면 모든 관리 디바이스의 모든 에이전트에 일괄 적용됩니다.
- **의미**: 클라우드의 `ACI Agent Sandbox + Agent Grid` 가 서버 쪽 에이전트 경계를 맡는다면, `MXC + Windows 365 for Agents + Agent 365` 는 직원 PC 와 엔드포인트 쪽 에이전트 경계를 OS 레벨에서 완성하는 대칭 구조입니다.

### 6. PC · Cloud PC · 서버로 이어지는 하이브리드 인텔리전스 — Copilot Fusion · Direct Stream · Windows Server 2028 {#windows-hybrid-server}

에이전트 활용이 전사로 번질수록 클라우드 토큰 비용이 누적됩니다. 세션은 작업 특성에 따라 로컬 PC, Cloud PC, 온프레미스 서버, 퍼블릭 Azure 중 가장 맞는 컴퓨트와 모델을 조합하는 **Windows Hybrid Intelligence** 를 제시했습니다.

- **역할별 AI PC 와 GitHub Copilot Fusion**(Preview): 지식근로자는 **Copilot+ PC**(Intel Core Ultra 등), 개발자·빌더는 **NVIDIA RTX Spark**(Surface Laptop Ultra 등)와 **AMD Ryzen AI Max Series** PC 에서 **GitHub Copilot Fusion** 으로 일상 코딩 작업을 `MAI Code-Flash` 같은 로컬 모델로 라우팅합니다. 책상 위에서 조 단위(trillion-parameter-class) 프런티어 모델을 돌려야 하는 팀에는 **NVIDIA DGX Station for Windows** 를 제공하며, AMD · Intel · NVIDIA · Qualcomm 과 주요 PC 제조사 전반으로 생태계를 넓혔습니다.
- **Windows 365 Direct Stream**(Introducing): PC 가격이 40% 이상 오르고 IT 예산이 빠듯한 상황에서, 기존 PC 수명을 늘리고 하드웨어 교체 없이 몇 분 만에 컴퓨트를 배정할 수 있도록 클라우드 스트리밍 기술을 전면 강화했습니다. 불안정 네트워크 연결 신뢰성을 약 300% 끌어올렸고, NVIDIA 협력 GPU Cloud PC(**2027년 초 프리뷰 예정**)는 최대 듀얼 4K 60fps 를 저지연·절반 대역폭(일상 작업 기준)으로 스트리밍합니다.

<figure markdown="span">

  ![Announcing: Windows Server 2028 슬라이드. Extending Microsoft Foundry to your servers, with support for AMD Instinct MI350P and NVIDIA Grace Blackwell Ultra 문구와 aka.ms/WSTAP 안내가 표시됨](INV643-ai-infrastructure-from-cloud-edge/windows-server-2028-foundry.jpg)

  <figcaption>▶ 영상 — Windows Server 2028(Public Preview): Microsoft Foundry 확장 및 AMD · NVIDIA 가속기 지원</figcaption>
</figure>

- **Windows Server 2028**(Public Preview): 강화된 OS 베이스라인과 Trusted Launch VM 을 기본으로, 최초로 PC 와 함께 **Intune · Windows Autopatch** 로 통합 관리하면서 인프라 팀은 **Azure Arc** 로 운영할 수 있습니다. **Microsoft Foundry** 를 Windows Server 2028 로 확장하고 GA 시점에 **AMD Instinct MI350P** 와 **NVIDIA DGX Station**(GB300) 지원을 더해 사내 데이터 옆 서버를 자체 "토큰 팩토리"로 전환합니다. 세션은 대량 AI 작업을 하이브리드 인텔리전스로 옮기면 5년 TCO 를 절반 이상 줄일 수 있다고 제시했습니다.
- **의미**: 향후 12~18개월의 PC · 서버 교체(refresh) 결정이 곧 다음 교체 주기까지의 AI 토큰 비용과 실행 범위를 결정하므로, 역할별 Copilot+ PC · Windows 365 · Windows Server 2028 을 하나의 AI 인프라 계획으로 묶어야 합니다.

## Why it matters

- **에이전트는 기존 웹 앱과 전혀 다른 인프라 병목을 만듭니다**: 코드 실행을 동반하는 자율 에이전트는 0.5초 미만 샌드박스 기동, 컨텍스트 재계산을 피하는 스토리지 캐시, 그리고 프롬프트 인젝션 시에도 외부 유출을 막는 네트워크 경계(Agent Grid · MXC)가 필수입니다. 앱 팀이 이를 개별 구현하기보다 Azure AI Core 와 OS 런타임에서 기본 제공받는 방향으로 판이 바뀌고 있습니다.
- **Cloud · Datacenter · Edge 를 하나의 제어 평면으로 묶는 이유**: 지연 시간(공장 카메라·로봇), 데이터 주권과 망 분리(금융·의료·공공), 기존 GPU·PC 자산의 TCO 최적화라는 세 가지 제약 때문에 모든 추론을 퍼블릭 클라우드에만 둘 수 없습니다. Foundry 를 정점으로 AKS · Flex Node · Azure Local(Foundry Local) · Windows Server 2028 · Windows PC 까지 같은 배포·거버넌스 모델을 유지하는 것이 이번 세션의 핵심 설계 방향입니다.
- **레거시 현대화가 AI 도입의 선행 조건에서 동시 과제로 바뀌었습니다**: 온프레미스 구형 시스템은 보안 공격 표면이자 AI 연동의 병목입니다. Azure Catalyst 처럼 탐색–CAF 랜딩존 설계–코드·DB 전환을 에이전트로 자동화하면 "현대화가 끝난 뒤에 AI 를 도입한다"는 수년짜리 대기를 압축할 수 있습니다.

## Customer scenarios

### Columbia Sportswear — 에이전트 주도 현대화로 설계·배포 속도 단축

매장과 이커머스 전반에서 고객 기대치가 높아진 **Columbia Sportswear** 는 기술 부채 해소와 빠른 변경 대응을 위해 에이전트 기반 현대화를 도입했습니다. 과거 4주 걸리던 문제 분석과 아키텍처 탐색을 에이전트로 첫날 4~5개 대안까지 좁혀 다음 주 곧바로 코딩에 들어가고 있으며, 은행 파트너가 보안 요건을 변경했을 때도 Logic Apps 를 수정해 당일 배포했습니다. AI 없이 수주~수개월 걸렸을 작업을 수일 안에 방향을 잡아 구현한 사례입니다.

### 산업 엣지 3사 — 현장 데이터 옆에서 AI 실행

지연 시간, 데이터 주권, 자체 컴퓨트 활용이 중요한 산업 현장 사례 세 곳이 소개됐습니다.

- **Rockwell Automation**: Azure AI, Azure IoT Operations, Fabric 을 공장 현장 시스템과 결합해 초저지연 현장 컴퓨팅과 엔터프라이즈 인텔리전스를 연결했습니다.
- **Chevron**: Azure 기반으로 드론, 로봇, 현장 센서를 연결해 운영 환경에 AI 를 적용하고 있습니다.
- **Husqvarna**: Azure AI 로 제조 운영을 현대화해 공장 작업자가 현장 문제를 더 빠르게 해결하도록 지원하고 있습니다.

### OpenAI · Meta · Microsoft 내부 운영 — Windows 에이전트 격리 실전 적용

Windows 파트에서는 대규모 코딩·업무 에이전트에 격리 런타임을 실전 적용한 사례가 공유됐습니다.

- **OpenAI Codex**: Windows 11 개발자 환경에 **Microsoft Execution Containers**(MXC) 기반 샌드박싱 모드를 기본 활성화해 빠른 설정과 강력한 네트워크 강제, 세밀한 파일 접근 제어를 제공합니다.
- **Meta Superintelligence Labs**: Windows 코딩 에이전트 샌드박싱 방식을 비교 검증한 끝에 MXC 를 채택해 사내 코딩 에이전트(`Muse Code`)에 기본 적용했으며, 30,000대 이상의 Windows 디바이스에서 운영 중입니다.
- **Microsoft Business Operations**: **Windows 365 for Agents** 로 사내 업무 처리 자동화를 구축해 처리 시간을 60% 단축했습니다.

### PwC — 130개국 36만 대 디바이스의 하이브리드 AI 배치 전략

세션 마지막 대담에 오른 **PwC** 디지털 워크플레이스 글로벌 리더 Josh Emde 는 130개국 이상 360,000대 이상의 엔드포인트를 운영하며 디바이스를 "단순 지급 장비"에서 **전략적 AI 인프라**로 재정의한 경험을 공유했습니다.

- **전기처럼 보이지 않는 하이브리드 AI**: 월요일 오전 7시 30분 컨설턴트가 PC 를 열면 민감한 고객 자료는 로컬 기기에 남고 무거운 추론만 클라우드를 거친 결과물이 이미 준비돼 있는 상태를 목표로 합니다. 사용자가 어디서 실행할지 고르지 않아도 워크로드가 알아서 배치되는 방향입니다.
- **디바이스로 AI 를 끌어당기는 4가지 요인**: **데이터 주권, 보안, 속도, 비용** 때문에 엣지·데이터센터·프라이빗/퍼블릭 클라우드에 걸친 하이브리드 AI 아키텍처가 필수이며, 이미 모든 직원의 손에 들려 있는 PC 가 그 출발점입니다.
- **페르소나 × 하드웨어 × 소프트웨어 결합**: 장비가 아니라 업무에서 출발해, 고객 컨텍스트를 조사하는 컨설턴트와 코딩 지원을 쓰는 개발자에게 표준화된 하드웨어를 역할별로 맞춤 구성합니다. 노트북과 Cloud PC 어디서나 일상 업무 앱 안에 일관된 경험을 심어야 파일럿이 전사 도입으로 이어지며, 다음 과제로는 "로컬 vs 클라우드 배치 제어"를 먼저 확립한 뒤 모델·스킬·버전·벤치마크 관리 계층을 구축하는 전략을 꼽았습니다.

### Christie's & Replit · Adobe — 로컬 데이터 주권과 OS 레벨 앱 신뢰

- **Christie's & Replit**: 고가 미술품 등 극도로 민감한 컬렉션 데이터를 다루는 **Christie's** 는 데이터 주권을 지키기 위해 **Replit** 의 Windows 로컬 에이전트를 활용합니다. Replit 은 Windows 앱 내부의 로컬 AI 추론과 MXC 기반 OS 네이티브 샌드박스를 결합해 민감 데이터가 기기 밖으로 나가지 않으면서도 기업 정책을 지키도록 구현했습니다.
- **Adobe**: **Windows Baseline Protection** 파트너로 참여해, AI 로 정교해진 위조·변조·악성 소프트웨어 위협에 맞서 앱 다운로드·설치 시점부터 Adobe 의 애플리케이션 이해도와 Windows OS 레벨 보호를 결합해 위험을 조기에 식별하는 협력을 소개했습니다.

### 가상 데모 시나리오 — Caldova Pharmaceuticals · Contoso Agent

세션의 세 가지 Azure 라이브 데모는 가상 제약사 **Caldova Pharmaceuticals** 를, Windows MXC 단계별 격리 데모는 가상 IT 보안 매니저 Maria 의 **Contoso agent** 를 배경으로 진행됐습니다(실제 고객사가 아닌 데모 시나리오입니다). 각 데모에서 가져갈 아키텍처 패턴은 아래 [Demo highlights](#demo-highlights) 에 정리했습니다.

*적용 아이디어*: 국내 금융·제조·공공 고객처럼 망 분리·데이터 주권 요건이 강하거나 기존 Kubernetes·VMware·Windows PC 자산이 큰 조직이라면, **① 클라우드·엣지 실행(기존 AKS + Flex Node · 에어갭 Azure Local + Foundry Local) ② 레거시 전환(Azure Catalyst CAF 랜딩존 파일럿) ③ 엔드포인트 격리·비용 최적화(MXC 정책 + 역할별 AI PC · Windows 365 · Windows Server 2028)** 의 3축으로 단계별 도입을 검토해 볼 수 있습니다.

## Key announcements

세션에서 발표·언급된 항목을 Azure 핵심 인프라, 기밀·주권 클라우드, Windows 핵심 발표 순으로 모았습니다. 상태는 세션 발화와 슬라이드 표기 기준입니다.

| 항목 | 상태 | 설명 |
|---|---|---|
| [Azure Blob over RDMA](https://azure.microsoft.com/en-us/blog/introducing-azure-catalyst-agentic-modernization-and-new-ai-infrastructure-innovations/) | Announcing | 스토리지 서버에서 VM · GPU 메모리로 CPU 를 거치지 않고 직접 데이터를 전송하는 초저지연 경로입니다. 퍼블릭 클라우드 최초로 발표됐으며, Azure Storage 데이터 이동 작업의 CPU 사용률을 전송 GB 당 95% 절감합니다. |
| [Azure Managed Lustre](https://learn.microsoft.com/en-us/azure/aks/azure-managed-lustre-introduction) | 미언급 | HPC · AI 워크로드용 오픈소스 기반 관리형 병렬 파일 시스템입니다. 대규모 모델 파인튜닝 체크포인트 저장에서 `642 GiB/s` 처리량을 제시했습니다. |
| [Azure Integrated HSM](https://learn.microsoft.com/en-us/azure/security/fundamentals/azure-integrated-hardware-security-module-overview) | 미언급 | 모든 Azure 서버에 내장되는 하드웨어 보안 모듈입니다. 자격증명·토큰·시크릿을 AI 모델과 분리된 하드웨어 경계에 두고 서버당 초당 25,000건 이상 서명 연산을 처리합니다. |
| [Agent Grid](https://techcommunity.microsoft.com/blog/AzureNetworkingBlog/introducing-agent-grid/4573407) | Announcing | Agent Sandbox 바로 옆 네트워크 계층에서 에이전트의 외부 연결과 허용 리소스·웹사이트 정책을 강제합니다. 에이전트가 의도치 않은 대상에 접근하지 못하도록 중앙에서 제어합니다. |
| [Agent Sandboxes from Azure Container Instances](https://learn.microsoft.com/en-us/azure/container-instances/container-instances-ai-sandboxes) | Announcing | 서버리스 컨테이너인 ACI 에 에이전트 전용 기능을 확장한 microVM 격리 샌드박스입니다. 500ms 미만으로 생성·복원되며 Agent Grid · Context Cache · Foundry 와 통합됩니다. |
| [Context Cache](https://azure.microsoft.com/en-us/blog/introducing-azure-catalyst-agentic-modernization-and-new-ai-infrastructure-innovations/) | Announcing | 대규모 추론의 처리된 컨텍스트 캐시를 Azure Storage 에 보관하는 Azure Core 프리미티브입니다. 에이전트가 종료 후 다른 서버에서 재기동되더라도 컨텍스트를 재계산하지 않아 비용과 기동 지연을 줄입니다. |
| [AKS AI Manager](https://techcommunity.microsoft.com/blog/appsonazureblog/run-models-and-agents-on-your-own-kubernetes-clusters-aks-at-microsoft-ignite-20/4573912) | Announcing | AKS 위에서 오픈소스 프리미티브로 AI 모델 추론과 에이전트 워크로드, GPU 플릿 스케줄링을 관리합니다. Foundry 의 관리형 경험과 AKS 자체 운영을 하나의 경로로 잇습니다. |
| [AKS Flex Node](https://learn.microsoft.com/en-us/azure/aks/flex-nodes-for-aks-overview) | 미언급 | 온프레미스 물리 서버나 공장 엣지 GPU 노드를 AKS 클러스터의 노드로 편입해 Foundry 모델 배포 대상으로 활용합니다. 로컬 컴퓨트를 고객이 직접 관리하면서 클라우드와 같은 배포 파이프라인을 씁니다. |
| [Azure Catalyst](https://techcommunity.microsoft.com/blog/azuremigrationblog/azure-catalyst-one-connected-agent-led-modernization-experience-across-apps-data/4573988) | Announcing | 앱·데이터·인프라 현대화의 탐색–종속성 분석–비용/보안 케이스–CAF 랜딩존 매핑–런북 실행–GitHub Copilot 검증을 에이전트로 통합 자동화합니다. 수개월 걸리던 현대화 주기를 수일 단위로 압축합니다. |
| [Intel EMR v6 Confidential VM 업데이트](https://techcommunity.microsoft.com/blog/AzureConfidentialComputingBlog/what%E2%80%99s-new-in-azure-confidential-computing-%E2%80%94-ignite-2026/4573909) | GA | 최신 Intel 프로세서 기반 Confidential VM 의 성능·기능 개선 사항을 정식 제공합니다. |
| [AMD Turin v7 Confidential VMs](https://techcommunity.microsoft.com/blog/AzureConfidentialComputingBlog/what%E2%80%99s-new-in-azure-confidential-computing-%E2%80%94-ignite-2026/4573909) | Public Preview | 최신 세대 AMD 프로세서 기반 기밀 가상 머신으로, 사용 중 데이터를 하드웨어 TEE 로 보호합니다. |
| [Nested CVMs (AMD Gen9)](https://techcommunity.microsoft.com/blog/AzureConfidentialComputingBlog/what%E2%80%99s-new-in-azure-confidential-computing-%E2%80%94-ignite-2026/4573909) | Private Preview | Azure 위에서 고객이 직접 생성·관리하는 중첩(nested) 가상화 워크로드까지 Confidential VM 으로 보호합니다. |
| [Confidential AKS worker nodes](https://learn.microsoft.com/en-us/azure/aks/use-cvm) | GA | AKS 워커 노드 자체를 기밀 VM 경계 안에서 실행해 컨테이너 워크로드의 메모리 데이터를 보호합니다. |
| [AKS confidential containers (Kata)](https://techcommunity.microsoft.com/blog/AzureConfidentialComputingBlog/what%E2%80%99s-new-in-azure-confidential-computing-%E2%80%94-ignite-2026/4573909) | Public Preview | AKS 위에서 Kata Containers 기반으로 파드 단위 기밀 격리를 직접 관리할 수 있는 컨테이너 런타임입니다. |
| [Confidential PostgreSQL](https://learn.microsoft.com/en-us/azure/postgresql/security/security-confidential-computing) | GA | 데이터베이스 처리 중 메모리 데이터를 하드웨어 TEE 경계로 보호하는 기밀 PostgreSQL 옵션입니다. |
| [Confidential backups](https://learn.microsoft.com/en-us/azure/backup/confidential-vm-backup) | Public Preview | Confidential VM 의 백업·복구 수명주기를 기밀 환경 요건에 맞춰 지원합니다. |
| [Confidential data disk encryption](https://techcommunity.microsoft.com/blog/AzureConfidentialComputingBlog/what%E2%80%99s-new-in-azure-confidential-computing-%E2%80%94-ignite-2026/4573909) | Private Preview | 기밀 게스트 내부에서 연결된 데이터 디스크를 암호화해 호스트 노출을 차단합니다. |
| [Azure Local 단절 운영 & Foundry Local](https://techcommunity.microsoft.com/blog/azurearcblog/whats-new-with-sovereign-private-cloud-at-microsoft-ignite-2026/4573886) | 미언급 | Azure Local 노드를 퍼블릭 Azure 와 완전히 끊은 에어갭 상태에서도 Foundry Local 로 에이전트를 만들고 로컬 SharePoint · SQL 데이터와 연동해 운영합니다. |
| [Windows Endpoint Security Platform](https://blogs.windows.com/windowsexperience/2026/11/17/microsoft-ignite-2026-building-windows-for-the-next-era-of-work/) | GA | 보안 솔루션의 핵심 보호 기능을 Windows 커널 모드에서 사용자 모드로 옮겨 보안 수준을 유지하면서 OS 복원력을 높입니다. |
| [Windows Baseline Protection](https://blogs.windows.com/windowsexperience/2026/11/17/microsoft-ignite-2026-building-windows-for-the-next-era-of-work/) | Announcing | Secure Boot · VBS · Memory Integrity 등 핵심 보안 기능을 단일 검증 가능 상태(IT 용 yes/no 시그널)로 통합합니다. |
| [Windows Administrator Protection](https://blogs.windows.com/windowsexperience/2026/11/17/microsoft-ignite-2026-building-windows-for-the-next-era-of-work/) | GA | 로컬 관리자가 평소 일반 사용자 권한으로 동작하다 필요한 작업에만 Windows Hello 검증 후 한시적으로 권한을 부여하고 회수합니다. |
| [Microsoft Execution Containers (MXC)](https://blogs.windows.com/windowsdeveloper/2026/11/17/enterprise-deployment-of-governed-agents-on-windows/) | GA | Windows OS 에 내장된 에이전트 격리 런타임입니다(지난달 GA). Windows · Linux · macOS 에서 동작하며 Windows 에서는 OS 네이티브 제어와 Intune 정책 연동을 지원합니다(개별 격리 기능의 Preview · Experimental 구분은 아래 보충 블록 참고). |
| [Windows 365 for Agents](https://techcommunity.microsoft.com/blog/windows-itpro-blog/windows-365-at-ignite-2026-introducing-new-cloud-pc-capabilities-for-people-agen/4570006) | 미언급 | 에이전트에 전용 보안 Cloud PC 를 할당해 기존 PC 플릿과 동일하게 관리합니다. Copilot Studio 의 computer-use 도구로 제공되며 Microsoft Foundry 지원 예정, Copilot Credits 적용 대상입니다. |
| [GitHub Copilot Fusion (Hybrid Intelligence)](https://blogs.windows.com/windowsexperience/2026/11/17/microsoft-ignite-2026-building-windows-for-the-next-era-of-work/) | Preview | NVIDIA RTX Spark · AMD Ryzen AI Max 개발자 PC 에서 `MAI Code-Flash` 같은 로컬 코딩 모델로 일상 코딩을 라우팅해 토큰 비용을 절감합니다. |
| [Windows 365 Direct Stream](https://techcommunity.microsoft.com/blog/windows-itpro-blog/windows-365-at-ignite-2026-introducing-new-cloud-pc-capabilities-for-people-agen/4570006) | Introducing | Windows 365 의 차세대 클라우드 스트리밍 기술로, 불안정 네트워크 연결 신뢰성을 약 300% 높였습니다. NVIDIA GPU Cloud PC(듀얼 4K 60fps · 절반 대역폭)는 2027년 초 프리뷰 예정입니다. |
| [Windows Server 2028](https://techcommunity.microsoft.com/blog/windowsservernewsandbestpractices/windows-server-2028-a-trusted-foundation-for-an-evolving-enterprise/4574112) | Public Preview | 강화된 보안 베이스라인·Trusted Launch VM, Intune/Windows Autopatch + Azure Arc 통합 관리, 그리고 Microsoft Foundry 확장을 제공합니다. GA 시 AMD Instinct MI350P 와 NVIDIA DGX Station(GB300)을 지원합니다. |

!!! supplement "세션 외 보충 · Ignite 2026 공식 발표 블로그 · Microsoft Learn (확인 2026-12-06)"
    세션에서 `Announcing` · `미언급` 으로 넘어간 항목과 슬라이드 표기의 세부 제공 상태를 공식 Ignite 2026 발표 글([Book of News](https://news.microsoft.com/events/ignite/2026/book-of-news/), [Azure Catalyst & AI Infra](https://azure.microsoft.com/en-us/blog/introducing-azure-catalyst-agentic-modernization-and-new-ai-infrastructure-innovations/), [Azure Catalyst 상세](https://techcommunity.microsoft.com/blog/azuremigrationblog/azure-catalyst-one-connected-agent-led-modernization-experience-across-apps-data/4573988), [AKS Ignite 2026](https://techcommunity.microsoft.com/blog/appsonazureblog/run-models-and-agents-on-your-own-kubernetes-clusters-aks-at-microsoft-ignite-20/4573912), [Confidential Computing](https://techcommunity.microsoft.com/blog/AzureConfidentialComputingBlog/what%E2%80%99s-new-in-azure-confidential-computing-%E2%80%94-ignite-2026/4573909), [Sovereign Private Cloud](https://techcommunity.microsoft.com/blog/azurearcblog/whats-new-with-sovereign-private-cloud-at-microsoft-ignite-2026/4573886), [Windows Ignite 2026](https://blogs.windows.com/windowsexperience/2026/11/17/microsoft-ignite-2026-building-windows-for-the-next-era-of-work/)) 및 Microsoft Learn 기준으로 확인한 보충입니다.

    - **Azure Catalyst**: Book of News 기준 **Azure Catalyst** 본체와 **Azure Catalyst agent**(구 Azure Copilot migration agent)는 **GA** 이며, Azure Migrate 와 GitHub Copilot modernization 을 통합했습니다. Rulebooks 와 BYOM 도 **GA**, SQL 웨이브 마이그레이션 · MongoDB · Azure Files · Blob · Oracle 평가 · BizTalk→Logic Apps 등 확장 시나리오는 **Public Preview** 입니다.
    - **Azure Core · AKS 프리미티브**: Book of News 기준 **Agent Grid**, **Agent Sandbox extension for AKS**, **Flex nodes for AKS** 는 **Preview** 입니다. **Azure Integrated HSM** 은 [공식 발표(2026-05-13)](https://techcommunity.microsoft.com/blog/azurecompute/announcing-the-general-availability-of-azure-integrated-hardware-security-module/4517103) 기준 AMD D/E v7 Trusted Launch VM(8 vCore 이상, Windows 우선)에서 **GA**(추가 비용 없음), **Azure Managed Lustre** `642.2 GiB/s` 수치는 [MLPerf Storage v3.0(2026-09-02)](https://techcommunity.microsoft.com/blog/azurehighperformancecomputingblog/scaling-ai-storage-azure-managed-lustre-excels-in-mlperf-storage-v3-0/4552351) 벤치마크(AMLFS 125 · 4,096 TiB · 1250B 파라미터 체크포인트 워크로드) 결과입니다.
    - **Confidential Computing 세부 구분**: Ignite 2026 Confidential Computing 블로그(2026-11-17) 기준 AMD EPYC Turin v7 CVM 은 **gated preview**, Confidential AKS worker nodes 는 기존 AMD SEV-SNP 에 더해 Intel TDX 가 Azure Container Linux 에서 **GA** · Ubuntu 26.04 에서 **Preview** 입니다. 차세대 Confidential Child Capable VM 기반 파드 단위 Kata 기밀 컨테이너는 개발 중(planned for a future release)으로 안내돼 있어 세션 슬라이드 표기(`Public preview`)와 범위 차이가 있습니다. 또한 [Confidential PostgreSQL Learn 문서](https://learn.microsoft.com/en-us/azure/postgresql/security/security-confidential-computing) 기준 관리형 PostgreSQL Flexible Server 옵션은 고객 대상 원격 증명(remote attestation)을 노출하지 않습니다.
    - **Azure Local & Foundry Local**: Sovereign Private Cloud 블로그(2026-11-17) 기준 **Foundry Local on Azure Local**, **AMD SEV-SNP Confidential VMs on Azure Local**, **SQL Server on Azure Local**, **GitHub Enterprise Local** 은 **GA** 이며, **Connected-to-disconnected operations**, **Foundry Local Agent Service · Guardrails**, **Intel TDX CVM**, **DocumentDB · Blob Storage on Azure Local** 은 **Preview** 입니다.
    - **Windows 세부 상태**: Windows Experience 블로그(2026-11-17) 기준 **Windows Baseline Protection** 은 Windows Insider Program **Preview**, **MXC** 는 Learning/Permissive 모드 **GA** · Process container 개선 **Preview** · Local Micro VMs **Experimental** 입니다. 또한 [MXC 아키텍처 문서](https://learn.microsoft.com/en-us/windows/apps/develop/mxc/architecture)(확인 2026-12-09) 기준 Session 격리는 사용자·세션 상태를 분리하지만 MXC 파일·네트워크·UI 필터링은 제공하지 않으며(Windows `IsolationSession` 은 파일 시스템 정책을 거부), 파일·네트워크 제한이 필요하면 Process 격리 등 정책 지원 백엔드를 선택해야 합니다. **Windows 365 for Agents** 는 올해 초 **GA** 됐으며, 온프레미스 앱 접근은 **Public Preview**, 상시 실행용 persistent Cloud PC 는 **Frontier Private Preview**, Microsoft Foundry 통합은 내년 초 **Preview** 예정입니다. **AMD Instinct MI350P** 는 2027년 상반기 Windows Server 2025 이상 대상 **Preview** 예정입니다.

## Architecture

### 1. Azure AI Core 풀스택 계층 구조

세션은 Azure AI 인프라를 실리콘·컴퓨트·스토리지·네트워킹의 기반 계층 위에 **AI Core 3대 프리미티브**와 **Confidential AI** 보안 경계를 얹은 단일 시스템으로 제시했습니다.

<figure markdown="span">

  ![AI core 아키텍처 슬라이드. 맨 위 AI core 와 CONFIDENTIAL AI 레이어 아래 세 개의 핵심 블록으로 Agent Grid, Agent Sandbox(내부 MicroVM 위에 AI agents 실행), Context Cache 가 나란히 배치되고, 그 아래 기반 계층으로 Silicon, Compute, Storage, Networking 과 Agentic operations 가 가로로 받치고 있음](INV643-ai-infrastructure-from-cloud-edge/ai-core-architecture.jpg)

  <figcaption>▶ 영상 — Azure AI Core 계층 구조 (Agent Grid · Agent Sandbox · Context Cache + Confidential AI)</figcaption>
</figure>

- **실행 경계와 통신 경계의 분리**: 에이전트 내부 코드가 변조되더라도 통신 정책을 우회할 수 없도록, 실행 환경 내부가 아니라 샌드박스 바깥 네트워크 계층(`Agent Grid`)에서 아웃바운드 허용 정책을 강제하는 구조입니다.
- **상태 비저장 실행과 리전 단위 재기동**: 샌드박스가 종료된 뒤 리전 내 다른 서버에서 다시 뜰 때 GPU 재계산과 CPU 병목을 피하도록, 추론 컨텍스트를 Azure Storage 에 두고 RDMA 경로로 공급하는 설계입니다.

### 2. Cloud ~ Sovereign Private Cloud ~ Edge 연속선

실행 위치가 퍼블릭 클라우드에만 머물지 않는 이유를 세션은 **지연 시간(Latency) · 보안/데이터 주권(Security) · 경제성(Economics)** 세 축으로 정리했습니다.

<figure markdown="span">

  ![Microsoft Sovereign Cloud 슬라이드. 무한대(∞) 형태 다이어그램에 Sovereign Public Cloud, Sovereign Private Cloud, Sovereign Partner Ecosystem 세 축이 연결돼 있으며, 운영·컴플라이언스·연속성 요구를 충족하는 하이브리드 연속선으로 설명됨](INV643-ai-infrastructure-from-cloud-edge/sovereign-cloud-continuum.jpg)

  <figcaption>▶ 영상 — Microsoft Sovereign Cloud 연속선 (Public · Private · Partner Ecosystem)</figcaption>
</figure>

- **퍼블릭 클라우드 → 주권 프라이빗 클라우드 연속 전환**: `Sovereign Control Panel` 에서 데이터 레지던시, 저장·전송 암호화, 비즈니스 연속성 준비 상태를 점검한 뒤, 퍼블릭 Azure 와 같은 서비스 모델로 **Azure Local** 에 워크로드를 배치합니다.
- **산업 엣지 확장**: 공장 카메라·센서처럼 물리 현장과 맞닿은 초저지연 추론은 **AKS Flex Node** 또는 **Azure Local**(Foundry Local)로 내려, 데이터가 현장을 벗어나지 않고도 클라우드와 같은 배포·관리 체계를 유지합니다.

### 3. Windows 하이브리드 컴퓨트 스펙트럼과 One Path (PC → Server → Azure)

Windows 파트는 디바이스와 온프레미스 서버를 별도 사일로가 아니라 Azure 와 이어지는 하나의 AI 실행 경로로 설계했습니다.

<figure markdown="span">

  ![One path to build agents, with the flexibility to choose where they run 슬라이드. Build(PC 아이콘) — Run(서버 아이콘) — Scale(Azure 로고) 세 단계가 가로 직선으로 연결되어, 에이전트를 한 경로로 개발하고 실행 위치를 유연하게 선택하는 구조를 보여 줌](INV643-ai-infrastructure-from-cloud-edge/windows-one-path.jpg)

  <figcaption>▶ 영상 — One path to build agents: PC(Build) → Windows Server(Run) → Azure(Scale)</figcaption>
</figure>

- **단일 개발·배포 경로(Build → Run → Scale)**: 예를 들어 `NVIDIA Nemotron` 같은 오픈 모델로 에이전트를 만들 때, 개발자 PC 에서 개발하고 사내 데이터 옆의 **Windows Server 2028**(Foundry 확장)이나 클라이언트에서 실행하며, 대규모 확장이 필요할 때 **Azure** 로 넘기되 최종 사용자 경험은 일관되게 Windows PC 로 전달합니다.
- **실행 위치 배치 기준**: 지연 시간, 데이터 주권, 토큰 TCO 요구에 따라 로컬 PC · Cloud PC · 사내 서버 · 퍼블릭 클라우드 중 워크로드가 머물 자리를 고르면서도, 신원(Entra) · 정책(Intune · Agent 365) · 관리(Autopatch · Azure Arc)는 단일 체계로 유지합니다.

## Demo highlights

세션의 Azure · Windows 핵심 라이브 데모 네 건을 실제 아키텍처에 재사용할 수 있는 패턴 중심으로 묶었습니다.

| 패턴 | 구성 | 쓸 곳 |
|---|---|---|
| 클라우드 Foundry + 기존 AKS + 공장 엣지 통합 추론 | Microsoft Foundry + AKS AI Manager + `Llama 3.3 70B` (AKS) + **AKS Flex Node** (`Qwen3-VL-4B-Instruct`, 온프레미스 카메라·GPU) | 규제 승인된 기존 AKS 와 현장 물리 GPU 를 유지하면서 Foundry 로 에이전트·모델을 일원 배포할 때 |
| CMDB 기반 에이전트 주도 앱·DB·랜딩존 현대화 | **Azure Catalyst** + ServiceNow CMDB + CAF Landing Zone(App Service · SQL Hyperscale Elastic Pool · Azure Files) + GitHub Copilot | 수개월 걸리는 레거시 탐색·비용 산출·CAF 아키텍처 매핑·코드(.NET→.NET Core)·DB 전환을 수일 단위로 압축할 때 |
| 망 분리(Air-gapped) 비즈니스 연속성 & 로컬 에이전트 | Sovereign Control Panel + **Azure Local**(Disconnected operations) + **Foundry Local** + 로컬 SQL · SharePoint | 퍼블릭 클라우드 연결이 완전히 차단된 규제·보안 환경에서도 사내 문서 기반 에이전트를 지속 운영해야 할 때 |
| 작업 위험도별 OS 네이티브 에이전트 격리 | **Microsoft Execution Containers**(MXC) + Microsoft Entra 신원 분리 + Session · Process · Local Micro VM 컨테이너 + Intune 정책 | 직원 PC 에이전트의 행위를 사용자와 분리 감사하고, 일반 파일 작업과 악성코드 테스트 같은 고위험 실행의 격리 강도를 차등 적용할 때 |

### 1. Caldova 공장 미세 중단 진단 — Foundry + AKS + AKS Flex Node

가상 제약사 Caldova 의 Plant 2 · Line 7 은 잦은 미세 중단(micro-stops)으로 엔지니어가 수동 조사하는 데 **2시간 40분**이 걸리고 있었습니다. 플랫폼 팀이 보안·오픈소스 구성을 마쳐 둔 기존 AKS 추론 클러스터를 Foundry 에 바로 연결해 `Llama 3.3 70B Instruct` 를 배포한 뒤, 공장 현장 카메라가 연결된 물리 GPU 서버를 **AKS Flex Node** 로 편입해 로컬 비전 모델(`Qwen3-VL-4B-Instruct`)까지 같은 흐름으로 올렸습니다.

<figure markdown="span">

  ![Azure Portal 의 Kubernetes center AI/ML 검토 및 생성 화면. AI workload manager 로 ai-manager-caldova-prod, AKS 클러스터로 aks-caldova-inference-westus2 가 지정되고, Qwen/Qwen3-VL-4B-Instruct 모델이 Flex node pool plant2-line7-local-vision(FlexNodes) 에 배치되며 예상 월간 모델 컴퓨트 비용이 Not billed by Azure 로 표시됨](INV643-ai-infrastructure-from-cloud-edge/demo-flex-node-deploy.jpg)

  <figcaption>▶ 영상 — AKS AI Manager 와 Flex Node 로 온프레미스 공장 노드에 비전 모델 배포</figcaption>
</figure>

현장 물리 GPU 장비(`plant2-line7-local-vision`)를 AKS 의 Flex node pool 로 붙이면, 클라우드와 동일한 배포 UI 와 정책 아래에서 소형 비전 모델을 엣지에 바로 배치할 수 있습니다. 오른쪽 비용 패널에 `Not billed by Azure` 로 표시되듯 고객이 이미 보유한 온프레미스 컴퓨트 비용은 Azure 가 중복 과금하지 않으며, 민감한 공장 카메라 영상을 클라우드로 올리지 않고 현장에서 바로 처리할 수 있습니다.

<figure markdown="span">

  ![Caldova 생산라인 에이전트 진단 결과 화면. 진단 시간이 4분(Diagnosis: 4 min)으로 단축됐고, 연결된 미세 중단 3건, 온도 편차 -9도(171도 vs 180도 설정값), 로트 코드 이상 23건, 히터 회로 접촉 불량 원인 추정, 작업자 승인용 수리 계획 버튼, 그리고 Flex Node 로컬 비전 카메라가 촬영한 블리스터 팩 인쇄 흐림 증빙 이미지가 한 화면에 표시됨](INV643-ai-infrastructure-from-cloud-edge/demo-factory-diagnosis.jpg)

  <figcaption>▶ 영상 — 클라우드 추론 + 엣지 로컬 비전 에이전트로 장애 진단을 2시간 40분에서 4분으로 단축</figcaption>
</figure>

클라우드 AKS 의 70B 추론 모델과 현장 Flex Node 의 비전 모델을 엮은 에이전트가 센서 신호 38건과 로컬 카메라 이미지를 교차 상관해 히터 회로 접촉 불량을 4분 만에 찾아냈습니다. 하단 상태 표시에는 `AgentGrid blocked upload`, `Sandbox + snapshot`, `Operator approval` 이 함께 나타나, 에이전트의 비인가 업로드 차단과 최종 수리 작업의 사람 승인(human-in-the-loop)까지 운영 경계에 포함된 구성을 보여 줍니다.

### 2. Caldova Asset Manager 현대화 — Azure Catalyst

온프레미스 자산 10개 앱 · 25대 VM 의 ServiceNow CMDB 인벤토리를 Azure Catalyst 에 올리면 종속성 분석과 우선순위 산출이 자동으로 끝납니다. 첫 번째 대상인 `Caldova Asset Manager` 에 대해 경영진 설득용 비즈니스 케이스를 뽑고, 플랫폼 팀의 CAF 랜딩존 정책에 맞춘 대상 아키텍처와 실행 런북을 생성해 SQL 관리자와 개발자(GitHub Copilot + 기존 CI/CD)가 각자 익숙한 도구에서 병렬로 전환을 마무리했습니다.

<figure markdown="span">

  ![Azure Catalyst 의 Business case Financial summary 화면. 현재 비용 $300.96K, Azure 비용 $161.01K, 연간 절감액 $139.95K(46.5% 비용 절감)와 항목별 절감 내역(Compute & licensing $90.92K, IT Staff $39.11K 등), 하단 Value Unlocked on Azure 영역에 Azure Hybrid Benefit $25.12K, ESU 1년 절감 $4.86K, Carbon Emission 17.86 MtCO2e, Azure Value Uplift $212.39K 가 표시됨](INV643-ai-infrastructure-from-cloud-edge/demo-catalyst-business-case.jpg)

  <figcaption>▶ 영상 — Azure Catalyst 가 자동 산출한 비즈니스 케이스 · TCO 절감 · Azure Value Uplift (Caldova 데모)</figcaption>
</figure>

현대화 착수 전 가장 오래 걸리는 "어떤 앱을 먼저 옮길지, 비용과 보안 이득이 얼마인지"를 CMDB 인벤토리 기반으로 자동 정량화한 화면입니다. 단순 인프라 비용 비교를 넘어 Azure Hybrid Benefit, ESU 절감, 탄소 배출, 그리고 운영·생산성 이득(Azure Value Uplift)까지 한 장으로 묶어 의사결정 병목을 줄이는 구성을 보여 줍니다(수치는 가상 기업 Caldova 데모 기준입니다).

<figure markdown="span">

  ![Caldova-Asset-Manager 구독의 CAF 랜딩존 아키텍처 매핑 화면. koreacentral 리전의 Caldova-Asset-Manager-vnet 안에 Ingress tier(Azure Application Gateway v2), Web tier(Azure App Service Plan · Web App), Data tier(Azure Cache for Redis · Azure SQL Database Hyperscale elastic pool), Private endpoint tier(azure-files-pe)가 자동 배치되고, 오른쪽에 Azure Files · Key Vault · Monitor 등 관리 리소스가 나열됨](INV643-ai-infrastructure-from-cloud-edge/demo-catalyst-caf-map.jpg)

  <figcaption>▶ 영상 — 플랫폼 팀의 CAF 랜딩존 표준에 맞춰 자동 매핑된 타깃 아키텍처</figcaption>
</figure>

플랫폼 엔지니어링 팀이 정의한 보안·비용 거버넌스와 Cloud Adoption Framework(CAF) 랜딩존 기준을 반영해 웹 티어는 App Service, 데이터 티어는 SQL Database Hyperscale Elastic Pool 과 Redis, 파일 스토리지는 Private Endpoint 기반 Azure Files 로 자동 매핑했습니다. 이 매핑과 종속성 그래프가 그대로 다음 단계의 실행 런북과 GitHub Copilot 코드 현대화(.NET → .NET Core) 입력으로 이어집니다.

### 3. 완전 단절(Air-gapped) 주권 AI 운영 — Sovereign Control Panel · Azure Local · Foundry Local {#airgap-foundry-local}

퍼블릭 클라우드 연결이 끊겨도 핵심 AI 연구 업무를 중단할 수 없는 주권·연속성 시나리오입니다. Sovereign Control Panel 에서 데이터 레지던시와 암호화·연속성 상태를 확인한 뒤, 워크로드를 옮겨 둔 Azure Local 클러스터에서 단절 스크립트를 실행해 퍼블릭 Azure 와의 연결을 완전히 차단했습니다.

<figure markdown="span">

  ![Azure Portal 의 Azure Local Disconnected operations 목록 화면. OrgData-01(100코어), DisCluster-A(120코어), DisCluster-B(160코어) 세 클러스터의 Connection intent 가 Air-gapped, Connection status 가 Disconnected 로 전환된 상태가 표시됨](INV643-ai-infrastructure-from-cloud-edge/demo-azure-local-airgap.jpg)

  <figcaption>▶ 영상 — 스크립트로 퍼블릭 Azure 연결을 완전 차단한 Azure Local 단절 운영 상태</figcaption>
</figure>

`Connection intent: Air-gapped` 와 `Connection status: Disconnected` 로 전환되면 퍼블릭 Azure 포털에서는 더 이상 실시간 연결 상태를 읽을 수 없지만, 온프레미스의 Azure Local 클러스터는 자급자족형 로컬 Azure 인스턴스로 독립 가동을 이어 갑니다. 망 분리나 외부 회선 장애 상황에서도 워크로드를 재구축하지 않고 연속성을 유지하는 전환 지점을 보여 줍니다.

<figure markdown="span">

  ![Caldova Research workspace 화면. 왼쪽에 임상시험 Study C-104 의 8주차 등록 현황(Site 014, Site 031 기준 미달)과 팀 검토용 후속 조치 초안이 표시되고, 오른쪽 Clinical Research Investigator 에이전트가 로컬 SQL 스냅샷(trial_site_enrollment)과 로컬 SharePoint 문서(C-104 Enrollment Plan)를 근거로 브리프를 생성한 결과가 표시됨](INV643-ai-infrastructure-from-cloud-edge/demo-foundry-local-disconnected.jpg)

  <figcaption>▶ 영상 — 퍼블릭 클라우드 단절 상태에서 Foundry Local 에이전트가 로컬 SQL · SharePoint 근거로 작성한 연구 브리프</figcaption>
</figure>

퍼블릭 클라우드와 완전히 끊긴 환경에서도 온프레미스의 **Foundry Local** 위에서 `Clinical Research Investigator` 에이전트를 생성하고, 로컬 SharePoint 문서와 로컬 SQL 스냅샷(데모 시뮬레이션 데이터)을 컨텍스트로 연결해 사내 연구 앱에 바로 통합했습니다. 단절된 내부망에 있는 민감 데이터를 외부로 반출하지 않고도 클라우드 Foundry 와 동일한 에이전트 활용 패턴을 유지할 수 있음을 보여 준 장면입니다.

### 4. 작업 위험도에 따른 에이전트 단계별 격리 — Microsoft Execution Containers (MXC)

IT 보안 매니저 Maria 의 PC 에서 실행되는 단일 `Contoso agent` 가 일상 업무부터 고위험 악성코드 테스트까지 위험도에 맞춰 **Session → Process → Local Micro VM** 세 단계 격리를 전환하는 데모입니다.

<figure markdown="span">

  ![Windows 작업 관리자의 Users 탭과 Contoso agent 앱 나란히 표시된 화면. Users 목록에 Maria(4) 와 Contoso agent(1) 가 서로 다른 Active 사용자로 분리 표시되고, 하단에 Session container: its own identity, its own space 자막이 표시됨](INV643-ai-infrastructure-from-cloud-edge/demo-mxc-session.jpg)

  <figcaption>▶ 영상 — MXC Session 컨테이너: 작업 관리자에서 사용자와 분리된 Entra 기반 에이전트 신원</figcaption>
</figure>

로컬 에이전트가 사용자 계정으로 그대로 실행되면 사람이 수행한 작업과 에이전트가 수행한 작업을 구분해 감사하기 어렵습니다. MXC Session 컨테이너는 `Contoso agent` 에 Microsoft Entra 기반 독립 신원을 부여해 작업 관리자에서도 Maria 와 분리된 별도 사용자로 실행하며, 누가 어떤 작업을 수행했는지 추적 가능한 신원·세션 경계를 제공합니다.

<figure markdown="span">

  ![왼쪽에 Fabrikam_Contract_Redline.pdf(Cloud Services Agreement) 문서와 1개 파일만 허용(1 file allowed)되고 나머지 파일이 잠긴 파일 탐색기가 보이고, 오른쪽 Contoso agent 가 해당 계약서의 미결 쟁점 3가지를 요약하고 회신 초안(DRAFT REPLY · NOT SENT)을 작성한 화면. 하단에 Process container: access to only this file, nothing else 자막이 표시됨](INV643-ai-infrastructure-from-cloud-edge/demo-mxc-process.jpg)

  <figcaption>▶ 영상 — MXC Process 컨테이너: 지정된 계약서 1개 파일에만 읽기 권한을 제한한 실행</figcaption>
</figure>

신규 보안 벤더 계약서 쟁점 요약과 회신 초안 작성처럼 파일 하나만 다루는 경량 작업에는 가벼운 Process 컨테이너를 적용합니다. 폴더 전체가 아니라 지정된 단일 계약서(`Fabrikam_Contract_Redline.pdf`)에만 해당 작업 동안 읽기 권한을 부여하고 나머지 파일 접근을 막아, 최소 권한 원칙을 체감 지연 없이 구현하는 패턴입니다.

<figure markdown="span">

  ![왼쪽 Contoso agent 창에 의심 악성코드 대상 벤더 스캐닝 도구 실행 요청이 있고, 오른쪽에 DISPOSABLE MICRO VM · SEALED 패널이 1~4단계(환경 시작 → 테스트 실행 → 결과 준비 → 환경 삭제)를 표시하며 Threat detected(Contained inside this box only) 경고를 띄운 화면. 하단에 Micro VM container: Hypervisor isolation 자막이 표시됨](INV643-ai-infrastructure-from-cloud-edge/demo-mxc-microvm.jpg)

  <figcaption>▶ 영상 — MXC Local Micro VM: 의심 악성코드 검증 후 즉시 폐기되는 하이퍼바이저 격리 샌드박스</figcaption>
</figure>

의심 악성코드 샘플에 벤더 스캐닝 도구를 실행하는 고위험 작업에서는 일회성 로컬 Micro VM 을 생성해 하이퍼바이저 격리 경계 안에서 테스트를 수행합니다. 데모에서는 격리된 환경 안에서 위협을 탐지(`Contained inside this box only`)해 결과를 보고한 뒤, 해당 Micro VM 환경을 즉시 폐기하는 흐름을 보여 줬습니다.

## Caveats & open questions

- **Confidential Computing 세부 적용 조건**: 세션 슬라이드에서 공개된 AMD Turin v7 CVM, Nested CVM, AKS 기밀 컨테이너(Kata), Confidential PostgreSQL · Backup · Disk Encryption 등의 지원 리전, 접근 조건(게이트 신청 여부), 원격 증명(attestation) 지원 범위는 세션 안에서 구체적으로 다루지 않았습니다. 실제 도입 전 공식 지원 매트릭스와 위 보충 블록의 최신 안내를 반드시 교차 확인해야 합니다.
- **AKS Flex Node 의 과금·운영 경계**: 데모 화면에 온프레미스 로컬 모델 컴퓨트는 `Not billed by Azure` 로 표시됐지만, Flex Node 자체의 클라우드 관리 비용이나 지원 하드웨어·OS 요건은 이 세션에서 구체적으로 다루지 않았습니다(세부 설계는 [BRK420](BRK420-deploy-run-microsoft-foundry-models-agents-aks.md) 및 Microsoft Learn 참고 필요).
- **Azure Catalyst 의 단축 효과 범위**: 세션은 수개월~반년 작업을 수일로 줄일 수 있다고 강조했지만, 실제 엔터프라이즈 환경에서는 맞춤형 레거시 의존성, 사내 변경 승인 절차, 규제 검증이 소요 시간을 좌우합니다. 데모의 46.5% 비용 절감 수치 역시 가상 기업 Caldova 기준이므로 실제 CMDB 기반 파일럿으로 검증해야 합니다.
- **Azure Local 단절 운영의 모델·기능 범위**: 에어갭 환경에서 Foundry Local 로 실행 가능한 모델 카탈로그 크기, 하드웨어 최소 사양, 그리고 퍼블릭 Azure 대비 지원 기능 차이는 세션에서 상세 수치가 제시되지 않았습니다.
- **Windows 파트 하드웨어·출시 시점과 TCO 산출 조건**: NVIDIA GPU 기반 Windows 365 Direct Stream 은 2027년 초 프리뷰, AMD Instinct MI350P 와 NVIDIA DGX Station(GB300)은 Windows Server 2028 GA 시점 지원 예정으로 안내됐습니다. 또한 MXC 의 IT 정책 기반 실시간 자동 격리 선택은 향후 기능이며, 대량 AI 작업의 하이브리드 전환으로 "5년 TCO 를 절반 이상 절감"할 수 있다는 주장의 구체적 산출 조건(모델·사용량·하드웨어 기준)은 세션에서 공개되지 않았습니다.

## Resources

- 🎥 Session: https://ignite.microsoft.com/en-US/sessions/INV643
- ▶️ Video: https://medius.microsoft.com/Embed/video-nc/ae841bed-af6f-4af9-859e-4f6ed34ae775
- 📰 주요 발표 모음: [Microsoft Ignite 2026 Book of News](https://news.microsoft.com/events/ignite/2026/book-of-news/)

**제품별 공식 소개 글 · Microsoft Learn**

- [Introducing Azure Catalyst agentic modernization and new AI infrastructure innovations](https://azure.microsoft.com/en-us/blog/introducing-azure-catalyst-agentic-modernization-and-new-ai-infrastructure-innovations/) (2026-11-17)
- [Azure Catalyst: one connected, agent-led modernization experience across apps, data, and infra](https://techcommunity.microsoft.com/blog/azuremigrationblog/azure-catalyst-one-connected-agent-led-modernization-experience-across-apps-data/4573988) (2026-11-17)
- [Run models and agents on your own Kubernetes clusters: AKS at Microsoft Ignite 2026](https://techcommunity.microsoft.com/blog/appsonazureblog/run-models-and-agents-on-your-own-kubernetes-clusters-aks-at-microsoft-ignite-20/4573912) (2026-11-17)
- [Introducing Agent Grid](https://techcommunity.microsoft.com/blog/AzureNetworkingBlog/introducing-agent-grid/4573407) (2026-11-17)
- [What's New in Azure Confidential Computing — Ignite 2026](https://techcommunity.microsoft.com/blog/AzureConfidentialComputingBlog/what%E2%80%99s-new-in-azure-confidential-computing-%E2%80%94-ignite-2026/4573909) (2026-11-17)
- [What's new with Sovereign Private Cloud at Microsoft Ignite 2026](https://techcommunity.microsoft.com/blog/azurearcblog/whats-new-with-sovereign-private-cloud-at-microsoft-ignite-2026/4573886) (2026-11-17)
- [Microsoft Ignite 2026: Building Windows for the next era of work](https://blogs.windows.com/windowsexperience/2026/11/17/microsoft-ignite-2026-building-windows-for-the-next-era-of-work/) (2026-11-17)
- [Enterprise Deployment of Governed Agents on Windows (MXC)](https://blogs.windows.com/windowsdeveloper/2026/11/17/enterprise-deployment-of-governed-agents-on-windows/) (2026-11-17)
- [Windows 365 at Ignite 2026: Direct Stream & Windows 365 for Agents](https://techcommunity.microsoft.com/blog/windows-itpro-blog/windows-365-at-ignite-2026-introducing-new-cloud-pc-capabilities-for-people-agen/4570006) (2026-11-17)
- [Windows Server 2028: A trusted foundation for an evolving enterprise](https://techcommunity.microsoft.com/blog/windowsservernewsandbestpractices/windows-server-2028-a-trusted-foundation-for-an-evolving-enterprise/4574112) (2026-11-17)
- [AKS AI Manager concepts (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/aks/ai-manager/concepts) · [Flex nodes for AKS overview (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/aks/flex-nodes-for-aks-overview) · [Serverless sandboxes in ACI (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/container-instances/container-instances-ai-sandboxes) · [Azure Integrated HSM overview (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/security/fundamentals/azure-integrated-hardware-security-module-overview) · [Azure Confidential Computing portfolio (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/confidential-computing/overview-azure-products) · [MXC architecture and containment models (Microsoft Learn)](https://learn.microsoft.com/en-us/windows/apps/develop/mxc/architecture)

## Related sessions

- [BRK542 — Inside Azure with Mark Russinovich](BRK542-inside-azure-mark-russinovich.md) — Guest RDMA · Blob over RDMA, DACS, ACI AI 샌드박스, Agent Grid, 정보 흐름 통제 아키텍처 심화
- [BRK420 — Deploy and run Microsoft Foundry models and agents on AKS](BRK420-deploy-run-microsoft-foundry-models-agents-aks.md) — AKS AI Manager, Flex nodes, Agent Grid 기반 Caldova 데모 및 관리형 vs 자체 관리 선택 기준 심화
- [KEY01 — Microsoft Ignite opening keynote](KEY01-microsoft-ignite-opening-keynote.md) — Ignite 2026 전체 발표 흐름 속 Azure AI 프리미티브와 Windows 하이브리드 인텔리전스 위치 확인
- [BRK448 — Run secure agent loops in production with isolated sandboxes at scale](https://ignite.microsoft.com/en-US/sessions/BRK448) — 프로덕션 에이전트 격리 샌드박스 확장 운영 심화
- [BRK412 — Rethink modernization end to end with agents](https://ignite.microsoft.com/en-US/sessions/BRK412) — Azure Catalyst 의 탐색–설계–실행 엔드투엔드 현대화 심화
- [BRK442 — Build sovereign AI with Azure Local and Foundry Local](https://ignite.microsoft.com/en-US/sessions/BRK442) — Azure Local 과 Foundry Local 기반 주권·단절 AI 구축 심화
- [BRK443 — From models to infrastructure: Confidential AI at Hyperscale on Azure](https://ignite.microsoft.com/en-US/sessions/BRK443) — 하이퍼스케일 Confidential AI 인프라·모델 보호 심화
- [BRK418 — What's new and what's next for Windows Server](https://ignite.microsoft.com/en-US/sessions/BRK418) — Windows Server 2028 보안·관리·Microsoft Foundry 확장 심화
- [BRK560 — Hybrid Intelligence: Making It Real with Windows PCs](https://ignite.microsoft.com/en-US/sessions/BRK560) — Windows PC 기반 하이브리드 인텔리전스 및 로컬 AI 운영 심화
