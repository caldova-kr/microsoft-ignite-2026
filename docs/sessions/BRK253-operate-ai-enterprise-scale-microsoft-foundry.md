---
session_code: "BRK253"
title: "Operate AI at enterprise scale with Microsoft Foundry"
session_type: "Breakout"
topics: ["Agent Platform"]
catalog_tags: ["Microsoft Foundry", "Governance", "Microsoft Agent 365"]
level: 300
speakers: ["Mayunk Jain", "Rong Lu", "Mehrnoosh Sameki"]
session_url: "https://ignite.microsoft.com/en-US/sessions/BRK253"
video_url: "https://medius.microsoft.com/Embed/video-nc/a37af8ed-5abf-410c-a590-33b43d1ed912"
source_basis: ["catalog", "video", "slides"]
description: "두 은행 에이전트의 시연으로 Foundry의 구독 운영, AI Gateway의 트래픽·비용 제어, Agent 365의 테넌트 정책이 어떻게 이어지는지 살펴봅니다."
tags: ["foundry", "agent-365", "ai-gateway", "finops", "governance"]
status: "done"
last_updated: 2026-11-30
---

<!-- 범위: AI Apps 고객·아키텍트 관점에서 Foundry·AI Gateway·Agent 365의 운영 경계와 은행 시연 / 제외: 세션 밖 기능과 출시 일정, 데모 환경 식별자 / 구성: 운영 질문 → 제품별 책임 → 시연과 출시 상태 -->

# [BRK253] Operate AI at enterprise scale with Microsoft Foundry

`Breakout` · `L300` · Agent Platform · 45 min · Speakers: Mayunk Jain, Rong Lu, Mehrnoosh Sameki
{ .dg-factsheet }

## TL;DR

> 에이전트가 늘어날수록 **공통 정책과 업무별 예외를 구분**해야 합니다. Foundry는 구독의 접근·비용·안전 기준을 관리하고, AI Gateway는 모델·도구 요청을 중앙에서 제어하며, Microsoft Agent 365는 테넌트로 정책 범위를 넓힙니다. 은행 시연에서는 직원용과 고객용 에이전트가 공통 정책을 쓰되, 고객용의 고액 송금에는 사람의 승인을 추가했습니다.

<figure markdown="span">

  ![Foundry의 기본 거버넌스와 AI Gateway, Microsoft Agent 365, Purview 및 Defender가 확장하는 통제 범위를 보여 주는 발표 슬라이드입니다.](BRK253-operate-ai-enterprise-scale-microsoft-foundry/foundry-governance.jpg)

  <figcaption>▶ 영상 — Foundry governance: built in, extended</figcaption>
</figure>

