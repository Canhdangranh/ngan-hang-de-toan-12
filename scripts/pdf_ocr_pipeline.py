#!/usr/bin/env python3
"""
Quy trình OCR từng trang PDF Toán -> LaTeX chuẩn ex_test + ID6 KNTT (Resumable).

Các bước:
  1. prepare <pdf_path> [--name <slug>] [--dpi 150]
       Tách từng trang PDF thành PNG (pages/page-001.png, ...), trích text gốc từng trang
       (text/page-001.txt), và tạo manifest.json quản lý trạng thái từng trang/chủ đề.
  2. status <slug>
       Xem tiến độ OCR / ghép file / QA của từng trang và từng chủ đề.
  3. compile-qa <slug> <tex_file>
       Biên dịch file .tex trong staging/ thành PDF xem trước và xuất PNG các trang có hình TikZ.
  4. promote <tex_file>
       Chuyển file .tex đã duyệt từ staging/ sang raw_exams/tex/ và đồng bộ bank/ + web/ + docs/.
"""

import argparse
import json
import pathlib
import re
import shutil
import subprocess
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
WORK_DIR = ROOT / "work_ocr"
STAGING_DIR = ROOT / "staging"
RAW_TEX_DIR = ROOT / "raw_exams" / "tex"


def run_cmd(cmd, cwd=None):
    return subprocess.run(cmd, cwd=cwd, capture_output=True, text=True, errors="replace")


def get_pdf_page_count(pdf_path: pathlib.Path) -> int:
    r = run_cmd(["pdfinfo", str(pdf_path)])
    if r.returncode == 0:
        m = re.search(r"Pages:\s+(\d+)", r.stdout)
        if m:
            return int(m.group(1))
    return 0


def cmd_prepare(args):
    pdf_path = pathlib.Path(args.pdf).resolve()
    if not pdf_path.exists():
        print(f"Lỗi: Không tìm thấy file PDF: {pdf_path}")
        sys.exit(1)

    slug = args.name or re.sub(r"[^a-zA-Z0-9_-]+", "_", pdf_path.stem).strip("_")
    doc_dir = WORK_DIR / slug
    pages_dir = doc_dir / "pages"
    text_dir = doc_dir / "text"
    ocr_dir = doc_dir / "ocr"
    for d in (pages_dir, text_dir, ocr_dir):
        d.mkdir(parents=True, exist_ok=True)

    # Copy PDF gốc vào work_ocr/<slug>/source.pdf để tiện tra cứu lại
    src_copy = doc_dir / "source.pdf"
    if not src_copy.exists():
        shutil.copy2(pdf_path, src_copy)

    total_pages = get_pdf_page_count(src_copy)
    print(f"Đang chuẩn bị '{slug}' ({total_pages} trang) ở DPI={args.dpi}...")

    # 1. Tách ảnh PNG từng trang (nếu chưa tách)
    existing_pngs = sorted(pages_dir.glob("page-*.png"))
    if len(existing_pngs) < total_pages or total_pages == 0:
        r = run_cmd(["pdftoppm", "-png", "-r", str(args.dpi), str(src_copy), str(pages_dir / "page")])
        if r.returncode != 0:
            print("Lỗi pdftoppm:", r.stderr)
            sys.exit(1)
        existing_pngs = sorted(pages_dir.glob("page-*.png"))
        total_pages = len(existing_pngs)

    # 2. Trích lớp text từng trang bằng pdftotext (nếu PDF có text vector)
    manifest_pages = []
    detected_sections = []
    for idx, png in enumerate(existing_pngs, start=1):
        txt_file = text_dir / f"page-{idx:03d}.txt"
        if not txt_file.exists():
            run_cmd(["pdftotext", "-f", str(idx), "-l", str(idx), "-layout", str(src_copy), str(txt_file)])
        txt_content = txt_file.read_text(encoding="utf-8", errors="replace") if txt_file.exists() else ""
        # Phát hiện nhanh tiêu đề Chủ đề / Phần để gom lô xử lý
        headings = []
        for line in txt_content.splitlines():
            s = line.strip()
            if re.match(r"^(PHẦN\s+[AB]|CHỦ\s+ĐỀ\s+\d+|Chương\s+[IVX]+)", s, re.IGNORECASE):
                headings.append(s)
        if headings:
            detected_sections.append({"page": idx, "headings": headings})

        ocr_file = ocr_dir / f"page-{idx:03d}.tex"
        manifest_pages.append({
            "page": idx,
            "image": str(png.relative_to(ROOT)),
            "text": str(txt_file.relative_to(ROOT)),
            "ocr_tex": str(ocr_file.relative_to(ROOT)),
            "text_chars": len(txt_content.strip()),
            "headings": headings,
            "status": "ocr_done" if ocr_file.exists() else "pending",
        })

    manifest = {
        "slug": slug,
        "source_pdf": str(src_copy.relative_to(ROOT)),
        "total_pages": total_pages,
        "dpi": args.dpi,
        "sections": detected_sections,
        "pages": manifest_pages,
    }
    manifest_path = doc_dir / "manifest.json"
    manifest_path.write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")

    print(f"Hoàn tất tách {total_pages} trang!")
    print(f"Manifest: {manifest_path}")
    print(f"Phát hiện {len(detected_sections)} trang đánh dấu Phần / Chương / Chủ đề:")
    for sec in detected_sections[:25]:
        print(f"  - Trang {sec['page']:3d}: {' | '.join(sec['headings'])}")


