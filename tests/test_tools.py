import re
import sys
import textwrap
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "tools"))

from catalog_lib import normalize  # noqa: E402
from validate import check_note  # noqa: E402


def raw(code, start, **extra):
    base = {"sessionCode": code, "title": "T", "sessionType": {"displayValue": "Breakout"},
            "startDateTime": start, "endDateTime": start, "location": {"displayValue": "Room"}}
    base.update(extra)
    return base


def test_normalize_merges_repeats_and_keeps_media_from_any_instance():
    out = normalize([
        raw("LAB1", "2026-11-19T10:00:00Z"),
        raw("LAB1", "2026-11-18T10:00:00Z", onDemand="https://v", sessionLevel=[{"displayValue": "(300) Advanced"}]),
    ])
    assert len(out) == 1
    s = out[0]
    assert [x["start"] for x in s["slots"]] == ["2026-11-18T10:00:00Z", "2026-11-19T10:00:00Z"]
    assert s["video"] == "https://v"
    assert s["url"] == "https://ignite.microsoft.com/en-US/sessions/LAB1"


def test_repeat_instances_union_delivery_for_online_check():
    from catalog_lib import is_watchable

    offline = {"deliveryTypes": [{"displayValue": "In-person"}], "viewingOptions": [{"displayValue": "Will not be recorded"}]}
    out = normalize([
        raw("TH1", "2026-11-18T10:00:00Z", **offline),
        raw("TH1", "2026-11-19T10:00:00Z", deliveryTypes=[{"displayValue": "Online"}]),
        raw("TT1", "2026-11-18T10:00:00Z", **offline),
    ])
    assert [is_watchable(s) for s in out] == [True, False]


CATALOG = {
    "BRK1": {"code": "BRK1", "title": "Real title", "type": "Breakout", "topics": ["Data"], "tags": [],
             "level": 300, "speakers": ["A"], "url": "https://ignite.microsoft.com/en-US/sessions/BRK1",
             "video": "", "transcript": "", "slides": ""},
}


def note(tmp_path, title="Real title", status="draft", basis="[catalog]", extra_body="", description="한 문장 요약"):
    p = tmp_path / "BRK1-real-title.md"
    p.write_text(textwrap.dedent(f"""\
        ---
        session_code: BRK1
        title: "{title}"
        session_type: Breakout
        topics: [Data]
        catalog_tags: []
        level: 300
        speakers: [A]
        session_url: https://ignite.microsoft.com/en-US/sessions/BRK1
        video_url: ""
        source_basis: {basis}
        @@DESC@@
        tags: []
        status: {status}
        last_updated: 2026-11-20
        ---

        # [BRK1] Real title

        ## TL;DR

        > x

        ## Why it matters

        - x
        @@EXTRA@@
        ## Resources

        - 🎥 Session: https://ignite.microsoft.com/en-US/sessions/BRK1
        """).replace("@@EXTRA@@", extra_body).replace("@@DESC@@", "" if description is None else f'description: "{description}"'), encoding="utf-8")
    return p


def test_valid_draft_passes(tmp_path):
    errors, _ = check_note(note(tmp_path), CATALOG)
    assert errors == []


def test_catalog_mismatch_is_rejected(tmp_path):
    errors, _ = check_note(note(tmp_path, title="Edited title"), CATALOG)
    assert len(errors) == 1 and "title differs from catalog" in errors[0]


def test_review_requires_primary_source(tmp_path):
    errors, _ = check_note(note(tmp_path, status="review"), CATALOG)
    assert len(errors) == 1 and "primary source" in errors[0]
    errors, _ = check_note(note(tmp_path, status="review", basis="[catalog, transcript]"), CATALOG)
    assert errors == []


def test_other_event_only_allowed_inside_supplement(tmp_path):
    outside = "\nBuild 2026 에서도 발표됨.\n"
    errors, _ = check_note(note(tmp_path, extra_body=outside), CATALOG)
    assert len(errors) == 1 and "other-event reference" in errors[0]

    inside = '\n!!! supplement "세션 외 보충 · 이전 발표"\n    Build 2026 에서 처음 공개.\n\n'
    errors, _ = check_note(note(tmp_path, extra_body=inside), CATALOG)
    assert errors == []


