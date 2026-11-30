---
session_code: "BRK290"
title: "Humans, agents, and a game plan: AI governance with GitHub Enterprise"
session_type: "Breakout"
topics: ["Agent Platform"]
catalog_tags: ["GitHub", "Developer Tools"]
level: 300
speakers: ["Greg Padak", "Amrita Yellepeddy"]
session_url: "https://ignite.microsoft.com/en-US/sessions/BRK290"
video_url: "https://medius.microsoft.com/Embed/video-nc/59c48509-8738-4035-bee9-d8651bb5cb4e"
source_basis: ["catalog", "video", "slides"]
description: "GitHub Enterprise 관리자가 Copilot · 에이전트를 어디서 무엇으로 관리하는지와, 그 범위 안에서 개발자가 쓰는 Copilot Fusion · 팀 plugin · sandbox · policy diagnostics."
tags: ["github-enterprise", "copilot", "governance", "ai-controls"]
status: "done"
last_updated: 2026-11-30
---

# [BRK290] Humans, agents, and a game plan: AI governance with GitHub Enterprise

`Breakout` · `L300` · Agent Platform · 45 min · Speakers: Greg Padak, Amrita Yellepeddy
{ .dg-factsheet }

<!--
  범위: GitHub Enterprise 도입 고객 공유용. 관리자가 Copilot · 에이전트에 대해 어디서 무엇을 정하는지(관리 기능)와, 그 결과로 개발자가 클라이언트에서 쓰는 기능(개발자 기능)을 나눠 정리. 덱은 설명 위주라 실제 관리 화면(데모 캡처)을 우선 사용.
  구성: 한눈에 보기(관리 기능 표 · 개발자 기능 표 · 모델 설정 관계도) → 관리 ①~⑦ → 개발자 ①~④ → 로드맵. 표에 있는 내용은 각 절에서 반복하지 않음.
  제외: 발표 순서대로의 중계.
  근거: on-demand 영상(공식 트랜스크립트가 열리지 않아 플레이어 자막) + 공식 슬라이드(텍스트) + 영상의 데모 화면. 현재 상태는 GitHub Changelog 로 확인해 supplement 블록에.
-->

GitHub 에서 AI controls 를 만드는 Amrita Yellepeddy(PM)와 Greg Padak 이, GitHub Enterprise 관리자가 Copilot 과 에이전트를 어떻게 관리하는지 실제 관리 화면으로 보여 준 세션입니다.

## TL;DR

> GitHub Enterprise 관리자는 **서버 측 정책**(기능 · 모델 · 엔터프라이즈 팀 · Fusion 후보), **managed settings**(기본 모델 · 권한 · sandbox · plugin · MCP 를 코드로), **관찰**(session streaming · OpenTelemetry · Insights)로 기준을 정하고, 엔터프라이즈 팀 · 조직 팀 단위로 필요한 곳만 더 열어 줍니다. 개발자는 그 범위 안에서 Copilot Fusion 에 모델 선택을 맡기고, 팀이 고른 plugin · skill 을 바로 쓰고, sandbox 안에서 에이전트를 돌립니다.

<figure markdown="span">
  ![Four pillars. One governance experience. 슬라이드. Configure the client. Set the policy. Understand the activity. Make the next decision easier. 네 갈래: Managed Settings(클라이언트 거버넌스 · 커스터마이징을 위한 configuration-as-code, Active investment), Server-side Policy(모델 · 기능 · 비용 거버넌스의 중앙 통제, Active investment), Observability(관리 판단을 위한 클라이언트 · 에이전트 활동 가시성, Expanding the foundation), Agentic Administration(관리자가 일하는 곳에서 거버넌스 · ROI · 비용 맥락, Exploring the experience). 하단: GitHub FinOps 기능과 함께 가는 방향](BRK290-humans-agents-game-plan-ai-governance-github-enterprise/four-pillars.jpg)
  <figcaption>▶ 영상 — Four pillars. One governance experience.</figcaption>
</figure>

## Top highlights

### 한눈에 보기 {#overview}

**관리 기능**은 관리자가 AI Controls · 팀 페이지 · 설정 저장소에서 정하는 것이고, **개발자 기능**은 개발자가 VS Code · Copilot CLI · Copilot app 같은 클라이언트에서 그 설정 안에서 쓰는 것입니다. 아래 탭에서 필요한 쪽만 골라 보면 됩니다. 모델은 네 곳에서 정합니다 — 개발자가 쓸 수 있는 모델은 ② 모델 정책과 ③ 엔터프라이즈 팀이, Fusion 이 고를 후보는 ④ 가, 새 세션의 기본 모델은 ⑤ 가 정합니다.

