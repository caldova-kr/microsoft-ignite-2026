---
session_code: "BRK300"
title: "Building agentic retrieval: From DIY to Foundry IQ"
session_type: "Breakout"
topics: ["Microsoft IQ"]
catalog_tags: ["Foundry IQ", "Knowledge retrieval", "Model customization"]
level: 200
speakers: ["Pamela Fox", "Matt Gotteiner"]
session_url: "https://ignite.microsoft.com/en-US/sessions/BRK300"
video_url: "https://medius.microsoft.com/Embed/video-nc/b575c273-cf0d-44d5-b578-3d7e52783cfb"
source_basis: ["catalog", "video", "slides"]
description: "검색 쿼리 분해와 재검색을 직접 구현하는 방식과 Foundry IQ Auto를 비교하고, 질문 유형별 근거·지연·비용의 차이를 정리합니다."
tags: ["foundry-iq", "agentic-retrieval", "hybrid-search", "grounding"]
status: "done"
last_updated: 2026-11-30
---

<!-- 범위: AI Apps 개발자·아키텍트 관점에서 검색 루프의 직접 구현과 Foundry IQ Auto의 관리 책임, 질문별 근거·지연·비용 / 제외: 세션 밖 제공 상태·가격·리전, 지식 그래프 상세 / 구성: 선택 기준 → 관리형 검색 흐름 → Cocoarynth 데모와 비교 조건 → 샘플 -->

# [BRK300] Building agentic retrieval: From DIY to Foundry IQ

`Breakout` · `L200` · Microsoft IQ · 45 min · Speakers: Pamela Fox, Matt Gotteiner
{ .dg-factsheet }

Principal Cloud Advocate인 Pamela Fox가 Python으로 검색 루프를 구현했고, Foundry IQ 제품 담당자인 Matt Gotteiner가 같은 질문을 관리형 검색으로 풀었습니다.

## TL;DR

> **검색 전에 질문의 난이도를 분류할지, 먼저 검색하고 근거가 부족할 때만 더 깊게 찾을지가 핵심 차이입니다.** 세션의 직접 구현은 앱이 쿼리 분해·재검색·종료 조건을 관리합니다. Foundry IQ Auto는 이 루프를 맡지만, 어떤 지식 소스를 연결하고 답변이 충분한지 평가하는 책임은 팀에 남습니다.

<figure markdown="span">

  ![직접 구현에서는 앱 팀이 라우팅과 검색 루프를 관리하고, Foundry IQ Auto에서는 팀이 지식 소스와 답변 평가를 관리하는 차이를 보여 줍니다.](BRK300-building-agentic-retrieval-from-diy-foundry-iq/retrieval-ownership.jpg)

  <figcaption>슬라이드 #48 — DIY vs. Foundry IQ Auto: What you own</figcaption>
</figure>

