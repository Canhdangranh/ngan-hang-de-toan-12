// Tự động sinh bởi scripts/bank_manager.py sync
window.BANK_DATA = {
  "total": 176,
  "matrix": {
    "name": "Ma trận kiểm tra cuối HK1 Toán 12 - KNTT (Phụ lục 7)",
    "total_questions": 22,
    "scoring": {
      "MC": 0.25,
      "TF": 1.0,
      "SA": 0.5
    },
    "slots": [
      {
        "chapter": "2D1",
        "type": "MC",
        "count": 6,
        "label": "Chương I - Trắc nghiệm 4 phương án"
      },
      {
        "chapter": "2H2",
        "type": "MC",
        "count": 3,
        "label": "Chương II - Trắc nghiệm 4 phương án"
      },
      {
        "chapter": "2D3",
        "type": "MC",
        "count": 3,
        "label": "Chương III - Trắc nghiệm 4 phương án"
      },
      {
        "chapter": "2D1",
        "type": "TF",
        "count": 2,
        "label": "Chương I - Trắc nghiệm đúng sai"
      },
      {
        "chapter": "2H2",
        "type": "TF",
        "count": 1,
        "label": "Chương II - Trắc nghiệm đúng sai"
      },
      {
        "chapter": "2D3",
        "type": "TF",
        "count": 1,
        "label": "Chương III - Trắc nghiệm đúng sai"
      },
      {
        "chapter": "2D1",
        "type": "SA",
        "count": 3,
        "label": "Chương I - Trả lời ngắn"
      },
      {
        "chapter": "2H2",
        "type": "SA",
        "count": 2,
        "label": "Chương II - Trả lời ngắn"
      },
      {
        "chapter": "2D3",
        "type": "SA",
        "count": 1,
        "label": "Chương III - Trả lời ngắn"
      }
    ]
  },
  "standaloneStyle": "%=============================================================================\n% my_extest.sty - Gói LaTeX độc lập tương thích chuẩn ex_test (GDPT 2018)\n% Hỗ trợ pdfLaTeX (font Times tiếng Việt T5), không cần ex_test.sty bên ngoài.\n%\n% Tùy chọn gói:\n%   \\usepackage[dethi]{my_extest}   : Chỉ in đề thi (ẩn đáp án & lời giải)\n%   \\usepackage[dapan]{my_extest}   : In đề + đánh dấu đáp án + bảng đáp án\n%   \\usepackage[loigiai]{my_extest} : In đề + đáp án + lời giải chi tiết + bảng đáp án\n%=============================================================================\n\n\\usepackage{xcolor}\n\\usepackage{etoolbox}\n\\usepackage{amsmath,amssymb}\n\\usepackage{enumitem}\n\\usepackage{tikz,tkz-tab}\n\\usepackage{tcolorbox}\n\\tcbuselibrary{skins,breakable}\n\n% --- Tùy chọn chế độ hiển thị ---\n\\newif\\ifmyex@showans\n\\newif\\ifmyex@showsol\n\\myex@showansfalse\n\\myex@showsolfalse\n\n\n% --- Bảng màu chủ đạo (dễ đổi theo sở thích) ---\n\\definecolor{exPrimary}{RGB}{15, 76, 129}     % Xanh navy đậm (nhãn Câu)\n\\definecolor{exAccent}{RGB}{192, 38, 38}      % Đỏ đậm (đáp án đúng)\n\\definecolor{exTeal}{RGB}{13, 115, 119}       % Xanh ngọc (đáp án trả lời ngắn)\n\\definecolor{exSolBg}{RGB}{246, 249, 252}     % Nền nhẹ cho lời giải\n\\definecolor{exSolLine}{RGB}{52, 116, 173}    % Viền trái lời giải\n\n% --- Bộ đếm & lưu trữ bảng đáp án tự động ---\n\\newcounter{exnum}\n\\newcounter{myex@mccount}\n\\newcounter{myex@tfcount}\n\\newcounter{myex@sacount}\n\\newcommand{\\myex@mclist}{}\n\\newcommand{\\myex@tflist}{}\n\\newcommand{\\myex@salist}{}\n\n\\newcommand{\\resetex}{\\setcounter{exnum}{0}}\n\n% Tương thích lệnh mở/đóng file đáp án của ex_test\n\\NewDocumentCommand{\\Opensolutionfile}{m o}{\\setcounter{exnum}{0}}\n\\NewDocumentCommand{\\Closesolutionfile}{m}{}\n\n% Macro toán học quen thuộc của ex_test\n\\providecommand{\\hoac}[1]{\\left[\\begin{aligned}#1\\end{aligned}\\right.}\n\\providecommand{\\heva}[1]{\\left\\{\\begin{aligned}#1\\end{aligned}\\right.}\n\n% --- Môi trường câu hỏi \\begin{ex} ... \\end{ex} ---\n\\newenvironment{ex}{%\n\t\\par\\medskip\\noindent%\n\t\\refstepcounter{exnum}%\n\t\\textbf{\\color{exPrimary}Câu \\theexnum.}~%\n}{\\par\\smallskip}\n\n% --- Kiểm tra \\True an toàn (không lỗi với công thức toán phức tạp) ---\n\\newif\\ifmyex@istrue\n\\newcommand{\\myex@settrue}{\\global\\myex@istruetrue}\n\\newcommand{\\True}{\\relax}\n\n\\newcommand{\\myex@checktrue}[1]{%\n\t\\global\\myex@istruefalse\n\t\\setbox0=\\hbox{\\let\\True\\myex@settrue #1}%\n}\n\n% --- Căn lề phương án trắc nghiệm 4 lựa chọn (\\choice) tự động 1 / 2 / 4 cột ---\n\\newlength{\\myex@wA}\n\\newlength{\\myex@wB}\n\\newlength{\\myex@wC}\n\\newlength{\\myex@wD}\n\\newlength{\\myex@wmax}\n\n\\newcommand{\\myex@fmtopt}[2]{%\n\t% #1 = chữ cái (A/B/C/D), #2 = nội dung phương án\n\t\\myex@checktrue{#2}%\n\t\\ifmyex@istrue\n\t\t\\ifmyex@showans\n\t\t\t\\textbf{\\color{exAccent}\\underline{#1.}}~{\\let\\True\\relax #2}%\n\t\t\\else\n\t\t\t\\textbf{#1.}~{\\let\\True\\relax #2}%\n\t\t\\fi\n\t\\else\n\t\t\\textbf{#1.}~{\\let\\True\\relax #2}%\n\t\\fi\n}\n\n\\newcommand{\\choice}[4]{%\n\t% Ghi nhận đáp án đúng vào bảng đáp án Phần I\n\t\\def\\myex@curans{?}%\n\t\\myex@checktrue{#1}\\ifmyex@istrue\\def\\myex@curans{A}\\fi\n\t\\myex@checktrue{#2}\\ifmyex@istrue\\def\\myex@curans{B}\\fi\n\t\\myex@checktrue{#3}\\ifmyex@istrue\\def\\myex@curans{C}\\fi\n\t\\myex@checktrue{#4}\\ifmyex@istrue\\def\\myex@curans{D}\\fi\n\t\\stepcounter{myex@mccount}%\n\t\\protected@xappto\\myex@mclist{\\textbf{\\theexnum.}\\,\\myex@curans\\quad}%%\n\t% Đo độ rộng 4 phương án để tự chọn bố cục 4 / 2 / 1 cột\n\t\\settowidth{\\myex@wA}{\\textbf{A.}~{\\let\\True\\relax #1}}%\n\t\\settowidth{\\myex@wB}{\\textbf{B.}~{\\let\\True\\relax #2}}%\n\t\\settowidth{\\myex@wC}{\\textbf{C.}~{\\let\\True\\relax #3}}%\n\t\\settowidth{\\myex@wD}{\\textbf{D.}~{\\let\\True\\relax #4}}%\n\t\\myex@wmax=\\myex@wA\n\t\\ifdim\\myex@wB>\\myex@wmax \\myex@wmax=\\myex@wB \\fi\n\t\\ifdim\\myex@wC>\\myex@wmax \\myex@wmax=\\myex@wC \\fi\n\t\\ifdim\\myex@wD>\\myex@wmax \\myex@wmax=\\myex@wD \\fi\n\t\\par\\smallskip\\noindent\n\t\\ifdim\\myex@wmax<0.22\\linewidth\n\t\t% 4 cột trên 1 hàng\n\t\t\\makebox[0.245\\linewidth][l]{\\myex@fmtopt{A}{#1}}%\n\t\t\\makebox[0.245\\linewidth][l]{\\myex@fmtopt{B}{#2}}%\n\t\t\\makebox[0.245\\linewidth][l]{\\myex@fmtopt{C}{#3}}%\n\t\t\\makebox[0.245\\linewidth][l]{\\myex@fmtopt{D}{#4}}\\par\n\t\\else\\ifdim\\myex@wmax<0.45\\linewidth\n\t\t% 2 cột trên 2 hàng\n\t\t\\makebox[0.49\\linewidth][l]{\\myex@fmtopt{A}{#1}}%\n\t\t\\makebox[0.49\\linewidth][l]{\\myex@fmtopt{B}{#2}}\\\\[2pt]\n\t\t\\makebox[0.49\\linewidth][l]{\\myex@fmtopt{C}{#3}}%\n\t\t\\makebox[0.49\\linewidth][l]{\\myex@fmtopt{D}{#4}}\\par\n\t\\else\n\t\t% 1 cột trên 4 hàng\n\t\t\\begin{enumerate}[label=\\textbf{\\Alph*.}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\t\\item[\\myex@checktrue{#1}\\ifmyex@istrue\\ifmyex@showans\\textbf{\\color{exAccent}\\underline{A.}}\\else\\textbf{A.}\\fi\\else\\textbf{A.}\\fi] {\\let\\True\\relax #1}\n\t\t\t\\item[\\myex@checktrue{#2}\\ifmyex@istrue\\ifmyex@showans\\textbf{\\color{exAccent}\\underline{B.}}\\else\\textbf{B.}\\fi\\else\\textbf{B.}\\fi] {\\let\\True\\relax #2}\n\t\t\t\\item[\\myex@checktrue{#3}\\ifmyex@istrue\\ifmyex@showans\\textbf{\\color{exAccent}\\underline{C.}}\\else\\textbf{C.}\\fi\\else\\textbf{C.}\\fi] {\\let\\True\\relax #3}\n\t\t\t\\item[\\myex@checktrue{#4}\\ifmyex@istrue\\ifmyex@showans\\textbf{\\color{exAccent}\\underline{D.}}\\else\\textbf{D.}\\fi\\else\\textbf{D.}\\fi] {\\let\\True\\relax #4}\n\t\t\\end{enumerate}\n\t\\fi\\fi\n}\n\n% --- Câu trắc nghiệm đúng sai (\\choiceTF) ---\n\\newcommand{\\myex@fmttf}[2]{%\n\t\\myex@checktrue{#2}%\n\t\\ifmyex@istrue\n\t\t\\ifmyex@showans\n\t\t\t\\textbf{\\color{exAccent}#1)~[Đ]}~{\\let\\True\\relax #2}%\n\t\t\\else\n\t\t\t\\textbf{#1)}~{\\let\\True\\relax #2}%\n\t\t\\fi\n\t\\else\n\t\t\\ifmyex@showans\n\t\t\t\\textbf{#1)~[S]}~{\\let\\True\\relax #2}%\n\t\t\\else\n\t\t\t\\textbf{#1)}~{\\let\\True\\relax #2}%\n\t\t\\fi\n\t\\fi\n}\n\n\\newcommand{\\choiceTF}[4]{%\n\t\\def\\myex@tfa{S}\\myex@checktrue{#1}\\ifmyex@istrue\\def\\myex@tfa{Đ}\\fi\n\t\\def\\myex@tfb{S}\\myex@checktrue{#2}\\ifmyex@istrue\\def\\myex@tfb{Đ}\\fi\n\t\\def\\myex@tfc{S}\\myex@checktrue{#3}\\ifmyex@istrue\\def\\myex@tfc{Đ}\\fi\n\t\\def\\myex@tfd{S}\\myex@checktrue{#4}\\ifmyex@istrue\\def\\myex@tfd{Đ}\\fi\n\t\\stepcounter{myex@tfcount}%\n\t\\protected@xappto\\myex@tflist{\\textbf{Câu \\theexnum:} \\myex@tfa\\myex@tfb\\myex@tfc\\myex@tfd\\quad}%%\n\t\\begin{list}{}{\\leftmargin=1.8em \\itemsep=2pt \\topsep=3pt \\parsep=0pt}\n\t\t\\item \\myex@fmttf{a}{#1}\n\t\t\\item \\myex@fmttf{b}{#2}\n\t\t\\item \\myex@fmttf{c}{#3}\n\t\t\\item \\myex@fmttf{d}{#4}\n\t\\end{list}%\n}\n\n% --- Câu trả lời ngắn (\\shortans) ---\n\\NewDocumentCommand{\\shortans}{o m}{%\n\t\\stepcounter{myex@sacount}%\n\t\\protected@xappto\\myex@salist{\\textbf{Câu \\theexnum:} \\unexpanded{#2}\\quad}%%\n\t\\ifmyex@showans\n\t\t\\par\\smallskip\\noindent%\n\t\t\\textbf{\\color{exTeal}Đáp án:}~\\fbox{\\textbf{\\color{exTeal}#2}}\\par\n\t\\fi\n}\n\n% --- Lời giải chi tiết (\\loigiai) ---\n\\newcommand{\\loigiai}[1]{%\n\t\\ifmyex@showsol\n\t\t\\begin{tcolorbox}[\n\t\t\tbreakable,\n\t\t\tenhanced,\n\t\t\tcolback=exSolBg,\n\t\t\tcolframe=exSolBg,\n\t\t\tborderline west={2pt}{0pt}{exSolLine},\n\t\t\tleft=6pt, right=6pt, top=4pt, bottom=4pt,\n\t\t\tbefore skip=4pt, after skip=6pt,\n\t\t\tboxrule=0pt, arc=2pt\n\t\t]\n\t\t\t\\noindent\\textbf{\\textit{\\color{exPrimary}Lời giải.}}~#1\n\t\t\\end{tcolorbox}\n\t\\fi\n}\n\n% --- Danh sách ý trong lời giải Đúng/Sai ---\n\\newenvironment{itemchoice}{%\n\t\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.6em, itemsep=2pt, topsep=3pt]\n}{\\end{enumerate}}\n\\newcommand{\\itemch}{\\item}\n\n% --- Đặt chữ và hình song song (\\immini) ---\n\\NewDocumentCommand{\\immini}{o m m}{%\n\t\\par\\noindent\n\t\\begin{minipage}[t]{0.64\\linewidth}#2\\end{minipage}\\hfill\n\t\\begin{minipage}[t]{0.33\\linewidth}\\centering\\vspace{0pt}#3\\end{minipage}\\par\n}\n\n% --- Tự động in BẢNG ĐÁP ÁN cuối đề (chỉ hiện ở chế độ dapan / loigiai) ---\n\\newcommand{\\printanswerkey}{%\n\t\\ifmyex@showans\n\t\t\\par\\bigskip\n\t\t\\begin{tcolorbox}[\n\t\t\tbreakable,\n\t\t\tenhanced,\n\t\t\ttitle={\\textbf{BẢNG ĐÁP ÁN TỰ ĐỘNG}},\n\t\t\tcolback=white,\n\t\t\tcolframe=exPrimary,\n\t\t\tcoltitle=white,\n\t\t\tfonttitle=\\bfseries,\n\t\t\tarc=3pt, boxrule=0.8pt\n\t\t]\n\t\t\t\\ifnum\\value{myex@mccount}>0\n\t\t\t\t\\noindent\\textbf{\\color{exPrimary}Phần I (Nhiều phương án):}\\\\[3pt]\n\t\t\t\t\\myex@mclist\\par\\medskip\n\t\t\t\\fi\n\t\t\t\\ifnum\\value{myex@tfcount}>0\n\t\t\t\t\\noindent\\textbf{\\color{exPrimary}Phần II (Đúng / Sai):}\\\\[3pt]\n\t\t\t\t\\myex@tflist\\par\\medskip\n\t\t\t\\fi\n\t\t\t\\ifnum\\value{myex@sacount}>0\n\t\t\t\t\\noindent\\textbf{\\color{exPrimary}Phần III (Trả lời ngắn):}\\\\[3pt]\n\t\t\t\t\\myex@salist\\par\n\t\t\t\\fi\n\t\t\\end{tcolorbox}\n\t\\fi\n}",
  "lessons": [
    {
      "chapter": "2D1",
      "lesson": "1",
      "chapterName": "Chương I",
      "lessonName": "Bài 1. Tính đơn điệu và cực trị của hàm số"
    },
    {
      "chapter": "2D1",
      "lesson": "2",
      "chapterName": "Chương I",
      "lessonName": "Bài 2. Giá trị lớn nhất và giá trị nhỏ nhất của hàm số"
    },
    {
      "chapter": "2D1",
      "lesson": "3",
      "chapterName": "Chương I",
      "lessonName": "Bài 3. Đường tiệm cận của đồ thị hàm số"
    },
    {
      "chapter": "2D1",
      "lesson": "4",
      "chapterName": "Chương I",
      "lessonName": "Bài 4. Khảo sát sự biến thiên và vẽ đồ thị của hàm số"
    },
    {
      "chapter": "2D1",
      "lesson": "5",
      "chapterName": "Chương I",
      "lessonName": "Bài 5. Ứng dụng đạo hàm giải quyết vấn đề thực tiễn"
    },
    {
      "chapter": "2H2",
      "lesson": "1",
      "chapterName": "Chương II",
      "lessonName": "Bài 6. Vectơ trong không gian"
    },
    {
      "chapter": "2H2",
      "lesson": "2",
      "chapterName": "Chương II",
      "lessonName": "Bài 7. Hệ trục tọa độ trong không gian"
    },
    {
      "chapter": "2H2",
      "lesson": "3",
      "chapterName": "Chương II",
      "lessonName": "Bài 8. Biểu thức tọa độ của các phép toán vectơ"
    },
    {
      "chapter": "2D3",
      "lesson": "1",
      "chapterName": "Chương III",
      "lessonName": "Bài 9. Khoảng biến thiên và khoảng tứ phân vị"
    },
    {
      "chapter": "2D3",
      "lesson": "2",
      "chapterName": "Chương III",
      "lessonName": "Bài 10. Phương sai và độ lệch chuẩn"
    }
  ],
  "questions": [
    {
      "uid": "6c8215a4e6",
      "id6": "2D1N1-2",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "1",
      "lessonName": "Bài 1. Tính đơn điệu và cực trị của hàm số",
      "level": "N",
      "form": "2",
      "qtype": "MC",
      "source": "Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Hà Nội - Mã 1205",
      "figures": [
        "figures/fig_3839e603d98b.svg"
      ],
      "stem": "Cho hàm số $y=f(x)$ có đồ thị như hình vẽ. Hàm số đã cho nghịch biến trên khoảng nào dưới đây?",
      "options": [
        {
          "label": "A",
          "text": "$(-\\infty;-1)$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$(-1;1)$",
          "isTrue": true
        },
        {
          "label": "C",
          "text": "$(-2;2)$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$(1;+\\infty)$",
          "isTrue": false
        }
      ],
      "answer": "B",
      "solution": "Từ đồ thị, trên khoảng $(-1;1)$ đồ thị đi xuống từ trái sang phải nên hàm số nghịch biến trên khoảng $(-1;1)$.",
      "rawLatex": "\\begin{ex}%[2D1N1-2][Nguồn: Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Hà Nội - Mã 1205]\n\t\\immini{\n\t\tCho hàm số $y=f(x)$ có đồ thị như hình vẽ. Hàm số đã cho nghịch biến trên khoảng nào dưới đây?\n\t\t\\choice\n\t\t{$(-\\infty;-1)$}\n\t\t{\\True $(-1;1)$}\n\t\t{$(-2;2)$}\n\t\t{$(1;+\\infty)$}\n\t}{\n\t\t\\begin{tikzpicture}[scale=0.65, >=stealth, font=\\footnotesize]\n\t\t\t\\draw[->] (-2.4,0) -- (2.4,0) node[below]{$x$};\n\t\t\t\\draw[->] (0,-2.6) -- (0,2.8) node[right]{$y$};\n\t\t\t\\node[below left] at (0,0) {$O$};\n\t\t\t\\draw[thick, smooth, samples=100, domain=-1.98:1.98] plot (\\x, {(\\x)^3 - 3*(\\x)});\n\t\t\t\\draw[dashed] (-1,0) node[below]{$-1$} -- (-1,2) -- (0,2) node[right]{$2$};\n\t\t\t\\draw[dashed] (1,0) node[above]{$1$} -- (1,-2) -- (0,-2) node[left]{$-2$};\n\t\t\\end{tikzpicture}\n\t}\n\t\\loigiai{\n\t\tTừ đồ thị, trên khoảng $(-1;1)$ đồ thị đi xuống từ trái sang phải nên hàm số nghịch biến trên khoảng $(-1;1)$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "a9c9ed8ef5",
      "id6": "2D3N1-1",
      "chapter": "2D3",
      "chapterName": "Chương III",
      "lesson": "1",
      "lessonName": "Bài 9. Khoảng biến thiên và khoảng tứ phân vị",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Hà Nội - Mã 1205",
      "figures": [],
      "stem": "Khảo sát thời gian (đơn vị: phút) truy cập internet trong một ngày của $100$ học sinh lớp 12, người ta thu được mẫu số liệu ghép nhóm như sau:\n\t\n\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tThời gian (phút) & $[30;40)$ & $[40;50)$ & $[50;60)$ & $[60;70)$ & $[70;80)$ \\\\\n\t\t\t\\hline\n\t\t\tSố học sinh & $6$ & $22$ & $25$ & $34$ & $13$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\n\tKhoảng biến thiên của mẫu số liệu ghép nhóm trên bằng",
      "options": [
        {
          "label": "A",
          "text": "$10$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$60$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$50$",
          "isTrue": true
        },
        {
          "label": "D",
          "text": "$80$",
          "isTrue": false
        }
      ],
      "answer": "C",
      "solution": "Khoảng biến thiên của mẫu số liệu ghép nhóm là $R = 80 - 30 = 50$.",
      "rawLatex": "\\begin{ex}%[2D3N1-1][Nguồn: Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Hà Nội - Mã 1205]\n\tKhảo sát thời gian (đơn vị: phút) truy cập internet trong một ngày của $100$ học sinh lớp 12, người ta thu được mẫu số liệu ghép nhóm như sau:\n\t\\begin{center}\n\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tThời gian (phút) & $[30;40)$ & $[40;50)$ & $[50;60)$ & $[60;70)$ & $[70;80)$ \\\\\n\t\t\t\\hline\n\t\t\tSố học sinh & $6$ & $22$ & $25$ & $34$ & $13$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\\end{center}\n\tKhoảng biến thiên của mẫu số liệu ghép nhóm trên bằng\n\t\\choice\n\t{$10$}\n\t{$60$}\n\t{\\True $50$}\n\t{$80$}\n\t\\loigiai{\n\t\tKhoảng biến thiên của mẫu số liệu ghép nhóm là $R = 80 - 30 = 50$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "50653b55ea",
      "id6": "2D1N2-2",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "2",
      "lessonName": "Bài 2. Giá trị lớn nhất và giá trị nhỏ nhất của hàm số",
      "level": "N",
      "form": "2",
      "qtype": "MC",
      "source": "Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Hà Nội - Mã 1205",
      "figures": [
        "figures/fig_9d3c19471abd.svg"
      ],
      "stem": "Cho hàm số $y=f(x)$ có đồ thị như hình vẽ. Trên đoạn $[-1;2]$, hàm số đã cho đạt giá trị nhỏ nhất tại",
      "options": [
        {
          "label": "A",
          "text": "$x=-1$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$x=1$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$x=0$",
          "isTrue": true
        },
        {
          "label": "D",
          "text": "$x=3$",
          "isTrue": false
        }
      ],
      "answer": "C",
      "solution": "Trên đoạn $[-1;2]$, điểm thấp nhất của đồ thị là $(0;-1)$ nên hàm số đạt giá trị nhỏ nhất tại $x=0$.",
      "rawLatex": "\\begin{ex}%[2D1N2-2][Nguồn: Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Hà Nội - Mã 1205]\n\t\\immini{\n\t\tCho hàm số $y=f(x)$ có đồ thị như hình vẽ. Trên đoạn $[-1;2]$, hàm số đã cho đạt giá trị nhỏ nhất tại\n\t\t\\choice\n\t\t{$x=-1$}\n\t\t{$x=1$}\n\t\t{\\True $x=0$}\n\t\t{$x=3$}\n\t}{\n\t\t\\begin{tikzpicture}[scale=0.6, >=stealth, font=\\footnotesize]\n\t\t\t\\draw[->] (-1.8,0) -- (3.6,0) node[above]{$x$};\n\t\t\t\\draw[->] (0,-1.8) -- (0,4.2) node[right]{$y$};\n\t\t\t\\node[above right] at (0,0) {$O$};\n\t\t\t\\draw[thick, smooth, samples=100, domain=-1.12:3.12] plot (\\x, {-(\\x)^3 + 3*(\\x)^2 - 1});\n\t\t\t\\draw[dashed] (-1,0) node[above left]{$-1$} -- (-1,3) -- (0,3) node[above right]{$3$} -- (2,3) -- (2,0) node[above left]{$2$};\n\t\t\t\\node[left] at (0,-1) {$-1$};\n\t\t\t\\fill (0,-1) circle (1.5pt);\n\t\t\\end{tikzpicture}\n\t}\n\t\\loigiai{\n\t\tTrên đoạn $[-1;2]$, điểm thấp nhất của đồ thị là $(0;-1)$ nên hàm số đạt giá trị nhỏ nhất tại $x=0$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "529166dbf6",
      "id6": "2D1N1-3",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "1",
      "lessonName": "Bài 1. Tính đơn điệu và cực trị của hàm số",
      "level": "N",
      "form": "3",
      "qtype": "MC",
      "source": "Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Hà Nội - Mã 1205",
      "figures": [
        "figures/fig_adc25a207c94.svg"
      ],
      "stem": "Cho hàm số $y=f(x)$ có bảng biến thiên như hình dưới đây:\n\t\n\t\t\n\t\n\tGiá trị cực tiểu của hàm số đã cho bằng",
      "options": [
        {
          "label": "A",
          "text": "$3$",
          "isTrue": true
        },
        {
          "label": "B",
          "text": "$-5$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$-3$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$1$",
          "isTrue": false
        }
      ],
      "answer": "A",
      "solution": "Từ bảng biến thiên, $f'(x)$ đổi dấu từ âm sang dương khi đi qua $x=1$ nên hàm số đạt cực tiểu tại $x=1$, giá trị cực tiểu là $y_{\\text{CT}} = 3$.",
      "rawLatex": "\\begin{ex}%[2D1N1-3][Nguồn: Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Hà Nội - Mã 1205]\n\tCho hàm số $y=f(x)$ có bảng biến thiên như hình dưới đây:\n\t\\begin{center}\n\t\t\\begin{tikzpicture}\n\t\t\t\\tkzTabInit[nocadre=false, lgt=1.2, espcl=2.2, deltacl=0.5]\n\t\t\t{$x$/0.7, $f'(x)$/0.7, $f(x)$/2}\n\t\t\t{$-\\infty$, $-3$, $-1$, $1$, $+\\infty$}\n\t\t\t\\tkzTabLine{,+,0,-,d,-,0,+,}\n\t\t\t\\tkzTabVar{-/$-\\infty$, +/$-5$, -D+/$-\\infty$/$+\\infty$, -/$3$, +/$+\\infty$}\n\t\t\\end{tikzpicture}\n\t\\end{center}\n\tGiá trị cực tiểu của hàm số đã cho bằng\n\t\\choice\n\t{\\True $3$}\n\t{$-5$}\n\t{$-3$}\n\t{$1$}\n\t\\loigiai{\n\t\tTừ bảng biến thiên, $f'(x)$ đổi dấu từ âm sang dương khi đi qua $x=1$ nên hàm số đạt cực tiểu tại $x=1$, giá trị cực tiểu là $y_{\\text{CT}} = 3$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "74665c6000",
      "id6": "2H2N1-1",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "1",
      "lessonName": "Bài 6. Vectơ trong không gian",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Hà Nội - Mã 1205",
      "figures": [
        "figures/fig_e794954d1e23.svg"
      ],
      "stem": "Cho hình lăng trụ $ABC.A'B'C'$ (tham khảo hình vẽ). Vectơ nào sau đây bằng vectơ $\\overrightarrow{BC}$?",
      "options": [
        {
          "label": "A",
          "text": "$\\overrightarrow{B'C}$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$\\overrightarrow{B'C'}$",
          "isTrue": true
        },
        {
          "label": "C",
          "text": "$\\overrightarrow{A'B'}$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$\\overrightarrow{AB'}$",
          "isTrue": false
        }
      ],
      "answer": "B",
      "solution": "Vì $ABC.A'B'C'$ là hình lăng trụ nên $BCC'B'$ là hình bình hành, do đó $\\overrightarrow{BC} = \\overrightarrow{B'C'}$.",
      "rawLatex": "\\begin{ex}%[2H2N1-1][Nguồn: Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Hà Nội - Mã 1205]\n\t\\immini{\n\t\tCho hình lăng trụ $ABC.A'B'C'$ (tham khảo hình vẽ). Vectơ nào sau đây bằng vectơ $\\overrightarrow{BC}$?\n\t\t\\choice\n\t\t{$\\overrightarrow{B'C}$}\n\t\t{\\True $\\overrightarrow{B'C'}$}\n\t\t{$\\overrightarrow{A'B'}$}\n\t\t{$\\overrightarrow{AB'}$}\n\t}{\n\t\t\\begin{tikzpicture}[scale=0.7, font=\\footnotesize]\n\t\t\t\\coordinate (A') at (0,0);\n\t\t\t\\coordinate (C') at (3,0);\n\t\t\t\\coordinate (B') at (1.2,-0.8);\n\t\t\t\\coordinate (A) at (0.4,2.8);\n\t\t\t\\coordinate (C) at (3.4,2.8);\n\t\t\t\\coordinate (B) at (1.6,2.0);\n\t\t\t\\draw[thick] (A)--(B)--(C)--cycle;\n\t\t\t\\draw[thick] (A)--(A')--(B')--(C')--(C);\n\t\t\t\\draw[thick] (B)--(B');\n\t\t\t\\draw[dashed] (A')--(C');\n\t\t\t\\node[above left] at (A) {$A$};\n\t\t\t\\node[below right] at (B) {$B$};\n\t\t\t\\node[above right] at (C) {$C$};\n\t\t\t\\node[below left] at (A') {$A'$};\n\t\t\t\\node[below] at (B') {$B'$};\n\t\t\t\\node[below right] at (C') {$C'$};\n\t\t\\end{tikzpicture}\n\t}\n\t\\loigiai{\n\t\tVì $ABC.A'B'C'$ là hình lăng trụ nên $BCC'B'$ là hình bình hành, do đó $\\overrightarrow{BC} = \\overrightarrow{B'C'}$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "55ee37522a",
      "id6": "2D3N2-1",
      "chapter": "2D3",
      "chapterName": "Chương III",
      "lesson": "2",
      "lessonName": "Bài 10. Phương sai và độ lệch chuẩn",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Hà Nội - Mã 1205",
      "figures": [],
      "stem": "Cho một mẫu số liệu ghép nhóm có phương sai bằng $0{,}25$. Độ lệch chuẩn của mẫu số liệu ghép nhóm đã cho bằng",
      "options": [
        {
          "label": "A",
          "text": "$0{,}125$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$0{,}0625$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$0{,}5$",
          "isTrue": true
        },
        {
          "label": "D",
          "text": "$0{,}05$",
          "isTrue": false
        }
      ],
      "answer": "C",
      "solution": "Độ lệch chuẩn là $s = \\sqrt{0{,}25} = 0{,}5$.",
      "rawLatex": "\\begin{ex}%[2D3N2-1][Nguồn: Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Hà Nội - Mã 1205]\n\tCho một mẫu số liệu ghép nhóm có phương sai bằng $0{,}25$. Độ lệch chuẩn của mẫu số liệu ghép nhóm đã cho bằng\n\t\\choice\n\t{$0{,}125$}\n\t{$0{,}0625$}\n\t{\\True $0{,}5$}\n\t{$0{,}05$}\n\t\\loigiai{\n\t\tĐộ lệch chuẩn là $s = \\sqrt{0{,}25} = 0{,}5$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "9966596a12",
      "id6": "2D3N1-2",
      "chapter": "2D3",
      "chapterName": "Chương III",
      "lesson": "1",
      "lessonName": "Bài 9. Khoảng biến thiên và khoảng tứ phân vị",
      "level": "N",
      "form": "2",
      "qtype": "MC",
      "source": "Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Hà Nội - Mã 1205",
      "figures": [],
      "stem": "Cho mẫu số liệu ghép nhóm có các tứ phân vị thứ nhất, thứ hai, thứ ba lần lượt là $Q_1, Q_2, Q_3$. Khoảng tứ phân vị của mẫu số liệu ghép nhóm đã cho bằng",
      "options": [
        {
          "label": "A",
          "text": "$Q_2 - Q_1$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$Q_1 - Q_3$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$Q_3 + Q_1 - Q_2$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$Q_3 - Q_1$",
          "isTrue": true
        }
      ],
      "answer": "D",
      "solution": "Khoảng tứ phân vị là $\\Delta_Q = Q_3 - Q_1$.",
      "rawLatex": "\\begin{ex}%[2D3N1-2][Nguồn: Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Hà Nội - Mã 1205]\n\tCho mẫu số liệu ghép nhóm có các tứ phân vị thứ nhất, thứ hai, thứ ba lần lượt là $Q_1, Q_2, Q_3$. Khoảng tứ phân vị của mẫu số liệu ghép nhóm đã cho bằng\n\t\\choice\n\t{$Q_2 - Q_1$}\n\t{$Q_1 - Q_3$}\n\t{$Q_3 + Q_1 - Q_2$}\n\t{\\True $Q_3 - Q_1$}\n\t\\loigiai{\n\t\tKhoảng tứ phân vị là $\\Delta_Q = Q_3 - Q_1$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "b061b5df14",
      "id6": "2H2N2-1",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "2",
      "lessonName": "Bài 7. Hệ trục tọa độ trong không gian",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Hà Nội - Mã 1205",
      "figures": [],
      "stem": "Trong không gian $Oxyz$, cho vectơ $\\overrightarrow{OM} = 2\\vec{i} + 3\\vec{j} - \\vec{k}$. Tọa độ của điểm $M$ là",
      "options": [
        {
          "label": "A",
          "text": "$(2;3;1)$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$(-2;3;1)$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$(2;-3;-1)$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$(2;3;-1)$",
          "isTrue": true
        }
      ],
      "answer": "D",
      "solution": "Vì $\\overrightarrow{OM} = 2\\vec{i} + 3\\vec{j} - \\vec{k}$ nên $M(2;3;-1)$.",
      "rawLatex": "\\begin{ex}%[2H2N2-1][Nguồn: Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Hà Nội - Mã 1205]\n\tTrong không gian $Oxyz$, cho vectơ $\\overrightarrow{OM} = 2\\vec{i} + 3\\vec{j} - \\vec{k}$. Tọa độ của điểm $M$ là\n\t\\choice\n\t{$(2;3;1)$}\n\t{$(-2;3;1)$}\n\t{$(2;-3;-1)$}\n\t{\\True $(2;3;-1)$}\n\t\\loigiai{\n\t\tVì $\\overrightarrow{OM} = 2\\vec{i} + 3\\vec{j} - \\vec{k}$ nên $M(2;3;-1)$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "01756daa63",
      "id6": "2H2N3-1",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "3",
      "lessonName": "Bài 8. Biểu thức tọa độ của các phép toán vectơ",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Hà Nội - Mã 1205",
      "figures": [],
      "stem": "Trong không gian $Oxyz$, cho hai vectơ $\\vec{a}(2;3;1)$ và $\\vec{b}(1;1;0)$. Tọa độ của vectơ $\\vec{a}-\\vec{b}$ là",
      "options": [
        {
          "label": "A",
          "text": "$(3;4;1)$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$(-3;-4;-1)$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$(1;2;1)$",
          "isTrue": true
        },
        {
          "label": "D",
          "text": "$(-1;-2;-1)$",
          "isTrue": false
        }
      ],
      "answer": "C",
      "solution": "Ta có $\\vec{a} - \\vec{b} = (2-1; 3-1; 1-0) = (1;2;1)$.",
      "rawLatex": "\\begin{ex}%[2H2N3-1][Nguồn: Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Hà Nội - Mã 1205]\n\tTrong không gian $Oxyz$, cho hai vectơ $\\vec{a}(2;3;1)$ và $\\vec{b}(1;1;0)$. Tọa độ của vectơ $\\vec{a}-\\vec{b}$ là\n\t\\choice\n\t{$(3;4;1)$}\n\t{$(-3;-4;-1)$}\n\t{\\True $(1;2;1)$}\n\t{$(-1;-2;-1)$}\n\t\\loigiai{\n\t\tTa có $\\vec{a} - \\vec{b} = (2-1; 3-1; 1-0) = (1;2;1)$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "ca0d0fea34",
      "id6": "2D1N3-1",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "3",
      "lessonName": "Bài 3. Đường tiệm cận của đồ thị hàm số",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Hà Nội - Mã 1205",
      "figures": [],
      "stem": "Đường tiệm cận xiên của đồ thị hàm số $y = x + 1 - \\dfrac{1}{x}$ có phương trình là",
      "options": [
        {
          "label": "A",
          "text": "$y = -x$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$y = x + 1$",
          "isTrue": true
        },
        {
          "label": "C",
          "text": "$y = x - 1$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$y = x$",
          "isTrue": false
        }
      ],
      "answer": "B",
      "solution": "Ta có $\\lim\\limits_{x \\to \\pm\\infty} \\left[y - (x+1)\\right] = \\lim\\limits_{x \\to \\pm\\infty} \\left(-\\dfrac{1}{x}\\right) = 0$ nên đường tiệm cận xiên của đồ thị hàm số là $y = x + 1$.",
      "rawLatex": "\\begin{ex}%[2D1N3-1][Nguồn: Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Hà Nội - Mã 1205]\n\tĐường tiệm cận xiên của đồ thị hàm số $y = x + 1 - \\dfrac{1}{x}$ có phương trình là\n\t\\choice\n\t{$y = -x$}\n\t{\\True $y = x + 1$}\n\t{$y = x - 1$}\n\t{$y = x$}\n\t\\loigiai{\n\t\tTa có $\\lim\\limits_{x \\to \\pm\\infty} \\left[y - (x+1)\\right] = \\lim\\limits_{x \\to \\pm\\infty} \\left(-\\dfrac{1}{x}\\right) = 0$ nên đường tiệm cận xiên của đồ thị hàm số là $y = x + 1$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "e43c8147d4",
      "id6": "2H2N3-2",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "3",
      "lessonName": "Bài 8. Biểu thức tọa độ của các phép toán vectơ",
      "level": "N",
      "form": "2",
      "qtype": "MC",
      "source": "Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Hà Nội - Mã 1205",
      "figures": [],
      "stem": "Trong không gian $Oxyz$, cho hai điểm $M(1;-2;2)$ và $N(1;0;4)$. Gọi $I$ là trung điểm của đoạn thẳng $MN$, tọa độ của điểm $I$ là",
      "options": [
        {
          "label": "A",
          "text": "$(0;2;2)$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$(1;-1;3)$",
          "isTrue": true
        },
        {
          "label": "C",
          "text": "$(2;-2;6)$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$(1;0;3)$",
          "isTrue": false
        }
      ],
      "answer": "B",
      "solution": "$I$ là trung điểm của $MN$ nên $I\\left(\\dfrac{1+1}{2}; \\dfrac{-2+0}{2}; \\dfrac{2+4}{2}\\right)$, tức là $I(1;-1;3)$.",
      "rawLatex": "\\begin{ex}%[2H2N3-2][Nguồn: Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Hà Nội - Mã 1205]\n\tTrong không gian $Oxyz$, cho hai điểm $M(1;-2;2)$ và $N(1;0;4)$. Gọi $I$ là trung điểm của đoạn thẳng $MN$, tọa độ của điểm $I$ là\n\t\\choice\n\t{$(0;2;2)$}\n\t{\\True $(1;-1;3)$}\n\t{$(2;-2;6)$}\n\t{$(1;0;3)$}\n\t\\loigiai{\n\t\t$I$ là trung điểm của $MN$ nên $I\\left(\\dfrac{1+1}{2}; \\dfrac{-2+0}{2}; \\dfrac{2+4}{2}\\right)$, tức là $I(1;-1;3)$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "a3fbb79130",
      "id6": "2D1N3-2",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "3",
      "lessonName": "Bài 3. Đường tiệm cận của đồ thị hàm số",
      "level": "N",
      "form": "2",
      "qtype": "MC",
      "source": "Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Hà Nội - Mã 1205",
      "figures": [
        "figures/fig_39038313c12f.svg"
      ],
      "stem": "Cho hàm số $y = \\dfrac{ax+b}{cx+d}$ ($c \\neq 0$, $ad - bc \\neq 0$) có đồ thị như hình vẽ. Đường tiệm cận đứng của đồ thị hàm số đã cho có phương trình là",
      "options": [
        {
          "label": "A",
          "text": "$x = 1$",
          "isTrue": true
        },
        {
          "label": "B",
          "text": "$y = 2$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$y = 1$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$x = 2$",
          "isTrue": false
        }
      ],
      "answer": "A",
      "solution": "Từ đồ thị, đường tiệm cận đứng của đồ thị hàm số là $x = 1$.",
      "rawLatex": "\\begin{ex}%[2D1N3-2][Nguồn: Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Hà Nội - Mã 1205]\n\t\\immini{\n\t\tCho hàm số $y = \\dfrac{ax+b}{cx+d}$ ($c \\neq 0$, $ad - bc \\neq 0$) có đồ thị như hình vẽ. Đường tiệm cận đứng của đồ thị hàm số đã cho có phương trình là\n\t\t\\choice\n\t\t{\\True $x = 1$}\n\t\t{$y = 2$}\n\t\t{$y = 1$}\n\t\t{$x = 2$}\n\t}{\n\t\t\\begin{tikzpicture}[scale=0.55, >=stealth, font=\\footnotesize]\n\t\t\t\\draw[->] (-2.5,0) -- (4.5,0) node[above]{$x$};\n\t\t\t\\draw[->] (0,-1.5) -- (0,5.2) node[right]{$y$};\n\t\t\t\\node[below left] at (0,0) {$O$};\n\t\t\t\\draw[dashed] (1,-1.5) -- (1,5.0);\n\t\t\t\\draw[dashed] (-2.5,2) -- (4.2,2);\n\t\t\t\\node[below right] at (1,0) {$1$};\n\t\t\t\\node[above left] at (0,2) {$2$};\n\t\t\t\\draw[thick, smooth, samples=80, domain=-2.5:0.72] plot (\\x, {(2*\\x - 1)/(\\x - 1)});\n\t\t\t\\draw[thick, smooth, samples=80, domain=1.35:4.2] plot (\\x, {(2*\\x - 1)/(\\x - 1)});\n\t\t\\end{tikzpicture}\n\t}\n\t\\loigiai{\n\t\tTừ đồ thị, đường tiệm cận đứng của đồ thị hàm số là $x = 1$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "64d8a32197",
      "id6": "2D1H5-1",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "5",
      "lessonName": "Bài 5. Ứng dụng đạo hàm giải quyết vấn đề thực tiễn",
      "level": "H",
      "form": "1",
      "qtype": "TF",
      "source": "Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Hà Nội - Mã 1205",
      "figures": [],
      "stem": "Một cơ sở X chuyên lắp ráp một loại sản phẩm và bán ra thị trường với giá $40$ triệu đồng cho mỗi sản phẩm. Chi phí mỗi tháng của cơ sở X là $C(x) = 0{,}0005x^3 + 0{,}015x^2 + 22x + 600$ (triệu đồng), với $x$ là số sản phẩm lắp ráp được trong tháng đó. Biết rằng, mỗi tháng cơ sở X lắp ráp được không quá $150$ sản phẩm và số sản phẩm lắp ráp đều được bán hết trong tháng đó. Gọi $P(x)$ là lợi nhuận trong một tháng của cơ sở X (đơn vị: triệu đồng).",
      "options": [
        {
          "label": "a",
          "text": "Doanh thu trong một tháng của cơ sở X là $40x$ (triệu đồng)",
          "isTrue": true
        },
        {
          "label": "b",
          "text": "$P(x) = -0{,}0005x^3 - 0{,}015x^2 + 18x - 600$",
          "isTrue": true
        },
        {
          "label": "c",
          "text": "$P'(x) = -0{,}0015x^2 - 0{,}03x + 18$",
          "isTrue": true
        },
        {
          "label": "d",
          "text": "Lợi nhuận trong một tháng mà cơ sở X đạt được có thể lớn hơn $550$ triệu đồng",
          "isTrue": false
        }
      ],
      "answer": "ĐĐĐS",
      "solution": "\\begin{itemchoice}\n\t\t\t\\itemch Đúng. Mỗi sản phẩm bán với giá $40$ triệu đồng nên doanh thu trong một tháng là $40x$ (triệu đồng).\n\t\t\t\\itemch Đúng. Lợi nhuận trong một tháng là\n\t\t\t$$P(x) = 40x - C(x) = 40x - (0{,}0005x^3 + 0{,}015x^2 + 22x + 600) = -0{,}0005x^3 - 0{,}015x^2 + 18x - 600.$$\n\t\t\t\\itemch Đúng. Ta có $P'(x) = -0{,}0015x^2 - 0{,}03x + 18$.\n\t\t\t\\itemch Sai. Xét $P(x)$ trên đoạn $[0;150]$.\\\\\n\t\t\t$P'(x) = 0 \\Leftrightarrow -0{,}0015x^2 - 0{,}03x + 18 = 0 \\Leftrightarrow x^2 + 20x - 12000 = 0 \\Leftrightarrow \\hoac{&x = 100 \\text{ (nhận)}\\\\ &x = -120 \\text{ (loại).}}$\\\\\n\t\t\tTa có $P(0) = -600$, $P(100) = -500 - 150 + 1800 - 600 = 550$, $P(150) = -1687{,}5 - 337{,}5 + 2700 - 600 = 75$.\\\\\n\t\t\tSuy ra $\\max\\limits_{[0;150]} P(x) = P(100) = 550$. Lợi nhuận lớn nhất trong một tháng là $550$ triệu đồng, không thể lớn hơn $550$ triệu đồng.\n\t\t\\end{itemchoice}",
      "rawLatex": "\\begin{ex}%[2D1H5-1][Nguồn: Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Hà Nội - Mã 1205]\n\tMột cơ sở X chuyên lắp ráp một loại sản phẩm và bán ra thị trường với giá $40$ triệu đồng cho mỗi sản phẩm. Chi phí mỗi tháng của cơ sở X là $C(x) = 0{,}0005x^3 + 0{,}015x^2 + 22x + 600$ (triệu đồng), với $x$ là số sản phẩm lắp ráp được trong tháng đó. Biết rằng, mỗi tháng cơ sở X lắp ráp được không quá $150$ sản phẩm và số sản phẩm lắp ráp đều được bán hết trong tháng đó. Gọi $P(x)$ là lợi nhuận trong một tháng của cơ sở X (đơn vị: triệu đồng).\n\t\\choiceTF\n\t{\\True Doanh thu trong một tháng của cơ sở X là $40x$ (triệu đồng)}\n\t{\\True $P(x) = -0{,}0005x^3 - 0{,}015x^2 + 18x - 600$}\n\t{\\True $P'(x) = -0{,}0015x^2 - 0{,}03x + 18$}\n\t{Lợi nhuận trong một tháng mà cơ sở X đạt được có thể lớn hơn $550$ triệu đồng}\n\t\\loigiai{\n\t\t\\begin{itemchoice}\n\t\t\t\\itemch Đúng. Mỗi sản phẩm bán với giá $40$ triệu đồng nên doanh thu trong một tháng là $40x$ (triệu đồng).\n\t\t\t\\itemch Đúng. Lợi nhuận trong một tháng là\n\t\t\t$$P(x) = 40x - C(x) = 40x - (0{,}0005x^3 + 0{,}015x^2 + 22x + 600) = -0{,}0005x^3 - 0{,}015x^2 + 18x - 600.$$\n\t\t\t\\itemch Đúng. Ta có $P'(x) = -0{,}0015x^2 - 0{,}03x + 18$.\n\t\t\t\\itemch Sai. Xét $P(x)$ trên đoạn $[0;150]$.\\\\\n\t\t\t$P'(x) = 0 \\Leftrightarrow -0{,}0015x^2 - 0{,}03x + 18 = 0 \\Leftrightarrow x^2 + 20x - 12000 = 0 \\Leftrightarrow \\hoac{&x = 100 \\text{ (nhận)}\\\\ &x = -120 \\text{ (loại).}}$\\\\\n\t\t\tTa có $P(0) = -600$, $P(100) = -500 - 150 + 1800 - 600 = 550$, $P(150) = -1687{,}5 - 337{,}5 + 2700 - 600 = 75$.\\\\\n\t\t\tSuy ra $\\max\\limits_{[0;150]} P(x) = P(100) = 550$. Lợi nhuận lớn nhất trong một tháng là $550$ triệu đồng, không thể lớn hơn $550$ triệu đồng.\n\t\t\\end{itemchoice}\n\t}\n\\end{ex}"
    },
    {
      "uid": "ffca51a9ab",
      "id6": "2D3H2-2",
      "chapter": "2D3",
      "chapterName": "Chương III",
      "lesson": "2",
      "lessonName": "Bài 10. Phương sai và độ lệch chuẩn",
      "level": "H",
      "form": "2",
      "qtype": "TF",
      "source": "Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Hà Nội - Mã 1205",
      "figures": [],
      "stem": "Kiểm tra khối lượng $50$ gói cà phê của một dây chuyền đóng gói, người ta thu được mẫu số liệu ghép nhóm như sau:\n\t\n\t\t\\begin{tabular}{|c|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tKhối lượng (gam) & $[496;498)$ & $[498;500)$ & $[500;502)$ & $[502;504)$ & $[504;506)$ & $[506;508)$ \\\\\n\t\t\t\\hline\n\t\t\tSố gói & $2$ & $5$ & $17$ & $15$ & $8$ & $3$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}",
      "options": [
        {
          "label": "a",
          "text": "Số gói cà phê có khối lượng nhỏ hơn $500$ gam là $7$ gói",
          "isTrue": true
        },
        {
          "label": "b",
          "text": "Giá trị đại diện của nhóm $[500;502)$ là $500$",
          "isTrue": false
        },
        {
          "label": "c",
          "text": "Trong mẫu số liệu ghép nhóm trên, khối lượng trung bình của các gói cà phê là $502{,}24$ gam",
          "isTrue": true
        },
        {
          "label": "d",
          "text": "Phương sai của mẫu số liệu ghép nhóm trên lớn hơn $5{,}5$",
          "isTrue": false
        }
      ],
      "answer": "ĐSĐS",
      "solution": "\\begin{itemchoice}\n\t\t\t\\itemch Đúng. Số gói có khối lượng nhỏ hơn $500$ gam là $2 + 5 = 7$ (gói).\n\t\t\t\\itemch Sai. Giá trị đại diện của nhóm $[500;502)$ là $\\dfrac{500 + 502}{2} = 501$.\n\t\t\t\\itemch Đúng. Giá trị đại diện của các nhóm lần lượt là $497; 499; 501; 503; 505; 507$.\\\\\n\t\t\tKhối lượng trung bình là\n\t\t\t$$\\bar{x} = \\dfrac{2 \\cdot 497 + 5 \\cdot 499 + 17 \\cdot 501 + 15 \\cdot 503 + 8 \\cdot 505 + 3 \\cdot 507}{50} = \\dfrac{25112}{50} = 502{,}24 \\text{ (gam)}.$$\n\t\t\t\\itemch Sai. Phương sai của mẫu số liệu ghép nhóm là\n\t\t\t$$s^2 = \\dfrac{1}{50}\\left(2 \\cdot 497^2 + 5 \\cdot 499^2 + 17 \\cdot 501^2 + 15 \\cdot 503^2 + 8 \\cdot 505^2 + 3 \\cdot 507^2\\right) - 502{,}24^2 = 5{,}4224.$$\n\t\t\tVì $5{,}4224 < 5{,}5$ nên mệnh đề sai.\n\t\t\\end{itemchoice}",
      "rawLatex": "\\begin{ex}%[2D3H2-2][Nguồn: Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Hà Nội - Mã 1205]\n\tKiểm tra khối lượng $50$ gói cà phê của một dây chuyền đóng gói, người ta thu được mẫu số liệu ghép nhóm như sau:\n\t\\begin{center}\n\t\t\\begin{tabular}{|c|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tKhối lượng (gam) & $[496;498)$ & $[498;500)$ & $[500;502)$ & $[502;504)$ & $[504;506)$ & $[506;508)$ \\\\\n\t\t\t\\hline\n\t\t\tSố gói & $2$ & $5$ & $17$ & $15$ & $8$ & $3$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\\end{center}\n\t\\choiceTF\n\t{\\True Số gói cà phê có khối lượng nhỏ hơn $500$ gam là $7$ gói}\n\t{Giá trị đại diện của nhóm $[500;502)$ là $500$}\n\t{\\True Trong mẫu số liệu ghép nhóm trên, khối lượng trung bình của các gói cà phê là $502{,}24$ gam}\n\t{Phương sai của mẫu số liệu ghép nhóm trên lớn hơn $5{,}5$}\n\t\\loigiai{\n\t\t\\begin{itemchoice}\n\t\t\t\\itemch Đúng. Số gói có khối lượng nhỏ hơn $500$ gam là $2 + 5 = 7$ (gói).\n\t\t\t\\itemch Sai. Giá trị đại diện của nhóm $[500;502)$ là $\\dfrac{500 + 502}{2} = 501$.\n\t\t\t\\itemch Đúng. Giá trị đại diện của các nhóm lần lượt là $497; 499; 501; 503; 505; 507$.\\\\\n\t\t\tKhối lượng trung bình là\n\t\t\t$$\\bar{x} = \\dfrac{2 \\cdot 497 + 5 \\cdot 499 + 17 \\cdot 501 + 15 \\cdot 503 + 8 \\cdot 505 + 3 \\cdot 507}{50} = \\dfrac{25112}{50} = 502{,}24 \\text{ (gam)}.$$\n\t\t\t\\itemch Sai. Phương sai của mẫu số liệu ghép nhóm là\n\t\t\t$$s^2 = \\dfrac{1}{50}\\left(2 \\cdot 497^2 + 5 \\cdot 499^2 + 17 \\cdot 501^2 + 15 \\cdot 503^2 + 8 \\cdot 505^2 + 3 \\cdot 507^2\\right) - 502{,}24^2 = 5{,}4224.$$\n\t\t\tVì $5{,}4224 < 5{,}5$ nên mệnh đề sai.\n\t\t\\end{itemchoice}\n\t}\n\\end{ex}"
    },
    {
      "uid": "e3caf155bb",
      "id6": "2H2H2-2",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "2",
      "lessonName": "Bài 7. Hệ trục tọa độ trong không gian",
      "level": "H",
      "form": "2",
      "qtype": "TF",
      "source": "Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Hà Nội - Mã 1205",
      "figures": [
        "figures/fig_e6a9364b79dd.svg"
      ],
      "stem": "Cho hình lăng trụ đứng $ABC.A'B'C'$ có đáy $ABC$ là tam giác vuông tại $A$. Biết $AB = 6$, $AC = 3$ và $AA' = 3$. Xét hệ tọa độ $Oxyz$ với gốc tọa độ $O$ trùng với điểm $A$ và các tia $Ox, Oy, Oz$ lần lượt trùng với các tia $AB, AC, AA'$ (tham khảo hình vẽ). Gọi $G$ là trọng tâm của tam giác $A'BC$.",
      "options": [
        {
          "label": "a",
          "text": "Tọa độ của điểm $B$ là $(6;0;0)$",
          "isTrue": true
        },
        {
          "label": "b",
          "text": "Tọa độ của điểm $G$ là $(6;3;3)$",
          "isTrue": false
        },
        {
          "label": "c",
          "text": "$\\overrightarrow{AB'} = (6;0;3)$",
          "isTrue": true
        },
        {
          "label": "d",
          "text": "Gọi $\\alpha$ là số đo của góc giữa hai vectơ $\\overrightarrow{AG}$ và $\\overrightarrow{AB'}$. Khi đó $\\cos\\alpha = \\dfrac{\\sqrt{30}}{6}$",
          "isTrue": true
        }
      ],
      "answer": "ĐSĐĐ",
      "solution": "Ta có $A(0;0;0)$, $B(6;0;0)$, $C(0;3;0)$, $A'(0;0;3)$, $B'(6;0;3)$.\n\t\t\\begin{itemchoice}\n\t\t\t\\itemch Đúng. $B(6;0;0)$.\n\t\t\t\\itemch Sai. $G$ là trọng tâm tam giác $A'BC$ nên $G\\left(\\dfrac{0+6+0}{3}; \\dfrac{0+0+3}{3}; \\dfrac{3+0+0}{3}\\right)$, tức là $G(2;1;1)$.\n\t\t\t\\itemch Đúng. $\\overrightarrow{AB'} = (6;0;3)$.\n\t\t\t\\itemch Đúng. Ta có $\\overrightarrow{AG} = (2;1;1)$, $\\overrightarrow{AB'} = (6;0;3)$. Khi đó\n\t\t\t$$\\cos\\alpha = \\dfrac{\\overrightarrow{AG}\\cdot\\overrightarrow{AB'}}{\\left|\\overrightarrow{AG}\\right|\\cdot\\left|\\overrightarrow{AB'}\\right|} = \\dfrac{2\\cdot 6 + 1\\cdot 0 + 1\\cdot 3}{\\sqrt{6}\\cdot\\sqrt{45}} = \\dfrac{15}{3\\sqrt{30}} = \\dfrac{5}{\\sqrt{30}} = \\dfrac{\\sqrt{30}}{6}.$$\n\t\t\\end{itemchoice}",
      "rawLatex": "\\begin{ex}%[2H2H2-2][Nguồn: Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Hà Nội - Mã 1205]\n\t\\immini{\n\t\tCho hình lăng trụ đứng $ABC.A'B'C'$ có đáy $ABC$ là tam giác vuông tại $A$. Biết $AB = 6$, $AC = 3$ và $AA' = 3$. Xét hệ tọa độ $Oxyz$ với gốc tọa độ $O$ trùng với điểm $A$ và các tia $Ox, Oy, Oz$ lần lượt trùng với các tia $AB, AC, AA'$ (tham khảo hình vẽ). Gọi $G$ là trọng tâm của tam giác $A'BC$.\n\t}{\n\t\t\\begin{tikzpicture}[scale=0.65, >=stealth, font=\\footnotesize]\n\t\t\t\\coordinate (A) at (0,0);\n\t\t\t\\coordinate (C) at (3,0);\n\t\t\t\\coordinate (B) at (-1.8,-1.5);\n\t\t\t\\coordinate (A') at (0,2.5);\n\t\t\t\\coordinate (C') at (3,2.5);\n\t\t\t\\coordinate (B') at (-1.8,1.0);\n\t\t\t\\draw[thick, ->] (B) -- (-2.5,-2.1) node[above]{$x$};\n\t\t\t\\draw[thick, ->] (C) -- (4.2,0) node[above]{$y$};\n\t\t\t\\draw[thick, ->] (A') -- (0,3.6) node[left]{$z$};\n\t\t\t\\draw[dashed] (A)--(B) node[midway, above left]{$6$};\n\t\t\t\\draw[dashed] (A)--(C) node[midway, above]{$3$};\n\t\t\t\\draw[dashed] (A)--(A') node[midway, right]{$3$};\n\t\t\t\\draw[thick] (B)--(C)--(C')--(B')--cycle;\n\t\t\t\\draw[thick] (A')--(B') (A')--(C');\n\t\t\t\\node[left] at (A) {$A$};\n\t\t\t\\node[left] at (B) {$B$};\n\t\t\t\\node[below right] at (C) {$C$};\n\t\t\t\\node[above right] at (A') {$A'$};\n\t\t\t\\node[left] at (B') {$B'$};\n\t\t\t\\node[above right] at (C') {$C'$};\n\t\t\\end{tikzpicture}\n\t}\n\t\\choiceTF\n\t{\\True Tọa độ của điểm $B$ là $(6;0;0)$}\n\t{Tọa độ của điểm $G$ là $(6;3;3)$}\n\t{\\True $\\overrightarrow{AB'} = (6;0;3)$}\n\t{\\True Gọi $\\alpha$ là số đo của góc giữa hai vectơ $\\overrightarrow{AG}$ và $\\overrightarrow{AB'}$. Khi đó $\\cos\\alpha = \\dfrac{\\sqrt{30}}{6}$}\n\t\\loigiai{\n\t\tTa có $A(0;0;0)$, $B(6;0;0)$, $C(0;3;0)$, $A'(0;0;3)$, $B'(6;0;3)$.\n\t\t\\begin{itemchoice}\n\t\t\t\\itemch Đúng. $B(6;0;0)$.\n\t\t\t\\itemch Sai. $G$ là trọng tâm tam giác $A'BC$ nên $G\\left(\\dfrac{0+6+0}{3}; \\dfrac{0+0+3}{3}; \\dfrac{3+0+0}{3}\\right)$, tức là $G(2;1;1)$.\n\t\t\t\\itemch Đúng. $\\overrightarrow{AB'} = (6;0;3)$.\n\t\t\t\\itemch Đúng. Ta có $\\overrightarrow{AG} = (2;1;1)$, $\\overrightarrow{AB'} = (6;0;3)$. Khi đó\n\t\t\t$$\\cos\\alpha = \\dfrac{\\overrightarrow{AG}\\cdot\\overrightarrow{AB'}}{\\left|\\overrightarrow{AG}\\right|\\cdot\\left|\\overrightarrow{AB'}\\right|} = \\dfrac{2\\cdot 6 + 1\\cdot 0 + 1\\cdot 3}{\\sqrt{6}\\cdot\\sqrt{45}} = \\dfrac{15}{3\\sqrt{30}} = \\dfrac{5}{\\sqrt{30}} = \\dfrac{\\sqrt{30}}{6}.$$\n\t\t\\end{itemchoice}\n\t}\n\\end{ex}"
    },
    {
      "uid": "4428abd0aa",
      "id6": "2D1H1-1",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "1",
      "lessonName": "Bài 1. Tính đơn điệu và cực trị của hàm số",
      "level": "H",
      "form": "1",
      "qtype": "TF",
      "source": "Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Hà Nội - Mã 1205",
      "figures": [],
      "stem": "Cho hàm số $y = f(x) = \\dfrac{x+1}{x-5}$.",
      "options": [
        {
          "label": "a",
          "text": "Tập xác định của hàm số $y=f(x)$ là $\\mathbb{R}\\setminus\\{5\\}$",
          "isTrue": true
        },
        {
          "label": "b",
          "text": "Hàm số $y=f(x)$ có đạo hàm là $y' = \\dfrac{6}{(x-5)^2}$",
          "isTrue": false
        },
        {
          "label": "c",
          "text": "Hàm số $y=f(x)$ đồng biến trên khoảng $(-\\infty;+\\infty)$",
          "isTrue": false
        },
        {
          "label": "d",
          "text": "Đồ thị của hàm số $y=f(x)$ không có điểm cực trị",
          "isTrue": true
        }
      ],
      "answer": "ĐSSĐ",
      "solution": "\\begin{itemchoice}\n\t\t\t\\itemch Đúng. Hàm số xác định khi $x - 5 \\neq 0 \\Leftrightarrow x \\neq 5$. Tập xác định $D = \\mathbb{R}\\setminus\\{5\\}$.\n\t\t\t\\itemch Sai. Ta có $y' = \\dfrac{1\\cdot(-5) - 1\\cdot 1}{(x-5)^2} = \\dfrac{-6}{(x-5)^2}$.\n\t\t\t\\itemch Sai. Vì $y' = \\dfrac{-6}{(x-5)^2} < 0$ với mọi $x \\neq 5$ nên hàm số nghịch biến trên mỗi khoảng $(-\\infty;5)$ và $(5;+\\infty)$.\n\t\t\t\\itemch Đúng. Vì $y' < 0$ với mọi $x \\neq 5$, $y'$ không đổi dấu nên đồ thị hàm số không có điểm cực trị.\n\t\t\\end{itemchoice}",
      "rawLatex": "\\begin{ex}%[2D1H1-1][Nguồn: Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Hà Nội - Mã 1205]\n\tCho hàm số $y = f(x) = \\dfrac{x+1}{x-5}$.\n\t\\choiceTF\n\t{\\True Tập xác định của hàm số $y=f(x)$ là $\\mathbb{R}\\setminus\\{5\\}$}\n\t{Hàm số $y=f(x)$ có đạo hàm là $y' = \\dfrac{6}{(x-5)^2}$}\n\t{Hàm số $y=f(x)$ đồng biến trên khoảng $(-\\infty;+\\infty)$}\n\t{\\True Đồ thị của hàm số $y=f(x)$ không có điểm cực trị}\n\t\\loigiai{\n\t\t\\begin{itemchoice}\n\t\t\t\\itemch Đúng. Hàm số xác định khi $x - 5 \\neq 0 \\Leftrightarrow x \\neq 5$. Tập xác định $D = \\mathbb{R}\\setminus\\{5\\}$.\n\t\t\t\\itemch Sai. Ta có $y' = \\dfrac{1\\cdot(-5) - 1\\cdot 1}{(x-5)^2} = \\dfrac{-6}{(x-5)^2}$.\n\t\t\t\\itemch Sai. Vì $y' = \\dfrac{-6}{(x-5)^2} < 0$ với mọi $x \\neq 5$ nên hàm số nghịch biến trên mỗi khoảng $(-\\infty;5)$ và $(5;+\\infty)$.\n\t\t\t\\itemch Đúng. Vì $y' < 0$ với mọi $x \\neq 5$, $y'$ không đổi dấu nên đồ thị hàm số không có điểm cực trị.\n\t\t\\end{itemchoice}\n\t}\n\\end{ex}"
    },
    {
      "uid": "a60a145e32",
      "id6": "2H2V3-4",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "3",
      "lessonName": "Bài 8. Biểu thức tọa độ của các phép toán vectơ",
      "level": "V",
      "form": "4",
      "qtype": "SA",
      "source": "Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Hà Nội - Mã 1205",
      "figures": [],
      "stem": "Trong không gian với một hệ trục tọa độ $Oxyz$ cho trước có một đơn vị dài trên mỗi trục tương ứng với $1\\text{ km}$ trên thực tế. Một chiếc máy bay di chuyển theo hướng và tốc độ không đổi từ điểm $B(240;250;8)$ đến điểm $C(170;225;8)$ trong $5$ phút. Máy bay tiếp tục giữ nguyên hướng và tốc độ bay trong $2$ phút tiếp theo thì đến điểm $D(x;y;z)$. Khi đó, máy bay (ở vị trí $D$) cách đài kiểm soát không lưu đặt tại điểm $A\\left(0;0;\\dfrac{3}{100}\\right)$ bao nhiêu ki-lô-mét (làm tròn kết quả đến hàng đơn vị)?",
      "options": [],
      "answer": "258",
      "solution": "Ta có $\\overrightarrow{BC} = (-70;-25;0)$.\\\\\n\t\tMáy bay giữ nguyên hướng và tốc độ, trong $5$ phút đi được quãng đường $BC$ nên trong $2$ phút tiếp theo đi được quãng đường $CD = \\dfrac{2}{5}BC$ và $\\overrightarrow{CD}$ cùng hướng với $\\overrightarrow{BC}$.\\\\\n\t\tDo đó $\\overrightarrow{CD} = \\dfrac{2}{5}\\overrightarrow{BC} = (-28;-10;0)$, suy ra $D(142;215;8)$.\\\\\n\t\tKhoảng cách từ máy bay đến đài kiểm soát là\n\t\t$$AD = \\sqrt{142^2 + 215^2 + \\left(8 - \\dfrac{3}{100}\\right)^2} = \\sqrt{66452{,}5209} \\approx 257{,}78 \\text{ (km)}.$$\n\t\tLàm tròn đến hàng đơn vị ta được kết quả là $258$.",
      "rawLatex": "\\begin{ex}%[2H2V3-4][Nguồn: Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Hà Nội - Mã 1205]\n\tTrong không gian với một hệ trục tọa độ $Oxyz$ cho trước có một đơn vị dài trên mỗi trục tương ứng với $1\\text{ km}$ trên thực tế. Một chiếc máy bay di chuyển theo hướng và tốc độ không đổi từ điểm $B(240;250;8)$ đến điểm $C(170;225;8)$ trong $5$ phút. Máy bay tiếp tục giữ nguyên hướng và tốc độ bay trong $2$ phút tiếp theo thì đến điểm $D(x;y;z)$. Khi đó, máy bay (ở vị trí $D$) cách đài kiểm soát không lưu đặt tại điểm $A\\left(0;0;\\dfrac{3}{100}\\right)$ bao nhiêu ki-lô-mét (làm tròn kết quả đến hàng đơn vị)?\n\t\\shortans{258}\n\t\\loigiai{\n\t\tTa có $\\overrightarrow{BC} = (-70;-25;0)$.\\\\\n\t\tMáy bay giữ nguyên hướng và tốc độ, trong $5$ phút đi được quãng đường $BC$ nên trong $2$ phút tiếp theo đi được quãng đường $CD = \\dfrac{2}{5}BC$ và $\\overrightarrow{CD}$ cùng hướng với $\\overrightarrow{BC}$.\\\\\n\t\tDo đó $\\overrightarrow{CD} = \\dfrac{2}{5}\\overrightarrow{BC} = (-28;-10;0)$, suy ra $D(142;215;8)$.\\\\\n\t\tKhoảng cách từ máy bay đến đài kiểm soát là\n\t\t$$AD = \\sqrt{142^2 + 215^2 + \\left(8 - \\dfrac{3}{100}\\right)^2} = \\sqrt{66452{,}5209} \\approx 257{,}78 \\text{ (km)}.$$\n\t\tLàm tròn đến hàng đơn vị ta được kết quả là $258$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "1090125665",
      "id6": "2D1H1-1",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "1",
      "lessonName": "Bài 1. Tính đơn điệu và cực trị của hàm số",
      "level": "H",
      "form": "1",
      "qtype": "SA",
      "source": "Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Hà Nội - Mã 1205",
      "figures": [],
      "stem": "Cho hàm số $y = f(x)$ có đạo hàm $f'(x) = x(x^2 - 25)$, $\\forall x \\in \\mathbb{R}$. Hàm số $y = f(x)$ có tất cả bao nhiêu điểm cực trị?",
      "options": [],
      "answer": "3",
      "solution": "Ta có $f'(x) = x(x^2 - 25) = x(x-5)(x+5)$.\\\\\n\t\t$f'(x) = 0$ khi $x = -5$, $x = 0$ hoặc $x = 5$.\\\\\n\t\tXét dấu $f'(x)$, ta thấy $f'(x)$ đổi dấu khi đi qua mỗi điểm $x = -5$, $x = 0$, $x = 5$.\\\\\n\t\tVậy hàm số $y = f(x)$ có $3$ điểm cực trị.",
      "rawLatex": "\\begin{ex}%[2D1H1-1][Nguồn: Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Hà Nội - Mã 1205]\n\tCho hàm số $y = f(x)$ có đạo hàm $f'(x) = x(x^2 - 25)$, $\\forall x \\in \\mathbb{R}$. Hàm số $y = f(x)$ có tất cả bao nhiêu điểm cực trị?\n\t\\shortans{3}\n\t\\loigiai{\n\t\tTa có $f'(x) = x(x^2 - 25) = x(x-5)(x+5)$.\\\\\n\t\t$f'(x) = 0$ khi $x = -5$, $x = 0$ hoặc $x = 5$.\\\\\n\t\tXét dấu $f'(x)$, ta thấy $f'(x)$ đổi dấu khi đi qua mỗi điểm $x = -5$, $x = 0$, $x = 5$.\\\\\n\t\tVậy hàm số $y = f(x)$ có $3$ điểm cực trị.\n\t}\n\\end{ex}"
    },
    {
      "uid": "6776b22844",
      "id6": "2D1H4-2",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "4",
      "lessonName": "Bài 4. Khảo sát sự biến thiên và vẽ đồ thị của hàm số",
      "level": "H",
      "form": "2",
      "qtype": "SA",
      "source": "Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Hà Nội - Mã 1205",
      "figures": [
        "figures/fig_898c36493d99.svg"
      ],
      "stem": "Cho hàm số $y = f(x) = \\dfrac{x^2 - x + m}{x - n}$ (với $m, n$ là hằng số) có đồ thị như hình vẽ. Giá trị của $m+n$ bằng bao nhiêu?",
      "options": [],
      "answer": "2",
      "solution": "Từ đồ thị, đường tiệm cận đứng của đồ thị hàm số là $x = 1$ nên $n = 1$.\\\\\n\t\tĐồ thị đi qua điểm $(0;-1)$ nên $f(0) = -1$, tức là $\\dfrac{m}{0-1} = -1$, suy ra $m = 1$.\\\\\n\t\tVậy $m + n = 2$.",
      "rawLatex": "\\begin{ex}%[2D1H4-2][Nguồn: Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Hà Nội - Mã 1205]\n\t\\immini{\n\t\tCho hàm số $y = f(x) = \\dfrac{x^2 - x + m}{x - n}$ (với $m, n$ là hằng số) có đồ thị như hình vẽ. Giá trị của $m+n$ bằng bao nhiêu?\n\t\t\\shortans{2}\n\t}{\n\t\t\\begin{tikzpicture}[scale=0.55, >=stealth, font=\\footnotesize]\n\t\t\t\\draw[->] (-2.5,0) -- (4.2,0) node[below]{$x$};\n\t\t\t\\draw[->] (0,-3.2) -- (0,4.8) node[left]{$y$};\n\t\t\t\\node[above left] at (0,0) {$O$};\n\t\t\t\\draw[dashed] (1,-3.2) -- (1,4.6);\n\t\t\t\\draw[dashed] (-2.2,-2.2) -- (4.0,4.0);\n\t\t\t\\node[below right] at (1,0) {$1$};\n\t\t\t\\node[left] at (0,-1) {$-1$};\n\t\t\t\\fill (0,-1) circle (1.5pt);\n\t\t\t\\draw[thick, smooth, samples=80, domain=-2.2:0.65] plot (\\x, {((\\x)^2 - \\x + 1)/(\\x - 1)});\n\t\t\t\\draw[thick, smooth, samples=80, domain=1.28:4.0] plot (\\x, {((\\x)^2 - \\x + 1)/(\\x - 1)});\n\t\t\\end{tikzpicture}\n\t}\n\t\\loigiai{\n\t\tTừ đồ thị, đường tiệm cận đứng của đồ thị hàm số là $x = 1$ nên $n = 1$.\\\\\n\t\tĐồ thị đi qua điểm $(0;-1)$ nên $f(0) = -1$, tức là $\\dfrac{m}{0-1} = -1$, suy ra $m = 1$.\\\\\n\t\tVậy $m + n = 2$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "af58594fd4",
      "id6": "2H2H1-2",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "1",
      "lessonName": "Bài 6. Vectơ trong không gian",
      "level": "H",
      "form": "2",
      "qtype": "SA",
      "source": "Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Hà Nội - Mã 1205",
      "figures": [],
      "stem": "Cho tứ diện $OABC$ có các cạnh $OA, OB, OC$ đôi một vuông góc và $OA = OB = OC = 6$. Gọi $M$ là trung điểm của cạnh $AC$. Tích vô hướng $\\overrightarrow{OA}\\cdot\\overrightarrow{BM}$ bằng bao nhiêu?",
      "options": [],
      "answer": "18",
      "solution": "Vì $M$ là trung điểm của $AC$ nên $\\overrightarrow{OM} = \\dfrac{1}{2}\\left(\\overrightarrow{OA} + \\overrightarrow{OC}\\right)$.\\\\\n\t\tDo đó $\\overrightarrow{BM} = \\overrightarrow{OM} - \\overrightarrow{OB} = \\dfrac{1}{2}\\overrightarrow{OA} + \\dfrac{1}{2}\\overrightarrow{OC} - \\overrightarrow{OB}$.\\\\\n\t\tVì $OA, OB, OC$ đôi một vuông góc nên $\\overrightarrow{OA}\\cdot\\overrightarrow{OB} = 0$, $\\overrightarrow{OA}\\cdot\\overrightarrow{OC} = 0$.\\\\\n\t\tSuy ra $\\overrightarrow{OA}\\cdot\\overrightarrow{BM} = \\dfrac{1}{2}\\overrightarrow{OA}^2 + \\dfrac{1}{2}\\overrightarrow{OA}\\cdot\\overrightarrow{OC} - \\overrightarrow{OA}\\cdot\\overrightarrow{OB} = \\dfrac{1}{2}\\cdot 6^2 = 18$.",
      "rawLatex": "\\begin{ex}%[2H2H1-2][Nguồn: Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Hà Nội - Mã 1205]\n\tCho tứ diện $OABC$ có các cạnh $OA, OB, OC$ đôi một vuông góc và $OA = OB = OC = 6$. Gọi $M$ là trung điểm của cạnh $AC$. Tích vô hướng $\\overrightarrow{OA}\\cdot\\overrightarrow{BM}$ bằng bao nhiêu?\n\t\\shortans{18}\n\t\\loigiai{\n\t\tVì $M$ là trung điểm của $AC$ nên $\\overrightarrow{OM} = \\dfrac{1}{2}\\left(\\overrightarrow{OA} + \\overrightarrow{OC}\\right)$.\\\\\n\t\tDo đó $\\overrightarrow{BM} = \\overrightarrow{OM} - \\overrightarrow{OB} = \\dfrac{1}{2}\\overrightarrow{OA} + \\dfrac{1}{2}\\overrightarrow{OC} - \\overrightarrow{OB}$.\\\\\n\t\tVì $OA, OB, OC$ đôi một vuông góc nên $\\overrightarrow{OA}\\cdot\\overrightarrow{OB} = 0$, $\\overrightarrow{OA}\\cdot\\overrightarrow{OC} = 0$.\\\\\n\t\tSuy ra $\\overrightarrow{OA}\\cdot\\overrightarrow{BM} = \\dfrac{1}{2}\\overrightarrow{OA}^2 + \\dfrac{1}{2}\\overrightarrow{OA}\\cdot\\overrightarrow{OC} - \\overrightarrow{OA}\\cdot\\overrightarrow{OB} = \\dfrac{1}{2}\\cdot 6^2 = 18$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "e67ebe3b76",
      "id6": "2D1V5-2",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "5",
      "lessonName": "Bài 5. Ứng dụng đạo hàm giải quyết vấn đề thực tiễn",
      "level": "V",
      "form": "2",
      "qtype": "SA",
      "source": "Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Hà Nội - Mã 1205",
      "figures": [
        "figures/fig_57c14495561f.svg"
      ],
      "stem": "Từ đoạn dây thép thẳng dài $280\\text{ cm}$, bạn Khuê dự định làm khung của một mô hình có dạng khối chóp cụt tứ giác đều với độ dài cạnh của đáy lớn gấp ba lần độ dài cạnh của đáy nhỏ. Đoạn dây thép này được sử dụng vừa đủ để làm tất cả $12$ cạnh của khung gồm: $4$ cạnh đáy lớn, $4$ cạnh đáy nhỏ và $4$ cạnh bên (tham khảo hình vẽ). Bạn Khuê cần chọn độ dài cạnh của đáy nhỏ bằng bao nhiêu xăng-ti-mét để thể tích mô hình khối chóp cụt đều lớn nhất (phần hao hụt ở các mối cắt và mối nối coi là không đáng kể)?",
      "options": [],
      "answer": "10",
      "solution": "Gọi khung là chóp cụt tứ giác đều $ABCD.A'B'C'D'$ với đáy lớn $ABCD$, đáy nhỏ $A'B'C'D'$; $O, O'$ lần lượt là tâm hai đáy.\\\\\n\t\tGọi độ dài cạnh đáy nhỏ là $x$ (cm), suy ra cạnh đáy lớn là $3x$ (cm).\\\\\n\t\tTổng độ dài $12$ cạnh là $280\\text{ cm}$ nên $4\\cdot 3x + 4x + 4AA' = 280$, suy ra $AA' = 70 - 4x$.\\\\\n\t\tTa có $OA = \\dfrac{3x\\sqrt{2}}{2}$, $O'A' = \\dfrac{x\\sqrt{2}}{2}$. Tứ giác $OAA'O'$ là hình thang vuông nên chiều cao $h = OO'$ thỏa mãn\n\t\t$$h^2 = AA'^2 - (OA - O'A')^2 = (70 - 4x)^2 - 2x^2 = 14\\left(x^2 - 40x + 350\\right).$$\n\t\tĐiều kiện: $x > 0$ và $70 - 4x > x\\sqrt{2}$, tức là $0 < x < 20 - 5\\sqrt{2}$.\\\\\n\t\tDiện tích hai đáy là $S = 9x^2$, $S' = x^2$. Thể tích khối chóp cụt đều là\n\t\t$$V = \\dfrac{h}{3}\\left(S + S' + \\sqrt{SS'}\\right) = \\dfrac{h}{3}\\left(9x^2 + x^2 + 3x^2\\right) = \\dfrac{13}{3}x^2 h.$$\n\t\tSuy ra $V^2 = \\dfrac{169}{9}x^4 h^2 = \\dfrac{2366}{9}x^4\\left(x^2 - 40x + 350\\right)$.\\\\\n\t\tVì $V > 0$ nên $V$ lớn nhất khi $g(x) = x^4\\left(x^2 - 40x + 350\\right)$ lớn nhất trên khoảng $\\left(0; 20 - 5\\sqrt{2}\\right)$.\\\\\n\t\tTa có $g'(x) = 4x^3\\left(x^2 - 40x + 350\\right) + x^4(2x - 40) = 2x^3\\left(3x^2 - 100x + 700\\right) = 2x^3(x - 10)(3x - 70)$.\\\\\n\t\tTrên khoảng $\\left(0; 20 - 5\\sqrt{2}\\right)$: $g'(x) = 0$ khi $x = 10$ (nhận) hoặc $x = \\dfrac{70}{3}$ (loại).\\\\\n\t\tVì $g'(x) > 0$ với $0 < x < 10$ và $g'(x) < 0$ với $10 < x < 20 - 5\\sqrt{2}$ nên $g(x)$ đạt giá trị lớn nhất tại $x = 10$, khi đó thể tích khối chóp cụt đều lớn nhất.\\\\\n\t\tVậy cạnh đáy nhỏ cần chọn là $10\\text{ cm}$.",
      "rawLatex": "\\begin{ex}%[2D1V5-2][Nguồn: Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Hà Nội - Mã 1205]\n\t\\immini{\n\t\tTừ đoạn dây thép thẳng dài $280\\text{ cm}$, bạn Khuê dự định làm khung của một mô hình có dạng khối chóp cụt tứ giác đều với độ dài cạnh của đáy lớn gấp ba lần độ dài cạnh của đáy nhỏ. Đoạn dây thép này được sử dụng vừa đủ để làm tất cả $12$ cạnh của khung gồm: $4$ cạnh đáy lớn, $4$ cạnh đáy nhỏ và $4$ cạnh bên (tham khảo hình vẽ). Bạn Khuê cần chọn độ dài cạnh của đáy nhỏ bằng bao nhiêu xăng-ti-mét để thể tích mô hình khối chóp cụt đều lớn nhất (phần hao hụt ở các mối cắt và mối nối coi là không đáng kể)?\n\t\t\\shortans{10}\n\t}{\n\t\t\\begin{tikzpicture}[scale=0.65]\n\t\t\t\\coordinate (A) at (0,0);\n\t\t\t\\coordinate (B) at (4,0);\n\t\t\t\\coordinate (C) at (3.2,-1.1);\n\t\t\t\\coordinate (D) at (-0.8,-1.1);\n\t\t\t\\coordinate (A') at (1.1,2.2);\n\t\t\t\\coordinate (B') at (2.7,2.2);\n\t\t\t\\coordinate (C') at (2.4,1.75);\n\t\t\t\\coordinate (D') at (0.8,1.75);\n\t\t\t\\draw[thick] (D)--(C)--(B);\n\t\t\t\\draw[thick] (A')--(B')--(C')--(D')--cycle;\n\t\t\t\\draw[thick] (D)--(D') (C)--(C') (B)--(B');\n\t\t\t\\draw[dashed] (D)--(A)--(B) (A)--(A');\n\t\t\\end{tikzpicture}\n\t}\n\t\\loigiai{\n\t\tGọi khung là chóp cụt tứ giác đều $ABCD.A'B'C'D'$ với đáy lớn $ABCD$, đáy nhỏ $A'B'C'D'$; $O, O'$ lần lượt là tâm hai đáy.\\\\\n\t\tGọi độ dài cạnh đáy nhỏ là $x$ (cm), suy ra cạnh đáy lớn là $3x$ (cm).\\\\\n\t\tTổng độ dài $12$ cạnh là $280\\text{ cm}$ nên $4\\cdot 3x + 4x + 4AA' = 280$, suy ra $AA' = 70 - 4x$.\\\\\n\t\tTa có $OA = \\dfrac{3x\\sqrt{2}}{2}$, $O'A' = \\dfrac{x\\sqrt{2}}{2}$. Tứ giác $OAA'O'$ là hình thang vuông nên chiều cao $h = OO'$ thỏa mãn\n\t\t$$h^2 = AA'^2 - (OA - O'A')^2 = (70 - 4x)^2 - 2x^2 = 14\\left(x^2 - 40x + 350\\right).$$\n\t\tĐiều kiện: $x > 0$ và $70 - 4x > x\\sqrt{2}$, tức là $0 < x < 20 - 5\\sqrt{2}$.\\\\\n\t\tDiện tích hai đáy là $S = 9x^2$, $S' = x^2$. Thể tích khối chóp cụt đều là\n\t\t$$V = \\dfrac{h}{3}\\left(S + S' + \\sqrt{SS'}\\right) = \\dfrac{h}{3}\\left(9x^2 + x^2 + 3x^2\\right) = \\dfrac{13}{3}x^2 h.$$\n\t\tSuy ra $V^2 = \\dfrac{169}{9}x^4 h^2 = \\dfrac{2366}{9}x^4\\left(x^2 - 40x + 350\\right)$.\\\\\n\t\tVì $V > 0$ nên $V$ lớn nhất khi $g(x) = x^4\\left(x^2 - 40x + 350\\right)$ lớn nhất trên khoảng $\\left(0; 20 - 5\\sqrt{2}\\right)$.\\\\\n\t\tTa có $g'(x) = 4x^3\\left(x^2 - 40x + 350\\right) + x^4(2x - 40) = 2x^3\\left(3x^2 - 100x + 700\\right) = 2x^3(x - 10)(3x - 70)$.\\\\\n\t\tTrên khoảng $\\left(0; 20 - 5\\sqrt{2}\\right)$: $g'(x) = 0$ khi $x = 10$ (nhận) hoặc $x = \\dfrac{70}{3}$ (loại).\\\\\n\t\tVì $g'(x) > 0$ với $0 < x < 10$ và $g'(x) < 0$ với $10 < x < 20 - 5\\sqrt{2}$ nên $g(x)$ đạt giá trị lớn nhất tại $x = 10$, khi đó thể tích khối chóp cụt đều lớn nhất.\\\\\n\t\tVậy cạnh đáy nhỏ cần chọn là $10\\text{ cm}$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "9b45a25a89",
      "id6": "2H2H3-1",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "3",
      "lessonName": "Bài 8. Biểu thức tọa độ của các phép toán vectơ",
      "level": "H",
      "form": "1",
      "qtype": "SA",
      "source": "Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Hà Nội - Mã 1205",
      "figures": [],
      "stem": "Trong không gian $Oxyz$, cho hai vectơ $\\vec{u}(1;1;2)$ và $\\vec{v}(2;y;z)$. Biết rằng, vectơ $\\vec{u}$ cùng phương với vectơ $\\vec{v}$. Giá trị của $y^2 + z^2$ bằng bao nhiêu?",
      "options": [],
      "answer": "20",
      "solution": "Vì $\\vec{u}(1;1;2)$ cùng phương với $\\vec{v}(2;y;z)$ nên tồn tại số $k$ sao cho $\\vec{v} = k\\vec{u}$, tức là $(2;y;z) = (k;k;2k)$.\\\\\n\t\tSuy ra $k = 2$, $y = 2$, $z = 4$.\\\\\n\t\tVậy $y^2 + z^2 = 4 + 16 = 20$.",
      "rawLatex": "\\begin{ex}%[2H2H3-1][Nguồn: Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Hà Nội - Mã 1205]\n\tTrong không gian $Oxyz$, cho hai vectơ $\\vec{u}(1;1;2)$ và $\\vec{v}(2;y;z)$. Biết rằng, vectơ $\\vec{u}$ cùng phương với vectơ $\\vec{v}$. Giá trị của $y^2 + z^2$ bằng bao nhiêu?\n\t\\shortans{20}\n\t\\loigiai{\n\t\tVì $\\vec{u}(1;1;2)$ cùng phương với $\\vec{v}(2;y;z)$ nên tồn tại số $k$ sao cho $\\vec{v} = k\\vec{u}$, tức là $(2;y;z) = (k;k;2k)$.\\\\\n\t\tSuy ra $k = 2$, $y = 2$, $z = 4$.\\\\\n\t\tVậy $y^2 + z^2 = 4 + 16 = 20$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "8b3ed50854",
      "id6": "2D1N1-2",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "1",
      "lessonName": "Bài 1. Tính đơn điệu và cực trị của hàm số",
      "level": "N",
      "form": "2",
      "qtype": "MC",
      "source": "Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0101",
      "figures": [
        "figures/fig_572b035e4945.svg"
      ],
      "stem": "Cho hàm số $y=f(x)$ có đồ thị là đường cong như hình bên. Giá trị cực tiểu của hàm số đã cho bằng",
      "options": [
        {
          "label": "A",
          "text": "$4$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$0$",
          "isTrue": true
        },
        {
          "label": "C",
          "text": "$-1$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$1$",
          "isTrue": false
        }
      ],
      "answer": "B",
      "solution": "Từ đồ thị, hàm số đạt cực tiểu tại điểm $(-1;0)$ nên giá trị cực tiểu của hàm số bằng $0$.",
      "rawLatex": "\\begin{ex}%[2D1N1-2][Nguồn: Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0101]\n\t\\immini{\n\t\tCho hàm số $y=f(x)$ có đồ thị là đường cong như hình bên. Giá trị cực tiểu của hàm số đã cho bằng\n\t\t\\choice\n\t\t{$4$}\n\t\t{\\True $0$}\n\t\t{$-1$}\n\t\t{$1$}\n\t}{\n\t\t\\begin{tikzpicture}[scale=0.55, >=stealth, font=\\footnotesize]\n\t\t\t\\draw[->] (-2.2,0) -- (3.0,0) node[below]{$x$};\n\t\t\t\\draw[->] (0,-1.5) -- (0,4.8) node[left]{$y$};\n\t\t\t\\node[below right] at (0,0) {$O$};\n\t\t\t\\draw[thick, smooth, samples=100, domain=-1.85:2.12] plot (\\x, {-(\\x)^3 + 3*(\\x) + 2});\n\t\t\t\\draw[dashed] (1,0) node[below]{$1$} -- (1,4) -- (0,4) node[left]{$4$};\n\t\t\t\\node[below] at (-1,0) {$-1$};\n\t\t\t\\node[below right] at (2,0) {$2$};\n\t\t\t\\node[left] at (0,2) {$2$};\n\t\t\\end{tikzpicture}\n\t}\n\t\\loigiai{\n\t\tTừ đồ thị, hàm số đạt cực tiểu tại điểm $(-1;0)$ nên giá trị cực tiểu của hàm số bằng $0$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "f5a6359574",
      "id6": "2D1N2-1",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "2",
      "lessonName": "Bài 2. Giá trị lớn nhất và giá trị nhỏ nhất của hàm số",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0101",
      "figures": [],
      "stem": "Giá trị nhỏ nhất của hàm số $y = x^4 - 2x^2 + 3$ trên đoạn $[0;2]$ bằng",
      "options": [
        {
          "label": "A",
          "text": "$3$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$11$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$2$",
          "isTrue": true
        },
        {
          "label": "D",
          "text": "$0$",
          "isTrue": false
        }
      ],
      "answer": "C",
      "solution": "Ta có $y' = 4x^3 - 4x = 4x(x^2 - 1)$. Trên đoạn $[0;2]$, $y' = 0 \\Leftrightarrow x = 0$ hoặc $x = 1$.\\\\\n\t\tTính các giá trị: $y(0) = 3$, $y(1) = 2$, $y(2) = 11$.\\\\\n\t\tVậy $\\min\\limits_{[0;2]} y = 2$.",
      "rawLatex": "\\begin{ex}%[2D1N2-1][Nguồn: Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0101]\n\tGiá trị nhỏ nhất của hàm số $y = x^4 - 2x^2 + 3$ trên đoạn $[0;2]$ bằng\n\t\\choice\n\t{$3$}\n\t{$11$}\n\t{\\True $2$}\n\t{$0$}\n\t\\loigiai{\n\t\tTa có $y' = 4x^3 - 4x = 4x(x^2 - 1)$. Trên đoạn $[0;2]$, $y' = 0 \\Leftrightarrow x = 0$ hoặc $x = 1$.\\\\\n\t\tTính các giá trị: $y(0) = 3$, $y(1) = 2$, $y(2) = 11$.\\\\\n\t\tVậy $\\min\\limits_{[0;2]} y = 2$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "b22d024beb",
      "id6": "2D1N3-1",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "3",
      "lessonName": "Bài 3. Đường tiệm cận của đồ thị hàm số",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0101",
      "figures": [],
      "stem": "Tiệm cận ngang của đồ thị hàm số $y = \\dfrac{4x-1}{2x+6}$ là đường thẳng có phương trình",
      "options": [
        {
          "label": "A",
          "text": "$y = 2$",
          "isTrue": true
        },
        {
          "label": "B",
          "text": "$y = 4$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$x = -3$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$x = \\dfrac{1}{4}$",
          "isTrue": false
        }
      ],
      "answer": "A",
      "solution": "Ta có $\\lim\\limits_{x \\to \\pm\\infty} \\dfrac{4x-1}{2x+6} = \\dfrac{4}{2} = 2$ nên tiệm cận ngang của đồ thị hàm số là đường thẳng $y = 2$.",
      "rawLatex": "\\begin{ex}%[2D1N3-1][Nguồn: Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0101]\n\tTiệm cận ngang của đồ thị hàm số $y = \\dfrac{4x-1}{2x+6}$ là đường thẳng có phương trình\n\t\\choice\n\t{\\True $y = 2$}\n\t{$y = 4$}\n\t{$x = -3$}\n\t{$x = \\dfrac{1}{4}$}\n\t\\loigiai{\n\t\tTa có $\\lim\\limits_{x \\to \\pm\\infty} \\dfrac{4x-1}{2x+6} = \\dfrac{4}{2} = 2$ nên tiệm cận ngang của đồ thị hàm số là đường thẳng $y = 2$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "46f3d493b0",
      "id6": "2D1N4-1",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "4",
      "lessonName": "Bài 4. Khảo sát sự biến thiên và vẽ đồ thị của hàm số",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0101",
      "figures": [
        "figures/fig_9c2e43ce0102.svg"
      ],
      "stem": "Đường cong trong hình bên là đồ thị của hàm số nào dưới đây?",
      "options": [
        {
          "label": "A",
          "text": "$y = \\dfrac{x^2+x+1}{x+1}$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$y = \\dfrac{x^2-x-1}{x-1}$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$y = \\dfrac{-x^2+x-1}{x-1}$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$y = \\dfrac{x^2-x+1}{x-1}$",
          "isTrue": true
        }
      ],
      "answer": "D",
      "solution": "Từ đồ thị, tiệm cận đứng là $x = 1$, tiệm cận xiên là $y = x$, và đồ thị đi qua điểm cực tiểu $(2;3)$.\\\\\n\t\tXét $y = \\dfrac{x^2-x+1}{x-1} = x + \\dfrac{1}{x-1}$ thỏa mãn TCĐ $x=1$, TCX $y=x$ và $y(2) = 3$.",
      "rawLatex": "\\begin{ex}%[2D1N4-1][Nguồn: Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0101]\n\t\\immini{\n\t\tĐường cong trong hình bên là đồ thị của hàm số nào dưới đây?\n\t\t\\choice\n\t\t{$y = \\dfrac{x^2+x+1}{x+1}$}\n\t\t{$y = \\dfrac{x^2-x-1}{x-1}$}\n\t\t{$y = \\dfrac{-x^2+x-1}{x-1}$}\n\t\t{\\True $y = \\dfrac{x^2-x+1}{x-1}$}\n\t}{\n\t\t\\begin{tikzpicture}[scale=0.5, >=stealth, font=\\footnotesize]\n\t\t\t\\draw[->] (-2.2,0) -- (4.2,0) node[below]{$x$};\n\t\t\t\\draw[->] (0,-2.8) -- (0,5.2) node[left]{$y$};\n\t\t\t\\node[above left] at (0,0) {$O$};\n\t\t\t\\draw[dashed] (1,-2.8) -- (1,5.0);\n\t\t\t\\draw[dashed] (-2.2,-2.2) -- (4.0,4.0);\n\t\t\t\\draw[dashed] (2,0) node[below]{$2$} -- (2,3) -- (0,3) node[left]{$3$};\n\t\t\t\\node[below right] at (1,0) {$1$};\n\t\t\t\\draw[thick, smooth, samples=80, domain=-2.2:0.65] plot (\\x, {((\\x)^2 - \\x + 1)/(\\x - 1)});\n\t\t\t\\draw[thick, smooth, samples=80, domain=1.25:4.0] plot (\\x, {((\\x)^2 - \\x + 1)/(\\x - 1)});\n\t\t\\end{tikzpicture}\n\t}\n\t\\loigiai{\n\t\tTừ đồ thị, tiệm cận đứng là $x = 1$, tiệm cận xiên là $y = x$, và đồ thị đi qua điểm cực tiểu $(2;3)$.\\\\\n\t\tXét $y = \\dfrac{x^2-x+1}{x-1} = x + \\dfrac{1}{x-1}$ thỏa mãn TCĐ $x=1$, TCX $y=x$ và $y(2) = 3$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "df2f81da8b",
      "id6": "2H2N1-1",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "1",
      "lessonName": "Bài 6. Vectơ trong không gian",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0101",
      "figures": [],
      "stem": "Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình chữ nhật. Vectơ nào dưới đây ngược hướng với vectơ $\\overrightarrow{AB}$?",
      "options": [
        {
          "label": "A",
          "text": "$\\overrightarrow{DC}$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$\\overrightarrow{CD}$",
          "isTrue": true
        },
        {
          "label": "C",
          "text": "$\\overrightarrow{AD}$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$\\overrightarrow{BC}$",
          "isTrue": false
        }
      ],
      "answer": "B",
      "solution": "Vì $ABCD$ là hình chữ nhật nên $AB \\parallel CD$ và hai vectơ $\\overrightarrow{AB}$, $\\overrightarrow{CD}$ ngược hướng nhau.",
      "rawLatex": "\\begin{ex}%[2H2N1-1][Nguồn: Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0101]\n\tCho hình chóp $S.ABCD$ có đáy $ABCD$ là hình chữ nhật. Vectơ nào dưới đây ngược hướng với vectơ $\\overrightarrow{AB}$?\n\t\\choice\n\t{$\\overrightarrow{DC}$}\n\t{\\True $\\overrightarrow{CD}$}\n\t{$\\overrightarrow{AD}$}\n\t{$\\overrightarrow{BC}$}\n\t\\loigiai{\n\t\tVì $ABCD$ là hình chữ nhật nên $AB \\parallel CD$ và hai vectơ $\\overrightarrow{AB}$, $\\overrightarrow{CD}$ ngược hướng nhau.\n\t}\n\\end{ex}"
    },
    {
      "uid": "b2ca36bd43",
      "id6": "2H2N1-1",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "1",
      "lessonName": "Bài 6. Vectơ trong không gian",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0101",
      "figures": [],
      "stem": "Cho hình lăng trụ tam giác $ABC.A'B'C'$. Vectơ $\\overrightarrow{AB} + \\overrightarrow{B'C'}$ bằng",
      "options": [
        {
          "label": "A",
          "text": "$\\overrightarrow{AC}$",
          "isTrue": true
        },
        {
          "label": "B",
          "text": "$\\overrightarrow{AC'}$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$\\overrightarrow{A'C}$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$\\overrightarrow{CA}$",
          "isTrue": false
        }
      ],
      "answer": "A",
      "solution": "Vì $BCC'B'$ là hình bình hành nên $\\overrightarrow{B'C'} = \\overrightarrow{BC}$. Do đó $\\overrightarrow{AB} + \\overrightarrow{B'C'} = \\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC}$.",
      "rawLatex": "\\begin{ex}%[2H2N1-1][Nguồn: Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0101]\n\tCho hình lăng trụ tam giác $ABC.A'B'C'$. Vectơ $\\overrightarrow{AB} + \\overrightarrow{B'C'}$ bằng\n\t\\choice\n\t{\\True $\\overrightarrow{AC}$}\n\t{$\\overrightarrow{AC'}$}\n\t{$\\overrightarrow{A'C}$}\n\t{$\\overrightarrow{CA}$}\n\t\\loigiai{\n\t\tVì $BCC'B'$ là hình bình hành nên $\\overrightarrow{B'C'} = \\overrightarrow{BC}$. Do đó $\\overrightarrow{AB} + \\overrightarrow{B'C'} = \\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC}$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "c18e31014d",
      "id6": "2H2H1-2",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "1",
      "lessonName": "Bài 6. Vectơ trong không gian",
      "level": "H",
      "form": "2",
      "qtype": "MC",
      "source": "Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0101",
      "figures": [],
      "stem": "Cho hình lập phương $ABCD.A'B'C'D'$ có cạnh bằng $2$. Tích vô hướng $\\overrightarrow{AB'}\\cdot\\overrightarrow{AD'}$ bằng",
      "options": [
        {
          "label": "A",
          "text": "$8$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$4\\sqrt{2}$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$4$",
          "isTrue": true
        },
        {
          "label": "D",
          "text": "$0$",
          "isTrue": false
        }
      ],
      "answer": "C",
      "solution": "Ta có $AB' = AD' = B'D' = 2\\sqrt{2}$ nên tam giác $AB'D'$ đều, suy ra $\\widehat{B'AD'} = 60^\\circ$.\\\\\n\t\tDo đó $\\overrightarrow{AB'}\\cdot\\overrightarrow{AD'} = AB'\\cdot AD'\\cdot\\cos 60^\\circ = 2\\sqrt{2}\\cdot 2\\sqrt{2}\\cdot\\dfrac{1}{2} = 4$.",
      "rawLatex": "\\begin{ex}%[2H2H1-2][Nguồn: Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0101]\n\tCho hình lập phương $ABCD.A'B'C'D'$ có cạnh bằng $2$. Tích vô hướng $\\overrightarrow{AB'}\\cdot\\overrightarrow{AD'}$ bằng\n\t\\choice\n\t{$8$}\n\t{$4\\sqrt{2}$}\n\t{\\True $4$}\n\t{$0$}\n\t\\loigiai{\n\t\tTa có $AB' = AD' = B'D' = 2\\sqrt{2}$ nên tam giác $AB'D'$ đều, suy ra $\\widehat{B'AD'} = 60^\\circ$.\\\\\n\t\tDo đó $\\overrightarrow{AB'}\\cdot\\overrightarrow{AD'} = AB'\\cdot AD'\\cdot\\cos 60^\\circ = 2\\sqrt{2}\\cdot 2\\sqrt{2}\\cdot\\dfrac{1}{2} = 4$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "c2f5280565",
      "id6": "2H2N2-1",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "2",
      "lessonName": "Bài 7. Hệ trục tọa độ trong không gian",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0101",
      "figures": [],
      "stem": "Trong không gian $Oxyz$, hình chiếu vuông góc của điểm $M(3;-1;2)$ trên mặt phẳng $(Oxz)$ là điểm có tọa độ",
      "options": [
        {
          "label": "A",
          "text": "$(0;-1;2)$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$(3;-1;0)$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$(0;-1;0)$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$(3;0;2)$",
          "isTrue": true
        }
      ],
      "answer": "D",
      "solution": "Hình chiếu vuông góc của điểm $M(x;y;z)$ trên mặt phẳng $(Oxz)$ là điểm $(x;0;z)$, nên hình chiếu của $M(3;-1;2)$ là $(3;0;2)$.",
      "rawLatex": "\\begin{ex}%[2H2N2-1][Nguồn: Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0101]\n\tTrong không gian $Oxyz$, hình chiếu vuông góc của điểm $M(3;-1;2)$ trên mặt phẳng $(Oxz)$ là điểm có tọa độ\n\t\\choice\n\t{$(0;-1;2)$}\n\t{$(3;-1;0)$}\n\t{$(0;-1;0)$}\n\t{\\True $(3;0;2)$}\n\t\\loigiai{\n\t\tHình chiếu vuông góc của điểm $M(x;y;z)$ trên mặt phẳng $(Oxz)$ là điểm $(x;0;z)$, nên hình chiếu của $M(3;-1;2)$ là $(3;0;2)$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "936b016612",
      "id6": "2H2N3-2",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "3",
      "lessonName": "Bài 8. Biểu thức tọa độ của các phép toán vectơ",
      "level": "N",
      "form": "2",
      "qtype": "MC",
      "source": "Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0101",
      "figures": [],
      "stem": "Trong không gian $Oxyz$, cho hai điểm $A(1;2;-3)$ và $B(3;-2;1)$. Trung điểm của đoạn thẳng $AB$ có tọa độ là",
      "options": [
        {
          "label": "A",
          "text": "$(2;0;-1)$",
          "isTrue": true
        },
        {
          "label": "B",
          "text": "$(4;0;-2)$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$(1;-2;2)$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$(-1;2;-2)$",
          "isTrue": false
        }
      ],
      "answer": "A",
      "solution": "Tọa độ trung điểm $I$ của đoạn thẳng $AB$ là $I\\left(\\dfrac{1+3}{2}; \\dfrac{2+(-2)}{2}; \\dfrac{-3+1}{2}\\right) = (2;0;-1)$.",
      "rawLatex": "\\begin{ex}%[2H2N3-2][Nguồn: Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0101]\n\tTrong không gian $Oxyz$, cho hai điểm $A(1;2;-3)$ và $B(3;-2;1)$. Trung điểm của đoạn thẳng $AB$ có tọa độ là\n\t\\choice\n\t{\\True $(2;0;-1)$}\n\t{$(4;0;-2)$}\n\t{$(1;-2;2)$}\n\t{$(-1;2;-2)$}\n\t\\loigiai{\n\t\tTọa độ trung điểm $I$ của đoạn thẳng $AB$ là $I\\left(\\dfrac{1+3}{2}; \\dfrac{2+(-2)}{2}; \\dfrac{-3+1}{2}\\right) = (2;0;-1)$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "f89c76125b",
      "id6": "2H2N3-3",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "3",
      "lessonName": "Bài 8. Biểu thức tọa độ của các phép toán vectơ",
      "level": "N",
      "form": "3",
      "qtype": "MC",
      "source": "Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0101",
      "figures": [],
      "stem": "Trong không gian $Oxyz$, cho hai vectơ $\\vec{a} = (3;-1;2)$ và $\\vec{b} = (1;2;-4)$. Tích vô hướng $\\vec{a}\\cdot\\vec{b}$ bằng",
      "options": [
        {
          "label": "A",
          "text": "$7$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$(3;-2;-8)$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$-7$",
          "isTrue": true
        },
        {
          "label": "D",
          "text": "$-9$",
          "isTrue": false
        }
      ],
      "answer": "C",
      "solution": "Ta có $\\vec{a}\\cdot\\vec{b} = 3\\cdot 1 + (-1)\\cdot 2 + 2\\cdot(-4) = 3 - 2 - 8 = -7$.",
      "rawLatex": "\\begin{ex}%[2H2N3-3][Nguồn: Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0101]\n\tTrong không gian $Oxyz$, cho hai vectơ $\\vec{a} = (3;-1;2)$ và $\\vec{b} = (1;2;-4)$. Tích vô hướng $\\vec{a}\\cdot\\vec{b}$ bằng\n\t\\choice\n\t{$7$}\n\t{$(3;-2;-8)$}\n\t{\\True $-7$}\n\t{$-9$}\n\t\\loigiai{\n\t\tTa có $\\vec{a}\\cdot\\vec{b} = 3\\cdot 1 + (-1)\\cdot 2 + 2\\cdot(-4) = 3 - 2 - 8 = -7$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "b9d5d43a3c",
      "id6": "2D3N1-1",
      "chapter": "2D3",
      "chapterName": "Chương III",
      "lesson": "1",
      "lessonName": "Bài 9. Khoảng biến thiên và khoảng tứ phân vị",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0101",
      "figures": [],
      "stem": "Thời gian ngủ mỗi đêm của $40$ học sinh lớp 12 được thống kê trong bảng sau:\n\t\n\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tThời gian (giờ) & $[4;5)$ & $[5;6)$ & $[6;7)$ & $[7;8)$ & $[8;9)$ \\\\\n\t\t\t\\hline\n\t\t\tSố học sinh & $3$ & $8$ & $15$ & $10$ & $4$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\n\tKhoảng biến thiên của mẫu số liệu ghép nhóm trên bằng",
      "options": [
        {
          "label": "A",
          "text": "$9$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$5$",
          "isTrue": true
        },
        {
          "label": "C",
          "text": "$15$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$4$",
          "isTrue": false
        }
      ],
      "answer": "B",
      "solution": "Khoảng biến thiên của mẫu số liệu ghép nhóm là $R = 9 - 4 = 5$.",
      "rawLatex": "\\begin{ex}%[2D3N1-1][Nguồn: Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0101]\n\tThời gian ngủ mỗi đêm của $40$ học sinh lớp 12 được thống kê trong bảng sau:\n\t\\begin{center}\n\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tThời gian (giờ) & $[4;5)$ & $[5;6)$ & $[6;7)$ & $[7;8)$ & $[8;9)$ \\\\\n\t\t\t\\hline\n\t\t\tSố học sinh & $3$ & $8$ & $15$ & $10$ & $4$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\\end{center}\n\tKhoảng biến thiên của mẫu số liệu ghép nhóm trên bằng\n\t\\choice\n\t{$9$}\n\t{\\True $5$}\n\t{$15$}\n\t{$4$}\n\t\\loigiai{\n\t\tKhoảng biến thiên của mẫu số liệu ghép nhóm là $R = 9 - 4 = 5$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "c93a5381b4",
      "id6": "2D3N2-1",
      "chapter": "2D3",
      "chapterName": "Chương III",
      "lesson": "2",
      "lessonName": "Bài 10. Phương sai và độ lệch chuẩn",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0101",
      "figures": [],
      "stem": "Cho mẫu số liệu ghép nhóm gồm $k$ nhóm, nhóm thứ $i$ có giá trị đại diện $x_i$ và tần số $m_i$ ($i = 1,2,\\dots,k$); cỡ mẫu $n = m_1 + \\dots + m_k$ và số trung bình là $\\bar{x}$. Phương sai của mẫu số liệu được tính theo công thức nào dưới đây?",
      "options": [
        {
          "label": "A",
          "text": "$s^2 = \\dfrac{1}{n}\\left[m_1(x_1-\\bar{x}) + \\dots + m_k(x_k-\\bar{x})\\right]$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$s^2 = \\dfrac{1}{n}\\left(m_1x_1^2 + \\dots + m_kx_k^2\\right) - \\bar{x}$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$s^2 = \\dfrac{1}{n}\\left(m_1x_1^2 + \\dots + m_kx_k^2\\right) + \\bar{x}^2$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$s^2 = \\dfrac{1}{n}\\left[m_1(x_1-\\bar{x})^2 + \\dots + m_k(x_k-\\bar{x})^2\\right]$",
          "isTrue": true
        }
      ],
      "answer": "D",
      "solution": "Theo định nghĩa, phương sai của mẫu số liệu ghép nhóm là $s^2 = \\dfrac{1}{n}\\left[m_1(x_1-\\bar{x})^2 + \\dots + m_k(x_k-\\bar{x})^2\\right]$.",
      "rawLatex": "\\begin{ex}%[2D3N2-1][Nguồn: Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0101]\n\tCho mẫu số liệu ghép nhóm gồm $k$ nhóm, nhóm thứ $i$ có giá trị đại diện $x_i$ và tần số $m_i$ ($i = 1,2,\\dots,k$); cỡ mẫu $n = m_1 + \\dots + m_k$ và số trung bình là $\\bar{x}$. Phương sai của mẫu số liệu được tính theo công thức nào dưới đây?\n\t\\choice\n\t{$s^2 = \\dfrac{1}{n}\\left[m_1(x_1-\\bar{x}) + \\dots + m_k(x_k-\\bar{x})\\right]$}\n\t{$s^2 = \\dfrac{1}{n}\\left(m_1x_1^2 + \\dots + m_kx_k^2\\right) - \\bar{x}$}\n\t{$s^2 = \\dfrac{1}{n}\\left(m_1x_1^2 + \\dots + m_kx_k^2\\right) + \\bar{x}^2$}\n\t{\\True $s^2 = \\dfrac{1}{n}\\left[m_1(x_1-\\bar{x})^2 + \\dots + m_k(x_k-\\bar{x})^2\\right]$}\n\t\\loigiai{\n\t\tTheo định nghĩa, phương sai của mẫu số liệu ghép nhóm là $s^2 = \\dfrac{1}{n}\\left[m_1(x_1-\\bar{x})^2 + \\dots + m_k(x_k-\\bar{x})^2\\right]$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "b2edef1109",
      "id6": "2D1H4-2",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "4",
      "lessonName": "Bài 4. Khảo sát sự biến thiên và vẽ đồ thị của hàm số",
      "level": "H",
      "form": "2",
      "qtype": "TF",
      "source": "Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0101",
      "figures": [],
      "stem": "Cho hàm số $y = f(x) = \\dfrac{x^2 - x - 1}{x - 2}$.",
      "options": [
        {
          "label": "a",
          "text": "Hàm số đã cho nghịch biến trên khoảng $(3;+\\infty)$",
          "isTrue": false
        },
        {
          "label": "b",
          "text": "Hàm số đã cho đạt cực đại tại $x = 3$",
          "isTrue": false
        },
        {
          "label": "c",
          "text": "Giá trị nhỏ nhất của hàm số đã cho trên đoạn $\\left[\\dfrac{5}{2};4\\right]$ bằng $5$",
          "isTrue": true
        },
        {
          "label": "d",
          "text": "Hai đường tiệm cận của đồ thị hàm số đã cho cùng với trục hoành tạo thành một tam giác có diện tích bằng $\\dfrac{9}{2}$",
          "isTrue": true
        }
      ],
      "answer": "SSĐĐ",
      "solution": "Ta có $y = x + 1 + \\dfrac{1}{x-2}$, suy ra $y' = 1 - \\dfrac{1}{(x-2)^2} = \\dfrac{x^2 - 4x + 3}{(x-2)^2}$.\\\\\n\t\t$y' = 0 \\Leftrightarrow x = 1$ hoặc $x = 3$.\n\t\t\\begin{itemchoice}\n\t\t\t\\itemch Sai. Trên khoảng $(3;+\\infty)$, $y' > 0$ nên hàm số đồng biến.\n\t\t\t\\itemch Sai. Khi đi qua $x = 3$, $y'$ đổi dấu từ âm sang dương nên hàm số đạt cực tiểu tại $x = 3$.\n\t\t\t\\itemch Đúng. Trên đoạn $\\left[\\dfrac{5}{2};4\\right]$, hàm số giảm trên $\\left(\\dfrac{5}{2};3\\right)$ và tăng trên $(3;4)$, do đó $\\min\\limits_{\\left[\\frac{5}{2};4\\right]} f(x) = f(3) = 5$.\n\t\t\t\\itemch Đúng. Đồ thị có tiệm cận đứng $d_1: x = 2$ và tiệm cận xiên $d_2: y = x + 1$.\\\\\n\t\t\tGiao điểm $d_1 \\cap d_2 = I(2;3)$, $d_1 \\cap Ox = M(2;0)$, $d_2 \\cap Ox = N(-1;0)$.\\\\\n\t\t\tTam giác $IMN$ vuông tại $M$ có $MN = 3$, $IM = 3$ nên $S_{\\triangle IMN} = \\dfrac{1}{2}\\cdot 3\\cdot 3 = \\dfrac{9}{2}$.\n\t\t\\end{itemchoice}",
      "rawLatex": "\\begin{ex}%[2D1H4-2][Nguồn: Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0101]\n\tCho hàm số $y = f(x) = \\dfrac{x^2 - x - 1}{x - 2}$.\n\t\\choiceTF\n\t{Hàm số đã cho nghịch biến trên khoảng $(3;+\\infty)$}\n\t{Hàm số đã cho đạt cực đại tại $x = 3$}\n\t{\\True Giá trị nhỏ nhất của hàm số đã cho trên đoạn $\\left[\\dfrac{5}{2};4\\right]$ bằng $5$}\n\t{\\True Hai đường tiệm cận của đồ thị hàm số đã cho cùng với trục hoành tạo thành một tam giác có diện tích bằng $\\dfrac{9}{2}$}\n\t\\loigiai{\n\t\tTa có $y = x + 1 + \\dfrac{1}{x-2}$, suy ra $y' = 1 - \\dfrac{1}{(x-2)^2} = \\dfrac{x^2 - 4x + 3}{(x-2)^2}$.\\\\\n\t\t$y' = 0 \\Leftrightarrow x = 1$ hoặc $x = 3$.\n\t\t\\begin{itemchoice}\n\t\t\t\\itemch Sai. Trên khoảng $(3;+\\infty)$, $y' > 0$ nên hàm số đồng biến.\n\t\t\t\\itemch Sai. Khi đi qua $x = 3$, $y'$ đổi dấu từ âm sang dương nên hàm số đạt cực tiểu tại $x = 3$.\n\t\t\t\\itemch Đúng. Trên đoạn $\\left[\\dfrac{5}{2};4\\right]$, hàm số giảm trên $\\left(\\dfrac{5}{2};3\\right)$ và tăng trên $(3;4)$, do đó $\\min\\limits_{\\left[\\frac{5}{2};4\\right]} f(x) = f(3) = 5$.\n\t\t\t\\itemch Đúng. Đồ thị có tiệm cận đứng $d_1: x = 2$ và tiệm cận xiên $d_2: y = x + 1$.\\\\\n\t\t\tGiao điểm $d_1 \\cap d_2 = I(2;3)$, $d_1 \\cap Ox = M(2;0)$, $d_2 \\cap Ox = N(-1;0)$.\\\\\n\t\t\tTam giác $IMN$ vuông tại $M$ có $MN = 3$, $IM = 3$ nên $S_{\\triangle IMN} = \\dfrac{1}{2}\\cdot 3\\cdot 3 = \\dfrac{9}{2}$.\n\t\t\\end{itemchoice}\n\t}\n\\end{ex}"
    },
    {
      "uid": "5765866482",
      "id6": "2H2H2-2",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "2",
      "lessonName": "Bài 7. Hệ trục tọa độ trong không gian",
      "level": "H",
      "form": "2",
      "qtype": "TF",
      "source": "Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0101",
      "figures": [
        "figures/fig_bc2223d411ba.svg"
      ],
      "stem": "Một phòng học có dạng hình hộp chữ nhật $ABCD.A'B'C'D'$ với chiều dài $AB = 8\\text{ m}$, chiều rộng $AD = 6\\text{ m}$ và chiều cao $AA' = 3{,}6\\text{ m}$. Chọn hệ trục tọa độ $Oxyz$ như hình bên: gốc $O$ trùng với $A$, các điểm $B, D, A'$ lần lượt thuộc các tia $Ox, Oy, Oz$ (đơn vị trên mỗi trục là mét). Một bóng đèn được treo bằng một sợi dây thẳng đứng dài $0{,}6\\text{ m}$, đầu trên của dây gắn tại tâm $H$ của hình chữ nhật $A'B'C'D'$ (trần nhà). Coi bóng đèn là điểm $I$ ở đầu dưới của sợi dây.",
      "options": [
        {
          "label": "a",
          "text": "Điểm $C'$ có tọa độ là $(8;6;3{,}6)$",
          "isTrue": true
        },
        {
          "label": "b",
          "text": "Điểm $C$ có tọa độ là $(6;8;0)$",
          "isTrue": false
        },
        {
          "label": "c",
          "text": "Bóng đèn ở vị trí điểm có tọa độ $(4;3;3)$",
          "isTrue": true
        },
        {
          "label": "d",
          "text": "Khoảng cách từ bóng đèn đến điểm $B$ lớn hơn $6\\text{ m}$",
          "isTrue": false
        }
      ],
      "answer": "ĐSĐS",
      "solution": "Ta có $A(0;0;0)$, $B(8;0;0)$, $D(0;6;0)$, $C(8;6;0)$, $A'(0;0;3{,}6)$, $C'(8;6;3{,}6)$.\n\t\t\\begin{itemchoice}\n\t\t\t\\itemch Đúng. $C'(8;6;3{,}6)$.\n\t\t\t\\itemch Sai. $C(8;6;0)$ (không phải $(6;8;0)$).\n\t\t\t\\itemch Đúng. Tâm $H$ của hình chữ nhật $A'B'C'D'$ là trung điểm $A'C'$ nên $H(4;3;3{,}6)$. Dây treo thẳng đứng dài $0{,}6\\text{ m}$ nên bóng đèn ở vị trí $I(4;3;3{,}6 - 0{,}6) = (4;3;3)$.\n\t\t\t\\itemch Sai. $IB = \\sqrt{(8-4)^2 + (0-3)^2 + (0-3)^2} = \\sqrt{16 + 9 + 9} = \\sqrt{34} \\approx 5{,}83 < 6\\text{ m}$.\n\t\t\\end{itemchoice}",
      "rawLatex": "\\begin{ex}%[2H2H2-2][Nguồn: Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0101]\n\t\\immini{\n\t\tMột phòng học có dạng hình hộp chữ nhật $ABCD.A'B'C'D'$ với chiều dài $AB = 8\\text{ m}$, chiều rộng $AD = 6\\text{ m}$ và chiều cao $AA' = 3{,}6\\text{ m}$. Chọn hệ trục tọa độ $Oxyz$ như hình bên: gốc $O$ trùng với $A$, các điểm $B, D, A'$ lần lượt thuộc các tia $Ox, Oy, Oz$ (đơn vị trên mỗi trục là mét). Một bóng đèn được treo bằng một sợi dây thẳng đứng dài $0{,}6\\text{ m}$, đầu trên của dây gắn tại tâm $H$ của hình chữ nhật $A'B'C'D'$ (trần nhà). Coi bóng đèn là điểm $I$ ở đầu dưới của sợi dây.\n\t}{\n\t\t\\begin{tikzpicture}[scale=0.55, >=stealth, font=\\footnotesize]\n\t\t\t\\coordinate (A) at (0,0);\n\t\t\t\\coordinate (D) at (3.2,0);\n\t\t\t\\coordinate (B) at (-1.6,-1.2);\n\t\t\t\\coordinate (C) at (1.6,-1.2);\n\t\t\t\\coordinate (A') at (0,2.2);\n\t\t\t\\coordinate (D') at (3.2,2.2);\n\t\t\t\\coordinate (B') at (-1.6,1.0);\n\t\t\t\\coordinate (C') at (1.6,1.0);\n\t\t\t\\coordinate (H) at (0.8,1.6);\n\t\t\t\\coordinate (I) at (0.8,1.1);\n\t\t\t\\draw[thick, ->] (B) -- (-2.3,-1.7) node[below]{$x$};\n\t\t\t\\draw[thick, ->] (D) -- (4.3,0) node[below]{$y$};\n\t\t\t\\draw[thick, ->] (A') -- (0,3.2) node[left]{$z$};\n\t\t\t\\draw[dashed] (A)--(B) (A)--(D) (A)--(A');\n\t\t\t\\draw[thick] (B)--(C)--(D) (B)--(B') (C)--(C') (D)--(D');\n\t\t\t\\draw[thick] (A')--(B')--(C')--(D')--cycle;\n\t\t\t\\draw (A')--(C') (B')--(D') (H)--(I);\n\t\t\t\\fill (H) circle (1.3pt) (I) circle (1.8pt);\n\t\t\t\\node[left] at (A) {$O\\equiv A$};\n\t\t\t\\node[left] at (B) {$B$};\n\t\t\t\\node[below] at (C) {$C$};\n\t\t\t\\node[below right] at (D) {$D$};\n\t\t\t\\node[above left] at (A') {$A'$};\n\t\t\t\\node[left] at (B') {$B'$};\n\t\t\t\\node[below right] at (C') {$C'$};\n\t\t\t\\node[above right] at (D') {$D'$};\n\t\t\t\\node[above] at (H) {$H$};\n\t\t\t\\node[right] at (I) {$I$};\n\t\t\\end{tikzpicture}\n\t}\n\t\\choiceTF\n\t{\\True Điểm $C'$ có tọa độ là $(8;6;3{,}6)$}\n\t{Điểm $C$ có tọa độ là $(6;8;0)$}\n\t{\\True Bóng đèn ở vị trí điểm có tọa độ $(4;3;3)$}\n\t{Khoảng cách từ bóng đèn đến điểm $B$ lớn hơn $6\\text{ m}$}\n\t\\loigiai{\n\t\tTa có $A(0;0;0)$, $B(8;0;0)$, $D(0;6;0)$, $C(8;6;0)$, $A'(0;0;3{,}6)$, $C'(8;6;3{,}6)$.\n\t\t\\begin{itemchoice}\n\t\t\t\\itemch Đúng. $C'(8;6;3{,}6)$.\n\t\t\t\\itemch Sai. $C(8;6;0)$ (không phải $(6;8;0)$).\n\t\t\t\\itemch Đúng. Tâm $H$ của hình chữ nhật $A'B'C'D'$ là trung điểm $A'C'$ nên $H(4;3;3{,}6)$. Dây treo thẳng đứng dài $0{,}6\\text{ m}$ nên bóng đèn ở vị trí $I(4;3;3{,}6 - 0{,}6) = (4;3;3)$.\n\t\t\t\\itemch Sai. $IB = \\sqrt{(8-4)^2 + (0-3)^2 + (0-3)^2} = \\sqrt{16 + 9 + 9} = \\sqrt{34} \\approx 5{,}83 < 6\\text{ m}$.\n\t\t\\end{itemchoice}\n\t}\n\\end{ex}"
    },
    {
      "uid": "19725e909b",
      "id6": "2H2H3-2",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "3",
      "lessonName": "Bài 8. Biểu thức tọa độ của các phép toán vectơ",
      "level": "H",
      "form": "2",
      "qtype": "TF",
      "source": "Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0101",
      "figures": [],
      "stem": "Trong không gian $Oxyz$, cho ba điểm $A(2;1;-1)$, $B(0;3;2)$ và $C(4;-1;5)$.",
      "options": [
        {
          "label": "a",
          "text": "$\\overrightarrow{AB} = (-2;2;3)$",
          "isTrue": true
        },
        {
          "label": "b",
          "text": "Trung điểm của đoạn thẳng $BC$ có tọa độ là $(2;1;3)$",
          "isTrue": false
        },
        {
          "label": "c",
          "text": "Nếu $ABCD$ là hình bình hành thì điểm $D$ có tọa độ là $(6;-3;2)$",
          "isTrue": true
        },
        {
          "label": "d",
          "text": "Khi điểm $M$ thay đổi trên mặt phẳng $(Oxy)$, giá trị nhỏ nhất của $MA^2 + MB^2 + MC^2$ bằng $34$",
          "isTrue": false
        }
      ],
      "answer": "ĐSĐS",
      "solution": "\\begin{itemchoice}\n\t\t\t\\itemch Đúng. $\\overrightarrow{AB} = (0-2; 3-1; 2-(-1)) = (-2;2;3)$.\n\t\t\t\\itemch Sai. Trung điểm của $BC$ có tọa độ $\\left(\\dfrac{0+4}{2}; \\dfrac{3-1}{2}; \\dfrac{2+5}{2}\\right) = \\left(2;1;\\dfrac{7}{2}\\right)$.\n\t\t\t\\itemch Đúng. $ABCD$ là hình bình hành $\\Leftrightarrow \\overrightarrow{AB} = \\overrightarrow{DC} \\Leftrightarrow D = A + C - B = (6;-3;2)$.\n\t\t\t\\itemch Sai. Gọi $G(2;1;2)$ là trọng tâm tam giác $ABC$. Ta có\n\t\t\t$$MA^2 + MB^2 + MC^2 = 3MG^2 + GA^2 + GB^2 + GC^2.$$\n\t\t\tTính được $GA^2 = 9$, $GB^2 = 8$, $GC^2 = 17 \\Rightarrow GA^2 + GB^2 + GC^2 = 34$.\\\\\n\t\t\tVì $M \\in (Oxy)$ nên $MG$ nhỏ nhất bằng $d(G,(Oxy)) = 2$.\\\\\n\t\t\tSuy ra $\\min(MA^2 + MB^2 + MC^2) = 3\\cdot 2^2 + 34 = 46 \\neq 34$.\n\t\t\\end{itemchoice}",
      "rawLatex": "\\begin{ex}%[2H2H3-2][Nguồn: Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0101]\n\tTrong không gian $Oxyz$, cho ba điểm $A(2;1;-1)$, $B(0;3;2)$ và $C(4;-1;5)$.\n\t\\choiceTF\n\t{\\True $\\overrightarrow{AB} = (-2;2;3)$}\n\t{Trung điểm của đoạn thẳng $BC$ có tọa độ là $(2;1;3)$}\n\t{\\True Nếu $ABCD$ là hình bình hành thì điểm $D$ có tọa độ là $(6;-3;2)$}\n\t{Khi điểm $M$ thay đổi trên mặt phẳng $(Oxy)$, giá trị nhỏ nhất của $MA^2 + MB^2 + MC^2$ bằng $34$}\n\t\\loigiai{\n\t\t\\begin{itemchoice}\n\t\t\t\\itemch Đúng. $\\overrightarrow{AB} = (0-2; 3-1; 2-(-1)) = (-2;2;3)$.\n\t\t\t\\itemch Sai. Trung điểm của $BC$ có tọa độ $\\left(\\dfrac{0+4}{2}; \\dfrac{3-1}{2}; \\dfrac{2+5}{2}\\right) = \\left(2;1;\\dfrac{7}{2}\\right)$.\n\t\t\t\\itemch Đúng. $ABCD$ là hình bình hành $\\Leftrightarrow \\overrightarrow{AB} = \\overrightarrow{DC} \\Leftrightarrow D = A + C - B = (6;-3;2)$.\n\t\t\t\\itemch Sai. Gọi $G(2;1;2)$ là trọng tâm tam giác $ABC$. Ta có\n\t\t\t$$MA^2 + MB^2 + MC^2 = 3MG^2 + GA^2 + GB^2 + GC^2.$$\n\t\t\tTính được $GA^2 = 9$, $GB^2 = 8$, $GC^2 = 17 \\Rightarrow GA^2 + GB^2 + GC^2 = 34$.\\\\\n\t\t\tVì $M \\in (Oxy)$ nên $MG$ nhỏ nhất bằng $d(G,(Oxy)) = 2$.\\\\\n\t\t\tSuy ra $\\min(MA^2 + MB^2 + MC^2) = 3\\cdot 2^2 + 34 = 46 \\neq 34$.\n\t\t\\end{itemchoice}\n\t}\n\\end{ex}"
    },
    {
      "uid": "b31bedc8e6",
      "id6": "2D3H2-2",
      "chapter": "2D3",
      "chapterName": "Chương III",
      "lesson": "2",
      "lessonName": "Bài 10. Phương sai và độ lệch chuẩn",
      "level": "H",
      "form": "2",
      "qtype": "TF",
      "source": "Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0101",
      "figures": [],
      "stem": "Lượng điện tiêu thụ trong một tháng của $40$ hộ gia đình tại một khu dân cư được thống kê trong bảng sau:\n\t\n\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tLượng điện (kWh) & $[100;150)$ & $[150;200)$ & $[200;250)$ & $[250;300)$ & $[300;350)$ \\\\\n\t\t\t\\hline\n\t\t\tSố hộ & $4$ & $10$ & $14$ & $8$ & $4$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}",
      "options": [
        {
          "label": "a",
          "text": "Khoảng biến thiên của mẫu số liệu ghép nhóm trên bằng $250\\text{ kWh}$",
          "isTrue": true
        },
        {
          "label": "b",
          "text": "Khoảng tứ phân vị của mẫu số liệu ghép nhóm trên bằng $82{,}5\\text{ kWh}$",
          "isTrue": true
        },
        {
          "label": "c",
          "text": "Phương sai của mẫu số liệu ghép nhóm trên bằng $3118{,}75$",
          "isTrue": true
        },
        {
          "label": "d",
          "text": "Sau khi lắp hệ thống điện mặt trời áp mái, lượng điện lấy từ lưới điện của mỗi hộ đều giảm $20\\%$ so với trước (đầu mút các nhóm cũng giảm $20\\%$ tương ứng, tần số giữ nguyên). Khi đó phương sai của mẫu số liệu ghép nhóm mới giảm $20\\%$ so với phương sai của mẫu số liệu ban đầu",
          "isTrue": false
        }
      ],
      "answer": "ĐĐĐS",
      "solution": "\\begin{itemchoice}\n\t\t\t\\itemch Đúng. Khoảng biến thiên $R = 350 - 100 = 250\\text{ (kWh)}$.\n\t\t\t\\itemch Đúng. Cỡ mẫu $n = 40$.\\\\\n\t\t\t$\\dfrac{n}{4} = 10$ thuộc nhóm $[150;200)$ nên $Q_1 = 150 + \\dfrac{10-4}{10}\\cdot 50 = 180$.\\\\\n\t\t\t$\\dfrac{3n}{4} = 30$ thuộc nhóm $[250;300)$ nên $Q_3 = 250 + \\dfrac{30-28}{8}\\cdot 50 = 262{,}5$.\\\\\n\t\t\tVậy khoảng tứ phân vị $\\Delta_Q = 262{,}5 - 180 = 82{,}5\\text{ (kWh)}$.\n\t\t\t\\itemch Đúng. Giá trị đại diện các nhóm lần lượt là $125; 175; 225; 275; 325$.\\\\\n\t\t\t$\\bar{x} = \\dfrac{4\\cdot 125 + 10\\cdot 175 + 14\\cdot 225 + 8\\cdot 275 + 4\\cdot 325}{40} = \\dfrac{8900}{40} = 222{,}5$.\\\\\n\t\t\t$s^2 = \\dfrac{4\\cdot 125^2 + 10\\cdot 175^2 + 14\\cdot 225^2 + 8\\cdot 275^2 + 4\\cdot 325^2}{40} - 222{,}5^2 = 52625 - 49506{,}25 = 3118{,}75$.\n\t\t\t\\itemch Sai. Khi nhân mỗi giá trị dữ liệu với $0{,}8$ (giảm $20\\%$), phương sai mới bằng $0{,}8^2 s^2 = 0{,}64 s^2$, tức giảm $36\\%$ chứ không phải $20\\%$.\n\t\t\\end{itemchoice}",
      "rawLatex": "\\begin{ex}%[2D3H2-2][Nguồn: Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0101]\n\tLượng điện tiêu thụ trong một tháng của $40$ hộ gia đình tại một khu dân cư được thống kê trong bảng sau:\n\t\\begin{center}\n\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tLượng điện (kWh) & $[100;150)$ & $[150;200)$ & $[200;250)$ & $[250;300)$ & $[300;350)$ \\\\\n\t\t\t\\hline\n\t\t\tSố hộ & $4$ & $10$ & $14$ & $8$ & $4$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\\end{center}\n\t\\choiceTF\n\t{\\True Khoảng biến thiên của mẫu số liệu ghép nhóm trên bằng $250\\text{ kWh}$}\n\t{\\True Khoảng tứ phân vị của mẫu số liệu ghép nhóm trên bằng $82{,}5\\text{ kWh}$}\n\t{\\True Phương sai của mẫu số liệu ghép nhóm trên bằng $3118{,}75$}\n\t{Sau khi lắp hệ thống điện mặt trời áp mái, lượng điện lấy từ lưới điện của mỗi hộ đều giảm $20\\%$ so với trước (đầu mút các nhóm cũng giảm $20\\%$ tương ứng, tần số giữ nguyên). Khi đó phương sai của mẫu số liệu ghép nhóm mới giảm $20\\%$ so với phương sai của mẫu số liệu ban đầu}\n\t\\loigiai{\n\t\t\\begin{itemchoice}\n\t\t\t\\itemch Đúng. Khoảng biến thiên $R = 350 - 100 = 250\\text{ (kWh)}$.\n\t\t\t\\itemch Đúng. Cỡ mẫu $n = 40$.\\\\\n\t\t\t$\\dfrac{n}{4} = 10$ thuộc nhóm $[150;200)$ nên $Q_1 = 150 + \\dfrac{10-4}{10}\\cdot 50 = 180$.\\\\\n\t\t\t$\\dfrac{3n}{4} = 30$ thuộc nhóm $[250;300)$ nên $Q_3 = 250 + \\dfrac{30-28}{8}\\cdot 50 = 262{,}5$.\\\\\n\t\t\tVậy khoảng tứ phân vị $\\Delta_Q = 262{,}5 - 180 = 82{,}5\\text{ (kWh)}$.\n\t\t\t\\itemch Đúng. Giá trị đại diện các nhóm lần lượt là $125; 175; 225; 275; 325$.\\\\\n\t\t\t$\\bar{x} = \\dfrac{4\\cdot 125 + 10\\cdot 175 + 14\\cdot 225 + 8\\cdot 275 + 4\\cdot 325}{40} = \\dfrac{8900}{40} = 222{,}5$.\\\\\n\t\t\t$s^2 = \\dfrac{4\\cdot 125^2 + 10\\cdot 175^2 + 14\\cdot 225^2 + 8\\cdot 275^2 + 4\\cdot 325^2}{40} - 222{,}5^2 = 52625 - 49506{,}25 = 3118{,}75$.\n\t\t\t\\itemch Sai. Khi nhân mỗi giá trị dữ liệu với $0{,}8$ (giảm $20\\%$), phương sai mới bằng $0{,}8^2 s^2 = 0{,}64 s^2$, tức giảm $36\\%$ chứ không phải $20\\%$.\n\t\t\\end{itemchoice}\n\t}\n\\end{ex}"
    },
    {
      "uid": "9691f7058e",
      "id6": "2H2H3-3",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "3",
      "lessonName": "Bài 8. Biểu thức tọa độ của các phép toán vectơ",
      "level": "H",
      "form": "3",
      "qtype": "SA",
      "source": "Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0101",
      "figures": [],
      "stem": "Trong không gian $Oxyz$, cho ba điểm $A(1;-2;3)$, $B(4;2;3)$ và $C(1;2;6)$. Tính chu vi của tam giác $ABC$ (kết quả làm tròn đến hàng phần mười).",
      "options": [],
      "answer": "14,2",
      "solution": "Ta có $\\overrightarrow{AB} = (3;4;0) \\Rightarrow AB = \\sqrt{9+16} = 5$;\\\\\n\t\t$\\overrightarrow{AC} = (0;4;3) \\Rightarrow AC = \\sqrt{16+9} = 5$;\\\\\n\t\t$\\overrightarrow{BC} = (-3;0;3) \\Rightarrow BC = \\sqrt{9+9} = 3\\sqrt{2}$.\\\\\n\t\tChu vi tam giác $ABC$ là $AB + AC + BC = 10 + 3\\sqrt{2} \\approx 14{,}2$.",
      "rawLatex": "\\begin{ex}%[2H2H3-3][Nguồn: Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0101]\n\tTrong không gian $Oxyz$, cho ba điểm $A(1;-2;3)$, $B(4;2;3)$ và $C(1;2;6)$. Tính chu vi của tam giác $ABC$ (kết quả làm tròn đến hàng phần mười).\n\t\\shortans{14,2}\n\t\\loigiai{\n\t\tTa có $\\overrightarrow{AB} = (3;4;0) \\Rightarrow AB = \\sqrt{9+16} = 5$;\\\\\n\t\t$\\overrightarrow{AC} = (0;4;3) \\Rightarrow AC = \\sqrt{16+9} = 5$;\\\\\n\t\t$\\overrightarrow{BC} = (-3;0;3) \\Rightarrow BC = \\sqrt{9+9} = 3\\sqrt{2}$.\\\\\n\t\tChu vi tam giác $ABC$ là $AB + AC + BC = 10 + 3\\sqrt{2} \\approx 14{,}2$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "1a2cd0c799",
      "id6": "2D3H2-2",
      "chapter": "2D3",
      "chapterName": "Chương III",
      "lesson": "2",
      "lessonName": "Bài 10. Phương sai và độ lệch chuẩn",
      "level": "H",
      "form": "2",
      "qtype": "SA",
      "source": "Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0101",
      "figures": [],
      "stem": "Khối lượng của $40$ con cá song (cá mú) nuôi lồng bè trên vịnh Bái Tử Long khi thu hoạch được thống kê trong bảng sau:\n\t\n\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tKhối lượng (kg) & $[1{,}0;1{,}5)$ & $[1{,}5;2{,}0)$ & $[2{,}0;2{,}5)$ & $[2{,}5;3{,}0)$ & $[3{,}0;3{,}5)$ \\\\\n\t\t\t\\hline\n\t\t\tSố con & $5$ & $9$ & $14$ & $8$ & $4$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\n\tTính độ lệch chuẩn của mẫu số liệu ghép nhóm trên (kết quả làm tròn đến hàng phần trăm).",
      "options": [],
      "answer": "0,57",
      "solution": "Giá trị đại diện các nhóm lần lượt là $1{,}25; 1{,}75; 2{,}25; 2{,}75; 3{,}25$.\\\\\n\t\tSố trung bình $\\bar{x} = \\dfrac{5\\cdot 1{,}25 + 9\\cdot 1{,}75 + 14\\cdot 2{,}25 + 8\\cdot 2{,}75 + 4\\cdot 3{,}25}{40} = \\dfrac{88{,}5}{40} = 2{,}2125$.\\\\\n\t\tPhương sai $s^2 = \\dfrac{5\\cdot 1{,}25^2 + 9\\cdot 1{,}75^2 + 14\\cdot 2{,}25^2 + 8\\cdot 2{,}75^2 + 4\\cdot 3{,}25^2}{40} - 2{,}2125^2 = 5{,}225 - 4{,}89515625 = 0{,}32984375$.\\\\\n\t\tĐộ lệch chuẩn $s = \\sqrt{s^2} \\approx 0{,}57$.",
      "rawLatex": "\\begin{ex}%[2D3H2-2][Nguồn: Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0101]\n\tKhối lượng của $40$ con cá song (cá mú) nuôi lồng bè trên vịnh Bái Tử Long khi thu hoạch được thống kê trong bảng sau:\n\t\\begin{center}\n\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tKhối lượng (kg) & $[1{,}0;1{,}5)$ & $[1{,}5;2{,}0)$ & $[2{,}0;2{,}5)$ & $[2{,}5;3{,}0)$ & $[3{,}0;3{,}5)$ \\\\\n\t\t\t\\hline\n\t\t\tSố con & $5$ & $9$ & $14$ & $8$ & $4$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\\end{center}\n\tTính độ lệch chuẩn của mẫu số liệu ghép nhóm trên (kết quả làm tròn đến hàng phần trăm).\n\t\\shortans{0,57}\n\t\\loigiai{\n\t\tGiá trị đại diện các nhóm lần lượt là $1{,}25; 1{,}75; 2{,}25; 2{,}75; 3{,}25$.\\\\\n\t\tSố trung bình $\\bar{x} = \\dfrac{5\\cdot 1{,}25 + 9\\cdot 1{,}75 + 14\\cdot 2{,}25 + 8\\cdot 2{,}75 + 4\\cdot 3{,}25}{40} = \\dfrac{88{,}5}{40} = 2{,}2125$.\\\\\n\t\tPhương sai $s^2 = \\dfrac{5\\cdot 1{,}25^2 + 9\\cdot 1{,}75^2 + 14\\cdot 2{,}25^2 + 8\\cdot 2{,}75^2 + 4\\cdot 3{,}25^2}{40} - 2{,}2125^2 = 5{,}225 - 4{,}89515625 = 0{,}32984375$.\\\\\n\t\tĐộ lệch chuẩn $s = \\sqrt{s^2} \\approx 0{,}57$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "527098fcaf",
      "id6": "2D1H1-1",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "1",
      "lessonName": "Bài 1. Tính đơn điệu và cực trị của hàm số",
      "level": "H",
      "form": "1",
      "qtype": "SA",
      "source": "Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0101",
      "figures": [],
      "stem": "Cho hàm số $y = x^3 - 3x^2 + 4$ có đồ thị $(C)$. Gọi $A, B$ là hai điểm cực trị của $(C)$. Tính độ dài đoạn thẳng $AB$ (kết quả làm tròn đến hàng phần trăm).",
      "options": [],
      "answer": "4,47",
      "solution": "Ta có $y' = 3x^2 - 6x = 0 \\Leftrightarrow x = 0$ hoặc $x = 2$.\\\\\n\t\tHai điểm cực trị của $(C)$ là $A(0;4)$ và $B(2;0)$.\\\\\n\t\tĐộ dài đoạn thẳng $AB = \\sqrt{(2-0)^2 + (0-4)^2} = \\sqrt{20} = 2\\sqrt{5} \\approx 4{,}47$.",
      "rawLatex": "\\begin{ex}%[2D1H1-1][Nguồn: Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0101]\n\tCho hàm số $y = x^3 - 3x^2 + 4$ có đồ thị $(C)$. Gọi $A, B$ là hai điểm cực trị của $(C)$. Tính độ dài đoạn thẳng $AB$ (kết quả làm tròn đến hàng phần trăm).\n\t\\shortans{4,47}\n\t\\loigiai{\n\t\tTa có $y' = 3x^2 - 6x = 0 \\Leftrightarrow x = 0$ hoặc $x = 2$.\\\\\n\t\tHai điểm cực trị của $(C)$ là $A(0;4)$ và $B(2;0)$.\\\\\n\t\tĐộ dài đoạn thẳng $AB = \\sqrt{(2-0)^2 + (0-4)^2} = \\sqrt{20} = 2\\sqrt{5} \\approx 4{,}47$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "9e593ebc99",
      "id6": "2D1V5-3",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "5",
      "lessonName": "Bài 5. Ứng dụng đạo hàm giải quyết vấn đề thực tiễn",
      "level": "V",
      "form": "3",
      "qtype": "SA",
      "source": "Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0101",
      "figures": [],
      "stem": "Tại một cảng biển, trong khoảng thời gian từ $0$ giờ đến $12$ giờ của một ngày, độ cao mực nước (tính bằng mét) so với mực nước chuẩn được mô hình hóa bởi hàm số\n\t$$h(t) = -\\dfrac{t^3}{432} + \\dfrac{t^2}{24} + \\dfrac{1}{2}, \\quad 0 \\le t \\le 12,$$\n\ttrong đó $t$ là thời gian tính bằng giờ. Đạo hàm $h'(t)$ biểu thị tốc độ dâng của mực nước tại thời điểm $t$ (tính bằng m/giờ). Trong khoảng thời gian trên, tốc độ dâng lớn nhất của mực nước là bao nhiêu cm/giờ?",
      "options": [],
      "answer": "25",
      "solution": "Tốc độ dâng của mực nước là $v(t) = h'(t) = -\\dfrac{t^2}{144} + \\dfrac{t}{12}$ (m/giờ) với $t \\in [0;12]$.\\\\\n\t\tTa có $v'(t) = -\\dfrac{t}{72} + \\dfrac{1}{12} = 0 \\Leftrightarrow t = 6 \\in [0;12]$.\\\\\n\t\tVì $v(t)$ là hàm bậc hai có hệ số bậc hai âm nên $v(t)$ đạt giá trị lớn nhất tại $t = 6$:\n\t\t$$v_{\\max} = v(6) = -\\dfrac{36}{144} + \\dfrac{6}{12} = 0{,}25\\text{ (m/giờ)} = 25\\text{ (cm/giờ)}.$$",
      "rawLatex": "\\begin{ex}%[2D1V5-3][Nguồn: Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0101]\n\tTại một cảng biển, trong khoảng thời gian từ $0$ giờ đến $12$ giờ của một ngày, độ cao mực nước (tính bằng mét) so với mực nước chuẩn được mô hình hóa bởi hàm số\n\t$$h(t) = -\\dfrac{t^3}{432} + \\dfrac{t^2}{24} + \\dfrac{1}{2}, \\quad 0 \\le t \\le 12,$$\n\ttrong đó $t$ là thời gian tính bằng giờ. Đạo hàm $h'(t)$ biểu thị tốc độ dâng của mực nước tại thời điểm $t$ (tính bằng m/giờ). Trong khoảng thời gian trên, tốc độ dâng lớn nhất của mực nước là bao nhiêu cm/giờ?\n\t\\shortans{25}\n\t\\loigiai{\n\t\tTốc độ dâng của mực nước là $v(t) = h'(t) = -\\dfrac{t^2}{144} + \\dfrac{t}{12}$ (m/giờ) với $t \\in [0;12]$.\\\\\n\t\tTa có $v'(t) = -\\dfrac{t}{72} + \\dfrac{1}{12} = 0 \\Leftrightarrow t = 6 \\in [0;12]$.\\\\\n\t\tVì $v(t)$ là hàm bậc hai có hệ số bậc hai âm nên $v(t)$ đạt giá trị lớn nhất tại $t = 6$:\n\t\t$$v_{\\max} = v(6) = -\\dfrac{36}{144} + \\dfrac{6}{12} = 0{,}25\\text{ (m/giờ)} = 25\\text{ (cm/giờ)}.$$\n\t}\n\\end{ex}"
    },
    {
      "uid": "f184355192",
      "id6": "2D1C5-2",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "5",
      "lessonName": "Bài 5. Ứng dụng đạo hàm giải quyết vấn đề thực tiễn",
      "level": "C",
      "form": "2",
      "qtype": "SA",
      "source": "Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0101",
      "figures": [],
      "stem": "Một khung kim loại có dạng tứ diện $ABCD$ với $AB = CD = 40\\text{ cm}$, $AC = BD = 50\\text{ cm}$ và $AD = BC = 60\\text{ cm}$. Người ta chọn một điểm $M$ nằm bên trong khối tứ diện rồi hàn bốn thanh kim loại thẳng $MA, MB, MC, MD$ để gia cố khung. Tổng độ dài nhỏ nhất của bốn thanh kim loại đó là bao nhiêu xentimét (kết quả làm tròn đến hàng đơn vị)?",
      "options": [],
      "answer": "124",
      "solution": "Tứ diện gần đều $ABCD$ nội tiếp trong hình hộp chữ nhật có kích thước $a, b, c$ thỏa mãn\n\t\t$$\\heva{&a^2 + b^2 = 40^2 = 1600\\\\ &b^2 + c^2 = 50^2 = 2500\\\\ &c^2 + a^2 = 60^2 = 3600} \\Rightarrow a^2 + b^2 + c^2 = \\dfrac{1600 + 2500 + 3600}{2} = 3850.$$\n\t\tGọi $O$ là tâm đối xứng của hình hộp chữ nhật (cũng là tâm mặt cầu ngoại tiếp tứ diện $ABCD$). Khi đó bán kính $R = OA = OB = OC = OD = \\dfrac{\\sqrt{a^2+b^2+c^2}}{2} = \\dfrac{\\sqrt{3850}}{2}$.\\\\\n\t\tDo tính đối xứng, bốn vectơ đơn vị $\\vec{e}_A = \\dfrac{\\overrightarrow{OA}}{R}$, $\\vec{e}_B = \\dfrac{\\overrightarrow{OB}}{R}$, $\\vec{e}_C = \\dfrac{\\overrightarrow{OC}}{R}$, $\\vec{e}_D = \\dfrac{\\overrightarrow{OD}}{R}$ thỏa mãn $\\vec{e}_A + \\vec{e}_B + \\vec{e}_C + \\vec{e}_D = \\vec{0}$.\\\\\n\t\tVới mọi điểm $M$, ta có $MA \\ge \\overrightarrow{MA}\\cdot\\vec{e}_A = \\left(\\overrightarrow{MO} + \\overrightarrow{OA}\\right)\\cdot\\vec{e}_A = \\overrightarrow{MO}\\cdot\\vec{e}_A + R$.\\\\\n\t\tCộng bốn bất đẳng thức tương tự, ta được\n\t\t$$MA + MB + MC + MD \\ge \\overrightarrow{MO}\\cdot(\\vec{e}_A + \\vec{e}_B + \\vec{e}_C + \\vec{e}_D) + 4R = 4R = 2\\sqrt{3850} \\approx 124{,}1.$$\n\t\tDấu bằng xảy ra khi $M \\equiv O$. Vậy tổng độ dài nhỏ nhất làm tròn đến hàng đơn vị là $124\\text{ cm}$.",
      "rawLatex": "\\begin{ex}%[2D1C5-2][Nguồn: Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0101]\n\tMột khung kim loại có dạng tứ diện $ABCD$ với $AB = CD = 40\\text{ cm}$, $AC = BD = 50\\text{ cm}$ và $AD = BC = 60\\text{ cm}$. Người ta chọn một điểm $M$ nằm bên trong khối tứ diện rồi hàn bốn thanh kim loại thẳng $MA, MB, MC, MD$ để gia cố khung. Tổng độ dài nhỏ nhất của bốn thanh kim loại đó là bao nhiêu xentimét (kết quả làm tròn đến hàng đơn vị)?\n\t\\shortans{124}\n\t\\loigiai{\n\t\tTứ diện gần đều $ABCD$ nội tiếp trong hình hộp chữ nhật có kích thước $a, b, c$ thỏa mãn\n\t\t$$\\heva{&a^2 + b^2 = 40^2 = 1600\\\\ &b^2 + c^2 = 50^2 = 2500\\\\ &c^2 + a^2 = 60^2 = 3600} \\Rightarrow a^2 + b^2 + c^2 = \\dfrac{1600 + 2500 + 3600}{2} = 3850.$$\n\t\tGọi $O$ là tâm đối xứng của hình hộp chữ nhật (cũng là tâm mặt cầu ngoại tiếp tứ diện $ABCD$). Khi đó bán kính $R = OA = OB = OC = OD = \\dfrac{\\sqrt{a^2+b^2+c^2}}{2} = \\dfrac{\\sqrt{3850}}{2}$.\\\\\n\t\tDo tính đối xứng, bốn vectơ đơn vị $\\vec{e}_A = \\dfrac{\\overrightarrow{OA}}{R}$, $\\vec{e}_B = \\dfrac{\\overrightarrow{OB}}{R}$, $\\vec{e}_C = \\dfrac{\\overrightarrow{OC}}{R}$, $\\vec{e}_D = \\dfrac{\\overrightarrow{OD}}{R}$ thỏa mãn $\\vec{e}_A + \\vec{e}_B + \\vec{e}_C + \\vec{e}_D = \\vec{0}$.\\\\\n\t\tVới mọi điểm $M$, ta có $MA \\ge \\overrightarrow{MA}\\cdot\\vec{e}_A = \\left(\\overrightarrow{MO} + \\overrightarrow{OA}\\right)\\cdot\\vec{e}_A = \\overrightarrow{MO}\\cdot\\vec{e}_A + R$.\\\\\n\t\tCộng bốn bất đẳng thức tương tự, ta được\n\t\t$$MA + MB + MC + MD \\ge \\overrightarrow{MO}\\cdot(\\vec{e}_A + \\vec{e}_B + \\vec{e}_C + \\vec{e}_D) + 4R = 4R = 2\\sqrt{3850} \\approx 124{,}1.$$\n\t\tDấu bằng xảy ra khi $M \\equiv O$. Vậy tổng độ dài nhỏ nhất làm tròn đến hàng đơn vị là $124\\text{ cm}$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "986a0a29c9",
      "id6": "2H2C3-4",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "3",
      "lessonName": "Bài 8. Biểu thức tọa độ của các phép toán vectơ",
      "level": "C",
      "form": "4",
      "qtype": "SA",
      "source": "Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0101",
      "figures": [],
      "stem": "Trong không gian với hệ trục tọa độ $Oxyz$ (đơn vị trên mỗi trục là mét), mặt phẳng $(Oxy)$ là mặt nước biển, trục $Oz$ hướng thẳng đứng lên trên. Một tuyến phao quan trắc môi trường là đường thẳng $\\Delta$ nằm trên mặt nước, đi qua gốc tọa độ $O$ và điểm $Q(60;80;0)$. Một thiết bị bay không người lái (drone) xuất phát từ trạm $A(78;4;25)$ trên một hòn đảo, bay thẳng xuống lấy mẫu nước biển tại một điểm $M$ trên tuyến phao $\\Delta$, rồi bay thẳng đến điểm $B(58;144;9)$ trên boong một tàu nghiên cứu đang neo đậu để giao mẫu. Coi drone và các vị trí trên như các điểm. Quãng đường bay $AM + MB$ ngắn nhất của drone là bao nhiêu mét (kết quả làm tròn đến hàng đơn vị)?",
      "options": [],
      "answer": "146",
      "solution": "Đường thẳng $\\Delta$ qua $O(0;0;0)$ có vectơ chỉ phương $\\vec{u} = (3;4;0)$, nên mọi điểm $M \\in \\Delta$ có dạng $M(3t;4t;0)$.\\\\\n\t\tGọi $H_A, H_B$ lần lượt là hình chiếu vuông góc của $A, B$ lên $\\Delta$:\n\t\t\\begin{itemize}\n\t\t\t\\item $\\overrightarrow{OA}\\cdot\\vec{u} = 78\\cdot 3 + 4\\cdot 4 = 250 \\Rightarrow t_A = \\dfrac{250}{3^2+4^2} = 10 \\Rightarrow H_A(30;40;0)$ và $d_A = AH_A = \\sqrt{48^2 + (-36)^2 + 25^2} = \\sqrt{4225} = 65$.\n\t\t\t\\item $\\overrightarrow{OB}\\cdot\\vec{u} = 58\\cdot 3 + 144\\cdot 4 = 750 \\Rightarrow t_B = \\dfrac{750}{25} = 30 \\Rightarrow H_B(90;120;0)$ và $d_B = BH_B = \\sqrt{(-32)^2 + 24^2 + 9^2} = \\sqrt{1681} = 41$.\n\t\t\\end{itemize}\n\t\tKhoảng cách dọc theo $\\Delta$ là $H_AH_B = \\sqrt{(90-30)^2 + (120-40)^2} = 100$.\\\\\n\t\tTrải phẳng hai nửa mặt phẳng bờ $\\Delta$ chứa $A$ và $B$ về hai phía khác nhau của $\\Delta$, ta được\n\t\t$$\\min(AM + MB) = \\sqrt{H_AH_B^2 + (d_A + d_B)^2} = \\sqrt{100^2 + (65 + 41)^2} = \\sqrt{21236} \\approx 145{,}73 \\approx 146\\text{ (m)}.$$",
      "rawLatex": "\\begin{ex}%[2H2C3-4][Nguồn: Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0101]\n\tTrong không gian với hệ trục tọa độ $Oxyz$ (đơn vị trên mỗi trục là mét), mặt phẳng $(Oxy)$ là mặt nước biển, trục $Oz$ hướng thẳng đứng lên trên. Một tuyến phao quan trắc môi trường là đường thẳng $\\Delta$ nằm trên mặt nước, đi qua gốc tọa độ $O$ và điểm $Q(60;80;0)$. Một thiết bị bay không người lái (drone) xuất phát từ trạm $A(78;4;25)$ trên một hòn đảo, bay thẳng xuống lấy mẫu nước biển tại một điểm $M$ trên tuyến phao $\\Delta$, rồi bay thẳng đến điểm $B(58;144;9)$ trên boong một tàu nghiên cứu đang neo đậu để giao mẫu. Coi drone và các vị trí trên như các điểm. Quãng đường bay $AM + MB$ ngắn nhất của drone là bao nhiêu mét (kết quả làm tròn đến hàng đơn vị)?\n\t\\shortans{146}\n\t\\loigiai{\n\t\tĐường thẳng $\\Delta$ qua $O(0;0;0)$ có vectơ chỉ phương $\\vec{u} = (3;4;0)$, nên mọi điểm $M \\in \\Delta$ có dạng $M(3t;4t;0)$.\\\\\n\t\tGọi $H_A, H_B$ lần lượt là hình chiếu vuông góc của $A, B$ lên $\\Delta$:\n\t\t\\begin{itemize}\n\t\t\t\\item $\\overrightarrow{OA}\\cdot\\vec{u} = 78\\cdot 3 + 4\\cdot 4 = 250 \\Rightarrow t_A = \\dfrac{250}{3^2+4^2} = 10 \\Rightarrow H_A(30;40;0)$ và $d_A = AH_A = \\sqrt{48^2 + (-36)^2 + 25^2} = \\sqrt{4225} = 65$.\n\t\t\t\\item $\\overrightarrow{OB}\\cdot\\vec{u} = 58\\cdot 3 + 144\\cdot 4 = 750 \\Rightarrow t_B = \\dfrac{750}{25} = 30 \\Rightarrow H_B(90;120;0)$ và $d_B = BH_B = \\sqrt{(-32)^2 + 24^2 + 9^2} = \\sqrt{1681} = 41$.\n\t\t\\end{itemize}\n\t\tKhoảng cách dọc theo $\\Delta$ là $H_AH_B = \\sqrt{(90-30)^2 + (120-40)^2} = 100$.\\\\\n\t\tTrải phẳng hai nửa mặt phẳng bờ $\\Delta$ chứa $A$ và $B$ về hai phía khác nhau của $\\Delta$, ta được\n\t\t$$\\min(AM + MB) = \\sqrt{H_AH_B^2 + (d_A + d_B)^2} = \\sqrt{100^2 + (65 + 41)^2} = \\sqrt{21236} \\approx 145{,}73 \\approx 146\\text{ (m)}.$$\n\t}\n\\end{ex}"
    },
    {
      "uid": "5093cdf301",
      "id6": "2D1N1-2",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "1",
      "lessonName": "Bài 1. Tính đơn điệu và cực trị của hàm số",
      "level": "N",
      "form": "2",
      "qtype": "MC",
      "source": "Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0102",
      "figures": [
        "figures/fig_7288b9efa8f0.svg"
      ],
      "stem": "Cho hàm số $y=f(x)$ có đồ thị là đường cong như hình bên. Giá trị cực tiểu của hàm số đã cho bằng",
      "options": [
        {
          "label": "A",
          "text": "$3$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$1$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$-1$",
          "isTrue": true
        },
        {
          "label": "D",
          "text": "$-3$",
          "isTrue": false
        }
      ],
      "answer": "C",
      "solution": "Từ đồ thị, hàm số đạt cực tiểu tại điểm $(1;-1)$ nên giá trị cực tiểu của hàm số bằng $-1$.",
      "rawLatex": "\\begin{ex}%[2D1N1-2][Nguồn: Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0102]\n\t\\immini{\n\t\tCho hàm số $y=f(x)$ có đồ thị là đường cong như hình bên. Giá trị cực tiểu của hàm số đã cho bằng\n\t\t\\choice\n\t\t{$3$}\n\t\t{$1$}\n\t\t{\\True $-1$}\n\t\t{$-3$}\n\t}{\n\t\t\\begin{tikzpicture}[scale=0.55, >=stealth, font=\\footnotesize]\n\t\t\t\\draw[->] (-2.2,0) -- (2.5,0) node[below]{$x$};\n\t\t\t\\draw[->] (0,-1.8) -- (0,3.8) node[left]{$y$};\n\t\t\t\\node[below left] at (0,0) {$O$};\n\t\t\t\\draw[thick, smooth, samples=100, domain=-1.95:1.95] plot (\\x, {(\\x)^3 - 3*(\\x) + 1});\n\t\t\t\\draw[dashed] (-1,0) node[below]{$-1$} -- (-1,3) -- (0,3) node[right]{$3$};\n\t\t\t\\draw[dashed] (1,0) node[above]{$1$} -- (1,-1) -- (0,-1) node[left]{$-1$};\n\t\t\t\\node[right] at (0,1) {$1$};\n\t\t\\end{tikzpicture}\n\t}\n\t\\loigiai{\n\t\tTừ đồ thị, hàm số đạt cực tiểu tại điểm $(1;-1)$ nên giá trị cực tiểu của hàm số bằng $-1$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "bbf2e8456c",
      "id6": "2D1N2-1",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "2",
      "lessonName": "Bài 2. Giá trị lớn nhất và giá trị nhỏ nhất của hàm số",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0102",
      "figures": [],
      "stem": "Giá trị nhỏ nhất của hàm số $y = x^4 - 8x^2 + 1$ trên đoạn $[0;3]$ bằng",
      "options": [
        {
          "label": "A",
          "text": "$-15$",
          "isTrue": true
        },
        {
          "label": "B",
          "text": "$1$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$10$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$2$",
          "isTrue": false
        }
      ],
      "answer": "A",
      "solution": "Ta có $y' = 4x^3 - 16x = 4x(x^2-4)$. Trên $[0;3]$, $y' = 0 \\Leftrightarrow x = 0$ hoặc $x = 2$.\\\\\n\t\tTính $y(0) = 1$, $y(2) = -15$, $y(3) = 10$. Vậy $\\min\\limits_{[0;3]} y = -15$.",
      "rawLatex": "\\begin{ex}%[2D1N2-1][Nguồn: Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0102]\n\tGiá trị nhỏ nhất của hàm số $y = x^4 - 8x^2 + 1$ trên đoạn $[0;3]$ bằng\n\t\\choice\n\t{\\True $-15$}\n\t{$1$}\n\t{$10$}\n\t{$2$}\n\t\\loigiai{\n\t\tTa có $y' = 4x^3 - 16x = 4x(x^2-4)$. Trên $[0;3]$, $y' = 0 \\Leftrightarrow x = 0$ hoặc $x = 2$.\\\\\n\t\tTính $y(0) = 1$, $y(2) = -15$, $y(3) = 10$. Vậy $\\min\\limits_{[0;3]} y = -15$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "7abda67785",
      "id6": "2D1N3-1",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "3",
      "lessonName": "Bài 3. Đường tiệm cận của đồ thị hàm số",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0102",
      "figures": [],
      "stem": "Tiệm cận ngang của đồ thị hàm số $y = \\dfrac{6x-5}{2x+4}$ là đường thẳng có phương trình",
      "options": [
        {
          "label": "A",
          "text": "$x = -2$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$y = 6$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$y = -\\dfrac{5}{4}$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$y = 3$",
          "isTrue": true
        }
      ],
      "answer": "D",
      "solution": "Ta có $\\lim\\limits_{x \\to \\pm\\infty} \\dfrac{6x-5}{2x+4} = \\dfrac{6}{2} = 3$ nên tiệm cận ngang là đường thẳng $y = 3$.",
      "rawLatex": "\\begin{ex}%[2D1N3-1][Nguồn: Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0102]\n\tTiệm cận ngang của đồ thị hàm số $y = \\dfrac{6x-5}{2x+4}$ là đường thẳng có phương trình\n\t\\choice\n\t{$x = -2$}\n\t{$y = 6$}\n\t{$y = -\\dfrac{5}{4}$}\n\t{\\True $y = 3$}\n\t\\loigiai{\n\t\tTa có $\\lim\\limits_{x \\to \\pm\\infty} \\dfrac{6x-5}{2x+4} = \\dfrac{6}{2} = 3$ nên tiệm cận ngang là đường thẳng $y = 3$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "78c0047bd6",
      "id6": "2D1N4-1",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "4",
      "lessonName": "Bài 4. Khảo sát sự biến thiên và vẽ đồ thị của hàm số",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0102",
      "figures": [
        "figures/fig_21a28fab99b2.svg"
      ],
      "stem": "Đường cong trong hình bên là đồ thị của hàm số nào dưới đây?",
      "options": [
        {
          "label": "A",
          "text": "$y = \\dfrac{x^2-x+1}{x-1}$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$y = \\dfrac{x^2+x+1}{x+1}$",
          "isTrue": true
        },
        {
          "label": "C",
          "text": "$y = \\dfrac{-x^2-x-1}{x+1}$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$y = \\dfrac{x^2+x-1}{x+1}$",
          "isTrue": false
        }
      ],
      "answer": "B",
      "solution": "Từ đồ thị, tiệm cận đứng là $x = -1$, tiệm cận xiên là $y = x$, đồ thị qua $(0;1)$ và cực đại $(-2;-3)$.\\\\\n\t\tHàm số $y = \\dfrac{x^2+x+1}{x+1} = x + \\dfrac{1}{x+1}$ thỏa mãn đầy đủ các điều kiện trên.",
      "rawLatex": "\\begin{ex}%[2D1N4-1][Nguồn: Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0102]\n\t\\immini{\n\t\tĐường cong trong hình bên là đồ thị của hàm số nào dưới đây?\n\t\t\\choice\n\t\t{$y = \\dfrac{x^2-x+1}{x-1}$}\n\t\t{\\True $y = \\dfrac{x^2+x+1}{x+1}$}\n\t\t{$y = \\dfrac{-x^2-x-1}{x+1}$}\n\t\t{$y = \\dfrac{x^2+x-1}{x+1}$}\n\t}{\n\t\t\\begin{tikzpicture}[scale=0.5, >=stealth, font=\\footnotesize]\n\t\t\t\\draw[->] (-4.2,0) -- (2.2,0) node[below]{$x$};\n\t\t\t\\draw[->] (0,-5.0) -- (0,3.2) node[right]{$y$};\n\t\t\t\\node[below right] at (0,0) {$O$};\n\t\t\t\\draw[dashed] (-1,-5.0) -- (-1,3.0);\n\t\t\t\\draw[dashed] (-4.0,-4.0) -- (2.0,2.0);\n\t\t\t\\draw[dashed] (-2,0) node[above]{$-2$} -- (-2,-3) -- (0,-3) node[right]{$-3$};\n\t\t\t\\node[above left] at (-1,0) {$-1$};\n\t\t\t\\node[left] at (0,1) {$1$};\n\t\t\t\\draw[thick, smooth, samples=80, domain=-4.0:-1.25] plot (\\x, {((\\x)^2 + \\x + 1)/(\\x + 1)});\n\t\t\t\\draw[thick, smooth, samples=80, domain=-0.65:2.0] plot (\\x, {((\\x)^2 + \\x + 1)/(\\x + 1)});\n\t\t\\end{tikzpicture}\n\t}\n\t\\loigiai{\n\t\tTừ đồ thị, tiệm cận đứng là $x = -1$, tiệm cận xiên là $y = x$, đồ thị qua $(0;1)$ và cực đại $(-2;-3)$.\\\\\n\t\tHàm số $y = \\dfrac{x^2+x+1}{x+1} = x + \\dfrac{1}{x+1}$ thỏa mãn đầy đủ các điều kiện trên.\n\t}\n\\end{ex}"
    },
    {
      "uid": "96a5399b1b",
      "id6": "2H2N1-1",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "1",
      "lessonName": "Bài 6. Vectơ trong không gian",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0102",
      "figures": [],
      "stem": "Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình chữ nhật. Vectơ nào dưới đây ngược hướng với vectơ $\\overrightarrow{BC}$?",
      "options": [
        {
          "label": "A",
          "text": "$\\overrightarrow{DA}$",
          "isTrue": true
        },
        {
          "label": "B",
          "text": "$\\overrightarrow{AD}$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$\\overrightarrow{AB}$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$\\overrightarrow{DC}$",
          "isTrue": false
        }
      ],
      "answer": "A",
      "solution": "Vì $ABCD$ là hình chữ nhật nên $\\overrightarrow{BC} = \\overrightarrow{AD}$, do đó vectơ ngược hướng với $\\overrightarrow{BC}$ là $\\overrightarrow{DA}$.",
      "rawLatex": "\\begin{ex}%[2H2N1-1][Nguồn: Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0102]\n\tCho hình chóp $S.ABCD$ có đáy $ABCD$ là hình chữ nhật. Vectơ nào dưới đây ngược hướng với vectơ $\\overrightarrow{BC}$?\n\t\\choice\n\t{\\True $\\overrightarrow{DA}$}\n\t{$\\overrightarrow{AD}$}\n\t{$\\overrightarrow{AB}$}\n\t{$\\overrightarrow{DC}$}\n\t\\loigiai{\n\t\tVì $ABCD$ là hình chữ nhật nên $\\overrightarrow{BC} = \\overrightarrow{AD}$, do đó vectơ ngược hướng với $\\overrightarrow{BC}$ là $\\overrightarrow{DA}$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "de49b116b7",
      "id6": "2H2N1-1",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "1",
      "lessonName": "Bài 6. Vectơ trong không gian",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0102",
      "figures": [],
      "stem": "Cho hình lăng trụ tam giác $ABC.A'B'C'$. Vectơ $\\overrightarrow{AC} + \\overrightarrow{C'B'}$ bằng",
      "options": [
        {
          "label": "A",
          "text": "$\\overrightarrow{AC'}$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$\\overrightarrow{BA}$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$\\overrightarrow{A'B}$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$\\overrightarrow{AB}$",
          "isTrue": true
        }
      ],
      "answer": "D",
      "solution": "Vì $BCC'B'$ là hình bình hành nên $\\overrightarrow{C'B'} = \\overrightarrow{CB}$. Suy ra $\\overrightarrow{AC} + \\overrightarrow{C'B'} = \\overrightarrow{AC} + \\overrightarrow{CB} = \\overrightarrow{AB}$.",
      "rawLatex": "\\begin{ex}%[2H2N1-1][Nguồn: Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0102]\n\tCho hình lăng trụ tam giác $ABC.A'B'C'$. Vectơ $\\overrightarrow{AC} + \\overrightarrow{C'B'}$ bằng\n\t\\choice\n\t{$\\overrightarrow{AC'}$}\n\t{$\\overrightarrow{BA}$}\n\t{$\\overrightarrow{A'B}$}\n\t{\\True $\\overrightarrow{AB}$}\n\t\\loigiai{\n\t\tVì $BCC'B'$ là hình bình hành nên $\\overrightarrow{C'B'} = \\overrightarrow{CB}$. Suy ra $\\overrightarrow{AC} + \\overrightarrow{C'B'} = \\overrightarrow{AC} + \\overrightarrow{CB} = \\overrightarrow{AB}$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "142201a914",
      "id6": "2H2H1-2",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "1",
      "lessonName": "Bài 6. Vectơ trong không gian",
      "level": "H",
      "form": "2",
      "qtype": "MC",
      "source": "Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0102",
      "figures": [],
      "stem": "Cho hình lập phương $ABCD.A'B'C'D'$ có cạnh bằng $3$. Tích vô hướng $\\overrightarrow{A'B}\\cdot\\overrightarrow{A'D}$ bằng",
      "options": [
        {
          "label": "A",
          "text": "$18$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$9$",
          "isTrue": true
        },
        {
          "label": "C",
          "text": "$9\\sqrt{2}$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$0$",
          "isTrue": false
        }
      ],
      "answer": "B",
      "solution": "Ta có $A'B = A'D = BD = 3\\sqrt{2}$ nên tam giác $A'BD$ đều, suy ra $\\widehat{BA'D} = 60^\\circ$.\\\\\n\t\tDo đó $\\overrightarrow{A'B}\\cdot\\overrightarrow{A'D} = 3\\sqrt{2}\\cdot 3\\sqrt{2}\\cdot\\cos 60^\\circ = 9$.",
      "rawLatex": "\\begin{ex}%[2H2H1-2][Nguồn: Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0102]\n\tCho hình lập phương $ABCD.A'B'C'D'$ có cạnh bằng $3$. Tích vô hướng $\\overrightarrow{A'B}\\cdot\\overrightarrow{A'D}$ bằng\n\t\\choice\n\t{$18$}\n\t{\\True $9$}\n\t{$9\\sqrt{2}$}\n\t{$0$}\n\t\\loigiai{\n\t\tTa có $A'B = A'D = BD = 3\\sqrt{2}$ nên tam giác $A'BD$ đều, suy ra $\\widehat{BA'D} = 60^\\circ$.\\\\\n\t\tDo đó $\\overrightarrow{A'B}\\cdot\\overrightarrow{A'D} = 3\\sqrt{2}\\cdot 3\\sqrt{2}\\cdot\\cos 60^\\circ = 9$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "9248745cc8",
      "id6": "2H2N2-1",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "2",
      "lessonName": "Bài 7. Hệ trục tọa độ trong không gian",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0102",
      "figures": [],
      "stem": "Trong không gian $Oxyz$, hình chiếu vuông góc của điểm $M(-2;4;5)$ trên mặt phẳng $(Oyz)$ là điểm có tọa độ",
      "options": [
        {
          "label": "A",
          "text": "$(-2;4;0)$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$(-2;0;5)$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$(0;4;5)$",
          "isTrue": true
        },
        {
          "label": "D",
          "text": "$(0;4;0)$",
          "isTrue": false
        }
      ],
      "answer": "C",
      "solution": "Hình chiếu vuông góc của điểm $M(x;y;z)$ trên mặt phẳng $(Oyz)$ là $(0;y;z) = (0;4;5)$.",
      "rawLatex": "\\begin{ex}%[2H2N2-1][Nguồn: Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0102]\n\tTrong không gian $Oxyz$, hình chiếu vuông góc của điểm $M(-2;4;5)$ trên mặt phẳng $(Oyz)$ là điểm có tọa độ\n\t\\choice\n\t{$(-2;4;0)$}\n\t{$(-2;0;5)$}\n\t{\\True $(0;4;5)$}\n\t{$(0;4;0)$}\n\t\\loigiai{\n\t\tHình chiếu vuông góc của điểm $M(x;y;z)$ trên mặt phẳng $(Oyz)$ là $(0;y;z) = (0;4;5)$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "e0dfdc99e6",
      "id6": "2H2N3-2",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "3",
      "lessonName": "Bài 8. Biểu thức tọa độ của các phép toán vectơ",
      "level": "N",
      "form": "2",
      "qtype": "MC",
      "source": "Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0102",
      "figures": [],
      "stem": "Trong không gian $Oxyz$, cho hai điểm $A(-1;3;2)$ và $B(5;1;-4)$. Trung điểm của đoạn thẳng $AB$ có tọa độ là",
      "options": [
        {
          "label": "A",
          "text": "$(4;4;-2)$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$(3;-1;-3)$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$(6;-2;-6)$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$(2;2;-1)$",
          "isTrue": true
        }
      ],
      "answer": "D",
      "solution": "Trung điểm $I$ của $AB$ có tọa độ $I\\left(\\dfrac{-1+5}{2}; \\dfrac{3+1}{2}; \\dfrac{2-4}{2}\\right) = (2;2;-1)$.",
      "rawLatex": "\\begin{ex}%[2H2N3-2][Nguồn: Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0102]\n\tTrong không gian $Oxyz$, cho hai điểm $A(-1;3;2)$ và $B(5;1;-4)$. Trung điểm của đoạn thẳng $AB$ có tọa độ là\n\t\\choice\n\t{$(4;4;-2)$}\n\t{$(3;-1;-3)$}\n\t{$(6;-2;-6)$}\n\t{\\True $(2;2;-1)$}\n\t\\loigiai{\n\t\tTrung điểm $I$ của $AB$ có tọa độ $I\\left(\\dfrac{-1+5}{2}; \\dfrac{3+1}{2}; \\dfrac{2-4}{2}\\right) = (2;2;-1)$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "5296fc29cf",
      "id6": "2H2N3-3",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "3",
      "lessonName": "Bài 8. Biểu thức tọa độ của các phép toán vectơ",
      "level": "N",
      "form": "3",
      "qtype": "MC",
      "source": "Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0102",
      "figures": [],
      "stem": "Trong không gian $Oxyz$, cho hai vectơ $\\vec{a} = (2;-3;1)$ và $\\vec{b} = (4;1;-2)$. Tích vô hướng $\\vec{a}\\cdot\\vec{b}$ bằng",
      "options": [
        {
          "label": "A",
          "text": "$(8;-3;-2)$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$3$",
          "isTrue": true
        },
        {
          "label": "C",
          "text": "$-3$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$13$",
          "isTrue": false
        }
      ],
      "answer": "B",
      "solution": "Ta có $\\vec{a}\\cdot\\vec{b} = 2\\cdot 4 + (-3)\\cdot 1 + 1\\cdot(-2) = 8 - 3 - 2 = 3$.",
      "rawLatex": "\\begin{ex}%[2H2N3-3][Nguồn: Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0102]\n\tTrong không gian $Oxyz$, cho hai vectơ $\\vec{a} = (2;-3;1)$ và $\\vec{b} = (4;1;-2)$. Tích vô hướng $\\vec{a}\\cdot\\vec{b}$ bằng\n\t\\choice\n\t{$(8;-3;-2)$}\n\t{\\True $3$}\n\t{$-3$}\n\t{$13$}\n\t\\loigiai{\n\t\tTa có $\\vec{a}\\cdot\\vec{b} = 2\\cdot 4 + (-3)\\cdot 1 + 1\\cdot(-2) = 8 - 3 - 2 = 3$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "1c71e8c135",
      "id6": "2D3N1-1",
      "chapter": "2D3",
      "chapterName": "Chương III",
      "lesson": "1",
      "lessonName": "Bài 9. Khoảng biến thiên và khoảng tứ phân vị",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0102",
      "figures": [],
      "stem": "Thời gian tự học ở nhà mỗi ngày của $40$ học sinh lớp 12 được thống kê trong bảng sau:\n\t\n\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tThời gian (phút) & $[20;40)$ & $[40;60)$ & $[60;80)$ & $[80;100)$ & $[100;120)$ \\\\\n\t\t\t\\hline\n\t\t\tSố học sinh & $4$ & $9$ & $14$ & $9$ & $4$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\n\tKhoảng biến thiên của mẫu số liệu ghép nhóm trên bằng",
      "options": [
        {
          "label": "A",
          "text": "$100$",
          "isTrue": true
        },
        {
          "label": "B",
          "text": "$120$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$14$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$80$",
          "isTrue": false
        }
      ],
      "answer": "A",
      "solution": "Khoảng biến thiên của mẫu số liệu ghép nhóm là $R = 120 - 20 = 100$.",
      "rawLatex": "\\begin{ex}%[2D3N1-1][Nguồn: Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0102]\n\tThời gian tự học ở nhà mỗi ngày của $40$ học sinh lớp 12 được thống kê trong bảng sau:\n\t\\begin{center}\n\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tThời gian (phút) & $[20;40)$ & $[40;60)$ & $[60;80)$ & $[80;100)$ & $[100;120)$ \\\\\n\t\t\t\\hline\n\t\t\tSố học sinh & $4$ & $9$ & $14$ & $9$ & $4$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\\end{center}\n\tKhoảng biến thiên của mẫu số liệu ghép nhóm trên bằng\n\t\\choice\n\t{\\True $100$}\n\t{$120$}\n\t{$14$}\n\t{$80$}\n\t\\loigiai{\n\t\tKhoảng biến thiên của mẫu số liệu ghép nhóm là $R = 120 - 20 = 100$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "2bc4c19eac",
      "id6": "2D3N2-1",
      "chapter": "2D3",
      "chapterName": "Chương III",
      "lesson": "2",
      "lessonName": "Bài 10. Phương sai và độ lệch chuẩn",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0102",
      "figures": [],
      "stem": "Cho mẫu số liệu ghép nhóm gồm $k$ nhóm, nhóm thứ $i$ có giá trị đại diện $x_i$ và tần số $m_i$ ($i=1,2,\\dots,k$); cỡ mẫu $n = m_1 + \\dots + m_k$ và số trung bình là $\\bar{x}$. Độ lệch chuẩn của mẫu số liệu được tính theo công thức nào dưới đây?",
      "options": [
        {
          "label": "A",
          "text": "$s = \\dfrac{1}{n}\\left[m_1(x_1-\\bar{x})^2 + \\dots + m_k(x_k-\\bar{x})^2\\right]$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$s = \\dfrac{1}{n}\\left[m_1|x_1-\\bar{x}| + \\dots + m_k|x_k-\\bar{x}|\\right]$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$s = \\sqrt{\\dfrac{1}{n}\\left[m_1(x_1-\\bar{x})^2 + \\dots + m_k(x_k-\\bar{x})^2\\right]}$",
          "isTrue": true
        },
        {
          "label": "D",
          "text": "$s = \\sqrt{\\dfrac{1}{n}\\left[m_1(x_1-\\bar{x}) + \\dots + m_k(x_k-\\bar{x})\\right]}$",
          "isTrue": false
        }
      ],
      "answer": "C",
      "solution": "Độ lệch chuẩn là căn bậc hai của phương sai: $s = \\sqrt{\\dfrac{1}{n}\\left[m_1(x_1-\\bar{x})^2 + \\dots + m_k(x_k-\\bar{x})^2\\right]}$.",
      "rawLatex": "\\begin{ex}%[2D3N2-1][Nguồn: Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0102]\n\tCho mẫu số liệu ghép nhóm gồm $k$ nhóm, nhóm thứ $i$ có giá trị đại diện $x_i$ và tần số $m_i$ ($i=1,2,\\dots,k$); cỡ mẫu $n = m_1 + \\dots + m_k$ và số trung bình là $\\bar{x}$. Độ lệch chuẩn của mẫu số liệu được tính theo công thức nào dưới đây?\n\t\\choice\n\t{$s = \\dfrac{1}{n}\\left[m_1(x_1-\\bar{x})^2 + \\dots + m_k(x_k-\\bar{x})^2\\right]$}\n\t{$s = \\dfrac{1}{n}\\left[m_1|x_1-\\bar{x}| + \\dots + m_k|x_k-\\bar{x}|\\right]$}\n\t{\\True $s = \\sqrt{\\dfrac{1}{n}\\left[m_1(x_1-\\bar{x})^2 + \\dots + m_k(x_k-\\bar{x})^2\\right]}$}\n\t{$s = \\sqrt{\\dfrac{1}{n}\\left[m_1(x_1-\\bar{x}) + \\dots + m_k(x_k-\\bar{x})\\right]}$}\n\t\\loigiai{\n\t\tĐộ lệch chuẩn là căn bậc hai của phương sai: $s = \\sqrt{\\dfrac{1}{n}\\left[m_1(x_1-\\bar{x})^2 + \\dots + m_k(x_k-\\bar{x})^2\\right]}$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "b9a4dae3c5",
      "id6": "2D1H4-2",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "4",
      "lessonName": "Bài 4. Khảo sát sự biến thiên và vẽ đồ thị của hàm số",
      "level": "H",
      "form": "2",
      "qtype": "TF",
      "source": "Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0102",
      "figures": [],
      "stem": "Cho hàm số $y = f(x) = \\dfrac{x^2 + x - 1}{x + 2}$.",
      "options": [
        {
          "label": "a",
          "text": "Hàm số đã cho đồng biến trên khoảng $(-1;+\\infty)$",
          "isTrue": true
        },
        {
          "label": "b",
          "text": "Hàm số đã cho đạt cực tiểu tại $x = -3$",
          "isTrue": false
        },
        {
          "label": "c",
          "text": "Giá trị nhỏ nhất của hàm số đã cho trên đoạn $\\left[-\\dfrac{3}{2};0\\right]$ bằng $-\\dfrac{1}{2}$",
          "isTrue": false
        },
        {
          "label": "d",
          "text": "Hai đường tiệm cận của đồ thị hàm số đã cho cùng với trục hoành tạo thành một tam giác có diện tích bằng $\\dfrac{9}{2}$",
          "isTrue": true
        }
      ],
      "answer": "ĐSSĐ",
      "solution": "Ta có $y = x - 1 + \\dfrac{1}{x+2}$, suy ra $y' = 1 - \\dfrac{1}{(x+2)^2} = \\dfrac{x^2 + 4x + 3}{(x+2)^2}$.\\\\\n\t\t$y' = 0 \\Leftrightarrow x = -1$ hoặc $x = -3$.\n\t\t\\begin{itemchoice}\n\t\t\t\\itemch Đúng. Trên $(-1;+\\infty)$, $y' > 0$ nên hàm số đồng biến.\n\t\t\t\\itemch Sai. Khi đi qua $x = -3$, $y'$ đổi dấu từ dương sang âm nên hàm số đạt cực đại tại $x = -3$.\n\t\t\t\\itemch Sai. Trên đoạn $\\left[-\\dfrac{3}{2};0\\right]$, hàm số đạt GTNN tại $x = -1$ với $f(-1) = -1 \\neq -\\dfrac{1}{2}$.\n\t\t\t\\itemch Đúng. Tiệm cận đứng $x = -2$ và tiệm cận xiên $y = x - 1$ cắt nhau tại $I(-2;-3)$, cắt $Ox$ tại $M(-2;0)$ và $N(1;0)$. Tam giác $IMN$ vuông tại $M$ có $MN = 3$, $IM = 3$ nên $S = \\dfrac{1}{2}\\cdot 3\\cdot 3 = \\dfrac{9}{2}$.\n\t\t\\end{itemchoice}",
      "rawLatex": "\\begin{ex}%[2D1H4-2][Nguồn: Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0102]\n\tCho hàm số $y = f(x) = \\dfrac{x^2 + x - 1}{x + 2}$.\n\t\\choiceTF\n\t{\\True Hàm số đã cho đồng biến trên khoảng $(-1;+\\infty)$}\n\t{Hàm số đã cho đạt cực tiểu tại $x = -3$}\n\t{Giá trị nhỏ nhất của hàm số đã cho trên đoạn $\\left[-\\dfrac{3}{2};0\\right]$ bằng $-\\dfrac{1}{2}$}\n\t{\\True Hai đường tiệm cận của đồ thị hàm số đã cho cùng với trục hoành tạo thành một tam giác có diện tích bằng $\\dfrac{9}{2}$}\n\t\\loigiai{\n\t\tTa có $y = x - 1 + \\dfrac{1}{x+2}$, suy ra $y' = 1 - \\dfrac{1}{(x+2)^2} = \\dfrac{x^2 + 4x + 3}{(x+2)^2}$.\\\\\n\t\t$y' = 0 \\Leftrightarrow x = -1$ hoặc $x = -3$.\n\t\t\\begin{itemchoice}\n\t\t\t\\itemch Đúng. Trên $(-1;+\\infty)$, $y' > 0$ nên hàm số đồng biến.\n\t\t\t\\itemch Sai. Khi đi qua $x = -3$, $y'$ đổi dấu từ dương sang âm nên hàm số đạt cực đại tại $x = -3$.\n\t\t\t\\itemch Sai. Trên đoạn $\\left[-\\dfrac{3}{2};0\\right]$, hàm số đạt GTNN tại $x = -1$ với $f(-1) = -1 \\neq -\\dfrac{1}{2}$.\n\t\t\t\\itemch Đúng. Tiệm cận đứng $x = -2$ và tiệm cận xiên $y = x - 1$ cắt nhau tại $I(-2;-3)$, cắt $Ox$ tại $M(-2;0)$ và $N(1;0)$. Tam giác $IMN$ vuông tại $M$ có $MN = 3$, $IM = 3$ nên $S = \\dfrac{1}{2}\\cdot 3\\cdot 3 = \\dfrac{9}{2}$.\n\t\t\\end{itemchoice}\n\t}\n\\end{ex}"
    },
    {
      "uid": "5ad181003f",
      "id6": "2H2H2-2",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "2",
      "lessonName": "Bài 7. Hệ trục tọa độ trong không gian",
      "level": "H",
      "form": "2",
      "qtype": "TF",
      "source": "Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0102",
      "figures": [],
      "stem": "Một phòng học có dạng hình hộp chữ nhật $ABCD.A'B'C'D'$ với chiều dài $AB = 9\\text{ m}$, chiều rộng $AD = 6\\text{ m}$ và chiều cao $AA' = 3{,}8\\text{ m}$. Chọn hệ trục tọa độ $Oxyz$ có gốc $O$ trùng với $A$, các điểm $B, D, A'$ lần lượt thuộc các tia $Ox, Oy, Oz$ (đơn vị trên mỗi trục là mét). Một bóng đèn được treo bằng một sợi dây thẳng đứng dài $0{,}8\\text{ m}$, đầu trên của dây gắn tại tâm $H$ của hình chữ nhật $A'B'C'D'$ (trần nhà). Coi bóng đèn là điểm $I$ ở đầu dưới của sợi dây.",
      "options": [
        {
          "label": "a",
          "text": "Điểm $C'$ có tọa độ là $(9;6;3{,}8)$",
          "isTrue": true
        },
        {
          "label": "b",
          "text": "Điểm $D'$ có tọa độ là $(6;0;3{,}8)$",
          "isTrue": false
        },
        {
          "label": "c",
          "text": "Bóng đèn ở vị trí điểm có tọa độ $(4{,}5;3;3)$",
          "isTrue": true
        },
        {
          "label": "d",
          "text": "Khoảng cách từ bóng đèn đến điểm $B$ lớn hơn $6{,}5\\text{ m}$",
          "isTrue": false
        }
      ],
      "answer": "ĐSĐS",
      "solution": "Ta có $B(9;0;0)$, $D(0;6;0)$, $A'(0;0;3{,}8)$, $C'(9;6;3{,}8)$, $D'(0;6;3{,}8)$.\n\t\t\\begin{itemchoice}\n\t\t\t\\itemch Đúng. $C'(9;6;3{,}8)$.\n\t\t\t\\itemch Sai. $D'(0;6;3{,}8)$ (không phải $(6;0;3{,}8)$).\n\t\t\t\\itemch Đúng. $H(4{,}5;3;3{,}8)$ nên $I(4{,}5;3;3{,}8 - 0{,}8) = (4{,}5;3;3)$.\n\t\t\t\\itemch Sai. $IB = \\sqrt{(9-4{,}5)^2 + (0-3)^2 + (0-3)^2} = \\sqrt{38{,}25} \\approx 6{,}18 < 6{,}5\\text{ m}$.\n\t\t\\end{itemchoice}",
      "rawLatex": "\\begin{ex}%[2H2H2-2][Nguồn: Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0102]\n\tMột phòng học có dạng hình hộp chữ nhật $ABCD.A'B'C'D'$ với chiều dài $AB = 9\\text{ m}$, chiều rộng $AD = 6\\text{ m}$ và chiều cao $AA' = 3{,}8\\text{ m}$. Chọn hệ trục tọa độ $Oxyz$ có gốc $O$ trùng với $A$, các điểm $B, D, A'$ lần lượt thuộc các tia $Ox, Oy, Oz$ (đơn vị trên mỗi trục là mét). Một bóng đèn được treo bằng một sợi dây thẳng đứng dài $0{,}8\\text{ m}$, đầu trên của dây gắn tại tâm $H$ của hình chữ nhật $A'B'C'D'$ (trần nhà). Coi bóng đèn là điểm $I$ ở đầu dưới của sợi dây.\n\t\\choiceTF\n\t{\\True Điểm $C'$ có tọa độ là $(9;6;3{,}8)$}\n\t{Điểm $D'$ có tọa độ là $(6;0;3{,}8)$}\n\t{\\True Bóng đèn ở vị trí điểm có tọa độ $(4{,}5;3;3)$}\n\t{Khoảng cách từ bóng đèn đến điểm $B$ lớn hơn $6{,}5\\text{ m}$}\n\t\\loigiai{\n\t\tTa có $B(9;0;0)$, $D(0;6;0)$, $A'(0;0;3{,}8)$, $C'(9;6;3{,}8)$, $D'(0;6;3{,}8)$.\n\t\t\\begin{itemchoice}\n\t\t\t\\itemch Đúng. $C'(9;6;3{,}8)$.\n\t\t\t\\itemch Sai. $D'(0;6;3{,}8)$ (không phải $(6;0;3{,}8)$).\n\t\t\t\\itemch Đúng. $H(4{,}5;3;3{,}8)$ nên $I(4{,}5;3;3{,}8 - 0{,}8) = (4{,}5;3;3)$.\n\t\t\t\\itemch Sai. $IB = \\sqrt{(9-4{,}5)^2 + (0-3)^2 + (0-3)^2} = \\sqrt{38{,}25} \\approx 6{,}18 < 6{,}5\\text{ m}$.\n\t\t\\end{itemchoice}\n\t}\n\\end{ex}"
    },
    {
      "uid": "f331ab966e",
      "id6": "2H2H3-2",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "3",
      "lessonName": "Bài 8. Biểu thức tọa độ của các phép toán vectơ",
      "level": "H",
      "form": "2",
      "qtype": "TF",
      "source": "Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0102",
      "figures": [],
      "stem": "Trong không gian $Oxyz$, cho ba điểm $A(3;-1;2)$, $B(1;1;-1)$ và $C(2;3;5)$.",
      "options": [
        {
          "label": "a",
          "text": "$\\overrightarrow{AB} = (-2;2;-3)$",
          "isTrue": true
        },
        {
          "label": "b",
          "text": "Trung điểm của đoạn thẳng $BC$ có tọa độ là $(3;4;4)$",
          "isTrue": false
        },
        {
          "label": "c",
          "text": "Nếu $ABCD$ là hình bình hành thì điểm $D$ có tọa độ là $(4;1;8)$",
          "isTrue": true
        },
        {
          "label": "d",
          "text": "Khi điểm $M$ thay đổi trên mặt phẳng $(Oxy)$, giá trị nhỏ nhất của $MA^2 + MB^2 + MC^2$ bằng $28$",
          "isTrue": false
        }
      ],
      "answer": "ĐSĐS",
      "solution": "\\begin{itemchoice}\n\t\t\t\\itemch Đúng. $\\overrightarrow{AB} = (1-3; 1-(-1); -1-2) = (-2;2;-3)$.\n\t\t\t\\itemch Sai. Trung điểm $BC$ có tọa độ $\\left(\\dfrac{3}{2}; 2; 2\\right)$.\n\t\t\t\\itemch Đúng. $D = A + C - B = (3+2-1; -1+3-1; 2+5-(-1)) = (4;1;8)$.\n\t\t\t\\itemch Sai. Trọng tâm tam giác $ABC$ là $G(2;1;2)$, có $GA^2 = 5$, $GB^2 = 10$, $GC^2 = 13 \\Rightarrow GA^2+GB^2+GC^2 = 28$.\\\\\n\t\t\tVì $M \\in (Oxy)$ nên $MG_{\\min} = 2$, suy ra $\\min(MA^2+MB^2+MC^2) = 3\\cdot 2^2 + 28 = 40 \\neq 28$.\n\t\t\\end{itemchoice}",
      "rawLatex": "\\begin{ex}%[2H2H3-2][Nguồn: Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0102]\n\tTrong không gian $Oxyz$, cho ba điểm $A(3;-1;2)$, $B(1;1;-1)$ và $C(2;3;5)$.\n\t\\choiceTF\n\t{\\True $\\overrightarrow{AB} = (-2;2;-3)$}\n\t{Trung điểm của đoạn thẳng $BC$ có tọa độ là $(3;4;4)$}\n\t{\\True Nếu $ABCD$ là hình bình hành thì điểm $D$ có tọa độ là $(4;1;8)$}\n\t{Khi điểm $M$ thay đổi trên mặt phẳng $(Oxy)$, giá trị nhỏ nhất của $MA^2 + MB^2 + MC^2$ bằng $28$}\n\t\\loigiai{\n\t\t\\begin{itemchoice}\n\t\t\t\\itemch Đúng. $\\overrightarrow{AB} = (1-3; 1-(-1); -1-2) = (-2;2;-3)$.\n\t\t\t\\itemch Sai. Trung điểm $BC$ có tọa độ $\\left(\\dfrac{3}{2}; 2; 2\\right)$.\n\t\t\t\\itemch Đúng. $D = A + C - B = (3+2-1; -1+3-1; 2+5-(-1)) = (4;1;8)$.\n\t\t\t\\itemch Sai. Trọng tâm tam giác $ABC$ là $G(2;1;2)$, có $GA^2 = 5$, $GB^2 = 10$, $GC^2 = 13 \\Rightarrow GA^2+GB^2+GC^2 = 28$.\\\\\n\t\t\tVì $M \\in (Oxy)$ nên $MG_{\\min} = 2$, suy ra $\\min(MA^2+MB^2+MC^2) = 3\\cdot 2^2 + 28 = 40 \\neq 28$.\n\t\t\\end{itemchoice}\n\t}\n\\end{ex}"
    },
    {
      "uid": "c9f35ed2da",
      "id6": "2D3H2-2",
      "chapter": "2D3",
      "chapterName": "Chương III",
      "lesson": "2",
      "lessonName": "Bài 10. Phương sai và độ lệch chuẩn",
      "level": "H",
      "form": "2",
      "qtype": "TF",
      "source": "Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0102",
      "figures": [],
      "stem": "Thời gian sử dụng điện thoại di động mỗi ngày của $40$ học sinh một lớp được thống kê trong bảng sau:\n\t\n\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tThời gian (phút) & $[0;30)$ & $[30;60)$ & $[60;90)$ & $[90;120)$ & $[120;150)$ \\\\\n\t\t\t\\hline\n\t\t\tSố học sinh & $6$ & $8$ & $14$ & $8$ & $4$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}",
      "options": [
        {
          "label": "a",
          "text": "Khoảng biến thiên của mẫu số liệu ghép nhóm trên bằng $150$ phút",
          "isTrue": true
        },
        {
          "label": "b",
          "text": "Khoảng tứ phân vị của mẫu số liệu ghép nhóm trên bằng $52{,}5$ phút",
          "isTrue": true
        },
        {
          "label": "c",
          "text": "Phương sai của mẫu số liệu ghép nhóm trên bằng $1251$",
          "isTrue": true
        },
        {
          "label": "d",
          "text": "Sau một tháng thực hiện nội quy hạn chế dùng điện thoại, thời gian sử dụng của mỗi học sinh đều giảm $25\\%$ so với trước (đầu mút các nhóm cũng giảm $25\\%$ tương ứng, tần số giữ nguyên). Khi đó phương sai của mẫu số liệu ghép nhóm mới giảm $25\\%$ so với phương sai của mẫu số liệu ban đầu",
          "isTrue": false
        }
      ],
      "answer": "ĐĐĐS",
      "solution": "\\begin{itemchoice}\n\t\t\t\\itemch Đúng. $R = 150 - 0 = 150$ phút.\n\t\t\t\\itemch Đúng. $Q_1 = 30 + \\dfrac{10-6}{8}\\cdot 30 = 45$, $Q_3 = 90 + \\dfrac{30-28}{8}\\cdot 30 = 97{,}5 \\Rightarrow \\Delta_Q = 52{,}5$ phút.\n\t\t\t\\itemch Đúng. Giá trị đại diện là $15; 45; 75; 105; 135$. Ta có $\\bar{x} = 72$, $s^2 = 6435 - 72^2 = 1251$.\n\t\t\t\\itemch Sai. Giảm $25\\%$ (nhân $0{,}75$) làm phương sai nhân $0{,}75^2 = 0{,}5625$, tức giảm $43{,}75\\%$.\n\t\t\\end{itemchoice}",
      "rawLatex": "\\begin{ex}%[2D3H2-2][Nguồn: Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0102]\n\tThời gian sử dụng điện thoại di động mỗi ngày của $40$ học sinh một lớp được thống kê trong bảng sau:\n\t\\begin{center}\n\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tThời gian (phút) & $[0;30)$ & $[30;60)$ & $[60;90)$ & $[90;120)$ & $[120;150)$ \\\\\n\t\t\t\\hline\n\t\t\tSố học sinh & $6$ & $8$ & $14$ & $8$ & $4$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\\end{center}\n\t\\choiceTF\n\t{\\True Khoảng biến thiên của mẫu số liệu ghép nhóm trên bằng $150$ phút}\n\t{\\True Khoảng tứ phân vị của mẫu số liệu ghép nhóm trên bằng $52{,}5$ phút}\n\t{\\True Phương sai của mẫu số liệu ghép nhóm trên bằng $1251$}\n\t{Sau một tháng thực hiện nội quy hạn chế dùng điện thoại, thời gian sử dụng của mỗi học sinh đều giảm $25\\%$ so với trước (đầu mút các nhóm cũng giảm $25\\%$ tương ứng, tần số giữ nguyên). Khi đó phương sai của mẫu số liệu ghép nhóm mới giảm $25\\%$ so với phương sai của mẫu số liệu ban đầu}\n\t\\loigiai{\n\t\t\\begin{itemchoice}\n\t\t\t\\itemch Đúng. $R = 150 - 0 = 150$ phút.\n\t\t\t\\itemch Đúng. $Q_1 = 30 + \\dfrac{10-6}{8}\\cdot 30 = 45$, $Q_3 = 90 + \\dfrac{30-28}{8}\\cdot 30 = 97{,}5 \\Rightarrow \\Delta_Q = 52{,}5$ phút.\n\t\t\t\\itemch Đúng. Giá trị đại diện là $15; 45; 75; 105; 135$. Ta có $\\bar{x} = 72$, $s^2 = 6435 - 72^2 = 1251$.\n\t\t\t\\itemch Sai. Giảm $25\\%$ (nhân $0{,}75$) làm phương sai nhân $0{,}75^2 = 0{,}5625$, tức giảm $43{,}75\\%$.\n\t\t\\end{itemchoice}\n\t}\n\\end{ex}"
    },
    {
      "uid": "2560bac34c",
      "id6": "2H2H3-3",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "3",
      "lessonName": "Bài 8. Biểu thức tọa độ của các phép toán vectơ",
      "level": "H",
      "form": "3",
      "qtype": "SA",
      "source": "Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0102",
      "figures": [],
      "stem": "Trong không gian $Oxyz$, cho ba điểm $A(2;1;-1)$, $B(2;5;2)$ và $C(5;1;3)$. Tính chu vi của tam giác $ABC$ (kết quả làm tròn đến hàng phần mười).",
      "options": [],
      "answer": "15,1",
      "solution": "Ta có $AB = \\sqrt{0+16+9} = 5$, $AC = \\sqrt{9+0+16} = 5$, $BC = \\sqrt{9+16+1} = \\sqrt{26}$.\\\\\n\t\tChu vi tam giác $ABC$ là $10 + \\sqrt{26} \\approx 15{,}1$.",
      "rawLatex": "\\begin{ex}%[2H2H3-3][Nguồn: Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0102]\n\tTrong không gian $Oxyz$, cho ba điểm $A(2;1;-1)$, $B(2;5;2)$ và $C(5;1;3)$. Tính chu vi của tam giác $ABC$ (kết quả làm tròn đến hàng phần mười).\n\t\\shortans{15,1}\n\t\\loigiai{\n\t\tTa có $AB = \\sqrt{0+16+9} = 5$, $AC = \\sqrt{9+0+16} = 5$, $BC = \\sqrt{9+16+1} = \\sqrt{26}$.\\\\\n\t\tChu vi tam giác $ABC$ là $10 + \\sqrt{26} \\approx 15{,}1$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "5d8e2328df",
      "id6": "2D3H2-2",
      "chapter": "2D3",
      "chapterName": "Chương III",
      "lesson": "2",
      "lessonName": "Bài 10. Phương sai và độ lệch chuẩn",
      "level": "H",
      "form": "2",
      "qtype": "SA",
      "source": "Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0102",
      "figures": [],
      "stem": "Chiều dài của $40$ con cá chim vây vàng nuôi lồng bè trên vịnh Hạ Long khi thu hoạch được thống kê trong bảng sau:\n\t\n\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tChiều dài (cm) & $[20;24)$ & $[24;28)$ & $[28;32)$ & $[32;36)$ & $[36;40)$ \\\\\n\t\t\t\\hline\n\t\t\tSố con & $4$ & $10$ & $13$ & $9$ & $4$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\n\tTính độ lệch chuẩn của mẫu số liệu ghép nhóm trên (kết quả làm tròn đến hàng phần trăm).",
      "options": [],
      "answer": "4,52",
      "solution": "Giá trị đại diện là $22; 26; 30; 34; 38$. Số trung bình $\\bar{x} = \\dfrac{4\\cdot 22 + 10\\cdot 26 + 13\\cdot 30 + 9\\cdot 34 + 4\\cdot 38}{40} = 29{,}9$.\\\\\n\t\tPhương sai $s^2 = \\dfrac{4\\cdot 22^2 + 10\\cdot 26^2 + 13\\cdot 30^2 + 9\\cdot 34^2 + 4\\cdot 38^2}{40} - 29{,}9^2 = 20{,}39$.\\\\\n\t\tĐộ lệch chuẩn $s = \\sqrt{20{,}39} \\approx 4{,}52$.",
      "rawLatex": "\\begin{ex}%[2D3H2-2][Nguồn: Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0102]\n\tChiều dài của $40$ con cá chim vây vàng nuôi lồng bè trên vịnh Hạ Long khi thu hoạch được thống kê trong bảng sau:\n\t\\begin{center}\n\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tChiều dài (cm) & $[20;24)$ & $[24;28)$ & $[28;32)$ & $[32;36)$ & $[36;40)$ \\\\\n\t\t\t\\hline\n\t\t\tSố con & $4$ & $10$ & $13$ & $9$ & $4$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\\end{center}\n\tTính độ lệch chuẩn của mẫu số liệu ghép nhóm trên (kết quả làm tròn đến hàng phần trăm).\n\t\\shortans{4,52}\n\t\\loigiai{\n\t\tGiá trị đại diện là $22; 26; 30; 34; 38$. Số trung bình $\\bar{x} = \\dfrac{4\\cdot 22 + 10\\cdot 26 + 13\\cdot 30 + 9\\cdot 34 + 4\\cdot 38}{40} = 29{,}9$.\\\\\n\t\tPhương sai $s^2 = \\dfrac{4\\cdot 22^2 + 10\\cdot 26^2 + 13\\cdot 30^2 + 9\\cdot 34^2 + 4\\cdot 38^2}{40} - 29{,}9^2 = 20{,}39$.\\\\\n\t\tĐộ lệch chuẩn $s = \\sqrt{20{,}39} \\approx 4{,}52$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "e3d6c5261a",
      "id6": "2D1H1-1",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "1",
      "lessonName": "Bài 1. Tính đơn điệu và cực trị của hàm số",
      "level": "H",
      "form": "1",
      "qtype": "SA",
      "source": "Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0102",
      "figures": [],
      "stem": "Cho hàm số $y = 2x^3 - 6x + 1$ có đồ thị $(C)$. Gọi $A, B$ là hai điểm cực trị của $(C)$. Tính độ dài đoạn thẳng $AB$ (kết quả làm tròn đến hàng phần trăm).",
      "options": [],
      "answer": "8,25",
      "solution": "Ta có $y' = 6x^2 - 6 = 0 \\Leftrightarrow x = \\pm 1$. Hai điểm cực trị là $A(-1;5)$ và $B(1;-3)$.\\\\\n\t\tĐộ dài $AB = \\sqrt{(1-(-1))^2 + (-3-5)^2} = \\sqrt{4 + 64} = 2\\sqrt{17} \\approx 8{,}25$.",
      "rawLatex": "\\begin{ex}%[2D1H1-1][Nguồn: Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0102]\n\tCho hàm số $y = 2x^3 - 6x + 1$ có đồ thị $(C)$. Gọi $A, B$ là hai điểm cực trị của $(C)$. Tính độ dài đoạn thẳng $AB$ (kết quả làm tròn đến hàng phần trăm).\n\t\\shortans{8,25}\n\t\\loigiai{\n\t\tTa có $y' = 6x^2 - 6 = 0 \\Leftrightarrow x = \\pm 1$. Hai điểm cực trị là $A(-1;5)$ và $B(1;-3)$.\\\\\n\t\tĐộ dài $AB = \\sqrt{(1-(-1))^2 + (-3-5)^2} = \\sqrt{4 + 64} = 2\\sqrt{17} \\approx 8{,}25$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "15346cf50b",
      "id6": "2D1V5-3",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "5",
      "lessonName": "Bài 5. Ứng dụng đạo hàm giải quyết vấn đề thực tiễn",
      "level": "V",
      "form": "3",
      "qtype": "SA",
      "source": "Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0102",
      "figures": [],
      "stem": "Tại một cảng biển, trong khoảng thời gian từ $0$ giờ đến $10$ giờ của một ngày, độ cao mực nước (tính bằng mét) so với mực nước chuẩn được mô hình hóa bởi hàm số\n\t$$h(t) = -\\dfrac{t^3}{250} + \\dfrac{3t^2}{50} + \\dfrac{1}{2}, \\quad 0 \\le t \\le 10,$$\n\ttrong đó $t$ là thời gian tính bằng giờ. Đạo hàm $h'(t)$ biểu thị tốc độ dâng của mực nước tại thời điểm $t$ (tính bằng m/giờ). Trong khoảng thời gian trên, tốc độ dâng lớn nhất của mực nước là bao nhiêu cm/giờ?",
      "options": [],
      "answer": "30",
      "solution": "Tốc độ dâng $v(t) = h'(t) = -\\dfrac{3t^2}{250} + \\dfrac{3t}{25}$. Ta có $v'(t) = -\\dfrac{3t}{125} + \\dfrac{3}{25} = 0 \\Leftrightarrow t = 5 \\in [0;10]$.\\\\\n\t\tTốc độ dâng lớn nhất là $v(5) = -\\dfrac{75}{250} + \\dfrac{15}{25} = 0{,}3\\text{ (m/giờ)} = 30\\text{ (cm/giờ)}$.",
      "rawLatex": "\\begin{ex}%[2D1V5-3][Nguồn: Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0102]\n\tTại một cảng biển, trong khoảng thời gian từ $0$ giờ đến $10$ giờ của một ngày, độ cao mực nước (tính bằng mét) so với mực nước chuẩn được mô hình hóa bởi hàm số\n\t$$h(t) = -\\dfrac{t^3}{250} + \\dfrac{3t^2}{50} + \\dfrac{1}{2}, \\quad 0 \\le t \\le 10,$$\n\ttrong đó $t$ là thời gian tính bằng giờ. Đạo hàm $h'(t)$ biểu thị tốc độ dâng của mực nước tại thời điểm $t$ (tính bằng m/giờ). Trong khoảng thời gian trên, tốc độ dâng lớn nhất của mực nước là bao nhiêu cm/giờ?\n\t\\shortans{30}\n\t\\loigiai{\n\t\tTốc độ dâng $v(t) = h'(t) = -\\dfrac{3t^2}{250} + \\dfrac{3t}{25}$. Ta có $v'(t) = -\\dfrac{3t}{125} + \\dfrac{3}{25} = 0 \\Leftrightarrow t = 5 \\in [0;10]$.\\\\\n\t\tTốc độ dâng lớn nhất là $v(5) = -\\dfrac{75}{250} + \\dfrac{15}{25} = 0{,}3\\text{ (m/giờ)} = 30\\text{ (cm/giờ)}$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "5b527dc5ad",
      "id6": "2D1C5-2",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "5",
      "lessonName": "Bài 5. Ứng dụng đạo hàm giải quyết vấn đề thực tiễn",
      "level": "C",
      "form": "2",
      "qtype": "SA",
      "source": "Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0102",
      "figures": [],
      "stem": "Một khung kim loại có dạng tứ diện $ABCD$ với $AB = CD = 50\\text{ cm}$, $AC = BD = 60\\text{ cm}$ và $AD = BC = 70\\text{ cm}$. Người ta chọn một điểm $M$ nằm bên trong khối tứ diện rồi hàn bốn thanh kim loại thẳng $MA, MB, MC, MD$ để gia cố khung. Tổng độ dài nhỏ nhất của bốn thanh kim loại đó là bao nhiêu xentimét (kết quả làm tròn đến hàng đơn vị)?",
      "options": [],
      "answer": "148",
      "solution": "Tứ diện gần đều $ABCD$ nội tiếp hình hộp chữ nhật kích thước $a,b,c$ có $a^2+b^2+c^2 = \\dfrac{50^2+60^2+70^2}{2} = 5500$.\\\\\n\t\tTâm $O$ của hình hộp có $R = OA = OB = OC = OD = \\dfrac{\\sqrt{5500}}{2}$.\\\\\n\t\tTương tự, $\\min(MA+MB+MC+MD) = 4R = 2\\sqrt{5500} \\approx 148{,}32 \\approx 148\\text{ cm}$.",
      "rawLatex": "\\begin{ex}%[2D1C5-2][Nguồn: Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0102]\n\tMột khung kim loại có dạng tứ diện $ABCD$ với $AB = CD = 50\\text{ cm}$, $AC = BD = 60\\text{ cm}$ và $AD = BC = 70\\text{ cm}$. Người ta chọn một điểm $M$ nằm bên trong khối tứ diện rồi hàn bốn thanh kim loại thẳng $MA, MB, MC, MD$ để gia cố khung. Tổng độ dài nhỏ nhất của bốn thanh kim loại đó là bao nhiêu xentimét (kết quả làm tròn đến hàng đơn vị)?\n\t\\shortans{148}\n\t\\loigiai{\n\t\tTứ diện gần đều $ABCD$ nội tiếp hình hộp chữ nhật kích thước $a,b,c$ có $a^2+b^2+c^2 = \\dfrac{50^2+60^2+70^2}{2} = 5500$.\\\\\n\t\tTâm $O$ của hình hộp có $R = OA = OB = OC = OD = \\dfrac{\\sqrt{5500}}{2}$.\\\\\n\t\tTương tự, $\\min(MA+MB+MC+MD) = 4R = 2\\sqrt{5500} \\approx 148{,}32 \\approx 148\\text{ cm}$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "6beae70826",
      "id6": "2H2C3-4",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "3",
      "lessonName": "Bài 8. Biểu thức tọa độ của các phép toán vectơ",
      "level": "C",
      "form": "4",
      "qtype": "SA",
      "source": "Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0102",
      "figures": [],
      "stem": "Trong không gian với hệ trục tọa độ $Oxyz$ (đơn vị trên mỗi trục là mét), mặt phẳng $(Oxy)$ là mặt nước biển, trục $Oz$ hướng thẳng đứng lên trên. Một tuyến phao quan trắc môi trường là đường thẳng $\\Delta$ nằm trên mặt nước, đi qua gốc tọa độ $O$ và điểm $Q(45;60;0)$. Một thiết bị bay không người lái (drone) xuất phát từ trạm $A(62;16;30)$ trên một hòn đảo, bay thẳng xuống lấy mẫu nước biển tại một điểm $M$ trên tuyến phao $\\Delta$, rồi bay thẳng đến điểm $B(65;145;12)$ trên boong một tàu nghiên cứu đang neo đậu để giao mẫu. Coi drone và các vị trí trên như các điểm. Quãng đường bay $AM + MB$ ngắn nhất của drone là bao nhiêu mét (kết quả làm tròn đến hàng đơn vị)?",
      "options": [],
      "answer": "136",
      "solution": "Đường thẳng $\\Delta$ qua $O$ có vectơ chỉ phương $\\vec{u} = (3;4;0)$.\\\\\n\t\tHình chiếu của $A$ lên $\\Delta$ là $H_A(30;40;0)$ (ứng với $t_A = 10$), có $d_A = AH_A = \\sqrt{32^2+(-24)^2+30^2} = 50$.\\\\\n\t\tHình chiếu của $B$ lên $\\Delta$ là $H_B(93;124;0)$ (ứng với $t_B = 31$), có $d_B = BH_B = \\sqrt{(-28)^2+21^2+12^2} = 37$.\\\\\n\t\tKhoảng cách $H_AH_B = \\sqrt{63^2 + 84^2} = 105$.\\\\\n\t\tSuy ra $\\min(AM+MB) = \\sqrt{105^2 + (50+37)^2} = \\sqrt{18594} \\approx 136{,}36 \\approx 136\\text{ m}$.",
      "rawLatex": "\\begin{ex}%[2H2C3-4][Nguồn: Đề HK1 Toán 12 2026-2027 - Sở GD&ĐT Quảng Ninh - Mã 0102]\n\tTrong không gian với hệ trục tọa độ $Oxyz$ (đơn vị trên mỗi trục là mét), mặt phẳng $(Oxy)$ là mặt nước biển, trục $Oz$ hướng thẳng đứng lên trên. Một tuyến phao quan trắc môi trường là đường thẳng $\\Delta$ nằm trên mặt nước, đi qua gốc tọa độ $O$ và điểm $Q(45;60;0)$. Một thiết bị bay không người lái (drone) xuất phát từ trạm $A(62;16;30)$ trên một hòn đảo, bay thẳng xuống lấy mẫu nước biển tại một điểm $M$ trên tuyến phao $\\Delta$, rồi bay thẳng đến điểm $B(65;145;12)$ trên boong một tàu nghiên cứu đang neo đậu để giao mẫu. Coi drone và các vị trí trên như các điểm. Quãng đường bay $AM + MB$ ngắn nhất của drone là bao nhiêu mét (kết quả làm tròn đến hàng đơn vị)?\n\t\\shortans{136}\n\t\\loigiai{\n\t\tĐường thẳng $\\Delta$ qua $O$ có vectơ chỉ phương $\\vec{u} = (3;4;0)$.\\\\\n\t\tHình chiếu của $A$ lên $\\Delta$ là $H_A(30;40;0)$ (ứng với $t_A = 10$), có $d_A = AH_A = \\sqrt{32^2+(-24)^2+30^2} = 50$.\\\\\n\t\tHình chiếu của $B$ lên $\\Delta$ là $H_B(93;124;0)$ (ứng với $t_B = 31$), có $d_B = BH_B = \\sqrt{(-28)^2+21^2+12^2} = 37$.\\\\\n\t\tKhoảng cách $H_AH_B = \\sqrt{63^2 + 84^2} = 105$.\\\\\n\t\tSuy ra $\\min(AM+MB) = \\sqrt{105^2 + (50+37)^2} = \\sqrt{18594} \\approx 136{,}36 \\approx 136\\text{ m}$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "90df94a63c",
      "id6": "2H2N2-1",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "2",
      "lessonName": "Bài 7. Hệ trục tọa độ trong không gian",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Đề HK1 Toán 12 2026-2027 - THPT Chuyên Lê Quý Đôn Đà Nẵng - Mã 124",
      "figures": [],
      "stem": "Trong không gian $Oxyz$, hình chiếu vuông góc của điểm $M(2;-3;5)$ trên mặt phẳng $(Ozx)$ có tọa độ là",
      "options": [
        {
          "label": "A",
          "text": "$(2;-3;0)$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$(2;0;5)$",
          "isTrue": true
        },
        {
          "label": "C",
          "text": "$(0;-3;5)$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$(0;-3;0)$",
          "isTrue": false
        }
      ],
      "answer": "B",
      "solution": "Hình chiếu vuông góc của điểm $M(2;-3;5)$ trên mặt phẳng $(Ozx)$ có tọa độ là $(2;0;5)$.",
      "rawLatex": "\\begin{ex}%[2H2N2-1][Nguồn: Đề HK1 Toán 12 2026-2027 - THPT Chuyên Lê Quý Đôn Đà Nẵng - Mã 124]\n\tTrong không gian $Oxyz$, hình chiếu vuông góc của điểm $M(2;-3;5)$ trên mặt phẳng $(Ozx)$ có tọa độ là\n\t\\choice\n\t{$(2;-3;0)$}\n\t{\\True $(2;0;5)$}\n\t{$(0;-3;5)$}\n\t{$(0;-3;0)$}\n\t\\loigiai{\n\t\tHình chiếu vuông góc của điểm $M(2;-3;5)$ trên mặt phẳng $(Ozx)$ có tọa độ là $(2;0;5)$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "6dbeb8b275",
      "id6": "2D1N3-1",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "3",
      "lessonName": "Bài 3. Đường tiệm cận của đồ thị hàm số",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Đề HK1 Toán 12 2026-2027 - THPT Chuyên Lê Quý Đôn Đà Nẵng - Mã 124",
      "figures": [
        "figures/fig_883041a40bca.svg"
      ],
      "stem": "Cho hàm số $y = \\dfrac{ax+b}{cx+d}$ ($c \\neq 0$, $ad-bc \\neq 0$) có bảng biến thiên như hình dưới đây:\n\t\n\t\t\n\t\n\tĐường tiệm cận ngang của đồ thị hàm số đã cho có phương trình là",
      "options": [
        {
          "label": "A",
          "text": "$x = -1$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$y = -1$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$x = 3$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$y = 3$",
          "isTrue": true
        }
      ],
      "answer": "D",
      "solution": "Từ bảng biến thiên, $\\lim\\limits_{x \\to -\\infty} y = 3$ và $\\lim\\limits_{x \\to +\\infty} y = 3$ nên đường tiệm cận ngang của đồ thị hàm số là $y = 3$.",
      "rawLatex": "\\begin{ex}%[2D1N3-1][Nguồn: Đề HK1 Toán 12 2026-2027 - THPT Chuyên Lê Quý Đôn Đà Nẵng - Mã 124]\n\tCho hàm số $y = \\dfrac{ax+b}{cx+d}$ ($c \\neq 0$, $ad-bc \\neq 0$) có bảng biến thiên như hình dưới đây:\n\t\\begin{center}\n\t\t\\begin{tikzpicture}\n\t\t\t\\tkzTabInit[nocadre=false, lgt=1.1, espcl=2.6, deltacl=0.5]\n\t\t\t{$x$/0.7, $y'$/0.7, $y$/2}\n\t\t\t{$-\\infty$, $-1$, $+\\infty$}\n\t\t\t\\tkzTabLine{,-,d,-,}\n\t\t\t\\tkzTabVar{+/$3$, -D+/$-\\infty$/$+\\infty$, -/$3$}\n\t\t\\end{tikzpicture}\n\t\\end{center}\n\tĐường tiệm cận ngang của đồ thị hàm số đã cho có phương trình là\n\t\\choice\n\t{$x = -1$}\n\t{$y = -1$}\n\t{$x = 3$}\n\t{\\True $y = 3$}\n\t\\loigiai{\n\t\tTừ bảng biến thiên, $\\lim\\limits_{x \\to -\\infty} y = 3$ và $\\lim\\limits_{x \\to +\\infty} y = 3$ nên đường tiệm cận ngang của đồ thị hàm số là $y = 3$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "a64ba309cc",
      "id6": "2H2N1-1",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "1",
      "lessonName": "Bài 6. Vectơ trong không gian",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Đề HK1 Toán 12 2026-2027 - THPT Chuyên Lê Quý Đôn Đà Nẵng - Mã 124",
      "figures": [],
      "stem": "Cho hình hộp $ABCD.A'B'C'D'$. Khẳng định nào dưới đây là đúng?",
      "options": [
        {
          "label": "A",
          "text": "$\\overrightarrow{BA} + \\overrightarrow{BC} + \\overrightarrow{BB'} = \\overrightarrow{D'B}$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$\\overrightarrow{BA} + \\overrightarrow{BC} + \\overrightarrow{BB'} = \\overrightarrow{AC'}$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$\\overrightarrow{BA} + \\overrightarrow{BC} + \\overrightarrow{BB'} = \\overrightarrow{BD'}$",
          "isTrue": true
        },
        {
          "label": "D",
          "text": "$\\overrightarrow{BA} + \\overrightarrow{BC} + \\overrightarrow{BB'} = \\overrightarrow{BC'}$",
          "isTrue": false
        }
      ],
      "answer": "C",
      "solution": "Theo quy tắc hình hộp tại đỉnh $B$, ta có $\\overrightarrow{BA} + \\overrightarrow{BC} + \\overrightarrow{BB'} = \\overrightarrow{BD'}$.",
      "rawLatex": "\\begin{ex}%[2H2N1-1][Nguồn: Đề HK1 Toán 12 2026-2027 - THPT Chuyên Lê Quý Đôn Đà Nẵng - Mã 124]\n\tCho hình hộp $ABCD.A'B'C'D'$. Khẳng định nào dưới đây là đúng?\n\t\\choice\n\t{$\\overrightarrow{BA} + \\overrightarrow{BC} + \\overrightarrow{BB'} = \\overrightarrow{D'B}$}\n\t{$\\overrightarrow{BA} + \\overrightarrow{BC} + \\overrightarrow{BB'} = \\overrightarrow{AC'}$}\n\t{\\True $\\overrightarrow{BA} + \\overrightarrow{BC} + \\overrightarrow{BB'} = \\overrightarrow{BD'}$}\n\t{$\\overrightarrow{BA} + \\overrightarrow{BC} + \\overrightarrow{BB'} = \\overrightarrow{BC'}$}\n\t\\loigiai{\n\t\tTheo quy tắc hình hộp tại đỉnh $B$, ta có $\\overrightarrow{BA} + \\overrightarrow{BC} + \\overrightarrow{BB'} = \\overrightarrow{BD'}$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "9d3529013c",
      "id6": "2D3N1-2",
      "chapter": "2D3",
      "chapterName": "Chương III",
      "lesson": "1",
      "lessonName": "Bài 9. Khoảng biến thiên và khoảng tứ phân vị",
      "level": "N",
      "form": "2",
      "qtype": "MC",
      "source": "Đề HK1 Toán 12 2026-2027 - THPT Chuyên Lê Quý Đôn Đà Nẵng - Mã 124",
      "figures": [],
      "stem": "Khối lượng (đơn vị: gam) của $50$ quả cam thu hoạch tại một nông trại được thống kê trong bảng tần số ghép nhóm sau:\n\t\n\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tKhối lượng (gam) & $[150;170)$ & $[170;190)$ & $[190;210)$ & $[210;230)$ & $[230;250)$ \\\\\n\t\t\t\\hline\n\t\t\tSố quả cam & $5$ & $9$ & $13$ & $17$ & $6$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\n\tNhóm chứa tứ phân vị thứ nhất của mẫu số liệu ghép nhóm trên là",
      "options": [
        {
          "label": "A",
          "text": "$[170;190)$",
          "isTrue": true
        },
        {
          "label": "B",
          "text": "$[190;210)$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$[150;170)$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$[210;230)$",
          "isTrue": false
        }
      ],
      "answer": "A",
      "solution": "Cỡ mẫu $n = 50$, ta có $\\dfrac{n}{4} = 12{,}5$. Tần số tích lũy của hai nhóm đầu lần lượt là $5$ và $14$.\\\\\n\t\tVì $5 < 12{,}5 \\le 14$ nên nhóm chứa tứ phân vị thứ nhất là $[170;190)$.",
      "rawLatex": "\\begin{ex}%[2D3N1-2][Nguồn: Đề HK1 Toán 12 2026-2027 - THPT Chuyên Lê Quý Đôn Đà Nẵng - Mã 124]\n\tKhối lượng (đơn vị: gam) của $50$ quả cam thu hoạch tại một nông trại được thống kê trong bảng tần số ghép nhóm sau:\n\t\\begin{center}\n\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tKhối lượng (gam) & $[150;170)$ & $[170;190)$ & $[190;210)$ & $[210;230)$ & $[230;250)$ \\\\\n\t\t\t\\hline\n\t\t\tSố quả cam & $5$ & $9$ & $13$ & $17$ & $6$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\\end{center}\n\tNhóm chứa tứ phân vị thứ nhất của mẫu số liệu ghép nhóm trên là\n\t\\choice\n\t{\\True $[170;190)$}\n\t{$[190;210)$}\n\t{$[150;170)$}\n\t{$[210;230)$}\n\t\\loigiai{\n\t\tCỡ mẫu $n = 50$, ta có $\\dfrac{n}{4} = 12{,}5$. Tần số tích lũy của hai nhóm đầu lần lượt là $5$ và $14$.\\\\\n\t\tVì $5 < 12{,}5 \\le 14$ nên nhóm chứa tứ phân vị thứ nhất là $[170;190)$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "7b05409277",
      "id6": "2H2H3-3",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "3",
      "lessonName": "Bài 8. Biểu thức tọa độ của các phép toán vectơ",
      "level": "H",
      "form": "3",
      "qtype": "MC",
      "source": "Đề HK1 Toán 12 2026-2027 - THPT Chuyên Lê Quý Đôn Đà Nẵng - Mã 124",
      "figures": [],
      "stem": "Trong không gian $Oxyz$, cho ba điểm $A(1;2;-1)$, $B(3;1;1)$ và $C(-2;6;-1)$. Côsin của góc giữa hai vectơ $\\overrightarrow{AB}$ và $\\overrightarrow{AC}$ bằng",
      "options": [
        {
          "label": "A",
          "text": "$-\\dfrac{2}{45}$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$\\dfrac{2}{3}$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$-\\dfrac{2}{15}$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$-\\dfrac{2}{3}$",
          "isTrue": true
        }
      ],
      "answer": "D",
      "solution": "Ta có $\\overrightarrow{AB} = (2;-1;2)$, $\\overrightarrow{AC} = (-3;4;0)$, $|\\overrightarrow{AB}| = 3$, $|\\overrightarrow{AC}| = 5$.\\\\\n\t\tSuy ra $\\cos(\\overrightarrow{AB}, \\overrightarrow{AC}) = \\dfrac{\\overrightarrow{AB}\\cdot\\overrightarrow{AC}}{|\\overrightarrow{AB}|\\cdot|\\overrightarrow{AC}|} = \\dfrac{2\\cdot(-3) + (-1)\\cdot 4 + 2\\cdot 0}{3\\cdot 5} = -\\dfrac{2}{3}$.",
      "rawLatex": "\\begin{ex}%[2H2H3-3][Nguồn: Đề HK1 Toán 12 2026-2027 - THPT Chuyên Lê Quý Đôn Đà Nẵng - Mã 124]\n\tTrong không gian $Oxyz$, cho ba điểm $A(1;2;-1)$, $B(3;1;1)$ và $C(-2;6;-1)$. Côsin của góc giữa hai vectơ $\\overrightarrow{AB}$ và $\\overrightarrow{AC}$ bằng\n\t\\choice\n\t{$-\\dfrac{2}{45}$}\n\t{$\\dfrac{2}{3}$}\n\t{$-\\dfrac{2}{15}$}\n\t{\\True $-\\dfrac{2}{3}$}\n\t\\loigiai{\n\t\tTa có $\\overrightarrow{AB} = (2;-1;2)$, $\\overrightarrow{AC} = (-3;4;0)$, $|\\overrightarrow{AB}| = 3$, $|\\overrightarrow{AC}| = 5$.\\\\\n\t\tSuy ra $\\cos(\\overrightarrow{AB}, \\overrightarrow{AC}) = \\dfrac{\\overrightarrow{AB}\\cdot\\overrightarrow{AC}}{|\\overrightarrow{AB}|\\cdot|\\overrightarrow{AC}|} = \\dfrac{2\\cdot(-3) + (-1)\\cdot 4 + 2\\cdot 0}{3\\cdot 5} = -\\dfrac{2}{3}$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "8e1f87a6d3",
      "id6": "2D1N2-2",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "2",
      "lessonName": "Bài 2. Giá trị lớn nhất và giá trị nhỏ nhất của hàm số",
      "level": "N",
      "form": "2",
      "qtype": "MC",
      "source": "Đề HK1 Toán 12 2026-2027 - THPT Chuyên Lê Quý Đôn Đà Nẵng - Mã 124",
      "figures": [
        "figures/fig_8e5ea296ab13.svg"
      ],
      "stem": "Cho hàm số $y=f(x)$ liên tục trên đoạn $[-2;3]$ và có đồ thị như hình vẽ bên. Giá trị lớn nhất và giá trị nhỏ nhất của hàm số đã cho trên đoạn $[-2;3]$ lần lượt là",
      "options": [
        {
          "label": "A",
          "text": "$4$ và $-3$",
          "isTrue": true
        },
        {
          "label": "B",
          "text": "$4$ và $-1$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$3$ và $1$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$2$ và $-3$",
          "isTrue": false
        }
      ],
      "answer": "A",
      "solution": "Từ đồ thị trên đoạn $[-2;3]$, ta có $\\max\\limits_{[-2;3]} f(x) = f(3) = 4$ và $\\min\\limits_{[-2;3]} f(x) = f(1) = -3$.",
      "rawLatex": "\\begin{ex}%[2D1N2-2][Nguồn: Đề HK1 Toán 12 2026-2027 - THPT Chuyên Lê Quý Đôn Đà Nẵng - Mã 124]\n\t\\immini{\n\t\tCho hàm số $y=f(x)$ liên tục trên đoạn $[-2;3]$ và có đồ thị như hình vẽ bên. Giá trị lớn nhất và giá trị nhỏ nhất của hàm số đã cho trên đoạn $[-2;3]$ lần lượt là\n\t\t\\choice\n\t\t{\\True $4$ và $-3$}\n\t\t{$4$ và $-1$}\n\t\t{$3$ và $1$}\n\t\t{$2$ và $-3$}\n\t}{\n\t\t\\begin{tikzpicture}[xscale=0.68, yscale=0.48, >=stealth, font=\\footnotesize]\n\t\t\t\\draw[->] (-2.7,0) -- (3.8,0) node[below]{$x$};\n\t\t\t\\draw[->] (0,-3.6) -- (0,4.8) node[left]{$y$};\n\t\t\t\\node[above right] at (0,0) {$O$};\n\t\t\t\\draw[thick] plot[smooth, tension=0.65] coordinates {(-2,0) (-1,2) (0,-1) (1,-3) (2.2,-0.5) (3,4)};\n\t\t\t\\draw[dashed] (-1,0) node[below left]{$-1$} -- (-1,2) -- (0,2) node[right]{$2$};\n\t\t\t\\draw[dashed] (1,0) node[above]{$1$} -- (1,-3) -- (0,-3) node[left]{$-3$};\n\t\t\t\\draw[dashed] (3,0) node[below]{$3$} -- (3,4) -- (0,4) node[left]{$4$};\n\t\t\t\\node[above left] at (-2,0) {$-2$};\n\t\t\t\\node[below left] at (0,-1) {$-1$};\n\t\t\t\\fill (-2,0) circle (1.8pt) (3,4) circle (1.8pt);\n\t\t\\end{tikzpicture}\n\t}\n\t\\loigiai{\n\t\tTừ đồ thị trên đoạn $[-2;3]$, ta có $\\max\\limits_{[-2;3]} f(x) = f(3) = 4$ và $\\min\\limits_{[-2;3]} f(x) = f(1) = -3$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "918121eb6f",
      "id6": "2D1H2-1",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "2",
      "lessonName": "Bài 2. Giá trị lớn nhất và giá trị nhỏ nhất của hàm số",
      "level": "H",
      "form": "1",
      "qtype": "MC",
      "source": "Đề HK1 Toán 12 2026-2027 - THPT Chuyên Lê Quý Đôn Đà Nẵng - Mã 124",
      "figures": [],
      "stem": "Giá trị lớn nhất của hàm số $y = x^3 - 12x + 7$ trên đoạn $[0;3]$ bằng",
      "options": [
        {
          "label": "A",
          "text": "$-9$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$7$",
          "isTrue": true
        },
        {
          "label": "C",
          "text": "$23$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$-2$",
          "isTrue": false
        }
      ],
      "answer": "B",
      "solution": "Ta có $y' = 3x^2 - 12 = 0 \\Leftrightarrow x = 2 \\in [0;3]$ hoặc $x = -2 \\notin [0;3]$.\\\\\n\t\tTính $y(0) = 7$, $y(2) = -9$, $y(3) = -2$. Vậy $\\max\\limits_{[0;3]} y = y(0) = 7$.",
      "rawLatex": "\\begin{ex}%[2D1H2-1][Nguồn: Đề HK1 Toán 12 2026-2027 - THPT Chuyên Lê Quý Đôn Đà Nẵng - Mã 124]\n\tGiá trị lớn nhất của hàm số $y = x^3 - 12x + 7$ trên đoạn $[0;3]$ bằng\n\t\\choice\n\t{$-9$}\n\t{\\True $7$}\n\t{$23$}\n\t{$-2$}\n\t\\loigiai{\n\t\tTa có $y' = 3x^2 - 12 = 0 \\Leftrightarrow x = 2 \\in [0;3]$ hoặc $x = -2 \\notin [0;3]$.\\\\\n\t\tTính $y(0) = 7$, $y(2) = -9$, $y(3) = -2$. Vậy $\\max\\limits_{[0;3]} y = y(0) = 7$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "393de2297b",
      "id6": "2D3N1-1",
      "chapter": "2D3",
      "chapterName": "Chương III",
      "lesson": "1",
      "lessonName": "Bài 9. Khoảng biến thiên và khoảng tứ phân vị",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Đề HK1 Toán 12 2026-2027 - THPT Chuyên Lê Quý Đôn Đà Nẵng - Mã 124",
      "figures": [],
      "stem": "Thời gian tự học môn Toán trong một tuần (đơn vị: giờ) của $40$ học sinh lớp $12\\text{A}$ được thống kê trong bảng sau:\n\t\n\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tThời gian (giờ) & $[2;4)$ & $[4;6)$ & $[6;8)$ & $[8;10)$ & $[10;12)$ \\\\\n\t\t\t\\hline\n\t\t\tSố học sinh & $5$ & $11$ & $14$ & $7$ & $3$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\n\tKhoảng biến thiên của mẫu số liệu ghép nhóm trên bằng",
      "options": [
        {
          "label": "A",
          "text": "$2$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$8$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$10$",
          "isTrue": true
        },
        {
          "label": "D",
          "text": "$11$",
          "isTrue": false
        }
      ],
      "answer": "C",
      "solution": "Khoảng biến thiên của mẫu số liệu ghép nhóm là $R = 12 - 2 = 10$.",
      "rawLatex": "\\begin{ex}%[2D3N1-1][Nguồn: Đề HK1 Toán 12 2026-2027 - THPT Chuyên Lê Quý Đôn Đà Nẵng - Mã 124]\n\tThời gian tự học môn Toán trong một tuần (đơn vị: giờ) của $40$ học sinh lớp $12\\text{A}$ được thống kê trong bảng sau:\n\t\\begin{center}\n\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tThời gian (giờ) & $[2;4)$ & $[4;6)$ & $[6;8)$ & $[8;10)$ & $[10;12)$ \\\\\n\t\t\t\\hline\n\t\t\tSố học sinh & $5$ & $11$ & $14$ & $7$ & $3$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\\end{center}\n\tKhoảng biến thiên của mẫu số liệu ghép nhóm trên bằng\n\t\\choice\n\t{$2$}\n\t{$8$}\n\t{\\True $10$}\n\t{$11$}\n\t\\loigiai{\n\t\tKhoảng biến thiên của mẫu số liệu ghép nhóm là $R = 12 - 2 = 10$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "65c4f065bf",
      "id6": "2H2N2-2",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "2",
      "lessonName": "Bài 7. Hệ trục tọa độ trong không gian",
      "level": "N",
      "form": "2",
      "qtype": "MC",
      "source": "Đề HK1 Toán 12 2026-2027 - THPT Chuyên Lê Quý Đôn Đà Nẵng - Mã 124",
      "figures": [],
      "stem": "Trong không gian $Oxyz$, cho tam giác $ABC$ có $A(2;-5;5)$, $B(4;1;-2)$ và $C(-3;-2;6)$. Tọa độ trọng tâm $G$ của tam giác $ABC$ là",
      "options": [
        {
          "label": "A",
          "text": "$\\left(\\dfrac{3}{2}; -3; \\dfrac{9}{2}\\right)$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$(1;2;3)$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$(3;-6;9)$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$(1;-2;3)$",
          "isTrue": true
        }
      ],
      "answer": "D",
      "solution": "Tọa độ trọng tâm $G\\left(\\dfrac{2+4-3}{3}; \\dfrac{-5+1-2}{3}; \\dfrac{5-2+6}{3}\\right)$, tức là $G(1;-2;3)$.",
      "rawLatex": "\\begin{ex}%[2H2N2-2][Nguồn: Đề HK1 Toán 12 2026-2027 - THPT Chuyên Lê Quý Đôn Đà Nẵng - Mã 124]\n\tTrong không gian $Oxyz$, cho tam giác $ABC$ có $A(2;-5;5)$, $B(4;1;-2)$ và $C(-3;-2;6)$. Tọa độ trọng tâm $G$ của tam giác $ABC$ là\n\t\\choice\n\t{$\\left(\\dfrac{3}{2}; -3; \\dfrac{9}{2}\\right)$}\n\t{$(1;2;3)$}\n\t{$(3;-6;9)$}\n\t{\\True $(1;-2;3)$}\n\t\\loigiai{\n\t\tTọa độ trọng tâm $G\\left(\\dfrac{2+4-3}{3}; \\dfrac{-5+1-2}{3}; \\dfrac{5-2+6}{3}\\right)$, tức là $G(1;-2;3)$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "abcac01cd6",
      "id6": "2D1N3-2",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "3",
      "lessonName": "Bài 3. Đường tiệm cận của đồ thị hàm số",
      "level": "N",
      "form": "2",
      "qtype": "MC",
      "source": "Đề HK1 Toán 12 2026-2027 - THPT Chuyên Lê Quý Đôn Đà Nẵng - Mã 124",
      "figures": [
        "figures/fig_6456fcd1a722.svg"
      ],
      "stem": "Cho hàm số $y = \\dfrac{ax+b}{cx+d}$ ($c \\neq 0$, $ad-bc \\neq 0$) có đồ thị như hình vẽ bên. Đường tiệm cận đứng và đường tiệm cận ngang của đồ thị hàm số đã cho lần lượt có phương trình là",
      "options": [
        {
          "label": "A",
          "text": "$x = -2$ và $y = 1$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$x = 2$ và $y = -1$",
          "isTrue": true
        },
        {
          "label": "C",
          "text": "$x = -1$ và $y = 2$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$y = 2$ và $x = -1$",
          "isTrue": false
        }
      ],
      "answer": "B",
      "solution": "Từ đồ thị, đường tiệm cận đứng là $x = 2$ và đường tiệm cận ngang là $y = -1$.",
      "rawLatex": "\\begin{ex}%[2D1N3-2][Nguồn: Đề HK1 Toán 12 2026-2027 - THPT Chuyên Lê Quý Đôn Đà Nẵng - Mã 124]\n\t\\immini{\n\t\tCho hàm số $y = \\dfrac{ax+b}{cx+d}$ ($c \\neq 0$, $ad-bc \\neq 0$) có đồ thị như hình vẽ bên. Đường tiệm cận đứng và đường tiệm cận ngang của đồ thị hàm số đã cho lần lượt có phương trình là\n\t\t\\choice\n\t\t{$x = -2$ và $y = 1$}\n\t\t{\\True $x = 2$ và $y = -1$}\n\t\t{$x = -1$ và $y = 2$}\n\t\t{$y = 2$ và $x = -1$}\n\t}{\n\t\t\\begin{tikzpicture}[scale=0.58, >=stealth, font=\\footnotesize]\n\t\t\t\\draw[->] (-1.8,0) -- (5.0,0) node[below]{$x$};\n\t\t\t\\draw[->] (0,-3.5) -- (0,2.6) node[left]{$y$};\n\t\t\t\\node[above left] at (0,0) {$O$};\n\t\t\t\\draw[dashed] (2,-3.4) -- (2,2.5);\n\t\t\t\\draw[dashed] (-1.7,-1) -- (4.8,-1);\n\t\t\t\\node[below right] at (2,0) {$2$};\n\t\t\t\\node[above] at (1,0) {$1$};\n\t\t\t\\node[below left] at (0,-1) {$-1$};\n\t\t\t\\draw[thick, smooth, samples=80, domain=-1.6:1.72] plot (\\x, {(-\\x + 1)/(\\x - 2)});\n\t\t\t\\draw[thick, smooth, samples=80, domain=2.42:4.7] plot (\\x, {(-\\x + 1)/(\\x - 2)});\n\t\t\\end{tikzpicture}\n\t}\n\t\\loigiai{\n\t\tTừ đồ thị, đường tiệm cận đứng là $x = 2$ và đường tiệm cận ngang là $y = -1$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "471a4e94f5",
      "id6": "2H2N2-1",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "2",
      "lessonName": "Bài 7. Hệ trục tọa độ trong không gian",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Đề HK1 Toán 12 2026-2027 - THPT Chuyên Lê Quý Đôn Đà Nẵng - Mã 124",
      "figures": [],
      "stem": "Trong không gian $Oxyz$, cho vectơ $\\vec{u} = 3\\vec{i} - 5\\vec{k}$. Tọa độ của vectơ $\\vec{u}$ là",
      "options": [
        {
          "label": "A",
          "text": "$(3;0;-5)$",
          "isTrue": true
        },
        {
          "label": "B",
          "text": "$(0;3;-5)$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$(3;-5;0)$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$(3;0;5)$",
          "isTrue": false
        }
      ],
      "answer": "A",
      "solution": "Ta có $\\vec{u} = 3\\vec{i} + 0\\vec{j} - 5\\vec{k}$ nên $\\vec{u} = (3;0;-5)$.",
      "rawLatex": "\\begin{ex}%[2H2N2-1][Nguồn: Đề HK1 Toán 12 2026-2027 - THPT Chuyên Lê Quý Đôn Đà Nẵng - Mã 124]\n\tTrong không gian $Oxyz$, cho vectơ $\\vec{u} = 3\\vec{i} - 5\\vec{k}$. Tọa độ của vectơ $\\vec{u}$ là\n\t\\choice\n\t{\\True $(3;0;-5)$}\n\t{$(0;3;-5)$}\n\t{$(3;-5;0)$}\n\t{$(3;0;5)$}\n\t\\loigiai{\n\t\tTa có $\\vec{u} = 3\\vec{i} + 0\\vec{j} - 5\\vec{k}$ nên $\\vec{u} = (3;0;-5)$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "49c698aede",
      "id6": "2D1N1-3",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "1",
      "lessonName": "Bài 1. Tính đơn điệu và cực trị của hàm số",
      "level": "N",
      "form": "3",
      "qtype": "MC",
      "source": "Đề HK1 Toán 12 2026-2027 - THPT Chuyên Lê Quý Đôn Đà Nẵng - Mã 124",
      "figures": [
        "figures/fig_f7ca693db76f.svg"
      ],
      "stem": "Cho hàm số $y=f(x)$ liên tục trên $\\mathbb{R}$ và có bảng biến thiên như sau:\n\t\n\t\t\n\t\n\tKhẳng định nào dưới đây là đúng?",
      "options": [
        {
          "label": "A",
          "text": "Hàm số đạt cực đại tại $x = 4$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "Hàm số nghịch biến trên khoảng $(-\\infty;-2)$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "Hàm số đạt cực tiểu tại $x = 1$",
          "isTrue": true
        },
        {
          "label": "D",
          "text": "Hàm số đồng biến trên khoảng $(-2;1)$",
          "isTrue": false
        }
      ],
      "answer": "C",
      "solution": "Từ bảng biến thiên, $f'(x)$ đổi dấu từ âm sang dương khi $x$ đi qua $1$ nên hàm số đạt cực tiểu tại $x = 1$.",
      "rawLatex": "\\begin{ex}%[2D1N1-3][Nguồn: Đề HK1 Toán 12 2026-2027 - THPT Chuyên Lê Quý Đôn Đà Nẵng - Mã 124]\n\tCho hàm số $y=f(x)$ liên tục trên $\\mathbb{R}$ và có bảng biến thiên như sau:\n\t\\begin{center}\n\t\t\\begin{tikzpicture}\n\t\t\t\\tkzTabInit[nocadre=false, lgt=1.1, espcl=2.3, deltacl=0.5]\n\t\t\t{$x$/0.7, $f'(x)$/0.7, $f(x)$/2}\n\t\t\t{$-\\infty$, $-2$, $1$, $+\\infty$}\n\t\t\t\\tkzTabLine{,+,0,-,0,+,}\n\t\t\t\\tkzTabVar{-/$-\\infty$, +/$4$, -/$-3$, +/$+\\infty$}\n\t\t\\end{tikzpicture}\n\t\\end{center}\n\tKhẳng định nào dưới đây là đúng?\n\t\\choice\n\t{Hàm số đạt cực đại tại $x = 4$}\n\t{Hàm số nghịch biến trên khoảng $(-\\infty;-2)$}\n\t{\\True Hàm số đạt cực tiểu tại $x = 1$}\n\t{Hàm số đồng biến trên khoảng $(-2;1)$}\n\t\\loigiai{\n\t\tTừ bảng biến thiên, $f'(x)$ đổi dấu từ âm sang dương khi $x$ đi qua $1$ nên hàm số đạt cực tiểu tại $x = 1$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "c618fd3845",
      "id6": "2H2V3-4",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "3",
      "lessonName": "Bài 8. Biểu thức tọa độ của các phép toán vectơ",
      "level": "V",
      "form": "4",
      "qtype": "TF",
      "source": "Đề HK1 Toán 12 2026-2027 - THPT Chuyên Lê Quý Đôn Đà Nẵng - Mã 124",
      "figures": [],
      "stem": "Một sân khấu biểu diễn trong nhà có dạng hình hộp chữ nhật với chiều rộng $12\\text{ m}$, chiều sâu $16\\text{ m}$ và chiều cao $10\\text{ m}$. Chọn hệ trục tọa độ $Oxyz$ (đơn vị trên mỗi trục là mét) sao cho gốc $O$ trùng với một góc dưới của sân khấu, mặt sàn sân khấu nằm trên mặt phẳng $(Oxy)$, hai cạnh đáy ứng với chiều rộng $12\\text{ m}$ và chiều sâu $16\\text{ m}$ lần lượt nằm trên các tia $Ox, Oy$, tia $Oz$ hướng thẳng đứng lên trên và trần sân khấu cách mặt sàn $10\\text{ m}$. Một khung đèn chiếu sáng có trọng tâm tại điểm $S(6;8;6)$ được treo cố định bởi hệ thống dây cáp, trong đó có hai đoạn dây cáp căng nối từ $S$ tới các điểm neo $A(8;12;10)$ và $B(2;1;10)$ trên trần sân khấu.",
      "options": [
        {
          "label": "a",
          "text": "Góc $\\widehat{ASB}$ tạo bởi hai đoạn dây cáp $SA$ và $SB$ là một góc nhọn",
          "isTrue": false
        },
        {
          "label": "b",
          "text": "Hình chiếu vuông góc của điểm treo $S$ lên mặt phẳng $(Oxy)$ có tọa độ là $(6;8;0)$",
          "isTrue": true
        },
        {
          "label": "c",
          "text": "Tổng chiều dài hai đoạn dây cáp $SA$ và $SB$ bằng $15\\text{ m}$",
          "isTrue": true
        },
        {
          "label": "d",
          "text": "Khi điều chỉnh khung đèn di chuyển dọc theo phương thẳng đứng đến vị trí $S'(6;8;z)$ ($0 < z < 10$) sao cho hai đoạn dây cáp $S'A$ và $S'B$ vuông góc với nhau, tổng chiều dài hai đoạn dây cáp $S'A$ và $S'B$ khi đó lớn hơn $18\\text{ m}$",
          "isTrue": false
        }
      ],
      "answer": "SĐĐS",
      "solution": "Ta có $\\overrightarrow{SA} = (2;4;4)$, $\\overrightarrow{SB} = (-4;-7;4)$, $SA = \\sqrt{2^2+4^2+4^2} = 6$, $SB = \\sqrt{(-4)^2+(-7)^2+4^2} = 9$.\n\t\t\\begin{itemchoice}\n\t\t\t\\itemch Sai. $\\overrightarrow{SA}\\cdot\\overrightarrow{SB} = 2\\cdot(-4) + 4\\cdot(-7) + 4\\cdot 4 = -20 < 0$ nên $\\widehat{ASB}$ là góc tù.\n\t\t\t\\itemch Đúng. Hình chiếu vuông góc của $S(6;8;6)$ trên $(Oxy)$ là $(6;8;0)$.\n\t\t\t\\itemch Đúng. $SA + SB = 6 + 9 = 15\\text{ m}$.\n\t\t\t\\itemch Sai. $\\overrightarrow{S'A} = (2;4;10-z)$, $\\overrightarrow{S'B} = (-4;-7;10-z)$.\\\\\n\t\t\t$S'A \\perp S'B \\Leftrightarrow -8 - 28 + (10-z)^2 = 0 \\Leftrightarrow (10-z)^2 = 36 \\Rightarrow z = 4$ (vì $0 < z < 10$).\\\\\n\t\t\tKhi đó $S'A + S'B = \\sqrt{2^2+4^2+6^2} + \\sqrt{(-4)^2+(-7)^2+6^2} = 2\\sqrt{14} + \\sqrt{101} \\approx 17{,}53 < 18\\text{ m}$.\n\t\t\\end{itemchoice}",
      "rawLatex": "\\begin{ex}%[2H2V3-4][Nguồn: Đề HK1 Toán 12 2026-2027 - THPT Chuyên Lê Quý Đôn Đà Nẵng - Mã 124]\n\tMột sân khấu biểu diễn trong nhà có dạng hình hộp chữ nhật với chiều rộng $12\\text{ m}$, chiều sâu $16\\text{ m}$ và chiều cao $10\\text{ m}$. Chọn hệ trục tọa độ $Oxyz$ (đơn vị trên mỗi trục là mét) sao cho gốc $O$ trùng với một góc dưới của sân khấu, mặt sàn sân khấu nằm trên mặt phẳng $(Oxy)$, hai cạnh đáy ứng với chiều rộng $12\\text{ m}$ và chiều sâu $16\\text{ m}$ lần lượt nằm trên các tia $Ox, Oy$, tia $Oz$ hướng thẳng đứng lên trên và trần sân khấu cách mặt sàn $10\\text{ m}$. Một khung đèn chiếu sáng có trọng tâm tại điểm $S(6;8;6)$ được treo cố định bởi hệ thống dây cáp, trong đó có hai đoạn dây cáp căng nối từ $S$ tới các điểm neo $A(8;12;10)$ và $B(2;1;10)$ trên trần sân khấu.\n\t\\choiceTF\n\t{Góc $\\widehat{ASB}$ tạo bởi hai đoạn dây cáp $SA$ và $SB$ là một góc nhọn}\n\t{\\True Hình chiếu vuông góc của điểm treo $S$ lên mặt phẳng $(Oxy)$ có tọa độ là $(6;8;0)$}\n\t{\\True Tổng chiều dài hai đoạn dây cáp $SA$ và $SB$ bằng $15\\text{ m}$}\n\t{Khi điều chỉnh khung đèn di chuyển dọc theo phương thẳng đứng đến vị trí $S'(6;8;z)$ ($0 < z < 10$) sao cho hai đoạn dây cáp $S'A$ và $S'B$ vuông góc với nhau, tổng chiều dài hai đoạn dây cáp $S'A$ và $S'B$ khi đó lớn hơn $18\\text{ m}$}\n\t\\loigiai{\n\t\tTa có $\\overrightarrow{SA} = (2;4;4)$, $\\overrightarrow{SB} = (-4;-7;4)$, $SA = \\sqrt{2^2+4^2+4^2} = 6$, $SB = \\sqrt{(-4)^2+(-7)^2+4^2} = 9$.\n\t\t\\begin{itemchoice}\n\t\t\t\\itemch Sai. $\\overrightarrow{SA}\\cdot\\overrightarrow{SB} = 2\\cdot(-4) + 4\\cdot(-7) + 4\\cdot 4 = -20 < 0$ nên $\\widehat{ASB}$ là góc tù.\n\t\t\t\\itemch Đúng. Hình chiếu vuông góc của $S(6;8;6)$ trên $(Oxy)$ là $(6;8;0)$.\n\t\t\t\\itemch Đúng. $SA + SB = 6 + 9 = 15\\text{ m}$.\n\t\t\t\\itemch Sai. $\\overrightarrow{S'A} = (2;4;10-z)$, $\\overrightarrow{S'B} = (-4;-7;10-z)$.\\\\\n\t\t\t$S'A \\perp S'B \\Leftrightarrow -8 - 28 + (10-z)^2 = 0 \\Leftrightarrow (10-z)^2 = 36 \\Rightarrow z = 4$ (vì $0 < z < 10$).\\\\\n\t\t\tKhi đó $S'A + S'B = \\sqrt{2^2+4^2+6^2} + \\sqrt{(-4)^2+(-7)^2+6^2} = 2\\sqrt{14} + \\sqrt{101} \\approx 17{,}53 < 18\\text{ m}$.\n\t\t\\end{itemchoice}\n\t}\n\\end{ex}"
    },
    {
      "uid": "68c0ec5e16",
      "id6": "2D1V4-3",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "4",
      "lessonName": "Bài 4. Khảo sát sự biến thiên và vẽ đồ thị của hàm số",
      "level": "V",
      "form": "3",
      "qtype": "TF",
      "source": "Đề HK1 Toán 12 2026-2027 - THPT Chuyên Lê Quý Đôn Đà Nẵng - Mã 124",
      "figures": [
        "figures/fig_cb431a889e9a.svg"
      ],
      "stem": "Cho hàm số $y = f(x) = \\dfrac{x^2+2x+4}{x}$ có đồ thị $(C)$ như hình vẽ bên. Trong một mô hình kinh tế, khi cơ sở sản xuất $x$ trăm sản phẩm mỗi tháng ($x > 0$) thì tổng chi phí sản xuất là $C(x) = x^2 + 2x + 4$ (triệu đồng); khi đó $f(x) = \\dfrac{C(x)}{x}$ là chi phí trung bình (đơn vị: triệu đồng/trăm sản phẩm) để sản xuất mỗi trăm sản phẩm.",
      "options": [
        {
          "label": "a",
          "text": "Tâm đối xứng của đồ thị $(C)$ là điểm $I(0;-2)$",
          "isTrue": false
        },
        {
          "label": "b",
          "text": "Đồ thị $(C)$ có đường tiệm cận đứng là $x = 0$ và đường tiệm cận xiên là $y = x + 2$",
          "isTrue": true
        },
        {
          "label": "c",
          "text": "Đường thẳng $y = m$ cắt đồ thị $(C)$ tại hai điểm phân biệt khi và chỉ khi $m \\in (-\\infty;-2) \\cup (6;+\\infty)$",
          "isTrue": true
        },
        {
          "label": "d",
          "text": "Nếu mỗi tháng cơ sở sản xuất từ $300$ đến $600$ sản phẩm ($3 \\le x \\le 6$) thì chi phí trung bình nhỏ nhất để sản xuất mỗi trăm sản phẩm là $6$ triệu đồng",
          "isTrue": false
        }
      ],
      "answer": "SĐĐS",
      "solution": "Ta có $f(x) = x + 2 + \\dfrac{4}{x}$ ($x \\neq 0$).\n\t\t\\begin{itemchoice}\n\t\t\t\\itemch Sai. Tâm đối xứng là giao điểm của tiệm cận đứng $x = 0$ và tiệm cận xiên $y = x + 2$, tức $I(0;2)$.\n\t\t\t\\itemch Đúng. Đồ thị $(C)$ có tiệm cận đứng $x = 0$ và tiệm cận xiên $y = x + 2$.\n\t\t\t\\itemch Đúng. $f'(x) = 1 - \\dfrac{4}{x^2} = 0 \\Leftrightarrow x = \\pm 2$; $f(-2) = -2$, $f(2) = 6$. Từ đồ thị, $y = m$ cắt $(C)$ tại hai điểm phân biệt khi $m < -2$ hoặc $m > 6$.\n\t\t\t\\itemch Sai. Trên $[3;6]$, $f'(x) > 0$ nên $f(x)$ đồng biến; suy ra $\\min\\limits_{[3;6]} f(x) = f(3) = 3 + 2 + \\dfrac{4}{3} = \\dfrac{19}{3} \\approx 6{,}33$ triệu đồng $\\neq 6$.\n\t\t\\end{itemchoice}",
      "rawLatex": "\\begin{ex}%[2D1V4-3][Nguồn: Đề HK1 Toán 12 2026-2027 - THPT Chuyên Lê Quý Đôn Đà Nẵng - Mã 124]\n\t\\immini{\n\t\tCho hàm số $y = f(x) = \\dfrac{x^2+2x+4}{x}$ có đồ thị $(C)$ như hình vẽ bên. Trong một mô hình kinh tế, khi cơ sở sản xuất $x$ trăm sản phẩm mỗi tháng ($x > 0$) thì tổng chi phí sản xuất là $C(x) = x^2 + 2x + 4$ (triệu đồng); khi đó $f(x) = \\dfrac{C(x)}{x}$ là chi phí trung bình (đơn vị: triệu đồng/trăm sản phẩm) để sản xuất mỗi trăm sản phẩm.\n\t}{\n\t\t\\begin{tikzpicture}[xscale=0.38, yscale=0.28, >=stealth, font=\\footnotesize]\n\t\t\t\\draw[->] (-5.5,0) -- (6.2,0) node[below]{$x$};\n\t\t\t\\draw[->] (0,-6.5) -- (0,10.5) node[left]{$y$};\n\t\t\t\\node[below right] at (0,0) {$O$};\n\t\t\t\\draw[dashed] (-5.2,-3.2) -- (5.8,7.8);\n\t\t\t\\draw[dashed] (2,0) node[below]{$2$} -- (2,6) -- (0,6) node[left]{$6$};\n\t\t\t\\draw[dashed] (-2,0) node[above]{$-2$} -- (-2,-2) -- (0,-2) node[right]{$-2$};\n\t\t\t\\node[above left] at (0,2) {$2$};\n\t\t\t\\draw[thick, smooth, samples=80, domain=-5.2:-0.48] plot (\\x, {(\\x) + 2 + 4/(\\x)});\n\t\t\t\\draw[thick, smooth, samples=80, domain=0.52:5.8] plot (\\x, {(\\x) + 2 + 4/(\\x)});\n\t\t\\end{tikzpicture}\n\t}\n\t\\choiceTF\n\t{Tâm đối xứng của đồ thị $(C)$ là điểm $I(0;-2)$}\n\t{\\True Đồ thị $(C)$ có đường tiệm cận đứng là $x = 0$ và đường tiệm cận xiên là $y = x + 2$}\n\t{\\True Đường thẳng $y = m$ cắt đồ thị $(C)$ tại hai điểm phân biệt khi và chỉ khi $m \\in (-\\infty;-2) \\cup (6;+\\infty)$}\n\t{Nếu mỗi tháng cơ sở sản xuất từ $300$ đến $600$ sản phẩm ($3 \\le x \\le 6$) thì chi phí trung bình nhỏ nhất để sản xuất mỗi trăm sản phẩm là $6$ triệu đồng}\n\t\\loigiai{\n\t\tTa có $f(x) = x + 2 + \\dfrac{4}{x}$ ($x \\neq 0$).\n\t\t\\begin{itemchoice}\n\t\t\t\\itemch Sai. Tâm đối xứng là giao điểm của tiệm cận đứng $x = 0$ và tiệm cận xiên $y = x + 2$, tức $I(0;2)$.\n\t\t\t\\itemch Đúng. Đồ thị $(C)$ có tiệm cận đứng $x = 0$ và tiệm cận xiên $y = x + 2$.\n\t\t\t\\itemch Đúng. $f'(x) = 1 - \\dfrac{4}{x^2} = 0 \\Leftrightarrow x = \\pm 2$; $f(-2) = -2$, $f(2) = 6$. Từ đồ thị, $y = m$ cắt $(C)$ tại hai điểm phân biệt khi $m < -2$ hoặc $m > 6$.\n\t\t\t\\itemch Sai. Trên $[3;6]$, $f'(x) > 0$ nên $f(x)$ đồng biến; suy ra $\\min\\limits_{[3;6]} f(x) = f(3) = 3 + 2 + \\dfrac{4}{3} = \\dfrac{19}{3} \\approx 6{,}33$ triệu đồng $\\neq 6$.\n\t\t\\end{itemchoice}\n\t}\n\\end{ex}"
    },
    {
      "uid": "8401e906f0",
      "id6": "2H2H2-3",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "2",
      "lessonName": "Bài 7. Hệ trục tọa độ trong không gian",
      "level": "H",
      "form": "3",
      "qtype": "SA",
      "source": "Đề HK1 Toán 12 2026-2027 - THPT Chuyên Lê Quý Đôn Đà Nẵng - Mã 124",
      "figures": [
        "figures/fig_3da7e2ec1dde.svg"
      ],
      "stem": "Một phòng học có thiết kế dạng hình hộp chữ nhật với chiều dài là $12\\text{ m}$, chiều rộng là $9\\text{ m}$ và chiều cao là $4\\text{ m}$. Một chiếc đèn được treo tại chính giữa trần nhà của phòng học. Xét hệ trục tọa độ $Oxyz$ có gốc $O$ trùng với một góc phòng và mặt phẳng $(Oxy)$ trùng với mặt sàn, đơn vị đo được lấy theo mét như hình vẽ bên. Tính khoảng cách từ gốc tọa độ $O$ đến điểm treo đèn (đơn vị: mét).",
      "options": [],
      "answer": "8,5",
      "solution": "Theo hình vẽ, kích thước phòng theo các trục $Ox, Oy, Oz$ lần lượt là $9\\text{ m}$, $12\\text{ m}$, $4\\text{ m}$.\\\\\n\t\tĐiểm treo đèn $I$ là tâm mặt trần nhà nên $I\\left(\\dfrac{9}{2}; 6; 4\\right)$.\\\\\n\t\tKhoảng cách $OI = \\sqrt{\\left(\\dfrac{9}{2}\\right)^2 + 6^2 + 4^2} = \\sqrt{\\dfrac{289}{4}} = \\dfrac{17}{2} = 8{,}5\\text{ m}$.",
      "rawLatex": "\\begin{ex}%[2H2H2-3][Nguồn: Đề HK1 Toán 12 2026-2027 - THPT Chuyên Lê Quý Đôn Đà Nẵng - Mã 124]\n\t\\immini{\n\t\tMột phòng học có thiết kế dạng hình hộp chữ nhật với chiều dài là $12\\text{ m}$, chiều rộng là $9\\text{ m}$ và chiều cao là $4\\text{ m}$. Một chiếc đèn được treo tại chính giữa trần nhà của phòng học. Xét hệ trục tọa độ $Oxyz$ có gốc $O$ trùng với một góc phòng và mặt phẳng $(Oxy)$ trùng với mặt sàn, đơn vị đo được lấy theo mét như hình vẽ bên. Tính khoảng cách từ gốc tọa độ $O$ đến điểm treo đèn (đơn vị: mét).\n\t\t\\shortans{8,5}\n\t}{\n\t\t\\begin{tikzpicture}[scale=0.42, >=stealth, font=\\footnotesize]\n\t\t\t% Hình hộp chữ nhật 9m (Ox) x 12m (Oy) x 4m (Oz)\n\t\t\t\\coordinate (O) at (0,0);\n\t\t\t\\coordinate (A) at (-2.4,-1.8);\n\t\t\t\\coordinate (C) at (4.8,0);\n\t\t\t\\coordinate (B) at (2.4,-1.8);\n\t\t\t\\coordinate (O1) at (0,2.2);\n\t\t\t\\coordinate (A1) at (-2.4,0.4);\n\t\t\t\\coordinate (C1) at (4.8,2.2);\n\t\t\t\\coordinate (B1) at (2.4,0.4);\n\t\t\t\\draw[dashed] (O) -- (A) (O) -- (C) (O) -- (O1);\n\t\t\t\\draw[thick] (A) -- (B) -- (C) -- (C1) -- (B1) -- (A1) -- cycle;\n\t\t\t\\draw[thick] (A1) -- (O1) -- (C1) (B) -- (B1);\n\t\t\t% Các trục tọa độ kéo dài\n\t\t\t\\draw[->] (A) -- (-3.6,-2.7) node[left]{$x$};\n\t\t\t\\draw[->] (C) -- (6.0,0) node[right]{$y$};\n\t\t\t\\draw[->] (O1) -- (0,3.4) node[right]{$z$};\n\t\t\t\\node[above left] at (O) {$O$};\n\t\t\t\\node[below] at (0,-1.8) {$12\\text{ m}$};\n\t\t\t\\node[below right] at (3.6,-0.9) {$9\\text{ m}$};\n\t\t\t\\node[left] at (-2.4,-0.7) {$4\\text{ m}$};\n\t\t\\end{tikzpicture}\n\t}\n\t\\loigiai{\n\t\tTheo hình vẽ, kích thước phòng theo các trục $Ox, Oy, Oz$ lần lượt là $9\\text{ m}$, $12\\text{ m}$, $4\\text{ m}$.\\\\\n\t\tĐiểm treo đèn $I$ là tâm mặt trần nhà nên $I\\left(\\dfrac{9}{2}; 6; 4\\right)$.\\\\\n\t\tKhoảng cách $OI = \\sqrt{\\left(\\dfrac{9}{2}\\right)^2 + 6^2 + 4^2} = \\sqrt{\\dfrac{289}{4}} = \\dfrac{17}{2} = 8{,}5\\text{ m}$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "8945503bac",
      "id6": "2D1V5-3",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "5",
      "lessonName": "Bài 5. Ứng dụng đạo hàm giải quyết vấn đề thực tiễn",
      "level": "V",
      "form": "3",
      "qtype": "SA",
      "source": "Đề HK1 Toán 12 2026-2027 - THPT Chuyên Lê Quý Đôn Đà Nẵng - Mã 124",
      "figures": [],
      "stem": "Trong một thí nghiệm y học, người ta cấy $1\\,500$ vi khuẩn vào môi trường dinh dưỡng. Bằng thực nghiệm, người ta xác định được số lượng vi khuẩn thay đổi theo thời gian bởi công thức\n\t\\[N(t) = 1\\,500 + \\dfrac{3\\,600t}{64 + t^2} \\text{ (con)},\\]\n\ttrong đó $t$ là thời gian tính bằng phút ($t \\ge 0$) kể từ lúc bắt đầu cấy. Tính số lượng vi khuẩn lớn nhất kể từ khi thực hiện cấy vi khuẩn vào môi trường dinh dưỡng (đơn vị: con).",
      "options": [],
      "answer": "1725",
      "solution": "Ta có $N'(t) = \\dfrac{3600(64 - t^2)}{(64+t^2)^2}$. Với $t \\ge 0$: $N'(t) = 0 \\Leftrightarrow t = 8$; $N'(t) > 0$ với $0 \\le t < 8$ và $N'(t) < 0$ với $t > 8$.\\\\\n\t\tDo đó $\\max\\limits_{t \\ge 0} N(t) = N(8) = 1500 + \\dfrac{3600\\cdot 8}{64+64} = 1725$ (con).",
      "rawLatex": "\\begin{ex}%[2D1V5-3][Nguồn: Đề HK1 Toán 12 2026-2027 - THPT Chuyên Lê Quý Đôn Đà Nẵng - Mã 124]\n\tTrong một thí nghiệm y học, người ta cấy $1\\,500$ vi khuẩn vào môi trường dinh dưỡng. Bằng thực nghiệm, người ta xác định được số lượng vi khuẩn thay đổi theo thời gian bởi công thức\n\t\\[N(t) = 1\\,500 + \\dfrac{3\\,600t}{64 + t^2} \\text{ (con)},\\]\n\ttrong đó $t$ là thời gian tính bằng phút ($t \\ge 0$) kể từ lúc bắt đầu cấy. Tính số lượng vi khuẩn lớn nhất kể từ khi thực hiện cấy vi khuẩn vào môi trường dinh dưỡng (đơn vị: con).\n\t\\shortans{1725}\n\t\\loigiai{\n\t\tTa có $N'(t) = \\dfrac{3600(64 - t^2)}{(64+t^2)^2}$. Với $t \\ge 0$: $N'(t) = 0 \\Leftrightarrow t = 8$; $N'(t) > 0$ với $0 \\le t < 8$ và $N'(t) < 0$ với $t > 8$.\\\\\n\t\tDo đó $\\max\\limits_{t \\ge 0} N(t) = N(8) = 1500 + \\dfrac{3600\\cdot 8}{64+64} = 1725$ (con).\n\t}\n\\end{ex}"
    },
    {
      "uid": "cc865d0af0",
      "id6": "2D3H2-2",
      "chapter": "2D3",
      "chapterName": "Chương III",
      "lesson": "2",
      "lessonName": "Bài 10. Phương sai và độ lệch chuẩn",
      "level": "H",
      "form": "2",
      "qtype": "SA",
      "source": "Đề HK1 Toán 12 2026-2027 - THPT Chuyên Lê Quý Đôn Đà Nẵng - Mã 124",
      "figures": [],
      "stem": "Một xưởng kiểm định chất lượng đo thời gian hoạt động liên tục sau một lần sạc đầy (đơn vị: giờ) của $40$ thiết bị cảm biến cùng loại và thu được mẫu số liệu ghép nhóm như bảng sau:\n\t\n\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tThời gian (giờ) & $[8;10)$ & $[10;12)$ & $[12;14)$ & $[14;16)$ & $[16;18)$ \\\\\n\t\t\t\\hline\n\t\t\tSố thiết bị & $3$ & $11$ & $14$ & $7$ & $5$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\n\tTính độ lệch chuẩn của mẫu số liệu ghép nhóm trên (làm tròn kết quả đến hàng phần trăm).",
      "options": [],
      "answer": "2,24",
      "solution": "Giá trị đại diện là $9; 11; 13; 15; 17$, cỡ mẫu $n = 40$.\\\\\n\t\tSố trung bình $\\bar{x} = \\dfrac{3\\cdot 9 + 11\\cdot 11 + 14\\cdot 13 + 7\\cdot 15 + 5\\cdot 17}{40} = 13$.\\\\\n\t\tPhương sai $s^2 = \\dfrac{3\\cdot 9^2 + 11\\cdot 11^2 + 14\\cdot 13^2 + 7\\cdot 15^2 + 5\\cdot 17^2}{40} - 13^2 = 5$.\\\\\n\t\tĐộ lệch chuẩn $s = \\sqrt{5} \\approx 2{,}24$.",
      "rawLatex": "\\begin{ex}%[2D3H2-2][Nguồn: Đề HK1 Toán 12 2026-2027 - THPT Chuyên Lê Quý Đôn Đà Nẵng - Mã 124]\n\tMột xưởng kiểm định chất lượng đo thời gian hoạt động liên tục sau một lần sạc đầy (đơn vị: giờ) của $40$ thiết bị cảm biến cùng loại và thu được mẫu số liệu ghép nhóm như bảng sau:\n\t\\begin{center}\n\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tThời gian (giờ) & $[8;10)$ & $[10;12)$ & $[12;14)$ & $[14;16)$ & $[16;18)$ \\\\\n\t\t\t\\hline\n\t\t\tSố thiết bị & $3$ & $11$ & $14$ & $7$ & $5$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\\end{center}\n\tTính độ lệch chuẩn của mẫu số liệu ghép nhóm trên (làm tròn kết quả đến hàng phần trăm).\n\t\\shortans{2,24}\n\t\\loigiai{\n\t\tGiá trị đại diện là $9; 11; 13; 15; 17$, cỡ mẫu $n = 40$.\\\\\n\t\tSố trung bình $\\bar{x} = \\dfrac{3\\cdot 9 + 11\\cdot 11 + 14\\cdot 13 + 7\\cdot 15 + 5\\cdot 17}{40} = 13$.\\\\\n\t\tPhương sai $s^2 = \\dfrac{3\\cdot 9^2 + 11\\cdot 11^2 + 14\\cdot 13^2 + 7\\cdot 15^2 + 5\\cdot 17^2}{40} - 13^2 = 5$.\\\\\n\t\tĐộ lệch chuẩn $s = \\sqrt{5} \\approx 2{,}24$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "306c38325e",
      "id6": "2D1H1-2",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "1",
      "lessonName": "Bài 1. Tính đơn điệu và cực trị của hàm số",
      "level": "H",
      "form": "2",
      "qtype": "SA",
      "source": "Đề HK1 Toán 12 2026-2027 - THPT Chuyên Lê Quý Đôn Đà Nẵng - Mã 124",
      "figures": [],
      "stem": "Tìm giá trị cực đại của hàm số $y = x^3 - 6x^2 + 9x - 78$.",
      "options": [],
      "answer": "-74",
      "solution": "Ta có $y' = 3x^2 - 12x + 9 = 0 \\Leftrightarrow x = 1$ hoặc $x = 3$.\\\\\n\t\tQua $x = 1$, $y'$ đổi dấu từ dương sang âm nên $y_{\\text{CĐ}} = y(1) = 1 - 6 + 9 - 78 = -74$.",
      "rawLatex": "\\begin{ex}%[2D1H1-2][Nguồn: Đề HK1 Toán 12 2026-2027 - THPT Chuyên Lê Quý Đôn Đà Nẵng - Mã 124]\n\tTìm giá trị cực đại của hàm số $y = x^3 - 6x^2 + 9x - 78$.\n\t\\shortans{-74}\n\t\\loigiai{\n\t\tTa có $y' = 3x^2 - 12x + 9 = 0 \\Leftrightarrow x = 1$ hoặc $x = 3$.\\\\\n\t\tQua $x = 1$, $y'$ đổi dấu từ dương sang âm nên $y_{\\text{CĐ}} = y(1) = 1 - 6 + 9 - 78 = -74$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "43a6c9113a",
      "id6": "2D1H1-1",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "1",
      "lessonName": "Bài 1. Tính đơn điệu và cực trị của hàm số",
      "level": "H",
      "form": "1",
      "qtype": "MC",
      "source": "Đề HK1 Toán 12 2026-2027 - THPT Chuyên Lê Quý Đôn Đà Nẵng - Mã 124",
      "figures": [],
      "stem": "\\textbf{(0,75 điểm)} Tìm các khoảng đơn điệu của hàm số $y = x^3 - 3x^2 + 6x - 5$.",
      "options": [],
      "answer": "",
      "solution": "Tập xác định $D = \\mathbb{R}$.\\\\\n\t\tTa có $y' = 3x^2 - 6x + 6 = 3\\left[(x-1)^2 + 1\\right] > 0$ với mọi $x \\in \\mathbb{R}$.\\\\\n\t\tVậy hàm số đồng biến trên khoảng $(-\\infty;+\\infty)$.",
      "rawLatex": "\\begin{ex}%[2D1H1-1][Nguồn: Đề HK1 Toán 12 2026-2027 - THPT Chuyên Lê Quý Đôn Đà Nẵng - Mã 124]\n\t\\textbf{(0,75 điểm)} Tìm các khoảng đơn điệu của hàm số $y = x^3 - 3x^2 + 6x - 5$.\n\t\\loigiai{\n\t\tTập xác định $D = \\mathbb{R}$.\\\\\n\t\tTa có $y' = 3x^2 - 6x + 6 = 3\\left[(x-1)^2 + 1\\right] > 0$ với mọi $x \\in \\mathbb{R}$.\\\\\n\t\tVậy hàm số đồng biến trên khoảng $(-\\infty;+\\infty)$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "b198737173",
      "id6": "2H2H3-2",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "3",
      "lessonName": "Bài 8. Biểu thức tọa độ của các phép toán vectơ",
      "level": "H",
      "form": "2",
      "qtype": "MC",
      "source": "Đề HK1 Toán 12 2026-2027 - THPT Chuyên Lê Quý Đôn Đà Nẵng - Mã 124",
      "figures": [],
      "stem": "\\textbf{(0,75 điểm)} Trong không gian $Oxyz$, cho các điểm $A(1;2;-1)$, $B(3;-1;2)$ và $C(3;0;4)$.\n\t\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\\item Tìm tọa độ điểm $D$ sao cho tứ giác $ABCD$ là hình bình hành.\n\t\t\\item Tìm tọa độ điểm $M$ thuộc trục $Oy$ sao cho đường thẳng $CM$ vuông góc với đường thẳng $AB$.\n\t\\end{enumerate}",
      "options": [],
      "answer": "",
      "solution": "\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.6em, itemsep=2pt, topsep=2pt]\n\t\t\t\\item Ta có $\\overrightarrow{AB} = (2;-3;3)$, $\\overrightarrow{AC} = (2;-2;5)$ không cùng phương nên $A, B, C$ không thẳng hàng.\\\\\n\t\t\tGọi $D(x;y;z)$, ta có $\\overrightarrow{AD} = (x-1; y-2; z+1)$ và $\\overrightarrow{BC} = (0;1;2)$.\\\\\n\t\t\t$ABCD$ là hình bình hành $\\Leftrightarrow \\overrightarrow{AD} = \\overrightarrow{BC} \\Leftrightarrow x=1, y=3, z=1$. Vậy $D(1;3;1)$.\n\t\t\t\\item Vì $M \\in Oy$ nên $M(0;m;0) \\Rightarrow \\overrightarrow{CM} = (-3;m;-4)$.\\\\\n\t\t\t$CM \\perp AB \\Leftrightarrow \\overrightarrow{CM}\\cdot\\overrightarrow{AB} = 0 \\Leftrightarrow -3\\cdot 2 + m\\cdot(-3) + (-4)\\cdot 3 = 0 \\Leftrightarrow m = -6$. Vậy $M(0;-6;0)$.\n\t\t\\end{enumerate}",
      "rawLatex": "\\begin{ex}%[2H2H3-2][Nguồn: Đề HK1 Toán 12 2026-2027 - THPT Chuyên Lê Quý Đôn Đà Nẵng - Mã 124]\n\t\\textbf{(0,75 điểm)} Trong không gian $Oxyz$, cho các điểm $A(1;2;-1)$, $B(3;-1;2)$ và $C(3;0;4)$.\n\t\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\\item Tìm tọa độ điểm $D$ sao cho tứ giác $ABCD$ là hình bình hành.\n\t\t\\item Tìm tọa độ điểm $M$ thuộc trục $Oy$ sao cho đường thẳng $CM$ vuông góc với đường thẳng $AB$.\n\t\\end{enumerate}\n\t\\loigiai{\n\t\t\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.6em, itemsep=2pt, topsep=2pt]\n\t\t\t\\item Ta có $\\overrightarrow{AB} = (2;-3;3)$, $\\overrightarrow{AC} = (2;-2;5)$ không cùng phương nên $A, B, C$ không thẳng hàng.\\\\\n\t\t\tGọi $D(x;y;z)$, ta có $\\overrightarrow{AD} = (x-1; y-2; z+1)$ và $\\overrightarrow{BC} = (0;1;2)$.\\\\\n\t\t\t$ABCD$ là hình bình hành $\\Leftrightarrow \\overrightarrow{AD} = \\overrightarrow{BC} \\Leftrightarrow x=1, y=3, z=1$. Vậy $D(1;3;1)$.\n\t\t\t\\item Vì $M \\in Oy$ nên $M(0;m;0) \\Rightarrow \\overrightarrow{CM} = (-3;m;-4)$.\\\\\n\t\t\t$CM \\perp AB \\Leftrightarrow \\overrightarrow{CM}\\cdot\\overrightarrow{AB} = 0 \\Leftrightarrow -3\\cdot 2 + m\\cdot(-3) + (-4)\\cdot 3 = 0 \\Leftrightarrow m = -6$. Vậy $M(0;-6;0)$.\n\t\t\\end{enumerate}\n\t}\n\\end{ex}"
    },
    {
      "uid": "f158fe7201",
      "id6": "2H2C3-4",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "3",
      "lessonName": "Bài 8. Biểu thức tọa độ của các phép toán vectơ",
      "level": "C",
      "form": "4",
      "qtype": "SA",
      "source": "Đề HK1 Toán 12 2026-2027 - THPT Chuyên Lê Quý Đôn Đà Nẵng - Mã 124",
      "figures": [
        "figures/fig_45bba1cc58ef.svg"
      ],
      "stem": "Trong không gian với hệ trục tọa độ $Oxyz$ (đơn vị trên mỗi trục là kilômét), mặt phẳng $(Oxy)$ trùng với mặt đất (coi như phẳng) và tia $Oz$ hướng thẳng đứng lên trên. Một trạm ra đa kiểm soát không lưu đặt tại gốc tọa độ $O(0;0;0)$ có phạm vi theo dõi trong vùng không gian cách $O$ không quá $450\\text{ km}$. Ra đa phát hiện một chiếc máy bay di chuyển với vận tốc và hướng không đổi từ điểm $A(120;20;7)$ đến điểm $B(230;60;9)$ trong $8$ phút (minh họa như hình vẽ bên). Giả sử máy bay tiếp tục giữ nguyên vận tốc và hướng bay cho đến khi đạt độ cao $12\\text{ km}$ so với mặt đất. Khi đạt độ cao $12\\text{ km}$, khoảng cách từ máy bay đến trạm ra đa bằng bao nhiêu kilômét?",
      "options": [],
      "answer": "413",
      "solution": "Ta có $\\overrightarrow{AB} = (110;40;2)$. Vì máy bay giữ nguyên vận tốc và hướng bay nên sau $t$ phút kể từ $B$, vị trí $M$ thỏa mãn $\\overrightarrow{BM} = \\dfrac{t}{8}\\overrightarrow{AB}$, suy ra $M\\left(230 + \\dfrac{110t}{8}; 60 + 5t; 9 + \\dfrac{t}{4}\\right)$.\\\\\n\t\tMáy bay đạt độ cao $12\\text{ km}$ khi $9 + \\dfrac{t}{4} = 12 \\Leftrightarrow t = 12$ (phút).\\\\\n\t\tKhi đó $M(395;120;12)$ và $OM = \\sqrt{395^2 + 120^2 + 12^2} = \\sqrt{170569} = 413\\text{ km} < 450\\text{ km}$.\\\\\n\t\tVậy sau $12$ phút kể từ $B$, máy bay đạt độ cao $12\\text{ km}$ và vẫn nằm trong phạm vi theo dõi của trạm ra đa.",
      "rawLatex": "\\begin{ex}%[2H2C3-4][Nguồn: Đề HK1 Toán 12 2026-2027 - THPT Chuyên Lê Quý Đôn Đà Nẵng - Mã 124]\n\t\\immini{\n\t\tTrong không gian với hệ trục tọa độ $Oxyz$ (đơn vị trên mỗi trục là kilômét), mặt phẳng $(Oxy)$ trùng với mặt đất (coi như phẳng) và tia $Oz$ hướng thẳng đứng lên trên. Một trạm ra đa kiểm soát không lưu đặt tại gốc tọa độ $O(0;0;0)$ có phạm vi theo dõi trong vùng không gian cách $O$ không quá $450\\text{ km}$. Ra đa phát hiện một chiếc máy bay di chuyển với vận tốc và hướng không đổi từ điểm $A(120;20;7)$ đến điểm $B(230;60;9)$ trong $8$ phút (minh họa như hình vẽ bên). Giả sử máy bay tiếp tục giữ nguyên vận tốc và hướng bay cho đến khi đạt độ cao $12\\text{ km}$ so với mặt đất. Khi đạt độ cao $12\\text{ km}$, khoảng cách từ máy bay đến trạm ra đa bằng bao nhiêu kilômét?\n\t\t\\shortans{413}\n\t}{\n\t\t\\begin{tikzpicture}[scale=0.62, >=stealth, font=\\footnotesize]\n\t\t\t\\draw[->] (0,0) -- (-1.6,-1.2) node[below left]{$x$};\n\t\t\t\\draw[->] (0,0) -- (4.2,0) node[below]{$y$};\n\t\t\t\\draw[->] (0,0) -- (0,3.0) node[left]{$z$};\n\t\t\t\\node[above left] at (0,0) {$O$};\n\t\t\t\\draw[dashed] (0.5,0.8) -- (0.5,-0.25);\n\t\t\t\\draw[dashed] (1.3,1.25) -- (1.3,-0.15);\n\t\t\t\\fill (0.5,0.8) circle (1.6pt) node[above]{$A$};\n\t\t\t\\fill (1.3,1.25) circle (1.6pt) node[above]{$B$};\n\t\t\t\\draw[thick, ->] (0.5,0.8) -- (2.9,2.15);\n\t\t\t\\draw[dashed] (1.3,1.25) -- (3.3,2.38);\n\t\t\t\\node[font=\\scriptsize] at (2.4,-0.55) {Mặt đất};\n\t\t\\end{tikzpicture}\n\t}\n\t\\loigiai{\n\t\tTa có $\\overrightarrow{AB} = (110;40;2)$. Vì máy bay giữ nguyên vận tốc và hướng bay nên sau $t$ phút kể từ $B$, vị trí $M$ thỏa mãn $\\overrightarrow{BM} = \\dfrac{t}{8}\\overrightarrow{AB}$, suy ra $M\\left(230 + \\dfrac{110t}{8}; 60 + 5t; 9 + \\dfrac{t}{4}\\right)$.\\\\\n\t\tMáy bay đạt độ cao $12\\text{ km}$ khi $9 + \\dfrac{t}{4} = 12 \\Leftrightarrow t = 12$ (phút).\\\\\n\t\tKhi đó $M(395;120;12)$ và $OM = \\sqrt{395^2 + 120^2 + 12^2} = \\sqrt{170569} = 413\\text{ km} < 450\\text{ km}$.\\\\\n\t\tVậy sau $12$ phút kể từ $B$, máy bay đạt độ cao $12\\text{ km}$ và vẫn nằm trong phạm vi theo dõi của trạm ra đa.\n\t}\n\\end{ex}"
    },
    {
      "uid": "b00b773096",
      "id6": "2D1C5-2",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "5",
      "lessonName": "Bài 5. Ứng dụng đạo hàm giải quyết vấn đề thực tiễn",
      "level": "C",
      "form": "2",
      "qtype": "SA",
      "source": "Đề HK1 Toán 12 2026-2027 - THPT Chuyên Lê Quý Đôn Đà Nẵng - Mã 124",
      "figures": [
        "figures/fig_f26295675c66.svg"
      ],
      "stem": "Một dự án hạ tầng năng lượng cần lắp đặt một tuyến đường ống dẫn khí nối từ giàn khai thác ngoài khơi $C$ về nhà máy xử lí khí $B$ nằm sâu trong đất liền. Trên bản đồ mặt bằng phẳng như hình vẽ bên, đường bờ biển được xem là một đường thẳng; khoảng cách từ giàn khai thác $C$ đến bờ biển là $CH = 8\\text{ km}$, khoảng cách từ nhà máy $B$ đến bờ biển là $BK = 6\\text{ km}$ (với $H, K$ lần lượt là hình chiếu vuông góc của $C, B$ lên đường bờ biển, hai vị trí $C$ và $B$ nằm ở hai phía khác nhau của đường bờ biển) và khoảng cách $HK = 14\\text{ km}$.\\\\\n\t\tĐể thuận tiện thi công và kiểm soát áp suất, đơn vị thi công đặt một trạm đấu nối $M$ trên đoạn thẳng $HK$, sau đó lắp đặt đường ống ngầm dưới biển theo đoạn thẳng $CM$ với đơn giá $8\\text{ tỉ đồng/km}$ và đường ống trên đất liền theo đoạn thẳng $MB$ với đơn giá $6\\text{ tỉ đồng/km}$. Tổng chi phí lắp đặt tuyến đường ống nhỏ nhất bằng bao nhiêu tỉ đồng?",
      "options": [],
      "answer": "140",
      "solution": "Đặt $HM = x$ (km), $0 \\le x \\le 14$, suy ra $MK = 14 - x$.\\\\\n\t\tTa có $CM = \\sqrt{x^2+64}$, $MB = \\sqrt{(14-x)^2+36}$. Tổng chi phí là $T(x) = 8\\sqrt{x^2+64} + 6\\sqrt{(14-x)^2+36}$ (tỉ đồng).\\\\\n\t\t$T'(x) = \\dfrac{8x}{\\sqrt{x^2+64}} - \\dfrac{6(14-x)}{\\sqrt{(14-x)^2+36}} = 0 \\Leftrightarrow 4x\\sqrt{(14-x)^2+36} = 3(14-x)\\sqrt{x^2+64}$.\\\\\n\t\tBình phương hai vế (với $0 < x < 14$) và rút gọn được $x^4 - 28x^3 + 196x^2 + 2304x - 16128 = 0 \\Leftrightarrow (x-6)(x^3 - 22x^2 + 64x + 2688) = 0$.\\\\\n\t\tVới $0 < x < 14$: $x^3 - 22x^2 + 64x + 2688 = x[(x-11)^2 - 57] + 2688 > -57\\cdot 14 + 2688 > 0$, nên $T'(x) = 0 \\Leftrightarrow x = 6$.\\\\\n\t\tSo sánh $T(0) \\approx 155{,}39$, $T(6) = 8\\cdot 10 + 6\\cdot 10 = 140$, $T(14) \\approx 165{,}00$, suy ra $\\min\\limits_{[0;14]} T(x) = T(6) = 140$.\\\\\n\t\tVậy đặt trạm $M$ trên đoạn $HK$ cách $H$ một khoảng $6\\text{ km}$ thì tổng chi phí nhỏ nhất là $140$ tỉ đồng.",
      "rawLatex": "\\begin{ex}%[2D1C5-2][Nguồn: Đề HK1 Toán 12 2026-2027 - THPT Chuyên Lê Quý Đôn Đà Nẵng - Mã 124]\n\t\\immini{\n\t\tMột dự án hạ tầng năng lượng cần lắp đặt một tuyến đường ống dẫn khí nối từ giàn khai thác ngoài khơi $C$ về nhà máy xử lí khí $B$ nằm sâu trong đất liền. Trên bản đồ mặt bằng phẳng như hình vẽ bên, đường bờ biển được xem là một đường thẳng; khoảng cách từ giàn khai thác $C$ đến bờ biển là $CH = 8\\text{ km}$, khoảng cách từ nhà máy $B$ đến bờ biển là $BK = 6\\text{ km}$ (với $H, K$ lần lượt là hình chiếu vuông góc của $C, B$ lên đường bờ biển, hai vị trí $C$ và $B$ nằm ở hai phía khác nhau của đường bờ biển) và khoảng cách $HK = 14\\text{ km}$.\\\\\n\t\tĐể thuận tiện thi công và kiểm soát áp suất, đơn vị thi công đặt một trạm đấu nối $M$ trên đoạn thẳng $HK$, sau đó lắp đặt đường ống ngầm dưới biển theo đoạn thẳng $CM$ với đơn giá $8\\text{ tỉ đồng/km}$ và đường ống trên đất liền theo đoạn thẳng $MB$ với đơn giá $6\\text{ tỉ đồng/km}$. Tổng chi phí lắp đặt tuyến đường ống nhỏ nhất bằng bao nhiêu tỉ đồng?\n\t\t\\shortans{140}\n\t}{\n\t\t\\begin{tikzpicture}[scale=0.30, >=stealth, font=\\footnotesize]\n\t\t\t\\coordinate (H) at (0,0);\n\t\t\t\\coordinate (K) at (11,0);\n\t\t\t\\coordinate (C) at (0,6.2);\n\t\t\t\\coordinate (B) at (11,-4.6);\n\t\t\t\\coordinate (M) at (5.0,0);\n\t\t\t\\draw[thick] (-1.5,0) -- (14.5,0);\n\t\t\t\\node[above, font=\\scriptsize] at (13.3,0.15) {Bờ biển};\n\t\t\t\\draw[thick] (H) -- (C) node[above]{$C$};\n\t\t\t\\draw[thick] (K) -- (B) node[right]{$B$};\n\t\t\t\\draw[thick, dashed] (C) -- (M) -- (B);\n\t\t\t\\draw (0,0.8) -| (0.8,0);\n\t\t\t\\draw (11,-0.8) -| (10.2,0);\n\t\t\t\\node[below left] at (H) {$H$};\n\t\t\t\\node[above] at (K) {$K$};\n\t\t\t\\node[above right] at (M) {$M$};\n\t\t\t\\node[left] at (0,3.1) {$8\\text{ km}$};\n\t\t\t\\node[right] at (11,-2.3) {$6\\text{ km}$};\n\t\t\t\\draw[<->] (0,-6.0) -- (11,-6.0) node[midway, below]{$14\\text{ km}$};\n\t\t\t\\node[font=\\scriptsize] at (7.5,2.8) {Biển};\n\t\t\t\\node[font=\\scriptsize] at (3.2,-2.6) {Đất liền};\n\t\t\\end{tikzpicture}\n\t}\n\t\\loigiai{\n\t\tĐặt $HM = x$ (km), $0 \\le x \\le 14$, suy ra $MK = 14 - x$.\\\\\n\t\tTa có $CM = \\sqrt{x^2+64}$, $MB = \\sqrt{(14-x)^2+36}$. Tổng chi phí là $T(x) = 8\\sqrt{x^2+64} + 6\\sqrt{(14-x)^2+36}$ (tỉ đồng).\\\\\n\t\t$T'(x) = \\dfrac{8x}{\\sqrt{x^2+64}} - \\dfrac{6(14-x)}{\\sqrt{(14-x)^2+36}} = 0 \\Leftrightarrow 4x\\sqrt{(14-x)^2+36} = 3(14-x)\\sqrt{x^2+64}$.\\\\\n\t\tBình phương hai vế (với $0 < x < 14$) và rút gọn được $x^4 - 28x^3 + 196x^2 + 2304x - 16128 = 0 \\Leftrightarrow (x-6)(x^3 - 22x^2 + 64x + 2688) = 0$.\\\\\n\t\tVới $0 < x < 14$: $x^3 - 22x^2 + 64x + 2688 = x[(x-11)^2 - 57] + 2688 > -57\\cdot 14 + 2688 > 0$, nên $T'(x) = 0 \\Leftrightarrow x = 6$.\\\\\n\t\tSo sánh $T(0) \\approx 155{,}39$, $T(6) = 8\\cdot 10 + 6\\cdot 10 = 140$, $T(14) \\approx 165{,}00$, suy ra $\\min\\limits_{[0;14]} T(x) = T(6) = 140$.\\\\\n\t\tVậy đặt trạm $M$ trên đoạn $HK$ cách $H$ một khoảng $6\\text{ km}$ thì tổng chi phí nhỏ nhất là $140$ tỉ đồng.\n\t}\n\\end{ex}"
    },
    {
      "uid": "8246029668",
      "id6": "2D1N1-2",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "1",
      "lessonName": "Bài 1. Tính đơn điệu và cực trị của hàm số",
      "level": "N",
      "form": "2",
      "qtype": "MC",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 01",
      "figures": [
        "figures/fig_5e66527506ed.svg"
      ],
      "stem": "Cho hàm số bậc ba $y=f(x)$ có đồ thị là đường cong trong hình bên. Hàm số đã cho nghịch biến trên khoảng nào dưới đây?",
      "options": [
        {
          "label": "A",
          "text": "$(-\\infty;0)$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$(2;+\\infty)$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$(-4;0)$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$(0;2)$",
          "isTrue": true
        }
      ],
      "answer": "D",
      "solution": "Từ đồ thị, trên khoảng $(0;2)$ đồ thị đi xuống từ trái sang phải nên hàm số nghịch biến trên $(0;2)$.",
      "rawLatex": "\\begin{ex}%[2D1N1-2][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 01]\n\t\\immini{\n\t\tCho hàm số bậc ba $y=f(x)$ có đồ thị là đường cong trong hình bên. Hàm số đã cho nghịch biến trên khoảng nào dưới đây?\n\t\t\\choice\n\t\t{$(-\\infty;0)$}\n\t\t{$(2;+\\infty)$}\n\t\t{$(-4;0)$}\n\t\t{\\True $(0;2)$}\n\t}{\n\t\t\\begin{tikzpicture}[scale=0.55, >=stealth, font=\\footnotesize]\n\t\t\t\\draw[->] (-1.4,0) -- (3.6,0) node[below]{$x$};\n\t\t\t\\draw[->] (0,-4.5) -- (0,1.6) node[left]{$y$};\n\t\t\t\\node[above left] at (0,0) {$O$};\n\t\t\t\\draw[thick, smooth, samples=100, domain=-1.05:3.12] plot (\\x, {(\\x)^3 - 3*(\\x)^2});\n\t\t\t\\draw[dashed] (2,0) node[above]{$2$} -- (2,-4) -- (0,-4) node[left]{$-4$};\n\t\t\t\\node[below right] at (3,0) {$3$};\n\t\t\\end{tikzpicture}\n\t}\n\t\\loigiai{\n\t\tTừ đồ thị, trên khoảng $(0;2)$ đồ thị đi xuống từ trái sang phải nên hàm số nghịch biến trên $(0;2)$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "e34d497cbb",
      "id6": "2D1N1-3",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "1",
      "lessonName": "Bài 1. Tính đơn điệu và cực trị của hàm số",
      "level": "N",
      "form": "3",
      "qtype": "MC",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 01",
      "figures": [
        "figures/fig_2b137a0af216.svg"
      ],
      "stem": "Cho hàm số $y=f(x)$ có bảng biến thiên như hình bên. Hàm số đã cho đạt cực đại tại điểm",
      "options": [
        {
          "label": "A",
          "text": "$x = -2$",
          "isTrue": true
        },
        {
          "label": "B",
          "text": "$x = 4$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$x = 3$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$x = -1$",
          "isTrue": false
        }
      ],
      "answer": "A",
      "solution": "Từ bảng biến thiên, $y'$ đổi dấu từ dương sang âm khi đi qua $x = -2$ nên hàm số đạt cực đại tại điểm $x = -2$.",
      "rawLatex": "\\begin{ex}%[2D1N1-3][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 01]\n\tCho hàm số $y=f(x)$ có bảng biến thiên như hình bên. Hàm số đã cho đạt cực đại tại điểm\n\t\\begin{center}\n\t\t\\begin{tikzpicture}\n\t\t\t\\tkzTabInit[nocadre=false, lgt=1.0, espcl=2.2, deltacl=0.5]\n\t\t\t{$x$/0.7, $y'$/0.7, $y$/1.8}\n\t\t\t{$-\\infty$, $-2$, $3$, $+\\infty$}\n\t\t\t\\tkzTabLine{,+,0,-,0,+,}\n\t\t\t\\tkzTabVar{-/$-\\infty$, +/$4$, -/$-1$, +/$+\\infty$}\n\t\t\\end{tikzpicture}\n\t\\end{center}\n\t\\choice\n\t{\\True $x = -2$}\n\t{$x = 4$}\n\t{$x = 3$}\n\t{$x = -1$}\n\t\\loigiai{\n\t\tTừ bảng biến thiên, $y'$ đổi dấu từ dương sang âm khi đi qua $x = -2$ nên hàm số đạt cực đại tại điểm $x = -2$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "a3de217983",
      "id6": "2D1N2-2",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "2",
      "lessonName": "Bài 2. Giá trị lớn nhất và giá trị nhỏ nhất của hàm số",
      "level": "N",
      "form": "2",
      "qtype": "MC",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 01",
      "figures": [
        "figures/fig_1f3ea6177008.svg"
      ],
      "stem": "Cho hàm số $y=f(x)$ có đồ thị như hình bên. Giá trị nhỏ nhất của hàm số trên đoạn $[-3;1]$ bằng",
      "options": [
        {
          "label": "A",
          "text": "$3$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$-3$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$-1$",
          "isTrue": true
        },
        {
          "label": "D",
          "text": "$1$",
          "isTrue": false
        }
      ],
      "answer": "C",
      "solution": "Trên đoạn $[-3;1]$, tung độ thấp nhất của đồ thị là $-1$ (tại $x=0$ và $x=-3$) nên giá trị nhỏ nhất bằng $-1$.",
      "rawLatex": "\\begin{ex}%[2D1N2-2][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 01]\n\t\\immini{\n\t\tCho hàm số $y=f(x)$ có đồ thị như hình bên. Giá trị nhỏ nhất của hàm số trên đoạn $[-3;1]$ bằng\n\t\t\\choice\n\t\t{$3$}\n\t\t{$-3$}\n\t\t{\\True $-1$}\n\t\t{$1$}\n\t}{\n\t\t\\begin{tikzpicture}[scale=0.55, >=stealth, font=\\footnotesize]\n\t\t\t\\draw[->] (-3.5,0) -- (2.0,0) node[below]{$x$};\n\t\t\t\\draw[->] (0,-1.8) -- (0,3.8) node[left]{$y$};\n\t\t\t\\node[above right] at (0,0) {$O$};\n\t\t\t\\draw[thick, smooth, samples=100, domain=-3.12:1.12] plot (\\x, {(\\x)^3 + 3*(\\x)^2 - 1});\n\t\t\t\\draw[dashed] (-2,0) node[below]{$-2$} -- (-2,3) -- (0,3) node[left]{$3$} -- (1,3) -- (1,0) node[below]{$1$};\n\t\t\t\\node[above left] at (-3,0) {$-3$};\n\t\t\t\\node[below right] at (0,-1) {$-1$};\n\t\t\\end{tikzpicture}\n\t}\n\t\\loigiai{\n\t\tTrên đoạn $[-3;1]$, tung độ thấp nhất của đồ thị là $-1$ (tại $x=0$ và $x=-3$) nên giá trị nhỏ nhất bằng $-1$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "1615421492",
      "id6": "2D1N3-1",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "3",
      "lessonName": "Bài 3. Đường tiệm cận của đồ thị hàm số",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 01",
      "figures": [],
      "stem": "Tiệm cận đứng của đồ thị hàm số $y = \\dfrac{x-5}{2x+4}$ là đường thẳng",
      "options": [
        {
          "label": "A",
          "text": "$x = 2$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$x = -2$",
          "isTrue": true
        },
        {
          "label": "C",
          "text": "$y = \\dfrac{1}{2}$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$x = -4$",
          "isTrue": false
        }
      ],
      "answer": "B",
      "solution": "Mẫu số $2x + 4 = 0 \\Leftrightarrow x = -2$ (không phải nghiệm tử số) nên tiệm cận đứng là $x = -2$.",
      "rawLatex": "\\begin{ex}%[2D1N3-1][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 01]\n\tTiệm cận đứng của đồ thị hàm số $y = \\dfrac{x-5}{2x+4}$ là đường thẳng\n\t\\choice\n\t{$x = 2$}\n\t{\\True $x = -2$}\n\t{$y = \\dfrac{1}{2}$}\n\t{$x = -4$}\n\t\\loigiai{\n\t\tMẫu số $2x + 4 = 0 \\Leftrightarrow x = -2$ (không phải nghiệm tử số) nên tiệm cận đứng là $x = -2$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "1065a5aaa3",
      "id6": "2D1N4-1",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "4",
      "lessonName": "Bài 4. Khảo sát sự biến thiên và vẽ đồ thị của hàm số",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 01",
      "figures": [
        "figures/fig_c48b3ff101b1.svg"
      ],
      "stem": "Đường cong trong hình bên là đồ thị của hàm số nào dưới đây?",
      "options": [
        {
          "label": "A",
          "text": "$y = \\dfrac{x-1}{x-2}$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$y = \\dfrac{x+1}{x+2}$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$y = \\dfrac{x+1}{x-2}$",
          "isTrue": true
        },
        {
          "label": "D",
          "text": "$y = \\dfrac{2x+1}{x-2}$",
          "isTrue": false
        }
      ],
      "answer": "C",
      "solution": "Đồ thị có tiệm cận đứng $x = 2$, tiệm cận ngang $y = 1$ và cắt trục hoành tại điểm $(-1;0)$ nên là đồ thị hàm số $y = \\dfrac{x+1}{x-2}$.",
      "rawLatex": "\\begin{ex}%[2D1N4-1][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 01]\n\t\\immini{\n\t\tĐường cong trong hình bên là đồ thị của hàm số nào dưới đây?\n\t\t\\choice\n\t\t{$y = \\dfrac{x-1}{x-2}$}\n\t\t{$y = \\dfrac{x+1}{x+2}$}\n\t\t{\\True $y = \\dfrac{x+1}{x-2}$}\n\t\t{$y = \\dfrac{2x+1}{x-2}$}\n\t}{\n\t\t\\begin{tikzpicture}[scale=0.5, >=stealth, font=\\footnotesize]\n\t\t\t\\draw[->] (-2.5,0) -- (5.2,0) node[below]{$x$};\n\t\t\t\\draw[->] (0,-2.6) -- (0,4.5) node[left]{$y$};\n\t\t\t\\node[above left] at (0,0) {$O$};\n\t\t\t\\draw[dashed] (2,-2.6) -- (2,4.3);\n\t\t\t\\draw[dashed] (-2.5,1) -- (5.0,1);\n\t\t\t\\node[below right] at (2,0) {$2$};\n\t\t\t\\node[above left] at (0,1) {$1$};\n\t\t\t\\node[below left] at (-1,0) {$-1$};\n\t\t\t\\draw[thick, smooth, samples=80, domain=-2.4:1.2] plot (\\x, {(\\x + 1)/(\\x - 2)});\n\t\t\t\\draw[thick, smooth, samples=80, domain=2.85:5.0] plot (\\x, {(\\x + 1)/(\\x - 2)});\n\t\t\\end{tikzpicture}\n\t}\n\t\\loigiai{\n\t\tĐồ thị có tiệm cận đứng $x = 2$, tiệm cận ngang $y = 1$ và cắt trục hoành tại điểm $(-1;0)$ nên là đồ thị hàm số $y = \\dfrac{x+1}{x-2}$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "dfe3907d41",
      "id6": "2H2N1-1",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "1",
      "lessonName": "Bài 6. Vectơ trong không gian",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 01",
      "figures": [],
      "stem": "Cho hình lăng trụ $ABC.A'B'C'$. Vectơ $\\overrightarrow{AB} + \\overrightarrow{B'C'}$ bằng vectơ nào dưới đây?",
      "options": [
        {
          "label": "A",
          "text": "$\\overrightarrow{A'C'}$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$\\overrightarrow{A'C}$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$\\overrightarrow{B'C}$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$\\overrightarrow{AC}$",
          "isTrue": true
        }
      ],
      "answer": "D",
      "solution": "Vì $\\overrightarrow{B'C'} = \\overrightarrow{BC}$ nên $\\overrightarrow{AB} + \\overrightarrow{B'C'} = \\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC}$.",
      "rawLatex": "\\begin{ex}%[2H2N1-1][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 01]\n\tCho hình lăng trụ $ABC.A'B'C'$. Vectơ $\\overrightarrow{AB} + \\overrightarrow{B'C'}$ bằng vectơ nào dưới đây?\n\t\\choice\n\t{$\\overrightarrow{A'C'}$}\n\t{$\\overrightarrow{A'C}$}\n\t{$\\overrightarrow{B'C}$}\n\t{\\True $\\overrightarrow{AC}$}\n\t\\loigiai{\n\t\tVì $\\overrightarrow{B'C'} = \\overrightarrow{BC}$ nên $\\overrightarrow{AB} + \\overrightarrow{B'C'} = \\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC}$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "583c3e4999",
      "id6": "2H2N3-1",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "3",
      "lessonName": "Bài 8. Biểu thức tọa độ của các phép toán vectơ",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 01",
      "figures": [],
      "stem": "Trong không gian $Oxyz$, cho hai điểm $A(1;2;-3)$ và $B(3;-1;0)$. Tọa độ của vectơ $\\overrightarrow{AB}$ là",
      "options": [
        {
          "label": "A",
          "text": "$(-2;3;-3)$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$(2;-3;3)$",
          "isTrue": true
        },
        {
          "label": "C",
          "text": "$(4;1;-3)$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$(2;3;3)$",
          "isTrue": false
        }
      ],
      "answer": "B",
      "solution": "Ta có $\\overrightarrow{AB} = (3-1; -1-2; 0-(-3)) = (2;-3;3)$.",
      "rawLatex": "\\begin{ex}%[2H2N3-1][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 01]\n\tTrong không gian $Oxyz$, cho hai điểm $A(1;2;-3)$ và $B(3;-1;0)$. Tọa độ của vectơ $\\overrightarrow{AB}$ là\n\t\\choice\n\t{$(-2;3;-3)$}\n\t{\\True $(2;-3;3)$}\n\t{$(4;1;-3)$}\n\t{$(2;3;3)$}\n\t\\loigiai{\n\t\tTa có $\\overrightarrow{AB} = (3-1; -1-2; 0-(-3)) = (2;-3;3)$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "e0841ee22f",
      "id6": "2D3N1-1",
      "chapter": "2D3",
      "chapterName": "Chương III",
      "lesson": "1",
      "lessonName": "Bài 9. Khoảng biến thiên và khoảng tứ phân vị",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 01",
      "figures": [],
      "stem": "Số tiền (đơn vị: nghìn đồng) mà $50$ học sinh chi cho bữa sáng trong một tuần được thống kê như sau:\n\t\n\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tSố tiền (nghìn đồng) & $[0;50)$ & $[50;100)$ & $[100;150)$ & $[150;200)$ & $[200;250)$ \\\\\n\t\t\t\\hline\n\t\t\tSố học sinh & $3$ & $9$ & $18$ & $12$ & $8$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\n\tKhoảng biến thiên của mẫu số liệu ghép nhóm trên là",
      "options": [
        {
          "label": "A",
          "text": "$250$",
          "isTrue": true
        },
        {
          "label": "B",
          "text": "$200$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$18$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$50$",
          "isTrue": false
        }
      ],
      "answer": "A",
      "solution": "Khoảng biến thiên $R = 250 - 0 = 250$.",
      "rawLatex": "\\begin{ex}%[2D3N1-1][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 01]\n\tSố tiền (đơn vị: nghìn đồng) mà $50$ học sinh chi cho bữa sáng trong một tuần được thống kê như sau:\n\t\\begin{center}\n\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tSố tiền (nghìn đồng) & $[0;50)$ & $[50;100)$ & $[100;150)$ & $[150;200)$ & $[200;250)$ \\\\\n\t\t\t\\hline\n\t\t\tSố học sinh & $3$ & $9$ & $18$ & $12$ & $8$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\\end{center}\n\tKhoảng biến thiên của mẫu số liệu ghép nhóm trên là\n\t\\choice\n\t{\\True $250$}\n\t{$200$}\n\t{$18$}\n\t{$50$}\n\t\\loigiai{\n\t\tKhoảng biến thiên $R = 250 - 0 = 250$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "9027a96845",
      "id6": "2D3N1-2",
      "chapter": "2D3",
      "chapterName": "Chương III",
      "lesson": "1",
      "lessonName": "Bài 9. Khoảng biến thiên và khoảng tứ phân vị",
      "level": "N",
      "form": "2",
      "qtype": "MC",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 01",
      "figures": [],
      "stem": "Số tiền (đơn vị: nghìn đồng) mà $50$ học sinh chi cho bữa sáng trong một tuần được thống kê như sau:\n\t\n\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tSố tiền (nghìn đồng) & $[0;50)$ & $[50;100)$ & $[100;150)$ & $[150;200)$ & $[200;250)$ \\\\\n\t\t\t\\hline\n\t\t\tSố học sinh & $3$ & $9$ & $18$ & $12$ & $8$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\n\tTứ phân vị thứ nhất của mẫu số liệu trên thuộc nhóm nào?",
      "options": [
        {
          "label": "A",
          "text": "$[50;100)$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$[0;50)$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$[100;150)$",
          "isTrue": true
        },
        {
          "label": "D",
          "text": "$[150;200)$",
          "isTrue": false
        }
      ],
      "answer": "C",
      "solution": "Ta có $\\dfrac{n}{4} = \\dfrac{50}{4} = 12{,}5$. Tần số tích lũy các nhóm lần lượt là $3; 12; 30; 42; 50$.\\\\\n\t\tVì $12 < 12{,}5 \\le 30$ nên tứ phân vị thứ nhất thuộc nhóm $[100;150)$.",
      "rawLatex": "\\begin{ex}%[2D3N1-2][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 01]\n\tSố tiền (đơn vị: nghìn đồng) mà $50$ học sinh chi cho bữa sáng trong một tuần được thống kê như sau:\n\t\\begin{center}\n\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tSố tiền (nghìn đồng) & $[0;50)$ & $[50;100)$ & $[100;150)$ & $[150;200)$ & $[200;250)$ \\\\\n\t\t\t\\hline\n\t\t\tSố học sinh & $3$ & $9$ & $18$ & $12$ & $8$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\\end{center}\n\tTứ phân vị thứ nhất của mẫu số liệu trên thuộc nhóm nào?\n\t\\choice\n\t{$[50;100)$}\n\t{$[0;50)$}\n\t{\\True $[100;150)$}\n\t{$[150;200)$}\n\t\\loigiai{\n\t\tTa có $\\dfrac{n}{4} = \\dfrac{50}{4} = 12{,}5$. Tần số tích lũy các nhóm lần lượt là $3; 12; 30; 42; 50$.\\\\\n\t\tVì $12 < 12{,}5 \\le 30$ nên tứ phân vị thứ nhất thuộc nhóm $[100;150)$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "980a52813f",
      "id6": "2D3N2-1",
      "chapter": "2D3",
      "chapterName": "Chương III",
      "lesson": "2",
      "lessonName": "Bài 10. Phương sai và độ lệch chuẩn",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 01",
      "figures": [],
      "stem": "Một mẫu số liệu ghép nhóm có cỡ mẫu $n$, số trung bình $\\bar{x} = 10$ và $\\dfrac{1}{n}\\sum\\limits_{i=1}^{k} n_i x_i^2 = 109$. Phương sai của mẫu số liệu đó bằng",
      "options": [
        {
          "label": "A",
          "text": "$99$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$3$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$19$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$9$",
          "isTrue": true
        }
      ],
      "answer": "D",
      "solution": "Phương sai $s^2 = \\dfrac{1}{n}\\sum\\limits_{i=1}^{k} n_i x_i^2 - \\bar{x}^2 = 109 - 10^2 = 9$.",
      "rawLatex": "\\begin{ex}%[2D3N2-1][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 01]\n\tMột mẫu số liệu ghép nhóm có cỡ mẫu $n$, số trung bình $\\bar{x} = 10$ và $\\dfrac{1}{n}\\sum\\limits_{i=1}^{k} n_i x_i^2 = 109$. Phương sai của mẫu số liệu đó bằng\n\t\\choice\n\t{$99$}\n\t{$3$}\n\t{$19$}\n\t{\\True $9$}\n\t\\loigiai{\n\t\tPhương sai $s^2 = \\dfrac{1}{n}\\sum\\limits_{i=1}^{k} n_i x_i^2 - \\bar{x}^2 = 109 - 10^2 = 9$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "5b5978916f",
      "id6": "2D1H1-1",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "1",
      "lessonName": "Bài 1. Tính đơn điệu và cực trị của hàm số",
      "level": "H",
      "form": "1",
      "qtype": "MC",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 01",
      "figures": [],
      "stem": "Gọi $y_{\\text{CĐ}}$, $y_{\\text{CT}}$ lần lượt là giá trị cực đại và giá trị cực tiểu của hàm số $y = x^3 - 3x^2 - 9x + 5$. Giá trị của $y_{\\text{CĐ}} - y_{\\text{CT}}$ bằng",
      "options": [
        {
          "label": "A",
          "text": "$-32$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$32$",
          "isTrue": true
        },
        {
          "label": "C",
          "text": "$12$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$16$",
          "isTrue": false
        }
      ],
      "answer": "B",
      "solution": "Ta có $y' = 3x^2 - 6x - 9 = 0 \\Leftrightarrow x = -1$ hoặc $x = 3$.\\\\\n\t\tKhi đó $y_{\\text{CĐ}} = y(-1) = 10$ và $y_{\\text{CT}} = y(3) = -22$. Suy ra $y_{\\text{CĐ}} - y_{\\text{CT}} = 10 - (-22) = 32$.",
      "rawLatex": "\\begin{ex}%[2D1H1-1][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 01]\n\tGọi $y_{\\text{CĐ}}$, $y_{\\text{CT}}$ lần lượt là giá trị cực đại và giá trị cực tiểu của hàm số $y = x^3 - 3x^2 - 9x + 5$. Giá trị của $y_{\\text{CĐ}} - y_{\\text{CT}}$ bằng\n\t\\choice\n\t{$-32$}\n\t{\\True $32$}\n\t{$12$}\n\t{$16$}\n\t\\loigiai{\n\t\tTa có $y' = 3x^2 - 6x - 9 = 0 \\Leftrightarrow x = -1$ hoặc $x = 3$.\\\\\n\t\tKhi đó $y_{\\text{CĐ}} = y(-1) = 10$ và $y_{\\text{CT}} = y(3) = -22$. Suy ra $y_{\\text{CĐ}} - y_{\\text{CT}} = 10 - (-22) = 32$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "d92372112b",
      "id6": "2H2H3-3",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "3",
      "lessonName": "Bài 8. Biểu thức tọa độ của các phép toán vectơ",
      "level": "H",
      "form": "3",
      "qtype": "MC",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 01",
      "figures": [],
      "stem": "Trong không gian $Oxyz$, cho ba điểm $A(1;1;1)$, $B(2;1;1)$ và $C(1;2;2)$. Số đo của góc $\\widehat{BAC}$ bằng",
      "options": [
        {
          "label": "A",
          "text": "$90^\\circ$",
          "isTrue": true
        },
        {
          "label": "B",
          "text": "$60^\\circ$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$45^\\circ$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$30^\\circ$",
          "isTrue": false
        }
      ],
      "answer": "A",
      "solution": "Ta có $\\overrightarrow{AB} = (1;0;0)$ và $\\overrightarrow{AC} = (0;1;1)$. Vì $\\overrightarrow{AB}\\cdot\\overrightarrow{AC} = 0$ nên $\\widehat{BAC} = 90^\\circ$.",
      "rawLatex": "\\begin{ex}%[2H2H3-3][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 01]\n\tTrong không gian $Oxyz$, cho ba điểm $A(1;1;1)$, $B(2;1;1)$ và $C(1;2;2)$. Số đo của góc $\\widehat{BAC}$ bằng\n\t\\choice\n\t{\\True $90^\\circ$}\n\t{$60^\\circ$}\n\t{$45^\\circ$}\n\t{$30^\\circ$}\n\t\\loigiai{\n\t\tTa có $\\overrightarrow{AB} = (1;0;0)$ và $\\overrightarrow{AC} = (0;1;1)$. Vì $\\overrightarrow{AB}\\cdot\\overrightarrow{AC} = 0$ nên $\\widehat{BAC} = 90^\\circ$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "476e4e3b39",
      "id6": "2D1H1-1",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "1",
      "lessonName": "Bài 1. Tính đơn điệu và cực trị của hàm số",
      "level": "H",
      "form": "1",
      "qtype": "TF",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 01",
      "figures": [],
      "stem": "Cho hàm số $y = f(x) = -x^3 + 3x^2 + 9x - 2$.",
      "options": [
        {
          "label": "a",
          "text": "Hàm số đồng biến trên khoảng $(-1;3)$",
          "isTrue": true
        },
        {
          "label": "b",
          "text": "Hàm số đạt cực tiểu tại $x = -1$",
          "isTrue": true
        },
        {
          "label": "c",
          "text": "Điểm cực đại của đồ thị hàm số là $(3;23)$",
          "isTrue": false
        },
        {
          "label": "d",
          "text": "Giá trị nhỏ nhất của hàm số trên đoạn $[-2;4]$ bằng $0$",
          "isTrue": false
        }
      ],
      "answer": "ĐĐSS",
      "solution": "Ta có $f'(x) = -3x^2 + 6x + 9 = 0 \\Leftrightarrow x = -1$ hoặc $x = 3$.\n\t\t\\begin{itemchoice}\n\t\t\t\\itemch Đúng. Với $x \\in (-1;3)$ thì $f'(x) > 0$ nên hàm số đồng biến trên $(-1;3)$.\n\t\t\t\\itemch Đúng. Qua $x = -1$, $f'(x)$ đổi dấu từ âm sang dương nên hàm số đạt cực tiểu tại $x = -1$.\n\t\t\t\\itemch Sai. $f(3) = -27 + 27 + 27 - 2 = 25$, nên điểm cực đại của đồ thị là $(3;25)$.\n\t\t\t\\itemch Sai. Tính $f(-2) = 0$, $f(-1) = -7$, $f(3) = 25$, $f(4) = 18$. Vậy $\\min\\limits_{[-2;4]} f(x) = -7 \\neq 0$.\n\t\t\\end{itemchoice}",
      "rawLatex": "\\begin{ex}%[2D1H1-1][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 01]\n\tCho hàm số $y = f(x) = -x^3 + 3x^2 + 9x - 2$.\n\t\\choiceTF\n\t{\\True Hàm số đồng biến trên khoảng $(-1;3)$}\n\t{\\True Hàm số đạt cực tiểu tại $x = -1$}\n\t{Điểm cực đại của đồ thị hàm số là $(3;23)$}\n\t{Giá trị nhỏ nhất của hàm số trên đoạn $[-2;4]$ bằng $0$}\n\t\\loigiai{\n\t\tTa có $f'(x) = -3x^2 + 6x + 9 = 0 \\Leftrightarrow x = -1$ hoặc $x = 3$.\n\t\t\\begin{itemchoice}\n\t\t\t\\itemch Đúng. Với $x \\in (-1;3)$ thì $f'(x) > 0$ nên hàm số đồng biến trên $(-1;3)$.\n\t\t\t\\itemch Đúng. Qua $x = -1$, $f'(x)$ đổi dấu từ âm sang dương nên hàm số đạt cực tiểu tại $x = -1$.\n\t\t\t\\itemch Sai. $f(3) = -27 + 27 + 27 - 2 = 25$, nên điểm cực đại của đồ thị là $(3;25)$.\n\t\t\t\\itemch Sai. Tính $f(-2) = 0$, $f(-1) = -7$, $f(3) = 25$, $f(4) = 18$. Vậy $\\min\\limits_{[-2;4]} f(x) = -7 \\neq 0$.\n\t\t\\end{itemchoice}\n\t}\n\\end{ex}"
    },
    {
      "uid": "a4e5e3f59d",
      "id6": "2D1V5-3",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "5",
      "lessonName": "Bài 5. Ứng dụng đạo hàm giải quyết vấn đề thực tiễn",
      "level": "V",
      "form": "3",
      "qtype": "TF",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 01",
      "figures": [],
      "stem": "Một xe robot đồ chơi chuyển động trên một đường ray thẳng với phương trình $s(t) = t^3 - 9t^2 + 24t$, trong đó $s$ (mét) là tọa độ của xe trên đường ray và $t$ (giây) là thời gian, $t \\ge 0$.",
      "options": [
        {
          "label": "a",
          "text": "Vận tốc của xe tại thời điểm $t$ là $v(t) = 3t^2 - 18t + 24\\text{ (m/s)}$",
          "isTrue": true
        },
        {
          "label": "b",
          "text": "Tại thời điểm $t = 1$, vận tốc của xe bằng $12\\text{ m/s}$",
          "isTrue": false
        },
        {
          "label": "c",
          "text": "Trong khoảng thời gian từ giây thứ $2$ đến giây thứ $4$, xe chuyển động ngược chiều dương",
          "isTrue": true
        },
        {
          "label": "d",
          "text": "Quãng đường xe đi được trong $5$ giây đầu tiên là $20\\text{ m}$",
          "isTrue": false
        }
      ],
      "answer": "ĐSĐS",
      "solution": "\\begin{itemchoice}\n\t\t\t\\itemch Đúng. $v(t) = s'(t) = 3t^2 - 18t + 24\\text{ (m/s)}$.\n\t\t\t\\itemch Sai. Tại $t = 1$, $v(1) = 3 - 18 + 24 = 9\\text{ m/s}$.\n\t\t\t\\itemch Đúng. $v(t) < 0 \\Leftrightarrow 2 < t < 4$, nên xe chuyển động ngược chiều dương.\n\t\t\t\\itemch Sai. Ta có $s(0) = 0$, $s(2) = 20$, $s(4) = 16$, $s(5) = 20$.\\\\\n\t\t\tQuãng đường đi được trong $5$ giây đầu là $|20-0| + |16-20| + |20-16| = 28\\text{ m}$.\n\t\t\\end{itemchoice}",
      "rawLatex": "\\begin{ex}%[2D1V5-3][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 01]\n\tMột xe robot đồ chơi chuyển động trên một đường ray thẳng với phương trình $s(t) = t^3 - 9t^2 + 24t$, trong đó $s$ (mét) là tọa độ của xe trên đường ray và $t$ (giây) là thời gian, $t \\ge 0$.\n\t\\choiceTF\n\t{\\True Vận tốc của xe tại thời điểm $t$ là $v(t) = 3t^2 - 18t + 24\\text{ (m/s)}$}\n\t{Tại thời điểm $t = 1$, vận tốc của xe bằng $12\\text{ m/s}$}\n\t{\\True Trong khoảng thời gian từ giây thứ $2$ đến giây thứ $4$, xe chuyển động ngược chiều dương}\n\t{Quãng đường xe đi được trong $5$ giây đầu tiên là $20\\text{ m}$}\n\t\\loigiai{\n\t\t\\begin{itemchoice}\n\t\t\t\\itemch Đúng. $v(t) = s'(t) = 3t^2 - 18t + 24\\text{ (m/s)}$.\n\t\t\t\\itemch Sai. Tại $t = 1$, $v(1) = 3 - 18 + 24 = 9\\text{ m/s}$.\n\t\t\t\\itemch Đúng. $v(t) < 0 \\Leftrightarrow 2 < t < 4$, nên xe chuyển động ngược chiều dương.\n\t\t\t\\itemch Sai. Ta có $s(0) = 0$, $s(2) = 20$, $s(4) = 16$, $s(5) = 20$.\\\\\n\t\t\tQuãng đường đi được trong $5$ giây đầu là $|20-0| + |16-20| + |20-16| = 28\\text{ m}$.\n\t\t\\end{itemchoice}\n\t}\n\\end{ex}"
    },
    {
      "uid": "94be3f1918",
      "id6": "2H2H3-3",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "3",
      "lessonName": "Bài 8. Biểu thức tọa độ của các phép toán vectơ",
      "level": "H",
      "form": "3",
      "qtype": "TF",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 01",
      "figures": [],
      "stem": "Trong một nhà kho, chọn hệ trục $Oxyz$ (đơn vị: mét) có mặt sàn là mặt phẳng $(Oxy)$. Một camera an ninh được lắp tại điểm $C(0;0;5)$ để quan sát hai điểm $P(6;8;0)$ và $Q(8;0;0)$ trên sàn.",
      "options": [
        {
          "label": "a",
          "text": "$\\overrightarrow{CP} = (6;8;-5)$",
          "isTrue": true
        },
        {
          "label": "b",
          "text": "Điểm $Q$ thuộc trục $Ox$",
          "isTrue": true
        },
        {
          "label": "c",
          "text": "Khoảng cách từ camera đến điểm $P$ bằng $15\\text{ m}$",
          "isTrue": false
        },
        {
          "label": "d",
          "text": "Góc $\\widehat{PCQ}$ lớn hơn $45^\\circ$",
          "isTrue": true
        }
      ],
      "answer": "ĐĐSĐ",
      "solution": "\\begin{itemchoice}\n\t\t\t\\itemch Đúng. $\\overrightarrow{CP} = (6;8;-5)$.\n\t\t\t\\itemch Đúng. $Q(8;0;0)$ có tung độ và cao độ bằng $0$ nên thuộc trục $Ox$.\n\t\t\t\\itemch Sai. $CP = \\sqrt{6^2 + 8^2 + (-5)^2} = \\sqrt{125} = 5\\sqrt{5} \\approx 11{,}18\\text{ m}$.\n\t\t\t\\itemch Đúng. $\\overrightarrow{CQ} = (8;0;-5)$, $\\cos\\widehat{PCQ} = \\dfrac{6\\cdot 8 + 0 + 25}{\\sqrt{125}\\cdot\\sqrt{89}} = \\dfrac{73}{\\sqrt{11125}} \\approx 0{,}6921 < \\cos 45^\\circ \\Rightarrow \\widehat{PCQ} \\approx 46{,}2^\\circ > 45^\\circ$.\n\t\t\\end{itemchoice}",
      "rawLatex": "\\begin{ex}%[2H2H3-3][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 01]\n\tTrong một nhà kho, chọn hệ trục $Oxyz$ (đơn vị: mét) có mặt sàn là mặt phẳng $(Oxy)$. Một camera an ninh được lắp tại điểm $C(0;0;5)$ để quan sát hai điểm $P(6;8;0)$ và $Q(8;0;0)$ trên sàn.\n\t\\choiceTF\n\t{\\True $\\overrightarrow{CP} = (6;8;-5)$}\n\t{\\True Điểm $Q$ thuộc trục $Ox$}\n\t{Khoảng cách từ camera đến điểm $P$ bằng $15\\text{ m}$}\n\t{\\True Góc $\\widehat{PCQ}$ lớn hơn $45^\\circ$}\n\t\\loigiai{\n\t\t\\begin{itemchoice}\n\t\t\t\\itemch Đúng. $\\overrightarrow{CP} = (6;8;-5)$.\n\t\t\t\\itemch Đúng. $Q(8;0;0)$ có tung độ và cao độ bằng $0$ nên thuộc trục $Ox$.\n\t\t\t\\itemch Sai. $CP = \\sqrt{6^2 + 8^2 + (-5)^2} = \\sqrt{125} = 5\\sqrt{5} \\approx 11{,}18\\text{ m}$.\n\t\t\t\\itemch Đúng. $\\overrightarrow{CQ} = (8;0;-5)$, $\\cos\\widehat{PCQ} = \\dfrac{6\\cdot 8 + 0 + 25}{\\sqrt{125}\\cdot\\sqrt{89}} = \\dfrac{73}{\\sqrt{11125}} \\approx 0{,}6921 < \\cos 45^\\circ \\Rightarrow \\widehat{PCQ} \\approx 46{,}2^\\circ > 45^\\circ$.\n\t\t\\end{itemchoice}\n\t}\n\\end{ex}"
    },
    {
      "uid": "cc8393938c",
      "id6": "2D3H2-2",
      "chapter": "2D3",
      "chapterName": "Chương III",
      "lesson": "2",
      "lessonName": "Bài 10. Phương sai và độ lệch chuẩn",
      "level": "H",
      "form": "2",
      "qtype": "TF",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 01",
      "figures": [],
      "stem": "Nhiệt độ trung bình (đơn vị: $^\\circ\\text{C}$) của $40$ ngày tại một trạm khí tượng được thống kê như sau:\n\t\n\t\t\\begin{tabular}{|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tNhiệt độ ($^\\circ\\text{C}$) & $[14;16)$ & $[16;18)$ & $[18;20)$ & $[20;22)$ \\\\\n\t\t\t\\hline\n\t\t\tSố ngày & $4$ & $16$ & $12$ & $8$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}",
      "options": [
        {
          "label": "a",
          "text": "Tứ phân vị thứ nhất của mẫu số liệu thuộc nhóm $[16;18)$",
          "isTrue": true
        },
        {
          "label": "b",
          "text": "Khoảng biến thiên của mẫu số liệu bằng $6^\\circ\\text{C}$",
          "isTrue": false
        },
        {
          "label": "c",
          "text": "Số trung bình của mẫu số liệu bằng $18{,}2^\\circ\\text{C}$",
          "isTrue": true
        },
        {
          "label": "d",
          "text": "Độ lệch chuẩn của mẫu số liệu lớn hơn $2$",
          "isTrue": false
        }
      ],
      "answer": "ĐSĐS",
      "solution": "\\begin{itemchoice}\n\t\t\t\\itemch Đúng. $\\dfrac{n}{4} = 10$, tần số tích lũy $4; 20; 32; 40$ nên $Q_1 \\in [16;18)$.\n\t\t\t\\itemch Sai. Khoảng biến thiên $R = 22 - 14 = 8^\\circ\\text{C}$.\n\t\t\t\\itemch Đúng. $\\bar{x} = \\dfrac{4\\cdot 15 + 16\\cdot 17 + 12\\cdot 19 + 8\\cdot 21}{40} = \\dfrac{728}{40} = 18{,}2^\\circ\\text{C}$.\n\t\t\t\\itemch Sai. $s^2 = \\dfrac{4\\cdot 15^2 + 16\\cdot 17^2 + 12\\cdot 19^2 + 8\\cdot 21^2}{40} - 18{,}2^2 = 3{,}36 \\Rightarrow s \\approx 1{,}83 < 2$.\n\t\t\\end{itemchoice}",
      "rawLatex": "\\begin{ex}%[2D3H2-2][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 01]\n\tNhiệt độ trung bình (đơn vị: $^\\circ\\text{C}$) của $40$ ngày tại một trạm khí tượng được thống kê như sau:\n\t\\begin{center}\n\t\t\\begin{tabular}{|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tNhiệt độ ($^\\circ\\text{C}$) & $[14;16)$ & $[16;18)$ & $[18;20)$ & $[20;22)$ \\\\\n\t\t\t\\hline\n\t\t\tSố ngày & $4$ & $16$ & $12$ & $8$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\\end{center}\n\t\\choiceTF\n\t{\\True Tứ phân vị thứ nhất của mẫu số liệu thuộc nhóm $[16;18)$}\n\t{Khoảng biến thiên của mẫu số liệu bằng $6^\\circ\\text{C}$}\n\t{\\True Số trung bình của mẫu số liệu bằng $18{,}2^\\circ\\text{C}$}\n\t{Độ lệch chuẩn của mẫu số liệu lớn hơn $2$}\n\t\\loigiai{\n\t\t\\begin{itemchoice}\n\t\t\t\\itemch Đúng. $\\dfrac{n}{4} = 10$, tần số tích lũy $4; 20; 32; 40$ nên $Q_1 \\in [16;18)$.\n\t\t\t\\itemch Sai. Khoảng biến thiên $R = 22 - 14 = 8^\\circ\\text{C}$.\n\t\t\t\\itemch Đúng. $\\bar{x} = \\dfrac{4\\cdot 15 + 16\\cdot 17 + 12\\cdot 19 + 8\\cdot 21}{40} = \\dfrac{728}{40} = 18{,}2^\\circ\\text{C}$.\n\t\t\t\\itemch Sai. $s^2 = \\dfrac{4\\cdot 15^2 + 16\\cdot 17^2 + 12\\cdot 19^2 + 8\\cdot 21^2}{40} - 18{,}2^2 = 3{,}36 \\Rightarrow s \\approx 1{,}83 < 2$.\n\t\t\\end{itemchoice}\n\t}\n\\end{ex}"
    },
    {
      "uid": "148ed6d8cc",
      "id6": "2D1H2-3",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "2",
      "lessonName": "Bài 2. Giá trị lớn nhất và giá trị nhỏ nhất của hàm số",
      "level": "H",
      "form": "3",
      "qtype": "SA",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 01",
      "figures": [],
      "stem": "Tìm giá trị của tham số $m$ ($m \\neq 1$) để giá trị nhỏ nhất của hàm số $y = \\dfrac{x+m}{x+1}$ trên đoạn $[1;2]$ bằng $3$.",
      "options": [],
      "answer": "7",
      "solution": "Ta có $y' = \\dfrac{1-m}{(x+1)^2}$.\\\\\n\t\t- Nếu $m < 1$ thì hàm số đồng biến trên $[1;2] \\Rightarrow \\min\\limits_{[1;2]} y = y(1) = \\dfrac{1+m}{2} = 3 \\Leftrightarrow m = 5$ (loại).\\\\\n\t\t- Nếu $m > 1$ thì hàm số nghịch biến trên $[1;2] \\Rightarrow \\min\\limits_{[1;2]} y = y(2) = \\dfrac{2+m}{3} = 3 \\Leftrightarrow m = 7$ (nhận).",
      "rawLatex": "\\begin{ex}%[2D1H2-3][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 01]\n\tTìm giá trị của tham số $m$ ($m \\neq 1$) để giá trị nhỏ nhất của hàm số $y = \\dfrac{x+m}{x+1}$ trên đoạn $[1;2]$ bằng $3$.\n\t\\shortans{7}\n\t\\loigiai{\n\t\tTa có $y' = \\dfrac{1-m}{(x+1)^2}$.\\\\\n\t\t- Nếu $m < 1$ thì hàm số đồng biến trên $[1;2] \\Rightarrow \\min\\limits_{[1;2]} y = y(1) = \\dfrac{1+m}{2} = 3 \\Leftrightarrow m = 5$ (loại).\\\\\n\t\t- Nếu $m > 1$ thì hàm số nghịch biến trên $[1;2] \\Rightarrow \\min\\limits_{[1;2]} y = y(2) = \\dfrac{2+m}{3} = 3 \\Leftrightarrow m = 7$ (nhận).\n\t}\n\\end{ex}"
    },
    {
      "uid": "91ec3c06d4",
      "id6": "2D1V5-2",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "5",
      "lessonName": "Bài 5. Ứng dụng đạo hàm giải quyết vấn đề thực tiễn",
      "level": "V",
      "form": "2",
      "qtype": "SA",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 01",
      "figures": [],
      "stem": "Một nghệ nhân cắt một sợi dây đồng dài $60\\text{ cm}$ thành hai đoạn: đoạn thứ nhất uốn thành một hình vuông, đoạn thứ hai uốn thành một đường tròn để làm đồ trang trí. Để tổng diện tích của hình vuông và hình tròn nhỏ nhất thì đoạn uốn thành hình vuông dài bao nhiêu centimét (làm tròn đến hàng phần mười)?",
      "options": [],
      "answer": "33,6",
      "solution": "Gọi $x$ (cm) là độ dài đoạn uốn thành hình vuông ($0 < x < 60$). Cạnh hình vuông là $\\dfrac{x}{4}$, bán kính đường tròn là $r = \\dfrac{60-x}{2\\pi}$.\\\\\n\t\tTổng diện tích $S(x) = \\dfrac{x^2}{16} + \\dfrac{(60-x)^2}{4\\pi}$.\\\\\n\t\tTa có $S'(x) = \\dfrac{x}{8} - \\dfrac{60-x}{2\\pi} = 0 \\Leftrightarrow x = \\dfrac{240}{\\pi + 4} \\approx 33{,}6\\text{ cm}$.",
      "rawLatex": "\\begin{ex}%[2D1V5-2][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 01]\n\tMột nghệ nhân cắt một sợi dây đồng dài $60\\text{ cm}$ thành hai đoạn: đoạn thứ nhất uốn thành một hình vuông, đoạn thứ hai uốn thành một đường tròn để làm đồ trang trí. Để tổng diện tích của hình vuông và hình tròn nhỏ nhất thì đoạn uốn thành hình vuông dài bao nhiêu centimét (làm tròn đến hàng phần mười)?\n\t\\shortans{33,6}\n\t\\loigiai{\n\t\tGọi $x$ (cm) là độ dài đoạn uốn thành hình vuông ($0 < x < 60$). Cạnh hình vuông là $\\dfrac{x}{4}$, bán kính đường tròn là $r = \\dfrac{60-x}{2\\pi}$.\\\\\n\t\tTổng diện tích $S(x) = \\dfrac{x^2}{16} + \\dfrac{(60-x)^2}{4\\pi}$.\\\\\n\t\tTa có $S'(x) = \\dfrac{x}{8} - \\dfrac{60-x}{2\\pi} = 0 \\Leftrightarrow x = \\dfrac{240}{\\pi + 4} \\approx 33{,}6\\text{ cm}$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "b126bde90d",
      "id6": "2D1C5-2",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "5",
      "lessonName": "Bài 5. Ứng dụng đạo hàm giải quyết vấn đề thực tiễn",
      "level": "C",
      "form": "2",
      "qtype": "SA",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 01",
      "figures": [],
      "stem": "Từ một tấm tôn rộng $30\\text{ cm}$, người ta gấp hai mép (mỗi mép rộng $10\\text{ cm}$) lên tạo thành một máng thoát nước có tiết diện là hình thang cân với đáy nhỏ $10\\text{ cm}$, hai cạnh bên $10\\text{ cm}$ hợp với mặt phẳng nằm ngang của đáy một góc $\\theta$ ($0 < \\theta < 90^\\circ$). Diện tích tiết diện lớn nhất của máng là bao nhiêu centimét vuông (làm tròn đến hàng đơn vị)?",
      "options": [],
      "answer": "130",
      "solution": "Hình thang cân có đáy nhỏ $10$, đáy lớn $10 + 20\\cos\\theta$, chiều cao $10\\sin\\theta$.\\\\\n\t\tDiện tích tiết diện $S(\\theta) = 100\\sin\\theta(1 + \\cos\\theta)$.\\\\\n\t\t$S'(\\theta) = 100(2\\cos^2\\theta + \\cos\\theta - 1) = 0 \\Leftrightarrow \\cos\\theta = \\dfrac{1}{2} \\Rightarrow \\theta = 60^\\circ$.\\\\\n\t\tDiện tích lớn nhất $S_{\\max} = 100\\cdot\\dfrac{\\sqrt{3}}{2}\\cdot\\dfrac{3}{2} = 75\\sqrt{3} \\approx 130\\text{ cm}^2$.",
      "rawLatex": "\\begin{ex}%[2D1C5-2][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 01]\n\tTừ một tấm tôn rộng $30\\text{ cm}$, người ta gấp hai mép (mỗi mép rộng $10\\text{ cm}$) lên tạo thành một máng thoát nước có tiết diện là hình thang cân với đáy nhỏ $10\\text{ cm}$, hai cạnh bên $10\\text{ cm}$ hợp với mặt phẳng nằm ngang của đáy một góc $\\theta$ ($0 < \\theta < 90^\\circ$). Diện tích tiết diện lớn nhất của máng là bao nhiêu centimét vuông (làm tròn đến hàng đơn vị)?\n\t\\shortans{130}\n\t\\loigiai{\n\t\tHình thang cân có đáy nhỏ $10$, đáy lớn $10 + 20\\cos\\theta$, chiều cao $10\\sin\\theta$.\\\\\n\t\tDiện tích tiết diện $S(\\theta) = 100\\sin\\theta(1 + \\cos\\theta)$.\\\\\n\t\t$S'(\\theta) = 100(2\\cos^2\\theta + \\cos\\theta - 1) = 0 \\Leftrightarrow \\cos\\theta = \\dfrac{1}{2} \\Rightarrow \\theta = 60^\\circ$.\\\\\n\t\tDiện tích lớn nhất $S_{\\max} = 100\\cdot\\dfrac{\\sqrt{3}}{2}\\cdot\\dfrac{3}{2} = 75\\sqrt{3} \\approx 130\\text{ cm}^2$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "71e997a423",
      "id6": "2H2H3-2",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "3",
      "lessonName": "Bài 8. Biểu thức tọa độ của các phép toán vectơ",
      "level": "H",
      "form": "2",
      "qtype": "SA",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 01",
      "figures": [],
      "stem": "Trong không gian $Oxyz$, cho hai điểm $A(2;3;1)$ và $B(-1;2;0)$. Điểm $C(a;b;0)$ thuộc mặt phẳng $(Oxy)$ sao cho trọng tâm của tam giác $ABC$ thuộc trục $Oz$. Tính $a\\cdot b$.",
      "options": [],
      "answer": "5",
      "solution": "Trọng tâm $G$ của tam giác $ABC$ thuộc trục $Oz$ khi và chỉ khi\n\t\t$$\\heva{&x_G = \\dfrac{2 - 1 + a}{3} = 0\\\\ &y_G = \\dfrac{3 + 2 + b}{3} = 0} \\Leftrightarrow \\heva{&a = -1\\\\ &b = -5.} \\Rightarrow a\\cdot b = 5.$$",
      "rawLatex": "\\begin{ex}%[2H2H3-2][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 01]\n\tTrong không gian $Oxyz$, cho hai điểm $A(2;3;1)$ và $B(-1;2;0)$. Điểm $C(a;b;0)$ thuộc mặt phẳng $(Oxy)$ sao cho trọng tâm của tam giác $ABC$ thuộc trục $Oz$. Tính $a\\cdot b$.\n\t\\shortans{5}\n\t\\loigiai{\n\t\tTrọng tâm $G$ của tam giác $ABC$ thuộc trục $Oz$ khi và chỉ khi\n\t\t$$\\heva{&x_G = \\dfrac{2 - 1 + a}{3} = 0\\\\ &y_G = \\dfrac{3 + 2 + b}{3} = 0} \\Leftrightarrow \\heva{&a = -1\\\\ &b = -5.} \\Rightarrow a\\cdot b = 5.$$\n\t}\n\\end{ex}"
    },
    {
      "uid": "0ad3d06bab",
      "id6": "2H2V3-4",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "3",
      "lessonName": "Bài 8. Biểu thức tọa độ của các phép toán vectơ",
      "level": "V",
      "form": "4",
      "qtype": "SA",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 01",
      "figures": [],
      "stem": "Trong một phòng thí nghiệm quang học, chọn hệ trục $Oxyz$ (đơn vị: dm) có mặt bàn là mặt phẳng $(Oxy)$. Một nguồn sáng đặt tại $A(0;0;6)$; một tấm gương phẳng nằm trên mặt bàn. Tia sáng từ $A$ phản xạ trên gương tại điểm $M$ rồi đi đến cảm biến đặt tại $B(8;6;2)$. Tính độ dài đoạn $OM$ (dm).",
      "options": [],
      "answer": "7,5",
      "solution": "Lấy $A'(0;0;-6)$ đối xứng với $A$ qua mặt phẳng $(Oxy)$. Theo định luật phản xạ ánh sáng, $M$ là giao điểm của đoạn $A'B$ với $(Oxy)$.\\\\\n\t\tTa có $\\overrightarrow{A'B} = (8;6;8)$, điểm $M \\in A'B$ có tọa độ $(8t; 6t; -6+8t)$.\\\\\n\t\tVì $M \\in (Oxy)$ nên $-6 + 8t = 0 \\Leftrightarrow t = \\dfrac{3}{4} \\Rightarrow M(6; 4{,}5; 0)$.\\\\\n\t\tDo đó $OM = \\sqrt{6^2 + 4{,}5^2} = 7{,}5\\text{ dm}$.",
      "rawLatex": "\\begin{ex}%[2H2V3-4][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 01]\n\tTrong một phòng thí nghiệm quang học, chọn hệ trục $Oxyz$ (đơn vị: dm) có mặt bàn là mặt phẳng $(Oxy)$. Một nguồn sáng đặt tại $A(0;0;6)$; một tấm gương phẳng nằm trên mặt bàn. Tia sáng từ $A$ phản xạ trên gương tại điểm $M$ rồi đi đến cảm biến đặt tại $B(8;6;2)$. Tính độ dài đoạn $OM$ (dm).\n\t\\shortans{7,5}\n\t\\loigiai{\n\t\tLấy $A'(0;0;-6)$ đối xứng với $A$ qua mặt phẳng $(Oxy)$. Theo định luật phản xạ ánh sáng, $M$ là giao điểm của đoạn $A'B$ với $(Oxy)$.\\\\\n\t\tTa có $\\overrightarrow{A'B} = (8;6;8)$, điểm $M \\in A'B$ có tọa độ $(8t; 6t; -6+8t)$.\\\\\n\t\tVì $M \\in (Oxy)$ nên $-6 + 8t = 0 \\Leftrightarrow t = \\dfrac{3}{4} \\Rightarrow M(6; 4{,}5; 0)$.\\\\\n\t\tDo đó $OM = \\sqrt{6^2 + 4{,}5^2} = 7{,}5\\text{ dm}$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "a5caa5f06d",
      "id6": "2D3H2-2",
      "chapter": "2D3",
      "chapterName": "Chương III",
      "lesson": "2",
      "lessonName": "Bài 10. Phương sai và độ lệch chuẩn",
      "level": "H",
      "form": "2",
      "qtype": "SA",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 01",
      "figures": [],
      "stem": "Số cuốn sách mỗi học sinh đọc trong một năm của $40$ học sinh được ghép nhóm như sau:\n\t\n\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tSố cuốn sách & $[1;3)$ & $[3;5)$ & $[5;7)$ & $[7;9)$ & $[9;11)$ \\\\\n\t\t\t\\hline\n\t\t\tSố học sinh & $6$ & $10$ & $14$ & $6$ & $4$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\n\tTính phương sai của mẫu số liệu ghép nhóm trên.",
      "options": [],
      "answer": "5,44",
      "solution": "Giá trị đại diện là $2; 4; 6; 8; 10$. Số trung bình $\\bar{x} = \\dfrac{6\\cdot 2 + 10\\cdot 4 + 14\\cdot 6 + 6\\cdot 8 + 4\\cdot 10}{40} = 5{,}6$.\\\\\n\t\tPhương sai $s^2 = \\dfrac{6\\cdot 4 + 10\\cdot 16 + 14\\cdot 36 + 6\\cdot 64 + 4\\cdot 100}{40} - 5{,}6^2 = 36{,}8 - 31{,}36 = 5{,}44$.",
      "rawLatex": "\\begin{ex}%[2D3H2-2][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 01]\n\tSố cuốn sách mỗi học sinh đọc trong một năm của $40$ học sinh được ghép nhóm như sau:\n\t\\begin{center}\n\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tSố cuốn sách & $[1;3)$ & $[3;5)$ & $[5;7)$ & $[7;9)$ & $[9;11)$ \\\\\n\t\t\t\\hline\n\t\t\tSố học sinh & $6$ & $10$ & $14$ & $6$ & $4$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\\end{center}\n\tTính phương sai của mẫu số liệu ghép nhóm trên.\n\t\\shortans{5,44}\n\t\\loigiai{\n\t\tGiá trị đại diện là $2; 4; 6; 8; 10$. Số trung bình $\\bar{x} = \\dfrac{6\\cdot 2 + 10\\cdot 4 + 14\\cdot 6 + 6\\cdot 8 + 4\\cdot 10}{40} = 5{,}6$.\\\\\n\t\tPhương sai $s^2 = \\dfrac{6\\cdot 4 + 10\\cdot 16 + 14\\cdot 36 + 6\\cdot 64 + 4\\cdot 100}{40} - 5{,}6^2 = 36{,}8 - 31{,}36 = 5{,}44$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "3b43cc2980",
      "id6": "2D1N1-2",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "1",
      "lessonName": "Bài 1. Tính đơn điệu và cực trị của hàm số",
      "level": "N",
      "form": "2",
      "qtype": "MC",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 02",
      "figures": [
        "figures/fig_3d6216ad9499.svg"
      ],
      "stem": "Cho hàm số $y=f(x)$ có đồ thị là đường cong trong hình bên. Hàm số đã cho đồng biến trên khoảng nào dưới đây?",
      "options": [
        {
          "label": "A",
          "text": "$(-\\infty;-1)$",
          "isTrue": true
        },
        {
          "label": "B",
          "text": "$(-\\infty;+\\infty)$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$(-2;0)$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$(-\\infty;2)$",
          "isTrue": false
        }
      ],
      "answer": "A",
      "solution": "Từ đồ thị, trên khoảng $(-\\infty;-1)$ đồ thị đi lên từ trái sang phải nên hàm số đồng biến trên $(-\\infty;-1)$.",
      "rawLatex": "\\begin{ex}%[2D1N1-2][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 02]\n\t\\immini{\n\t\tCho hàm số $y=f(x)$ có đồ thị là đường cong trong hình bên. Hàm số đã cho đồng biến trên khoảng nào dưới đây?\n\t\t\\choice\n\t\t{\\True $(-\\infty;-1)$}\n\t\t{$(-\\infty;+\\infty)$}\n\t\t{$(-2;0)$}\n\t\t{$(-\\infty;2)$}\n\t}{\n\t\t\\begin{tikzpicture}[scale=0.52, >=stealth, font=\\footnotesize]\n\t\t\t\\draw[->] (-3.8,0) -- (2.6,0) node[below]{$x$};\n\t\t\t\\draw[->] (0,-1.8) -- (0,4.5) node[left]{$y$};\n\t\t\t\\node[below right] at (0,0) {$O$};\n\t\t\t\\draw[dashed] (-1,-1.8) -- (-1,4.3);\n\t\t\t\\draw[dashed] (-3.8,2) -- (2.4,2);\n\t\t\t\\node[below left] at (-1,0) {$-1$};\n\t\t\t\\node[above left] at (0,2) {$2$};\n\t\t\t\\draw[thick, smooth, samples=80, domain=-3.8:-1.4] plot (\\x, {(2*\\x + 1)/(\\x + 1)});\n\t\t\t\\draw[thick, smooth, samples=80, domain=-0.65:2.4] plot (\\x, {(2*\\x + 1)/(\\x + 1)});\n\t\t\\end{tikzpicture}\n\t}\n\t\\loigiai{\n\t\tTừ đồ thị, trên khoảng $(-\\infty;-1)$ đồ thị đi lên từ trái sang phải nên hàm số đồng biến trên $(-\\infty;-1)$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "3c917e7ee0",
      "id6": "2D1N1-2",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "1",
      "lessonName": "Bài 1. Tính đơn điệu và cực trị của hàm số",
      "level": "N",
      "form": "2",
      "qtype": "MC",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 02",
      "figures": [
        "figures/fig_e8f556e8d010.svg"
      ],
      "stem": "Cho hàm số $y=f(x)$ có đồ thị như hình bên. Giá trị cực tiểu của hàm số đã cho bằng",
      "options": [
        {
          "label": "A",
          "text": "$4$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$0$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$3$",
          "isTrue": true
        },
        {
          "label": "D",
          "text": "$-1$",
          "isTrue": false
        }
      ],
      "answer": "C",
      "solution": "Từ đồ thị, hàm số đạt cực tiểu tại điểm $(0;3)$ nên giá trị cực tiểu bằng $3$.",
      "rawLatex": "\\begin{ex}%[2D1N1-2][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 02]\n\t\\immini{\n\t\tCho hàm số $y=f(x)$ có đồ thị như hình bên. Giá trị cực tiểu của hàm số đã cho bằng\n\t\t\\choice\n\t\t{$4$}\n\t\t{$0$}\n\t\t{\\True $3$}\n\t\t{$-1$}\n\t}{\n\t\t\\begin{tikzpicture}[scale=0.52, >=stealth, font=\\footnotesize]\n\t\t\t\\draw[->] (-2.4,0) -- (2.4,0) node[below]{$x$};\n\t\t\t\\draw[->] (0,-1.4) -- (0,5.4) node[right]{$y$};\n\t\t\t\\node[above right] at (0,0) {$O$};\n\t\t\t\\draw[thick, smooth, samples=100, domain=-1.82:1.82] plot (\\x, {-(\\x)^4 + 2*(\\x)^2 + 3});\n\t\t\t\\draw[dashed] (-1,0) node[below]{$-1$} -- (-1,4) -- (1,4) -- (1,0) node[below]{$1$};\n\t\t\t\\node[above left] at (0,4) {$4$};\n\t\t\t\\node[below left] at (0,3) {$3$};\n\t\t\\end{tikzpicture}\n\t}\n\t\\loigiai{\n\t\tTừ đồ thị, hàm số đạt cực tiểu tại điểm $(0;3)$ nên giá trị cực tiểu bằng $3$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "8092d0ef6f",
      "id6": "2D1N2-2",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "2",
      "lessonName": "Bài 2. Giá trị lớn nhất và giá trị nhỏ nhất của hàm số",
      "level": "N",
      "form": "2",
      "qtype": "MC",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 02",
      "figures": [
        "figures/fig_d6490147c9e3.svg"
      ],
      "stem": "Cho hàm số $y=f(x)$ liên tục trên đoạn $[-1;3]$ và có bảng biến thiên như bên. Giá trị lớn nhất của hàm số trên đoạn $[-1;3]$ bằng",
      "options": [
        {
          "label": "A",
          "text": "$2$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$3$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$-2$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$6$",
          "isTrue": true
        }
      ],
      "answer": "D",
      "solution": "Từ bảng biến thiên trên đoạn $[-1;3]$, giá trị lớn nhất của hàm số là $6$ (đạt tại $x=3$).",
      "rawLatex": "\\begin{ex}%[2D1N2-2][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 02]\n\tCho hàm số $y=f(x)$ liên tục trên đoạn $[-1;3]$ và có bảng biến thiên như bên. Giá trị lớn nhất của hàm số trên đoạn $[-1;3]$ bằng\n\t\\begin{center}\n\t\t\\begin{tikzpicture}\n\t\t\t\\tkzTabInit[nocadre=false, lgt=1.0, espcl=2.2, deltacl=0.5]\n\t\t\t{$x$/0.7, $y'$/0.7, $y$/1.8}\n\t\t\t{$-1$, $1$, $3$}\n\t\t\t\\tkzTabLine{,-,0,+,}\n\t\t\t\\tkzTabVar{+/$2$, -/$-2$, +/$6$}\n\t\t\\end{tikzpicture}\n\t\\end{center}\n\t\\choice\n\t{$2$}\n\t{$3$}\n\t{$-2$}\n\t{\\True $6$}\n\t\\loigiai{\n\t\tTừ bảng biến thiên trên đoạn $[-1;3]$, giá trị lớn nhất của hàm số là $6$ (đạt tại $x=3$).\n\t}\n\\end{ex}"
    },
    {
      "uid": "1b2b02b4e9",
      "id6": "2D1N3-1",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "3",
      "lessonName": "Bài 3. Đường tiệm cận của đồ thị hàm số",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 02",
      "figures": [],
      "stem": "Tiệm cận ngang của đồ thị hàm số $y = \\dfrac{4x+1}{2x-6}$ là đường thẳng",
      "options": [
        {
          "label": "A",
          "text": "$y = 4$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$y = 2$",
          "isTrue": true
        },
        {
          "label": "C",
          "text": "$x = 3$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$y = -\\dfrac{1}{6}$",
          "isTrue": false
        }
      ],
      "answer": "B",
      "solution": "Ta có $\\lim\\limits_{x \\to \\pm\\infty} \\dfrac{4x+1}{2x-6} = \\dfrac{4}{2} = 2$ nên tiệm cận ngang là $y = 2$.",
      "rawLatex": "\\begin{ex}%[2D1N3-1][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 02]\n\tTiệm cận ngang của đồ thị hàm số $y = \\dfrac{4x+1}{2x-6}$ là đường thẳng\n\t\\choice\n\t{$y = 4$}\n\t{\\True $y = 2$}\n\t{$x = 3$}\n\t{$y = -\\dfrac{1}{6}$}\n\t\\loigiai{\n\t\tTa có $\\lim\\limits_{x \\to \\pm\\infty} \\dfrac{4x+1}{2x-6} = \\dfrac{4}{2} = 2$ nên tiệm cận ngang là $y = 2$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "68cde719eb",
      "id6": "2D1N4-1",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "4",
      "lessonName": "Bài 4. Khảo sát sự biến thiên và vẽ đồ thị của hàm số",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 02",
      "figures": [
        "figures/fig_40c4b8bf16bb.svg"
      ],
      "stem": "Đường cong trong hình bên là đồ thị của hàm số nào dưới đây?",
      "options": [
        {
          "label": "A",
          "text": "$y = -x^3 - 3x^2 - 2$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$y = x^3 - 3x^2 - 2$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$y = x^3 + 3x^2 + 2$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$y = x^3 + 3x^2 - 2$",
          "isTrue": true
        }
      ],
      "answer": "D",
      "solution": "Đồ thị có $a > 0$, đạt cực đại tại $(-2;2)$ và cực tiểu tại $(0;-2)$ nên là đồ thị hàm số $y = x^3 + 3x^2 - 2$.",
      "rawLatex": "\\begin{ex}%[2D1N4-1][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 02]\n\t\\immini{\n\t\tĐường cong trong hình bên là đồ thị của hàm số nào dưới đây?\n\t\t\\choice\n\t\t{$y = -x^3 - 3x^2 - 2$}\n\t\t{$y = x^3 - 3x^2 - 2$}\n\t\t{$y = x^3 + 3x^2 + 2$}\n\t\t{\\True $y = x^3 + 3x^2 - 2$}\n\t}{\n\t\t\\begin{tikzpicture}[scale=0.52, >=stealth, font=\\footnotesize]\n\t\t\t\\draw[->] (-3.4,0) -- (1.8,0) node[below]{$x$};\n\t\t\t\\draw[->] (0,-2.8) -- (0,3.2) node[right]{$y$};\n\t\t\t\\node[above left] at (0,0) {$O$};\n\t\t\t\\draw[thick, smooth, samples=100, domain=-3.12:1.12] plot (\\x, {(\\x)^3 + 3*(\\x)^2 - 2});\n\t\t\t\\draw[dashed] (-2,0) node[below]{$-2$} -- (-2,2) -- (0,2) node[right]{$2$};\n\t\t\t\\node[left] at (0,-2) {$-2$};\n\t\t\\end{tikzpicture}\n\t}\n\t\\loigiai{\n\t\tĐồ thị có $a > 0$, đạt cực đại tại $(-2;2)$ và cực tiểu tại $(0;-2)$ nên là đồ thị hàm số $y = x^3 + 3x^2 - 2$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "30fa32ae5d",
      "id6": "2H2N1-1",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "1",
      "lessonName": "Bài 6. Vectơ trong không gian",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 02",
      "figures": [],
      "stem": "Cho hình hộp $ABCD.A'B'C'D'$. Vectơ $\\overrightarrow{AB} - \\overrightarrow{AD}$ bằng vectơ nào dưới đây?",
      "options": [
        {
          "label": "A",
          "text": "$\\overrightarrow{DB}$",
          "isTrue": true
        },
        {
          "label": "B",
          "text": "$\\overrightarrow{BD}$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$\\overrightarrow{AC}$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$\\overrightarrow{B'D'}$",
          "isTrue": false
        }
      ],
      "answer": "A",
      "solution": "Theo quy tắc hiệu vectơ, $\\overrightarrow{AB} - \\overrightarrow{AD} = \\overrightarrow{DB}$.",
      "rawLatex": "\\begin{ex}%[2H2N1-1][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 02]\n\tCho hình hộp $ABCD.A'B'C'D'$. Vectơ $\\overrightarrow{AB} - \\overrightarrow{AD}$ bằng vectơ nào dưới đây?\n\t\\choice\n\t{\\True $\\overrightarrow{DB}$}\n\t{$\\overrightarrow{BD}$}\n\t{$\\overrightarrow{AC}$}\n\t{$\\overrightarrow{B'D'}$}\n\t\\loigiai{\n\t\tTheo quy tắc hiệu vectơ, $\\overrightarrow{AB} - \\overrightarrow{AD} = \\overrightarrow{DB}$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "26b062f02e",
      "id6": "2H2N3-1",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "3",
      "lessonName": "Bài 8. Biểu thức tọa độ của các phép toán vectơ",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 02",
      "figures": [],
      "stem": "Trong không gian $Oxyz$, cho điểm $A(2;-1;3)$ và vectơ $\\overrightarrow{AB} = (1;2;-4)$. Tọa độ của điểm $B$ là",
      "options": [
        {
          "label": "A",
          "text": "$(1;-3;7)$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$(-1;-2;4)$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$(3;1;-1)$",
          "isTrue": true
        },
        {
          "label": "D",
          "text": "$(2;-2;-12)$",
          "isTrue": false
        }
      ],
      "answer": "C",
      "solution": "Ta có $B = A + \\overrightarrow{AB} = (2+1; -1+2; 3-4) = (3;1;-1)$.",
      "rawLatex": "\\begin{ex}%[2H2N3-1][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 02]\n\tTrong không gian $Oxyz$, cho điểm $A(2;-1;3)$ và vectơ $\\overrightarrow{AB} = (1;2;-4)$. Tọa độ của điểm $B$ là\n\t\\choice\n\t{$(1;-3;7)$}\n\t{$(-1;-2;4)$}\n\t{\\True $(3;1;-1)$}\n\t{$(2;-2;-12)$}\n\t\\loigiai{\n\t\tTa có $B = A + \\overrightarrow{AB} = (2+1; -1+2; 3-4) = (3;1;-1)$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "4b94d70efa",
      "id6": "2D3N1-1",
      "chapter": "2D3",
      "chapterName": "Chương III",
      "lesson": "1",
      "lessonName": "Bài 9. Khoảng biến thiên và khoảng tứ phân vị",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 02",
      "figures": [],
      "stem": "Thời gian ngủ mỗi đêm (đơn vị: giờ) của $40$ học sinh lớp 12D được khảo sát như sau:\n\t\n\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tThời gian (giờ) & $[6;7)$ & $[7;8)$ & $[8;9)$ & $[9;10)$ & $[10;11)$ \\\\\n\t\t\t\\hline\n\t\t\tSố học sinh & $4$ & $8$ & $16$ & $8$ & $4$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\n\tKhoảng biến thiên của mẫu số liệu ghép nhóm trên bằng",
      "options": [
        {
          "label": "A",
          "text": "$5$",
          "isTrue": true
        },
        {
          "label": "B",
          "text": "$11$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$16$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$4$",
          "isTrue": false
        }
      ],
      "answer": "A",
      "solution": "Khoảng biến thiên $R = 11 - 6 = 5$.",
      "rawLatex": "\\begin{ex}%[2D3N1-1][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 02]\n\tThời gian ngủ mỗi đêm (đơn vị: giờ) của $40$ học sinh lớp 12D được khảo sát như sau:\n\t\\begin{center}\n\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tThời gian (giờ) & $[6;7)$ & $[7;8)$ & $[8;9)$ & $[9;10)$ & $[10;11)$ \\\\\n\t\t\t\\hline\n\t\t\tSố học sinh & $4$ & $8$ & $16$ & $8$ & $4$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\\end{center}\n\tKhoảng biến thiên của mẫu số liệu ghép nhóm trên bằng\n\t\\choice\n\t{\\True $5$}\n\t{$11$}\n\t{$16$}\n\t{$4$}\n\t\\loigiai{\n\t\tKhoảng biến thiên $R = 11 - 6 = 5$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "daf3e15cce",
      "id6": "2D3N1-2",
      "chapter": "2D3",
      "chapterName": "Chương III",
      "lesson": "1",
      "lessonName": "Bài 9. Khoảng biến thiên và khoảng tứ phân vị",
      "level": "N",
      "form": "2",
      "qtype": "MC",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 02",
      "figures": [],
      "stem": "Thời gian ngủ mỗi đêm (đơn vị: giờ) của $40$ học sinh lớp 12D được khảo sát như sau:\n\t\n\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tThời gian (giờ) & $[6;7)$ & $[7;8)$ & $[8;9)$ & $[9;10)$ & $[10;11)$ \\\\\n\t\t\t\\hline\n\t\t\tSố học sinh & $4$ & $8$ & $16$ & $8$ & $4$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\n\tNhóm chứa tứ phân vị thứ nhất của mẫu số liệu trên là",
      "options": [
        {
          "label": "A",
          "text": "$[6;7)$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$[8;9)$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$[9;10)$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$[7;8)$",
          "isTrue": true
        }
      ],
      "answer": "D",
      "solution": "Ta có $\\dfrac{n}{4} = 10$. Tần số tích lũy lần lượt là $4; 12; 28; 36; 40$, nên $Q_1$ thuộc nhóm $[7;8)$.",
      "rawLatex": "\\begin{ex}%[2D3N1-2][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 02]\n\tThời gian ngủ mỗi đêm (đơn vị: giờ) của $40$ học sinh lớp 12D được khảo sát như sau:\n\t\\begin{center}\n\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tThời gian (giờ) & $[6;7)$ & $[7;8)$ & $[8;9)$ & $[9;10)$ & $[10;11)$ \\\\\n\t\t\t\\hline\n\t\t\tSố học sinh & $4$ & $8$ & $16$ & $8$ & $4$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\\end{center}\n\tNhóm chứa tứ phân vị thứ nhất của mẫu số liệu trên là\n\t\\choice\n\t{$[6;7)$}\n\t{$[8;9)$}\n\t{$[9;10)$}\n\t{\\True $[7;8)$}\n\t\\loigiai{\n\t\tTa có $\\dfrac{n}{4} = 10$. Tần số tích lũy lần lượt là $4; 12; 28; 36; 40$, nên $Q_1$ thuộc nhóm $[7;8)$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "103aa70deb",
      "id6": "2D3N2-1",
      "chapter": "2D3",
      "chapterName": "Chương III",
      "lesson": "2",
      "lessonName": "Bài 10. Phương sai và độ lệch chuẩn",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 02",
      "figures": [],
      "stem": "Khẳng định nào sau đây đúng về độ lệch chuẩn của một mẫu số liệu ghép nhóm?",
      "options": [
        {
          "label": "A",
          "text": "Độ lệch chuẩn càng lớn thì các số liệu càng tập trung quanh số trung bình",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "Độ lệch chuẩn càng lớn thì các số liệu càng phân tán",
          "isTrue": true
        },
        {
          "label": "C",
          "text": "Độ lệch chuẩn luôn lớn hơn số trung bình",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "Độ lệch chuẩn có thể nhận giá trị âm",
          "isTrue": false
        }
      ],
      "answer": "B",
      "solution": "Độ lệch chuẩn đo mức độ phân tán của dữ liệu quanh số trung bình; độ lệch chuẩn càng lớn thì các số liệu càng phân tán.",
      "rawLatex": "\\begin{ex}%[2D3N2-1][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 02]\n\tKhẳng định nào sau đây đúng về độ lệch chuẩn của một mẫu số liệu ghép nhóm?\n\t\\choice\n\t{Độ lệch chuẩn càng lớn thì các số liệu càng tập trung quanh số trung bình}\n\t{\\True Độ lệch chuẩn càng lớn thì các số liệu càng phân tán}\n\t{Độ lệch chuẩn luôn lớn hơn số trung bình}\n\t{Độ lệch chuẩn có thể nhận giá trị âm}\n\t\\loigiai{\n\t\tĐộ lệch chuẩn đo mức độ phân tán của dữ liệu quanh số trung bình; độ lệch chuẩn càng lớn thì các số liệu càng phân tán.\n\t}\n\\end{ex}"
    },
    {
      "uid": "31d5f2d900",
      "id6": "2D1H1-1",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "1",
      "lessonName": "Bài 1. Tính đơn điệu và cực trị của hàm số",
      "level": "H",
      "form": "1",
      "qtype": "MC",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 02",
      "figures": [],
      "stem": "Điểm cực đại của đồ thị hàm số $y = -x^3 + 6x^2 - 9x + 4$ là",
      "options": [
        {
          "label": "A",
          "text": "$(1;0)$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$(3;0)$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$(3;4)$",
          "isTrue": true
        },
        {
          "label": "D",
          "text": "$(4;3)$",
          "isTrue": false
        }
      ],
      "answer": "C",
      "solution": "Ta có $y' = -3x^2 + 12x - 9 = 0 \\Leftrightarrow x = 1$ hoặc $x = 3$.\\\\\n\t\tQua $x = 3$, $y'$ đổi dấu từ dương sang âm và $y(3) = 4$ nên điểm cực đại của đồ thị là $(3;4)$.",
      "rawLatex": "\\begin{ex}%[2D1H1-1][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 02]\n\tĐiểm cực đại của đồ thị hàm số $y = -x^3 + 6x^2 - 9x + 4$ là\n\t\\choice\n\t{$(1;0)$}\n\t{$(3;0)$}\n\t{\\True $(3;4)$}\n\t{$(4;3)$}\n\t\\loigiai{\n\t\tTa có $y' = -3x^2 + 12x - 9 = 0 \\Leftrightarrow x = 1$ hoặc $x = 3$.\\\\\n\t\tQua $x = 3$, $y'$ đổi dấu từ dương sang âm và $y(3) = 4$ nên điểm cực đại của đồ thị là $(3;4)$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "21f8ba06c2",
      "id6": "2H2H3-3",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "3",
      "lessonName": "Bài 8. Biểu thức tọa độ của các phép toán vectơ",
      "level": "H",
      "form": "3",
      "qtype": "MC",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 02",
      "figures": [],
      "stem": "Trong không gian $Oxyz$, cho ba điểm $A(1;0;1)$, $B(2;1;3)$ và $C(0;2;1)$. Côsin của góc giữa hai vectơ $\\overrightarrow{AB}$ và $\\overrightarrow{AC}$ bằng",
      "options": [
        {
          "label": "A",
          "text": "$\\dfrac{1}{\\sqrt{30}}$",
          "isTrue": true
        },
        {
          "label": "B",
          "text": "$-\\dfrac{1}{\\sqrt{30}}$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$\\dfrac{1}{30}$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$\\dfrac{2}{\\sqrt{30}}$",
          "isTrue": false
        }
      ],
      "answer": "A",
      "solution": "Ta có $\\overrightarrow{AB} = (1;1;2)$, $\\overrightarrow{AC} = (-1;2;0)$.\\\\\n\t\tSuy ra $\\cos\\left(\\overrightarrow{AB},\\overrightarrow{AC}\\right) = \\dfrac{1\\cdot(-1) + 1\\cdot 2 + 2\\cdot 0}{\\sqrt{6}\\cdot\\sqrt{5}} = \\dfrac{1}{\\sqrt{30}}$.",
      "rawLatex": "\\begin{ex}%[2H2H3-3][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 02]\n\tTrong không gian $Oxyz$, cho ba điểm $A(1;0;1)$, $B(2;1;3)$ và $C(0;2;1)$. Côsin của góc giữa hai vectơ $\\overrightarrow{AB}$ và $\\overrightarrow{AC}$ bằng\n\t\\choice\n\t{\\True $\\dfrac{1}{\\sqrt{30}}$}\n\t{$-\\dfrac{1}{\\sqrt{30}}$}\n\t{$\\dfrac{1}{30}$}\n\t{$\\dfrac{2}{\\sqrt{30}}$}\n\t\\loigiai{\n\t\tTa có $\\overrightarrow{AB} = (1;1;2)$, $\\overrightarrow{AC} = (-1;2;0)$.\\\\\n\t\tSuy ra $\\cos\\left(\\overrightarrow{AB},\\overrightarrow{AC}\\right) = \\dfrac{1\\cdot(-1) + 1\\cdot 2 + 2\\cdot 0}{\\sqrt{6}\\cdot\\sqrt{5}} = \\dfrac{1}{\\sqrt{30}}$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "1b88e0cf18",
      "id6": "2D1H1-1",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "1",
      "lessonName": "Bài 1. Tính đơn điệu và cực trị của hàm số",
      "level": "H",
      "form": "1",
      "qtype": "TF",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 02",
      "figures": [],
      "stem": "Cho hàm số $f(x) = x^4 - 8x^2 + 2$.",
      "options": [
        {
          "label": "a",
          "text": "$f'(x) = 4x^3 - 16x$",
          "isTrue": true
        },
        {
          "label": "b",
          "text": "Hàm số đạt cực tiểu tại $x = 0$",
          "isTrue": false
        },
        {
          "label": "c",
          "text": "Hàm số nghịch biến trên khoảng $(0;2)$",
          "isTrue": true
        },
        {
          "label": "d",
          "text": "Giá trị lớn nhất của hàm số trên đoạn $[-1;3]$ bằng $2$",
          "isTrue": false
        }
      ],
      "answer": "ĐSĐS",
      "solution": "\\begin{itemchoice}\n\t\t\t\\itemch Đúng. $f'(x) = 4x^3 - 16x$.\n\t\t\t\\itemch Sai. $f'(x) = 0 \\Leftrightarrow x = 0$ hoặc $x = \\pm 2$. Qua $x = 0$, $f'(x)$ đổi dấu từ dương sang âm nên hàm số đạt cực đại tại $x = 0$.\n\t\t\t\\itemch Đúng. Trên khoảng $(0;2)$, $f'(x) < 0$ nên hàm số nghịch biến.\n\t\t\t\\itemch Sai. Tính $f(-1) = -5$, $f(0) = 2$, $f(2) = -14$, $f(3) = 11$. Vậy $\\max\\limits_{[-1;3]} f(x) = 11 \\neq 2$.\n\t\t\\end{itemchoice}",
      "rawLatex": "\\begin{ex}%[2D1H1-1][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 02]\n\tCho hàm số $f(x) = x^4 - 8x^2 + 2$.\n\t\\choiceTF\n\t{\\True $f'(x) = 4x^3 - 16x$}\n\t{Hàm số đạt cực tiểu tại $x = 0$}\n\t{\\True Hàm số nghịch biến trên khoảng $(0;2)$}\n\t{Giá trị lớn nhất của hàm số trên đoạn $[-1;3]$ bằng $2$}\n\t\\loigiai{\n\t\t\\begin{itemchoice}\n\t\t\t\\itemch Đúng. $f'(x) = 4x^3 - 16x$.\n\t\t\t\\itemch Sai. $f'(x) = 0 \\Leftrightarrow x = 0$ hoặc $x = \\pm 2$. Qua $x = 0$, $f'(x)$ đổi dấu từ dương sang âm nên hàm số đạt cực đại tại $x = 0$.\n\t\t\t\\itemch Đúng. Trên khoảng $(0;2)$, $f'(x) < 0$ nên hàm số nghịch biến.\n\t\t\t\\itemch Sai. Tính $f(-1) = -5$, $f(0) = 2$, $f(2) = -14$, $f(3) = 11$. Vậy $\\max\\limits_{[-1;3]} f(x) = 11 \\neq 2$.\n\t\t\\end{itemchoice}\n\t}\n\\end{ex}"
    },
    {
      "uid": "3fae4abd5b",
      "id6": "2D1V5-1",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "5",
      "lessonName": "Bài 5. Ứng dụng đạo hàm giải quyết vấn đề thực tiễn",
      "level": "V",
      "form": "1",
      "qtype": "TF",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 02",
      "figures": [],
      "stem": "Một tàu chở hàng chạy ngược dòng trên đoạn sông dài $100\\text{ km}$ với vận tốc (so với bờ) không đổi là $v$ (km/h), $v > 0$. Chi phí nhiên liệu mỗi giờ là $0{,}6v^2$ (nghìn đồng), các chi phí khác là $540$ nghìn đồng mỗi giờ. Gọi $C(v)$ (nghìn đồng) là tổng chi phí cho cả quãng đường.",
      "options": [
        {
          "label": "a",
          "text": "Thời gian tàu chạy hết quãng đường là $\\dfrac{100}{v}$ giờ",
          "isTrue": true
        },
        {
          "label": "b",
          "text": "Khi $v = 20\\text{ km/h}$ thì tổng chi phí là $3{,}6$ triệu đồng",
          "isTrue": false
        },
        {
          "label": "c",
          "text": "Hàm số $C(v)$ nghịch biến trên khoảng $(0;30)$",
          "isTrue": true
        },
        {
          "label": "d",
          "text": "Tổng chi phí thấp nhất cho cả quãng đường là $3{,}6$ triệu đồng",
          "isTrue": true
        }
      ],
      "answer": "ĐSĐĐ",
      "solution": "Ta có $C(v) = \\dfrac{100}{v}\\left(0{,}6v^2 + 540\\right) = 60v + \\dfrac{54000}{v}$ (nghìn đồng).\n\t\t\\begin{itemchoice}\n\t\t\t\\itemch Đúng. Thời gian chạy hết quãng đường là $\\dfrac{100}{v}$ giờ.\n\t\t\t\\itemch Sai. $C(20) = 1200 + 2700 = 3900$ nghìn đồng $= 3{,}9$ triệu đồng.\n\t\t\t\\itemch Đúng. $C'(v) = 60 - \\dfrac{54000}{v^2} < 0 \\Leftrightarrow 0 < v < 30$.\n\t\t\t\\itemch Đúng. Chi phí nhỏ nhất đạt tại $v = 30$: $C(30) = 1800 + 1800 = 3600$ nghìn đồng $= 3{,}6$ triệu đồng.\n\t\t\\end{itemchoice}",
      "rawLatex": "\\begin{ex}%[2D1V5-1][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 02]\n\tMột tàu chở hàng chạy ngược dòng trên đoạn sông dài $100\\text{ km}$ với vận tốc (so với bờ) không đổi là $v$ (km/h), $v > 0$. Chi phí nhiên liệu mỗi giờ là $0{,}6v^2$ (nghìn đồng), các chi phí khác là $540$ nghìn đồng mỗi giờ. Gọi $C(v)$ (nghìn đồng) là tổng chi phí cho cả quãng đường.\n\t\\choiceTF\n\t{\\True Thời gian tàu chạy hết quãng đường là $\\dfrac{100}{v}$ giờ}\n\t{Khi $v = 20\\text{ km/h}$ thì tổng chi phí là $3{,}6$ triệu đồng}\n\t{\\True Hàm số $C(v)$ nghịch biến trên khoảng $(0;30)$}\n\t{\\True Tổng chi phí thấp nhất cho cả quãng đường là $3{,}6$ triệu đồng}\n\t\\loigiai{\n\t\tTa có $C(v) = \\dfrac{100}{v}\\left(0{,}6v^2 + 540\\right) = 60v + \\dfrac{54000}{v}$ (nghìn đồng).\n\t\t\\begin{itemchoice}\n\t\t\t\\itemch Đúng. Thời gian chạy hết quãng đường là $\\dfrac{100}{v}$ giờ.\n\t\t\t\\itemch Sai. $C(20) = 1200 + 2700 = 3900$ nghìn đồng $= 3{,}9$ triệu đồng.\n\t\t\t\\itemch Đúng. $C'(v) = 60 - \\dfrac{54000}{v^2} < 0 \\Leftrightarrow 0 < v < 30$.\n\t\t\t\\itemch Đúng. Chi phí nhỏ nhất đạt tại $v = 30$: $C(30) = 1800 + 1800 = 3600$ nghìn đồng $= 3{,}6$ triệu đồng.\n\t\t\\end{itemchoice}\n\t}\n\\end{ex}"
    },
    {
      "uid": "3df1d487e2",
      "id6": "2H2H3-3",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "3",
      "lessonName": "Bài 8. Biểu thức tọa độ của các phép toán vectơ",
      "level": "H",
      "form": "3",
      "qtype": "TF",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 02",
      "figures": [],
      "stem": "Một cột ăng-ten thẳng đứng cao $12\\text{ m}$ được giữ bởi các dây néo căng thẳng. Chọn hệ trục $Oxyz$ (đơn vị: mét) có gốc $O$ là chân cột, mặt đất là mặt phẳng $(Oxy)$, đỉnh cột là $T(0;0;12)$. Hai dây néo nối $T$ với các điểm neo $A(9;0;0)$ và $B(0;-16;0)$ trên mặt đất.",
      "options": [
        {
          "label": "a",
          "text": "$\\overrightarrow{TA} = (9;0;-12)$",
          "isTrue": true
        },
        {
          "label": "b",
          "text": "Điểm neo $A$ thuộc trục $Oy$",
          "isTrue": false
        },
        {
          "label": "c",
          "text": "Dây néo $TA$ dài $15\\text{ m}$",
          "isTrue": true
        },
        {
          "label": "d",
          "text": "Góc giữa hai dây néo $TA$ và $TB$ xấp xỉ $61^\\circ$",
          "isTrue": true
        }
      ],
      "answer": "ĐSĐĐ",
      "solution": "\\begin{itemchoice}\n\t\t\t\\itemch Đúng. $\\overrightarrow{TA} = (9;0;-12)$.\n\t\t\t\\itemch Sai. Điểm $A(9;0;0)$ thuộc trục $Ox$.\n\t\t\t\\itemch Đúng. $TA = \\sqrt{9^2 + 0^2 + (-12)^2} = 15\\text{ m}$.\n\t\t\t\\itemch Đúng. $\\overrightarrow{TB} = (0;-16;-12)$, $TB = 20$. $\\cos\\widehat{ATB} = \\dfrac{144}{15\\cdot 20} = 0{,}48 \\Rightarrow \\widehat{ATB} \\approx 61{,}3^\\circ \\approx 61^\\circ$.\n\t\t\\end{itemchoice}",
      "rawLatex": "\\begin{ex}%[2H2H3-3][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 02]\n\tMột cột ăng-ten thẳng đứng cao $12\\text{ m}$ được giữ bởi các dây néo căng thẳng. Chọn hệ trục $Oxyz$ (đơn vị: mét) có gốc $O$ là chân cột, mặt đất là mặt phẳng $(Oxy)$, đỉnh cột là $T(0;0;12)$. Hai dây néo nối $T$ với các điểm neo $A(9;0;0)$ và $B(0;-16;0)$ trên mặt đất.\n\t\\choiceTF\n\t{\\True $\\overrightarrow{TA} = (9;0;-12)$}\n\t{Điểm neo $A$ thuộc trục $Oy$}\n\t{\\True Dây néo $TA$ dài $15\\text{ m}$}\n\t{\\True Góc giữa hai dây néo $TA$ và $TB$ xấp xỉ $61^\\circ$}\n\t\\loigiai{\n\t\t\\begin{itemchoice}\n\t\t\t\\itemch Đúng. $\\overrightarrow{TA} = (9;0;-12)$.\n\t\t\t\\itemch Sai. Điểm $A(9;0;0)$ thuộc trục $Ox$.\n\t\t\t\\itemch Đúng. $TA = \\sqrt{9^2 + 0^2 + (-12)^2} = 15\\text{ m}$.\n\t\t\t\\itemch Đúng. $\\overrightarrow{TB} = (0;-16;-12)$, $TB = 20$. $\\cos\\widehat{ATB} = \\dfrac{144}{15\\cdot 20} = 0{,}48 \\Rightarrow \\widehat{ATB} \\approx 61{,}3^\\circ \\approx 61^\\circ$.\n\t\t\\end{itemchoice}\n\t}\n\\end{ex}"
    },
    {
      "uid": "5af7fee696",
      "id6": "2D3H2-2",
      "chapter": "2D3",
      "chapterName": "Chương III",
      "lesson": "2",
      "lessonName": "Bài 10. Phương sai và độ lệch chuẩn",
      "level": "H",
      "form": "2",
      "qtype": "TF",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 02",
      "figures": [],
      "stem": "Năng suất lúa (đơn vị: tạ/ha) của $40$ thửa ruộng được thống kê như sau:\n\t\n\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tNăng suất (tạ/ha) & $[30;35)$ & $[35;40)$ & $[40;45)$ & $[45;50)$ & $[50;55)$ \\\\\n\t\t\t\\hline\n\t\t\tSố thửa ruộng & $4$ & $12$ & $14$ & $6$ & $4$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}",
      "options": [
        {
          "label": "a",
          "text": "Giá trị đại diện của nhóm $[40;45)$ là $42{,}5$",
          "isTrue": true
        },
        {
          "label": "b",
          "text": "Tứ phân vị thứ nhất của mẫu số liệu thuộc nhóm $[35;40)$",
          "isTrue": true
        },
        {
          "label": "c",
          "text": "Tứ phân vị thứ ba của mẫu số liệu là $Q_3 = 46$",
          "isTrue": false
        },
        {
          "label": "d",
          "text": "Phương sai của mẫu số liệu xấp xỉ $30{,}69$",
          "isTrue": true
        }
      ],
      "answer": "ĐĐSĐ",
      "solution": "\\begin{itemchoice}\n\t\t\t\\itemch Đúng. $\\dfrac{40+45}{2} = 42{,}5$.\n\t\t\t\\itemch Đúng. $\\dfrac{n}{4} = 10$, tần số tích lũy $4; 16; 30; 36; 40$ nên $Q_1 \\in [35;40)$.\n\t\t\t\\itemch Sai. $\\dfrac{3n}{4} = 30$ (đúng bằng tần số tích lũy cuối nhóm $[40;45)$) nên $Q_3 = 45 \\neq 46$.\n\t\t\t\\itemch Đúng. $\\bar{x} = \\dfrac{4\\cdot 32{,}5 + 12\\cdot 37{,}5 + 14\\cdot 42{,}5 + 6\\cdot 47{,}5 + 4\\cdot 52{,}5}{40} = 41{,}75$; $s^2 = 1773{,}75 - 41{,}75^2 = 30{,}6875 \\approx 30{,}69$.\n\t\t\\end{itemchoice}",
      "rawLatex": "\\begin{ex}%[2D3H2-2][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 02]\n\tNăng suất lúa (đơn vị: tạ/ha) của $40$ thửa ruộng được thống kê như sau:\n\t\\begin{center}\n\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tNăng suất (tạ/ha) & $[30;35)$ & $[35;40)$ & $[40;45)$ & $[45;50)$ & $[50;55)$ \\\\\n\t\t\t\\hline\n\t\t\tSố thửa ruộng & $4$ & $12$ & $14$ & $6$ & $4$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\\end{center}\n\t\\choiceTF\n\t{\\True Giá trị đại diện của nhóm $[40;45)$ là $42{,}5$}\n\t{\\True Tứ phân vị thứ nhất của mẫu số liệu thuộc nhóm $[35;40)$}\n\t{Tứ phân vị thứ ba của mẫu số liệu là $Q_3 = 46$}\n\t{\\True Phương sai của mẫu số liệu xấp xỉ $30{,}69$}\n\t\\loigiai{\n\t\t\\begin{itemchoice}\n\t\t\t\\itemch Đúng. $\\dfrac{40+45}{2} = 42{,}5$.\n\t\t\t\\itemch Đúng. $\\dfrac{n}{4} = 10$, tần số tích lũy $4; 16; 30; 36; 40$ nên $Q_1 \\in [35;40)$.\n\t\t\t\\itemch Sai. $\\dfrac{3n}{4} = 30$ (đúng bằng tần số tích lũy cuối nhóm $[40;45)$) nên $Q_3 = 45 \\neq 46$.\n\t\t\t\\itemch Đúng. $\\bar{x} = \\dfrac{4\\cdot 32{,}5 + 12\\cdot 37{,}5 + 14\\cdot 42{,}5 + 6\\cdot 47{,}5 + 4\\cdot 52{,}5}{40} = 41{,}75$; $s^2 = 1773{,}75 - 41{,}75^2 = 30{,}6875 \\approx 30{,}69$.\n\t\t\\end{itemchoice}\n\t}\n\\end{ex}"
    },
    {
      "uid": "709797eb68",
      "id6": "2D1H2-1",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "2",
      "lessonName": "Bài 2. Giá trị lớn nhất và giá trị nhỏ nhất của hàm số",
      "level": "H",
      "form": "1",
      "qtype": "SA",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 02",
      "figures": [],
      "stem": "Tìm giá trị lớn nhất của hàm số $y = x + \\sqrt{4 - x^2}$ (làm tròn đến hàng phần trăm).",
      "options": [],
      "answer": "2,83",
      "solution": "Tập xác định $D = [-2;2]$. Áp dụng bất đẳng thức Bunhiacốpxki:\n\t\t$$y = 1\\cdot x + 1\\cdot\\sqrt{4-x^2} \\le \\sqrt{(1^2+1^2)(x^2 + 4 - x^2)} = 2\\sqrt{2} \\approx 2{,}83.$$\n\t\tDấu bằng xảy ra khi $x = \\sqrt{2}$.",
      "rawLatex": "\\begin{ex}%[2D1H2-1][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 02]\n\tTìm giá trị lớn nhất của hàm số $y = x + \\sqrt{4 - x^2}$ (làm tròn đến hàng phần trăm).\n\t\\shortans{2,83}\n\t\\loigiai{\n\t\tTập xác định $D = [-2;2]$. Áp dụng bất đẳng thức Bunhiacốpxki:\n\t\t$$y = 1\\cdot x + 1\\cdot\\sqrt{4-x^2} \\le \\sqrt{(1^2+1^2)(x^2 + 4 - x^2)} = 2\\sqrt{2} \\approx 2{,}83.$$\n\t\tDấu bằng xảy ra khi $x = \\sqrt{2}$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "821c5e7440",
      "id6": "2D1V5-2",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "5",
      "lessonName": "Bài 5. Ứng dụng đạo hàm giải quyết vấn đề thực tiễn",
      "level": "V",
      "form": "2",
      "qtype": "SA",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 02",
      "figures": [],
      "stem": "Bác Năm có một mảnh đất hình tam giác vuông với hai cạnh góc vuông dài $30\\text{ m}$ và $40\\text{ m}$. Bác muốn xây một ngôi nhà có nền hình chữ nhật, hai cạnh của nền nằm trên hai cạnh góc vuông và một đỉnh của nền nằm trên cạnh huyền của mảnh đất. Diện tích lớn nhất của nền nhà là bao nhiêu mét vuông?",
      "options": [],
      "answer": "300",
      "solution": "Gọi hai kích thước của nền hình chữ nhật là $x, y > 0$. Theo định lí Talet, $\\dfrac{x}{30} + \\dfrac{y}{40} = 1$.\\\\\n\t\tTheo bất đẳng thức Cô-si: $1 = \\dfrac{x}{30} + \\dfrac{y}{40} \\ge 2\\sqrt{\\dfrac{xy}{1200}} \\Rightarrow xy \\le 300\\text{ m}^2$.",
      "rawLatex": "\\begin{ex}%[2D1V5-2][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 02]\n\tBác Năm có một mảnh đất hình tam giác vuông với hai cạnh góc vuông dài $30\\text{ m}$ và $40\\text{ m}$. Bác muốn xây một ngôi nhà có nền hình chữ nhật, hai cạnh của nền nằm trên hai cạnh góc vuông và một đỉnh của nền nằm trên cạnh huyền của mảnh đất. Diện tích lớn nhất của nền nhà là bao nhiêu mét vuông?\n\t\\shortans{300}\n\t\\loigiai{\n\t\tGọi hai kích thước của nền hình chữ nhật là $x, y > 0$. Theo định lí Talet, $\\dfrac{x}{30} + \\dfrac{y}{40} = 1$.\\\\\n\t\tTheo bất đẳng thức Cô-si: $1 = \\dfrac{x}{30} + \\dfrac{y}{40} \\ge 2\\sqrt{\\dfrac{xy}{1200}} \\Rightarrow xy \\le 300\\text{ m}^2$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "7c0e6fb2e5",
      "id6": "2D1V5-2",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "5",
      "lessonName": "Bài 5. Ứng dụng đạo hàm giải quyết vấn đề thực tiễn",
      "level": "V",
      "form": "2",
      "qtype": "SA",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 02",
      "figures": [],
      "stem": "Một chiếc phễu có dạng hình nón với chiều cao $12\\text{ cm}$ và bán kính đáy $6\\text{ cm}$. Người ta đặt vào trong phễu một khối trụ có trục trùng với trục của phễu, một đáy của khối trụ nằm trên mặt đáy của hình nón và đường tròn đáy kia nằm trên mặt xung quanh của hình nón. Thể tích lớn nhất của khối trụ là bao nhiêu centimét khối (làm tròn đến hàng đơn vị)?",
      "options": [],
      "answer": "201",
      "solution": "Gọi bán kính đáy khối trụ là $r \\in (0;6)$. Chiều cao khối trụ là $h = 12\\left(1 - \\dfrac{r}{6}\\right) = 12 - 2r$.\\\\\n\t\tThể tích khối trụ $V(r) = \\pi r^2(12 - 2r) = 2\\pi(6r^2 - r^3)$.\\\\\n\t\t$V'(r) = 2\\pi(12r - 3r^2) = 0 \\Leftrightarrow r = 4$. Khi đó $V_{\\max} = 64\\pi \\approx 201\\text{ cm}^3$.",
      "rawLatex": "\\begin{ex}%[2D1V5-2][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 02]\n\tMột chiếc phễu có dạng hình nón với chiều cao $12\\text{ cm}$ và bán kính đáy $6\\text{ cm}$. Người ta đặt vào trong phễu một khối trụ có trục trùng với trục của phễu, một đáy của khối trụ nằm trên mặt đáy của hình nón và đường tròn đáy kia nằm trên mặt xung quanh của hình nón. Thể tích lớn nhất của khối trụ là bao nhiêu centimét khối (làm tròn đến hàng đơn vị)?\n\t\\shortans{201}\n\t\\loigiai{\n\t\tGọi bán kính đáy khối trụ là $r \\in (0;6)$. Chiều cao khối trụ là $h = 12\\left(1 - \\dfrac{r}{6}\\right) = 12 - 2r$.\\\\\n\t\tThể tích khối trụ $V(r) = \\pi r^2(12 - 2r) = 2\\pi(6r^2 - r^3)$.\\\\\n\t\t$V'(r) = 2\\pi(12r - 3r^2) = 0 \\Leftrightarrow r = 4$. Khi đó $V_{\\max} = 64\\pi \\approx 201\\text{ cm}^3$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "bea85c2ace",
      "id6": "2H2H3-3",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "3",
      "lessonName": "Bài 8. Biểu thức tọa độ của các phép toán vectơ",
      "level": "H",
      "form": "3",
      "qtype": "SA",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 02",
      "figures": [],
      "stem": "Trong không gian $Oxyz$, cho hai điểm $A(1;2;3)$ và $B(-1;0;4)$. Điểm $C(0;0;c)$ thuộc trục $Oz$ sao cho tam giác $ABC$ vuông tại $A$. Tìm $c$.",
      "options": [],
      "answer": "-3",
      "solution": "Ta có $\\overrightarrow{AB} = (-2;-2;1)$, $\\overrightarrow{AC} = (-1;-2;c-3)$.\\\\\n\t\tTam giác $ABC$ vuông tại $A \\Leftrightarrow \\overrightarrow{AB}\\cdot\\overrightarrow{AC} = 0 \\Leftrightarrow 2 + 4 + c - 3 = 0 \\Leftrightarrow c = -3$.",
      "rawLatex": "\\begin{ex}%[2H2H3-3][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 02]\n\tTrong không gian $Oxyz$, cho hai điểm $A(1;2;3)$ và $B(-1;0;4)$. Điểm $C(0;0;c)$ thuộc trục $Oz$ sao cho tam giác $ABC$ vuông tại $A$. Tìm $c$.\n\t\\shortans{-3}\n\t\\loigiai{\n\t\tTa có $\\overrightarrow{AB} = (-2;-2;1)$, $\\overrightarrow{AC} = (-1;-2;c-3)$.\\\\\n\t\tTam giác $ABC$ vuông tại $A \\Leftrightarrow \\overrightarrow{AB}\\cdot\\overrightarrow{AC} = 0 \\Leftrightarrow 2 + 4 + c - 3 = 0 \\Leftrightarrow c = -3$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "003abf2994",
      "id6": "2H2C3-3",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "3",
      "lessonName": "Bài 8. Biểu thức tọa độ của các phép toán vectơ",
      "level": "C",
      "form": "3",
      "qtype": "SA",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 02",
      "figures": [],
      "stem": "Trong không gian $Oxyz$, cho hai điểm $A(1;2;3)$ và $B(2;1;-1)$. Điểm $M$ thay đổi trên mặt phẳng $(Oxy)$. Tìm giá trị lớn nhất của biểu thức $T = MA^2 - 2MB^2$.",
      "options": [],
      "answer": "11",
      "solution": "Gọi $I$ là điểm thỏa mãn $\\overrightarrow{IA} - 2\\overrightarrow{IB} = \\vec{0} \\Rightarrow I = 2B - A = (3;0;-5)$.\\\\\n\t\tKhi đó $T = -MI^2 + IA^2 - 2IB^2 = -MI^2 + 72 - 2\\cdot 18 = 36 - MI^2$.\\\\\n\t\tVì $M \\in (Oxy)$ nên $MI_{\\min} = d(I,(Oxy)) = 5$. Suy ra $T_{\\max} = 36 - 25 = 11$.",
      "rawLatex": "\\begin{ex}%[2H2C3-3][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 02]\n\tTrong không gian $Oxyz$, cho hai điểm $A(1;2;3)$ và $B(2;1;-1)$. Điểm $M$ thay đổi trên mặt phẳng $(Oxy)$. Tìm giá trị lớn nhất của biểu thức $T = MA^2 - 2MB^2$.\n\t\\shortans{11}\n\t\\loigiai{\n\t\tGọi $I$ là điểm thỏa mãn $\\overrightarrow{IA} - 2\\overrightarrow{IB} = \\vec{0} \\Rightarrow I = 2B - A = (3;0;-5)$.\\\\\n\t\tKhi đó $T = -MI^2 + IA^2 - 2IB^2 = -MI^2 + 72 - 2\\cdot 18 = 36 - MI^2$.\\\\\n\t\tVì $M \\in (Oxy)$ nên $MI_{\\min} = d(I,(Oxy)) = 5$. Suy ra $T_{\\max} = 36 - 25 = 11$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "92c67a0664",
      "id6": "2D3H1-2",
      "chapter": "2D3",
      "chapterName": "Chương III",
      "lesson": "1",
      "lessonName": "Bài 9. Khoảng biến thiên và khoảng tứ phân vị",
      "level": "H",
      "form": "2",
      "qtype": "SA",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 02",
      "figures": [],
      "stem": "Thời gian sử dụng điện thoại sau $22$ giờ mỗi tối (đơn vị: phút) của $40$ học sinh được ghi lại như sau:\n\t\n\t\t\\begin{tabular}{|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tThời gian (phút) & $[0;30)$ & $[30;60)$ & $[60;90)$ & $[90;120)$ \\\\\n\t\t\t\\hline\n\t\t\tSố học sinh & $10$ & $14$ & $12$ & $4$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\n\tTính khoảng tứ phân vị của mẫu số liệu.",
      "options": [],
      "answer": "45",
      "solution": "Ta có $\\dfrac{n}{4} = 10 \\Rightarrow Q_1 = 30$; $\\dfrac{3n}{4} = 30 \\Rightarrow Q_3 = 60 + \\dfrac{30 - 24}{12}\\cdot 30 = 75$.\\\\\n\t\tKhoảng tứ phân vị $\\Delta_Q = Q_3 - Q_1 = 75 - 30 = 45$.",
      "rawLatex": "\\begin{ex}%[2D3H1-2][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 02]\n\tThời gian sử dụng điện thoại sau $22$ giờ mỗi tối (đơn vị: phút) của $40$ học sinh được ghi lại như sau:\n\t\\begin{center}\n\t\t\\begin{tabular}{|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tThời gian (phút) & $[0;30)$ & $[30;60)$ & $[60;90)$ & $[90;120)$ \\\\\n\t\t\t\\hline\n\t\t\tSố học sinh & $10$ & $14$ & $12$ & $4$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\\end{center}\n\tTính khoảng tứ phân vị của mẫu số liệu.\n\t\\shortans{45}\n\t\\loigiai{\n\t\tTa có $\\dfrac{n}{4} = 10 \\Rightarrow Q_1 = 30$; $\\dfrac{3n}{4} = 30 \\Rightarrow Q_3 = 60 + \\dfrac{30 - 24}{12}\\cdot 30 = 75$.\\\\\n\t\tKhoảng tứ phân vị $\\Delta_Q = Q_3 - Q_1 = 75 - 30 = 45$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "491c6ddee2",
      "id6": "2D1N1-3",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "1",
      "lessonName": "Bài 1. Tính đơn điệu và cực trị của hàm số",
      "level": "N",
      "form": "3",
      "qtype": "MC",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 03",
      "figures": [
        "figures/fig_dd6012ffbb02.svg"
      ],
      "stem": "Cho hàm số $y=f(x)$ có bảng biến thiên như hình vẽ bên. Hàm số đã cho đồng biến trên khoảng nào dưới đây?",
      "options": [
        {
          "label": "A",
          "text": "$(-\\infty;-2)$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$(-2;1)$",
          "isTrue": true
        },
        {
          "label": "C",
          "text": "$(1;+\\infty)$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$(-3;5)$",
          "isTrue": false
        }
      ],
      "answer": "B",
      "solution": "Từ bảng biến thiên, $f'(x) > 0$ trên khoảng $(-2;1)$ nên hàm số đồng biến trên $(-2;1)$.",
      "rawLatex": "\\begin{ex}%[2D1N1-3][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 03]\n\tCho hàm số $y=f(x)$ có bảng biến thiên như hình vẽ bên. Hàm số đã cho đồng biến trên khoảng nào dưới đây?\n\t\\begin{center}\n\t\t\\begin{tikzpicture}\n\t\t\t\\tkzTabInit[nocadre=false, lgt=1.1, espcl=2.2, deltacl=0.5]\n\t\t\t{$x$/0.7, $f'(x)$/0.7, $f(x)$/1.8}\n\t\t\t{$-\\infty$, $-2$, $1$, $+\\infty$}\n\t\t\t\\tkzTabLine{,-,0,+,0,-,}\n\t\t\t\\tkzTabVar{+/$+\\infty$, -/$-3$, +/$5$, -/$-\\infty$}\n\t\t\\end{tikzpicture}\n\t\\end{center}\n\t\\choice\n\t{$(-\\infty;-2)$}\n\t{\\True $(-2;1)$}\n\t{$(1;+\\infty)$}\n\t{$(-3;5)$}\n\t\\loigiai{\n\t\tTừ bảng biến thiên, $f'(x) > 0$ trên khoảng $(-2;1)$ nên hàm số đồng biến trên $(-2;1)$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "4653bac91f",
      "id6": "2D1N1-2",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "1",
      "lessonName": "Bài 1. Tính đơn điệu và cực trị của hàm số",
      "level": "N",
      "form": "2",
      "qtype": "MC",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 03",
      "figures": [
        "figures/fig_401f90c022a4.svg"
      ],
      "stem": "Cho hàm số $y=f(x)$ có đồ thị như hình vẽ bên. Điểm cực tiểu của hàm số đã cho là",
      "options": [
        {
          "label": "A",
          "text": "$x = -1$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$x = 4$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$x = 1$",
          "isTrue": true
        },
        {
          "label": "D",
          "text": "$x = 0$",
          "isTrue": false
        }
      ],
      "answer": "C",
      "solution": "Từ đồ thị, hàm số đạt cực tiểu tại điểm $x = 1$.",
      "rawLatex": "\\begin{ex}%[2D1N1-2][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 03]\n\t\\immini{\n\t\tCho hàm số $y=f(x)$ có đồ thị như hình vẽ bên. Điểm cực tiểu của hàm số đã cho là\n\t\t\\choice\n\t\t{$x = -1$}\n\t\t{$x = 4$}\n\t\t{\\True $x = 1$}\n\t\t{$x = 0$}\n\t}{\n\t\t\\begin{tikzpicture}[xscale=0.72, yscale=0.52, >=stealth, font=\\footnotesize]\n\t\t\t\\draw[->] (-2.4,0) -- (2.5,0) node[below]{$x$};\n\t\t\t\\draw[->] (0,-1.0) -- (0,5.0) node[right]{$y$};\n\t\t\t\\node[below right] at (0,0) {$O$};\n\t\t\t\\draw[thick, smooth, samples=100, domain=-2.1:2.1] plot (\\x, {(\\x)^3 - 3*(\\x) + 2});\n\t\t\t\\draw[dashed] (-1,0) node[below]{$-1$} -- (-1,4) -- (0,4) node[right]{$4$};\n\t\t\t\\node[below] at (1,0) {$1$};\n\t\t\t\\node[right] at (0,2) {$2$};\n\t\t\\end{tikzpicture}\n\t}\n\t\\loigiai{\n\t\tTừ đồ thị, hàm số đạt cực tiểu tại điểm $x = 1$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "38d32058ab",
      "id6": "2D1N2-2",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "2",
      "lessonName": "Bài 2. Giá trị lớn nhất và giá trị nhỏ nhất của hàm số",
      "level": "N",
      "form": "2",
      "qtype": "MC",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 03",
      "figures": [
        "figures/fig_10125be82469.svg"
      ],
      "stem": "Cho hàm số $y=f(x)$ liên tục trên đoạn $[-1;5]$ và có bảng biến thiên như hình vẽ bên. Giá trị nhỏ nhất của hàm số đã cho trên đoạn $[-1;5]$ bằng",
      "options": [
        {
          "label": "A",
          "text": "$4$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$2$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$-3$",
          "isTrue": true
        },
        {
          "label": "D",
          "text": "$3$",
          "isTrue": false
        }
      ],
      "answer": "C",
      "solution": "Từ bảng biến thiên trên đoạn $[-1;5]$, giá trị nhỏ nhất của hàm số là $-3$ (đạt tại $x=3$).",
      "rawLatex": "\\begin{ex}%[2D1N2-2][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 03]\n\tCho hàm số $y=f(x)$ liên tục trên đoạn $[-1;5]$ và có bảng biến thiên như hình vẽ bên. Giá trị nhỏ nhất của hàm số đã cho trên đoạn $[-1;5]$ bằng\n\t\\begin{center}\n\t\t\\begin{tikzpicture}\n\t\t\t\\tkzTabInit[nocadre=false, lgt=1.1, espcl=2.2, deltacl=0.5]\n\t\t\t{$x$/0.7, $f'(x)$/0.7, $f(x)$/1.8}\n\t\t\t{$-1$, $3$, $5$}\n\t\t\t\\tkzTabLine{,-,0,+,}\n\t\t\t\\tkzTabVar{+/$4$, -/$-3$, +/$2$}\n\t\t\\end{tikzpicture}\n\t\\end{center}\n\t\\choice\n\t{$4$}\n\t{$2$}\n\t{\\True $-3$}\n\t{$3$}\n\t\\loigiai{\n\t\tTừ bảng biến thiên trên đoạn $[-1;5]$, giá trị nhỏ nhất của hàm số là $-3$ (đạt tại $x=3$).\n\t}\n\\end{ex}"
    },
    {
      "uid": "e392f3a47e",
      "id6": "2D1N3-1",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "3",
      "lessonName": "Bài 3. Đường tiệm cận của đồ thị hàm số",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 03",
      "figures": [],
      "stem": "Đồ thị hàm số $y = \\dfrac{3x-1}{x-2}$ có đường tiệm cận đứng và đường tiệm cận ngang lần lượt là",
      "options": [
        {
          "label": "A",
          "text": "$x = 3$ và $y = 2$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$x = -2$ và $y = 3$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$x = 2$ và $y = -1$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$x = 2$ và $y = 3$",
          "isTrue": true
        }
      ],
      "answer": "D",
      "solution": "Đồ thị hàm số có tiệm cận đứng $x = 2$ và tiệm cận ngang $y = 3$.",
      "rawLatex": "\\begin{ex}%[2D1N3-1][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 03]\n\tĐồ thị hàm số $y = \\dfrac{3x-1}{x-2}$ có đường tiệm cận đứng và đường tiệm cận ngang lần lượt là\n\t\\choice\n\t{$x = 3$ và $y = 2$}\n\t{$x = -2$ và $y = 3$}\n\t{$x = 2$ và $y = -1$}\n\t{\\True $x = 2$ và $y = 3$}\n\t\\loigiai{\n\t\tĐồ thị hàm số có tiệm cận đứng $x = 2$ và tiệm cận ngang $y = 3$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "d62932e06d",
      "id6": "2D1N4-1",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "4",
      "lessonName": "Bài 4. Khảo sát sự biến thiên và vẽ đồ thị của hàm số",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 03",
      "figures": [
        "figures/fig_e2ec31d65c60.svg"
      ],
      "stem": "Đường cong trong hình vẽ bên là đồ thị của hàm số nào trong bốn hàm số sau đây?",
      "options": [
        {
          "label": "A",
          "text": "$y = x^3 - 3x^2 + 2$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$y = -x^3 + 3x^2 - 2$",
          "isTrue": true
        },
        {
          "label": "C",
          "text": "$y = -x^3 - 3x^2 - 2$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$y = x^3 - 3x - 2$",
          "isTrue": false
        }
      ],
      "answer": "B",
      "solution": "Đồ thị có hệ số $a < 0$, đạt cực tiểu tại $(0;-2)$ và cực đại tại $(2;2)$ nên là đồ thị hàm số $y = -x^3 + 3x^2 - 2$.",
      "rawLatex": "\\begin{ex}%[2D1N4-1][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 03]\n\t\\immini{\n\t\tĐường cong trong hình vẽ bên là đồ thị của hàm số nào trong bốn hàm số sau đây?\n\t\t\\choice\n\t\t{$y = x^3 - 3x^2 + 2$}\n\t\t{\\True $y = -x^3 + 3x^2 - 2$}\n\t\t{$y = -x^3 - 3x^2 - 2$}\n\t\t{$y = x^3 - 3x - 2$}\n\t}{\n\t\t\\begin{tikzpicture}[xscale=0.65, yscale=0.52, >=stealth, font=\\footnotesize]\n\t\t\t\\draw[->] (-1.6,0) -- (3.6,0) node[below]{$x$};\n\t\t\t\\draw[->] (0,-2.8) -- (0,3.0) node[right]{$y$};\n\t\t\t\\node[above left] at (0,0) {$O$};\n\t\t\t\\draw[thick, smooth, samples=100, domain=-1.12:3.12] plot (\\x, {-(\\x)^3 + 3*(\\x)^2 - 2});\n\t\t\t\\draw[dashed] (2,0) node[below]{$2$} -- (2,2) -- (0,2) node[left]{$2$};\n\t\t\t\\node[left] at (0,-2) {$-2$};\n\t\t\\end{tikzpicture}\n\t}\n\t\\loigiai{\n\t\tĐồ thị có hệ số $a < 0$, đạt cực tiểu tại $(0;-2)$ và cực đại tại $(2;2)$ nên là đồ thị hàm số $y = -x^3 + 3x^2 - 2$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "9ebbac4ede",
      "id6": "2H2N1-1",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "1",
      "lessonName": "Bài 6. Vectơ trong không gian",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 03",
      "figures": [],
      "stem": "Cho hình lập phương $ABCD.A'B'C'D'$. Đẳng thức vectơ nào sau đây là đúng?",
      "options": [
        {
          "label": "A",
          "text": "$\\overrightarrow{AB} + \\overrightarrow{AD} + \\overrightarrow{AA'} = \\overrightarrow{BD'}$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$\\overrightarrow{AB} + \\overrightarrow{AD} + \\overrightarrow{AA'} = \\overrightarrow{AC'}$",
          "isTrue": true
        },
        {
          "label": "C",
          "text": "$\\overrightarrow{AB} + \\overrightarrow{AA'} = \\overrightarrow{A'B}$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$\\overrightarrow{AB} + \\overrightarrow{CD} = 2\\overrightarrow{AB}$",
          "isTrue": false
        }
      ],
      "answer": "B",
      "solution": "Theo quy tắc hình hộp, $\\overrightarrow{AB} + \\overrightarrow{AD} + \\overrightarrow{AA'} = \\overrightarrow{AC'}$.",
      "rawLatex": "\\begin{ex}%[2H2N1-1][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 03]\n\tCho hình lập phương $ABCD.A'B'C'D'$. Đẳng thức vectơ nào sau đây là đúng?\n\t\\choice\n\t{$\\overrightarrow{AB} + \\overrightarrow{AD} + \\overrightarrow{AA'} = \\overrightarrow{BD'}$}\n\t{\\True $\\overrightarrow{AB} + \\overrightarrow{AD} + \\overrightarrow{AA'} = \\overrightarrow{AC'}$}\n\t{$\\overrightarrow{AB} + \\overrightarrow{AA'} = \\overrightarrow{A'B}$}\n\t{$\\overrightarrow{AB} + \\overrightarrow{CD} = 2\\overrightarrow{AB}$}\n\t\\loigiai{\n\t\tTheo quy tắc hình hộp, $\\overrightarrow{AB} + \\overrightarrow{AD} + \\overrightarrow{AA'} = \\overrightarrow{AC'}$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "b20e2c3690",
      "id6": "2H2N2-1",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "2",
      "lessonName": "Bài 7. Hệ trục tọa độ trong không gian",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 03",
      "figures": [],
      "stem": "Trong không gian $Oxyz$, hình chiếu vuông góc của điểm $P(4;-3;7)$ trên mặt phẳng $(Oyz)$ có tọa độ là",
      "options": [
        {
          "label": "A",
          "text": "$(4;0;0)$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$(4;-3;0)$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$(0;-3;7)$",
          "isTrue": true
        },
        {
          "label": "D",
          "text": "$(4;0;7)$",
          "isTrue": false
        }
      ],
      "answer": "C",
      "solution": "Hình chiếu vuông góc của $P(4;-3;7)$ trên mặt phẳng $(Oyz)$ là $(0;-3;7)$.",
      "rawLatex": "\\begin{ex}%[2H2N2-1][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 03]\n\tTrong không gian $Oxyz$, hình chiếu vuông góc của điểm $P(4;-3;7)$ trên mặt phẳng $(Oyz)$ có tọa độ là\n\t\\choice\n\t{$(4;0;0)$}\n\t{$(4;-3;0)$}\n\t{\\True $(0;-3;7)$}\n\t{$(4;0;7)$}\n\t\\loigiai{\n\t\tHình chiếu vuông góc của $P(4;-3;7)$ trên mặt phẳng $(Oyz)$ là $(0;-3;7)$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "043990adf6",
      "id6": "2D3N1-1",
      "chapter": "2D3",
      "chapterName": "Chương III",
      "lesson": "1",
      "lessonName": "Bài 9. Khoảng biến thiên và khoảng tứ phân vị",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 03",
      "figures": [],
      "stem": "Thống kê thời gian tự học môn Toán mỗi tuần (đơn vị: giờ) của $45$ học sinh lớp 12 được cho trong bảng sau:\n\t\n\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tThời gian (giờ) & $[2;4)$ & $[4;6)$ & $[6;8)$ & $[8;10)$ & $[10;12)$ \\\\\n\t\t\t\\hline\n\t\t\tSố học sinh & $5$ & $11$ & $15$ & $9$ & $5$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\n\tKhoảng biến thiên $R$ của mẫu số liệu ghép nhóm trên là",
      "options": [
        {
          "label": "A",
          "text": "$2$ giờ",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$8$ giờ",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$10$ giờ",
          "isTrue": true
        },
        {
          "label": "D",
          "text": "$12$ giờ",
          "isTrue": false
        }
      ],
      "answer": "C",
      "solution": "Khoảng biến thiên $R = 12 - 2 = 10$ giờ.",
      "rawLatex": "\\begin{ex}%[2D3N1-1][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 03]\n\tThống kê thời gian tự học môn Toán mỗi tuần (đơn vị: giờ) của $45$ học sinh lớp 12 được cho trong bảng sau:\n\t\\begin{center}\n\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tThời gian (giờ) & $[2;4)$ & $[4;6)$ & $[6;8)$ & $[8;10)$ & $[10;12)$ \\\\\n\t\t\t\\hline\n\t\t\tSố học sinh & $5$ & $11$ & $15$ & $9$ & $5$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\\end{center}\n\tKhoảng biến thiên $R$ của mẫu số liệu ghép nhóm trên là\n\t\\choice\n\t{$2$ giờ}\n\t{$8$ giờ}\n\t{\\True $10$ giờ}\n\t{$12$ giờ}\n\t\\loigiai{\n\t\tKhoảng biến thiên $R = 12 - 2 = 10$ giờ.\n\t}\n\\end{ex}"
    },
    {
      "uid": "9c658263f0",
      "id6": "2D3N1-2",
      "chapter": "2D3",
      "chapterName": "Chương III",
      "lesson": "1",
      "lessonName": "Bài 9. Khoảng biến thiên và khoảng tứ phân vị",
      "level": "N",
      "form": "2",
      "qtype": "MC",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 03",
      "figures": [],
      "stem": "Khảo sát chiều cao (đơn vị: cm) của $52$ cây giống tại một vườn ươm ở TP.HCM cho kết quả như bảng dưới đây:\n\t\n\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tChiều cao (cm) & $[50;60)$ & $[60;70)$ & $[70;80)$ & $[80;90)$ & $[90;100)$ \\\\\n\t\t\t\\hline\n\t\t\tSố cây & $6$ & $12$ & $18$ & $10$ & $6$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\n\tTứ phân vị thứ nhất $Q_1$ của mẫu số liệu ghép nhóm trên thuộc nhóm nào?",
      "options": [
        {
          "label": "A",
          "text": "$[50;60)$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$[60;70)$",
          "isTrue": true
        },
        {
          "label": "C",
          "text": "$[70;80)$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$[80;90)$",
          "isTrue": false
        }
      ],
      "answer": "B",
      "solution": "Ta có $\\dfrac{n}{4} = \\dfrac{52}{4} = 13$. Tần số tích lũy lần lượt là $6; 18; 36; 46; 52$, nên $Q_1$ thuộc nhóm $[60;70)$.",
      "rawLatex": "\\begin{ex}%[2D3N1-2][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 03]\n\tKhảo sát chiều cao (đơn vị: cm) của $52$ cây giống tại một vườn ươm ở TP.HCM cho kết quả như bảng dưới đây:\n\t\\begin{center}\n\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tChiều cao (cm) & $[50;60)$ & $[60;70)$ & $[70;80)$ & $[80;90)$ & $[90;100)$ \\\\\n\t\t\t\\hline\n\t\t\tSố cây & $6$ & $12$ & $18$ & $10$ & $6$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\\end{center}\n\tTứ phân vị thứ nhất $Q_1$ của mẫu số liệu ghép nhóm trên thuộc nhóm nào?\n\t\\choice\n\t{$[50;60)$}\n\t{\\True $[60;70)$}\n\t{$[70;80)$}\n\t{$[80;90)$}\n\t\\loigiai{\n\t\tTa có $\\dfrac{n}{4} = \\dfrac{52}{4} = 13$. Tần số tích lũy lần lượt là $6; 18; 36; 46; 52$, nên $Q_1$ thuộc nhóm $[60;70)$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "cbcc35c1aa",
      "id6": "2D3N2-1",
      "chapter": "2D3",
      "chapterName": "Chương III",
      "lesson": "2",
      "lessonName": "Bài 10. Phương sai và độ lệch chuẩn",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 03",
      "figures": [],
      "stem": "Khi so sánh hai mẫu số liệu ghép nhóm $A$ và $B$ có cùng số trung bình cộng, biết độ lệch chuẩn của mẫu $A$ là $s_A = 4{,}2$ và của mẫu $B$ là $s_B = 6{,}5$. Khẳng định nào sau đây là đúng?",
      "options": [
        {
          "label": "A",
          "text": "Mẫu $A$ có mức độ phân tán quanh số trung bình nhỏ hơn mẫu $B$",
          "isTrue": true
        },
        {
          "label": "B",
          "text": "Mẫu $B$ có các số liệu phân bố đồng đều hơn mẫu $A$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "Phương sai của mẫu $A$ lớn hơn phương sai của mẫu $B$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "Độ lệch chuẩn không phản ánh mức độ phân tán của số liệu",
          "isTrue": false
        }
      ],
      "answer": "A",
      "solution": "Vì $s_A = 4{,}2 < s_B = 6{,}5$ nên mẫu $A$ có mức độ phân tán quanh số trung bình nhỏ hơn mẫu $B$.",
      "rawLatex": "\\begin{ex}%[2D3N2-1][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 03]\n\tKhi so sánh hai mẫu số liệu ghép nhóm $A$ và $B$ có cùng số trung bình cộng, biết độ lệch chuẩn của mẫu $A$ là $s_A = 4{,}2$ và của mẫu $B$ là $s_B = 6{,}5$. Khẳng định nào sau đây là đúng?\n\t\\choice\n\t{\\True Mẫu $A$ có mức độ phân tán quanh số trung bình nhỏ hơn mẫu $B$}\n\t{Mẫu $B$ có các số liệu phân bố đồng đều hơn mẫu $A$}\n\t{Phương sai của mẫu $A$ lớn hơn phương sai của mẫu $B$}\n\t{Độ lệch chuẩn không phản ánh mức độ phân tán của số liệu}\n\t\\loigiai{\n\t\tVì $s_A = 4{,}2 < s_B = 6{,}5$ nên mẫu $A$ có mức độ phân tán quanh số trung bình nhỏ hơn mẫu $B$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "e302ed0025",
      "id6": "2D1H1-1",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "1",
      "lessonName": "Bài 1. Tính đơn điệu và cực trị của hàm số",
      "level": "H",
      "form": "1",
      "qtype": "MC",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 03",
      "figures": [],
      "stem": "Cho hàm số $y = x^3 - 6x^2 + 9x + 1$. Gọi $y_{\\text{CĐ}}$ và $y_{\\text{CT}}$ lần lượt là giá trị cực đại và giá trị cực tiểu của hàm số đã cho. Giá trị của biểu thức $T = 3y_{\\text{CĐ}} - 2y_{\\text{CT}}$ bằng",
      "options": [
        {
          "label": "A",
          "text": "$11$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$13$",
          "isTrue": true
        },
        {
          "label": "C",
          "text": "$17$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$-13$",
          "isTrue": false
        }
      ],
      "answer": "B",
      "solution": "Ta có $y' = 3x^2 - 12x + 9 = 0 \\Leftrightarrow x = 1$ hoặc $x = 3$.\\\\\n\t\tSuy ra $y_{\\text{CĐ}} = y(1) = 5$ và $y_{\\text{CT}} = y(3) = 1$, nên $T = 3\\cdot 5 - 2\\cdot 1 = 13$.",
      "rawLatex": "\\begin{ex}%[2D1H1-1][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 03]\n\tCho hàm số $y = x^3 - 6x^2 + 9x + 1$. Gọi $y_{\\text{CĐ}}$ và $y_{\\text{CT}}$ lần lượt là giá trị cực đại và giá trị cực tiểu của hàm số đã cho. Giá trị của biểu thức $T = 3y_{\\text{CĐ}} - 2y_{\\text{CT}}$ bằng\n\t\\choice\n\t{$11$}\n\t{\\True $13$}\n\t{$17$}\n\t{$-13$}\n\t\\loigiai{\n\t\tTa có $y' = 3x^2 - 12x + 9 = 0 \\Leftrightarrow x = 1$ hoặc $x = 3$.\\\\\n\t\tSuy ra $y_{\\text{CĐ}} = y(1) = 5$ và $y_{\\text{CT}} = y(3) = 1$, nên $T = 3\\cdot 5 - 2\\cdot 1 = 13$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "e0264bef38",
      "id6": "2H2H3-3",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "3",
      "lessonName": "Bài 8. Biểu thức tọa độ của các phép toán vectơ",
      "level": "H",
      "form": "3",
      "qtype": "MC",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 03",
      "figures": [],
      "stem": "Trong không gian $Oxyz$, cho hai vectơ $\\vec{u} = (2;-1;2)$ và $\\vec{v} = (1;2;2)$. Giá trị của $\\cos(\\vec{u},\\vec{v})$ bằng",
      "options": [
        {
          "label": "A",
          "text": "$-\\dfrac{4}{9}$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$\\dfrac{2}{9}$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$\\dfrac{2}{3}$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$\\dfrac{4}{9}$",
          "isTrue": true
        }
      ],
      "answer": "D",
      "solution": "Ta có $\\cos(\\vec{u},\\vec{v}) = \\dfrac{2\\cdot 1 + (-1)\\cdot 2 + 2\\cdot 2}{\\sqrt{4+1+4}\\cdot\\sqrt{1+4+4}} = \\dfrac{4}{9}$.",
      "rawLatex": "\\begin{ex}%[2H2H3-3][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 03]\n\tTrong không gian $Oxyz$, cho hai vectơ $\\vec{u} = (2;-1;2)$ và $\\vec{v} = (1;2;2)$. Giá trị của $\\cos(\\vec{u},\\vec{v})$ bằng\n\t\\choice\n\t{$-\\dfrac{4}{9}$}\n\t{$\\dfrac{2}{9}$}\n\t{$\\dfrac{2}{3}$}\n\t{\\True $\\dfrac{4}{9}$}\n\t\\loigiai{\n\t\tTa có $\\cos(\\vec{u},\\vec{v}) = \\dfrac{2\\cdot 1 + (-1)\\cdot 2 + 2\\cdot 2}{\\sqrt{4+1+4}\\cdot\\sqrt{1+4+4}} = \\dfrac{4}{9}$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "377026b47e",
      "id6": "2D1H4-2",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "4",
      "lessonName": "Bài 4. Khảo sát sự biến thiên và vẽ đồ thị của hàm số",
      "level": "H",
      "form": "2",
      "qtype": "TF",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 03",
      "figures": [],
      "stem": "Cho hàm số $y = f(x) = \\dfrac{x^2 + x + 2}{x - 1}$ có đồ thị $(C)$.",
      "options": [
        {
          "label": "a",
          "text": "Tập xác định của hàm số là $\\mathcal{D} = \\mathbb{R}\\setminus\\{1\\}$",
          "isTrue": true
        },
        {
          "label": "b",
          "text": "Đồ thị $(C)$ có đường tiệm cận đứng là $x = 1$ và đường tiệm cận xiên là $y = x + 2$",
          "isTrue": true
        },
        {
          "label": "c",
          "text": "Hàm số $y = f(x)$ đạt cực đại tại $x = 3$ và đạt cực tiểu tại $x = -1$",
          "isTrue": false
        },
        {
          "label": "d",
          "text": "Giá trị nhỏ nhất của hàm số trên đoạn $[2;5]$ bằng $7$",
          "isTrue": true
        }
      ],
      "answer": "ĐĐSĐ",
      "solution": "Ta có $y = x + 2 + \\dfrac{4}{x-1}$, $y' = 1 - \\dfrac{4}{(x-1)^2} = 0 \\Leftrightarrow x = -1$ hoặc $x = 3$.\n\t\t\\begin{itemchoice}\n\t\t\t\\itemch Đúng. $\\mathcal{D} = \\mathbb{R}\\setminus\\{1\\}$.\n\t\t\t\\itemch Đúng. TCĐ $x = 1$, TCX $y = x + 2$.\n\t\t\t\\itemch Sai. Hàm số đạt cực đại tại $x = -1$ và đạt cực tiểu tại $x = 3$.\n\t\t\t\\itemch Đúng. Trên $[2;5]$: $f(2) = 8$, $f(3) = 7$, $f(5) = 8 \\Rightarrow \\min\\limits_{[2;5]} f(x) = 7$.\n\t\t\\end{itemchoice}",
      "rawLatex": "\\begin{ex}%[2D1H4-2][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 03]\n\tCho hàm số $y = f(x) = \\dfrac{x^2 + x + 2}{x - 1}$ có đồ thị $(C)$.\n\t\\choiceTF\n\t{\\True Tập xác định của hàm số là $\\mathcal{D} = \\mathbb{R}\\setminus\\{1\\}$}\n\t{\\True Đồ thị $(C)$ có đường tiệm cận đứng là $x = 1$ và đường tiệm cận xiên là $y = x + 2$}\n\t{Hàm số $y = f(x)$ đạt cực đại tại $x = 3$ và đạt cực tiểu tại $x = -1$}\n\t{\\True Giá trị nhỏ nhất của hàm số trên đoạn $[2;5]$ bằng $7$}\n\t\\loigiai{\n\t\tTa có $y = x + 2 + \\dfrac{4}{x-1}$, $y' = 1 - \\dfrac{4}{(x-1)^2} = 0 \\Leftrightarrow x = -1$ hoặc $x = 3$.\n\t\t\\begin{itemchoice}\n\t\t\t\\itemch Đúng. $\\mathcal{D} = \\mathbb{R}\\setminus\\{1\\}$.\n\t\t\t\\itemch Đúng. TCĐ $x = 1$, TCX $y = x + 2$.\n\t\t\t\\itemch Sai. Hàm số đạt cực đại tại $x = -1$ và đạt cực tiểu tại $x = 3$.\n\t\t\t\\itemch Đúng. Trên $[2;5]$: $f(2) = 8$, $f(3) = 7$, $f(5) = 8 \\Rightarrow \\min\\limits_{[2;5]} f(x) = 7$.\n\t\t\\end{itemchoice}\n\t}\n\\end{ex}"
    },
    {
      "uid": "3379b28c8c",
      "id6": "2D1V5-3",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "5",
      "lessonName": "Bài 5. Ứng dụng đạo hàm giải quyết vấn đề thực tiễn",
      "level": "V",
      "form": "3",
      "qtype": "TF",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 03",
      "figures": [],
      "stem": "Lượng nước dự trữ (đơn vị: $\\text{m}^3$) trong một hồ điều tiết thông minh trong khoảng thời gian $10$ giờ ($0 \\le t \\le 10$, $t$ tính bằng giờ kể từ $6\\text{h}00$) được mô hình hóa bởi hàm số $L(t) = -0{,}5t^3 + 6t^2 - 18t + 80$.",
      "options": [
        {
          "label": "a",
          "text": "Tại thời điểm $6\\text{h}00$ ($t = 0$), lượng nước trong hồ bằng $80\\text{ m}^3$",
          "isTrue": true
        },
        {
          "label": "b",
          "text": "Đạo hàm của hàm số $L(t)$ là $L'(t) = -1{,}5t^2 + 12t - 18$",
          "isTrue": true
        },
        {
          "label": "c",
          "text": "Từ $8\\text{h}00$ đến $12\\text{h}00$, lượng nước trong hồ tăng liên tục",
          "isTrue": true
        },
        {
          "label": "d",
          "text": "Trong suốt $10$ giờ khảo sát, lượng nước thấp nhất trong hồ bằng $64\\text{ m}^3$",
          "isTrue": false
        }
      ],
      "answer": "ĐĐĐS",
      "solution": "\\begin{itemchoice}\n\t\t\t\\itemch Đúng. $L(0) = 80\\text{ m}^3$.\n\t\t\t\\itemch Đúng. $L'(t) = -1{,}5t^2 + 12t - 18$.\n\t\t\t\\itemch Đúng. $L'(t) > 0 \\Leftrightarrow 2 < t < 6$ (ứng với từ $8\\text{h}00$ đến $12\\text{h}00$).\n\t\t\t\\itemch Sai. Ta có $L(10) = -500 + 600 - 180 + 80 = 0\\text{ m}^3 < 64\\text{ m}^3$.\n\t\t\\end{itemchoice}",
      "rawLatex": "\\begin{ex}%[2D1V5-3][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 03]\n\tLượng nước dự trữ (đơn vị: $\\text{m}^3$) trong một hồ điều tiết thông minh trong khoảng thời gian $10$ giờ ($0 \\le t \\le 10$, $t$ tính bằng giờ kể từ $6\\text{h}00$) được mô hình hóa bởi hàm số $L(t) = -0{,}5t^3 + 6t^2 - 18t + 80$.\n\t\\choiceTF\n\t{\\True Tại thời điểm $6\\text{h}00$ ($t = 0$), lượng nước trong hồ bằng $80\\text{ m}^3$}\n\t{\\True Đạo hàm của hàm số $L(t)$ là $L'(t) = -1{,}5t^2 + 12t - 18$}\n\t{\\True Từ $8\\text{h}00$ đến $12\\text{h}00$, lượng nước trong hồ tăng liên tục}\n\t{Trong suốt $10$ giờ khảo sát, lượng nước thấp nhất trong hồ bằng $64\\text{ m}^3$}\n\t\\loigiai{\n\t\t\\begin{itemchoice}\n\t\t\t\\itemch Đúng. $L(0) = 80\\text{ m}^3$.\n\t\t\t\\itemch Đúng. $L'(t) = -1{,}5t^2 + 12t - 18$.\n\t\t\t\\itemch Đúng. $L'(t) > 0 \\Leftrightarrow 2 < t < 6$ (ứng với từ $8\\text{h}00$ đến $12\\text{h}00$).\n\t\t\t\\itemch Sai. Ta có $L(10) = -500 + 600 - 180 + 80 = 0\\text{ m}^3 < 64\\text{ m}^3$.\n\t\t\\end{itemchoice}\n\t}\n\\end{ex}"
    },
    {
      "uid": "84ec7a5c8c",
      "id6": "2H2H3-4",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "3",
      "lessonName": "Bài 8. Biểu thức tọa độ của các phép toán vectơ",
      "level": "H",
      "form": "4",
      "qtype": "TF",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 03",
      "figures": [],
      "stem": "Trong không gian chọn hệ trục tọa độ $Oxyz$ (đơn vị: mét, mặt phẳng $(Oxy)$ trùng với mặt đất), một ca-bin cáp treo xuất phát từ ga đi $A(20;10;10)$ chuyển động thẳng đều đến ga đến $B(50;50;130)$ trong thời gian $20$ giây.",
      "options": [
        {
          "label": "a",
          "text": "Vectơ dịch chuyển của ca-bin từ $A$ đến $B$ là $\\overrightarrow{AB} = (30;40;120)$",
          "isTrue": true
        },
        {
          "label": "b",
          "text": "Hình chiếu vuông góc của điểm $B$ lên mặt đất $(Oxy)$ có tọa độ là $(50;0;130)$",
          "isTrue": false
        },
        {
          "label": "c",
          "text": "Tốc độ chuyển động của ca-bin bằng $6{,}5\\text{ m/s}$ và sau $10$ giây ca-bin ở vị trí $M(35;30;70)$",
          "isTrue": true
        },
        {
          "label": "d",
          "text": "Góc nâng giữa tuyến cáp $AB$ và mặt đất $(Oxy)$ lớn hơn $67^\\circ$",
          "isTrue": true
        }
      ],
      "answer": "ĐSĐĐ",
      "solution": "\\begin{itemchoice}\n\t\t\t\\itemch Đúng. $\\overrightarrow{AB} = (30;40;120)$.\n\t\t\t\\itemch Sai. Hình chiếu của $B(50;50;130)$ lên $(Oxy)$ là $(50;50;0)$.\n\t\t\t\\itemch Đúng. $AB = \\sqrt{30^2 + 40^2 + 120^2} = 130\\text{ m} \\Rightarrow v = \\dfrac{130}{20} = 6{,}5\\text{ m/s}$; sau $10$ giây ca-bin ở trung điểm $M(35;30;70)$.\n\t\t\t\\itemch Đúng. $\\sin\\alpha = \\dfrac{120}{130} = \\dfrac{12}{13} \\Rightarrow \\alpha \\approx 67{,}4^\\circ > 67^\\circ$.\n\t\t\\end{itemchoice}",
      "rawLatex": "\\begin{ex}%[2H2H3-4][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 03]\n\tTrong không gian chọn hệ trục tọa độ $Oxyz$ (đơn vị: mét, mặt phẳng $(Oxy)$ trùng với mặt đất), một ca-bin cáp treo xuất phát từ ga đi $A(20;10;10)$ chuyển động thẳng đều đến ga đến $B(50;50;130)$ trong thời gian $20$ giây.\n\t\\choiceTF\n\t{\\True Vectơ dịch chuyển của ca-bin từ $A$ đến $B$ là $\\overrightarrow{AB} = (30;40;120)$}\n\t{Hình chiếu vuông góc của điểm $B$ lên mặt đất $(Oxy)$ có tọa độ là $(50;0;130)$}\n\t{\\True Tốc độ chuyển động của ca-bin bằng $6{,}5\\text{ m/s}$ và sau $10$ giây ca-bin ở vị trí $M(35;30;70)$}\n\t{\\True Góc nâng giữa tuyến cáp $AB$ và mặt đất $(Oxy)$ lớn hơn $67^\\circ$}\n\t\\loigiai{\n\t\t\\begin{itemchoice}\n\t\t\t\\itemch Đúng. $\\overrightarrow{AB} = (30;40;120)$.\n\t\t\t\\itemch Sai. Hình chiếu của $B(50;50;130)$ lên $(Oxy)$ là $(50;50;0)$.\n\t\t\t\\itemch Đúng. $AB = \\sqrt{30^2 + 40^2 + 120^2} = 130\\text{ m} \\Rightarrow v = \\dfrac{130}{20} = 6{,}5\\text{ m/s}$; sau $10$ giây ca-bin ở trung điểm $M(35;30;70)$.\n\t\t\t\\itemch Đúng. $\\sin\\alpha = \\dfrac{120}{130} = \\dfrac{12}{13} \\Rightarrow \\alpha \\approx 67{,}4^\\circ > 67^\\circ$.\n\t\t\\end{itemchoice}\n\t}\n\\end{ex}"
    },
    {
      "uid": "311fcc592d",
      "id6": "2D3H2-2",
      "chapter": "2D3",
      "chapterName": "Chương III",
      "lesson": "2",
      "lessonName": "Bài 10. Phương sai và độ lệch chuẩn",
      "level": "H",
      "form": "2",
      "qtype": "TF",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 03",
      "figures": [],
      "stem": "Thống kê thời gian hoàn thành bài tập về nhà mỗi ngày (đơn vị: phút) của $40$ học sinh lớp 12A thu được bảng ghép nhóm sau:\n\t\n\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tThời gian (phút) & $[10;20)$ & $[20;30)$ & $[30;40)$ & $[40;50)$ & $[50;60)$ \\\\\n\t\t\t\\hline\n\t\t\tSố học sinh & $4$ & $8$ & $16$ & $8$ & $4$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}",
      "options": [
        {
          "label": "a",
          "text": "Cỡ mẫu của bảng số liệu trên là $n = 40$ và khoảng biến thiên bằng $50$ phút",
          "isTrue": true
        },
        {
          "label": "b",
          "text": "Tứ phân vị thứ nhất $Q_1$ thuộc nhóm $[20;30)$ và tứ phân vị thứ ba $Q_3$ thuộc nhóm $[40;50)$",
          "isTrue": true
        },
        {
          "label": "c",
          "text": "Khoảng tứ phân vị của mẫu số liệu ghép nhóm trên bằng $15$ phút",
          "isTrue": true
        },
        {
          "label": "d",
          "text": "Độ lệch chuẩn của mẫu số liệu ghép nhóm trên (làm tròn đến hàng phần trăm) bằng $12{,}05$ phút",
          "isTrue": false
        }
      ],
      "answer": "ĐĐĐS",
      "solution": "\\begin{itemchoice}\n\t\t\t\\itemch Đúng. $n = 40$, $R = 60 - 10 = 50$ phút.\n\t\t\t\\itemch Đúng. $\\dfrac{n}{4} = 10 \\Rightarrow Q_1 \\in [20;30)$; $\\dfrac{3n}{4} = 30 \\Rightarrow Q_3 \\in [40;50)$.\n\t\t\t\\itemch Đúng. $Q_1 = 20 + \\dfrac{10-4}{8}\\cdot 10 = 27{,}5$; $Q_3 = 40 + \\dfrac{30-28}{8}\\cdot 10 = 42{,}5 \\Rightarrow \\Delta_Q = 15$ phút.\n\t\t\t\\itemch Sai. $\\bar{x} = 35$, $s^2 = \\dfrac{4\\cdot 20^2 + 8\\cdot 10^2 + 8\\cdot 10^2 + 4\\cdot 20^2}{40} = 120 \\Rightarrow s = \\sqrt{120} \\approx 10{,}95 \\neq 12{,}05$.\n\t\t\\end{itemchoice}",
      "rawLatex": "\\begin{ex}%[2D3H2-2][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 03]\n\tThống kê thời gian hoàn thành bài tập về nhà mỗi ngày (đơn vị: phút) của $40$ học sinh lớp 12A thu được bảng ghép nhóm sau:\n\t\\begin{center}\n\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tThời gian (phút) & $[10;20)$ & $[20;30)$ & $[30;40)$ & $[40;50)$ & $[50;60)$ \\\\\n\t\t\t\\hline\n\t\t\tSố học sinh & $4$ & $8$ & $16$ & $8$ & $4$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\\end{center}\n\t\\choiceTF\n\t{\\True Cỡ mẫu của bảng số liệu trên là $n = 40$ và khoảng biến thiên bằng $50$ phút}\n\t{\\True Tứ phân vị thứ nhất $Q_1$ thuộc nhóm $[20;30)$ và tứ phân vị thứ ba $Q_3$ thuộc nhóm $[40;50)$}\n\t{\\True Khoảng tứ phân vị của mẫu số liệu ghép nhóm trên bằng $15$ phút}\n\t{Độ lệch chuẩn của mẫu số liệu ghép nhóm trên (làm tròn đến hàng phần trăm) bằng $12{,}05$ phút}\n\t\\loigiai{\n\t\t\\begin{itemchoice}\n\t\t\t\\itemch Đúng. $n = 40$, $R = 60 - 10 = 50$ phút.\n\t\t\t\\itemch Đúng. $\\dfrac{n}{4} = 10 \\Rightarrow Q_1 \\in [20;30)$; $\\dfrac{3n}{4} = 30 \\Rightarrow Q_3 \\in [40;50)$.\n\t\t\t\\itemch Đúng. $Q_1 = 20 + \\dfrac{10-4}{8}\\cdot 10 = 27{,}5$; $Q_3 = 40 + \\dfrac{30-28}{8}\\cdot 10 = 42{,}5 \\Rightarrow \\Delta_Q = 15$ phút.\n\t\t\t\\itemch Sai. $\\bar{x} = 35$, $s^2 = \\dfrac{4\\cdot 20^2 + 8\\cdot 10^2 + 8\\cdot 10^2 + 4\\cdot 20^2}{40} = 120 \\Rightarrow s = \\sqrt{120} \\approx 10{,}95 \\neq 12{,}05$.\n\t\t\\end{itemchoice}\n\t}\n\\end{ex}"
    },
    {
      "uid": "eea830b581",
      "id6": "2D1H3-3",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "3",
      "lessonName": "Bài 3. Đường tiệm cận của đồ thị hàm số",
      "level": "H",
      "form": "3",
      "qtype": "SA",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 03",
      "figures": [],
      "stem": "Tìm giá trị của tham số $m$ để đường tiệm cận xiên của đồ thị hàm số $y = \\dfrac{mx^2 + 2x - 5}{x - 2}$ đi qua điểm $A(1;11)$.",
      "options": [],
      "answer": "3",
      "solution": "Chia đa thức: $y = mx + (2m + 2) + \\dfrac{4m - 1}{x - 2}$. Đường tiệm cận xiên là $y = mx + 2m + 2$ ($m \\neq 0, m \\neq \\dfrac{1}{4}$).\\\\\n\t\tĐi qua $A(1;11) \\Leftrightarrow m\\cdot 1 + 2m + 2 = 11 \\Leftrightarrow 3m = 9 \\Leftrightarrow m = 3$.",
      "rawLatex": "\\begin{ex}%[2D1H3-3][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 03]\n\tTìm giá trị của tham số $m$ để đường tiệm cận xiên của đồ thị hàm số $y = \\dfrac{mx^2 + 2x - 5}{x - 2}$ đi qua điểm $A(1;11)$.\n\t\\shortans{3}\n\t\\loigiai{\n\t\tChia đa thức: $y = mx + (2m + 2) + \\dfrac{4m - 1}{x - 2}$. Đường tiệm cận xiên là $y = mx + 2m + 2$ ($m \\neq 0, m \\neq \\dfrac{1}{4}$).\\\\\n\t\tĐi qua $A(1;11) \\Leftrightarrow m\\cdot 1 + 2m + 2 = 11 \\Leftrightarrow 3m = 9 \\Leftrightarrow m = 3$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "e595ab436b",
      "id6": "2D1V5-1",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "5",
      "lessonName": "Bài 5. Ứng dụng đạo hàm giải quyết vấn đề thực tiễn",
      "level": "V",
      "form": "1",
      "qtype": "SA",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 03",
      "figures": [],
      "stem": "Một xưởng sản xuất $x$ sản phẩm thủ công mỗi ngày ($1 \\le x \\le 20$). Tổng chi phí sản xuất $x$ sản phẩm được cho bởi hàm $C(x) = x^3 - 9x^2 + 30x + 40$ (đơn vị: nghìn đồng). Biết toàn bộ sản phẩm đều được bán hết với giá $78$ nghìn đồng/sản phẩm. Hỏi lợi nhuận lớn nhất mỗi ngày mà xưởng thu được là bao nhiêu nghìn đồng?",
      "options": [],
      "answer": "408",
      "solution": "Hàm lợi nhuận $L(x) = 78x - C(x) = -x^3 + 9x^2 + 48x - 40$.\\\\\n\t\t$L'(x) = -3x^2 + 18x + 48 = 0 \\Leftrightarrow x = 8 \\in [1;20]$ (loại $x = -2$).\\\\\n\t\tLợi nhuận lớn nhất là $L(8) = -512 + 576 + 384 - 40 = 408$ nghìn đồng.",
      "rawLatex": "\\begin{ex}%[2D1V5-1][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 03]\n\tMột xưởng sản xuất $x$ sản phẩm thủ công mỗi ngày ($1 \\le x \\le 20$). Tổng chi phí sản xuất $x$ sản phẩm được cho bởi hàm $C(x) = x^3 - 9x^2 + 30x + 40$ (đơn vị: nghìn đồng). Biết toàn bộ sản phẩm đều được bán hết với giá $78$ nghìn đồng/sản phẩm. Hỏi lợi nhuận lớn nhất mỗi ngày mà xưởng thu được là bao nhiêu nghìn đồng?\n\t\\shortans{408}\n\t\\loigiai{\n\t\tHàm lợi nhuận $L(x) = 78x - C(x) = -x^3 + 9x^2 + 48x - 40$.\\\\\n\t\t$L'(x) = -3x^2 + 18x + 48 = 0 \\Leftrightarrow x = 8 \\in [1;20]$ (loại $x = -2$).\\\\\n\t\tLợi nhuận lớn nhất là $L(8) = -512 + 576 + 384 - 40 = 408$ nghìn đồng.\n\t}\n\\end{ex}"
    },
    {
      "uid": "289585f6b1",
      "id6": "2D1V5-2",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "5",
      "lessonName": "Bài 5. Ứng dụng đạo hàm giải quyết vấn đề thực tiễn",
      "level": "V",
      "form": "2",
      "qtype": "SA",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 03",
      "figures": [],
      "stem": "Một bồn chứa hình trụ được thiết kế đặt nội tiếp bên trong một vòm cầu có bán kính $R = 3\\sqrt{3}\\text{ m}$ sao cho hai đường tròn đáy của hình trụ nằm trên mặt cầu. Hỏi thể tích lớn nhất của bồn chứa hình trụ đó bằng bao nhiêu $\\text{m}^3$ (kết quả làm tròn đến hàng đơn vị)?",
      "options": [],
      "answer": "339",
      "solution": "Gọi $x \\in (0;R)$ là nửa chiều cao hình trụ, bán kính đáy là $r = \\sqrt{R^2 - x^2}$.\\\\\n\t\tThể tích $V(x) = \\pi r^2\\cdot 2x = 2\\pi(27x - x^3)$. Ta có $V'(x) = 2\\pi(27 - 3x^2) = 0 \\Leftrightarrow x = 3$.\\\\\n\t\tSuy ra $V_{\\max} = 2\\pi(81 - 27) = 108\\pi \\approx 339\\text{ m}^3$.",
      "rawLatex": "\\begin{ex}%[2D1V5-2][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 03]\n\tMột bồn chứa hình trụ được thiết kế đặt nội tiếp bên trong một vòm cầu có bán kính $R = 3\\sqrt{3}\\text{ m}$ sao cho hai đường tròn đáy của hình trụ nằm trên mặt cầu. Hỏi thể tích lớn nhất của bồn chứa hình trụ đó bằng bao nhiêu $\\text{m}^3$ (kết quả làm tròn đến hàng đơn vị)?\n\t\\shortans{339}\n\t\\loigiai{\n\t\tGọi $x \\in (0;R)$ là nửa chiều cao hình trụ, bán kính đáy là $r = \\sqrt{R^2 - x^2}$.\\\\\n\t\tThể tích $V(x) = \\pi r^2\\cdot 2x = 2\\pi(27x - x^3)$. Ta có $V'(x) = 2\\pi(27 - 3x^2) = 0 \\Leftrightarrow x = 3$.\\\\\n\t\tSuy ra $V_{\\max} = 2\\pi(81 - 27) = 108\\pi \\approx 339\\text{ m}^3$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "954b7589b0",
      "id6": "2H2H3-2",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "3",
      "lessonName": "Bài 8. Biểu thức tọa độ của các phép toán vectơ",
      "level": "H",
      "form": "2",
      "qtype": "SA",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 03",
      "figures": [],
      "stem": "Trong không gian $Oxyz$, cho ba điểm $A(2;-1;3)$, $B(4;1;0)$ và $C(1;5;2)$. Biết điểm $D(a;b;c)$ là đỉnh thứ tư của hình bình hành $ABCD$. Tính $T = a + b + c$.",
      "options": [],
      "answer": "7",
      "solution": "$ABCD$ là hình bình hành $\\Leftrightarrow D = A + C - B = (2+1-4; -1+5-1; 3+2-0) = (-1;3;5)$.\\\\\n\t\tVậy $T = a + b + c = -1 + 3 + 5 = 7$.",
      "rawLatex": "\\begin{ex}%[2H2H3-2][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 03]\n\tTrong không gian $Oxyz$, cho ba điểm $A(2;-1;3)$, $B(4;1;0)$ và $C(1;5;2)$. Biết điểm $D(a;b;c)$ là đỉnh thứ tư của hình bình hành $ABCD$. Tính $T = a + b + c$.\n\t\\shortans{7}\n\t\\loigiai{\n\t\t$ABCD$ là hình bình hành $\\Leftrightarrow D = A + C - B = (2+1-4; -1+5-1; 3+2-0) = (-1;3;5)$.\\\\\n\t\tVậy $T = a + b + c = -1 + 3 + 5 = 7$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "08d5647616",
      "id6": "2H2C3-4",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "3",
      "lessonName": "Bài 8. Biểu thức tọa độ của các phép toán vectơ",
      "level": "C",
      "form": "4",
      "qtype": "SA",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 03",
      "figures": [],
      "stem": "Trong không gian chọn hệ trục tọa độ $Oxyz$ (đơn vị: mét), mặt phẳng $(Oxy)$ trùng với mặt sàn nhà xưởng. Ba bộ phát tín hiệu đặt tại $A(1;2;5)$, $B(3;-2;3)$ và $C(3;6;3)$. Kỹ sư cần chọn điểm $M(a;b;0)$ trên mặt sàn sao cho độ dài vectơ $P = \\left|2\\overrightarrow{MA} + \\overrightarrow{MB} + \\overrightarrow{MC}\\right|$ đạt giá trị nhỏ nhất là $P_{\\min}$. Tính $T = a + b + P_{\\min}$.",
      "options": [],
      "answer": "20",
      "solution": "Gọi $I$ thỏa mãn $2\\overrightarrow{IA} + \\overrightarrow{IB} + \\overrightarrow{IC} = \\vec{0} \\Rightarrow I = \\dfrac{2A + B + C}{4} = (2;2;4)$.\\\\\n\t\tKhi đó $P = 4MI$. Để $P$ nhỏ nhất với $M \\in (Oxy)$ thì $M$ là hình chiếu của $I$ lên $(Oxy)$, tức $M(2;2;0)$ và $P_{\\min} = 4\\cdot 4 = 16$.\\\\\n\t\tVậy $T = 2 + 2 + 16 = 20$.",
      "rawLatex": "\\begin{ex}%[2H2C3-4][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 03]\n\tTrong không gian chọn hệ trục tọa độ $Oxyz$ (đơn vị: mét), mặt phẳng $(Oxy)$ trùng với mặt sàn nhà xưởng. Ba bộ phát tín hiệu đặt tại $A(1;2;5)$, $B(3;-2;3)$ và $C(3;6;3)$. Kỹ sư cần chọn điểm $M(a;b;0)$ trên mặt sàn sao cho độ dài vectơ $P = \\left|2\\overrightarrow{MA} + \\overrightarrow{MB} + \\overrightarrow{MC}\\right|$ đạt giá trị nhỏ nhất là $P_{\\min}$. Tính $T = a + b + P_{\\min}$.\n\t\\shortans{20}\n\t\\loigiai{\n\t\tGọi $I$ thỏa mãn $2\\overrightarrow{IA} + \\overrightarrow{IB} + \\overrightarrow{IC} = \\vec{0} \\Rightarrow I = \\dfrac{2A + B + C}{4} = (2;2;4)$.\\\\\n\t\tKhi đó $P = 4MI$. Để $P$ nhỏ nhất với $M \\in (Oxy)$ thì $M$ là hình chiếu của $I$ lên $(Oxy)$, tức $M(2;2;0)$ và $P_{\\min} = 4\\cdot 4 = 16$.\\\\\n\t\tVậy $T = 2 + 2 + 16 = 20$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "17ea121e47",
      "id6": "2D3H1-2",
      "chapter": "2D3",
      "chapterName": "Chương III",
      "lesson": "1",
      "lessonName": "Bài 9. Khoảng biến thiên và khoảng tứ phân vị",
      "level": "H",
      "form": "2",
      "qtype": "SA",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 03",
      "figures": [],
      "stem": "Thống kê thời gian di chuyển đến trường (đơn vị: phút) của $40$ học sinh lớp 12 được cho trong bảng ghép nhóm sau:\n\t\n\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tThời gian (phút) & $[20;30)$ & $[30;40)$ & $[40;50)$ & $[50;60)$ & $[60;70)$ \\\\\n\t\t\t\\hline\n\t\t\tSố học sinh & $4$ & $8$ & $14$ & $10$ & $4$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\n\tTính khoảng tứ phân vị $\\Delta_Q$ của mẫu số liệu ghép nhóm trên.",
      "options": [],
      "answer": "16,5",
      "solution": "Ta có $\\dfrac{n}{4} = 10 \\Rightarrow Q_1 = 30 + \\dfrac{10-4}{8}\\cdot 10 = 37{,}5$.\\\\\n\t\t$\\dfrac{3n}{4} = 30 \\Rightarrow Q_3 = 50 + \\dfrac{30-26}{10}\\cdot 10 = 54$.\\\\\n\t\tVậy $\\Delta_Q = 54 - 37{,}5 = 16{,}5$.",
      "rawLatex": "\\begin{ex}%[2D3H1-2][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Gia Định - Mã 03]\n\tThống kê thời gian di chuyển đến trường (đơn vị: phút) của $40$ học sinh lớp 12 được cho trong bảng ghép nhóm sau:\n\t\\begin{center}\n\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tThời gian (phút) & $[20;30)$ & $[30;40)$ & $[40;50)$ & $[50;60)$ & $[60;70)$ \\\\\n\t\t\t\\hline\n\t\t\tSố học sinh & $4$ & $8$ & $14$ & $10$ & $4$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\\end{center}\n\tTính khoảng tứ phân vị $\\Delta_Q$ của mẫu số liệu ghép nhóm trên.\n\t\\shortans{16,5}\n\t\\loigiai{\n\t\tTa có $\\dfrac{n}{4} = 10 \\Rightarrow Q_1 = 30 + \\dfrac{10-4}{8}\\cdot 10 = 37{,}5$.\\\\\n\t\t$\\dfrac{3n}{4} = 30 \\Rightarrow Q_3 = 50 + \\dfrac{30-26}{10}\\cdot 10 = 54$.\\\\\n\t\tVậy $\\Delta_Q = 54 - 37{,}5 = 16{,}5$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "097d1e6df6",
      "id6": "2D1N1-1",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "1",
      "lessonName": "Bài 1. Tính đơn điệu và cực trị của hàm số",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Nguyễn Du BRVT - Đề 01",
      "figures": [],
      "stem": "Cho hàm số $y = x^3 - 3x + 2$. Hàm số đồng biến trên khoảng nào dưới đây?",
      "options": [
        {
          "label": "A",
          "text": "$(-1;1)$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$(-\\infty;-1)$",
          "isTrue": true
        },
        {
          "label": "C",
          "text": "$(-1;+\\infty)$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$(0;2)$",
          "isTrue": false
        }
      ],
      "answer": "B",
      "solution": "Ta có $y' = 3x^2 - 3 > 0 \\Leftrightarrow x < -1$ hoặc $x > 1$. Vậy hàm số đồng biến trên $(-\\infty;-1)$.",
      "rawLatex": "\\begin{ex}%[2D1N1-1][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Nguyễn Du BRVT - Đề 01]\n\tCho hàm số $y = x^3 - 3x + 2$. Hàm số đồng biến trên khoảng nào dưới đây?\n\t\\choice\n\t{$(-1;1)$}\n\t{\\True $(-\\infty;-1)$}\n\t{$(-1;+\\infty)$}\n\t{$(0;2)$}\n\t\\loigiai{\n\t\tTa có $y' = 3x^2 - 3 > 0 \\Leftrightarrow x < -1$ hoặc $x > 1$. Vậy hàm số đồng biến trên $(-\\infty;-1)$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "b2b7a7b4f1",
      "id6": "2D1H1-1",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "1",
      "lessonName": "Bài 1. Tính đơn điệu và cực trị của hàm số",
      "level": "H",
      "form": "1",
      "qtype": "MC",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Nguyễn Du BRVT - Đề 01",
      "figures": [],
      "stem": "Giá trị cực tiểu của hàm số $y = \\dfrac{x^2 - x + 1}{x - 1}$ bằng",
      "options": [
        {
          "label": "A",
          "text": "$-1$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$1$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$3$",
          "isTrue": true
        },
        {
          "label": "D",
          "text": "$2$",
          "isTrue": false
        }
      ],
      "answer": "C",
      "solution": "Ta có $y = x + \\dfrac{1}{x-1}$, $y' = 1 - \\dfrac{1}{(x-1)^2} = 0 \\Leftrightarrow x = 0$ hoặc $x = 2$.\\\\\n\t\tTại $x = 2$, $y'$ đổi dấu từ âm sang dương nên $y_{\\text{CT}} = y(2) = 3$.",
      "rawLatex": "\\begin{ex}%[2D1H1-1][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Nguyễn Du BRVT - Đề 01]\n\tGiá trị cực tiểu của hàm số $y = \\dfrac{x^2 - x + 1}{x - 1}$ bằng\n\t\\choice\n\t{$-1$}\n\t{$1$}\n\t{\\True $3$}\n\t{$2$}\n\t\\loigiai{\n\t\tTa có $y = x + \\dfrac{1}{x-1}$, $y' = 1 - \\dfrac{1}{(x-1)^2} = 0 \\Leftrightarrow x = 0$ hoặc $x = 2$.\\\\\n\t\tTại $x = 2$, $y'$ đổi dấu từ âm sang dương nên $y_{\\text{CT}} = y(2) = 3$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "6f81f66895",
      "id6": "2D1N2-1",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "2",
      "lessonName": "Bài 2. Giá trị lớn nhất và giá trị nhỏ nhất của hàm số",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Nguyễn Du BRVT - Đề 01",
      "figures": [],
      "stem": "Giá trị lớn nhất của hàm số $f(x) = x^4 - 2x^2 + 3$ trên đoạn $[0;2]$ bằng",
      "options": [
        {
          "label": "A",
          "text": "$2$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$3$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$16$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$11$",
          "isTrue": true
        }
      ],
      "answer": "D",
      "solution": "Ta có $f'(x) = 4x^3 - 4x = 0 \\Leftrightarrow x = 0$ hoặc $x = 1$ (trên $[0;2]$).\\\\\n\t\tTính $f(0) = 3$, $f(1) = 2$, $f(2) = 11$. Vậy $\\max\\limits_{[0;2]} f(x) = 11$.",
      "rawLatex": "\\begin{ex}%[2D1N2-1][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Nguyễn Du BRVT - Đề 01]\n\tGiá trị lớn nhất của hàm số $f(x) = x^4 - 2x^2 + 3$ trên đoạn $[0;2]$ bằng\n\t\\choice\n\t{$2$}\n\t{$3$}\n\t{$16$}\n\t{\\True $11$}\n\t\\loigiai{\n\t\tTa có $f'(x) = 4x^3 - 4x = 0 \\Leftrightarrow x = 0$ hoặc $x = 1$ (trên $[0;2]$).\\\\\n\t\tTính $f(0) = 3$, $f(1) = 2$, $f(2) = 11$. Vậy $\\max\\limits_{[0;2]} f(x) = 11$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "d16d0538ea",
      "id6": "2D1N3-1",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "3",
      "lessonName": "Bài 3. Đường tiệm cận của đồ thị hàm số",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Nguyễn Du BRVT - Đề 01",
      "figures": [],
      "stem": "Tiệm cận đứng của đồ thị hàm số $y = \\dfrac{2x-1}{x+1}$ là đường thẳng",
      "options": [
        {
          "label": "A",
          "text": "$x = -1$",
          "isTrue": true
        },
        {
          "label": "B",
          "text": "$x = 2$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$y = 2$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$y = -1$",
          "isTrue": false
        }
      ],
      "answer": "A",
      "solution": "Nghiệm của mẫu số là $x = -1$ (không là nghiệm tử số) nên đường tiệm cận đứng là $x = -1$.",
      "rawLatex": "\\begin{ex}%[2D1N3-1][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Nguyễn Du BRVT - Đề 01]\n\tTiệm cận đứng của đồ thị hàm số $y = \\dfrac{2x-1}{x+1}$ là đường thẳng\n\t\\choice\n\t{\\True $x = -1$}\n\t{$x = 2$}\n\t{$y = 2$}\n\t{$y = -1$}\n\t\\loigiai{\n\t\tNghiệm của mẫu số là $x = -1$ (không là nghiệm tử số) nên đường tiệm cận đứng là $x = -1$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "88a6f07e90",
      "id6": "2D1N4-1",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "4",
      "lessonName": "Bài 4. Khảo sát sự biến thiên và vẽ đồ thị của hàm số",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Nguyễn Du BRVT - Đề 01",
      "figures": [
        "figures/fig_aedd283870c4.svg"
      ],
      "stem": "Đường cong trong hình vẽ sau là đồ thị của hàm số nào dưới đây?",
      "options": [
        {
          "label": "A",
          "text": "$y = x^3 + 3x - 1$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$y = x^3 - 3x^2 - 1$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$y = x^3 - 3x - 1$",
          "isTrue": true
        },
        {
          "label": "D",
          "text": "$y = -x^3 + 3x - 1$",
          "isTrue": false
        }
      ],
      "answer": "C",
      "solution": "Đồ thị có hệ số $a > 0$, đạt cực đại tại $(-1;1)$, cực tiểu tại $(1;-3)$ và cắt $Oy$ tại $(0;-1)$ nên là đồ thị hàm số $y = x^3 - 3x - 1$.",
      "rawLatex": "\\begin{ex}%[2D1N4-1][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Nguyễn Du BRVT - Đề 01]\n\t\\immini{\n\t\tĐường cong trong hình vẽ sau là đồ thị của hàm số nào dưới đây?\n\t\t\\choice\n\t\t{$y = x^3 + 3x - 1$}\n\t\t{$y = x^3 - 3x^2 - 1$}\n\t\t{\\True $y = x^3 - 3x - 1$}\n\t\t{$y = -x^3 + 3x - 1$}\n\t}{\n\t\t\\begin{tikzpicture}[scale=0.5, >=stealth, font=\\footnotesize]\n\t\t\t\\draw[->] (-2.4,0) -- (2.5,0) node[below]{$x$};\n\t\t\t\\draw[->] (0,-3.6) -- (0,2.2) node[left]{$y$};\n\t\t\t\\node[below left] at (0,0) {$O$};\n\t\t\t\\draw[thick, smooth, samples=100, domain=-2.05:2.08] plot (\\x, {(\\x)^3 - 3*(\\x) - 1});\n\t\t\t\\draw[dashed] (-1,0) node[below]{$-1$} -- (-1,1) -- (0,1) node[right]{$1$};\n\t\t\t\\draw[dashed] (1,0) node[above]{$1$} -- (1,-3) -- (0,-3) node[left]{$-3$};\n\t\t\t\\node[left] at (0,-1) {$-1$};\n\t\t\\end{tikzpicture}\n\t}\n\t\\loigiai{\n\t\tĐồ thị có hệ số $a > 0$, đạt cực đại tại $(-1;1)$, cực tiểu tại $(1;-3)$ và cắt $Oy$ tại $(0;-1)$ nên là đồ thị hàm số $y = x^3 - 3x - 1$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "ba2bcfcad3",
      "id6": "2H2N1-1",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "1",
      "lessonName": "Bài 6. Vectơ trong không gian",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Nguyễn Du BRVT - Đề 01",
      "figures": [],
      "stem": "Cho hình hộp $ABCD.A'B'C'D'$. Tổng $\\overrightarrow{AB} + \\overrightarrow{AD} + \\overrightarrow{AA'}$ bằng vectơ nào sau đây?",
      "options": [
        {
          "label": "A",
          "text": "$\\overrightarrow{AC'}$",
          "isTrue": true
        },
        {
          "label": "B",
          "text": "$\\overrightarrow{AC}$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$\\overrightarrow{BD'}$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$\\overrightarrow{A'C}$",
          "isTrue": false
        }
      ],
      "answer": "A",
      "solution": "Theo quy tắc hình hộp, $\\overrightarrow{AB} + \\overrightarrow{AD} + \\overrightarrow{AA'} = \\overrightarrow{AC'}$.",
      "rawLatex": "\\begin{ex}%[2H2N1-1][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Nguyễn Du BRVT - Đề 01]\n\tCho hình hộp $ABCD.A'B'C'D'$. Tổng $\\overrightarrow{AB} + \\overrightarrow{AD} + \\overrightarrow{AA'}$ bằng vectơ nào sau đây?\n\t\\choice\n\t{\\True $\\overrightarrow{AC'}$}\n\t{$\\overrightarrow{AC}$}\n\t{$\\overrightarrow{BD'}$}\n\t{$\\overrightarrow{A'C}$}\n\t\\loigiai{\n\t\tTheo quy tắc hình hộp, $\\overrightarrow{AB} + \\overrightarrow{AD} + \\overrightarrow{AA'} = \\overrightarrow{AC'}$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "1eef67a408",
      "id6": "2H2N2-1",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "2",
      "lessonName": "Bài 7. Hệ trục tọa độ trong không gian",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Nguyễn Du BRVT - Đề 01",
      "figures": [],
      "stem": "Trong không gian $Oxyz$, cho vectơ $\\vec{a} = 2\\vec{i} - 3\\vec{j} + \\vec{k}$. Tọa độ của vectơ $\\vec{a}$ là",
      "options": [
        {
          "label": "A",
          "text": "$(2;3;1)$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$(-2;3;-1)$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$(1;-3;2)$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$(2;-3;1)$",
          "isTrue": true
        }
      ],
      "answer": "D",
      "solution": "Vì $\\vec{a} = 2\\vec{i} - 3\\vec{j} + \\vec{k}$ nên $\\vec{a} = (2;-3;1)$.",
      "rawLatex": "\\begin{ex}%[2H2N2-1][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Nguyễn Du BRVT - Đề 01]\n\tTrong không gian $Oxyz$, cho vectơ $\\vec{a} = 2\\vec{i} - 3\\vec{j} + \\vec{k}$. Tọa độ của vectơ $\\vec{a}$ là\n\t\\choice\n\t{$(2;3;1)$}\n\t{$(-2;3;-1)$}\n\t{$(1;-3;2)$}\n\t{\\True $(2;-3;1)$}\n\t\\loigiai{\n\t\tVì $\\vec{a} = 2\\vec{i} - 3\\vec{j} + \\vec{k}$ nên $\\vec{a} = (2;-3;1)$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "c7025aa94a",
      "id6": "2H2N3-1",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "3",
      "lessonName": "Bài 8. Biểu thức tọa độ của các phép toán vectơ",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Nguyễn Du BRVT - Đề 01",
      "figures": [],
      "stem": "Trong không gian $Oxyz$, cho hai vectơ $\\vec{a} = (1;2;-1)$ và $\\vec{b} = (2;0;3)$. Tọa độ của vectơ $\\vec{u} = \\vec{a} + 2\\vec{b}$ là",
      "options": [
        {
          "label": "A",
          "text": "$(3;2;2)$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$(5;2;5)$",
          "isTrue": true
        },
        {
          "label": "C",
          "text": "$(5;2;2)$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$(4;2;5)$",
          "isTrue": false
        }
      ],
      "answer": "B",
      "solution": "Ta có $\\vec{u} = \\vec{a} + 2\\vec{b} = (1+4; 2+0; -1+6) = (5;2;5)$.",
      "rawLatex": "\\begin{ex}%[2H2N3-1][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Nguyễn Du BRVT - Đề 01]\n\tTrong không gian $Oxyz$, cho hai vectơ $\\vec{a} = (1;2;-1)$ và $\\vec{b} = (2;0;3)$. Tọa độ của vectơ $\\vec{u} = \\vec{a} + 2\\vec{b}$ là\n\t\\choice\n\t{$(3;2;2)$}\n\t{\\True $(5;2;5)$}\n\t{$(5;2;2)$}\n\t{$(4;2;5)$}\n\t\\loigiai{\n\t\tTa có $\\vec{u} = \\vec{a} + 2\\vec{b} = (1+4; 2+0; -1+6) = (5;2;5)$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "3032becc07",
      "id6": "2H2N3-3",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "3",
      "lessonName": "Bài 8. Biểu thức tọa độ của các phép toán vectơ",
      "level": "N",
      "form": "3",
      "qtype": "MC",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Nguyễn Du BRVT - Đề 01",
      "figures": [],
      "stem": "Trong không gian $Oxyz$, cho hai vectơ $\\vec{a} = (1;0;2)$ và $\\vec{b} = (0;1;-1)$. Tích vô hướng $\\vec{a}\\cdot\\vec{b}$ bằng",
      "options": [
        {
          "label": "A",
          "text": "$-2$",
          "isTrue": true
        },
        {
          "label": "B",
          "text": "$2$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$-1$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$0$",
          "isTrue": false
        }
      ],
      "answer": "A",
      "solution": "Ta có $\\vec{a}\\cdot\\vec{b} = 1\\cdot 0 + 0\\cdot 1 + 2\\cdot(-1) = -2$.",
      "rawLatex": "\\begin{ex}%[2H2N3-3][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Nguyễn Du BRVT - Đề 01]\n\tTrong không gian $Oxyz$, cho hai vectơ $\\vec{a} = (1;0;2)$ và $\\vec{b} = (0;1;-1)$. Tích vô hướng $\\vec{a}\\cdot\\vec{b}$ bằng\n\t\\choice\n\t{\\True $-2$}\n\t{$2$}\n\t{$-1$}\n\t{$0$}\n\t\\loigiai{\n\t\tTa có $\\vec{a}\\cdot\\vec{b} = 1\\cdot 0 + 0\\cdot 1 + 2\\cdot(-1) = -2$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "a294033513",
      "id6": "2D3N1-1",
      "chapter": "2D3",
      "chapterName": "Chương III",
      "lesson": "1",
      "lessonName": "Bài 9. Khoảng biến thiên và khoảng tứ phân vị",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Nguyễn Du BRVT - Đề 01",
      "figures": [],
      "stem": "Khoảng biến thiên $R$ của mẫu số liệu ghép nhóm là hiệu số giữa",
      "options": [
        {
          "label": "A",
          "text": "giá trị đại diện lớn nhất và giá trị đại diện nhỏ nhất",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "tứ phân vị thứ ba $Q_3$ và tứ phân vị thứ nhất $Q_1$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "độ lệch chuẩn và số trung bình",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "đầu mút phải của nhóm cuối cùng và đầu mút trái của nhóm đầu tiên",
          "isTrue": true
        }
      ],
      "answer": "D",
      "solution": "Theo định nghĩa, khoảng biến thiên của mẫu số liệu ghép nhóm là hiệu giữa đầu mút phải của nhóm cuối cùng và đầu mút trái của nhóm đầu tiên.",
      "rawLatex": "\\begin{ex}%[2D3N1-1][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Nguyễn Du BRVT - Đề 01]\n\tKhoảng biến thiên $R$ của mẫu số liệu ghép nhóm là hiệu số giữa\n\t\\choice\n\t{giá trị đại diện lớn nhất và giá trị đại diện nhỏ nhất}\n\t{tứ phân vị thứ ba $Q_3$ và tứ phân vị thứ nhất $Q_1$}\n\t{độ lệch chuẩn và số trung bình}\n\t{\\True đầu mút phải của nhóm cuối cùng và đầu mút trái của nhóm đầu tiên}\n\t\\loigiai{\n\t\tTheo định nghĩa, khoảng biến thiên của mẫu số liệu ghép nhóm là hiệu giữa đầu mút phải của nhóm cuối cùng và đầu mút trái của nhóm đầu tiên.\n\t}\n\\end{ex}"
    },
    {
      "uid": "8c21aa077c",
      "id6": "2D3N2-1",
      "chapter": "2D3",
      "chapterName": "Chương III",
      "lesson": "2",
      "lessonName": "Bài 10. Phương sai và độ lệch chuẩn",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Nguyễn Du BRVT - Đề 01",
      "figures": [],
      "stem": "Cho mẫu số liệu ghép nhóm về thời gian tự học (giờ/tuần) của $40$ học sinh có phương sai $s^2 = 4{,}84$. Độ lệch chuẩn $s$ của mẫu số liệu bằng",
      "options": [
        {
          "label": "A",
          "text": "$4{,}84$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$2{,}2$",
          "isTrue": true
        },
        {
          "label": "C",
          "text": "$2{,}34$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$1{,}8$",
          "isTrue": false
        }
      ],
      "answer": "B",
      "solution": "Độ lệch chuẩn $s = \\sqrt{4{,}84} = 2{,}2$.",
      "rawLatex": "\\begin{ex}%[2D3N2-1][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Nguyễn Du BRVT - Đề 01]\n\tCho mẫu số liệu ghép nhóm về thời gian tự học (giờ/tuần) của $40$ học sinh có phương sai $s^2 = 4{,}84$. Độ lệch chuẩn $s$ của mẫu số liệu bằng\n\t\\choice\n\t{$4{,}84$}\n\t{\\True $2{,}2$}\n\t{$2{,}34$}\n\t{$1{,}8$}\n\t\\loigiai{\n\t\tĐộ lệch chuẩn $s = \\sqrt{4{,}84} = 2{,}2$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "495b314006",
      "id6": "2D3N2-1",
      "chapter": "2D3",
      "chapterName": "Chương III",
      "lesson": "2",
      "lessonName": "Bài 10. Phương sai và độ lệch chuẩn",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Nguyễn Du BRVT - Đề 01",
      "figures": [],
      "stem": "Khi so sánh mức độ rủi ro của hai danh mục đầu tư $A$ và $B$ có cùng lợi nhuận trung bình, danh mục nào có độ lệch chuẩn nhỏ hơn thì",
      "options": [
        {
          "label": "A",
          "text": "có mức độ rủi ro cao hơn",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "có mức lợi nhuận cao hơn",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "có mức độ rủi ro thấp hơn (lợi nhuận đồng đều hơn)",
          "isTrue": true
        },
        {
          "label": "D",
          "text": "không thể so sánh được",
          "isTrue": false
        }
      ],
      "answer": "C",
      "solution": "Độ lệch chuẩn càng nhỏ thì số liệu càng ít phân tán quanh số trung bình, nên mức độ rủi ro thấp hơn.",
      "rawLatex": "\\begin{ex}%[2D3N2-1][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Nguyễn Du BRVT - Đề 01]\n\tKhi so sánh mức độ rủi ro của hai danh mục đầu tư $A$ và $B$ có cùng lợi nhuận trung bình, danh mục nào có độ lệch chuẩn nhỏ hơn thì\n\t\\choice\n\t{có mức độ rủi ro cao hơn}\n\t{có mức lợi nhuận cao hơn}\n\t{\\True có mức độ rủi ro thấp hơn (lợi nhuận đồng đều hơn)}\n\t{không thể so sánh được}\n\t\\loigiai{\n\t\tĐộ lệch chuẩn càng nhỏ thì số liệu càng ít phân tán quanh số trung bình, nên mức độ rủi ro thấp hơn.\n\t}\n\\end{ex}"
    },
    {
      "uid": "dbdca577f6",
      "id6": "2D1H4-2",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "4",
      "lessonName": "Bài 4. Khảo sát sự biến thiên và vẽ đồ thị của hàm số",
      "level": "H",
      "form": "2",
      "qtype": "TF",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Nguyễn Du BRVT - Đề 01",
      "figures": [],
      "stem": "Cho hàm số $y = f(x) = \\dfrac{x^2 + 2x - 2}{x - 1}$.",
      "options": [
        {
          "label": "a",
          "text": "Tập xác định của hàm số là $D = \\mathbb{R}\\setminus\\{1\\}$",
          "isTrue": true
        },
        {
          "label": "b",
          "text": "Đồ thị hàm số có tiệm cận xiên là đường thẳng $y = x + 3$",
          "isTrue": true
        },
        {
          "label": "c",
          "text": "Hàm số đạt cực đại tại $x = 0$ với giá trị cực đại $y_{\\text{CĐ}} = 2$",
          "isTrue": true
        },
        {
          "label": "d",
          "text": "Đồ thị hàm số có tâm đối xứng là điểm $I(1;3)$",
          "isTrue": false
        }
      ],
      "answer": "ĐĐĐS",
      "solution": "Ta có $y = x + 3 + \\dfrac{1}{x-1}$, $y' = 1 - \\dfrac{1}{(x-1)^2} = \\dfrac{x^2 - 2x}{(x-1)^2}$.\n\t\t\\begin{itemchoice}\n\t\t\t\\itemch Đúng. $D = \\mathbb{R}\\setminus\\{1\\}$.\n\t\t\t\\itemch Đúng. Đường tiệm cận xiên là $y = x + 3$.\n\t\t\t\\itemch Đúng. $y' = 0 \\Leftrightarrow x = 0$ hoặc $x = 2$. Qua $x = 0$, $y'$ đổi từ dương sang âm nên $y_{\\text{CĐ}} = f(0) = 2$.\n\t\t\t\\itemch Sai. Tâm đối xứng là giao của TCĐ $x = 1$ và TCX $y = x + 3$, tức là $I(1;4) \\neq (1;3)$.\n\t\t\\end{itemchoice}",
      "rawLatex": "\\begin{ex}%[2D1H4-2][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Nguyễn Du BRVT - Đề 01]\n\tCho hàm số $y = f(x) = \\dfrac{x^2 + 2x - 2}{x - 1}$.\n\t\\choiceTF\n\t{\\True Tập xác định của hàm số là $D = \\mathbb{R}\\setminus\\{1\\}$}\n\t{\\True Đồ thị hàm số có tiệm cận xiên là đường thẳng $y = x + 3$}\n\t{\\True Hàm số đạt cực đại tại $x = 0$ với giá trị cực đại $y_{\\text{CĐ}} = 2$}\n\t{Đồ thị hàm số có tâm đối xứng là điểm $I(1;3)$}\n\t\\loigiai{\n\t\tTa có $y = x + 3 + \\dfrac{1}{x-1}$, $y' = 1 - \\dfrac{1}{(x-1)^2} = \\dfrac{x^2 - 2x}{(x-1)^2}$.\n\t\t\\begin{itemchoice}\n\t\t\t\\itemch Đúng. $D = \\mathbb{R}\\setminus\\{1\\}$.\n\t\t\t\\itemch Đúng. Đường tiệm cận xiên là $y = x + 3$.\n\t\t\t\\itemch Đúng. $y' = 0 \\Leftrightarrow x = 0$ hoặc $x = 2$. Qua $x = 0$, $y'$ đổi từ dương sang âm nên $y_{\\text{CĐ}} = f(0) = 2$.\n\t\t\t\\itemch Sai. Tâm đối xứng là giao của TCĐ $x = 1$ và TCX $y = x + 3$, tức là $I(1;4) \\neq (1;3)$.\n\t\t\\end{itemchoice}\n\t}\n\\end{ex}"
    },
    {
      "uid": "a8933dbfc6",
      "id6": "2H2H3-3",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "3",
      "lessonName": "Bài 8. Biểu thức tọa độ của các phép toán vectơ",
      "level": "H",
      "form": "3",
      "qtype": "TF",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Nguyễn Du BRVT - Đề 01",
      "figures": [],
      "stem": "Trong không gian $Oxyz$, cho các điểm $A(1;0;0)$, $B(0;2;0)$, $C(0;0;3)$ và $D(1;2;3)$.",
      "options": [
        {
          "label": "a",
          "text": "$\\overrightarrow{AB} = (-1;2;0)$",
          "isTrue": true
        },
        {
          "label": "b",
          "text": "Trọng tâm $G$ của tam giác $ABC$ có tọa độ là $\\left(\\dfrac{1}{3};\\dfrac{2}{3};1\\right)$",
          "isTrue": true
        },
        {
          "label": "c",
          "text": "Tích vô hướng $\\overrightarrow{AB}\\cdot\\overrightarrow{CD}$ bằng $1$",
          "isTrue": false
        },
        {
          "label": "d",
          "text": "Độ dài đoạn thẳng $AD$ bằng $\\sqrt{13}$",
          "isTrue": true
        }
      ],
      "answer": "ĐĐSĐ",
      "solution": "\\begin{itemchoice}\n\t\t\t\\itemch Đúng. $\\overrightarrow{AB} = (-1;2;0)$.\n\t\t\t\\itemch Đúng. $G\\left(\\dfrac{1+0+0}{3}; \\dfrac{0+2+0}{3}; \\dfrac{0+0+3}{3}\\right) = \\left(\\dfrac{1}{3};\\dfrac{2}{3};1\\right)$.\n\t\t\t\\itemch Sai. $\\overrightarrow{CD} = (1;2;0) \\Rightarrow \\overrightarrow{AB}\\cdot\\overrightarrow{CD} = (-1)\\cdot 1 + 2\\cdot 2 + 0 = 3 \\neq 1$.\n\t\t\t\\itemch Đúng. $\\overrightarrow{AD} = (0;2;3) \\Rightarrow AD = \\sqrt{0 + 4 + 9} = \\sqrt{13}$.\n\t\t\\end{itemchoice}",
      "rawLatex": "\\begin{ex}%[2H2H3-3][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Nguyễn Du BRVT - Đề 01]\n\tTrong không gian $Oxyz$, cho các điểm $A(1;0;0)$, $B(0;2;0)$, $C(0;0;3)$ và $D(1;2;3)$.\n\t\\choiceTF\n\t{\\True $\\overrightarrow{AB} = (-1;2;0)$}\n\t{\\True Trọng tâm $G$ của tam giác $ABC$ có tọa độ là $\\left(\\dfrac{1}{3};\\dfrac{2}{3};1\\right)$}\n\t{Tích vô hướng $\\overrightarrow{AB}\\cdot\\overrightarrow{CD}$ bằng $1$}\n\t{\\True Độ dài đoạn thẳng $AD$ bằng $\\sqrt{13}$}\n\t\\loigiai{\n\t\t\\begin{itemchoice}\n\t\t\t\\itemch Đúng. $\\overrightarrow{AB} = (-1;2;0)$.\n\t\t\t\\itemch Đúng. $G\\left(\\dfrac{1+0+0}{3}; \\dfrac{0+2+0}{3}; \\dfrac{0+0+3}{3}\\right) = \\left(\\dfrac{1}{3};\\dfrac{2}{3};1\\right)$.\n\t\t\t\\itemch Sai. $\\overrightarrow{CD} = (1;2;0) \\Rightarrow \\overrightarrow{AB}\\cdot\\overrightarrow{CD} = (-1)\\cdot 1 + 2\\cdot 2 + 0 = 3 \\neq 1$.\n\t\t\t\\itemch Đúng. $\\overrightarrow{AD} = (0;2;3) \\Rightarrow AD = \\sqrt{0 + 4 + 9} = \\sqrt{13}$.\n\t\t\\end{itemchoice}\n\t}\n\\end{ex}"
    },
    {
      "uid": "9a301790f5",
      "id6": "2D3H1-2",
      "chapter": "2D3",
      "chapterName": "Chương III",
      "lesson": "1",
      "lessonName": "Bài 9. Khoảng biến thiên và khoảng tứ phân vị",
      "level": "H",
      "form": "2",
      "qtype": "TF",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Nguyễn Du BRVT - Đề 01",
      "figures": [],
      "stem": "Thống kê điểm thi môn Toán của $50$ học sinh lớp 12A được ghi lại trong bảng số liệu ghép nhóm sau:\n\t\n\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tĐiểm số & $[5;6)$ & $[6;7)$ & $[7;8)$ & $[8;9)$ & $[9;10]$ \\\\\n\t\t\t\\hline\n\t\t\tSố học sinh & $6$ & $14$ & $18$ & $8$ & $4$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}",
      "options": [
        {
          "label": "a",
          "text": "Cỡ mẫu $n = 50$",
          "isTrue": true
        },
        {
          "label": "b",
          "text": "Nhóm chứa mốt của mẫu số liệu là nhóm $[7;8)$",
          "isTrue": true
        },
        {
          "label": "c",
          "text": "Số trung bình của mẫu số liệu ghép nhóm là $7{,}3$ điểm",
          "isTrue": true
        },
        {
          "label": "d",
          "text": "Khoảng tứ phân vị $\\Delta_Q$ của mẫu số liệu ghép nhóm lớn hơn $1{,}6$",
          "isTrue": false
        }
      ],
      "answer": "ĐĐĐS",
      "solution": "\\begin{itemchoice}\n\t\t\t\\itemch Đúng. $n = 6 + 14 + 18 + 8 + 4 = 50$.\n\t\t\t\\itemch Đúng. Nhóm $[7;8)$ có tần số lớn nhất là $18$.\n\t\t\t\\itemch Đúng. $\\bar{x} = \\dfrac{6\\cdot 5{,}5 + 14\\cdot 6{,}5 + 18\\cdot 7{,}5 + 8\\cdot 8{,}5 + 4\\cdot 9{,}5}{50} = \\dfrac{365}{50} = 7{,}3$.\n\t\t\t\\itemch Sai. $Q_1 = 6 + \\dfrac{12{,}5 - 6}{14}\\cdot 1 \\approx 6{,}464$; $Q_3 = 7 + \\dfrac{37{,}5 - 20}{18}\\cdot 1 \\approx 7{,}972 \\Rightarrow \\Delta_Q \\approx 1{,}51 < 1{,}6$.\n\t\t\\end{itemchoice}",
      "rawLatex": "\\begin{ex}%[2D3H1-2][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Nguyễn Du BRVT - Đề 01]\n\tThống kê điểm thi môn Toán của $50$ học sinh lớp 12A được ghi lại trong bảng số liệu ghép nhóm sau:\n\t\\begin{center}\n\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tĐiểm số & $[5;6)$ & $[6;7)$ & $[7;8)$ & $[8;9)$ & $[9;10]$ \\\\\n\t\t\t\\hline\n\t\t\tSố học sinh & $6$ & $14$ & $18$ & $8$ & $4$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\\end{center}\n\t\\choiceTF\n\t{\\True Cỡ mẫu $n = 50$}\n\t{\\True Nhóm chứa mốt của mẫu số liệu là nhóm $[7;8)$}\n\t{\\True Số trung bình của mẫu số liệu ghép nhóm là $7{,}3$ điểm}\n\t{Khoảng tứ phân vị $\\Delta_Q$ của mẫu số liệu ghép nhóm lớn hơn $1{,}6$}\n\t\\loigiai{\n\t\t\\begin{itemchoice}\n\t\t\t\\itemch Đúng. $n = 6 + 14 + 18 + 8 + 4 = 50$.\n\t\t\t\\itemch Đúng. Nhóm $[7;8)$ có tần số lớn nhất là $18$.\n\t\t\t\\itemch Đúng. $\\bar{x} = \\dfrac{6\\cdot 5{,}5 + 14\\cdot 6{,}5 + 18\\cdot 7{,}5 + 8\\cdot 8{,}5 + 4\\cdot 9{,}5}{50} = \\dfrac{365}{50} = 7{,}3$.\n\t\t\t\\itemch Sai. $Q_1 = 6 + \\dfrac{12{,}5 - 6}{14}\\cdot 1 \\approx 6{,}464$; $Q_3 = 7 + \\dfrac{37{,}5 - 20}{18}\\cdot 1 \\approx 7{,}972 \\Rightarrow \\Delta_Q \\approx 1{,}51 < 1{,}6$.\n\t\t\\end{itemchoice}\n\t}\n\\end{ex}"
    },
    {
      "uid": "023df461d5",
      "id6": "2D1H5-2",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "5",
      "lessonName": "Bài 5. Ứng dụng đạo hàm giải quyết vấn đề thực tiễn",
      "level": "H",
      "form": "2",
      "qtype": "TF",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Nguyễn Du BRVT - Đề 01",
      "figures": [],
      "stem": "Một người nông dân muốn rào một khu đất hình chữ nhật giáp một bờ sông thẳng để trồng rau. Bờ sông không cần rào. Người đó có sẵn $40\\text{ m}$ lưới thép để rào ba cạnh còn lại. Gọi $x$ (m) là độ dài mỗi cạnh vuông góc với bờ sông.",
      "options": [
        {
          "label": "a",
          "text": "Chiều dài của khu đất (cạnh song song với bờ sông) là $40 - 2x\\text{ (m)}$",
          "isTrue": true
        },
        {
          "label": "b",
          "text": "Diện tích khu đất là $S(x) = 40x - 2x^2\\text{ (m}^2)$ với $0 < x < 20$",
          "isTrue": true
        },
        {
          "label": "c",
          "text": "$S'(x) = 40 - 4x$ và $S'(x) = 0$ khi $x = 10$",
          "isTrue": true
        },
        {
          "label": "d",
          "text": "Diện tích lớn nhất của khu đất là $400\\text{ m}^2$",
          "isTrue": false
        }
      ],
      "answer": "ĐĐĐS",
      "solution": "\\begin{itemchoice}\n\t\t\t\\itemch Đúng. Chiều dài cạnh song song bờ sông là $40 - 2x$ (m).\n\t\t\t\\itemch Đúng. $S(x) = x(40 - 2x) = 40x - 2x^2$ với $0 < x < 20$.\n\t\t\t\\itemch Đúng. $S'(x) = 40 - 4x = 0 \\Leftrightarrow x = 10$.\n\t\t\t\\itemch Sai. Diện tích lớn nhất là $S(10) = 40\\cdot 10 - 2\\cdot 10^2 = 200\\text{ m}^2$.\n\t\t\\end{itemchoice}",
      "rawLatex": "\\begin{ex}%[2D1H5-2][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Nguyễn Du BRVT - Đề 01]\n\tMột người nông dân muốn rào một khu đất hình chữ nhật giáp một bờ sông thẳng để trồng rau. Bờ sông không cần rào. Người đó có sẵn $40\\text{ m}$ lưới thép để rào ba cạnh còn lại. Gọi $x$ (m) là độ dài mỗi cạnh vuông góc với bờ sông.\n\t\\choiceTF\n\t{\\True Chiều dài của khu đất (cạnh song song với bờ sông) là $40 - 2x\\text{ (m)}$}\n\t{\\True Diện tích khu đất là $S(x) = 40x - 2x^2\\text{ (m}^2)$ với $0 < x < 20$}\n\t{\\True $S'(x) = 40 - 4x$ và $S'(x) = 0$ khi $x = 10$}\n\t{Diện tích lớn nhất của khu đất là $400\\text{ m}^2$}\n\t\\loigiai{\n\t\t\\begin{itemchoice}\n\t\t\t\\itemch Đúng. Chiều dài cạnh song song bờ sông là $40 - 2x$ (m).\n\t\t\t\\itemch Đúng. $S(x) = x(40 - 2x) = 40x - 2x^2$ với $0 < x < 20$.\n\t\t\t\\itemch Đúng. $S'(x) = 40 - 4x = 0 \\Leftrightarrow x = 10$.\n\t\t\t\\itemch Sai. Diện tích lớn nhất là $S(10) = 40\\cdot 10 - 2\\cdot 10^2 = 200\\text{ m}^2$.\n\t\t\\end{itemchoice}\n\t}\n\\end{ex}"
    },
    {
      "uid": "da4d789aec",
      "id6": "2D1H1-4",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "1",
      "lessonName": "Bài 1. Tính đơn điệu và cực trị của hàm số",
      "level": "H",
      "form": "4",
      "qtype": "SA",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Nguyễn Du BRVT - Đề 01",
      "figures": [],
      "stem": "Tìm giá trị của tham số $m$ để hàm số $y = \\dfrac{1}{3}x^3 - mx^2 + (m^2 - 4)x + 1$ đạt cực tiểu tại $x = 3$.",
      "options": [],
      "answer": "1",
      "solution": "Ta có $y' = x^2 - 2mx + m^2 - 4$ và $y'' = 2x - 2m$.\\\\\n\t\tĐiều kiện cần: $y'(3) = 9 - 6m + m^2 - 4 = 0 \\Leftrightarrow m^2 - 6m + 5 = 0 \\Leftrightarrow m = 1$ hoặc $m = 5$.\\\\\n\t\tĐiều kiện đủ (cực tiểu): $y''(3) = 6 - 2m > 0 \\Leftrightarrow m < 3$. Vậy $m = 1$.",
      "rawLatex": "\\begin{ex}%[2D1H1-4][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Nguyễn Du BRVT - Đề 01]\n\tTìm giá trị của tham số $m$ để hàm số $y = \\dfrac{1}{3}x^3 - mx^2 + (m^2 - 4)x + 1$ đạt cực tiểu tại $x = 3$.\n\t\\shortans{1}\n\t\\loigiai{\n\t\tTa có $y' = x^2 - 2mx + m^2 - 4$ và $y'' = 2x - 2m$.\\\\\n\t\tĐiều kiện cần: $y'(3) = 9 - 6m + m^2 - 4 = 0 \\Leftrightarrow m^2 - 6m + 5 = 0 \\Leftrightarrow m = 1$ hoặc $m = 5$.\\\\\n\t\tĐiều kiện đủ (cực tiểu): $y''(3) = 6 - 2m > 0 \\Leftrightarrow m < 3$. Vậy $m = 1$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "24e13548a5",
      "id6": "2D1V5-3",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "5",
      "lessonName": "Bài 5. Ứng dụng đạo hàm giải quyết vấn đề thực tiễn",
      "level": "V",
      "form": "3",
      "qtype": "SA",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Nguyễn Du BRVT - Đề 01",
      "figures": [],
      "stem": "Một vật chuyển động thẳng theo quy luật $s(t) = -t^3 + 9t^2 + 12t$, trong đó $t$ (giây) là thời gian và $s(t)$ (mét) là quãng đường vật đi được sau thời gian $t$. Trong $6$ giây đầu tiên ($0 \\le t \\le 6$), vận tốc lớn nhất của vật bằng bao nhiêu m/s?",
      "options": [],
      "answer": "39",
      "solution": "Vận tốc của vật là $v(t) = s'(t) = -3t^2 + 18t + 12$.\\\\\n\t\tTa có $v'(t) = -6t + 18 = 0 \\Leftrightarrow t = 3 \\in [0;6]$.\\\\\n\t\tVận tốc lớn nhất là $v(3) = -27 + 54 + 12 = 39\\text{ m/s}$.",
      "rawLatex": "\\begin{ex}%[2D1V5-3][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Nguyễn Du BRVT - Đề 01]\n\tMột vật chuyển động thẳng theo quy luật $s(t) = -t^3 + 9t^2 + 12t$, trong đó $t$ (giây) là thời gian và $s(t)$ (mét) là quãng đường vật đi được sau thời gian $t$. Trong $6$ giây đầu tiên ($0 \\le t \\le 6$), vận tốc lớn nhất của vật bằng bao nhiêu m/s?\n\t\\shortans{39}\n\t\\loigiai{\n\t\tVận tốc của vật là $v(t) = s'(t) = -3t^2 + 18t + 12$.\\\\\n\t\tTa có $v'(t) = -6t + 18 = 0 \\Leftrightarrow t = 3 \\in [0;6]$.\\\\\n\t\tVận tốc lớn nhất là $v(3) = -27 + 54 + 12 = 39\\text{ m/s}$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "272e6d2dfc",
      "id6": "2D1V5-2",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "5",
      "lessonName": "Bài 5. Ứng dụng đạo hàm giải quyết vấn đề thực tiễn",
      "level": "V",
      "form": "2",
      "qtype": "SA",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Nguyễn Du BRVT - Đề 01",
      "figures": [],
      "stem": "Một công ty muốn sản xuất thùng hình hộp chữ nhật không nắp, đáy là hình vuông, thể tích bằng $108\\text{ dm}^3$. Tìm diện tích toàn phần nhỏ nhất của chiếc thùng (đơn vị $\\text{dm}^2$).",
      "options": [],
      "answer": "108",
      "solution": "Gọi cạnh đáy là $x > 0$ (dm), chiều cao $h = \\dfrac{108}{x^2}$.\\\\\n\t\tDiện tích toàn phần $S(x) = x^2 + 4xh = x^2 + \\dfrac{432}{x}$.\\\\\n\t\tTa có $S'(x) = 2x - \\dfrac{432}{x^2} = 0 \\Leftrightarrow x^3 = 216 \\Leftrightarrow x = 6$.\\\\\n\t\tSuy ra $S_{\\min} = S(6) = 36 + 72 = 108\\text{ dm}^2$.",
      "rawLatex": "\\begin{ex}%[2D1V5-2][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Nguyễn Du BRVT - Đề 01]\n\tMột công ty muốn sản xuất thùng hình hộp chữ nhật không nắp, đáy là hình vuông, thể tích bằng $108\\text{ dm}^3$. Tìm diện tích toàn phần nhỏ nhất của chiếc thùng (đơn vị $\\text{dm}^2$).\n\t\\shortans{108}\n\t\\loigiai{\n\t\tGọi cạnh đáy là $x > 0$ (dm), chiều cao $h = \\dfrac{108}{x^2}$.\\\\\n\t\tDiện tích toàn phần $S(x) = x^2 + 4xh = x^2 + \\dfrac{432}{x}$.\\\\\n\t\tTa có $S'(x) = 2x - \\dfrac{432}{x^2} = 0 \\Leftrightarrow x^3 = 216 \\Leftrightarrow x = 6$.\\\\\n\t\tSuy ra $S_{\\min} = S(6) = 36 + 72 = 108\\text{ dm}^2$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "3023e6a17a",
      "id6": "2H2H3-4",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "3",
      "lessonName": "Bài 8. Biểu thức tọa độ của các phép toán vectơ",
      "level": "H",
      "form": "4",
      "qtype": "SA",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Nguyễn Du BRVT - Đề 01",
      "figures": [],
      "stem": "Trong hệ tọa độ $Oxyz$ (đơn vị km), ra đa phát hiện một chiếc máy bay di chuyển với vận tốc và hướng không đổi từ điểm $A(800;500;7)$ đến điểm $B(940;550;9)$ trong $10$ phút. Nếu máy bay tiếp tục giữ nguyên vận tốc và hướng bay thì tọa độ của máy bay sau $5$ phút tiếp theo là $C(x;y;z)$. Tính $x + y\\cdot z$.",
      "options": [],
      "answer": "6760",
      "solution": "Ta có $\\overrightarrow{AB} = (140;50;2)$. Trong $5$ phút tiếp theo, $\\overrightarrow{BC} = \\dfrac{1}{2}\\overrightarrow{AB} = (70;25;1)$.\\\\\n\t\tSuy ra $C(940+70; 550+25; 9+1) = (1010; 575; 10)$.\\\\\n\t\tVậy $x + y\\cdot z = 1010 + 575\\cdot 10 = 6760$.",
      "rawLatex": "\\begin{ex}%[2H2H3-4][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Nguyễn Du BRVT - Đề 01]\n\tTrong hệ tọa độ $Oxyz$ (đơn vị km), ra đa phát hiện một chiếc máy bay di chuyển với vận tốc và hướng không đổi từ điểm $A(800;500;7)$ đến điểm $B(940;550;9)$ trong $10$ phút. Nếu máy bay tiếp tục giữ nguyên vận tốc và hướng bay thì tọa độ của máy bay sau $5$ phút tiếp theo là $C(x;y;z)$. Tính $x + y\\cdot z$.\n\t\\shortans{6760}\n\t\\loigiai{\n\t\tTa có $\\overrightarrow{AB} = (140;50;2)$. Trong $5$ phút tiếp theo, $\\overrightarrow{BC} = \\dfrac{1}{2}\\overrightarrow{AB} = (70;25;1)$.\\\\\n\t\tSuy ra $C(940+70; 550+25; 9+1) = (1010; 575; 10)$.\\\\\n\t\tVậy $x + y\\cdot z = 1010 + 575\\cdot 10 = 6760$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "7b5344b073",
      "id6": "2H2C3-3",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "3",
      "lessonName": "Bài 8. Biểu thức tọa độ của các phép toán vectơ",
      "level": "C",
      "form": "3",
      "qtype": "SA",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Nguyễn Du BRVT - Đề 01",
      "figures": [],
      "stem": "Trong không gian với hệ trục tọa độ $Oxyz$, cho tứ diện $ABCD$ có $A(1;3;-2)$, $B(-1;-1;0)$, $C(3;1;-1)$, $D(0;2;-2)$. Xét điểm $M$ thay đổi trên mặt phẳng $(Oxy)$. Khi $f = \\left|\\overrightarrow{MA}+\\overrightarrow{MB}+\\overrightarrow{MC}\\right| + 3\\left|\\overrightarrow{MD}\\right|$ đạt giá trị nhỏ nhất thì điểm $M$ có tọa độ là $(a;b;c)$. Giá trị của biểu thức $T = a^2 + b^2 + c^2$ bằng bao nhiêu (làm tròn đến hàng phần trăm)?",
      "options": [],
      "answer": "2,22",
      "solution": "Gọi $G(1;1;-1)$ là trọng tâm tam giác $ABC$. Khi đó $f = 3(MG + MD)$.\\\\\n\t\tVì $G$ và $D$ cùng phía với $(Oxy)$, lấy $D'(0;2;2)$ đối xứng với $D$ qua $(Oxy)$.\\\\\n\t\t$MG + MD = MG + MD' \\ge GD'$, dấu bằng xảy ra khi $M = GD' \\cap (Oxy)$.\\\\\n\t\tTa có $\\overrightarrow{GD'} = (-1;1;3)$, nên $M(1-t; 1+t; -1+3t)$. Cho $z_M = 0 \\Rightarrow t = \\dfrac{1}{3} \\Rightarrow M\\left(\\dfrac{2}{3}; \\dfrac{4}{3}; 0\\right)$.\\\\\n\t\tVậy $T = a^2 + b^2 + c^2 = \\dfrac{4}{9} + \\dfrac{16}{9} + 0 = \\dfrac{20}{9} \\approx 2{,}22$.",
      "rawLatex": "\\begin{ex}%[2H2C3-3][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Nguyễn Du BRVT - Đề 01]\n\tTrong không gian với hệ trục tọa độ $Oxyz$, cho tứ diện $ABCD$ có $A(1;3;-2)$, $B(-1;-1;0)$, $C(3;1;-1)$, $D(0;2;-2)$. Xét điểm $M$ thay đổi trên mặt phẳng $(Oxy)$. Khi $f = \\left|\\overrightarrow{MA}+\\overrightarrow{MB}+\\overrightarrow{MC}\\right| + 3\\left|\\overrightarrow{MD}\\right|$ đạt giá trị nhỏ nhất thì điểm $M$ có tọa độ là $(a;b;c)$. Giá trị của biểu thức $T = a^2 + b^2 + c^2$ bằng bao nhiêu (làm tròn đến hàng phần trăm)?\n\t\\shortans{2,22}\n\t\\loigiai{\n\t\tGọi $G(1;1;-1)$ là trọng tâm tam giác $ABC$. Khi đó $f = 3(MG + MD)$.\\\\\n\t\tVì $G$ và $D$ cùng phía với $(Oxy)$, lấy $D'(0;2;2)$ đối xứng với $D$ qua $(Oxy)$.\\\\\n\t\t$MG + MD = MG + MD' \\ge GD'$, dấu bằng xảy ra khi $M = GD' \\cap (Oxy)$.\\\\\n\t\tTa có $\\overrightarrow{GD'} = (-1;1;3)$, nên $M(1-t; 1+t; -1+3t)$. Cho $z_M = 0 \\Rightarrow t = \\dfrac{1}{3} \\Rightarrow M\\left(\\dfrac{2}{3}; \\dfrac{4}{3}; 0\\right)$.\\\\\n\t\tVậy $T = a^2 + b^2 + c^2 = \\dfrac{4}{9} + \\dfrac{16}{9} + 0 = \\dfrac{20}{9} \\approx 2{,}22$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "8f578a7fa8",
      "id6": "2D3H2-2",
      "chapter": "2D3",
      "chapterName": "Chương III",
      "lesson": "2",
      "lessonName": "Bài 10. Phương sai và độ lệch chuẩn",
      "level": "H",
      "form": "2",
      "qtype": "SA",
      "source": "Ôn tập HK1 Toán 12 2026-2027 - THPT Nguyễn Du BRVT - Đề 01",
      "figures": [],
      "stem": "Một nông trường đo chiều cao (đơn vị mét) của $100$ cây bạch đàn và thu được mẫu số liệu ghép nhóm như bảng sau. Tính độ lệch chuẩn của mẫu số liệu (làm tròn đến hàng phần mười).\n\t\n\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tChiều cao (m) & $[8;10)$ & $[10;12)$ & $[12;14)$ & $[14;16)$ & $[16;18)$ \\\\\n\t\t\t\\hline\n\t\t\tSố cây & $10$ & $25$ & $35$ & $20$ & $10$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}",
      "options": [],
      "answer": "2,2",
      "solution": "Giá trị đại diện là $9; 11; 13; 15; 17$. Số trung bình $\\bar{x} = \\dfrac{10\\cdot 9 + 25\\cdot 11 + 35\\cdot 13 + 20\\cdot 15 + 10\\cdot 17}{100} = 12{,}9$.\\\\\n\t\tPhương sai $s^2 = \\dfrac{10\\cdot 81 + 25\\cdot 121 + 35\\cdot 169 + 20\\cdot 225 + 10\\cdot 289}{100} - 12{,}9^2 = 171{,}4 - 166{,}41 = 4{,}99$.\\\\\n\t\tĐộ lệch chuẩn $s = \\sqrt{4{,}99} \\approx 2{,}2$.",
      "rawLatex": "\\begin{ex}%[2D3H2-2][Nguồn: Ôn tập HK1 Toán 12 2026-2027 - THPT Nguyễn Du BRVT - Đề 01]\n\tMột nông trường đo chiều cao (đơn vị mét) của $100$ cây bạch đàn và thu được mẫu số liệu ghép nhóm như bảng sau. Tính độ lệch chuẩn của mẫu số liệu (làm tròn đến hàng phần mười).\n\t\\begin{center}\n\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tChiều cao (m) & $[8;10)$ & $[10;12)$ & $[12;14)$ & $[14;16)$ & $[16;18)$ \\\\\n\t\t\t\\hline\n\t\t\tSố cây & $10$ & $25$ & $35$ & $20$ & $10$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\\end{center}\n\t\\shortans{2,2}\n\t\\loigiai{\n\t\tGiá trị đại diện là $9; 11; 13; 15; 17$. Số trung bình $\\bar{x} = \\dfrac{10\\cdot 9 + 25\\cdot 11 + 35\\cdot 13 + 20\\cdot 15 + 10\\cdot 17}{100} = 12{,}9$.\\\\\n\t\tPhương sai $s^2 = \\dfrac{10\\cdot 81 + 25\\cdot 121 + 35\\cdot 169 + 20\\cdot 225 + 10\\cdot 289}{100} - 12{,}9^2 = 171{,}4 - 166{,}41 = 4{,}99$.\\\\\n\t\tĐộ lệch chuẩn $s = \\sqrt{4{,}99} \\approx 2{,}2$.\n\t}\n\\end{ex}"
    }
  ]
};