def test_why_it_matters_optional_only_for_keynotes(tmp_path):
    p = note(tmp_path)
    p.write_text(p.read_text(encoding="utf-8").replace("## Why it matters\n\n- x\n", ""), encoding="utf-8")
    errors, _ = check_note(p, CATALOG)
    assert len(errors) == 1 and "Why it matters" in errors[0]

    keynote = {"BRK1": {**CATALOG["BRK1"], "type": "Keynote"}}
    p.write_text(p.read_text(encoding="utf-8").replace("session_type: Breakout", "session_type: Keynote"), encoding="utf-8")
    errors, _ = check_note(p, keynote)
    assert errors == []


def test_unknown_session_link_is_rejected(tmp_path):
    body = "\n- 관련: https://ignite.microsoft.com/en-US/sessions/BRK999\n"
    errors, _ = check_note(note(tmp_path, extra_body=body), CATALOG)
    assert len(errors) == 1 and "BRK999" in errors[0]


def test_issue_titles_map_to_catalog_codes():
    from fetch_issues import build

    def issue(n, title, assignees=()):
        return {"number": n, "title": title, "html_url": f"u{n}", "assignees": [{"login": a} for a in assignees]}

    data, problems = build(
        [issue(3, "[BRK1] dup"), issue(1, "[brk1] Real title", ["me"]), issue(2, "no code"), issue(4, "[NOPE] x")],
        CATALOG,
    )
    assert data == {"BRK1": {"n": 1, "u": "u1", "a": ["me"]}}
    assert len(problems) == 3


def figure(src, caption):
    cap = f"  <figcaption>{caption}</figcaption>\n" if caption is not None else ""
    return f'\n<figure markdown="span">\n  ![아키텍처 슬라이드]({src})\n{cap}</figure>\n'


def test_image_rules(tmp_path):
    (tmp_path / "BRK1-real-title").mkdir()
    (tmp_path / "BRK1-real-title" / "arch.jpg").write_bytes(b"x")
    ok_video = figure("BRK1-real-title/arch.jpg", "▶ 영상 18:40 — 구조")
    ok_untimed = figure("BRK1-real-title/arch.jpg", "▶ BRK2 영상 — 구조")
    ok_blog = figure("BRK1-real-title/arch.jpg", "📰 공식 블로그 · [Post](https://azure.microsoft.com/en-us/blog/post/) (2026-11-18)")
    ok_learn = figure("BRK1-real-title/arch.jpg", "📘 Microsoft Learn · [Doc](https://learn.microsoft.com/azure/x) (확인 2026-11-29)").replace(
        "<figcaption>", '<figcaption markdown="span">')
    for body in (ok_video, ok_untimed, ok_blog, ok_learn):
        errors, _ = check_note(note(tmp_path, extra_body=body), CATALOG)
        assert errors == [], errors

    cases = {
        "hotlinked": figure("https://example.com/a.png", "▶ 영상 01:00"),
        "without <figcaption>": figure("BRK1-real-title/arch.jpg", None),
        "without <figcaption> source": figure("BRK1-real-title/arch.jpg", None).replace("</figure>", "  <figcaptionary>▶ 영상</figcaption>\n</figure>"),
        "official Microsoft blog": figure("BRK1-real-title/arch.jpg", "[Post](https://medium.com/x)"),
        "outside <figure>": "\n![아키텍처](BRK1-real-title/arch.jpg)\n",
        "not found": figure("BRK1-real-title/missing.jpg", "▶ 영상 01:00"),
    }
    for expected, body in cases.items():
        errors, _ = check_note(note(tmp_path, extra_body=body), CATALOG)
        assert len(errors) == 1 and expected in errors[0], (expected, errors)


def test_project_board_status_follows_issue_and_pr_state():
    from project_board import DONE, IN_PROGRESS, IN_REVIEW, TODO, derive_status

    assert derive_status(False, False, []) == TODO
    assert derive_status(False, True, []) == IN_PROGRESS
    assert derive_status(False, False, [True]) == IN_PROGRESS      # draft PR = still being written
    assert derive_status(False, True, [True, False]) == IN_REVIEW  # any ready PR wins
    assert derive_status(True, True, [False]) == DONE              # closed (e.g. PR merged) beats open PRs