**세션 다시 보기**: [온디맨드 영상과 영어 자막](https://medius.microsoft.com/Embed/video-nc/a37af8ed-5abf-410c-a590-33b43d1ed912) · [공식 발표 슬라이드](https://medius.microsoft.com/video/asset/PPT/a37af8ed-5abf-410c-a590-33b43d1ed912)

## Why it matters

팀 수가 늘면 **접근, 비용, 안전, 정책**을 에이전트마다 처음부터 정하기 어렵습니다. 발표에서 보안 리드는 모델·도구·네트워크의 공통 경계를 설정하고, AI 엔지니어는 그 경계 안에서 고객용과 직원용 에이전트를 다르게 구성했습니다.

아키텍트 관점에서는 모든 통제를 한 화면에서 해결하기보다 **누가 어디에서 규칙을 설정하고, 누가 어떤 화면에서 예외를 확인하는지**를 먼저 정하는 편이 실용적입니다. 구독의 Foundry 자산을 점검하는 일과 서로 다른 플랫폼의 에이전트에 테넌트 기준을 적용하는 일은 운영 범위가 다릅니다.

## Customer scenarios

### 은행 데모: 고객 서비스와 직원용 미팅 준비

<figure markdown="span">

  ![한 은행의 고객 서비스와 직원용 미팅 준비 에이전트에 공통 거버넌스 기반을 적용하는 Build, Scale, Govern 흐름입니다.](BRK253-operate-ai-enterprise-scale-microsoft-foundry/two-agent-scenario.jpg)

  <figcaption>▶ 영상 — Two agents. One governance foundation.</figcaption>
</figure>

- **공통 기반**: 두 에이전트의 모델·도구·네트워크 접근 경계는 함께 정합니다. 직원용 에이전트는 고객 미팅을 준비하고, 고객용 에이전트는 고객과 직접 대화합니다.
- **업무별 통제**: 고객용 에이전트에는 일정 금액을 넘는 송금의 승인, 경제적 어려움이 감지될 때 담당자 연결, 응답의 개인정보 보호를 추가했습니다.
- 실제 은행의 도입 성과가 아니라, 공통 제한과 업무별 규칙을 함께 시연하기 위한 시나리오입니다.

## Key announcements

| 항목 | 상태 | 근거 | 비고 |
| --- | --- | --- | --- |
| 네트워크 egress 정책 | Preview | 영상 15:21–15:32 | 발표자는 네트워크 송신 대상을 제한하는 정책이 Preview라고 설명했습니다. |
| Foundry Cost Control | Preview | 영상 23:28의 `Edit cost control` 화면 | 데모 화면의 표시이며, Foundry 비용 관리 전체의 출시 상태를 뜻하지 않습니다. |
| Agent controls API | 사용 가능 · GA 명시 없음 | 영상 42:33–42:42 | 발표에서는 API를 사용할 수 있다고 했습니다. |
| Foundry·Agent 365에서의 Agent controls | Early access | 영상 42:42–42:58 · 슬라이드 #15 | 제품 화면을 통한 접근은 신청 방식으로 소개됐습니다. |

## Session summary

### Build · 접근 경계부터 설정

Azure Policy로 조직이 허용하는 경계를 정하고, 엔지니어는 그 안에서 에이전트를 구성합니다. 데모에서는 프로젝트 설정으로 허용 대상을 더 좁힐 수 있었지만, 상위 정책이 허용하지 않은 네트워크 목적지를 프로젝트에서 추가할 수는 없었습니다.

### Scale · 예산과 트래픽의 제어 지점 분리

Foundry의 비용 화면에서는 지출을 프로젝트·모델·에이전트별로 살펴보고 예산과 임계치 동작을 설정했습니다. AI Gateway는 별도로 **모델·도구 요청이 통과하는 중앙 경로**입니다. 발표는 게이트웨이 전체나 개별 자산에 정책을 적용하고 어떤 모델을 Foundry 프로젝트에 노출할지 선택하는 모습을 보여 줬습니다.

### Govern · 구독의 상태와 테넌트의 기준

- **Foundry Govern**: 구독의 정책 준수 여부를 확인하고, 운영 화면에서 오류·지연·토큰 사용량 등으로 어떤 에이전트를 먼저 살펴볼지 판단합니다.
- **Microsoft Agent 365**: 테넌트 수준에서 정책 팩을 관리합니다. 발표에서는 테넌트 정책이 적용되는 Foundry 에이전트에 Azure Policy를 통해 해당 정책을 전달하는 흐름을 소개했습니다.
- **Purview·Defender**: 데이터 손실 방지와 보안 신호를 Foundry에서 함께 보는 통합을 언급했습니다. 발표자는 이 부분을 별도로 시연하지 않았습니다.

## Architecture

**Foundry Guardrails와 Agent controls service의 경계**: 정책을 정의하는 일과 런타임에서 결정을 집행하는 일을 나눴습니다. 지원되는 사용자 입력·응답·모델 호출·도구 호출 지점에서 정책 엔진에 판단을 요청합니다. 런타임은 허용·차단·변환·승인 요청 중 결정된 동작을 수행하고, 어떤 정책과 버전이 어느 지점에서 적용됐는지 기록하는 구조입니다.

## Demo highlights

### 예산 도달 시 알림 또는 차단

<figure markdown="span">

  ![Foundry Cost Control에서 예산 사용률을 기준으로 Block usage를 선택하는 시연 화면입니다.](BRK253-operate-ai-enterprise-scale-microsoft-foundry/cost-control.jpg)

  <figcaption>▶ 영상 — Foundry Cost Control의 임계치 설정</figcaption>
</figure>

- 발표자는 에이전트당 월 **$10** 예산을 예시로 설정했습니다. 임계치에 도달했을 때 알림만 보낼지, 사용을 차단할지 선택할 수 있었습니다.
- 이 수치는 데모 설정값입니다. 실제 고객의 월 운영비나 절감률이 아닙니다.

### 송금 승인·상담 연결·개인정보 보호

- 시연에서는 **$10,000 초과 송금**에 사람의 승인이 필요하도록 했습니다. **$25,000** 요청은 자동 완료되지 않고 승인 단계로 넘어갔습니다.
- 경제적 어려움 징후는 루브릭을 적용한 LLM judge가 판단했습니다. 데모에서는 추가 금융 상품을 제안하는 대신 실제 상담 담당자에게 연결했습니다.
- 응답의 개인정보는 별도 분류기로 다뤘습니다. 금액 확인, 대화 맥락 판단, 데이터 보호를 하나의 프롬프트에 맡기지 않은 점이 핵심입니다.

## Caveats & open questions

- 발표에서 시연한 Foundry 준수 대시보드는 **구독 범위**입니다. 여러 테넌트의 상태를 그 화면에서 합쳐 볼 수 있다고 발표하지는 않았습니다.
- Foundry 포털의 직접 AI Gateway 연동은 당시 배포 중이라고 설명했습니다. 전 리전 제공일이나 GA 여부는 명시하지 않았습니다.
- API 사용 가능과 Foundry·Agent 365 화면의 Early access는 구분해야 합니다. 은행 예시의 송금 한도나 비용 제한값도 보편적인 운영 기준은 아닙니다.

## Resources

- [공식 세션 페이지](https://ignite.microsoft.com/en-US/sessions/BRK253)
- [온디맨드 영상 및 영어 자막](https://medius.microsoft.com/Embed/video-nc/a37af8ed-5abf-410c-a590-33b43d1ed912)
- [공식 발표 자료 다운로드 (PowerPoint)](https://medius.microsoft.com/video/asset/PPT/a37af8ed-5abf-410c-a590-33b43d1ed912)
- [세션에서 안내한 Foundry 거버넌스 문서](https://aka.ms/FoundryGovern)

## Related sessions

- [BRK250: Govern AI everywhere: From open frameworks to enterprise control](https://ignite.microsoft.com/en-US/sessions/BRK250)
- [LAB662: Avoiding agent chaos: Design your enterprise governance model](https://ignite.microsoft.com/en-US/sessions/LAB662)
