---
session_code: "THR897"
title: "Cloud management for every Windows Server​"
session_type: "Theater"
topics: ["Cloud & AI"]
catalog_tags: []
level: 200
speakers: ["Theo Tran", "Cindy Wan"]
session_url: "https://ignite.microsoft.com/en-US/sessions/THR897"
video_url: "https://medius.microsoft.com/Embed/video-nc/9bdb8e68-c1f3-43aa-99a3-5ab32982ca69"
source_basis: ["catalog", "transcript", "video"]
description: "Levi Strauss & Co.가 매장 수백 곳을 운영하면서 ERP · SQL Server를 옮기는 동안 Azure Arc와 Azure Update Manager로 패치와 ESU를 한곳에서 관리한 사례입니다."
tags: ["customer-story", "retail", "azure-arc", "migration", "windows-server", "esu"]
status: "done"
last_updated: 2026-12-09
---

<!-- 범위: 리테일 고객 사례 — Levi Strauss & Co. 가 매장 운영을 유지하며 ERP · SQL Server 를 옮긴 사례, 사례를 이해하는 데 필요한 Azure Arc · Azure Update Manager · ESU 월 단위 과금 / 제외: Windows Admin Center 가상화 모드, hotpatching 데모, Windows Server 2028, Windows Server in Intune preview, World Bank 사례 (세션 영상으로 안내) / 구성: 고객 사례 노트(tags: customer-story) — 사례 → 이전 기간의 문제 → 쓰인 구성 요소 / 가정(autopilot): 세션 밖 보충(supplement) 없이 세션 내용만 -->

# [THR897] Levi Strauss & Co. 고객 사례 — 매장을 멈추지 않고 서버를 옮기는 동안의 패치와 ESU

`Theater` · `L200` · Cloud & AI · 25 min · Speakers: Theo Tran, Cindy Wan
{ .dg-factsheet }

Windows Server PM 인 **Theo Tran** 과 **Cindy Wan** 이 Windows Server 의 클라우드 관리를 소개한 Theater 세션입니다. 이 노트는 세션 후반의 Levi Strauss & Co. 사례를 중심으로 정리합니다.

## TL;DR

> **Levi Strauss & Co. 는 매장 수백 곳을 계속 운영하면서 오래된 ERP · SQL Server 를 옮기는 동안, Azure Arc 로 온프레미스 서버를 Azure Update Manager 에 연결해 패치와 ESU 를 한곳에서 관리했습니다.** Azure Migrate 로 서버 1대를 옮길 때마다 2~3시간을 줄였고, 옮겨 간 Azure SQL Managed Instance 에서 지연 시간을 절반으로 줄이고 최대 IOPS 를 60% 높였습니다.

<figure markdown="span">

  ![Levi Strauss & Co. 사례의 고객 인용, 상황, 해결, 결과를 정리한 슬라이드다.](THR897-cloud-management-every-windows-server/levi-strauss-case-study.jpg)

  <figcaption>▶ 영상 — Case study – Levi Strauss & Co.</figcaption>
</figure>

## Why it matters

서버 이전은 하루에 끝나지 않습니다. 옮기는 동안에도 남은 서버는 패치해야 하고, 지원이 끝나는 OS 는 보호해야 합니다. 세션은 Windows Server 2016 지원이 2027년 1월에 끝난다고 짚고, ESU(Extended Security Updates)를 Azure Arc 로 등록하면 1년치를 미리 사지 않고 **월 단위로** 낼 수 있다고 설명합니다.

<figure markdown="span">

  ![Azure Arc 로 활성화하는 ESU 의 보안 · 가시성 · 월 단위 과금과, Azure 포털에서 ESU 를 등록하는 화면을 보여 준다.](THR897-cloud-management-every-windows-server/esu-enabled-by-azure-arc.jpg)

  <figcaption>▶ 영상 — Extended Security Updates enabled by Azure Arc</figcaption>
</figure>

- **이전 진도에 맞춰 줄어드는 비용**: 세션의 예시로, 서버 1,000대 중 6개월 뒤 500대를 업그레이드했다면 라이선스 core 수를 남은 500대 기준으로 줄이고, 800대를 마쳤다면 200대분만 냅니다(Levi Strauss 의 수치가 아닌 설명용 예시).

## Customer scenarios

### 누가 — Levi Strauss & Co.

전 세계 매장 수백 곳을 운영하는 리테일 기업입니다. 세션은 이 사례를 "Arc 를 마이그레이션 기간에 쓰는 모습을 보여 주는 좋은 예" 로 소개했고, 상황 · 해결 · 결과는 TL;DR 의 사례 슬라이드에 정리돼 있습니다.

- *적용 아이디어*: 매장 · 지점이 많은 리테일에서 서버 이전이 여러 달 걸린다면, 먼저 Arc 로 연결해 패치 · ESU 를 한곳으로 모으고, 이전이 끝난 서버만큼 ESU core 수를 줄여 가는 순서로 계획할 수 있습니다.

