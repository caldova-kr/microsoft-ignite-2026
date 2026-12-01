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
| 라이브러리 없이 직접 배치 (나선 배치) | 사이트 관례(모든 JS 가 의존성 없음)에는 맞지만 원 사이가 성기고, 버블끼리 밀어내는 물리 효과를 직접 짜기 어려움 → D3 force 채택 |
| D3 를 CDN 으로 | 사이트에 외부 스크립트가 아직 없고, 외부 서비스 가용성에 기대게 됨 → 저장소에 넣어(vendor) 같은 출처에서 제공 |
| Chart.js · ECharts | Chart.js bubble chart 는 x·y 축 산점도라 뭉친 버블이 안 되고, ECharts 는 무거움 |

## 무엇을 보여 주나

페이지 `docs/numbers.md` — "숫자로 보는 Ignite 2026". 상단 메뉴 "세션 카탈로그" 와 "사이트 안내" 사이에 "숫자로 보기", 홈 인용문 아래에 링크 한 줄.

| 그래프 | 모양 | 세는 법 | 누르면 |
|---|---|---|---|
| 제목에 많이 나온 단어 | 뭉친 버블 + 종류별 색 | 아래 "키워드 규칙". 상위 30개 | 링크 없음 (카탈로그 검색은 초록 · 발표자까지 찾아 개수가 다름) |
| 토픽 | 뭉친 버블, 개수 구간별 색 | 카탈로그 `topics` 그대로. 토픽이 둘인 세션은 양쪽에 셈 | 카탈로그 `?topic=` 필터 |
| 세션 형식 | 가로 막대 | 카탈로그 `type` 그대로 | 카탈로그 `?type=` 필터 |
| 산업 | 가로 막대 | 산업 태그가 붙은 세션만, "산업 태그가 붙은 세션 N개 기준" 표기 | 링크 없음 (카탈로그에 산업 필터 없음) |

- 세는 단위는 **카탈로그 항목**(1,426개, 현장 전용 포함)이다. 같은 세션을 다시 연 항목(예: TT1798 · TT17982)과 다른 방 중계 항목 "(Overflow Viewing)" 44개(예: BRK202 · BRK202O)도 각각 하나로 센다. 행사 규모를 보여 주는 페이지이기 때문이다. 이 기준을 출처 줄에 "카탈로그 항목 기준 — 반복 · Overflow 중계 포함" 으로 적는다.
- 토픽은 없는 항목(73개)이 있고 둘 이상인 항목(84개)도 있어 토픽 합계는 항목 수와 맞지 않는다. 그래프 설명에 "토픽이 둘이면 양쪽에 셈" 을 적는다. 출처 줄에 "공식 세션 카탈로그 스냅샷 기준" 과 카탈로그 페이지 링크를 둔다. 카탈로그 페이지처럼 수집 날짜는 표시하지 않는다(날짜를 내보내려면 생성물이 늘어남).

### 키워드 규칙

1. 항목마다 센다(같은 제목의 반복 · Overflow 항목도 각각 센다).
2. 한 제목 안에서 같은 단어는 한 번만 센다.
3. 기능어(a, the, with …), `microsoft`, 카탈로그 표기인 `overflow` · `viewing` 은 뺀다.
4. 단복수만 다른 단어는 작은 대응표로 합친다(예: agents → agent). 표기는 더 많이 나온 쪽.
5. 색: AI · 에이전트 계열, 제품 이름은 코드 안의 짧은 목록으로 가리고, 나머지는 중립색.

시안의 숫자는 이 규칙으로 센 값이 아니다(시안은 agent · agents 를 따로 셈). 구현 결과의 숫자와 버블 순서는 시안과 조금 다르다.

## 그리기

