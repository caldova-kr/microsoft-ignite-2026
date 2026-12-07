# 설계 메모 — 홈을 한 장의 도면으로 (2026-12-07)

## 목표

- 홈을 위에서 아래로 읽는 블로그 목록이 아니라, **한 장의 도면** 위에 키노트의 세 축(Human ambition · Intelligence · Trust)을 놓고 가운데에서 바깥으로 펼쳐 보는 화면으로 바꾼다.
- 축을 누르면 그 영역의 설명 · "세션에서 나온 이야기" · 카탈로그 토픽 · 발표 글이 도면 옆에 펼쳐진다.
- 내용은 지금처럼 `docs/index.md` 에 손으로 쓴다. 브라우저가 MkDocs 가 렌더링한 영역 블록(HTML)을 읽어 그린다 — 마크다운을 다시 파싱하지 않고, 이야기를 바꾸거나 더해도 화면을 따로 고치지 않는다.

## 출발점 — 알려진 패턴

- 원칙: Shneiderman 의 **"Overview first, zoom and filter, then details-on-demand"**. 전체 도면(overview) → 한 축으로 확대(zoom) → 그 축의 글(details). 그 순서를 스크롤로 밟는다(아래 "스크롤 단계").
- 패턴: D3 의 **zoomable sunburst** — [`d3-hierarchy`](https://d3js.org/d3-hierarchy) 의 partition 으로 가운데 → 고리 → 바깥 고리를 나누고, 조각을 누르면 그 조각을 새 뿌리로 삼아 자식들을 한 바퀴 전체로 다시 펼친다(가운데를 누르면 돌아온다).

| 후보 | 판단 |
|---|---|
| **Zoomable sunburst** (`d3-hierarchy` partition + `d3-shape` arc) | 채택. "가운데에서 바깥으로, 누르면 그 축이 펼쳐짐" 과 그대로 맞고, 숫자 페이지가 이미 저장소에 둔 D3 번들(ISC)을 그대로 쓸 수 있다 |
| Zoomable circle packing (`d3-hierarchy` pack) | 같은 드릴다운이지만 3축 × 이야기 3~4개로는 원이 듬성하고, 숫자 페이지의 버블과 모양이 겹친다 |
| Radial tidy tree + `d3-zoom` | 선 · 점 도면 느낌은 좋지만 휠 확대 · 끌기가 페이지 스크롤과 부딪친다 |
| [markmap](https://github.com/markmap/markmap) (MIT) | 마크다운을 마인드맵으로 바꾸지만 가로 트리이고 노드에 문단 · 링크를 담기 어렵다. markdown-it · KaTeX · Prism 까지 무겁고, MkDocs 가 만든 HTML 대신 마크다운을 다시 파싱한다 |
| [impress.js](https://github.com/impress/impress.js) (MIT) | Prezi 식 확대 캔버스지만 페이지 전체 · 키보드를 차지하는 발표 프레임워크라 Material 레이아웃 · instant navigation 과 맞지 않는다 |
| 직접 그린 Y자 축 (첫 시안) | 패턴 없이 좌표를 손으로 잡아 이야기 수가 바뀔 때 배치가 깨지기 쉬웠다 → sunburst 로 교체 |

## 구조

```
docs/index.md
  .dg-hero                    제목 · 한 줄 소개 · 버튼
  .dg-blueprint#overview      ← 도면 (data-vendor: D3 위치). 안에 영역 블록 5개 (마크다운)
    .dg-pillar--core          00 · 가운데 — 키노트 프레임(인용 · 키노트 슬라이드)
    .dg-pillar--ambition      01 고리
    .dg-pillar--intelligence  02 고리
    .dg-pillar--trust         03 고리
    .dg-pillar--infra         기반 — 가운데를 두르는 띠
```

- 영역 블록의 마크업(`dg-pillar-kicker` · `h3` · `dg-pillar-story` 의 `li > strong` · `gen:pillar-*` 블록)은 그대로 둔다. `build_pages.py` 와 지침의 "홈에 올릴지 검토" 규칙은 바뀌지 않는다.
- `docs/javascripts/home.js` 가 `.dg-blueprint` 를 찾으면 이번 방문에 보여 줄 화면을 먼저 고른다(아래 "네 화면을 번갈아"). 도면일 때만 D3 를 불러와 도면을 만들고 영역 블록을 도면 오른쪽에 붙은 시트(`.dg-panel`)로 옮긴다(`dg-blueprint--live`). 다른 화면은 그 화면의 파일(`home-<name>.js`)만 불러온다. JS 가 없거나 D3 · 화면 파일을 못 받으면 영역 블록이 차례로 보이는 화면 그대로다.

## 도면

- 트리: 가운데(키노트) → 세 영역(각각 같은 몫 = 120°) → 이야기(영역 안에서 같은 몫). Infrastructure 도 같은 트리의 자식이지만 몫을 0 에 가깝게 둬서 고리에는 보이지 않고, 가운데를 두르는 **빗금 띠**로 그린다. 띠를 누르면 다른 영역처럼 그 이야기들이 한 바퀴로 펼쳐진다.
- 첫 영역(Human ambition)이 위에 오도록 -60° 돌린다. 아래쪽 반의 글자는 뒤집히지 않게 경로 방향을 바꾼다.
- D3 는 숫자 페이지와 같은 번들 `docs/javascripts/vendor/d3.min.js`(7.9.2, ISC, `LICENSE-d3`)를 도면을 보여 줄 때만 불러온다. 쓰는 것은 `hierarchy` · `partition` · `arc` · `timer` 뿐이고, 이징은 cubic in-out 한 줄을 직접 쓴다. DOM 조작에 `d3-selection` 은 쓰지 않는다.
- 도면 장식: 모눈, 테두리와 가장자리 좌표(A–F · 1–4), 바깥 고리 둘레의 눈금과 영역마다 치수선, 왼쪽 아래 범례, 오른쪽 아래 표제란. 색은 영역 색(`--dg-pillar`)과 도면용 변수(`--bp-*`, 라이트 · 다크).
- 좁은 화면: 도면을 원 둘레의 정사각형으로 잘라(viewBox) 고리를 크게 보이고, 글자를 키운다. 범례 · 표제란은 숨긴다.

## 움직임

- 처음 보일 때 가운데 → 띠 → 고리가 돌며 펼쳐지고, 치수선 · 글자가 뒤따른다. 띠의 글자는 천천히 돈다.
- 스크롤: 도면이 화면 위에 닿기 전에는 전체 도면만 보인다. 닿으면 도면이 고정되고 오른쪽에 시트가 들어오며, 시트의 글이 페이지 스크롤과 1:1 로 움직여 한 문서처럼 읽힌다. 시트 윗부분에 온 영역이 현재 단계이고, 도면이 그 영역을 뿌리로 다시 펼친다(750ms 보간).
- 누르기: 가운데 · 고리 · 띠 · 이야기 조각 · 시트 위쪽 탭을 누르면 그 영역(이야기면 그 줄)으로 스크롤하며 바로 그 단계로 간다. 지나가는 사이 단계는 그리지 않는다. 조각과 시트의 이야기는 서로 마우스를 올리면 함께 강조된다.
- 주소: `#human-ambition` · `#intelligence` · `#trust` · `#infrastructure` · `#frontier-ecosystem` 으로 들어오거나 시트 안의 다른 id 로 이동하면(사이트 Agent 의 섹션 강조 포함) 시트를 그 자리로 스크롤하고 그 단계로 간다. 열 때 주소를 바꾸지는 않는다 — Material 의 `navigation.tracking` 이 스크롤에 맞춰 주소의 `#` 를 다시 쓰기 때문이다.
- `prefers-reduced-motion: reduce` 면 펼침 · 보간 · 회전 없이 바로 바뀐다.

## 접근성 · 실패

- 고리 조각 · 띠 · 가운데는 `role="button"` + `tabindex` + `aria-label`(Enter · Space 로 누름). 지금 보이지 않는 조각은 `aria-hidden`. 키보드로 누르면 그 영역의 제목으로 초점을 옮긴다. Tab 으로 시트 밖(가려진 부분)의 링크에 가면 시트가 그 자리로 스크롤한다.
- 고리 위 글자는 `aria-hidden` — 같은 내용이 시트(마크다운)에 글로 있다.
- D3 를 받는 동안은 도면 자리만 비워 두고(`dg-blueprint--loading`), 못 받으면 영역 블록이 차례로 보인다.

## 네 화면을 번갈아 (2026-12-07 추가)

도면(sunburst) 외에 전혀 다른 컨셉 세 가지를 만들었고, 하나를 고르지 않고 **들어올 때마다 다음 화면을 보여 준다**. 내용은 그대로 영역 블록(마크다운)이고, 그리는 방식만 다르다.

| 화면 | 출발한 패턴 | 펼치는 방식 | 파일 |
|---|---|---|---|
| 도면 (`blueprint`) | Zoomable sunburst (D3 partition) | 스크롤하면 오른쪽 시트의 글이 흐르며 그 영역이 가운데가 됨. 고리를 누르면 그 자리로 | `home.js` |
| 노선도 (`metro`) | Harry Beck 식 지하철 노선도 — octilinear 노선, 등간격 역, 환승역 | 키노트 = 환승역, 세 축 = 노선, 이야기 = 역, 인프라 = 순환선. 스크롤하면 시트의 글이 흐르며 열차가 그 노선을 달리고 지도가 옮겨 감. 노선 · 역을 누르면 그 자리로 | `home-metro.js` |
| 별자리 스크롤 (`scrolly`) | Scrollytelling — sticky graphic + 스크롤 단계 (Scrollama / NYT) | 영역 블록이 그대로 읽는 단계. 옆에 붙은 밤하늘 별자리의 카메라가 가운데 → 각 축 → 인프라 → 전체로 옮겨 가고, 읽는 이야기의 별이 빛남. 별을 누르면 그 글로 이동 | `home-scrolly.js` |
| 벤토 (`bento`) | Bento grid + Material motion 의 container transform (View Transitions API) | 키노트 타일을 가운데, 세 축 · 기반 타일이 둘러쌈. 타일 · 이야기를 누르면 그 타일이 커지며 상세로 바뀜 | `home-bento.js` |

- 순서: 페이지를 새로 열 때마다 위 순서대로 다음 화면(`localStorage` 에 마지막 화면을 기억). instant navigation 으로 홈에 돌아오면 그 방문의 화면을 유지한다. 화면을 고르는 버튼은 두지 않고, `?concept=<name>` 은 확인용으로만 남긴다(순서를 넘기지 않음).
- 화면 안에 "누르면 펼쳐집니다" 같은 사용법 안내 문구는 두지 않는다. 범례는 각 기호가 무엇을 뜻하는지만 적는다.
- 공통: `home.js` 가 화면 이름을 정해 해당 파일을 불러오고, `IgniteHome.kit`(블록 읽기 · 스크롤로 읽는 시트 · 줄바꿈 · 강조 등)을 넘긴다. 각 화면은 `{ bp, reveal(target), dispose() }` 를 돌려주고, 주소(`#trust`) · 사이트 Agent 의 강조는 `reveal` 로 그 영역을 먼저 연다.
- 라이브러리: 도면만 D3, 나머지 셋은 추가 의존성 없음(노선도 · 별자리는 SVG 직접, 벤토는 브라우저의 View Transitions). 동작 줄이기 설정에서는 열차 · 카메라 이동 · 모핑 없이 바로 바뀐다.
- 남은 일: 노선도는 좁은 화면에서 역 이름을 숨기고 번호만 보여 준다.

### 스크롤 단계 (2026-12-07 추가)

도면 · 노선도 · 별자리는 스크롤을 내리면 가운데(키노트) → Human ambition → Intelligence → Trust → Infrastructure 순서로 다음 내용을 보여 주고, 누르기는 그대로 둔다. 벤토는 누르기만 한다.

- 도면 · 노선도 — 시트를 스크롤로 읽기(`panelSteps`, `home.js`): 넓은 화면에서는 시트가 고정된 그림(stage) 안 오른쪽에 붙어 있고, 시트의 글을 페이지 스크롤만큼 `translateY` 로 올린다. 그림 아래 트랙(시트 글 길이 + 20vh)이 그만큼 스크롤할 자리를 준다. 시트 창 위 30% 선을 지난 영역이 현재 단계. 좁은 화면에서는 시트가 고정된 그림 아래 페이지 흐름에 놓이고, 그림 아래 읽는 선을 지난 영역이 현재 단계.
- 누르기는 `go()` 로 그 단계를 바로 그리고, 스크롤이 멈출 때까지 단계 갱신을 멈춰 사이 단계가 스쳐 그려지지 않게 한다. 시트 안 요소를 보여 줄 때(주소 · Agent 강조) 화면이 직접 스크롤하므로, `IgniteBlueprint.reveal` 은 이때 true 를 돌려주고 Agent 강조는 따로 스크롤하지 않는다.
- 검토한 대안: 영역마다 카드가 도면 옆으로 올라오는 방식(카드 사이 간격 · 흐림 · 미끄러짐이 산만함), 보드를 고정하고 타일을 FLIP 으로 바꿔 끼우는 벤토(효과가 내용보다 앞섬) — 둘 다 뺐다. 시트 안에 따로 스크롤 영역을 두는 방식은 페이지 스크롤과 겹쳐 뺐다.
- 동작 줄이기: 단계는 그대로 바뀌고 보간 · 열차 · 시트 들어오는 효과만 빠진다.
