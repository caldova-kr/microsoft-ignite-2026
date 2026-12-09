# Agent instructions

이 저장소의 규약은 [`.github/copilot-instructions.md`](.github/copilot-instructions.md) 하나가 기준입니다. 작업 전에 반드시 읽으세요.

요약:

- Microsoft Ignite 2026 **세션 원문(영상·트랜스크립트·슬라이드)** 으로 추적 가능한 내용만 쓴다. 초록·카탈로그 AI 요약·사전 지식·다른 이벤트(Build 2026 등)는 근거가 아니다.
- 기여 흐름은 `CONTRIBUTING.md`: 공유할 세션 → 이슈(`[CODE] 제목`, label `session`), 정리 → assignee 를 자신으로 지정해 점유한 뒤에만, PR 은 `Closes #N`. 다른 사람이 점유한 세션은 작업하지 않는다.
- **본문을 쓰기 전에 기여자에게 정리 의도를 먼저 묻는다** — 관점·독자, 중점 발표·사례, 제외 범위, 형식·깊이, 추가 자료. 답이 없으면 이슈의 "공유 포인트" 를 쓰고 가정한 의도를 PR 에 밝힌다. 정한 의도는 노트 맨 위 주석과 PR 본문에 남긴다. autopilot(자율) 모드로 시작했다면 먼저 interactive 모드로 바꾸자고 제안하고, 가정으로 쓴 초안은 커밋 · PR 전에 의도를 다시 묻는다 (instructions 3장 "작성 전 의도 확인").
- 이미지: 핵심 장면만. 공식 슬라이드가 공개돼 있으면 `tools/capture_slide.py`(슬라이드 내보내기)를 먼저 쓰고, 없으면 `tools/capture_frame.py` 영상 캡처나 Ignite 2026 공식 블로그 · Microsoft Learn 이미지(`tools/fetch_image.py`, 캡션에 문서 링크)로. 모든 이미지는 `<figure>` + 짧은 출처 `<figcaption>`. 이미지를 글로 설명하지 않고, 더 알고 싶은 사람에게는 공식 소개 블로그 링크를 건다. 기여자가 Microsoft 직원이라 허용되는 규칙.
- 문체: 주변에 공유하는 **참관 후기**(합니다체). 발표 내용 + "그래서 무엇이 달라지나" 를 함께 쓰고, bullet 마다 `(transcript: …)`·`(영상 MM:SS)` 를 달지 않는다. 발표 항목 표에는 슬라이드 번호 같은 근거 열 대신 `설명` 열을 두고 항목 이름은 공식 발표 글 → Learn 문서 순으로 연결하고, 둘 다 없으면 설명 끝에 세션 원문 위치(`(영상 MM:SS)` · `(슬라이드 #N)`)를 남긴다. 설명 · 상태는 세션 원문으로 확인한 것만 쓰고, 링크는 근거가 아니라 더 알아보기용 참고 자료다. 이미지 · 다이어그램을 글로 다시 설명하지 않고, Learn 과 블로그가 다르게 말하면 어느 쪽으로도 단정하지 않는다.
- **노트는 세션 중계가 아니라 정리다** — 옮겨 적지 않고 필요한 정보만 추린다. 현재 제공 상태는 기여자가 원하면(의도 확인 때 묻는다) Microsoft Learn · 공식 블로그 같은 세션 밖 출처로 확인해 `supplement` 블록 안에 확인 일자와 함께 덧붙인다(세션 원문 규칙의 예외는 이 블록뿐). 상태는 세션이 말한 표현 그대로("Announcing", "Coming soon" 등) 쓰고, 다루지 않은 주제는 세션 영상으로 안내하며, 작성자 판단을 별도 bullet 으로 세우지 않는다. 세부 규칙은 instructions 7장 "세션 중계가 아니라 정리".
- Keynote 등 발표 중심 노트: `TL;DR` 에 꼭 전할 핵심 발표 서너 가지(의제는 한두 문장과 대표 이미지로만) + 키노트 영상·Book of News 링크 → `Top highlights` 는 의제를 빠뜨리지 않고 제품 소개만(의미 포함, `Why it matters` 생략 가능, 이미지는 구조 · 수치가 보이는 장면, 항목 끝에 관련 세션 노트 링크) → `Customer scenarios` 에 고객·현장 사례 분리(근거는 키노트 영상 + Microsoft 공식 블로그, 화면에 나온 SNS 원문은 링크하지 않음) → 세션이 GA / Preview 라고 말한 제품에 제품 이름만 적은 콜아웃(다른 표현은 그대로, 없으면 적지 않음), `Key announcements` 는 GA · Preview 표만(한 제품은 한 행, 근거 열·상태 미언급 표·Caveats 생략) → 제품별 공식 소개 글 링크 → 노트가 있는 세션은 `Related sessions`. 자세한 내용은 instructions 6장 "Keynote · 발표 중심 노트의 구성".
- 기능 흐름 중심 Breakout: `Session summary` 에 흐름 SVG + `항목 | 상태 | 설명` 표 하나로 정리하고 `Key announcements` 는 따로 두지 않는다. `Customer scenarios` 는 누구인지(Microsoft 제품이 아니면 밝힘) → 솔루션 → 문제 → 적용 → 결과 순서로. 자세한 내용은 instructions 6장 "Breakout · 기능 흐름 중심 노트의 구성".
- 고객 사례 노트(노트의 중심이 한 고객의 이야기 — 세션 전체이거나 기여자가 떼어 정리한 사례): `tags` 에 `customer-story` 를 넣으면 nav 의 "고객 사례" 그룹으로 모인다. `Customer scenarios` 를 중심으로 쓰고, 수치는 고객 실측 · PoC 목표 · 시장 평균을 세션이 밝힌 대로 구분한다. instructions 6장 "고객 사례 노트의 구성".
- PR 리뷰 기준은 `.github/skills/ignite-note-review/SKILL.md` 에 모았다(Copilot code review 가 repo 의 skill 로 읽음). 지침을 바꾸면 이 체크리스트도 같은 기준으로 맞춘다.
- 세션 메타데이터는 `catalog/sessions.json` 이 정답이며, 노트는 `python tools/new_session.py <CODE>` 로 만든다.
- 생성물(`catalog/SESSIONS.md`, `docs/catalog/sessions.json`, `docs/sessions/index.md`, `docs/sessions/notes.json`, `docs/llms.txt`, `docs/llms-full.txt`, `gen:` 블록)은 직접 고치지 않고 `python tools/build_pages.py` 로 갱신한다.
- 노트를 다 쓰면 홈(`docs/index.md`)의 영역별 "세션에서 나온 이야기" 에 올릴 만한 장면 · 수치가 있는지 한 번 본다. 올리지 않는 것이 기본이고, 올릴 때는 제목 + 한두 문장 + 노트 링크로 노트에 있는 내용만 쓰며 영역마다 3~4개를 넘기지 않는다(넘으면 바꿔 넣는다). 에이전트는 후보를 기여자에게 먼저 보여 준다 (instructions 3장 "홈에 올릴지 검토").
- 테스트(`tests/`)는 최소로: 문서 · 생성물의 문구 · 마크업을 고정 문자열과 비교하는 테스트는 쓰지 않는다. CI 가 실제 데이터로 잡지 못하는 동작(검증 규칙의 통과 · 거부, 외부 입력 파싱, 분기)에만 두고, 생성물은 실제 데이터에 대한 불변식으로 확인한다 (instructions 8장 "테스트").
- 끝나면 `python tools/validate.py && python tools/build_pages.py --check && mkdocs build --strict`.