<figure markdown="span">
  ![관리자(회색) · 개발자(파랑) 영역으로 나눈 모델 설정 관계. 관리자의 모델 정책(Configure models)과 엔터프라이즈 팀(Models 탭, Preview, 모델 정책에서 Delegate)이 쓸 수 있는 모델(엔터프라이즈 공통 모델 + 속한 팀들이 연 모델)을 정하고, 개발자는 그 안에서 Model picker 로 모델을 직접 고르거나 Copilot Fusion 을 고름. 쓸 수 있는 모델과 Managed settings 로 지정하는 새 세션 기본 모델(세션 안에서는 바꿀 수 있음, 데모는 Fusion High)은 관리자가 정하고 개발자가 그 안에서 쓰는 부분으로 회색 · 파랑 반반으로 표시. 관리자의 Fusion 후보(Configure Copilot Fusion models)가 Copilot Fusion 이 고를 모델을 정함](BRK290-humans-agents-game-plan-ai-governance-github-enterprise/model-settings.svg)
  <figcaption>▶ 영상 데모를 바탕으로 다시 그린 모델 설정 관계</figcaption>
</figure>
<!-- 근거: 영상 15:00–20:00(모델 정책 · 엔터프라이즈 팀 · Fusion 후보 데모), 26:30(managed settings 기본 모델 데모) -->

