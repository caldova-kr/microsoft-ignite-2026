---
session_code: "BRK245"
title: "Trusted agents need Document Intelligence & Content Understanding"
session_type: "Breakout"
topics: ["Agent Platform"]
catalog_tags: ["Content Understanding", "Knowledge retrieval"]
level: 200
speakers: ["Chu Lahlou", "Krishna Doss Mohan", "Aman Dhesi"]
session_url: "https://ignite.microsoft.com/en-US/sessions/BRK245"
video_url: "https://medius.microsoft.com/Embed/video-nc/c2f9cb06-24b9-42ad-988f-4214759a1c28"
source_basis: ["catalog", "video", "slides"]
description: "복합 문서를 파싱·분류·추출하고, 필드별 신뢰도와 원문 위치를 활용해 자동 처리와 사람 검토를 나누는 방법을 정리합니다."
tags: ["foundry", "document-intelligence", "content-understanding", "multimodal", "grounding"]
status: "done"
last_updated: 2026-11-30
---

<!-- 범위: AI Apps 고객·아키텍트 관점에서 복합 문서의 구조화, 필드별 검토, Legora 사례 / 제외: 개별 음성·영상 처리 구성, 세션 밖 제공 상태·가격·리전 / 구성: 원문과 대조할 수 있는 추출 결과 → 고객 사례 → 파싱·분류·추출 → 데모별 적용 패턴 -->

# [BRK245] Trusted agents need Document Intelligence & Content Understanding

`Breakout` · `L200` · Agent Platform · 45 min · Speakers: Chu Lahlou, Krishna Doss Mohan, Aman Dhesi
{ .dg-factsheet }

제품을 맡은 Chu Lahlou와 Krishna Doss Mohan이 추출 흐름을 소개하고, Legora의 엔지니어링을 맡은 Aman Dhesi가 법률 에이전트에 적용한 방식을 공유했습니다.

## TL;DR

> **문서에서 뽑은 값만 업무에 넘기지 말고, 원문 어디에서 찾았는지와 얼마나 확신하는지도 함께 넘깁니다.** Azure Document Intelligence와 Content Understanding은 복합 문서의 구조를 읽고, 문서 종류에 맞는 분석기를 골라 업무 스키마로 값을 추출합니다. 팀은 자체 문서로 검토 기준을 정해 자동으로 처리할 필드와 사람이 확인할 필드를 나눌 수 있습니다.

<figure markdown="span">

  ![추출된 필드 하나를 업무 스키마에 넣을 값, 검토 대상을 가를 신뢰도 점수, 원문을 다시 열어 볼 위치로 나눠 보여 줍니다.](BRK245-trusted-agents-need-document-intelligence-content-understanding/field-evidence.svg)

  <figcaption>슬라이드 #29 — 필드별 신뢰도와 원문 근거를 바탕으로 그린 그림</figcaption>
</figure>

