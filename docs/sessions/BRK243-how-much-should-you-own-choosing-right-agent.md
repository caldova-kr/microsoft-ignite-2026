---
session_code: "BRK243"
title: "How much should you own? Choosing the right agent architecture"
session_type: "Breakout"
topics: ["Agent Platform"]
catalog_tags: ["Github Copilot", "Microsoft Foundry", "Governance"]
level: 200
speakers: ["Glenn Condron", "Amanda Foster", "Lakshmi Ramakrishnan", "Jeffrey Quesnelle"]
session_url: "https://ignite.microsoft.com/en-US/sessions/BRK243"
video_url: "https://medius.microsoft.com/Embed/video-nc/8ed62341-3a6a-4d9d-af8d-ffecad34b07f"
source_basis: ["catalog", "video", "slides"]
description: "Foundry에서 Responses API 기반 Prompt agent, Copilot harness, Hosted agent 중 무엇을 고를지 실행 순서와 하네스의 관리 책임을 기준으로 비교합니다."
tags: ["foundry", "agent-architecture", "copilot-harness", "hosted-agents"]
status: "done"
last_updated: 2026-11-30
---

<!-- 범위: AI Apps 고객·아키텍트 관점에서 실행 순서와 하네스의 관리 책임, 건설 현장 데모와 Nous Research 사례 / 제외: 세션 밖 가격·리전·출시 상태, 음성 구현 상세 / 구성: 선택 기준 → 파트너 사례 → 방식별 비교 → 데모 -->

# [BRK243] How much should you own? Choosing the right agent architecture

`Breakout` · `L200` · Agent Platform · 45 min · Speakers: Glenn Condron, Amanda Foster, Lakshmi Ramakrishnan, Jeffrey Quesnelle
{ .dg-factsheet }

## TL;DR

> **먼저 지침과 도구로 충분한지, 실행 순서까지 코드로 고정해야 하는지 판단합니다.** Foundry Agent Service의 Prompt agent는 Microsoft가 실행 루프를 관리합니다. 스킬이나 에이전트 파일이 필요하면 같은 Prompt agent 범주의 **Copilot harness**를, 프레임워크나 실행 루프를 직접 제어해야 하면 **Hosted agent**를 검토합니다. Hosted agent에서도 코드는 팀이 관리하고 실행 인프라는 Foundry가 맡습니다.

<figure markdown="span">

  ![Responses API 기반 Prompt agent, Copilot harness, Hosted agent별로 개발자가 제공하는 것과 Microsoft가 관리하는 범위를 비교한 슬라이드입니다.](BRK243-how-much-should-you-own-choosing-right-agent/architecture-choices.jpg)

  <figcaption>슬라이드 #8 — Prompt agents or hosted agents</figcaption>
</figure>