def test_new_issues_go_to_the_milestone_due_soonest():
    from project_board import nearest_milestone

    ms = [{"number": 3, "dueOn": None}, {"number": 2, "dueOn": "2026-12-04T00:00:00Z"},
          {"number": 1, "dueOn": "2026-11-27T00:00:00Z"}]
    assert nearest_milestone(ms)["number"] == 1
    assert nearest_milestone([{"number": 5, "dueOn": None}, {"number": 4, "dueOn": None}])["number"] == 4
    assert nearest_milestone([]) is None


def test_note_preview_uses_first_local_image_and_plain_tldr():
    from build_pages import note_preview
    body = textwrap.dedent("""\
        ## TL;DR

        > **Decision 1.1** 은 [판단](https://x) 전용 `모델` 입니다.
        > 둘째 줄.

        <!-- 예: ![x](BRK000-x/agent-architecture.jpg) -->
        <figure markdown="span">
          ![a](https://example.com/hot.jpg)
          ![b](BRK1-x/slide.jpg)
        </figure>
        """)
    thumb, excerpt = note_preview(body)
    assert thumb == "BRK1-x/slide.jpg"
    assert excerpt == "Decision 1.1 은 판단 전용 모델 입니다. 둘째 줄."
    assert note_preview(body, limit=10)[1] == "Decision 1…"
    assert note_preview("no tldr here") == ("", "")


def test_topic_cards_count_online_sessions_and_link_filtered_catalog():
    from build_pages import topics_block
    sessions = [
        {"online": True, "topics": ["Cloud & AI"], "video": "v", "note_path": None},
        {"online": True, "topics": ["Cloud & AI", "Data"], "video": "", "note_path": Path("n.md")},
        {"online": False, "topics": ["Data"], "video": "v", "note_path": None},
    ]
    out = topics_block(sessions)
    assert out.index("Cloud &amp; AI") < out.index(">Data<")
    assert 'href="catalog/?topic=Cloud%20%26%20AI"' in out
    assert "2<small> sessions</small>" in out and "▶ 1 · 📝 노트 1" in out


def test_tldr_prefers_the_blockquote_summary():
    from build_pages import tldr

    body = "## TL;DR\n\n> 키노트는 **세 가지** 의제였습니다. [노트](x/)\n\n- bullet\n\n## Top highlights\n\n> other\n"
    assert tldr(body) == "키노트는 세 가지 의제였습니다. 노트"


def test_llm_text_drops_markup_but_keeps_meaning():
    from build_pages import llm_text

    body = textwrap.dedent('''\
        # [KEY01] Title

        `Keynote` · 120 min
        { .dg-factsheet }

        <!-- 범위: 내부 메모 -->

        ## TL;DR

        <figure markdown="span">
          ![세 기둥 슬라이드](KEY01/a.jpg)
          <figcaption>▶ 영상 2:21 — 세 기둥</figcaption>
        </figure>

        <figure markdown="span">
          ![구조도](KEY01/b.png)
          <figcaption markdown="span">📘 Microsoft Learn · [문서](https://learn.microsoft.com/x) (확인 2026-11-29)</figcaption>
        </figure>

        !!! supplement "세션 외 보충 · 블로그"
            [포스트](https://example.com)

        [버튼](a.md){ .dg-button }
        ''')
    out = llm_text(body)
    assert out.startswith("## TL;DR")
    assert "(이미지: 세 기둥 슬라이드 — ▶ 영상 2:21 — 세 기둥)" in out
    assert "(이미지: 구조도 — 📘 Microsoft Learn · " in out and "(확인 2026-11-29))" in out
    assert "**세션 외 보충 · 블로그**\n[포스트](https://example.com)" in out
    assert "<!--" not in out and "{ ." not in out and "내부 메모" not in out
    assert "[버튼](a.md)\n" in out


