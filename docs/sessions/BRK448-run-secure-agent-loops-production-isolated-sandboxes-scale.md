---
session_code: "BRK448"
title: "Run secure agent loops in production with isolated sandboxes at scale"
session_type: "Breakout"
topics: ["Cloud & AI"]
catalog_tags: []
level: 200
speakers: ["Devanshi Joshi", "Jan Kalis", "Christian Flasshoff", "Jeffrey Quesnelle"]
session_url: "https://ignite.microsoft.com/en-US/sessions/BRK448"
video_url: "https://medius.microsoft.com/Embed/video-nc/d8734a1a-bcf5-4871-ab79-ddfed898b641"
source_basis: ["catalog", "transcript", "slides"]
description: "Azure Container Apps Sandboxes에서 코드 실행을 격리하고, 스냅샷으로 작업을 재개하며, 샌드박스 밖에서 네트워크와 자격 증명을 제어하는 방식을 소개합니다."
tags: []
status: "review"
last_updated: 2026-12-10
---

# [BRK448] Run secure agent loops in production with isolated sandboxes at scale

<!-- 범위: 고객·아키텍트 관점의 샌드박스 격리, 상태 보존, 네트워크 경계와 현장 사례 / 제외: 세션 외 보충, 공격 재현 절차 / 구성: 설계 판단, 고객 사례, 데모와 운영 한계 -->

`Breakout` · `L200` · Cloud & AI · 45 min · Speakers: Devanshi Joshi, Jan Kalis, Christian Flasshoff, Jeffrey Quesnelle
{ .dg-factsheet }

## TL;DR

> Azure Container Apps Sandboxes는 에이전트 코드 실행을 하드웨어 격리 microVM에 넣습니다. 운영 데모에서는 스냅샷에서 실행 중이던 작업을 이어 가고, 샌드박스 밖의 프록시에서 외부 연결과 인증 정보를 제어했습니다.

<figure markdown="span">
  ![샌드박스 그룹의 실행 인스턴스와 공유 리소스, 샌드박스 밖의 인바운드·아웃바운드 프록시를 보여 줍니다.](BRK448-run-secure-agent-loops-production-isolated-sandboxes-scale/sandbox-network.jpg)
  <figcaption>슬라이드 #21 — Anatomy of a sandbox on Azure</figcaption>
</figure>

## Why it matters

에이전트가 파일을 분석하거나 사내 API를 호출해야 한다면 실행을 막는 것만으로는 업무를 해결할 수 없습니다. 실행 코드는 별도 커널에 두고, 연결 가능한 대상과 그 대상에서 허용할 권한은 따로 정해야 합니다. 네트워크에서 특정 서비스에 연결할 수 있다고 해서 그 서비스의 데이터 변경까지 허용할 필요는 없습니다.

## Customer scenarios

### Nous Research · Hermes Enterprise

Hermes는 반복 업무에서 스킬을 만들거나 수정합니다. 개인 작업에서 얻은 스킬에는 그 사람에게만 필요한 정보도 들어갈 수 있어, 팀에 배포할 스킬은 검토·평가하고 출처를 기록합니다. ID·정책, 모델·도구 선택, 스킬 배포와 스케줄 관리는 Nous Research의 Hermes Enterprise가 맡고, 상태를 가진 런타임과 워커·도구는 ACA microVM 안에서 실행합니다.

### Cognite · 정유 설비 도면 분석

<figure markdown="span">
  ![Cognite Atlas AI 하네스에 샌드박스 컴퓨터를 추가한 구성을 보여 줍니다.](BRK448-run-secure-agent-loops-production-isolated-sandboxes-scale/atlas-sandbox.jpg)
  <figcaption>슬라이드 #35 — Agent Architecture with Sandboxes</figcaption>
</figure>