=== "관리자라면"

    | 설정 | 위치 | 관리자가 정하는 것 | 개발자에게는 |
    |---|---|---|---|
    | [① 기능 · 클라이언트 정책](#features) | AI Controls → Copilot → Features & clients | 새 GA 기능 · 클라이언트의 기본값과 기능별 예외 | 새 기능이 기본값대로 켜지거나 꺼진 채로 옵니다. |
    | [② 모델 정책](#models) | AI Controls → Copilot → Configure models | 엔터프라이즈 전체가 쓸 모델, 팀에 넘길 모델 | 켠 모델만 쓸 수 있습니다. |
    | [③ 엔터프라이즈 팀](#enterprise-teams) | Enterprise teams → 팀 → Models 탭 | 팀에 넘긴 모델 중 그 팀에 열 모델 | 팀원은 공통 모델에 더해 팀 모델을 씁니다. |
    | [④ Fusion 후보](#fusion-models) | AI Controls → Copilot → Configure Copilot Fusion models | 쓸 수 있는 모델 중 Fusion 이 고를 후보 | Fusion 이 이 후보 안에서 고릅니다. |
    | [⑤ Managed settings](#managed-settings) | 설정 저장소의 `managed-settings.json` (AI Controls → Agents 에서 출처 · 오류 확인) | 클라이언트의 기본 모델 · 권한 · sandbox · plugin · MCP | 새 세션이 엔터프라이즈 기본값으로 시작하고, 에이전트는 허용된 범위 안에서 동작합니다. |
    | [⑥ 조직 팀 커스터마이징](#plugins) | 조직 팀 → Customize Copilot | 팀원에게 기본으로 켤 plugin | 팀용 plugin · skill 이 처음부터 켜져 있습니다. |
    | [⑦ 관찰](#observability) | session streaming · OpenTelemetry, AI Controls 의 새 Insights | — | 세션 활동이 관리자에게 전달됩니다. |

    ### 관리 ① 기능 · 클라이언트 정책 {#features}

    <figure markdown="span">
      ![Global default policy for Copilot features and clients 슬라이드. 왼쪽에 Streamline admin control, Applies your default to unconfigured generally available features, Explicit choices are preserved. 오른쪽은 AI Controls 의 Copilot > Features & clients 화면에서 Default policy for new features and clients 드롭다운을 연 모습: Enabled(모든 조직 · 사용자가 사용, 조직 수준에서 끌 수 없음), Let organizations decide(조직이 정책을 정함, 기본은 꺼짐), Disabled(조직 · 사용자가 사용할 수 없음, 조직 수준에서 켤 수 없음)](BRK290-humans-agents-game-plan-ai-governance-github-enterprise/global-default-features.jpg)
      <figcaption>▶ 영상 — Global default policy for Copilot features and clients</figcaption>
    </figure>

    - 기본값을 Enabled 로 두고도 개별 기능은 따로 끄거나(데모에서는 "Copilot can search the web") 조직에 넘길 수 있습니다. 이미 명시한 선택은 그대로 남습니다.
    - Let organizations decide 로 넘긴 설정은 조직 관리자가 조직의 Copilot 설정 페이지에서 정하고, Enabled · Disabled 로 정한 것은 조직에서 바꿀 수 없습니다.
    - preview 기능은 이 정책으로 켜지지 않고 계속 opt-in 입니다. API 로도 설정합니다.

    !!! supplement "세션 외 보충 · GitHub Changelog (2026-11-29 확인)"
        [Global default for Copilot features generally available](https://github.blog/changelog/2026-10-22-global-default-for-copilot-features-generally-available/) (2026-10-22)

        - GA 입니다. 아직 정하지 않은 기능은 처음 한 번 전역 정책 값으로 설정되고, 이후 전역 정책을 바꿔도 이미 정해진 값은 바뀌지 않습니다.

    ### 관리 ② 모델 정책 {#models}

    <figure markdown="span">
      ![Global default policy for models 슬라이드. 왼쪽에 Set a default for model access, Open-weight models are excluded from automatic enablement. 오른쪽은 Configure models 화면: Default availability for released models 를 Enabled 로 두고, 모델 목록에서 GPT-5.3-Codex 는 Enabled, OpenAI GPT-5 mini 와 GPT-5.6 Luna 는 Delegate to Enterprise Teams/Apps, open-weight 모델인 Moonshot AI Kimi K3 는 Disabled 이며 덜 정렬됐을 수 있다는 설명이 붙음](BRK290-humans-agents-game-plan-ai-governance-github-enterprise/global-default-models.jpg)
      <figcaption>▶ 영상 — Global default policy for models</figcaption>
    </figure>

    - 새 모델의 기본값(Default availability for released models)을 Enabled 로 두면 새 모델이 나오는 대로 열리고, Disabled 로 두면 모델마다 켜야 합니다.
    - 데모에서는 새로 나온 GPT 6.2 Astra 를 평가가 끝날 때까지 Disabled 로 두고, GPT 6.1 Sol 은 Delegate to enterprise teams 로 바꿔 팀에 넘겼습니다.
    - **open-weight 모델은 전역 정책에서 빠져 기본으로 꺼져** 있습니다. 앞으로는 provider · family · data classification 단위로 모델 묶음을 승인해 두면, 그 묶음의 새 모델이 자동으로 열리는 방향을 보고 있습니다.

    !!! supplement "세션 외 보충 · GitHub Changelog (2026-11-29 확인)"
        [Global model policy generally available](https://github.blog/changelog/2026-08-26-global-model-policy-generally-available/) (2026-08-26)

        - GA 입니다. 아직 정하지 않은 모델은 "Delegate to default policy" 상태가 되어 전역 정책을 계속 따릅니다. 정책을 바꾸면 이 모델들도 함께 바뀌고, 개별로 Enabled · Disabled 를 정한 모델만 그대로 남습니다.
        - open-weight 모델과 GitHub 의 데이터 보존 계약에 포함되지 않은 모델은 정책과 관계없이 기본 활성화에서 빠집니다.

    ### 관리 ③ 엔터프라이즈 팀 {#enterprise-teams}

    엔터프라이즈 팀은 사용자 그룹을 **엔터프라이즈 수준에서 한 번** 정의해 여러 조직에 걸쳐 쓰는 단위입니다. 역할 · AI 교육 수준 · 책임 · 비용 센터로 묶고, 팀별 모델 접근은 AI Controls → Copilot 에서 **Enterprise teams mode**(preview)를 켠 뒤에 씁니다.

    <figure markdown="span">
      ![엔터프라이즈 팀 ai-pioneers 의 Default models 탭(Team model settings). 엔터프라이즈에서 정한 Anthropic Claude Haiku 4.5 · Haiku 5.5 는 자물쇠 아이콘과 함께 Enabled, Claude Fable 5 · 5.1 · 5.2 는 Disabled 로 고정돼 있고, OpenAI GPT-5 mini 만 Optional 드롭다운으로 팀에서 켤 수 있음](BRK290-humans-agents-game-plan-ai-governance-github-enterprise/enterprise-team-models.jpg)
      <figcaption>▶ 영상 — 엔터프라이즈 팀의 모델 설정 — 엔터프라이즈 결정은 고정, Optional 만 팀에서</figcaption>
    </figure>

    - 데모에서는 평가 · 실험을 맡는 AI pioneers 팀의 Models 탭에서 GPT 6.1 Sol 을 Optional → Enabled 로 바꿔, 엔터프라이즈 전체가 아니라 이 팀에만 열었습니다. 엔터프라이즈에서 정한 Enabled · Disabled 는 자물쇠로 고정돼 팀에서 바꿀 수 없습니다.
    - 같은 모델 관리를 **Model Policy API** 로 엔터프라이즈 · 조직 · 팀 단위에서 자동화할 수 있습니다.

    !!! supplement "세션 외 보충 · GitHub Changelog (2026-11-29 확인)"
        [Enterprise teams model policy targeting in public preview](https://github.blog/changelog/2026-07-31-enterprise-teams-model-policy-targeting-in-public-preview/) (2026-07-31) · [Copilot model policy API for enterprise, orgs, and teams](https://github.blog/changelog/2026-10-19-copilot-model-policy-api-for-enterprise-orgs-and-teams/) (2026-10-19)

        - Enterprise teams mode 를 켜면 모델 접근은 엔터프라이즈와 엔터프라이즈 팀에서 관리되고, **조직 수준의 모델 설정은 더 이상 적용되지 않습니다.** preview 동안에는 이전 설정으로 되돌릴 수 있고, 켜기 전에 팀과 Optional 모델 배정을 미리 준비할 수 있습니다.
        - Model Policy API 는 엔터프라이즈(`/enterprises/{enterprise}/copilot/model-policies`), 엔터프라이즈 팀, agent app, 조직 단위의 REST 엔드포인트를 제공합니다.

    ### 관리 ④ Fusion 후보 {#fusion-models}

    <figure markdown="span">
      ![Configure Copilot Fusion models 화면. Copilot Fusion 의 모델 mix 상한을 정하는 곳으로, 엔터프라이즈 모델 정책에서 꺼진 모델은 Fusion 에서도 켤 수 없고 사용자도 그 모델에 대한 권한이 있어야 한다는 설명, Models required for Copilot Fusion Max(필수 모델을 끄면 Fusion Max 를 쓸 수 없음) 안내, fallback 모델 안내, 그리고 Claude Opus 5.5 · Sonnet 5 · Sonnet 5.5 의 Copilot Fusion choice 가 Enabled 인 모델 목록](BRK290-humans-agents-game-plan-ai-governance-github-enterprise/fusion-models.jpg)
      <figcaption>▶ 영상 — Configure Copilot Fusion models</figcaption>
    </figure>

    - 관리자는 Fusion 이 어떤 모델에서 고르는지 보고, 모델을 **Fusion 에서만 빼고** 개발자의 model picker 에는 남겨 둘 수 있습니다. 엔터프라이즈 모델 정책에서 꺼진 모델은 Fusion 에서도 켤 수 없습니다.
    - 다만 켜 둔 모델이 많을수록 Fusion 이 작업에 맞는 모델을 더 잘 고른다고 권합니다.

    ### 관리 ⑤ Managed settings {#managed-settings}

    Managed settings 는 VS Code · Copilot CLI · Copilot app 같은 **클라이언트의 동작을 코드로 정하는 설정**입니다. 조직의 설정 저장소에 두고 Git 으로 버전 관리하며, 사용자가 Copilot 에 인증할 때 적용됩니다.

    <figure markdown="span">
      ![엔터프라이즈 AI Controls 의 Agents 페이지. 왼쪽 메뉴는 Agents · Copilot · MCP. Enterprise-provided configuration 의 Configuration source 로 fabrikam-ai-standards 조직의 .github-private 저장소가 선택돼 있고, Configuration summary 에 Plugins 1 enabled, Custom agents 0 enabled, Bypass permissions mode disabled, 아래에 Copilot settings validation 이 copilot/managed-settings.json 의 오류 1건을 보여 줌](BRK290-humans-agents-game-plan-ai-governance-github-enterprise/ai-controls-agents.jpg)
      <figcaption>▶ 영상 — AI Controls → Agents: managed settings 출처와 검증</figcaption>
    </figure>

    <figure markdown="span">
      ![데모 저장소의 copilot/managed-settings.json. teams 폴더에 팀별 JSON(ai-users, compat, devs, frontier 등)과 team-mappings.json 이 있고, 파일에는 model "fusion" · fusionTier "high", features 의 computerUse false, overridable 로 둔 sandbox(enabled · failIfUnavailable · allowBypass · sandboxMcpServers · sandboxLspServers), permissions(disableBypassPermissionsMode · disableAssistedPermissionsMode · defaultMode), enabledPlugins, extraKnownMarketplaces 가 설정돼 있음](BRK290-humans-agents-game-plan-ai-governance-github-enterprise/managed-settings-json.jpg)
      <figcaption>▶ 영상 — 데모의 managed-settings.json</figcaption>
    </figure>

    - **기본 모델**: 데모의 엔터프라이즈 기본 모델은 Fusion(High tier)입니다. 사용자가 GPT-6.1 Sol 로 바꿔 써도 새 세션을 열면 Fusion High 로 돌아갑니다. 이 키를 overridable 로 두고 팀 파일(`devs.json`)에서 unmanaged 로 정하면, 그 팀원은 되돌아가지 않습니다.
    - **우선순위**: 엔터프라이즈가 정한 값이 항상 이기고, 정하지 않은 값은 사용자 설정을 따릅니다. overridable 로 표시한 키만 엔터프라이즈 팀이 정할 수 있고, 여러 팀의 설정은 하나의 effective policy 로 합쳐집니다.
    - **Sandbox 요구**: 로컬 sandbox 를 요구할 수 있고, 이 설정도 overridable 이라 경험 많은 팀에는 완화해 줄 수 있습니다. sandbox 를 강제했는데 오래된 VS Code · Copilot CLI 를 쓰면, 최소 버전 강제로 그 클라이언트의 Copilot 접근이 막힙니다.
    - **Sandbox 도입 순서**: 한 엔터프라이즈 팀에서 `sandbox.enabled: true` 로 시작하되 bypass 는 허용합니다 → 실제 작업으로 폴더 · 네트워크 접근을 조정합니다 → OpenTelemetry 의 도구 결과와 sandbox 거부 · bypass 신호로 관찰합니다 → 잘 되면 다른 팀으로 넓히고 bypass 금지 여부를 정합니다.
    - **저장소로 운영**: 설정 저장소를 internal visibility 로 inner source 해, 사용자가 바꾸고 싶은 점을 pull request 로 올리고 PR 승인 · four-eyes 같은 절차로 관리하라고 권합니다.

    ### 관리 ⑥ 조직 팀 커스터마이징 · plugin · MCP {#plugins}

    <figure markdown="span">
      ![Enterprise trust. Team-curated capabilities 슬라이드. 엔터프라이즈는 위임한 커스터마이징의 틀이 되는 신뢰 경계를 정하고, 그 안에서 조직 팀(Team skills · Shared plugins · Marketplaces)이 카탈로그를 큐레이션. 01 일이 일어나는 곳에서 큐레이션, 02 출발점을 공유해 개발자마다 반복하던 설정을 줄임, 03 성공한 패턴이 시간이 지나 엔터프라이즈 표준 · 추천이 됨. 하단: 엔터프라이즈 팀은 모델 접근과 managed settings 를 특화하고, 조직 팀은 공유 클라이언트 커스터마이징을 큐레이션](BRK290-humans-agents-game-plan-ai-governance-github-enterprise/team-curated.jpg)
      <figcaption>▶ 영상 — Enterprise trust. Team-curated capabilities.</figcaption>
    </figure>

    - **배포 구조**: skill 은 plugin 에 담기고, plugin 은 marketplace 에서 설치됩니다. 엔터프라이즈는 managed settings 로 경계를 정합니다 — 쓸 marketplace(`extraKnownMarketplaces`), 자동으로 켤 plugin(`enabledPlugins`), 허용한 marketplace 밖은 막기(`strictKnownMarketplaces`). MCP 서버도 같은 경로로 배포하고 `allowedMcpServers` · `deniedMcpServers` 로 실행을 거르며, deny 가 allow 보다 우선합니다.
    - **조직 팀**: 그 경계 안에서 조직 팀이 팀용 plugin 을 고릅니다. 잘 쓰이는 팀 skill 은 사용 리포트에 드러나 엔터프라이즈 plugin 의 후보가 됩니다.
    - 조직 팀 커스터마이징은 세션 슬라이드에서 "Coming soon" 으로 소개됐습니다.

    !!! supplement "세션 외 보충 · GitHub Changelog (2026-11-29 확인)"
        [Customize GitHub Copilot for your team](https://github.blog/changelog/2026-11-18-customize-github-copilot-for-your-team/) (2026-11-18) · [Enterprise team specialization for managed settings](https://github.blog/changelog/2026-08-03-enterprise-team-specialization-for-managed-settings/) (2026-08-03)

        - 2026-11-18 Changelog 는 조직 팀의 team customizations 를 **GA** 로 안내합니다. 팀 maintainer 와 조직 owner 가 조직 팀의 Customize Copilot 탭에서 승인된 plugin 을 팀 기본값으로 고르면, 팀의 직속 멤버에게 VS Code · GitHub Copilot app · Copilot CLI 에서 기본으로 켜집니다. 하위 팀은 상속하지 않고, 엔터프라이즈 · 조직 정책이 팀 선택보다 우선합니다.
        - managed settings 의 팀 특화에서 `enabledPlugins` · `extraKnownMarketplaces` 는 더해지는 방식이라, 엔터프라이즈 기준은 어디서나 보장되고 팀은 필요한 것을 덧붙입니다.

    ### 관리 ⑦ 관찰 {#observability}

    에이전트 세션 데이터는 session streaming · API · OpenTelemetry 로 보고, agent session streaming 은 public preview 입니다. 데모에서는 아직 공개하지 않은 AI Controls 의 새 **Insights**(preview) 화면을 처음 보여 줬습니다.

    <figure markdown="span">
      ![AI Controls 의 Insights(Preview) 화면. 엔터프라이즈가 custom agent · skill · MCP 서버를 Copilot 에서 어떻게 쓰는지와 무엇을 늘리고 고치고 없앨지 보여 주는 곳으로, Sample data(예시 수치) 안내 아래 Skills 탭에 agent sessions 2,940, active users 128, repositories 87, pull requests opened 1,230, sessions using a skill 381, skills defined 6, Sessions by surface(Cloud agent 40%, CLI 32%, VS Code 26%, JetBrains 2%), Recommendations 의 Promote(api-review: 98% 완료지만 저장소 1곳 · 사용자 2명만 사용) 와 Struggling(dependency-audit: 39% 실패 · 시간 초과 · 취소)](BRK290-humans-agents-game-plan-ai-governance-github-enterprise/insights.jpg)
      <figcaption>▶ 영상 — AI Controls Insights (preview, 예시 데이터)</figcaption>
    </figure>

    - agent session, skill 을 쓴 세션, 열린 PR 수를 보고, **클라이언트(cloud agent · CLI · VS Code · JetBrains)별 비중**과 **skill 별 채택**을 나눠 봅니다. 화면의 수치는 예시 데이터입니다.
    - 이 데이터로 **policy recommendations** 로 넘어가려 합니다. 많이 쓰이는 것을 엔터프라이즈 전체로 넓히도록, managed settings 저장소에 pull request 를 추천해 주는 방향입니다.

    !!! supplement "세션 외 보충 · GitHub Changelog (2026-11-29 확인)"
        [Copilot agent session streaming is now in public preview](https://github.blog/changelog/2026-07-02-copilot-agent-session-streaming-is-now-in-public-preview/) (2026-07-02)

        - Enterprise Managed Users 를 쓰는 GitHub Enterprise Cloud 고객 대상입니다. 모든 Copilot 클라이언트의 세션 데이터(prompt · 응답 · 도구 호출)를 감사 로그 스트리밍으로 이벤트 수집기 · SIEM 에 보내거나, REST API 로 최근 48시간 분을 가져옵니다. Microsoft Purview 도 스트리밍 대상(public preview)으로 지원합니다.

=== "개발자라면"

    | 기능 | 쓰는 곳 | 영향을 주는 관리 설정 |
    |---|---|---|
    | [① Copilot Fusion · model picker](#fusion) | VS Code · Copilot CLI · GitHub Copilot app · JetBrains IDE | ② 모델 정책 · ③ 엔터프라이즈 팀이 연 모델 안에서, Fusion 은 ④ 후보 안에서 고릅니다. 새 세션의 기본값은 ⑤ |
    | [② 팀 plugin · skill](#team-plugins) | 지원되는 Copilot 클라이언트 | ⑥ 조직 팀이 고르고, ⑤ 가 허용 marketplace · MCP 의 경계를 정합니다. |
    | [③ 로컬 sandbox](#sandbox) | Copilot CLI · Copilot app · VS Code Agent Host sessions | ⑤ 로 요구하고 팀별 예외를 둡니다. |
    | [③ Cloud sandbox](#sandbox) | GitHub 호스팅 격리 Linux 환경 | ⑤ 의 sandbox 설정이 아니라, 작업을 원격 환경에서 실행하는 방식입니다. |
    | [④ Policy diagnostics](#policy-diagnostics) | VS Code (Copilot app · CLI 는 예정) | ⑤ 와 엔터프라이즈 팀 설정이 합쳐진 결과를 보여 줍니다. |

    ### 개발자 ① Copilot Fusion · model picker {#fusion}

    개발자는 model picker 에서 모델을 직접 고르거나, **Copilot Fusion** 에 맡깁니다. Fusion 은 작업마다 모델을 골라 조합하는 오케스트레이터로, 품질 · 속도 · 비용을 맞추면서 관리자가 연 모델 안에서만 동작합니다. 작업이 얼마나 복잡할지 미리 알기 어려울 때, 할 일만 입력하고 어떤 모델을 쓸지는 Fusion 에 맡기는 방식입니다.

    <figure markdown="span">
      ![GitHub Copilot benchmarks 페이지. Copilot agent harness 에서 DeepSWE 1.1 기준 resolution rate(세로축)와 작업당 평균 비용(USD, 가로축)을 모델별로 그린 그래프로, copilot-fusion 선이 claude-opus-5.5 · gpt-6-astra 등보다 위쪽에 있음. 오른쪽에 모델 · tier 별 순위와 비용. 슬라이드 문구: Resolves more tasks compared to Opus 5.5 High and GPT-6 Astra Medium at a lower average cost](BRK290-humans-agents-game-plan-ai-governance-github-enterprise/fusion-benchmark.jpg)
      <figcaption>▶ 영상 — GitHub Copilot benchmarks (DeepSWE 1.1)</figcaption>
    </figure>

    - 세션이 보여 준 GitHub Copilot benchmarks 페이지(Copilot agent harness 에서 DeepSWE 1.1 로 잰 resolution rate 와 작업당 평균 비용)에서 Fusion High 는 Opus 5.5 High · GPT-6 Astra Medium 보다 더 많은 작업을 해결하면서 작업당 평균 비용은 낮았습니다.
    - VS Code, Copilot CLI, GitHub Copilot app, JetBrains IDE 에서 쓸 수 있습니다.

    !!! supplement "세션 외 보충 · GitHub Changelog (2026-11-29 확인)"
        [Route and orchestrate models with GitHub Copilot Fusion](https://github.blog/changelog/2026-10-28-route-and-orchestrate-models-with-github-copilot-fusion/) (2026-10-28) · [GitHub Copilot Fusion updates](https://github.blog/changelog/2026-11-17-github-copilot-fusion-updates-more-availability-benchmarks-and-models/) (2026-11-17)

        - Copilot Fusion 은 GA 이고, 2026-11-17 업데이트로 github.com · Visual Studio · GitHub Mobile(beta)에서도 고를 수 있습니다.

    ### 개발자 ② 팀 plugin · skill {#team-plugins}

    팀에 배정된 plugin 은 팀원이 따로 설치하지 않아도 켜져 있습니다. 데모에서는 "first responder" plugin 을 팀에 배정하자, 그 팀원이 작업을 시작할 때 해당 skill 들이 로드됐습니다. 세션은 on-call 주간처럼 일이 바뀔 때 필요한 plugin · skill 을 그때만 켜고, 끝나면 내리는 쓰임을 예로 듭니다.

    ### 개발자 ③ Sandbox {#sandbox}

    <figure markdown="span">
      ![Constrain locally. Run remotely. 슬라이드. Local / Available now — Contain work on your machine: 파일 · 네트워크 · 자격 증명 · 시스템 접근을 제한하고 read-only · writable · denied 폴더를 조정, managed settings 로 sandbox 를 요구하고 팀별 예외를 관리, 지원: Copilot CLI · Copilot app · VS Code Agent Host sessions(OS 전제 조건과 강제 기능은 다름). Universe GA — Move work off your laptop: GitHub 가 호스팅하는 격리된 Linux 환경에서 실행, 빠르게 시작하고 상태를 보존해 세션 · 기기를 넘어 이어서 작업. 하단: managed sandbox 설정은 로컬 격리를, cloud sandbox 는 원격 실행을 맡음](BRK290-humans-agents-game-plan-ai-governance-github-enterprise/sandboxes.jpg)
      <figcaption>▶ 영상 — Constrain locally. Run remotely.</figcaption>
    </figure>

    - **로컬 sandbox**: 에이전트가 개발자 기기에서 일하되 파일 · 네트워크 · 자격 증명 · 시스템 접근이 제한됩니다. bypass 가 허용된 경우, 막혔을 때 개발자가 명시적으로 빠져나올 수 있습니다.
    - **Cloud sandbox**: 작업을 노트북 밖, GitHub 가 호스팅하는 격리된 Linux 환경으로 옮겨 실행합니다. 상태를 보존해 세션 · 기기를 넘어 이어서 작업합니다.

    ### 개발자 ④ Policy diagnostics {#policy-diagnostics}

    여러 엔터프라이즈 팀에 속하면 설정이 어디서 왔는지 헷갈릴 수 있습니다. 클라이언트에서 policy diagnostics(데모는 VS Code)를 실행하면 나에게 적용된 plugin · Fusion · 기본 모델 · tier 를 하나의 effective policy 로 볼 수 있습니다. Copilot app · Copilot CLI 에는 세션 시점 기준으로 몇 주 안에 들어올 예정이었습니다.

### 로드맵 {#roadmap}

<figure markdown="span">
  ![Beyond Universe — Connect cost, context, and control 슬라이드. 다음 초점은 설정을 더 늘리는 것이 아니라 정보에 기반한 관리. 01 FinOps(팀 단위 모델 mix · 예산 위임, 예산 한도에서 최소 기능 보장), 02 A365 integration(GitHub 가 Agent 365 admin center 로, agent observability public preview 부터, Ignite 2026 출시), 03 Observability(클라이언트 텔레메트리와 플랫폼 맥락을 합쳐 패턴을 찾고 더 나은 정책을 추천). 각주: 로드맵 방향이며 순서와 날짜는 바뀔 수 있음](BRK290-humans-agents-game-plan-ai-governance-github-enterprise/cost-context-control.jpg)
  <figcaption>▶ 영상 — Connect cost, context, and control.</figcaption>
</figure>

- **FinOps**: 팀 단위로 모델 mix 와 예산을 위임하고, 예산이 바닥나거나 AI credit 을 다 쓰면 비교적 저렴한 모델로 넘어가 최소한의 Copilot 은 계속 쓰게 하는 기능을 만들고 있습니다.
- **Agent 365 연동**: GitHub 가 Agent 365 admin center 에 들어갑니다. agent session streaming 과 같은 파이프라인으로 데이터가 올라가므로, Azure 관리자와도 같은 데이터를 공유할 수 있습니다.
- **Policy recommendations**: 예를 들어 기본 모델에서 자주 바꾸는 사용자가 많으면, 그 사용자들의 기본 모델을 바꾸라고 추천합니다. 문제가 생겼을 때 관리자에게 연락할 URL 을 클라이언트에 보여 주는 기능도 함께 계획하고 있습니다.

<figure markdown="span">
  ![Roadmap at a glance 슬라이드. Recently(managed settings, enterprise-team specialization, default model + global model policy, session streaming + OpenTelemetry, managed setting json validation, sandbox 최소 버전 강제), Universe and Ignite(Fusion model management, Agent 365 integration, organization-team customization, Model Policy API, default-on features and clients, assisted permissions 용 managed settings), Next priorities(provider · family · data-classification policy, Fusion-only models, budget-aware model fallback, 모델 mix · 지출 통제 위임, 클라이언트 설정 문제 해결, policy recommendations, soft-enabled · 추천 plugin, Copilot policy APIs)](BRK290-humans-agents-game-plan-ai-governance-github-enterprise/roadmap.jpg)
  <figcaption>▶ 영상 — The foundation. The lineup. The next horizon.</figcaption>
</figure>

- 다음 우선순위 중 **Fusion-only models** 는 사용자의 model picker 에 없는 고성능 모델을 Fusion 만 쓰게 해, 복잡한 작업에서만 그 모델이 쓰이도록 하는 방향입니다. **soft-enabled plugin** 은 자동으로 켜지되 사용자가 끌 수 있는 plugin 입니다.

!!! supplement "세션 외 보충 · GitHub Changelog (2026-11-29 확인)"
    [Monitor GitHub Copilot activity through Microsoft Agent 365](https://github.blog/changelog/2026-11-17-monitor-github-copilot-activity-through-microsoft-agent-365/) (2026-11-17)

    - Enterprise Managed Users 를 쓰는 GitHub Enterprise Cloud 고객은 cloud agent · Copilot CLI · VS Code · Visual Studio · JetBrains · Eclipse 의 Copilot 활동(세션의 prompt · 응답 · 도구 호출, 사용 추세)을 Agent 365 로 보내 보고, Purview · Defender 에서 위험 정보를 함께 확인합니다.

## Why it matters

세션은 세 가지 목표를 내세웁니다 — **Delegate**(에이전트를 부리는 개발자도 이제 관리자이므로 결정을 팀 가까이로), **Enable**(신뢰한 만큼 더 열어 주기), **Simplify**(클릭 대신 API 와 자동화로). 그래서 권하는 순서도 기능 · 모델 정책과 managed settings 로 엔터프라이즈 기준을 단순하게 잡고, 엔터프라이즈 팀으로 먼저 실험하고, 관찰한 결과가 좋으면 엔터프라이즈 전체로 넓히는 것입니다.

## Resources

- 🎥 Session: https://ignite.microsoft.com/en-US/sessions/BRK290
- ▶️ Video: https://medius.microsoft.com/Embed/video-nc/59c48509-8738-4035-bee9-d8651bb5cb4e
- 📑 Slides: https://medius.microsoft.com/video/asset/PPT/59c48509-8738-4035-bee9-d8651bb5cb4e

## Related sessions

세션이 이어서 볼 것으로 소개한 세션입니다.

- [BRK271 — Manage GitHub Copilot spending and understand team adoption](https://ignite.microsoft.com/en-US/sessions/BRK271)
- [BRK268 — Build as a team with GitHub Copilot tailored to your workflow](https://ignite.microsoft.com/en-US/sessions/BRK268)
- [BRK273 — Bring GitHub Copilot where you work](https://ignite.microsoft.com/en-US/sessions/BRK273)