def test_review_notes_need_a_short_description(tmp_path):
    errors, _ = check_note(note(tmp_path, status="review", basis="[transcript]", description=""), CATALOG)
    assert len(errors) == 1 and "description" in errors[0]
    errors, _ = check_note(note(tmp_path, description=""), CATALOG)
    assert errors == []
    errors, _ = check_note(note(tmp_path, description=None), CATALOG)
    assert errors == []
    errors, warnings = check_note(note(tmp_path, description="가" * 200), CATALOG)
    assert errors == [] and any("160" in w for w in warnings)


def test_exported_note_links_point_at_the_deployed_pages():
    from build_pages import DOCS_DIR, absolute_links

    site = "https://example.github.io/notes/"
    path = DOCS_DIR / "sessions" / "KEY01-x.md"
    body = "[사례](#case-a) · [다른 노트](BRK1-y.md#ga) · [홈](../index.md) · [외부](https://ignite.microsoft.com) · ![img](KEY01-x/a.jpg)"
    out = absolute_links(body, path, site)
    assert "[사례](https://example.github.io/notes/sessions/KEY01-x/#case-a)" in out
    assert "[다른 노트](https://example.github.io/notes/sessions/BRK1-y/#ga)" in out
    assert "[홈](https://example.github.io/notes/)" in out
    assert "[외부](https://ignite.microsoft.com)" in out
    assert "![img](https://example.github.io/notes/sessions/KEY01-x/a.jpg)" in out


def deck(tmp_path, hidden_value="0"):
    """Minimal .pptx: presentation order is slide2 then slide1; slide1 is hidden and has notes, a link and a video."""
    import zipfile

    def slide(text, hidden=False):
        show = f' show="{hidden_value}"' if hidden else ""
        badge = "<p:sp><p:txBody><a:p><a:pPr/><a:r><a:t>Badge</a:t></a:r></a:p></p:txBody></p:sp>"
        title = f'<p:sp><p:nvSpPr><p:nvPr><p:ph type="title"/></p:nvPr></p:nvSpPr><p:txBody><a:p><a:r><a:t>{text}</a:t></a:r></a:p></p:txBody></p:sp>'
        return f'<p:sld{show}><p:spTree>{badge}{title}<p:sp><p:txBody><a:p><a:r><a:t/></a:r><a:r><a:t>A &amp;</a:t></a:r><a:br/><a:r><a:t>B</a:t></a:r></a:p></p:txBody></p:sp></p:spTree></p:sld>'

    rel = '<Relationship Id="{}" Type="http://x/relationships/{}" Target="{}"{}/>'
    path = tmp_path / "deck.pptx"
    with zipfile.ZipFile(path, "w") as zf:
        zf.writestr("ppt/presentation.xml", '<p:sldIdLst><p:sldId id="1" r:id="rId2"/><p:sldId id="2" r:id="rId1"/></p:sldIdLst>')
        zf.writestr("ppt/_rels/presentation.xml.rels",
                    rel.format("rId1", "slide", "slides/slide1.xml", "") + rel.format("rId2", "slide", "slides/slide2.xml", ""))
        zf.writestr("ppt/slides/slide1.xml", slide("Hidden one", hidden=True))
        zf.writestr("ppt/slides/slide2.xml", slide("Shown first"))
        zf.writestr("ppt/slides/_rels/slide1.xml.rels",
                    rel.format("rId1", "notesSlide", "../notesSlides/notesSlide1.xml", "")
                    + rel.format("rId2", "hyperlink", "https://aka.ms/x?a=1&amp;b=2", ' TargetMode="External"')
                    + rel.format("rId3", "video", "../media/media1.mp4", "")
                    + rel.format("rId4", "video", "https://example.com/linked.mp4", ' TargetMode="External"'))
        zf.writestr("ppt/notesSlides/notesSlide1.xml",
                    "<p:notes><p:sp><p:txBody><a:p><a:r><a:t>say this</a:t></a:r></a:p><a:p><a:r><a:t>42</a:t></a:r></a:p></p:txBody></p:sp>"
                    '<p:sp><p:nvSpPr><p:nvPr><p:ph type="sldNum" idx="5"/></p:nvPr></p:nvSpPr>'
                    '<p:txBody><a:p><a:fld type="slidenum"><a:t>2</a:t></a:fld></a:p></p:txBody></p:sp></p:notes>')
    return path


