---
name: ignite-note-review
description: Reviews pull requests in the Ignite 2026 session-notes repository against its sourcing and writing rules. Checks session-source evidence, supplement blocks, number interpretation, unsupported claims, GA/Preview status, image captions and leaks, diagram direction, duplication, generated files, and conflicts between authoring guides. Use when reviewing a PR that changes docs/sessions/*.md, note images or SVGs, the home page stories in docs/index.md, .github/copilot-instructions.md, AGENTS.md, .github/skills/**, docs/sessions/_TEMPLATE.md, tools/**, or tests/**.
---

# Ignite 노트 PR 리뷰

기준 문서는 `.github/copilot-instructions.md` 입니다. 이 skill 은 그 규칙 가운데 리뷰에서 자주 놓치는 것만 모았습니다.

## 용어

- **세션 원문**: 그 세션의 영상 · 트랜스크립트 · 슬라이드. 노트 본문의 유일한 근거입니다.
- **supplement 블록**: `!!! supplement "세션 외 보충 · <출처>"`. Microsoft Learn · 공식 블로그 · 제품 조회에서 온 **글**(사실 · 수치 · 상태)은 이 안에만 둡니다. 공식 블로그 · Microsoft Learn **이미지**는 출처 캡션(문서 링크, Learn 은 확인 일자)이 있으면 본문 어디든 둘 수 있습니다.

## 리뷰 workflow

아래 체크리스트를 복사해 진행합니다. 변경된 파일에 해당하는 항목만 봅니다.

```
노트 PR (docs/sessions/<CODE>-*.md)
- [ ] 1. 근거: 본문 주장이 세션 원문에서 왔는가 (초록 · aiDescription · 다른 이벤트 · 제3자 출처 아님)   [high]
- [ ] 2. supplement: 세션 밖 정보가 supplement 블록 안에 있는가. 현재 제공 상태 · 문서 · 제품 조회(T4)는 확인 일자가 있는가 (T3 발표 인용은 게시일 · 링크로 충분) [high]
- [ ] 3. 수치: 세션 수치 그대로, 조건과 함께 썼는가. 수치가 보여 주는 범위를 넘는 일반화는 없는가        [medium]
- [ ] 4. 단정: 근거 없는 원인 · 결론이 없는가. 출처끼리 다를 때 한쪽으로 단정하지 않았는가              [medium]
- [ ] 5. 상태: GA / Preview 가 세션 또는 supplement 로 확인되는가. 상태가 다른 기능을 한 행에 묶지 않았는가 [medium]
- [ ] 6. 순서: 승인 → 실행 같은 흐름이 거꾸로 읽히지 않는가. SVG 화살표가 <desc> · alt · 본문과 같은가   [medium]
- [ ] 7. 이미지: <figure> + 출처 <figcaption> 이 있는가. ID · 이메일 · 토큰 · 내부 URL 이 보이지 않는가   [medium / 노출은 high]
- [ ] 8. 공개 범위: 고객은 세션이 공개 소개한 조직명만 썼는가                                           [high]
- [ ] 9. 중복: 같은 사실을 여러 섹션에 반복하거나 그림을 글로 다시 설명하지 않았는가                     [low]
- [ ] 10. 생성물: docs/llms*.txt · docs/sessions/index.md · notes.json 을 손으로 고치지 않고 재생성했는가 [medium]
- [ ] 11. 고객 사례 노트(tags: customer-story): 노트의 중심이 그 고객 이야기인가. PoC 목표 · 시장 평균을 고객의 결과로 쓰지 않았는가 [medium]

홈 변경 (docs/index.md 의 "세션에서 나온 이야기")
- [ ] H. 이야기의 내용 · 수치가 연결한 노트에 그대로 있는가. 영역당 3~4개를 넘지 않는가 (넘으면 바꿔 넣기)      [medium]

지침 PR (copilot-instructions.md · AGENTS.md · .github/skills/** · _TEMPLATE.md)
- [ ] A. 새 규칙이 같은 문서의 다른 규칙과 충돌하지 않는가                                              [medium]
- [ ] B. 네 문서가 같은 기준을 말하는가 (한 곳만 바뀌지 않았는가)                                        [medium]
- [ ] C. 템플릿이 요구하는 값을 작성자가 항상 채울 수 있는가 (상태 미언급, 링크가 없을 때의 대안 등)       [low]

도구 · 테스트 PR (tools/** · tests/**)
- [ ] T. 테스트가 문서 · 생성물의 문구 · 마크업을 고정 문자열과 비교하지 않는가 (동작, 또는 실제 데이터의 불변식만) [low]
```

항목별 틀린 예 · 맞는 예는 [examples.md](examples.md) 를 봅니다.

## 코멘트 형식

지적 하나에 코멘트 하나. 심각도, 무엇이 문제인지, 고칠 방향을 짧게 씁니다.

```
[severity] <문제 한 줄>. <왜 문제인지 — 어떤 규칙 · 근거와 어긋나는지>. <고칠 방향 또는 바꿔 쓸 문장 예시>.
```

노트를 고치라고 할 때 생성물(`docs/llms-full.txt` 등)이 같은 문장을 담고 있으면 `python tools/build_pages.py` 로 재생성하라고 함께 적습니다.

## 지적하지 않는 것

- 발표 항목 표에 `근거` 열이 없는 것 — 의도된 규칙입니다. 링크는 더 알아보기용이고, 공식 링크가 없는 항목에만 `(영상 MM:SS)` 또는 `(슬라이드 #N)` 를 남깁니다. Keynote 노트도 같습니다 — 상태 콜아웃에 제품 이름만 있고 발화 인용이 없는 것, `TL;DR` 이 의제 설명 대신 핵심 발표로 시작하는 것은 의도된 구성입니다.
- bullet 마다 `(영상 MM:SS)` 가 없는 것, 이미지 캡션이 `▶ 영상 — …` 처럼 시점 없이 출처만 적은 것 — 의도된 규칙입니다.
- 노트 맨 위 의도 주석이 "세션 내용만" 이면 Learn · 블로그로 확인한 `supplement` 블록이 없는 것, 상태를 세션 표현("Announcing", "Coming soon")대로 적은 것 — 의도된 규칙입니다.
- 제품 · 기능 이름을 영어로 둔 것, 합니다체 문체 취향.
- 노트 PR 이 홈(`docs/index.md`)에 이야기를 올리지 않은 것 — 올리지 않는 것이 기본입니다.