**세션 다시 보기**: [온디맨드 영상과 영어 자막](https://medius.microsoft.com/Embed/video-nc/b575c273-cf0d-44d5-b578-3d7e52783cfb) · [공식 발표 슬라이드](https://medius.microsoft.com/video/asset/PPT/b575c273-cf0d-44d5-b578-3d7e52783cfb)

## Why it matters

**복합 질문과 다단계 질문은 검색에서 막히는 이유가 다릅니다.** 한 번의 하이브리드 검색은 키워드 검색과 벡터 검색의 결과를 합치고 의미 순위로 다시 정렬합니다. 하지만 독립된 질문 둘을 한 쿼리에 담으면 결과가 한쪽에 쏠릴 수 있습니다. 앞 문서에서 식별자를 알아내야 다음 문서를 찾을 수 있는 질문은 쿼리를 미리 여러 개 만들어도 빠진 단서를 채울 수 없습니다.

## Session summary

<figure markdown="span">

  ![Foundry IQ Auto는 하이브리드 검색부터 시작합니다. 근거가 부족하면 Microsoft Retriever 1을 쓰고, 더 어려운 경우 Azure OpenAI 모델로 넘어갑니다. 각 단계에서 근거가 충분하면 반환합니다.](BRK300-building-agentic-retrieval-from-diy-foundry-iq/auto-escalation.svg)

  <figcaption>슬라이드 #37 — Foundry IQ Auto의 단계별 검색을 바탕으로 그린 흐름</figcaption>
</figure>

| 항목 | 상태 | 설명 |
| --- | --- | --- |
| Foundry IQ Knowledge Base | 미언급 | 에이전트가 필요한 검색 근거를 한 번의 `retrieve()` 호출로 요청할 수 있습니다. 팀은 연결할 지식 소스와 설명을 정하고, 에이전트가 그 근거로 답을 잘 만드는지 평가합니다. MCP로 연결하는 방식도 소개했습니다. (슬라이드 #29 · #48) |
| [Microsoft Retriever 1](https://aka.ms/FoundryIQ-Retriever1-Evals) | Public Preview | 검색 결과가 질문에 맞는지 판단하고, 필요하면 후속 쿼리를 만드는 검색 특화 모델입니다. Foundry IQ에 내장돼 별도 배포가 필요 없고, Retriever 1만 쓰는 시연에서는 작성된 답변 대신 근거 청크와 활동 로그를 돌려줬습니다. |
| Foundry IQ Auto | 미언급 | Retrieval reasoning effort를 `Auto`로 지정하고 모델 목록에 Retriever 1과 Azure OpenAI 모델을 함께 넣는 구성을 보여 줬습니다. 별도의 사전 난이도 분류기 없이 검색 결과를 보고 다음 단계가 필요한지 판단합니다. (슬라이드 #37 · #38) |
| 기존 인덱스의 Agentic query type | 미언급 | Knowledge Base를 도입하지 않고도 인덱스 검색에서 `QueryType.AGENTIC`을 선택해 Retriever 1을 사용할 수 있습니다. (슬라이드 #50) |

## Demo highlights

### Cocoarynth의 질문 유형별 검색 경로

초콜릿 회사 Cocoarynth를 가정한 데모에서는 시음 평가, 입고 보류 기록, 농장 보고서 등에서 근거를 모았습니다.

- **단순 질문:** 보관 온도는 한 번의 하이브리드 검색으로 근거를 찾았습니다. Auto는 처음 검색에서 끝났지만, 직접 구현한 난이도 분류기는 검색 전에 모델을 호출했습니다.
- **복합 질문:** 마다가스카르 초콜릿의 시음 평가와 원두 로트의 입고 보류 사유를 함께 물었습니다. 직접 구현에서는 독립된 두 쿼리를 만들어 병렬로 검색했고, Auto는 Azure OpenAI 모델의 쿼리 계획까지 사용했습니다.
- **다단계 질문:** 출시가 늦어진 이유를 찾으려면 첫 결과에서 얻은 로트 식별자로 다시 검색해야 했습니다. 직접 구현의 Reflection은 빠진 근거를 확인하고 다음 쿼리를 제안했고, Auto는 Retriever 1 단계에서 검색을 끝냈습니다.

### 같은 질문으로 비교한 지연과 비용

<figure markdown="span">

  ![직접 구현과 Auto의 검색 지연 및 질문 1,000건당 비용을 서로 비교한 표입니다. 복합 질문에서 Auto는 8.0초에서 4.9초로 빨라졌지만 비용은 2.90달러에서 4.70달러로 높아졌습니다.](BRK300-building-agentic-retrieval-from-diy-foundry-iq/retrieval-latency-cost.jpg)

  <figcaption>슬라이드 #47 — DIY vs. Foundry IQ Auto: Latency and cost</figcaption>
</figure>

비교는 **Cocoarynth 소스 6개, 4회 실행의 평균**이며, 양쪽 모두 LLM으로 `gpt-5.6-luna`를 썼습니다. 지연 수치는 최종 답변 생성을 제외한 **검색 시간**입니다. 복합 질문에서 Auto는 Retriever 1을 거친 뒤 LLM까지 사용했으므로, 더 빨라도 비용이 반드시 낮아지지는 않습니다.

## Code & samples

- [공식 BRK300 샘플 저장소](https://aka.ms/ignite26/brk300/repo): 단일 하이브리드 검색에서 쿼리 계획·Reflection·난이도 분류를 추가하는 Python 예제와, Foundry IQ Knowledge Base 및 기존 인덱스에서 Retriever 1을 쓰는 예제가 있습니다.

## Caveats & open questions

- 별도의 공개·비공개 기업 데이터셋 평가에서는, Auto에 Retriever 1을 더하자 Azure OpenAI 모델의 토큰은 **69% 감소**했지만 근거 재현율은 Auto 단독 **69%**에서 **64%**로 낮아졌습니다. 이는 정답률이 아니라 필요한 근거를 얼마나 찾았는지의 비교입니다. (슬라이드 #45)
- 자체 평가에서는 단순·복합·다단계 질문을 나눠 보는 편이 좋습니다. 직접 구현에서는 난이도 분류기가 필요한 재검색을 건너뛰는지, Auto에서는 빠르게 끝낸 검색이 답변의 핵심 근거를 빠뜨리는지 살펴봅니다.

## Resources

- [공식 세션 페이지](https://ignite.microsoft.com/en-US/sessions/BRK300)
- [온디맨드 영상과 영어 자막](https://medius.microsoft.com/Embed/video-nc/b575c273-cf0d-44d5-b578-3d7e52783cfb)
- [공식 발표 자료 다운로드 (PowerPoint)](https://medius.microsoft.com/video/asset/PPT/b575c273-cf0d-44d5-b578-3d7e52783cfb)
- [Ignite 2026 공식 발표: Foundry IQ](https://aka.ms/FoundryIQ)
- [Microsoft Retriever 1 발표 및 평가 조건](https://aka.ms/FoundryIQ-Retriever1-Evals)

## Related sessions

- [BRK310: The evaluation loop for Microsoft IQ](BRK310-evaluation-loop-microsoft-iq.md)
- [BRK245: Trusted agents need Document Intelligence & Content Understanding](BRK245-trusted-agents-need-document-intelligence-content-understanding.md)
- [LAB673: Foundry IQ: Hands-on with knowledge graphs and agentic retrieval](https://ignite.microsoft.com/en-US/sessions/LAB673)
