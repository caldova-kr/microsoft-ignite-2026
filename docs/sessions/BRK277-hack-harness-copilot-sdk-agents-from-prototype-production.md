---
session_code: "BRK277"
title: "Hack the harness: Copilot SDK agents from prototype to production"
session_type: "Breakout"
topics: ["Agent Platform"]
catalog_tags: ["Github Copilot", "Microsoft Entra", "GitHub", "MCP", "Developer Tools"]
level: 300
speakers: ["Patrick Nikoletich", "Steve Sanderson"]
session_url: "https://ignite.microsoft.com/en-US/sessions/BRK277"
video_url: "https://medius.microsoft.com/Embed/video-nc/6a20d667-bc1c-4d81-812a-6cd1df0a4fb3"
source_basis: ["catalog", "transcript", "slides"]
description: "Microsoft Copilot SDK 2.0에서 대화 세션, 파일·셸 도구, 독립 워커의 실행 위치를 나누는 배치 방식과 직원용 비서 데모를 정리합니다."
tags: []
status: "review"
last_updated: 2026-12-10
---

# [BRK277] Hack the harness: Copilot SDK agents from prototype to production

<!-- 범위: 고객·아키텍트 관점의 Copilot SDK 2.0 실행 경계와 배치 선택 / 제외: 세션 외 보충, 호스트 접근 재현 절차 / 구성: 참조 구현, 데모 관찰 결과, 운영 확인 항목 -->

`Breakout` · `L300` · Agent Platform · 45 min · Speakers: Patrick Nikoletich, Steve Sanderson
{ .dg-factsheet }

## TL;DR

> 대화 이력을 유지하기 위해 파일 작업용 샌드박스까지 계속 켜 둘 필요는 없습니다. Microsoft Copilot SDK 2.0 데모에서는 세션 전체를 샌드박스로 옮기는 Promotable과 도구만 샌드박스에서 실행하는 Direct Drive를 비교했습니다.

<figure markdown="span">
  ![여섯 가지 배치에서 에이전트 루프와 셸·파일 작업의 실행 위치를 비교합니다.](BRK277-hack-harness-copilot-sdk-agents-from-prototype-production/placement-matrix.jpg)
  <figcaption>슬라이드 #26 — Where each level thinks and where it acts</figcaption>
</figure>

## Why it matters

세션을 나누는 것과 실행 환경을 격리하는 것은 다릅니다. 공유 런타임에서 사용자별 대화가 분리돼 있어도 호스트 파일에 접근하는 도구를 열면 그 경계로는 다른 세션의 파일을 보호할 수 없습니다. 앱이 제공한 문맥과 도구만으로 답할 때와, 사용자 파일을 받아 코드를 실행할 때를 구분해야 합니다.

## Session summary

### 앱 코드와 배치 구성의 분리

Microsoft Copilot SDK 2.0 런타임은 한 프로세스에서 여러 세션을 처리합니다. 세션 데모의 `managed-copilot-sdk`는 별도 SDK가 아니라 배치를 바꾸는 참조 구현입니다. 같은 `CopilotClient`와 `CopilotSession`을 쓰면서, 실행 환경은 Aspire AppHost에 따로 선언합니다.

생성 시점보다 먼저 정할 것은 **대화와 작업 공간을 함께 보존할지**입니다. 세션 전체가 샌드박스에 있으면 작업 공간 회수가 대화의 수명에 영향을 줍니다. Promotable은 생성 시점을 늦추지만, 한 번 이동한 세션은 공유 런타임으로 돌아오지 않아 별도 회수 기준이 필요합니다.

오래 걸리는 작업을 맡길 때 워커가 다음 행동까지 정해야 한다면, 도구 호출만 넘기는 대신 Delegate로 독립 워커에 일감을 맡깁니다. 짧은 도구 작업과 그런 일감이 섞이면 Mixed로 두 방식을 조합할 수 있습니다.

## Demo highlights

같은 직원용 비서에서 사무실 위치 질문과 스프레드시트 작업을 반복해, 언제 새 컨테이너가 생기고 무엇이 남는지 확인했습니다.

| 패턴 | 시연에서 확인한 동작 |
|---|---|
| Shared | 앱이 제공한 문맥만으로 사무실 위치에 답했습니다. 별도 작업 공간과 실행 도구를 주지 않은 구성에서는 파일 첨부와 Python 실행을 처리하지 못했습니다. |
| Isolated | 첫 인사부터 로컬 Docker에 세션별 컨테이너가 생겼습니다. 첨부 파일의 행 수를 묻자 비서는 10,000행으로 답했고, 컨테이너 안에 작업 파일과 세션 이벤트 기록이 남았습니다. |
| Promotable | 인사와 사무실 질문에는 컨테이너가 생기지 않았습니다. 첨부 파일의 첫 행을 묻자 세션이 새 샌드박스로 옮겨 갔으며, 응답이 끝나도 샌드박스는 남았습니다. |
| Direct Drive | 행 수를 셀 때 생긴 컨테이너에는 첨부 파일은 있었지만 런타임 디렉터리는 비어 있었습니다. 컨테이너를 삭제한 뒤 되물어도 대화가 이어졌고, 도구를 다시 실행하면서 새 샌드박스가 만들어졌습니다. |
| Delegate | 여러 파일의 행 수를 나눠 세도록 요청했지만 처음에는 워커 시작에 실패했습니다. 재시도 후 워커 하나가 파일을 받아 작업했고, 정리 요청 후 조정자가 샌드박스를 회수했습니다. |

## Caveats & open questions

- Direct Drive에서 대화가 이어진다고 해서 삭제된 컨테이너의 중간 파일이 복구되는 것은 아닙니다. 결과물 보관 위치와 재실행 기준은 어떻게 정할까요?
- Delegate의 다중 워커 병렬 완료는 확인하지 못했습니다. Mixed는 앞선 방식을 조합한 설계이며 별도 데모는 아니었습니다. 실제 운영에선 워커 한도, 취소, 실패한 일감의 재처리 기준이 필요합니다.
- 로컬 Docker 시연은 하드웨어 격리나 운영 규모에서의 비용을 검증한 결과가 아닙니다.

## Resources

- [세션 페이지](https://ignite.microsoft.com/en-US/sessions/BRK277)
- [온디맨드 영상](https://medius.microsoft.com/Embed/video-nc/6a20d667-bc1c-4d81-812a-6cd1df0a4fb3)
- [공식 슬라이드](https://medius.microsoft.com/video/asset/PPT/6a20d667-bc1c-4d81-812a-6cd1df0a4fb3)
- [공식 트랜스크립트](https://medius.microsoft.com/video/asset/Transcript/6a20d667-bc1c-4d81-812a-6cd1df0a4fb3)
