---
session_code: "BRK278"
title: "Inside Copilot code review: From context to approval"
session_type: "Breakout"
topics: ["Agent Platform"]
catalog_tags: ["Github Copilot", "GitHub", "Developer Tools"]
level: 300
speakers: ["David Apirian", "Ria Gopu"]
session_url: "https://ignite.microsoft.com/en-US/sessions/BRK278"
video_url: "https://medius.microsoft.com/Embed/video-nc/90d358f4-b26e-44cb-942b-36802a92d8ff"
source_basis: ["catalog", "video"]
description: "Copilot code review 가 diff 밖 컨텍스트(연결 issue · skills · Dreaming · 다른 repo · MCP)를 읽고, 여러 에이전트로 리뷰한 뒤 verdict 와 승인까지 내는 방법."
tags: ["github-copilot", "code-review", "agents", "governance"]
status: "done"
last_updated: 2026-11-29
---

# [BRK278] Inside Copilot code review: From context to approval

`Breakout` · `L300` · Agent Platform · 45 min · Speakers: David Apirian, Ria Gopu
{ .dg-factsheet }

<!--
  범위: 고객 공유용 참관 후기. Copilot code review 가 리뷰를 돕는 기능들을 소개하는 데 초점.
  중점(상세): 리뷰 컨텍스트(linked issue · agent skills · Dreaming · cross-repo · MCP) / 리뷰가 도는 구조(병렬 에이전트 → aggregation → verdict) /
              secret 탐지 / verdict 와 실제 승인(범위 설정 · auto-merge).
        하단(짧게): effort tier 와 비용, 품질 측정(ReviewBench · address rate · Repo insights), Q&A 실무 팁.
  제외: Azure Repos GA(세션에서 한 문장뿐), BRK292(Azure DevOps 세션)의 내용.
  근거: on-demand 영상(플레이어 자막 + 화면의 슬라이드 캡처). 공식 덱은 공개되지 않음.
        현재 상태 · 설정은 GitHub Changelog(Ignite 2026 주간) · GitHub Docs 로 확인해 supplement 블록에 확인 일자와 함께 덧붙임.
-->

## TL;DR

> AI 가 코드를 쓰는 속도를 사람의 리뷰가 따라가지 못하면서 **리뷰가 병목**이 됐습니다. Copilot code review 는 diff 만 보던 리뷰어에서, **팀에서 가장 좋은 리뷰어가 아는 맥락**(연결된 issue, 팀 규칙, 과거 리뷰, 다른 repo, repo 밖 시스템)을 읽는 에이전트로 바뀌었습니다. 여러 에이전트가 함께 리뷰한 뒤 verdict 를 내고, 허용한 범위 안에서는 **사람처럼 PR 을 승인**할 수 있습니다.