Cognite Data Fusion은 서로 다른 시스템에 있는 설비 정보와 도면을 지식 그래프로 연결합니다. 열교환기 정비 데모에서 Atlas AI는 배관계장도(P&ID)를 찾아 엔지니어에게 맞는 문서인지 확인받았습니다. 이후 샌드박스에서 파일 분석 코드를 실행하고 지식 그래프의 정보를 더해, 정비 전 분리 범위를 표시한 도면과 검토용 계획을 만들었습니다.

Cognite는 분석 코드에 별도 커널을, 데이터 접근에 아웃바운드 정책과 사설 연결을 적용했습니다. 샌드박스가 격리하는 것은 분석 코드의 실행입니다. 계획의 타당성을 판단하고 현장에서 작업하는 책임은 엔지니어에게 남습니다.

## Session summary

Azure Container Apps Sandboxes는 세션에서 **GA**로 소개됐습니다(슬라이드 #8).

작업에 필요한 소프트웨어는 부팅용 디스크 이미지에 넣습니다. 실행을 중지했다 이어 갈 때는 메모리와 디스크를 담은 스냅샷을 씁니다. 실행 인스턴스를 삭제한 뒤에도 써야 할 에이전트 메모리는 데이터 볼륨이나 Blob Storage처럼 인스턴스 수명과 분리된 저장소에 둡니다.

**Secretless**는 인증을 생략한다는 뜻이 아닙니다. 프록시가 외부 요청에 자격 증명을 적용하므로 샌드박스 안의 코드에 비밀을 두지 않아도 됩니다.

## Demo highlights

| 패턴 | 시연에서 확인한 동작 |
|---|---|
| 실행 환경 만들기 | Azure Portal에서 기존 Sandbox Group에 Python 기본 이미지와 크기를 선택해 인스턴스를 만들었습니다. CLI와 VS Code에서도 각각 생성했고, VS Code 원격 셸에서 Ubuntu 실행을 확인했습니다. |
| 중지한 작업 재개 | 오케스트레이터가 카운터 샌드박스 25개를 띄우자 그룹에 오케스트레이터를 포함해 26개가 표시됐습니다. 중지 시 만든 스냅샷에서 다시 시작하자 카운터는 멈춘 지점부터 이어졌습니다. |
| 외부 연결과 인증 분리 | 아웃바운드 정책을 전체 차단으로 두고 명시적으로 허용한 연결이 통과하는 것을 확인했습니다. 테스트 서버에서는 샌드박스 밖의 프록시가 적용한 인증 정보를 확인했습니다. |
| 커넥터를 통한 조회 | GitHub Copilot이 미리 인증한 Work IQ 캘린더 커넥터로 발표자의 Ignite 주간 일정을 요약했습니다. 이벤트로 샌드박스를 깨우는 구성은 별도로 설명했으며, 일정 조회 결과는 이벤트 실행을 검증한 것이 아닙니다. |

## Caveats & open questions

- 카운터의 재개는 샌드박스 안 실행 상태가 복원됐다는 뜻입니다. 중지 전에 외부 API에 보낸 요청이나 데이터베이스 쓰기가 재시도와 겹치면 애플리케이션은 어떻게 중복을 막을까요?
- 유휴 컴퓨트가 해제되더라도 보존할 스냅샷과 볼륨은 남습니다. 적용 전 워크로드의 재개 시간과 보존 비용을 따로 확인해야 합니다.

## Resources

- [세션 페이지](https://ignite.microsoft.com/en-US/sessions/BRK448)
- [온디맨드 영상](https://medius.microsoft.com/Embed/video-nc/d8734a1a-bcf5-4871-ab79-ddfed898b641)
- [공식 슬라이드](https://medius.microsoft.com/video/asset/PPT/d8734a1a-bcf5-4871-ab79-ddfed898b641)
- [공식 트랜스크립트](https://medius.microsoft.com/video/asset/Transcript/d8734a1a-bcf5-4871-ab79-ddfed898b641)