**세션 다시 보기**: [온디맨드 영상과 영어 자막](https://medius.microsoft.com/Embed/video-nc/8ed62341-3a6a-4d9d-af8d-ffecad34b07f) · [공식 발표 슬라이드](https://medius.microsoft.com/video/asset/PPT/8ed62341-3a6a-4d9d-af8d-ffecad34b07f)

## Why it matters

**선택 기준은 코드의 유무가 아니라 실행 순서의 제어권**입니다. 하네스는 모델과 도구를 호출하고 다음 작업을 결정하는 실행 루프입니다. 스킬로 절차를 알려 줄 수는 있지만, 실행 순서 자체가 요구사항이라면 그 순서를 워크플로 코드에 둡니다. 순서를 고정해도 모델이 생성한 결과의 정확성까지 보장되지는 않으므로 평가는 여전히 필요합니다.

## Customer scenarios

### Nous Research의 Hermes Agent

발표에 파트너로 참여한 Nous Research는 **자체 오픈소스 하네스인 Hermes Agent**를 Foundry에서 운영하는 방식을 소개했습니다. 시작점은 직접 만들던 에이전트 ID와 계정·메일 설정을 조직 규모에서 반복하기 어렵다는 문제였습니다.

<figure markdown="span">

  ![Nous Research가 유지하는 Hermes 실행 루프와 스킬·메모리, Foundry가 맡는 호스팅·ID·배포를 나란히 보여 주는 슬라이드입니다.](BRK243-how-much-should-you-own-choosing-right-agent/hermes-ownership.jpg)

  <figcaption>슬라이드 #13 — How Nous chose its ownership boundary on Foundry</figcaption>
</figure>

이 사례에서 선택한 것은 Foundry의 내장 하네스로 바꾸는 일이 아니라 **Hermes의 작업 방식은 유지하고 운영 기반만 맡기는 것**이었습니다. 세션은 자체 Azure 테넌트에 Hermes를 배포하는 Autopilot 예시를 Preview blueprint로 소개했습니다. 이를 Hosted agent 전체의 GA 범위와 같다고 볼 수는 없습니다.

## Session summary

Foundry Agent Service의 두 유형은 **Prompt agents와 Hosted agents**입니다. Responses API 기반과 Copilot harness는 모두 Microsoft가 실행 루프를 관리하는 Prompt agents에 속합니다.

| 항목 | 상태 | 설명 |
| --- | --- | --- |
| [Responses API 기반 Prompt agents](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/prompt-agents) | GA | 지침·도구·지식 소스를 정의합니다. 연결한 도구만으로 업무를 처리할 수 있고 하위 에이전트 같은 기능이 필요하지 않을 때 먼저 검토합니다. |
| Prompt agents의 Microsoft Copilot harness | Public Preview | 스킬과 에이전트 파일을 버전 관리할 수 있고 스크립트도 스킬로 묶을 수 있습니다. 팀이 관리하는 것은 이 파일들이며, Microsoft가 관리하는 하네스 자체를 수정하는 것은 아닙니다. (슬라이드 #8) |
| [Hosted agents](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/hosted-agents) | GA | 선택한 프레임워크로 에이전트 코드·하네스·의존성을 가져옵니다. 팀이 오케스트레이션을 제어하고 Foundry에 세션 격리와 실행 인프라를 맡깁니다. |

음성은 별도 아키텍처 유형이 아니라 **두 유형에 붙일 수 있는 입출력 방식**입니다. 세션은 Voice agents를 GA로 소개했습니다. (슬라이드 #4)

## Demo highlights

### Site Safety와 Daily Briefing의 역할 분리

<figure markdown="span">

  ![건설 현장 데모에서 Hosted Daily Briefing이 Site Safety에 규정 판단을 맡기고, 두 에이전트가 여러 데이터·지식 소스를 공유하는 구성입니다.](BRK243-how-much-should-you-own-choosing-right-agent/construction-agents.jpg)

  <figcaption>슬라이드 #5 — Two agents, built two ways, on one platform</figcaption>
</figure>

- **Site Safety**는 Copilot harness의 지침·스킬로 안전 규정을 조회하고 사고 보고를 돕습니다. 데모에서는 보고 대화를 음성으로 이어가는 방식도 보여 줬습니다.
- **Daily Briefing**은 자료 읽기 → 이상 여부 점검 → 안전 규정 확인 → 브리핑 작성을 코드로 정한 Hosted agent입니다. 안전 정책을 복제하지 않고, 규정 판단이 필요한 부분에서 기존 Site Safety를 호출했습니다.
- 이 구성은 저장소에서 무엇을 관리하는지도 다릅니다. Site Safety는 **에이전트 정의 YAML과 스킬**, Daily Briefing은 **워크플로 코드와 의존성**을 관리합니다. Daily Briefing을 로컬에서 실행하고, Foundry 트레이스에서는 단계별 도구 호출을 확인했습니다.

### Teams 배포의 공개 범위

Daily Briefing은 **본인 전용**으로 Teams에 게시했고, 조직 전체에 공개하려면 관리자 검토가 필요하다고 설명했습니다. **Autopilot**은 본인용이어도 관리자 승인을 거치는 별도의 배포 방식이었습니다. Autopilot blueprint에 도구 호출을 정의하는 것과 실제 에이전트에 대상 프로젝트 접근 권한을 부여하는 것 역시 별도 단계로 설명했습니다.

## Resources

- [공식 세션 페이지](https://ignite.microsoft.com/en-US/sessions/BRK243)
- [온디맨드 영상 및 영어 자막](https://medius.microsoft.com/Embed/video-nc/8ed62341-3a6a-4d9d-af8d-ffecad34b07f)
- [공식 발표 자료 다운로드 (PowerPoint)](https://medius.microsoft.com/video/asset/PPT/8ed62341-3a6a-4d9d-af8d-ffecad34b07f)

## Related sessions

- [BRK253: Operate AI at enterprise scale with Microsoft Foundry](BRK253-operate-ai-enterprise-scale-microsoft-foundry.md)
- [BRK244: Voice agents in Microsoft Foundry: Prototype to production in 45 mins](https://ignite.microsoft.com/en-US/sessions/BRK244)
