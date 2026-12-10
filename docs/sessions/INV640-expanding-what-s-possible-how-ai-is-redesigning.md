---
session_code: "INV640"
title: "Expanding what’s possible: How AI is redesigning work"
session_type: "Innovation Session"
topics: ["Copilot"]
catalog_tags: []
level: 200
speakers: ["Jacob Andreou", "TiJuan Lumpkin"]
session_url: "https://ignite.microsoft.com/en-US/sessions/INV640"
video_url: "https://medius.microsoft.com/Embed/video-nc/09f0a37d-f037-4c76-b8f8-79bfb5aeb8e2"
source_basis: ["catalog", "video", "transcript"]
description: "Copilot에서 질문을 분석과 앱 구축으로 이어가고, Teams의 에이전트 협업과 Dynamics 365 변경 승인, Agent 365 비용 통제를 시연합니다."
tags: ["microsoft-365-copilot", "copilot-cowork", "teams", "agent-365"]
status: "review"
last_updated: 2026-12-10
---

<!-- 범위: #2 공유 포인트에 따라 고객·아키텍트 관점에서 Copilot의 질문·위임·구축, Teams의 사람·에이전트 협업, 업무 시스템 변경과 비용 통제를 실연 중심으로 정리 / 제외: 세션 외 보충, 확인하지 않은 제공 상태, 성과 일반화 / 구성: 업무 맥락 → Lilly 연구 사례 → 팀 협업·재무 실행·지출 정책 -->

# [INV640] Copilot의 질문에서 팀 실행까지 — 분석·앱 구축·승인

`Innovation Session` · `L200` · Copilot · 60 min · Speakers: Jacob Andreou, TiJuan Lumpkin
{ .dg-factsheet }

Microsoft Copilot을 총괄하는 Jacob Andreou가 업무 흐름을 소개하고, Lilly의 TiJuan Lumpkin과 연구자 Zoe Hawtof가 연구 업무에 적용한 사례를 보여 줍니다.

## TL;DR

> Copilot의 Chat에서 시작한 질문을 Cowork의 분석과 Code의 팀용 앱으로 이어갈 수 있습니다. Teams에서 여러 에이전트가 일을 나눠도, 실연에서는 Dynamics 365에 쓰기 전 확인과 할인 승인을 사람에게 남겼습니다.

<figure markdown="span">
  ![현금흐름 예측에서 최소 현금 기준선과 할인안의 정책 점검 항목을 보여 줍니다.](INV640-expanding-what-s-possible-how-ai-is-redesigning/excel-cash-scenario.jpg)
  <figcaption>▶ 영상 — Excel의 현금흐름 시나리오</figcaption>
</figure>

## Top highlights

- **Copilot Home의 자동 라우팅**은 요청에 따라 처리 모드와 모델, 투입할 작업량을 고릅니다. Work IQ는 Chat뿐 아니라 Cowork, Code, Autopilot에도 사람·회의·파일 같은 업무 맥락을 제공합니다.

## Why it matters

도입할 때는 에이전트가 **무엇을 읽는지, 무엇을 바꿀 수 있는지**를 나눠 봐야 합니다. 재무팀이 송장을 읽어 현금흐름을 다시 계산하는 일과 회수 활동을 업무 시스템에 등록하는 일은 같은 요청에서 이어져도, 확인해야 할 권한과 승인 지점이 다릅니다.

## Customer scenarios

### Lilly의 연구 검토와 팀용 대시보드

- Zoe Hawtof는 Chat에서 연구 프로그램의 현황과 남은 결정을 확인한 뒤, SharePoint 자료와 인증된 PubMed 출처, PC 파일까지 검토해 달라는 요청을 **Cowork**로 넘겼습니다. 분석 범위와 Excel·PowerPoint·메일 산출물 요청도 함께 넘어갔습니다.
- 결과는 앞서 실행해 둔 작업에서 열었으며, 연구자가 출처를 확인하고 산출물을 직접 편집할 수 있었습니다. 로컬 파일도 Zoe에게 허용된 범위 안에서 읽도록 구성했습니다.

<figure markdown="span">
  ![Copilot의 Code에 연구 대시보드의 시나리오 비교 기능을 요청하는 화면입니다.](INV640-expanding-what-s-possible-how-ai-is-redesigning/code-what-if.jpg)
  <figcaption>▶ 영상 — Code에서 What If 시나리오 요청</figcaption>