def cmd_status(args):
    manifest_path = WORK_DIR / args.slug / "manifest.json"
    if not manifest_path.exists():
        print(f"Không tìm thấy manifest cho '{args.slug}'. Hãy chạy prepare trước.")
        sys.exit(1)
    m = json.loads(manifest_path.read_text(encoding="utf-8"))
    counts = {}
    for p in m["pages"]:
        ocr_exists = (ROOT / p["ocr_tex"]).exists()
        st = "ocr_done" if ocr_exists else p.get("status", "pending")
        counts[st] = counts.get(st, 0) + 1
    print(f"Tài liệu: {m['slug']} ({m['total_pages']} trang)")
    for k, v in counts.items():
        print(f"  - {k}: {v} trang")


def cmd_promote(args):
    tex_path = pathlib.Path(args.tex_file).resolve()
    if not tex_path.exists():
        print(f"Không tìm thấy file: {tex_path}")
        sys.exit(1)
    RAW_TEX_DIR.mkdir(parents=True, exist_ok=True)
    dest = RAW_TEX_DIR / tex_path.name
    shutil.copy2(tex_path, dest)
    print(f"Đã nạp vào kho: {dest}")
    r = run_cmd([sys.executable, str(ROOT / "scripts" / "bank_manager.py"), "sync"], cwd=ROOT)
    print(r.stdout)
    if r.returncode != 0:
        print(r.stderr)
        sys.exit(1)
    # Đồng bộ web -> docs
    for item in (ROOT / "web").iterdir():
        target = ROOT / "docs" / item.name
        if item.is_dir():
            if target.exists():
                shutil.rmtree(target)
            shutil.copytree(item, target)
        else:
            shutil.copy2(item, target)
    print("Đã đồng bộ sang docs/ (GitHub Pages).")