def test_slides_are_read_in_presentation_order_with_notes_links_and_videos(tmp_path):
    from slides_lib import read_slides, slides_markdown

    first, second = read_slides(deck(tmp_path))
    assert (first["number"], first["title"], first["text"], first["hidden"]) == (1, "Shown first", ["Badge", "Shown first", "A & B"], False)
    assert second == {"number": 2, "part": "ppt/slides/slide1.xml", "hidden": True, "title": "Hidden one",
                      "text": ["Badge", "Hidden one", "A & B"], "notes": ["say this", "42"], "links": ["https://aka.ms/x?a=1&b=2"],
                      "videos": ["ppt/media/media1.mp4"]}
    text = slides_markdown(deck(tmp_path))
    assert text.index("## Slide 1 — Shown first\n- Badge") < text.index("## Slide 2 — Hidden one  (hidden)")
    assert "Notes: say this / 42" in text and "Link: https://aka.ms/x?a=1&b=2" in text and "Embedded video: 1" in text
    assert [s["hidden"] for s in read_slides(deck(tmp_path, hidden_value="false"))] == [False, True]


def test_pdf_page_skips_hidden_slides():
    import pytest
    from slides_lib import pdf_page

    slides = [{"hidden": False}, {"hidden": True}, {"hidden": False}]
    assert [pdf_page(slides, 1), pdf_page(slides, 3)] == [1, 2]
    with pytest.raises(ValueError):
        pdf_page(slides, 2)


VTT = """WEBVTT

00:00:01.000 --> 00:00:04.000
Good morning.

2
00:00:29.500 --> 00:00:31.000 align:middle
<v Speaker>Still the first
half minute.

00:01:05.000 --> 00:01:07.000
Later on.
"""


def test_captions_become_timestamped_text():
    from fetch_sources import vtt_to_text

    assert vtt_to_text(VTT) == "[00:00] Good morning. Still the first half minute.\n[01:00] Later on.\n"
    assert vtt_to_text("WEBVTT\n\n01:05.000 --> 01:07.000\nQ&amp;A &gt;&gt; next\n") == "[01:00] Q&A >> next\n"
    assert vtt_to_text("WEBVTT\n\n00:00:02.000\t-->  00:00:03.000\nTabs and spaces\n") == "[00:00] Tabs and spaces\n"
    spaced = "WEBVTT\n\n00:00:01.000 --> 00:00:02.000\nfirst\n \t\n00:01:05.000 --> 00:01:06.000\nsecond\n"
    assert vtt_to_text(spaced) == "[00:00] first\n[01:00] second\n"  # whitespace-only line between cues


def test_player_caption_track_is_picked_by_language():
    from fetch_sources import captions_url

    page = 'var captionsConfiguration = {"languageList":[{"src":"https://h/Caption_ko-KR.vtt?sig=a"},{"src":"https://h/Caption_en-US.vtt?sig=b\\u0026x=1"}]};'
    assert captions_url(page) == "https://h/Caption_en-US.vtt?sig=b&x=1"
    assert captions_url("<html>no captions</html>") is None


def test_media_links_fall_back_to_raw_catalog_when_snapshot_is_older():
    from fetch_sources import links

    snapshot = {"video": "https://v", "transcript": "", "slides": ""}
    raws = [{"sessionCode": "BRK1"}, {"captionFileLink": "https://t", "slideDeck": "https://s", "onDemand": "https://other"}]
    assert links(snapshot, raws) == {"video": "https://v", "transcript": "https://t", "slides": "https://s"}


def test_unreadable_transcript_falls_back_to_player_captions(monkeypatch):
    import fetch_sources

    pages = {"https://t": b"\xd0\xcf\x11\xe0 rights-protected",
             "https://v": b'captionsConfiguration = {"languageList":[{"src":"https://c/Caption_en-US.vtt"}]};',
             "https://c/Caption_en-US.vtt": VTT.encode()}
    monkeypatch.setattr(fetch_sources, "get", pages.__getitem__)
    text, source = fetch_sources.fetch_transcript({"video": "https://v", "transcript": "https://t", "slides": ""})
    assert source == "player captions" and "[00:00] Good morning." in text
    assert fetch_sources.fetch_transcript({"video": "", "transcript": "", "slides": ""}) is None
    pages["https://c/Caption_en-US.vtt"] = b"WEBVTT\n"
    assert fetch_sources.fetch_transcript({"video": "https://v", "transcript": "", "slides": ""}) is None


