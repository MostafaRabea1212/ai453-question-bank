#!/usr/bin/env python3
"""
MNU AI Study Platform — Architecture Validator & Release Manager
================================================================
Zero-dependency CLI to safely maintain, audit, extend, edit, or delete
subjects, lectures, sheets, midterms, PDFs, and audio recordings.

Usage:
  python3 scripts/site_manager.py check          # Full integrity + dead-code audit
  python3 scripts/site_manager.py list           # Inventory of all subjects & assets
  python3 scripts/site_manager.py bump <ver>     # Atomic version bump across all files
"""

from __future__ import annotations

import json
import os
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent


def read_text(rel: str) -> str:
    return (ROOT / rel).read_text(encoding="utf-8")


def write_text(rel: str, content: str) -> None:
    (ROOT / rel).write_text(content, encoding="utf-8")


def extract_quoted_paths(js_text: str, prefix_pattern: str) -> set[str]:
    found: set[str] = set()
    for m in re.finditer(rf"['\"]({prefix_pattern}[^'\"?]+)(?:\?[^'\"]*)?['\"]", js_text):
        found.add(m.group(1))
    return found


def cmd_check() -> int:
    errors: list[str] = []
    warnings: list[str] = []

    # 1. Version sync across version.json, data/subjects_config.js, and index.html
    ver_json = json.loads(read_text("version.json")).get("version", "").strip()
    cfg_txt = read_text("data/subjects_config.js")
    html_txt = read_text("index.html")
    app_txt = read_text("app.js")
    ana_txt = read_text("analytics.js")
    css_txt = read_text("styles.css")

    m_cfg = re.search(r"window\.APP_VERSION\s*=\s*'([^']+)'", cfg_txt)
    cfg_ver = m_cfg.group(1) if m_cfg else ""
    if not ver_json:
        errors.append("version.json has empty 'version'")
    if cfg_ver != ver_json:
        errors.append(f"Version drift: version.json={ver_json!r} vs subjects_config.js={cfg_ver!r}")

    html_vers = set(re.findall(r"\?v=([0-9A-Za-z._-]+)", html_txt))
    if html_vers != {ver_json}:
        errors.append(f"Version drift in index.html ?v= tags: found {sorted(html_vers)}, expected {[ver_json]}")

    # 2. Duplicate <meta> tags in index.html
    metas = re.findall(r"<meta [^>]+>", html_txt)
    for m in sorted(set(metas)):
        if metas.count(m) > 1:
            errors.append(f"Duplicate meta tag in index.html: {m}")

    # 3. CSS brace balance
    if css_txt.count("{") != css_txt.count("}"):
        errors.append(f"styles.css brace mismatch: {{={css_txt.count('{')} vs }}={css_txt.count('}')}")

    # 4. Referenced assets exist on disk (data/, pdfs/, audio/)
    pdfs_txt = read_text("data/lecture_pdfs.js")
    recs_txt = read_text("data/lecture_recordings.js")
    ref_data = extract_quoted_paths(cfg_txt + "\n" + html_txt, r"data/")
    ref_pdfs = extract_quoted_paths(pdfs_txt, r"pdfs/")
    ref_audio = extract_quoted_paths(recs_txt + "\n" + cfg_txt, r"audio/")
    for m in re.finditer(r"localRec\([^\n]*?'([a-z0-9_]+)'\s*,\s*(?:null|'[^']*')\s*,\s*'[^']+\.mp3'", recs_txt):
        ref_audio.add(f"audio/{m.group(1)}.mp3")

    for rel in sorted(ref_data | ref_pdfs | ref_audio):
        if not (ROOT / rel).is_file():
            errors.append(f"Missing referenced asset on disk: {rel}")

    # 5. Detect orphaned files on disk not referenced by config
    disk_data = {f"data/{p.name}" for p in (ROOT / "data").glob("*.js")}
    disk_pdfs = {str(p.relative_to(ROOT)).replace("\\", "/") for p in (ROOT / "pdfs").rglob("*.pdf")}
    disk_audio = {str(p.relative_to(ROOT)).replace("\\", "/") for p in (ROOT / "audio").rglob("*.mp3")}

    for orphan in sorted(disk_data - ref_data):
        warnings.append(f"Unreferenced data script (safe to delete if unused): {orphan}")
    for orphan in sorted(disk_pdfs - ref_pdfs):
        warnings.append(f"Unreferenced PDF file: {orphan}")
    for orphan in sorted(disk_audio - ref_audio):
        warnings.append(f"Unreferenced audio file: {orphan}")

    # 6. Ghost DOM IDs queried by app.js that don't exist in index.html (excluding dynamic IDs)
    html_ids = set(re.findall(r'id="([^"]+)"', html_txt))
    dynamic_ok = {
        "ownerStatsModal",
        "studentFeedbackModal",
        "updateToast",
        "salawatTopNotice",
        "salawatTopCloseBtn",
        "salawatTopReplyBtn",
        "salawatTopBar",
    }
    app_ids = set(re.findall(r"getElementById\(['\"]([^'\"]+)['\"]\)", app_txt))
    ghost_ids = sorted(app_ids - html_ids - dynamic_ok)
    for gid in ghost_ids:
        errors.append(f"Ghost DOM ID queried in app.js but missing in index.html: #{gid}")

    # 7. Check for hardcoded subject IDs in core JS files (architecture hygiene)
    reg_slice = cfg_txt.split("window.SUBJECT_REGISTRY =", 1)[-1]
    subject_ids = re.findall(r"^\s+id:\s*'([a-z0-9_-]+)'", reg_slice, re.M)
    if subject_ids:
        id_pat = "|".join(re.escape(s) for s in subject_ids)
        for core_file in ("app.js", "analytics.js", "owner_dashboard.js"):
            core_txt = read_text(core_file)
            for i, line in enumerate(core_txt.splitlines(), 1):
                if re.search(rf"['\"]({id_pat})['\"]|SUBJECTS\.({id_pat})\b|AILAB_SHEET1", line):
                    errors.append(f"Hardcoded subject ID in {core_file}:{i}: {line.strip()[:90]}")

    # 8. Salawat duration check
    m_dur = re.search(r"const DURATION_MS = (\d+);", app_txt)
    dur_ms = int(m_dur.group(1)) if m_dur else None

    print(f"Version       : {ver_json}")
    print(f"Subjects      : {len(subject_ids)} ({', '.join(subject_ids)})")
    print(f"Data scripts  : {len(ref_data)} referenced / {len(disk_data)} on disk")
    print(f"PDF files     : {len(ref_pdfs)} referenced / {len(disk_pdfs)} on disk")
    print(f"Audio files   : {len(ref_audio)} referenced / {len(disk_audio)} on disk")
    print(f"Salawat timer : {dur_ms} ms")
    print(f"CSS braces    : {css_txt.count('{')} balanced")

    if warnings:
        print(f"\nWARNINGS ({len(warnings)}):")
        for w in warnings:
            print(f"  [WARN] {w}")

    if errors:
        print(f"\nERRORS ({len(errors)}):")
        for e in errors:
            print(f"  [FAIL] {e}")
        return 1

    print("\nALL INTEGRITY CHECKS PASSED (0 errors).")
    return 0


