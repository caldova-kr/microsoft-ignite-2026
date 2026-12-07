# Contributing — Ignite 2026 Session Notes

이 저장소는 Microsoft Ignite 2026 세션을 **세션 원문 근거로** 정리합니다. 기여는 세 단계입니다.

```text
① 공유할 만한 세션 → 이슈 등록       (누구나, 정리할 생각이 없어도 OK)
② 내가 정리할 세션 → assignee = 나   (점유: 한 세션은 한 사람만)
③ 정리 → PR "Closes #이슈"           (리뷰 후 머지 = 사이트 게시)
```

## ① 공유할 만한 세션 → 이슈 등록

세션을 보다가 공유할 가치가 있으면 **이슈로 남깁니다.** 직접 정리하지 않아도 됩니다.

1. 이미 있는지 확인 — [Issues `label:session`](https://github.com/caldova-kr/microsoft-ignite-2026/issues?q=is%3Aissue+label%3Asession) 또는 [사이트 카탈로그](https://caldova-kr.github.io/microsoft-ignite-2026/catalog/)의 상태 열(📌 공유 제안 · 🙋 점유).
   - 이미 있으면 새로 만들지 말고 그 이슈에 **댓글로** 공유 포인트를 보탭니다.
2. 없으면 등록 — 사이트 카탈로그에서 세션 행을 펼쳐 **＋ 이슈로 공유 제안**을 누르거나, [New issue → 세션 공유 제안](https://github.com/caldova-kr/microsoft-ignite-2026/issues/new?template=session.yml).
   - **제목**: `[세션코드] 카탈로그 제목` 그대로 — 예: `[KEY01] Microsoft Ignite opening keynote`
   - **한 세션 = 한 이슈.** 라벨 `session` 은 템플릿이 자동으로 붙입니다.
   - **공유 포인트**: 세션에서 실제로 나온 내용을, 가능하면 위치(`영상 18:40`, `슬라이드 #12`, 발화자)와 함께.

```bash
gh issue create --label session --title "[BRK220] <카탈로그 제목>" --body "- 18:40 — ..."
```

## ② 내가 정리할 세션 → assignee 로 점유

정리를 시작하기 전에 **반드시 이슈의 assignee 를 나로 지정**합니다. assignee 가 곧 "이 세션은 누가 정리 중"이라는 표시이고, 사이트 카탈로그에 🙋 `@아이디` 로 보입니다.

| 방법 | 하는 법 |
|---|---|
| GitHub UI | 이슈 오른쪽 **Assignees → assign yourself** |
| CLI | `gh issue edit <번호> --add-assignee @me` |
| 댓글 | `/claim` — 권한이 없는 외부 기여자도 가능 (워크플로가 지정). 해제는 `/unclaim` |

규칙:

- **assignee 가 이미 있으면 점유된 세션입니다.** 가로채지 말고 이슈 댓글로 조율합니다.
- 한 이슈의 assignee 는 **한 명**. 같이 쓰면 대표 한 명이 점유하고 나머지는 PR 리뷰·커밋으로 참여합니다.
- 점유하면 가능한 빨리 **Draft PR** 을 열어 진행을 보입니다.
- 진행을 멈추면 assignee 를 해제합니다(`/unclaim`). **7일간 진척(커밋·댓글)이 없으면** 메인테이너가 댓글로 확인한 뒤 해제할 수 있습니다.
- 등록과 동시에 정리할 생각이면, 등록 직후 본인을 assignee 로 지정하면 됩니다.

## ③ 정리 → PR

한 번에 이슈 하나를 진행합니다. 담당자와 열려 있는 PR을 확인하고, 최신 `main`을 기준으로 세션별 브랜치를 만듭니다. 다른 세션의 작업 중 변경은 새 브랜치에 섞지 않습니다.

아래 명령의 `python` 이 없는 환경(macOS 등)에서는 모두 `python3` 로 바꿔 씁니다(`python3 -m pip install -r requirements.txt`, `python3 tools/…`).

```bash
git fetch origin main
git switch -c note/BRK220 origin/main
pip install -r requirements.txt
python tools/fetch_sources.py BRK220   # 원문 → .cache/sources/BRK220/ (커밋하지 않음)
python tools/new_session.py BRK220     # 카탈로그 값이 채워진 docs/sessions/BRK220-<slug>.md
# 원문과 이슈의 공유 포인트를 바탕으로 범위 확정, 아래 이미지 규칙에 따라 캡처, 노트 작성
python tools/build_pages.py            # 인덱스·카탈로그·메뉴 갱신 (생성물도 커밋)
python tools/validate.py
python tools/build_pages.py --check
mkdocs build --strict
mkdocs serve
```

- 공식 트랜스크립트를 읽을 수 없어 수집 도구가 공식 영상 자막을 받았다면 `source_basis`에는 `transcript` 대신 `video`를 적습니다. 카탈로그 초록과 이슈의 공유 포인트는 범위를 정하는 데만 씁니다.
- 브라우저에서 확인한 뒤 노트, 해당 이미지, 갱신된 생성물을 커밋·푸시합니다. Draft PR은 저장소 양식을 사용하고 본문에 **`Closes #<이슈번호>`**를 넣습니다. 머지하면 이슈가 닫히고 노트가 사이트에 게시됩니다.
- 처음엔 `status: draft`. Draft PR 로 초안을 공유하는 동안은 `review`. **Ready for review 로 올릴 때 `done` 으로 바꿉니다** — 리뷰 반영 커밋은 `done` 인 채로 이어 가고, 머지되면 사이트에 "✅ 완료" 로 게시됩니다.
- 에이전트(Copilot 등)로 쓰면 에이전트가 먼저 **정리 의도**(관점·독자, 중점 발표·사례, 제외 범위, 형식)를 묻습니다. 이슈의 "공유 포인트" 에 미리 적어 두면 그대로 반영됩니다.
- 노트에 홈에서 소개할 만한 장면 · 수치가 있으면 홈(`docs/index.md`)의 "세션에서 나온 이야기" 에 올릴 수 있습니다(선택). 제목 + 한두 문장 + 노트 링크로 노트에 있는 내용만 쓰고, 영역마다 3~4개까지 둡니다 — 넘으면 덧붙이지 않고 바꿔 넣습니다.
- 영상·트랜스크립트·슬라이드가 아직 없으면 노트를 시작하지 말고 이슈에 그 사실을 남겨 둡니다.

### 세션 상단과 미리보기

- **제목 → 세션 정보 카드 → TL;DR → 대표 이미지** 순서를 유지합니다. 생성된 `[CODE]` 제목과 `{ .dg-factsheet }`를 남기고, `## TL;DR` 바로 아래에는 결론을 먼저 담은 인용문(`>`)을 씁니다. 대표 이미지는 인용문 뒤에 둡니다.
- 정보 카드와 `KEY TAKEAWAYS`는 MkDocs의 공통 스타일입니다. 노트마다 HTML 카드나 CSS를 복제하지 않습니다. 대표 이미지는 한 장만 두고, 본문은 세션 유형에 맞춰 구성합니다.
- `mkdocs serve`가 표시한 주소에서 새 노트를 열어 제목, 정보 카드와 영상·슬라이드 링크, TL;DR, 대표 이미지와 출처 캡션이 순서대로 보이는지 확인합니다. 이전 노트와 비교할 때는 **같은 브랜치의 사이트**에서 확인합니다. VS Code Markdown 미리보기에는 사이트 테마가 적용되지 않으므로 이미지와 캡션만 따로 확인합니다.

## 이미지 — 슬라이드 · 영상 캡처 + 공식 블로그 · Learn 이미지

**기여자는 모두 Microsoft 직원**이라 Microsoft 가 공개한 세션 슬라이드 · 영상의 캡처와 공식 발표 블로그 · Microsoft Learn 문서의 이미지를 출처와 함께 노트에 넣을 수 있습니다. 핵심 장면(키 슬라이드·발표 수치·데모 화면)만 이미지로 보여 주고, 더 궁금한 사람을 위해서는 공식 소개 블로그 링크를 걸어 주세요.

```bash
python tools/capture_slide.py BRK220 12 agent-architecture                # 슬라이드 #12 → 노트 폴더 (덱이 공개된 세션은 이쪽이 선명)
python tools/capture_slide.py BRK220 30 demo-result --at 11.2             # 영상이 삽입된 슬라이드는 그 영상의 11.2초 장면
python tools/capture_frame.py BRK220 18:40 agent-architecture             # 영상 18:40 프레임 → 노트 폴더
python tools/capture_frame.py BRK220 18:40 agent-architecture --crop 1200:675:200:100   # ID 가 보이면 잘라내기
python tools/capture_frame.py BRK220 --sheet 13:00-20:00                 # 10초 간격 콘택트 시트 → .cache (캡처할 시점 고르기)
python tools/capture_frame.py BRK220 18:40 demo --slide-area             # 발표자 카메라 옆 슬라이드 영역만 원본 해상도로
python tools/fetch_image.py BRK220 --page <공식 블로그 포스트 또는 Learn 문서 URL> --image <이미지 URL> --name foundry-overview
```

세 도구가 출력한 스니펫을 붙인 뒤, 일반 Markdown 미리보기에서도 이미지가 보이도록 아래처럼 이미지 앞뒤에 빈 줄을 둡니다. 캡션의 출처 표기(`▶ 영상` · `슬라이드 #N` · 공식 블로그 링크 · Learn 문서 링크)는 필수이고 CI 가 검사합니다. Learn 그림은 세션에 구조를 보여 주는 장면이 없을 때 쓰고, 캡션은 `📘 Microsoft Learn · [문서 제목](URL) (확인 YYYY-MM-DD)` 입니다. 링크가 든 캡션은 `<figcaption markdown="span">` 으로 씁니다. 캡처 시점(`MM:SS`)은 캡션에 쓰지 않습니다.

```markdown
<figure markdown="span">

  ![무엇을 보여 주는지](BRK220-slug/agent-architecture.jpg)

  <figcaption>▶ 영상 — 한 줄 설명</figcaption>
</figure>
```

- 이미지는 항목을 가장 잘 보여 주는 장면이 있을 때만 넣고, 이미지를 글로 다시 설명하지 않습니다. 캡션은 출처만 짧게. 긴 문단은 쓰지 않습니다.
- 문체는 주변에 공유하는 **참관 후기**(합니다체)입니다. Keynote 처럼 발표가 많은 세션은 핵심 발표 → 의제별 제품 소개(의미 포함) → 고객 사례 → GA / Preview 구분 순서로 씁니다 (instructions 6장 "Keynote · 발표 중심 노트의 구성").
- 공식 블로그는 Ignite 2026 발표 포스트(Book of News, Azure/Tech Community/Microsoft 블로그, GitHub Blog 등)만. 블로그에서만 나온 *글* 정보는 `세션 외 보충` 블록에 둡니다.
- 캡처 전에 테넌트·구독 ID, 이메일, 토큰이 보이는지 확인하고 `--crop` 으로 잘라냅니다. 공개되지 않은 사내 자료는 넣지 않습니다.
- 영상 프레임 캡처에는 `ffmpeg` 가 필요합니다 (`brew install ffmpeg`). 슬라이드 내보내기에는 PowerPoint(Windows) 또는 LibreOffice + `pdftoppm`(poppler)이 필요합니다.

## 작성 원칙 — 반드시 지킬 것

전체 규약은 [`.github/copilot-instructions.md`](https://github.com/caldova-kr/microsoft-ignite-2026/blob/main/.github/copilot-instructions.md) 가 단일 기준입니다. 요점:

| 등급 | 출처 | 사용 범위 |
|---|---|---|
| **T1** 세션 원문 | 그 세션의 영상 · 트랜스크립트 · 슬라이드 | 본문 전체 |
| **T2** 카탈로그 | 제목 · 타입 · 토픽 · 태그 · 발표자 · 초록 · 공식 리소스 링크 | 메타데이터 · Resources |
| **T3** Ignite 2026 공식 발표 | Book of News 2026, 공식 블로그 | `세션 외 보충` 블록 안 |
| **T4** 공식 문서 | Microsoft Learn 등 | 글: `세션 외 보충` 블록 안, 확인 일자 포함 · 이미지: Learn 문서의 그림만, 캡션에 문서 링크 · 확인 일자 |

- **초록은 "다룰 예정", 말한 내용이 아닙니다.** 카탈로그의 AI 요약은 탐색용입니다.
- **근거가 아닌 것**: 다른 이벤트(Build 2026, 이전 Ignite), 모델의 사전 지식, 추측, 제3자 블로그.
- GA · Preview 상태와 날짜는 **세션이나 공식 발표가 명시한 경우에만.** 아니면 `Caveats & open questions` 에 질문으로.
- 카탈로그 유래 frontmatter(제목·타입·토픽·태그·발표자 등)는 수정하지 않습니다 — CI 가 카탈로그와 비교합니다.
- `review`/`done` 노트는 `source_basis` 에 `video`/`transcript`/`slides` 중 하나 이상이 있어야 합니다 — CI 강제.
- 트랜스크립트·슬라이드·영상 **원본 파일**은 커밋하지 않습니다 (슬라이드 · 영상에서 캡처한 이미지와 공식 블로그 · Learn 이미지는 커밋).

## 진행 상태 한눈에

| 표시 | 의미 | 결정 위치 |
|:-:|---|---|
| · | 미검토 | — |
| 📌 | 공유 제안 (담당자 없음) | 이슈 open, assignee 없음 |
| 🙋 | 점유 — 정리 중 | 이슈 assignee |
| ✍️ / 🔍 / ✅ | 작성 중 / 검토 중 / 완료 | 노트 `status: draft / review / done` |
| ⏸️ / ➖ | 보류 / 제외 | `catalog/triage.yml` (`hold` / `skip`) |

사이트 카탈로그의 이슈·점유 상태는 이슈가 바뀔 때마다 사이트가 다시 배포되며 반영됩니다(1~2분).

### 프로젝트 보드 — 자동 추적

모든 이슈는 [프로젝트 보드](https://github.com/orgs/caldova-kr/projects/1)에 올라가고, **Status 는 이슈·PR 상태에서 자동으로 정해집니다.** 카드를 손으로 옮기지 마세요 — 다음 동기화 때 되돌아갑니다.

| Status | 이렇게 하면 이동 |
|---|---|
| **Todo** | 이슈 등록 (assignee 없음, 연결된 PR 없음) |
| **In Progress** | assignee 지정(`/claim` 포함) 또는 `Closes #N` 을 단 **Draft PR** |
| **In Review** | 그 PR 을 **Ready for review** 로 전환 (또는 처음부터 일반 PR) |
| **Done** | PR 머지로 이슈가 닫힘 (이슈를 직접 닫아도 Done) |

- PR 과 이슈의 연결은 **PR 본문의 `Closes #N`** (또는 이슈의 Development 사이드바)로만 인식합니다. 제목의 `#N` 은 연결이 아닙니다.
- **릴리스 범위 = Milestone.** 새 이슈는 마감일이 가장 가까운 열린 마일스톤(현재 [`1.0`](https://github.com/caldova-kr/microsoft-ignite-2026/milestone/1))에 자동으로 들어갑니다. 범위 밖이면 마일스톤을 바꾸거나 비웁니다.
- 동작: [`.github/workflows/project-board.yml`](https://github.com/caldova-kr/microsoft-ignite-2026/blob/main/.github/workflows/project-board.yml) 이 이슈·PR 이벤트마다, 그리고 매시간 전체를 재조정합니다. 지금 바로 맞추려면 Actions → Project board → Run workflow.

<details markdown>
<summary>메인테이너 — 설정·다른 저장소 재사용</summary>

- 워크플로는 시크릿 **`PROJECT_TOKEN`** 이 필요합니다(기본 `GITHUB_TOKEN` 은 Projects 에 쓸 수 없음). Fine-grained PAT: Resource owner `caldova-kr`, 이 저장소 · Repository 권한 Issues **Read and write**, Pull requests **Read** · Organization 권한 Projects **Read and write**. 또는 같은 권한의 GitHub App 토큰.
- 로컬 재조정: `GH_TOKEN=$(gh auth token) python tools/project_board.py sync --all`
- 다른 저장소: `tools/project_board.py` 와 `.github/workflows/project-board.yml` · `.github/workflows/project-board-pr.yml` 을 복사 → `GH_TOKEN=$(gh auth token) python tools/project_board.py setup --repo OWNER/REPO --title "<보드 이름>" [--public]` → 생성된 `.github/project-board.json` 커밋 → `PROJECT_TOKEN` 시크릿 등록 → `sync --all`. 새 이슈 자동 마일스톤이 필요 없으면 `setup --no-auto-milestone`.

</details>