</figure>

- 연구자는 시나리오별 추천을 비교할 수 있도록 대시보드를 클라우드 프로젝트로 만들었습니다. **Publish**를 누르면 자동 취약점 검사, 빌드, 호스팅이 이어졌습니다.
- 새 앱은 Microsoft 365 관리 센터 목록에서 확인했고, 사용량과 연결된 커넥터의 상세 화면은 먼저 게시한 다른 앱으로 보여 줬습니다.

## Demo highlights

### Teams 스레드에서 이어가는 팀 작업

- 출시팀은 **Workspaces**에서 문서 변경과 남은 작업을 확인했습니다. Teams 채널에 참여한 Autopilot **Atlas**는 자체 ID로 담당자에게 회신을 요청하고, 답변을 바탕으로 작업이 끝났는지 확인했습니다.
- 팀원은 채널에서 Jira 작업에 최신 PowerPoint 링크를 추가했습니다. **GitHub Copilot**은 같은 스레드의 맥락을 받아 사이트 변경을 준비했고, 팀원은 Teams에서 변경 계획과 PR 미리보기를 확인했습니다.

### Excel의 가정 검토와 Dynamics 365 기록

- 재무 담당자가 Dynamics 365의 최신 송장을 가져오자 Excel의 민감도 레이블이 `Highly Confidential`로 바뀌었습니다. 조기 지급 조건을 바꿔 현금흐름을 다시 계산했고, 정책 범위를 벗어난 할인율에는 경고가 표시됐습니다.
- Cowork는 **Dynamics 365에 쓰기 전에 담당자에게 확인**을 요청했습니다. 등록된 회수 활동에는 `Pending approval`이 표시됐고, CFO에게 보낼 할인 승인 요청과 실제 입금을 매주 확인할 예약 작업은 초안으로 준비했습니다.

### Agent 365 지출 정책

<figure markdown="span">
  ![지출 정책에 포함할 에이전트와 서비스를 선택하는 관리 센터 화면입니다.](INV640-expanding-what-s-possible-how-ai-is-redesigning/spending-policy.jpg)
  <figcaption>▶ 영상 — 지출 정책의 에이전트·서비스 선택</figcaption>
</figure>

- 사용자는 `/cost`로 재무 보고서 작업에 쓴 Copilot 크레딧을 확인했습니다. 여기에는 모델 사용뿐 아니라 업무 자료를 참조한 Work IQ 요청 비용도 포함됐습니다.
- IT 관리자는 **Entra 보안 그룹**에 사용할 모델, 부서·사용자 한도와 알림을 설정했습니다. 한도에 닿으면 Cowork 등 해당 도구의 접근이 일시 중지되며, 비용은 테넌트의 선불 Copilot 용량이나 지정한 Azure 구독의 종량제로 처리할 수 있습니다.

## Caveats & open questions

- Teams 실연은 PR 미리보기까지입니다. 재무 실연에서 `Pending approval`은 할인 확정이나 입금 완료를 뜻하지 않습니다.

## Resources

- [INV640 공식 세션 페이지](https://ignite.microsoft.com/en-US/sessions/INV640)
- [온디맨드 영상 및 영어 자막](https://medius.microsoft.com/Embed/video-nc/09f0a37d-f037-4c76-b8f8-79bfb5aeb8e2)
- [공식 트랜스크립트](https://medius.microsoft.com/video/asset/Transcript/09f0a37d-f037-4c76-b8f8-79bfb5aeb8e2)

<!--
T1 근거 위치 — INV640 공식 영어 자막 및 트랜스크립트:
- Home 자동 라우팅·Work IQ: 00:40–03:50.
- Lilly Chat→Cowork와 자료 접근: 06:00–10:45. Code What If, 게시, 관리 센터: 10:45–15:10.
- Workspaces·Atlas의 Teams 후속 확인: 18:00–26:30. Jira와 GitHub Copilot: 26:30–29:20.
- Excel 현금흐름 및 정책 경고: 31:00–36:30. Dynamics 등록 확인, 할인 승인 요청 및 예약 작업 초안: 36:30–40:35.
- /cost와 Work IQ 요청 비용: 43:00–45:30. Entra 그룹, 서비스·모델, 부서·사용자 한도와 청구: 45:45–48:45.
-->