<figure markdown="span">
  ![Now it reads what your best reviewer knows 슬라이드. How the code around it works, Why it was made, How your team does things, What came up in past reviews, What's outside the repo, Code in your other repos 여섯 항목](BRK278-inside-copilot-code-review-from-context-approval/best-reviewer.jpg)
  <figcaption>▶ 영상 08:10 — Now it reads what your best reviewer knows</figcaption>
</figure>

## Top highlights

### 1. 리뷰 컨텍스트 — 가장 좋은 리뷰어가 아는 것 {#context}

리뷰는 diff 만 보지 않고 repo 를 직접 탐색합니다. 평균 **diff 밖 파일 84개**를 읽고, Max 에서는 **274개**를 읽습니다. 그 위에 사람 리뷰어가 경험으로 아는 맥락을 하나씩 채웠습니다.

| 리뷰어가 아는 것 | Copilot code review 가 가져오는 방법 | 상태 |
|---|---|---|
| 이 PR 을 왜 만들었나 | PR 제목 · 설명과 **연결된 issue** 를 읽습니다. issue 의 acceptance criteria 를 PR 이 다 만족하는지 확인하고, 데모에서는 2개 중 1개만 해결한 PR 을 짚었습니다. (영상 09:30) | 미언급 |
| 팀의 방식 | custom instructions 와 **agent skills** 를 읽습니다. Claude · Gemini 용으로 만든 skill 이어도 repo 에 있으면 읽고, 그 skill 을 근거로 한 코멘트에는 사용한 skill 이름이 표시됩니다. (영상 10:20) | 미언급 |
| 과거 리뷰에서 나온 것 | **Dreaming** 이 PR 대화에서 팀원이 반복해 지적한 문제를 패턴으로 기억했다가 다음 리뷰에서 확인합니다. skill 로 정리해 두지 않은 팀 지식도 이렇게 가져옵니다. (영상 11:30) | Public Preview |
| 다른 repo 의 코드 | [**Cross-repo context**](https://github.blog/changelog/2026-11-17-copilot-code-review-adaptive-effort-secret-detection-and-more/) 가 의존 repo 나 제품 정보를 담은 docs repo 를 읽고, downstream 영향을 짚습니다. | Public Preview |
| repo 밖의 사정 | **MCP 서버**로 issue 관리 · 문서 · 운영 시스템의 맥락을 가져옵니다. (영상 12:55) | 미언급 |

<figure markdown="span">
  ![Dreaming learns what your reviewers keep asking for 슬라이드. 리뷰어들이 반복해 남긴 코멘트 "Mask this before export.", "Last time, we masked this field.", "Is the email masked?" 가 PR 번호와 함께 모여 있음](BRK278-inside-copilot-code-review-from-context-approval/dreaming.jpg)
  <figcaption>▶ 영상 11:50 — Dreaming learns what your reviewers keep asking for</figcaption>
</figure>

<figure markdown="span">
  ![It reads code in your other repos 슬라이드(Public preview). 다른 repo 의 submitScore 함수 시그니처가 바뀌어 이 PR 의 호출이 실패한다고 High 심각도로 지적한 Copilot 코멘트와 "code search in other repositories" 표시](BRK278-inside-copilot-code-review-from-context-approval/cross-repo.jpg)
  <figcaption>▶ 영상 12:40 — It reads code in your other repos</figcaption>
</figure>

<figure markdown="span">
  ![MCP servers connect it to where your team works 슬라이드. ISSUES 에 Jira · Linear · Azure DevOps, DOCS 에 Microsoft Learn · Context7 · AWS Knowledge · Notion, PRODUCTION 에 Datadog · Sentry · Grafana · Splunk](BRK278-inside-copilot-code-review-from-context-approval/mcp-context.jpg)
  <figcaption>▶ 영상 12:55 — MCP servers connect it to where your team works</figcaption>
</figure>

!!! supplement "세션 외 보충 · GitHub Docs · GitHub Changelog (확인 2026-11-29)"
    [About GitHub Copilot code review](https://docs.github.com/en/copilot/concepts/agents/code-review) · [Copilot code review: Adaptive effort, secret detection, and more](https://github.blog/changelog/2026-11-17-copilot-code-review-adaptive-effort-secret-detection-and-more/) (2026-11-17)

    - **Cross-repo context** 는 현재 **public repository 에 한해** Public Preview 입니다.
    - **MCP**: repo 설정의 "Allow Copilot to use MCP tools when reviewing pull requests" 가 기본으로 켜져 있고, GitHub MCP 서버와 Playwright MCP 서버가 기본 사용됩니다. repo 의 MCP 설정은 Copilot cloud agent 와 함께 씁니다.

### 2. 리뷰가 도는 구조 — 병렬 에이전트와 aggregation {#architecture}

<figure markdown="span">
  ![How a review runs 슬라이드. The pull request 에서 MCP servers, Main review agents, Dreaming's reviewer, Secret scan(Public preview) 이 병렬로 돌고, 그 결과가 Aggregation agent 를 거쳐 One review 로 모임](BRK278-inside-copilot-code-review-from-context-approval/architecture.jpg)
  <figcaption>▶ 영상 13:40 — How a review runs</figcaption>
</figure>

- **입력**: PR 제목 · 설명 · diff 에 이전 코멘트와 커밋 이력까지 모아, 각 에이전트에 맞게 추린 컨텍스트를 넘깁니다.
- **main review agents 는 ensemble** 입니다. tier 에 따라 같은 모델을 여러 번 돌리기도 하고 다른 모델을 섞기도 합니다. 한 모델이 놓친 문제를 다른 모델이 찾고, 같은 모델을 여러 번 돌려도 빈틈이 메워진다는 것이 그 이유입니다.
- **aggregation agent** 가 각 에이전트의 결과를 같은 형식으로 맞추고, **심각도**(운영에 들어갔을 때의 영향 기준 high · medium · low)를 매깁니다. 중복과 품질 기준에 못 미치는 지적은 걸러 냅니다.
- 마지막에 리뷰 하나로 합치면서 **verdict** 를 냅니다 → [Verdict 와 실제 승인](#approval)

리뷰 품질을 모델 하나가 아니라 **에이전트 구성**으로 관리합니다. 새 모델이 나오면 GitHub 가 구성을 바꾸고, 사용자는 리뷰 수준만 고르면 됩니다.

### 3. Secret 탐지 {#secret-scanning}

!!! preview "Public Preview"
    AI secret scanning — "the secret scanning that we're launching today is in public preview."

<figure markdown="span">
  ![It flags possible secrets on the lines you changed 슬라이드. 데모 repo 의 SCOREBOARD_KEY 값(노트에서 가림)이 들어간 줄에 "Possible secret in code" High 코멘트가 달리고, 코멘트 끝에 secret-scanning agent 가 표시됨](BRK278-inside-copilot-code-review-from-context-approval/secret-scanning.jpg)
  <figcaption>▶ 영상 15:15 — It flags possible secrets on the lines you changed (데모 repo, 키 값은 가림)</figcaption>
</figure>

PR 에서 바뀐 줄에 들어간 비밀 정보를 **일반 리뷰 코멘트처럼** 짚어 줍니다. 리뷰 구조 안의 별도 pass 로 돌고, 자체 AI classifier 모델을 씁니다. 필요할 때 켜는 선택 기능이고, 코멘트 끝에 secret-scanning 에이전트가 찾은 것이라고 표시됩니다.

!!! supplement "세션 외 보충 · GitHub Changelog (2026-11-17)"
    [Copilot code review: Adaptive effort, secret detection, and more](https://github.blog/changelog/2026-11-17-copilot-code-review-adaptive-effort-secret-detection-and-more/)

    - 정해진 형식이 있는 비밀은 150개 넘는 파트너와 만든 **500종 이상의 탐지기**(정규식 등)로, 형식이 없는 비밀은 LLM 과 GitHub 의 전용 모델로 찾습니다.
    - repo 또는 org 설정의 **Copilot → Code review** 에서 켭니다. Copilot Pro · Pro+ · Max · Business · Enterprise 에서 쓸 수 있습니다.

### 4. Verdict 와 실제 승인 {#approval}

<figure markdown="span">
  ![Every pull request review ends with a verdict 슬라이드. Changes recommended(Something to fix), Needs a closer look(Too complex or risky), Approval recommended(Ready to merge) 세 가지](BRK278-inside-copilot-code-review-from-context-approval/verdicts.jpg)
  <figcaption>▶ 영상 25:00 — Every pull request review ends with a verdict</figcaption>
</figure>

모든 리뷰는 verdict 로 끝납니다. 실제 PR 에서 세 가지가 고르게 나온다고 합니다.

- **Changes recommended**: 머지 전에 고칠 문제가 있습니다.
- **Needs a closer look**: 판단을 사람에게 넘깁니다. 문제를 찾지 못했더라도 PR 이 너무 복잡하거나 위험하면 이 verdict 를 냅니다.
- **Approval recommended**: 기본은 코멘트로만 남습니다. 설정을 켜면 **실제 승인**이 되어, branch protection 의 필수 승인 수에 사람의 승인처럼 포함됩니다.

<figure markdown="span">
  ![Governance 슬라이드의 Repository 설정. Allow Copilot to approve pull requests 가 On 이고, Limit approvals to certain file paths 에 docs/** 와 web/src/**/*.css 가 입력됨. 최대 15개 glob](BRK278-inside-copilot-code-review-from-context-approval/approvals-repo.jpg)
  <figcaption>▶ 영상 27:10 — Governance: repository 단위 승인 설정</figcaption>
</figure>

- **기본은 꺼져 있습니다.** enterprise → organization → repository 순서로 범위를 정합니다. enterprise 는 "org 에 맡김 · 선택한 org 만 · 전체 끔", org 는 "전체 · repo 에 맡김 · 선택한 repo 만" 중에서 고릅니다.
- **repo 에서는 승인할 파일 경로까지** 정할 수 있어, Copilot 이 승인하는 범위를 결정적으로 제한합니다.
- **권장 순서**: 저위험 repo 나 특정 디렉터리에서 시작해 결과를 본 뒤 넓힙니다.
- **auto-merge 와 함께 쓰기**: 필수 승인이 1명이고 Copilot 승인이 켜져 있으면, 작성자가 auto-merge 를 걸어 두고 떠나도 CI 통과와 Copilot 승인으로 머지됩니다. 더 신중하게 가려면 **필수 승인을 2명**으로 두어 Copilot 이 1명, 사람이 1명을 맡게 합니다.

!!! supplement "세션 외 보충 · GitHub Docs (확인 2026-11-29)"
    [About GitHub Copilot code review](https://docs.github.com/en/copilot/concepts/agents/code-review) · [Configuring code review by GitHub Copilot](https://docs.github.com/en/copilot/how-tos/copilot-on-github/set-up-copilot/configure-code-review)

    - Copilot 이 승인한 뒤 **새 커밋이 올라오면 승인이 해제**됩니다. 리뷰를 다시 요청해 새 승인을 받습니다.
    - 승인 관련 설정은 API 로는 바꿀 수 없습니다.

## Why it matters

- 올해 GitHub 에서 머지된 PR 은 **13억 건**이고, coding agent 로 시작한 PR 비율은 3월 17% 에서 9월 **40% 이상**으로 늘었습니다. 코드를 쓰는 쪽은 빨라졌지만 리뷰는 그대로라 "Review is the bottleneck" 이라는 것이 세션의 출발점입니다.
- 청중 대부분은 이미 AI 에게 리뷰를 맡기지만, **승인까지 맡기는 사람은 없었습니다.** 세션은 그 간격을 컨텍스트, 여러 에이전트, 범위를 좁힌 승인으로 줄이는 방법을 보여 줍니다.
- 리뷰가 diff 밖의 맥락을 읽게 되면서, 팀 지식을 문서로 다 정리하지 않아도 PR 대화와 연결된 시스템에서 가져올 수 있습니다.

## Session summary

상세 기능 외에 세션이 다룬 내용입니다.

### Effort tier 와 비용

<figure markdown="span">
  ![Lite, Balanced and Max 슬라이드. Lite 는 작은 모델로 병렬 리뷰 에이전트 4개, 리뷰당 약 $0.25. Balanced(DEFAULT)는 더 강한 모델로 3개, 약 $1.50. Max(PREVIEW)는 2개 provider 의 모델 3개로 8개, 약 $10](BRK278-inside-copilot-code-review-from-context-approval/effort-tiers.jpg)
  <figcaption>▶ 영상 16:40 — Lite, Balanced and Max (리뷰당 추정 평균 비용, GitHub docs 기준)</figcaption>
</figure>

- **Max** 는 Balanced 보다 high severity 지적을 **약 2배** 찾습니다(GitHub 자체 PR 리뷰 약 31,000건, 10월 2~15일 무작위 테스트). 결제 로직처럼 위험한 PR 에 맞습니다. 리뷰마다 고를 수 있어 필요할 때만 Max 로 올려도 되고, 기본값으로 둘 수도 있습니다.
- **Adaptive**(Public Preview)는 PR 의 위험도와 복잡도를 보고 tier 를 고릅니다. 문서 · 주석 · 오타 · 이름 변경은 Lite, 보통 변경은 Balanced, 위험하고 큰 PR 은 Max 로 보냅니다.
- tier 마다 가장 좋은 리뷰를 내도록 모델 구성을 **1~2주마다** 조정합니다.

!!! supplement "세션 외 보충 · GitHub Docs (확인 2026-11-29)"
    [Configuring code review by GitHub Copilot](https://docs.github.com/en/copilot/how-tos/copilot-on-github/set-up-copilot/configure-code-review) — 기본값은 Balanced 입니다. Adaptive 는 enterprise · org · repo 에 설정한 **최대 effort 수준을 넘지 않습니다.** Max 와 Adaptive 는 Public Preview 입니다.

### 품질을 재는 방법

- **ReviewBench**: GitHub 가 오픈소스로 공개한 벤치마크입니다. 공개 repo 의 PR 200개 이상에 사람이 정답 이슈를 표시해 두고, LLM judge 가 리뷰의 **precision**(찾은 것 중 맞은 비율)과 **recall**(있는 이슈 중 찾은 비율)을 잽니다. 새 구성은 offline 평가 → GitHub 내부 PR 에서 live 평가 → 일부 사용자 → 전체 순서로 배포합니다.
- **Address rate**: 제안 적용 버튼은 거의 누르지 않습니다. 대부분 에이전트에게 고치게 하거나 로컬에서 고치기 때문입니다. 그래서 머지 전에 지적이 **실제로 고쳐졌는지**를 LLM judge 로 판정해 지표로 씁니다.

<figure markdown="span">
  ![We count what people did, not what they clicked 슬라이드. 11월 중 1주 동안 public repo 의 Copilot 코멘트 가운데 Apply suggestion 클릭은 2%, 변경 내용으로 판정한 address 는 77%](BRK278-inside-copilot-code-review-from-context-approval/address-rate.jpg)
  <figcaption>▶ 영상 22:40 — We count what people did, not what they clicked</figcaption>
</figure>

- **Repo insights**: repo 의 Insights 탭에서 같은 지표를 볼 수 있습니다. 전체 · high severity address rate, Copilot 리뷰 없이 머지된 PR 수(coverage), 카테고리별 추이, customization(agent skills · MCP 서버) 유무별 address rate 를 보여 줍니다.

### Q&A 실무 팁

- **조직마다 기준이 다를 때**: cross-repo context 는 기본으로 public repo 만 읽습니다. repo 마다 참고할 repo 를 지정하는 설정이 곧 나오고, API 로 수백 개 repo 에 한꺼번에 걸 수 있게 된다고 했습니다.
- **보안 패치 revert 같은 위험한 제안 막기**: `AGENTS.md`, `copilot-instructions.md`, agent skills 에 "하지 말 것" 을 구체적으로 적으면 잘 따른다고 합니다.
- **branch 별 승인 설정**: 아직 없습니다.

## Caveats & open questions

- 리뷰당 비용은 GitHub docs 기준 **추정 평균**입니다. 실제 비용은 PR 크기와 effort 수준에 따라 다릅니다.
- Max 의 2배, address rate 77% 는 GitHub 자체 PR 과 public repo 에서 잰 수치입니다. 우리 repo 에서 같은 결과가 나올지는 직접 확인해야 합니다.
- 세션은 **승인 기능 · MCP 연결 · Repo insights 의 제공 상태**를 말하지 않았습니다. Dreaming 을 켜는 방법과 적용 범위도 세션에서 다루지 않았습니다.
- cross-repo context 는 지금 public repo 만 읽습니다. 곧 나올 repo 별 참조 대상 설정이 private repo 도 지원할지는 세션에서 확인되지 않았습니다.

## Resources

- 🎥 Session: https://ignite.microsoft.com/en-US/sessions/BRK278
- ▶ On-demand video: https://medius.microsoft.com/Embed/video-nc/90d358f4-b26e-44cb-942b-36802a92d8ff

**공식 소개 글 · 문서**

- Ignite 2026 발표 — [Copilot code review: Adaptive effort, secret detection, and more](https://github.blog/changelog/2026-11-17-copilot-code-review-adaptive-effort-secret-detection-and-more/) (GitHub Changelog, 2026-11-17)
- 기능 · 설정 — [About GitHub Copilot code review](https://docs.github.com/en/copilot/concepts/agents/code-review) · [Configuring code review by GitHub Copilot](https://docs.github.com/en/copilot/how-tos/copilot-on-github/set-up-copilot/configure-code-review)