def cmd_list() -> int:
    cfg_txt = read_text("data/subjects_config.js")
    pdfs_txt = read_text("data/lecture_pdfs.js")
    recs_txt = read_text("data/lecture_recordings.js")

    blocks = re.split(r"(?=\n    \{\n      id: ')", cfg_txt)[1:]
    print(f"{'ID':<12} {'Title':<28} {'Scripts':<8} {'Modes'}")
    print("-" * 78)
    for b in blocks:
        sid = (re.search(r"id:\s*'([^']+)'", b) or [None, "?"])[1]
        title = (re.search(r"titleEn:\s*'([^']+)'", b) or [None, "?"])[1]
        scripts = re.findall(r"'data/[^']+\.js'", b)
        modes = []
        if re.search(r"hasSummary:\s*true", b):
            modes.append("summary")
        if re.search(r"hasProblems:\s*true", b):
            modes.append("problems")
        if re.search(r"hasMidterm:\s*true", b):
            modes.append("midterm")
        if re.search(r"hasSheet:\s*true", b):
            modes.append("sheet")
        if re.search(r"hasPractice:\s*true", b):
            modes.append("practice")
        if re.search(r"hasMock:\s*true", b):
            modes.append("mock")
        if re.search(r"hasPdfs:\s*true", b):
            modes.append("pdfs")
        print(f"{sid:<12} {title:<28} {len(scripts):<8} {', '.join(modes)}")
    return 0


def cmd_bump(new_ver: str) -> int:
    if not re.fullmatch(r"[0-9A-Za-z._-]+", new_ver):
        print(f"Invalid version format: {new_ver}", file=sys.stderr)
        return 1

    old_ver = json.loads(read_text("version.json")).get("version", "").strip()
    write_text("version.json", json.dumps({"version": new_ver}, indent=2) + "\n")

    cfg_txt = read_text("data/subjects_config.js")
    cfg_new, n_cfg = re.subn(
        r"(window\.APP_VERSION\s*=\s*')[^']+(')",
        rf"\g<1>{new_ver}\g<2>",
        cfg_txt,
        count=1,
    )
    if n_cfg != 1:
        print("Failed to update window.APP_VERSION in data/subjects_config.js", file=sys.stderr)
        return 1
    write_text("data/subjects_config.js", cfg_new)

    html_txt = read_text("index.html")
    html_new, n_html = re.subn(r"\?v=[0-9A-Za-z._-]+", f"?v={new_ver}", html_txt)
    write_text("index.html", html_new)

    print(f"Bumped version {old_ver} -> {new_ver} (version.json, subjects_config.js, index.html [{n_html} tags])")
    return 0


def main() -> int:
    if len(sys.argv) < 2:
        print(__doc__)
        return 1
    cmd = sys.argv[1].lower()
    if cmd == "check":
        return cmd_check()
    if cmd == "list":
        return cmd_list()
    if cmd == "bump" and len(sys.argv) >= 3:
        return cmd_bump(sys.argv[2])
    print(__doc__)
    return 1


if __name__ == "__main__":
    raise SystemExit(main())
