---
session_code: "BRK252"
title: "Turn your data into AI advantage with Training in Microsoft Foundry"
session_type: "Breakout"
topics: ["Agent Platform"]
catalog_tags: ["Microsoft Foundry", "Customer", "Model customization"]
level: 200
speakers: ["Vijay Aski", "Meng Tang", "Shengtao Ma", "Simon Zhao"]
session_url: "https://ignite.microsoft.com/en-US/sessions/BRK252"
video_url: "https://medius.microsoft.com/Embed/video-nc/6562c56a-541a-4cd0-9446-59046e0d658a"
source_basis: ["catalog", "video", "slides"]
description: "Foundry에서 SFT·DPO·강화학습을 고르는 기준과, 업무 피드백을 학습·평가에 활용해 품질과 추론 비용을 비교하는 방법을 정리합니다."
tags: ["foundry", "model-training", "fine-tuning", "reinforcement-learning", "evaluation"]
status: "done"
last_updated: 2026-11-30
---

<!-- 범위: AI Apps 고객·아키텍트 관점에서 학습 기법 선택, 운영 피드백의 학습 데이터화, 품질·토큰 비용과 고객 사례 / 제외: 전체 모델 목록, 세션 밖 제공 상태·가격·리전 / 구성: 학습 판단 기준 → 고객 결과 → 학습·환경·배포 책임 → 코드 리뷰 데모 -->

# [BRK252] Turn your data into AI advantage with Training in Microsoft Foundry

`Breakout` · `L200` · Agent Platform · 45 min · Speakers: Vijay Aski, Meng Tang, Shengtao Ma, Simon Zhao
{ .dg-factsheet }

Microsoft Foundry의 Meng Tang과 Vijay Aski가 학습 방식과 데모를 소개하고, Docusign의 Shengtao Ma와 Heidi Health의 Simon Zhao가 적용 사례를 공유했습니다.

## TL;DR

> **프롬프트·업무 데이터·도구로 먼저 업무가 되는지 확인하고, 품질이나 추론 비용이 병목일 때 학습을 검토합니다.** 검증된 답변 예시가 있으면 지도 미세 조정(SFT), 같은 질문의 두 답변 중 어느 쪽이 나은지 판단할 수 있으면 직접 선호 최적화(DPO), 작업 결과를 채점할 수 있으면 강화학습을 검토합니다.

<figure markdown="span">

  ![프롬프트·컨텍스트·도구로 업무 가치를 먼저 검증한 뒤, SFT·DPO·강화학습으로 운영 규모에 맞게 최적화하는 흐름입니다.](BRK252-turn-data-into-ai-advantage-training-microsoft-foundry/continuous-improvement.jpg)

  <figcaption>슬라이드 #7 — Continuous Improvement</figcaption>
</figure>