def test_slide_with_several_videos_needs_an_explicit_choice():
    import pytest
    from capture_slide import pick_video

    assert pick_video(["ppt/media/a.mp4"], None, 5) == "ppt/media/a.mp4"
    assert pick_video(["ppt/media/a.mp4", "ppt/media/b.mp4"], 2, 5) == "ppt/media/b.mp4"
    with pytest.raises(SystemExit, match="2 embedded videos"):
        pick_video(["ppt/media/a.mp4", "ppt/media/b.mp4"], None, 5)
    with pytest.raises(SystemExit, match="no embedded video"):
        pick_video([], None, 5)
    with pytest.raises(SystemExit, match="1..2"):
        pick_video(["ppt/media/a.mp4", "ppt/media/b.mp4"], 3, 5)
    for videos in (["ppt/media/a.mp4"], ["ppt/media/a.mp4", "ppt/media/b.mp4"]):
        with pytest.raises(SystemExit, match="--video must be"):  # 0 is out of range, not "use the default"
            pick_video(videos, 0, 5)


def test_unreadable_deck_does_not_leave_older_slide_text(tmp_path):
    import pytest
    from fetch_sources import write_slides_text

    (tmp_path / "slides.md").write_text("## Slide 1 — from an older deck\n", encoding="utf-8")
    (tmp_path / "slides.pptx").write_bytes(b"not a zip")
    with pytest.raises(Exception):
        write_slides_text(tmp_path)
    assert not (tmp_path / "slides.md").exists()

    deck(tmp_path).replace(tmp_path / "slides.pptx")
    write_slides_text(tmp_path)
    assert "## Slide 1 — Shown first" in (tmp_path / "slides.md").read_text(encoding="utf-8")


def test_video_option_is_rejected_without_at(monkeypatch, capsys):
    import pytest
    import capture_slide

    monkeypatch.setattr("sys.argv", ["capture_slide.py", "BRK1", "3", "some-name", "--video", "2"])
    with pytest.raises(SystemExit) as exc:
        capture_slide.main()
    assert exc.value.code == 2 and "--video requires --at" in capsys.readouterr().err


def test_tab_characters_keep_words_apart():
    from slides_lib import paragraphs

    # DrawingML has no inline tab element (<a:tab> is a tab stop inside <a:tabLst>); tabs are characters in <a:t>.
    xml = '<a:p><a:pPr><a:tabLst><a:tab pos="914400" algn="l"/></a:tabLst></a:pPr><a:r><a:t>Left\tRight</a:t></a:r></a:p>'
    assert paragraphs(xml) == ["Left Right"]


def test_figure_snippet_escapes_the_slide_title():
    from capture_slide import figure_snippet

    snippet = figure_snippet("BRK1-x/a.jpg", 3, "A <b> & </figcaption>", at=11.2)
    assert "<figcaption>슬라이드 #3 (삽입 영상 11.2초) — A &lt;b&gt; &amp; &lt;/figcaption&gt;</figcaption>" in snippet
    assert "<figcaption>슬라이드 #3 — <슬라이드 제목></figcaption>" in figure_snippet("BRK1-x/a.jpg", 3, "")


def test_files_not_refreshed_are_reported(tmp_path):
    from fetch_sources import kept_from_earlier_run

    for name in ("catalog.md", "transcript.txt", "slides.pptx", "slides.md"):
        (tmp_path / name).write_text("x", encoding="utf-8")
    assert kept_from_earlier_run(tmp_path, {"catalog.md", "transcript.txt"}) == ["slides.pptx", "slides.md"]
    assert kept_from_earlier_run(tmp_path, {"catalog.md", "transcript.txt", "slides.pptx", "slides.md"}) == []