- 버블은 **D3 force** 로, 막대 · 표는 라이브러리 없이 그린다. SVG 를 페이지 안에 직접 만들고 색은 사이트 CSS 변수로 준다(다크 모드 자동).
- D3 는 필요한 모듈만 저장소에 넣는다: `d3-force` 와 그 의존 모듈 `d3-dispatch` · `d3-quadtree` · `d3-timer` (npm 패키지의 `dist/*.min.js` UMD 빌드 — d3-force 3.0.1, d3-dispatch · d3-quadtree · d3-timer 3.0.2 로 고정, 각각 ISC 라이선스, 2026-12-01 확인). DOM 조작에는 `d3-selection` 을 쓰지 않는다.
- D3 는 `extra_javascript` 에 넣지 않는다. 모든 페이지가 받게 되기 때문이다. `numbers.js` 가 이 페이지의 그래프 자리를 찾았을 때만 vendor 파일을 동적으로 불러온다(한 번만).
- 버블 배치: 반지름 ∝ √개수. 원끼리 겹치지 않게 하는 collide 힘 + 가운데로 모으는 힘 + 가로로 넓게 퍼지는 비율. 초기 위치를 시드 고정 값으로 줘서 새로고침해도 비슷한 모양으로 자리 잡는다. 컨테이너 폭에 맞춰 퍼지는 비율을 정하고, 폭 구간이 바뀔 때만 다시 배치한다.
- 움직임
  - 화면에 들어오면(IntersectionObserver) 시뮬레이션을 시작해 버블이 서로 밀어내며 자리를 잡는다. 막대는 왼쪽에서 자란다.
  - 마우스를 올리면 그 버블이 강조되고 이름 · 개수 툴팁(`<title>`)이 뜬다.
  - 마우스 · 펜으로 버블을 끌면 주변 버블이 밀려나고, 놓으면 다시 자리를 잡는다. 터치에서는 끌기를 두지 않고 누르면 강조만 한다 — 휴대폰에서는 버블이 화면을 거의 채워, 끌기를 허용하면 페이지를 스크롤할 수 없게 된다.
  - 화면 밖으로 나가거나 시뮬레이션이 멈추면 타이머를 멈춘다.
  - `prefers-reduced-motion: reduce` 면 시뮬레이션을 미리 끝까지 돌린 결과(`tick(n)`)를 바로 그리고, 끌기는 두지 않는다.
- 접근성: 버블 그래프마다 `<details>` "표로 보기" 에 같은 숫자의 표. SVG 에 `role="img"` · `aria-label`. 막대는 이름과 숫자를 글자로 보여 주는 목록(`<ol>`)이라 표를 따로 두지 않는다.
- 글자: 원 안에 한 줄로 넣으면 읽기 어려울 만큼 작아지는 긴 단어만 자음 사이에서 하이픈으로 두 줄로 나눈다(예: transfor-mation).
- 실패: 데이터나 D3 를 못 받으면 "그래프를 불러오지 못했습니다" + 카탈로그 링크, "표로 보기" 는 데이터만 있으면 그대로 보인다. JS 가 꺼져 있으면 `<noscript>` 로 안내.

## 파일

| 파일 | 변경 |
|---|---|
| `docs/numbers.md` | 새 페이지 — 제목, 한 줄 설명, 그래프 자리 4개(`markdown="0"`), 출처 줄 |
| `docs/javascripts/numbers.js` | 세기 · 그리기, D3 동적 로드. `document$.subscribe` 로 instant navigation 대응(페이지를 떠나면 시뮬레이션 정지) |
| `docs/javascripts/vendor/d3-*.min.js` · `docs/javascripts/vendor/LICENSE-d3` | D3 모듈 4개와 라이선스 |
| `docs/stylesheets/numbers.css` | 페이지 스타일 |
| `mkdocs.yml` | `extra_css` · `extra_javascript` 에 각 1줄(`numbers.js`, vendor 는 넣지 않음). theme · plugins · markdown_extensions 는 그대로 |
| `tools/build_pages.py` | `explorer_json` 에 산업 필드 `"i"`, nav 에 "숫자로 보기" |
| `docs/index.md` | 인용문 아래 링크 한 줄 |
| `docs/site.md` | CSS · JS 개수 갱신, 빌드 · 콘텐츠 표에 D3(이 페이지에서만, 저장소에 포함) 한 줄 |
| `NOTICE.md` | Third-party 항목에 D3(ISC) 한 줄 |

새 테스트는 두지 않는다. 세기 · 배치는 아래 "확인" 의 브라우저 확인으로 본다.

## 확인

- `python3 tools/build_pages.py && python3 tools/validate.py && python3 tools/build_pages.py --check && mkdocs build --strict`
- 기존 테스트: `node --test "tests/*.test.mjs"`, `python3 -m pytest -q tests`
- `mkdocs serve` 에서 홈 → 숫자로 보기 instant 이동, 다크 모드, 모바일 폭, 원끼리 겹치지 않는지, 끌기 · 터치, 움직임 줄이기 설정, 다른 페이지에서 D3 파일을 받지 않는지(네트워크 탭), "표로 보기" 숫자가 버블과 같은지