## Architecture

<figure markdown="span">

  ![Azure, AWS, 온프레미스의 서버를 Azure Arc 로 연결해 Inventory, Defender, Monitor, Sentinel, Policy, Update Manager, Automation 같은 Azure 서비스를 함께 쓰는 구조다.](THR897-cloud-management-every-windows-server/azure-arc-enabled-servers.jpg)

  <figcaption>▶ 영상 — Azure Arc-enabled Servers</figcaption>
</figure>

사례에 쓰인 구성 요소입니다.

| 항목 | 설명 |
|---|---|
| [Azure Arc](https://learn.microsoft.com/en-us/azure/azure-arc/servers/overview) | Azure 밖(데이터센터 · 지점 · 다른 클라우드)의 서버를 Azure 에 연결하는 다리입니다. Arc 에이전트를 설치해 등록하는 것 자체는 무료이고, 그 위에서 필요한 Azure 서비스를 골라 켭니다. |
| [Azure Update Manager](https://learn.microsoft.com/en-us/azure/update-manager/overview) | Azure 와 Arc 로 연결된 Windows · Linux 서버에 빠진 업데이트를 한곳에서 보고, 유지 관리 시간에 맞춰 패치를 예약합니다. 일정 변경 권한은 RBAC 로 관리합니다. Software Assurance 고객(또는 Windows Server 2025 pay-as-you-go)에게 추가 비용 없이 제공되는 서비스 중 하나로 소개됐습니다. |
| [ESU enabled by Azure Arc](https://learn.microsoft.com/en-us/azure/azure-arc/servers/prepare-extended-security-updates) | 지원이 끝난 Windows Server · SQL Server 에 보안 업데이트를 받습니다. Azure 포털에서 등록합니다. |
| Azure Migrate | 서버 이전에 쓴 도구입니다(영상 16:30). |
| [Azure SQL Managed Instance](https://learn.microsoft.com/en-us/azure/azure-sql/managed-instance/sql-managed-instance-paas-overview) | 데이터베이스 이전 대상입니다. |

세션의 나머지 내용(Windows Admin Center 가상화 모드, hotpatching 데모, Windows Server in Intune preview 등)은 [세션 영상](https://medius.microsoft.com/Embed/video-nc/9bdb8e68-c1f3-43aa-99a3-5ab32982ca69)을 참고하세요.

## Caveats & open questions

- 지연 시간 · IOPS 개선은 어떤 워크로드를 무엇(이전 환경)과 비교한 수치인가요?
- 서버 몇 대를 어느 기간에 걸쳐 옮겼고, 그동안 ESU 를 월 단위로 낸 서버는 몇 대였나요?

## Resources

- [THR897 공식 세션 페이지](https://ignite.microsoft.com/en-US/sessions/THR897)
- [온디맨드 영상](https://medius.microsoft.com/Embed/video-nc/9bdb8e68-c1f3-43aa-99a3-5ab32982ca69)
- [Azure Arc-enabled servers Overview — Microsoft Learn](https://learn.microsoft.com/en-us/azure/azure-arc/servers/overview)

## Related sessions

- [ODSP2115 — AI-supported decision making in transport: Optimizing split orders](ODSP2115-ai-supported-decision-making-transport-optimizing-split-orders.md) — Albert Heijn 공급망의 주문 분할 AI 조언 에이전트 사례
- [BRK409 — Modernize faster with AI-powered discovery, planning, and execution](https://ignite.microsoft.com/en-US/sessions/BRK409) — Levi Strauss 가 엔터프라이즈 시스템을 현대화하고 1000개 넘는 에이전트를 배포했다고 소개
- [BRK413 — Govern, secure, and operate anywhere with Azure Arc](https://ignite.microsoft.com/en-US/sessions/BRK413) — Azure Arc 고객으로 Levi's 를 언급한 Arc 세션

<!--
T1 근거 위치 — THR897 영상 영어 자막 · 공식 트랜스크립트:
- 발표자(Windows Server PM) 소개: 00:00–00:30.
- Azure Arc 개념 · 무료 · 서비스 선택: 05:30–06:30.
- Azure Update Manager(Windows · Linux, Azure · Arc, 예약, RBAC): 13:50–14:30. Software Assurance 혜택(추가 비용 없음): 14:30–15:00.
- ESU 와 Arc 월 단위 과금, Windows Server 2016 지원 종료(2027년 1월), 1,000대 예시: 15:00–16:10.
- Levi Strauss 사례(ERP · SQL Server, 매장 수백 곳, Update Manager 로 패치 · ESU, Azure Migrate 2~3시간, SQL MI 지연 절반 · IOPS 60%): 16:10–17:00, 슬라이드 "Case study – Levi Strauss & Co." 캡처 16:40.
-->
