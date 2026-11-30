---
session_code: "BRK244"
title: "Voice agents in Microsoft Foundry: Prototype to production in 45 mins"
session_type: "Breakout"
topics: ["Agent Platform"]
catalog_tags: ["Microsoft Foundry", "Observability and evaluation", "Voice agents"]
level: 200
speakers: ["Yiwen Rong", "Archer Zhao", "Marvin Hsu", "Matt Landis"]
session_url: "https://ignite.microsoft.com/en-US/sessions/BRK244"
video_url: "https://medius.microsoft.com/Embed/video-nc/de4b1df6-9202-40d0-bbcd-b669ada274db"
source_basis: ["catalog", "video", "slides"]
description: "Foundry 음성 에이전트의 채널 배포와 핸드오프를 비교하고, 상담 사례에서 음성 지연을 추적하고 통화 품질을 점검하는 방법을 정리합니다."
tags: ["foundry", "voice-agents", "telephony", "observability", "evaluation"]
status: "done"
last_updated: 2026-11-30
---

<!-- 범위: AI Apps 고객·아키텍트 관점에서 음성 채널 배포, 핸드오프, 관측·평가와 Landis·ASUS 사례 / 제외: 개별 Speech API 발표, 차량 데모, 세션 밖 제공 상태·가격·리전 / 구성: 운영 과제 → 상담 사례 → 배포·운영 흐름 → 데모에서 확인할 점 -->

# [BRK244] Voice agents in Microsoft Foundry: Prototype to production in 45 mins

`Breakout` · `L200` · Agent Platform · 45 min · Speakers: Yiwen Rong, Archer Zhao, Marvin Hsu, Matt Landis
{ .dg-factsheet }

Microsoft CoreAI의 Archer Zhao와 Yiwen Rong이 Foundry 음성 에이전트의 운영 흐름을 맡았고, Landis Technologies의 Matt Landis와 ASUS의 Marvin Hsu가 상담 사례를 소개했습니다.

## TL;DR

> **음성 에이전트는 답변 내용뿐 아니라, 언제 말하고 언제 멈추는지도 시험해야 합니다.** Foundry에서 음성 에이전트를 만들고 채널에서 통화 전체를 시험한 뒤, 운영 지표와 트레이스로 문제를 좁히고 평가로 수정 결과를 확인하는 흐름을 소개했습니다.

<figure markdown="span">

  ![발화 중 잠깐 멈춘 경우와 에이전트가 말하는 도중 고객이 끼어든 경우에 필요한 반응을 비교합니다.](BRK244-voice-agents-microsoft-foundry-prototype-production-45-mins/conversation-timing.svg)

  <figcaption>슬라이드 #24 · #25 — Landis의 음성 상담 과제를 바탕으로 그린 비교</figcaption>
</figure>