**세션 다시 보기**: [온디맨드 영상과 영어 자막](https://medius.microsoft.com/Embed/video-nc/c2f9cb06-24b9-42ad-988f-4214759a1c28) · [공식 발표 슬라이드](https://medius.microsoft.com/video/asset/PPT/c2f9cb06-24b9-42ad-988f-4214759a1c28)

## Why it matters

**문자 인식이 맞아도 표에서 행·열이 어긋나면 에이전트는 다른 사실을 받습니다.** 보험 양식처럼 셀 안에 표가 들어간 문서는 안쪽 표의 읽기 순서도 따로 보존해야 합니다. 대출 심사나 매입 채무 자동화는 정해진 필드를 뽑는 데 초점을 두고, 계약 검색이나 eDiscovery는 문서 전체의 구조와 인용할 위치를 남기는 데 초점을 둡니다.

입력 예시로는 보험 청구서의 사진, 소매 상품의 이미지·영상, 법률 기록의 음성·영상도 소개됐습니다. 아래 적용 패턴은 세션이 직접 보여 준 문서 처리에서 가져왔습니다.

## Customer scenarios

### Legora: 계약 검토 결과에서 원문으로 돌아가는 법률 에이전트

법률 업무용 에이전트 제품인 **Legora**는 복잡한 스캔 문서와 표를 검색하고, 변호사가 결과를 문서·페이지·문단까지 거슬러 확인할 수 있도록 Azure Content Understanding을 사용합니다.

- 단순 텍스트나 이메일은 자체적으로 파싱하고, 복잡한 법률 문서는 Content Understanding에, 이미지가 든 일부 문서는 비전 모델에 맡깁니다. 결과는 문서 구조와 페이지 레이아웃을 보존하는 하나의 인덱스로 모읍니다.
- 예시로 든 업무는 여러 계약서에서 **지배권 변경 조항**을 찾는 일입니다. Microsoft Copilot에서 Legora 플러그인으로 요청을 넘기면 Legora가 SharePoint 문서를 가져와 분석하고, 결과와 함께 Legora에서 검토를 이어갈 링크를 돌려주는 흐름입니다.
- 공급사를 고를 때는 정확도뿐 아니라 구조 보존 수준, 비용, 처리 지연, 한꺼번에 몰리는 문서의 처리 규모를 함께 비교했습니다.

## Session summary

<figure markdown="span">

  ![문서의 구조를 읽는 Parse, 구간별로 분석기를 고르는 Classify, 스키마에 맞는 값을 만드는 Extract를 왼쪽에서 오른쪽으로 보여 줍니다.](BRK245-trusted-agents-need-document-intelligence-content-understanding/document-extraction-flow.svg)

  <figcaption>슬라이드 #8 — 문서 파싱·분류·추출 단계를 바탕으로 그린 흐름</figcaption>
</figure>

| 항목 | 상태 | 설명 |
| --- | --- | --- |
| Parse | 미언급 | 페이지를 단순 문자열로 펴지 않고, 여러 단과 표의 읽기 순서를 보존합니다. 스캔 문서의 취소선·굵게 같은 서식 보존과 경계선 없는 가상 행 인식은 `upcoming`으로 소개했습니다. (슬라이드 #12–#16) |
| [Classify](https://learn.microsoft.com/en-us/azure/ai-services/content-understanding/concepts/classifier) | 미언급 | 한 PDF에 여러 문서가 섞여 있어도 한 페이지 안 또는 여러 페이지에 걸친 구간을 식별합니다. 구간마다 문서 종류에 맞는 분석기를 지정할 수 있습니다. |
| [Prebuilt analyzers](https://learn.microsoft.com/en-us/azure/ai-services/content-understanding/concepts/prebuilt-analyzers) | 미언급 | 세금·신원·금융 등 알려진 양식에는 업종별 스키마와 도메인 지식이 들어 있는 분석기부터 검토합니다. 여러 양식을 하나의 진입점에서 받는 구성도 보여 줬습니다. |
| Custom Extraction | 미언급 | 사전 구성 분석기가 맞지 않으면 필드명과 설명으로 스키마를 정의합니다. 설명만으로 구분하기 어려운 값은 예시 문서의 해당 부분에 라벨을 붙여 분석기를 다시 빌드합니다. (슬라이드 #25) |
| Advanced Contextualization | Preview | 세션의 미국 세금 양식 19종 비교에서 v2.0 Preview의 평균 F1은 99.32%, v1.0은 97.41%였고 비용은 51% 낮았습니다. 세션이 비교한 양식과 버전에 해당하는 결과입니다. (슬라이드 #24) |
| [Agentic mode](https://learn.microsoft.com/en-us/azure/ai-services/content-understanding/concepts/agentic-mode) | Preview | 필요한 정보가 여러 페이지에 흩어져 있거나 규칙과 계산을 적용해야 할 때, 문서를 탐색하고 계산·검증하는 루프를 추가합니다. 일반 문서는 Standard mode에서 시작하고 정확도 차이가 중요한 작업에 적용합니다. |
| Unified prebuilt UX in Foundry | Preview | Foundry와 Studio에서 두 제품의 Read·Layout·Prebuilt 분석기 버전을 한곳에서 고르는 흐름을 시연했습니다. Q&A에서는 기존 Azure Document Intelligence 관리형 서비스를 중단할 계획이 없다고 설명했습니다. (슬라이드 #33 · #35) |

## Demo highlights

### 한 PDF에 섞인 양식의 분류

**22페이지 대출 서류 묶음**에서 공과금 고지서는 별도 분석기로 보내 청구번호·기한·잔액을 추출했습니다. 체크박스와 서명처럼 일반 텍스트가 아닌 항목도 추출 대상으로 보여 줬습니다. 같은 파일을 받더라도 결과 스키마는 문서 종류별로 다르게 둘 수 있습니다.

### 정의가 모호한 필드의 보정

보험 서류에서 필드 이름만으로는 `Remarks`에 잘못된 값이 들어갔습니다. 먼저 설명을 구체화하고, 그래도 어렵다면 Studio에서 문서 위의 정답 위치를 필드에 연결해 다시 추출합니다. 결과와 함께 원문 위치와 신뢰도 점수를 확인했습니다.

### 송장에서 지급액과 보류액 분리

송장 항목 **48개**와 입고 이벤트 **70건**에 지급 규칙을 적용하는 예시입니다. Standard mode 실행에서는 지급 관련 일부 필드가 비었지만, Agentic mode는 근거를 다시 찾아 지급 대상과 보류액을 계산하고 검토 권고를 반환했습니다. 계산 결과를 얻는 것과 실제 지급을 승인하는 것은 별개입니다.

## Code & samples

[Azure Developer CLI의 Content Understanding 확장](https://github.com/Azure/azure-dev/tree/main/cli/azd/extensions/azure.ai.content-understanding)을 Preview로 소개했습니다. 시연 자료에서는 파일 분석과 샘플을 바탕으로 한 스키마 초안 생성을 별도 명령으로 실행합니다. (슬라이드 #34)

## Caveats & open questions

- 필드별 신뢰도 기준은 팀의 실제 문서로 보정합니다. 계약 조항이나 지급액처럼 중요한 필드는 어느 수준부터 자동 처리할지, 원문 위치가 애매하면 누구에게 넘길지 정해야 합니다.
- 복잡한 문서에서 Agentic mode를 적용했을 때, 필드 누락 감소가 추가 지연과 비용을 감수할 만큼 큰지 자체 샘플로 비교할 필요가 있습니다.

## Resources

- [공식 세션 페이지](https://ignite.microsoft.com/en-US/sessions/BRK245)
- [온디맨드 영상과 영어 자막](https://medius.microsoft.com/Embed/video-nc/c2f9cb06-24b9-42ad-988f-4214759a1c28)
- [공식 발표 자료 다운로드 (PowerPoint)](https://medius.microsoft.com/video/asset/PPT/c2f9cb06-24b9-42ad-988f-4214759a1c28)
- [Microsoft Learn: Azure Content Understanding 개요](https://learn.microsoft.com/en-us/azure/ai-services/content-understanding/overview)

## Related sessions

- [LAB664: Build agentic document workflows with Content Understanding](https://ignite.microsoft.com/en-US/sessions/LAB664)