**세션 다시 보기**: [온디맨드 영상과 영어 자막](https://medius.microsoft.com/Embed/video-nc/6562c56a-541a-4cd0-9446-59046e0d658a) · [공식 발표 슬라이드](https://medius.microsoft.com/video/asset/PPT/6562c56a-541a-4cd0-9446-59046e0d658a)

## Why it matters

**성공한 업무 한 건을 기준으로 품질·지연·비용을 함께 봅니다.** 저렴한 모델로 바꿔도 같은 작업을 끝내는 데 더 많은 토큰과 도구 호출이 필요하면 기대한 절감이 나오지 않을 수 있습니다. 학습 전부터 어떤 업무 결과를 성공으로 볼지 정하고, 같은 기준으로 학습하지 않은 사례에서도 확인합니다.

## Customer scenarios

### Docusign: 필드의 성격에 따라 SFT와 RFT 선택

**Docusign Agreement Manager**는 계약에서 추출한 속성을 검색·필터·보고에 씁니다. 계약을 분류해 필요한 스키마를 고르고, 관련 문서 구간을 모아 추출 모델에 넘깁니다. 법률 전문가가 평가 데이터를 준비하고, 별도 학습 데이터의 정답 라벨은 검증된 프런티어 교사 모델로 생성했습니다.

- 원문에서 그대로 옮기는 필드는 운영에 쓰는 SFT로도 처리할 수 있었습니다. 총 계약 금액처럼 여러 단서를 모아 계산해야 하는 필드에서 강화학습 기반 미세 조정(RFT)의 이점이 더 컸습니다.
- 초기 MAI Code 1.1 RFT 실험은 이전 SFT 대비 학습 데이터가 **20%**만 필요했지만, `medium` 추론 설정에서 GPU 시간은 **약 10배**였습니다. 계산·추론이 필요한 필드의 F1은 **기본 MAI 모델 대비 3~18% 개선**됐고, 원문 그대로의 추출은 비슷했습니다. (슬라이드 #16)

### Heidi Health: 합성 데이터로 학습하고 실제 질문으로 검증

**Heidi Evidence**는 의료진의 질문에 문헌을 찾아 출처와 함께 답변하는 Heidi Health 제품입니다. 팀은 질문마다 필수 확인 항목과 출처 기준을 정하고, 검색 도구·평가·보상·손실 계산을 직접 관리했습니다. Foundry에는 GPU에서 실행하는 모델 연산을 맡겼습니다.

- 합성 질문 **689개**로만 학습하고, 학습에 쓰지 않은 실제 임상 질문 **484개**로 오프라인 평가했습니다. 같은 하네스와 고정된 출처 자료를 사용한 내부 평가에서 기본 모델 **7.5점**, SFT 후 **10.8점**, 강화학습 후 **18.6점**이었습니다. 모두 100점 척도입니다. (슬라이드 #35)
- 이 점수는 의료진에게 배포한 결과가 아닙니다. 별도로 소개한 비용·지연 수치도 **임상 기록 작성 모델**의 짧은 부하 시험 결과이며, Evidence 모델의 비용이나 응답 속도로 해석할 수 없습니다.

## Session summary

<figure markdown="span">

  ![Programmed Training이 RL Environment에 작업 시도를 요청하고 트레이스와 보상을 돌려받아 모델 업데이트에 쓰는 구조입니다.](BRK252-turn-data-into-ai-advantage-training-microsoft-foundry/rl-training-loop.svg)

  <figcaption>슬라이드 #23 — 학습 코드와 RL Environment 사이의 흐름을 바탕으로 그린 그림</figcaption>
</figure>

| 항목 | 상태 | 설명 |
| --- | --- | --- |
| [Managed Training](https://learn.microsoft.com/en-us/azure/foundry/fine-tuning/overview) | 미언급 | 데이터와 모델을 준비하고 지원되는 SFT·DPO·RFT 작업 중 하나를 선택합니다. Foundry가 정해진 학습 워크플로를 실행합니다. |
| [Programmed Training](https://learn.microsoft.com/en-us/azure/foundry/fine-tuning/programmed-training/overview) | Public Preview | Python 코드로 샘플링, 평가, 모델 업데이트와 체크포인트 시점을 정합니다. GPU에서 실행되는 모델 연산은 Foundry에 맡깁니다. |
| Reinforcement Learning Environment (RLE) | Private Preview | 업무 과제, 도구를 실행하는 하네스, 작업을 채점하는 grader를 한 환경에 묶습니다. RLE는 학습 알고리즘이 아니라 연습과 평가가 일어나는 환경입니다. 자체 하네스를 가져오면 그 수명주기와 격리는 고객 책임입니다. (슬라이드 #22 · #23) |
| 학습 Observability | Private Preview | 점수만 비교하지 않고 그 점수가 나온 시도의 트레이스와 도구 호출을 확인해 수정할 부분을 찾습니다. (슬라이드 #8) |
| Foundry Managed Compute | GA | 호환되는 오픈 웨이트 모델의 배포 경로입니다. 적용할 베이스 모델과 GPU 용량을 정합니다. (영상 20:30 · 슬라이드 #40) |
| Multi-LoRA on Managed Compute | Preview | 호환되는 여러 LoRA 어댑터가 베이스 모델 배포와 GPU 용량을 공유합니다. Managed Compute 자체와 공개 상태가 다릅니다. (슬라이드 #9 · #40) |

## Demo highlights

### Whitney AI: 리뷰 기록을 학습 과제로 전환

Foundry 파트너인 Whitney AI의 코드 리뷰 사례는 **어떤 코멘트가 실제 수정으로 이어졌는지**를 학습 신호로 삼았습니다. Qwen3.8-27B에 교사 리뷰를 보여 주는 SFT로 도구 사용과 코멘트 형식을 먼저 익힌 뒤, **과거 PR 150개**로 강화학습을 진행했습니다. 새 PR **120개**는 학습에 쓰지 않고 같은 grader로 평가했습니다.

<figure markdown="span">

  ![학습에 쓰지 않은 PR 120건에서 리뷰 완료율은 47.5%에서 91.7%로 올랐습니다. 완료된 리뷰의 평균 F2는 학습 모델 19%, gpt-6-luna 18%였고, 추론 비용 추정치는 학습 모델 5.35달러, gpt-6-sol 130달러였습니다.](BRK252-turn-data-into-ai-advantage-training-microsoft-foundry/whitney-review-results.jpg)

  <figcaption>슬라이드 #31 — Whitney AI’s results on new PRs</figcaption>
</figure>

- 완료율은 전체 PR, 평균 F2는 완료된 리뷰만 기준으로 봅니다. **평균 F2의 비교 대상은 `gpt-6-luna`(high reasoning), 비용의 비교 대상은 `gpt-6-sol`(no reasoning)**입니다. 비용은 정가·캐시 미사용 조건의 모델 추론비 추정치입니다.
- 시연에서는 같은 리뷰 과제의 트레이스를 비교해 SFT와 강화학습을 거친 모델이 더 적은 도구 호출과 토큰으로 검토를 끝낸 사례를 보여 줬습니다. 전체 실험 결과와 별도로, 한 실행에서 어디에 토큰을 쓰는지 확인하는 방법입니다.

## Caveats & open questions

- 채택된 리뷰 코멘트처럼 보상에 쓰는 신호가 실제 품질을 얼마나 잘 대변하는지, 학습에서 제외한 업무에서도 확인할 필요가 있습니다.
- 추론비 절감 추정치에는 학습 비용이 들어 있지 않습니다. 자체 작업량과 재학습 주기로 학습 비용을 회수할 수 있는지 따로 계산해야 합니다.

## Resources

- [공식 세션 페이지](https://ignite.microsoft.com/en-US/sessions/BRK252)
- [온디맨드 영상과 영어 자막](https://medius.microsoft.com/Embed/video-nc/6562c56a-541a-4cd0-9446-59046e0d658a)
- [공식 발표 자료 다운로드 (PowerPoint)](https://medius.microsoft.com/video/asset/PPT/6562c56a-541a-4cd0-9446-59046e0d658a)
- [Ignite 2026 공식 발표: From model choice to your durable advantage](https://techcommunity.microsoft.com/blog/azure-ai-foundry-blog/from-model-choice-to-your-durable-advantage-build-ai-that-keeps-improving/4573609)
- [Foundry RL Environment Private Preview 신청](https://aka.ms/RLE-request)

## Related sessions

- [BRK249: From traces to better agents: The Foundry improvement loop](BRK249-from-traces-better-agents-foundry-improvement-loop.md)
- [BRK247: Token economics: Get more from your production AI budget](BRK247-token-economics-get-more-from-production-ai-budget.md)
- [BRK253: Operate AI at enterprise scale with Microsoft Foundry](BRK253-operate-ai-enterprise-scale-microsoft-foundry.md)