**세션 다시 보기**: [온디맨드 영상과 영어 자막](https://medius.microsoft.com/Embed/video-nc/de4b1df6-9202-40d0-bbcd-b669ada274db) · [공식 발표 슬라이드](https://medius.microsoft.com/video/asset/PPT/de4b1df6-9202-40d0-bbcd-b669ada274db)

## Why it matters

**같은 모델이라도 어떤 순간을 발화의 끝으로 판단하느냐에 따라 통화 품질이 달라집니다.** 모델과 목소리를 고르는 것만으로는 부족합니다. 발화 감지 설정과 소음 억제도 함께 맞추고, 실제 채널에서 사용자가 말을 고쳐 하거나 잠시 멈추는 상황까지 시험하는 편이 좋습니다.

## Customer scenarios

### Landis Technologies: 같은 Teams 통화에서 상담원 연결

컨택센터 솔루션 공급사인 Landis Technologies는 자체 제품인 **Landis Contact Center for Microsoft Teams**에 Foundry 음성 에이전트를 연결했습니다. 문의를 AI가 받더라도 상담원에게 넘길 때 통화와 맥락이 끊기지 않는 것이 목표였습니다.

- Teams Phone Extensibility와 Azure Communication Services로 Teams와 Foundry 사이의 음성을 연결했습니다. 상담원이 필요하면 같은 Teams 통화에 합류하고 기존 상담 맥락을 받습니다.
- AI와 사람의 통화를 한 화면에서 실시간으로 보고, 통화 후에는 상호작용을 채점합니다. 이는 Landis 제품의 데모이며, Foundry 평가 화면과는 별개입니다.
- 한 지역 은행에서 **기존 Landis AI Agent가 통화 30%를 처음부터 끝까지 처리**했습니다. 이 수치는 새 Foundry 음성 에이전트로 업그레이드한 뒤의 성과가 아닙니다.

### ASUS Voice Genio: 발음과 지연을 따로 관리

ASUS는 콜센터의 **Voice Genio**에서 고객이 쓰는 언어와 억양을 인식하면서 브랜드·제품명도 정확히 처리해야 했습니다. 발음 사전과 구문 목록을 에이전트 버전과 함께 관리하고, 통화 중 언어를 감지해 별도 언어 선택 메뉴 없이 응답하는 구성을 소개했습니다.

- 음성 응답이 늦으면 전체 통화 시간을 보는 대신 **첫 오디오까지 걸린 시간(TTFA), 음성 인식(ASR), 음성 합성(TTS)** 트레이스로 지연 구간을 좁힙니다. ASUS가 소개한 관측 지표이며, 단일 지연 성능 수치는 아닙니다.
- Master Agent가 문의 의도를 파악해 기술 지원·보증 조회·수리 조회 에이전트에 넘깁니다. 수리 조회 데모에서는 고객이 영어로 접수 번호를 말했고 음성으로 진단 상태를 돌려받았습니다.

## Session summary

<figure markdown="span">

  ![Foundry의 Build, Deploy, Operate 단계와 운영 결과를 다음 배포에 반영하는 흐름입니다.](BRK244-voice-agents-microsoft-foundry-prototype-production-45-mins/voice-lifecycle.svg)

  <figcaption>슬라이드 #16 — Voice Agents 운영 흐름을 바탕으로 그린 다이어그램</figcaption>
</figure>

| 항목 | 상태 | 설명 |
| --- | --- | --- |
| [Voice Agents in Foundry](https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/voice-agents-in-microsoft-foundry-agent-service-now-generally-available/4573013) | GA | Prompt agent 또는 Hosted agent를 선택하고, 지침과 모델·목소리, 업무에 필요한 지식·도구·가드레일을 설정합니다. |
| Frontline handoff | GA | 실시간 에이전트가 음성 대화를 맡고, 업무 처리는 Prompt agent·Hosted agent·Microsoft Copilot agent에 텍스트 요청으로 위임합니다. (슬라이드 #18) |
| One voice session handoff | Public Preview | 같은 음성 세션에서 분류 에이전트가 문의 의도를 파악해 청구·예약·지식 조회 같은 전문 에이전트에 넘깁니다. (슬라이드 #18) |
| Hosted voice agent | GA | 기존 Hosted text agent가 대화 맥락과 도구를 계속 관리하고, 음성 에이전트와 텍스트를 양방향 스트리밍합니다. 턴마다 별도 요청·응답을 주고받는 구조와 다릅니다. (슬라이드 #18) |
| Telephony integration: Native SIP | Public Preview | 기존 전화 시스템을 Foundry 음성 에이전트에 직접 연결하는 방식입니다. Teams Phone 및 Twilio 같은 외부 사업자 연결은 다른 선택지로 소개됐습니다. (슬라이드 #19) |
| 관측·평가 | 미언급 | 운영 지표에서 문제를 발견하면 트레이스로 원인 후보를 좁힙니다. 수정 전후 품질은 평가로 비교합니다. (슬라이드 #16) |

## Demo highlights

### 채널 설정과 통화 시험

Foundry 포털의 **Channels**에서 전화번호, Teams·Microsoft 365, 웹 앱 미리보기 옵션을 확인하고, 플레이그라운드에서 음성 모드로 전환했습니다. 채널을 선택하는 것과 해당 채널에서 통화가 끝까지 동작하는지 시험하는 것은 별도 단계입니다.

### 트레이스 조사와 평가 대상 선택

트레이스에서는 한 대화 안의 사용자 입력·응답과 도구 스팬을 열어 봤습니다. 평가 생성 화면에서는 대상 에이전트를 선택했습니다. 데모에서 본 것은 조사 화면과 평가 설정이며, 이 설정에서 나온 음성 평가 점수와는 구분합니다.

## Caveats & open questions

- 운영할 전화 채널과 언어별로, 응답 속도와 끼어들기·침묵 처리를 어떤 기준으로 통과시킬까요?
- 상담원에게 통화가 넘어갈 때, 전달해야 할 맥락과 통화 후 평가에 남길 범위를 어떻게 정할까요?

## Resources

- [공식 세션 페이지](https://ignite.microsoft.com/en-US/sessions/BRK244)
- [온디맨드 영상과 영어 자막](https://medius.microsoft.com/Embed/video-nc/de4b1df6-9202-40d0-bbcd-b669ada274db)
- [공식 발표 자료 다운로드 (PowerPoint)](https://medius.microsoft.com/video/asset/PPT/de4b1df6-9202-40d0-bbcd-b669ada274db)
- [Ignite 2026 공식 발표: Voice Agents in Microsoft Foundry Agent Service](https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/voice-agents-in-microsoft-foundry-agent-service-now-generally-available/4573013)

## Related sessions

- [BRK243: How much should you own? Choosing the right agent architecture](BRK243-how-much-should-you-own-choosing-right-agent.md)
- [BRK249: From traces to better agents: The Foundry improvement loop](BRK249-from-traces-better-agents-foundry-improvement-loop.md)
