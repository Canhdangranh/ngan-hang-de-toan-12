#!/usr/bin/env python3
"""
Đồng bộ thư mục ngân hàng đề Toán 12 (KNTT) lên Google Drive bằng CLI `gdrive`.

Cách dùng:
  python3 scripts/sync_drive.py
  python3 scripts/sync_drive.py --folder-id 1_BzmUJaKBGOFi8zuZwz0KbtRwBe9wEWz
"""

import argparse
import json
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DEFAULT_DRIVE_FOLDER_ID = "1_BzmUJaKBGOFi8zuZwz0KbtRwBe9wEWz"
IGNORE_NAMES = {".DS_Store", "__pycache__", ".git", "output"}
IGNORE_EXTS = {".aux", ".log", ".out", ".toc", ".synctex.gz", ".pyc"}
FOLDER_MIME = "application/vnd.google-apps.folder"
ID_RE = re.compile(r"\(ID:\s*([A-Za-z0-9_-]+)\)")


def run_gdrive(args):
    proc = subprocess.run(["gdrive"] + args, capture_output=True, text=True)
    if proc.returncode != 0:
        raise RuntimeError(f"gdrive {' '.join(args)} failed:\n{proc.stderr or proc.stdout}")
    return proc.stdout.strip()


def list_children(folder_id):
    out = run_gdrive(["readonly", "ls", folder_id, "--json"])
    if not out or out == "null":
        return {}
    items = json.loads(out)
    return {item["name"]: item for item in items}


def ensure_folder(name, parent_id, existing):
    if name in existing and existing[name].get("mimeType") == FOLDER_MIME:
        return existing[name]["id"]
    out = run_gdrive(["mutate", "mkdir", name, "--parent", parent_id])
    m = ID_RE.search(out)
    if not m:
        raise RuntimeError(f"Could not parse folder ID from: {out}")
    return m.group(1)


def sync_dir(local_dir: Path, drive_folder_id: str, stats: dict):
    existing = list_children(drive_folder_id)
    for entry in sorted(local_dir.iterdir()):
        if entry.name in IGNORE_NAMES or entry.name.startswith("."):
            continue
        if entry.is_dir():
            sub_id = ensure_folder(entry.name, drive_folder_id, existing)
            sync_dir(entry, sub_id, stats)
        elif entry.is_file():
            if entry.suffix in IGNORE_EXTS:
                continue
            if entry.name in existing and existing[entry.name].get("mimeType") != FOLDER_MIME:
                file_id = existing[entry.name]["id"]
                run_gdrive(["mutate", "update", file_id, str(entry)])
                stats["updated"] += 1
                print(f"  [Cập nhật] {entry.relative_to(ROOT)}")
            else:
                run_gdrive(["mutate", "upload", str(entry), "--parent", drive_folder_id])
                stats["uploaded"] += 1
                print(f"  [Tải lên ] {entry.relative_to(ROOT)}")


def main():
    parser = argparse.ArgumentParser(description="Đồng bộ ngân hàng đề lên Google Drive")
    parser.add_argument("--folder-id", default=DEFAULT_DRIVE_FOLDER_ID, help="Drive folder ID gốc")
    args = parser.parse_args()

    stats = {"uploaded": 0, "updated": 0}
    print(f"Bắt đầu đồng bộ {ROOT} -> Drive folder {args.folder_id} ...")
    sync_dir(ROOT, args.folder_id, stats)
    print(f"Hoàn tất! Đã tải lên {stats['uploaded']} file mới, cập nhật {stats['updated']} file.")
    print(f"Link thư mục: https://drive.google.com/drive/folders/{args.folder_id}")


if __name__ == "__main__":
    main()