def cmd_compile_qa(args):
    tex_path = pathlib.Path(args.tex_file).resolve()
    if not tex_path.exists():
        print(f"Không tìm thấy file: {tex_path}")
        sys.exit(1)
    stem = tex_path.stem
    build_dir = STAGING_DIR / f"_build_{stem}"
    shutil.rmtree(build_dir, ignore_errors=True)
    build_dir.mkdir(parents=True, exist_ok=True)
    rel_tex = tex_path.relative_to(ROOT)
    title = args.title or stem.replace("_", " ")
    wrapper = rf"""\documentclass[12pt,a4paper]{{article}}
\usepackage[utf8]{{inputenc}}
\usepackage[T5]{{fontenc}}
\usepackage[vietnamese]{{babel}}
\usepackage{{mathptmx}}
\usepackage[top=1.6cm,bottom=1.8cm,left=1.7cm,right=1.7cm]{{geometry}}
\usepackage{{fancyhdr,lastpage}}
\usepackage[loigiai]{{templates/my_extest}}

\pagestyle{{fancy}}
\fancyhf{{}}
\renewcommand{{\headrulewidth}}{{0pt}}
\renewcommand{{\footrulewidth}}{{0.4pt}}
\lfoot{{\footnotesize\textit{{LỚP TOÁN KHÔNG CHÁN -- GV: Nguyễn Đức Cảnh}}}}
\cfoot{{\footnotesize Trang \thepage/\pageref{{LastPage}}}}
\rfoot{{\footnotesize\textbf{{Đề cương HK1 Toán 12 (Iris Math)}}}}

\begin{{document}}
\noindent
\begin{{minipage}}[t]{{0.40\linewidth}}\centering
	\textbf{{LỚP TOÁN KHÔNG CHÁN}}\\
	\textbf{{GV: NGUYỄN ĐỨC CẢNH}}\\
	\rule{{2.8cm}}{{0.5pt}}
\end{{minipage}}\hfill
\begin{{minipage}}[t]{{0.58\linewidth}}\centering
	\textbf{{ĐỀ ÔN TẬP THEO CHỦ ĐỀ -- TOÁN 12 HK1}}\\
	\textbf{{\small {title}}}\\
	\textit{{\small (Bản kiểm duyệt lời giải chi tiết)}}
\end{{minipage}}
\par\medskip
\input{{{rel_tex}}}
\printanswerkey
\end{{document}}
"""
    wrap_path = build_dir / f"{stem}_wrap.tex"
    wrap_path.write_text(wrapper, encoding="utf-8")
    for _ in range(2):
        r = run_cmd(["pdflatex", "-interaction=nonstopmode", f"-output-directory={build_dir}", str(wrap_path)], cwd=ROOT)
    if r.returncode != 0:
        print("LỖI BIÊN DỊCH PDFLATEX:")
        for line in r.stdout.splitlines():
            if line.startswith("!") or "Error" in line:
                print(" ", line)
        print(r.stdout[-1200:])
        sys.exit(1)
    out_pdf = STAGING_DIR / f"{stem}_LoiGiai.pdf"
    shutil.copy2(build_dir / f"{stem}_wrap.pdf", out_pdf)
    png_dir = build_dir / "png"
    png_dir.mkdir(exist_ok=True)
    run_cmd(["pdftoppm", "-png", "-r", "120", str(out_pdf), str(png_dir / "p")])
    pngs = sorted(png_dir.glob("p-*.png"))
    print(f"OK: {out_pdf} ({len(pngs)} trang)")
    print(f"PNG QA dir: {png_dir}")


def main():
    parser = argparse.ArgumentParser(description="Pipeline OCR từng trang PDF Toán -> LaTeX")
    sub = parser.add_subparsers(dest="cmd", required=True)

    p_prep = sub.add_parser("prepare", help="Tách PDF thành từng trang PNG + text + manifest.json")
    p_prep.add_argument("pdf", help="Đường dẫn file PDF đầu vào")
    p_prep.add_argument("--name", default="", help="Tên ngắn (slug) cho bộ tài liệu")
    p_prep.add_argument("--dpi", type=int, default=150, help="Độ phân giải ảnh PNG (mặc định 150)")
    p_prep.set_defaults(func=cmd_prepare)

    p_st = sub.add_parser("status", help="Xem tiến độ OCR của tài liệu")
    p_st.add_argument("slug", help="Tên slug của tài liệu")
    p_st.set_defaults(func=cmd_status)

    p_qa = sub.add_parser("compile-qa", help="Biên dịch file .tex trong staging/ sang PDF xem trước + PNG QA")
    p_qa.add_argument("tex_file", help="Đường dẫn file .tex trong staging/")
    p_qa.add_argument("--title", default="", help="Tiêu đề chủ đề trên đầu trang")
    p_qa.set_defaults(func=cmd_compile_qa)

    p_pro = sub.add_parser("promote", help="Đẩy file .tex đã duyệt vào kho chính và đồng bộ")
    p_pro.add_argument("tex_file", help="Đường dẫn file .tex trong staging/")
    p_pro.set_defaults(func=cmd_promote)

    args = parser.parse_args()
    args.func(args)


if __name__ == "__main__":
    main()
