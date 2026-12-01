# 설계 메모 — 숫자로 보는 Ignite 2026 (2026-12-01)

## 목표

- 사이트에 행사의 생동감을 더한다. 현장 사진은 공개 재사용 조건이 확인되지 않아 쓰지 않고(아래 "검토한 대안"), **카탈로그 숫자를 그래프로** 보여 준다.
- 별도 페이지 하나. 글자 · 원의 크기가 개수에 비례하는 버블로 "무슨 이야기가 많았나" 를 한눈에 보여 준다.
- 숫자는 손으로 적지 않는다. 브라우저가 카탈로그 탐색기와 같은 데이터에서 직접 센다.

## 검토한 대안

| 안 | 판단 |
|---|---|
| 현장 사진 띠 (뉴스 허브 키노트 사진 · Tech Community Recap 사진) | 제외. [Use of Microsoft copyrighted content](https://www.microsoft.com/en-us/legal/intellectualproperty/copyright/permissions) 는 News Center 이미지를 "editorial purposes only by the press and/or industry analysts" 로 한정하고, [Terms of Use](https://www.microsoft.com/en-us/legal/terms-of-use) 는 명시 허가 없는 이미지 복제를 막는다. 일반 참가자 · 고객사 임원 얼굴도 포함 (2026-12-01 확인) |
| 홈에 숫자 블록 (`gen:` 블록) | 그래프로 보여 주려는 요구에 맞춰 별도 페이지로 변경 |
| 빌드 때 SVG 를 그려 두기 | 유지 비용은 가장 적지만 애니메이션이 없음 → 브라우저에서 그리기로 결정 |
| 숫자용 작은 JSON (gzip 약 33 KB) | 생성물이 하나 늘어 `--check` · 지침의 생성물 목록을 늘려야 함 → 카탈로그 JSON 재사용 (gzip 약 310 KB, 카탈로그를 먼저 본 사용자는 캐시) |

## 무엇을 보여 주나

페이지 `docs/numbers.md` — "숫자로 보는 Ignite 2026". 상단 메뉴 "세션 카탈로그" 와 "사이트 안내" 사이에 "숫자로 보기", 홈 인용문 아래에 링크 한 줄.

| 그래프 | 모양 | 세는 법 | 누르면 |
|---|---|---|---|
| 제목에 많이 나온 단어 | 뭉친 버블 + 종류별 색 | 아래 "키워드 규칙". 상위 30개 | 링크 없음 (카탈로그 검색은 초록 · 발표자까지 찾아 개수가 다름) |
| 토픽 | 뭉친 버블, 개수 구간별 색 | 카탈로그 `topics` 그대로. 토픽이 둘인 세션은 양쪽에 셈 | 카탈로그 `?topic=` 필터 |
| 세션 형식 | 가로 막대 | 카탈로그 `type` 그대로 | 카탈로그 `?type=` 필터 |
| 산업 | 가로 막대 | 산업 태그가 붙은 세션만, "산업 태그가 붙은 세션 N개 기준" 표기 | 링크 없음 (카탈로그에 산업 필터 없음) |

- 대상은 카탈로그 전체 세션(현장 전용 포함). 행사 규모를 보여 주는 페이지이기 때문이다. 출처 줄에 "공식 세션 카탈로그 스냅샷 기준" 과 카탈로그 페이지 링크를 둔다. 카탈로그 페이지처럼 수집 날짜는 표시하지 않는다(날짜를 내보내려면 생성물이 늘어남).

### 키워드 규칙

1. 제목에서 `(Overflow Viewing)` 같은 괄호 꼬리를 떼고, 같은 제목은 한 번만 센다.
2. 한 제목 안에서 같은 단어는 한 번만 센다.
3. 기능어(a, the, with …)와 `microsoft` 는 뺀다.
4. 단복수만 다른 단어는 작은 대응표로 합친다(예: agents → agent). 표기는 더 많이 나온 쪽.
5. 색: AI · 에이전트 계열, 제품 이름은 코드 안의 짧은 목록으로 가리고, 나머지는 중립색.

## 그리기

- vanilla JS, 라이브러리 없음. SVG 를 페이지 안에 직접 그려 사이트 CSS 변수로 색을 준다(다크 모드 자동).
- 버블 배치: 큰 원부터 나선을 따라 겹치지 않는 첫 자리에 둔다. 시드 고정 → 새로고침해도 같은 모양. 컨테이너가 좁으면 덜 납작한 비율로 다시 배치(폭 구간이 바뀔 때만).
- 움직임: 화면에 들어올 때 버블은 큰 것부터 차례로 커지고, 막대는 왼쪽에서 자란다. hover 시 강조 + 이름 · 개수 툴팁(`<title>`). `prefers-reduced-motion: reduce` 면 바로 표시.
- 접근성: 그래프마다 `<details>` "표로 보기" 에 같은 숫자의 표. SVG 에 `role="img"` · `aria-label`.
- 실패: 데이터를 못 받으면 "카탈로그를 불러오지 못했습니다" + 카탈로그 링크. JS 가 꺼져 있으면 `<noscript>` 로 같은 안내.

## 파일

| 파일 | 변경 |
|---|---|
| `docs/numbers.md` | 새 페이지 — 제목, 한 줄 설명, 그래프 자리 4개(`markdown="0"`), 출처 줄 |
| `docs/javascripts/numbers.js` | 세기 · 배치는 순수 함수, `module.exports` 로 내보냄(`chat-agent.js` 방식). 그리기는 `document$.subscribe` 로 instant navigation 대응 |
| `docs/stylesheets/numbers.css` | 페이지 스타일 |
| `mkdocs.yml` | `extra_css` · `extra_javascript` 에 각 1줄. theme · plugins · markdown_extensions 는 그대로 |
| `tools/build_pages.py` | `explorer_json` 에 산업 필드 `"i"`, nav 에 "숫자로 보기" |
| `docs/index.md` | 인용문 아래 링크 한 줄 |
| `docs/site.md` | CSS · JS 개수 갱신 |
| `tests/numbers.test.mjs` | 동작만: 제목 중복 제거, 제목당 한 번, 기능어 제외, 단복수 합치기, 배치한 원끼리 겹치지 않음. 숫자 고정값 비교 없음 |

## 확인

- `python3 tools/build_pages.py && python3 tools/validate.py && python3 tools/build_pages.py --check && mkdocs build --strict`
- `node --test "tests/*.test.mjs"`, `python3 -m pytest -q tests`
- `mkdocs serve` 에서 홈 → 숫자로 보기 instant 이동, 다크 모드, 모바일 폭
