// Tự động sinh bởi scripts/bank_manager.py sync
window.BANK_DATA = {
  "total": 365,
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
      "uid": "816b1f8292",
      "id6": "2D1N1-1",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "1",
      "lessonName": "Bài 1. Tính đơn điệu và cực trị của hàm số",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 1",
      "figures": [],
      "stem": "Hàm số nào sau đây nghịch biến trên $\\mathbb{R}$?",
      "options": [
        {
          "label": "A",
          "text": "$y = -x^2 + 2$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$y = -2021x + 1$",
          "isTrue": true
        },
        {
          "label": "C",
          "text": "$y = x^2 - 3x + 4$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$y = \\dfrac{1}{x - 1}$",
          "isTrue": false
        }
      ],
      "answer": "B",
      "solution": "Xét hàm số bậc nhất $y = -2021x + 1$, ta có hệ số góc $a = -2021 < 0$ (hoặc đạo hàm $y' = -2021 < 0$, $\\forall x \\in \\mathbb{R}$). Do đó hàm số này nghịch biến trên $\\mathbb{R}$.",
      "rawLatex": "\\begin{ex}%[2D1N1-1][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 1]\n\tHàm số nào sau đây nghịch biến trên $\\mathbb{R}$?\n\t\\choice\n\t{$y = -x^2 + 2$}\n\t{\\True $y = -2021x + 1$}\n\t{$y = x^2 - 3x + 4$}\n\t{$y = \\dfrac{1}{x - 1}$}\n\t\\loigiai{\n\t\tXét hàm số bậc nhất $y = -2021x + 1$, ta có hệ số góc $a = -2021 < 0$ (hoặc đạo hàm $y' = -2021 < 0$, $\\forall x \\in \\mathbb{R}$). Do đó hàm số này nghịch biến trên $\\mathbb{R}$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "92e03181e5",
      "id6": "2D1H1-1",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "1",
      "lessonName": "Bài 1. Tính đơn điệu và cực trị của hàm số",
      "level": "H",
      "form": "1",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 1",
      "figures": [],
      "stem": "Cho hàm số $y = \\dfrac{x^2 - 2x + 1}{x - 2}$. Khi đó",
      "options": [
        {
          "label": "A",
          "text": "Hàm số đồng biến trên các khoảng $(-1; 2)$ và $(2; 3)$.",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "Hàm số đồng biến trên $(-\\infty; 2)$.",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "Hàm số đồng biến trên $(2; +\\infty)$.",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "Hàm số đồng biến trên các khoảng $(-\\infty; 1)$ và $(3; +\\infty)$.",
          "isTrue": true
        }
      ],
      "answer": "D",
      "solution": "Tập xác định của hàm số $D = \\mathbb{R} \\setminus \\{2\\}$.\\\\\n\t\tTa có $y' = \\dfrac{x^2 - 4x + 3}{(x - 2)^2}$.\\\\\n\t\t$y' = 0 \\Leftrightarrow x^2 - 4x + 3 = 0 \\Leftrightarrow x = 1$ hoặc $x = 3$.\\\\\n\t\tTa có bảng biến thiên:\n\t\t\\begin{center}\n\t\t\t\\begin{tikzpicture}\n\t\t\t\t\\tkzTabInit[nocadre=false,lgt=1.2,espcl=2.1,deltacl=0.5]\n\t\t\t\t{$x$ /0.7,$y'$ /0.7,$y$ /2.0}\n\t\t\t\t{$-\\infty$,$1$,$2$,$3$,$+\\infty$}\n\t\t\t\t\\tkzTabLine{ ,+,0,-,d,-,0,+, }\n\t\t\t\t\\tkzTabVar{-/$-\\infty$,+/$0$,-D+/$-\\infty$/$+\\infty$,-/$4$,+/$+\\infty$}\n\t\t\t\\end{tikzpicture}\n\t\t\\end{center}\n\t\tDựa vào bảng biến thiên, hàm số đồng biến trên $(-\\infty; 1)$ và $(3; +\\infty)$.",
      "rawLatex": "\\begin{ex}%[2D1H1-1][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 1]\n\tCho hàm số $y = \\dfrac{x^2 - 2x + 1}{x - 2}$. Khi đó\n\t\\choice\n\t{Hàm số đồng biến trên các khoảng $(-1; 2)$ và $(2; 3)$.}\n\t{Hàm số đồng biến trên $(-\\infty; 2)$.}\n\t{Hàm số đồng biến trên $(2; +\\infty)$.}\n\t{\\True Hàm số đồng biến trên các khoảng $(-\\infty; 1)$ và $(3; +\\infty)$.}\n\t\\loigiai{\n\t\tTập xác định của hàm số $D = \\mathbb{R} \\setminus \\{2\\}$.\\\\\n\t\tTa có $y' = \\dfrac{x^2 - 4x + 3}{(x - 2)^2}$.\\\\\n\t\t$y' = 0 \\Leftrightarrow x^2 - 4x + 3 = 0 \\Leftrightarrow x = 1$ hoặc $x = 3$.\\\\\n\t\tTa có bảng biến thiên:\n\t\t\\begin{center}\n\t\t\t\\begin{tikzpicture}\n\t\t\t\t\\tkzTabInit[nocadre=false,lgt=1.2,espcl=2.1,deltacl=0.5]\n\t\t\t\t{$x$ /0.7,$y'$ /0.7,$y$ /2.0}\n\t\t\t\t{$-\\infty$,$1$,$2$,$3$,$+\\infty$}\n\t\t\t\t\\tkzTabLine{ ,+,0,-,d,-,0,+, }\n\t\t\t\t\\tkzTabVar{-/$-\\infty$,+/$0$,-D+/$-\\infty$/$+\\infty$,-/$4$,+/$+\\infty$}\n\t\t\t\\end{tikzpicture}\n\t\t\\end{center}\n\t\tDựa vào bảng biến thiên, hàm số đồng biến trên $(-\\infty; 1)$ và $(3; +\\infty)$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "398b687e07",
      "id6": "2D1N1-1",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "1",
      "lessonName": "Bài 1. Tính đơn điệu và cực trị của hàm số",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 1",
      "figures": [],
      "stem": "Khẳng định nào sau đây đúng về tính đơn điệu của hàm số $y = \\dfrac{2x + 4}{1 - x}$?",
      "options": [
        {
          "label": "A",
          "text": "Hàm số đồng biến trên các khoảng $(-\\infty; 1)$ và $(1; +\\infty)$.",
          "isTrue": true
        },
        {
          "label": "B",
          "text": "Hàm số nghịch biến trên các khoảng $(-\\infty; 1) \\cup (1; +\\infty)$.",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "Hàm số nghịch biến trên các khoảng $(-\\infty; 1)$ và $(1; +\\infty)$.",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "Hàm số đồng biến trên các khoảng $(-\\infty; -1)$ và $(-1; +\\infty)$.",
          "isTrue": false
        }
      ],
      "answer": "A",
      "solution": "Tập xác định của hàm số là $D = \\mathbb{R} \\setminus \\{1\\}$. Ta có $y' = \\dfrac{6}{(1 - x)^2} > 0$, $\\forall x \\ne 1$ nên hàm số đồng biến trên các khoảng $(-\\infty; 1)$ và $(1; +\\infty)$.\\\\\n\t\tBảng biến thiên:\n\t\t\\begin{center}\n\t\t\t\\begin{tikzpicture}\n\t\t\t\t\\tkzTabInit[nocadre=false,lgt=1.2,espcl=2.6,deltacl=0.5]\n\t\t\t\t{$x$ /0.7,$y'$ /0.7,$y$ /2.0}\n\t\t\t\t{$-\\infty$,$1$,$+\\infty$}\n\t\t\t\t\\tkzTabLine{ ,+,d,+, }\n\t\t\t\t\\tkzTabVar{-/$-2$,+D-/$+\\infty$/$-\\infty$,+/$-2$}\n\t\t\t\\end{tikzpicture}\n\t\t\\end{center}",
      "rawLatex": "\\begin{ex}%[2D1N1-1][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 1]\n\tKhẳng định nào sau đây đúng về tính đơn điệu của hàm số $y = \\dfrac{2x + 4}{1 - x}$?\n\t\\choice\n\t{\\True Hàm số đồng biến trên các khoảng $(-\\infty; 1)$ và $(1; +\\infty)$.}\n\t{Hàm số nghịch biến trên các khoảng $(-\\infty; 1) \\cup (1; +\\infty)$.}\n\t{Hàm số nghịch biến trên các khoảng $(-\\infty; 1)$ và $(1; +\\infty)$.}\n\t{Hàm số đồng biến trên các khoảng $(-\\infty; -1)$ và $(-1; +\\infty)$.}\n\t\\loigiai{\n\t\tTập xác định của hàm số là $D = \\mathbb{R} \\setminus \\{1\\}$. Ta có $y' = \\dfrac{6}{(1 - x)^2} > 0$, $\\forall x \\ne 1$ nên hàm số đồng biến trên các khoảng $(-\\infty; 1)$ và $(1; +\\infty)$.\\\\\n\t\tBảng biến thiên:\n\t\t\\begin{center}\n\t\t\t\\begin{tikzpicture}\n\t\t\t\t\\tkzTabInit[nocadre=false,lgt=1.2,espcl=2.6,deltacl=0.5]\n\t\t\t\t{$x$ /0.7,$y'$ /0.7,$y$ /2.0}\n\t\t\t\t{$-\\infty$,$1$,$+\\infty$}\n\t\t\t\t\\tkzTabLine{ ,+,d,+, }\n\t\t\t\t\\tkzTabVar{-/$-2$,+D-/$+\\infty$/$-\\infty$,+/$-2$}\n\t\t\t\\end{tikzpicture}\n\t\t\\end{center}\n\t}\n\\end{ex}"
    },
    {
      "uid": "3d53a770e0",
      "id6": "2D1N1-3",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "1",
      "lessonName": "Bài 1. Tính đơn điệu và cực trị của hàm số",
      "level": "N",
      "form": "3",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 1",
      "figures": [
        "figures/fig_bc2c0f417c21.svg"
      ],
      "stem": "Cho hàm số $y = f(x)$ có bảng xét dấu đạo hàm như sau:\n\t\n\t\t\n\t\n\tKhẳng định nào dưới đây là đúng?",
      "options": [
        {
          "label": "A",
          "text": "Hàm số nghịch biến trên $(-\\infty; -2)$.",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "Hàm số đồng biến trên $(-2; 0)$.",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "Hàm số nghịch biến trên $(0; 2)$.",
          "isTrue": true
        },
        {
          "label": "D",
          "text": "Hàm số đồng biến trên $(-\\infty; 0)$.",
          "isTrue": false
        }
      ],
      "answer": "C",
      "solution": "$y' < 0$ trên $(0; 2)$ nên hàm số nghịch biến trên $(0; 2)$.",
      "rawLatex": "\\begin{ex}%[2D1N1-3][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 1]\n\tCho hàm số $y = f(x)$ có bảng xét dấu đạo hàm như sau:\n\t\\begin{center}\n\t\t\\begin{tikzpicture}\n\t\t\t\\tkzTabInit[nocadre=false,lgt=1.2,espcl=2.0,deltacl=0.5]\n\t\t\t{$x$ /0.7,$y'$ /0.7}\n\t\t\t{$-\\infty$,$-2$,$0$,$2$,$+\\infty$}\n\t\t\t\\tkzTabLine{ ,+,0,-,d,-,0,+, }\n\t\t\\end{tikzpicture}\n\t\\end{center}\n\tKhẳng định nào dưới đây là đúng?\n\t\\choice\n\t{Hàm số nghịch biến trên $(-\\infty; -2)$.}\n\t{Hàm số đồng biến trên $(-2; 0)$.}\n\t{\\True Hàm số nghịch biến trên $(0; 2)$.}\n\t{Hàm số đồng biến trên $(-\\infty; 0)$.}\n\t\\loigiai{\n\t\t$y' < 0$ trên $(0; 2)$ nên hàm số nghịch biến trên $(0; 2)$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "52210586e3",
      "id6": "2D1N1-3",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "1",
      "lessonName": "Bài 1. Tính đơn điệu và cực trị của hàm số",
      "level": "N",
      "form": "3",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 1",
      "figures": [
        "figures/fig_8c640dbbf5f4.svg"
      ],
      "stem": "Cho hàm số $y = f(x)$ có bảng biến thiên như sau:\n\t\n\t\t\n\t\n\tHàm số đã cho đồng biến trên khoảng nào dưới đây?",
      "options": [
        {
          "label": "A",
          "text": "$(1; +\\infty)$.",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$(-1; 0)$.",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$(-1; 1)$.",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$(0; 1)$.",
          "isTrue": true
        }
      ],
      "answer": "D",
      "solution": "Dựa trên bảng biến thiên, hàm số đã cho đồng biến trên khoảng $(-\\infty; -1)$ và $(0; 1)$.",
      "rawLatex": "\\begin{ex}%[2D1N1-3][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 1]\n\tCho hàm số $y = f(x)$ có bảng biến thiên như sau:\n\t\\begin{center}\n\t\t\\begin{tikzpicture}\n\t\t\t\\tkzTabInit[nocadre=false,lgt=1.3,espcl=2.0,deltacl=0.5]\n\t\t\t{$x$ /0.7,$f'(x)$ /0.7,$f(x)$ /2.0}\n\t\t\t{$-\\infty$,$-1$,$0$,$1$,$+\\infty$}\n\t\t\t\\tkzTabLine{ ,+,0,-,0,+,0,-, }\n\t\t\t\\tkzTabVar{-/$-\\infty$,+/$2$,-/$1$,+/$2$,-/$-\\infty$}\n\t\t\\end{tikzpicture}\n\t\\end{center}\n\tHàm số đã cho đồng biến trên khoảng nào dưới đây?\n\t\\choice\n\t{$(1; +\\infty)$.}\n\t{$(-1; 0)$.}\n\t{$(-1; 1)$.}\n\t{\\True $(0; 1)$.}\n\t\\loigiai{\n\t\tDựa trên bảng biến thiên, hàm số đã cho đồng biến trên khoảng $(-\\infty; -1)$ và $(0; 1)$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "3448b47687",
      "id6": "2D1N1-3",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "1",
      "lessonName": "Bài 1. Tính đơn điệu và cực trị của hàm số",
      "level": "N",
      "form": "3",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 1",
      "figures": [
        "figures/fig_a26a44d4377e.svg"
      ],
      "stem": "Cho hàm số $y = f(x)$ liên tục trên $\\mathbb{R}$ và có bảng biến thiên như sau:\n\t\n\t\t\n\t\n\tHàm số đã cho nghịch biến trên khoảng nào dưới đây?",
      "options": [
        {
          "label": "A",
          "text": "$(3; +\\infty)$.",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$(1; 4)$.",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$(-\\infty; 0)$.",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$(0; 3)$.",
          "isTrue": true
        }
      ],
      "answer": "D",
      "solution": "Dựa vào bảng biến thiên, ta thấy hàm số đã cho nghịch biến trên khoảng $(0; 3)$.",
      "rawLatex": "\\begin{ex}%[2D1N1-3][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 1]\n\tCho hàm số $y = f(x)$ liên tục trên $\\mathbb{R}$ và có bảng biến thiên như sau:\n\t\\begin{center}\n\t\t\\begin{tikzpicture}\n\t\t\t\\tkzTabInit[nocadre=false,lgt=1.3,espcl=2.4,deltacl=0.5]\n\t\t\t{$x$ /0.7,$f'(x)$ /0.7,$f(x)$ /2.0}\n\t\t\t{$-\\infty$,$0$,$3$,$+\\infty$}\n\t\t\t\\tkzTabLine{ ,+,0,-,0,+, }\n\t\t\t\\tkzTabVar{-/$-\\infty$,+/$2$,-/$-4$,+/$+\\infty$}\n\t\t\\end{tikzpicture}\n\t\\end{center}\n\tHàm số đã cho nghịch biến trên khoảng nào dưới đây?\n\t\\choice\n\t{$(3; +\\infty)$.}\n\t{$(1; 4)$.}\n\t{$(-\\infty; 0)$.}\n\t{\\True $(0; 3)$.}\n\t\\loigiai{\n\t\tDựa vào bảng biến thiên, ta thấy hàm số đã cho nghịch biến trên khoảng $(0; 3)$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "a847f8d9af",
      "id6": "2D1N1-3",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "1",
      "lessonName": "Bài 1. Tính đơn điệu và cực trị của hàm số",
      "level": "N",
      "form": "3",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 1",
      "figures": [
        "figures/fig_dc1f24fbc0e8.svg"
      ],
      "stem": "Cho hàm số $f(x)$ có tập xác định $D = \\mathbb{R} \\setminus \\{1\\}$ và có bảng xét dấu đạo hàm như sau:\n\t\n\t\t\n\t\n\tMệnh đề nào dưới đây đúng?",
      "options": [
        {
          "label": "A",
          "text": "Hàm số đã cho đồng biến trên khoảng $(1; 5)$.",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "Hàm số đã cho nghịch biến trên khoảng $(-\\infty; 1)$.",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "Hàm số đã cho đồng biến trên khoảng $(5; +\\infty)$.",
          "isTrue": true
        },
        {
          "label": "D",
          "text": "Hàm số đã cho nghịch biến trên khoảng $(0; 5)$.",
          "isTrue": false
        }
      ],
      "answer": "C",
      "solution": "Căn cứ bảng xét dấu đạo hàm suy ra chỉ có đáp án C đúng.",
      "rawLatex": "\\begin{ex}%[2D1N1-3][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 1]\n\tCho hàm số $f(x)$ có tập xác định $D = \\mathbb{R} \\setminus \\{1\\}$ và có bảng xét dấu đạo hàm như sau:\n\t\\begin{center}\n\t\t\\begin{tikzpicture}\n\t\t\t\\tkzTabInit[nocadre=false,lgt=1.3,espcl=2.0,deltacl=0.5]\n\t\t\t{$x$ /0.7,$f'(x)$ /0.7}\n\t\t\t{$-\\infty$,$0$,$1$,$5$,$+\\infty$}\n\t\t\t\\tkzTabLine{ ,+,0,-,d,-,0,+, }\n\t\t\\end{tikzpicture}\n\t\\end{center}\n\tMệnh đề nào dưới đây đúng?\n\t\\choice\n\t{Hàm số đã cho đồng biến trên khoảng $(1; 5)$.}\n\t{Hàm số đã cho nghịch biến trên khoảng $(-\\infty; 1)$.}\n\t{\\True Hàm số đã cho đồng biến trên khoảng $(5; +\\infty)$.}\n\t{Hàm số đã cho nghịch biến trên khoảng $(0; 5)$.}\n\t\\loigiai{\n\t\tCăn cứ bảng xét dấu đạo hàm suy ra chỉ có đáp án C đúng.\n\t}\n\\end{ex}"
    },
    {
      "uid": "99074a66aa",
      "id6": "2D1H1-4",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "1",
      "lessonName": "Bài 1. Tính đơn điệu và cực trị của hàm số",
      "level": "H",
      "form": "4",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 1",
      "figures": [],
      "stem": "Có bao nhiêu giá trị nguyên của tham số $m$ thuộc đoạn $[-10; 10]$ để hàm số $y = x^3 - 3x^2 + mx + 1$ đồng biến trên $\\mathbb{R}$?",
      "options": [
        {
          "label": "A",
          "text": "$7$.",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$9$.",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$8$.",
          "isTrue": true
        },
        {
          "label": "D",
          "text": "$10$.",
          "isTrue": false
        }
      ],
      "answer": "C",
      "solution": "Ta có $y' = 3x^2 - 6x + m$. Hàm số đồng biến trên $\\mathbb{R}$ khi và chỉ khi $y' \\ge 0$ với mọi $x \\in \\mathbb{R} \\Leftrightarrow \\Delta' = 9 - 3m \\le 0 \\Leftrightarrow m \\ge 3$.\\\\\n\t\tKết hợp $m \\in [-10; 10]$, $m$ nguyên: $m \\in \\{3; 4; \\ldots; 10\\}$, có $8$ giá trị.",
      "rawLatex": "\\begin{ex}%[2D1H1-4][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 1]\n\tCó bao nhiêu giá trị nguyên của tham số $m$ thuộc đoạn $[-10; 10]$ để hàm số $y = x^3 - 3x^2 + mx + 1$ đồng biến trên $\\mathbb{R}$?\n\t\\choice\n\t{$7$.}\n\t{$9$.}\n\t{\\True $8$.}\n\t{$10$.}\n\t\\loigiai{\n\t\tTa có $y' = 3x^2 - 6x + m$. Hàm số đồng biến trên $\\mathbb{R}$ khi và chỉ khi $y' \\ge 0$ với mọi $x \\in \\mathbb{R} \\Leftrightarrow \\Delta' = 9 - 3m \\le 0 \\Leftrightarrow m \\ge 3$.\\\\\n\t\tKết hợp $m \\in [-10; 10]$, $m$ nguyên: $m \\in \\{3; 4; \\ldots; 10\\}$, có $8$ giá trị.\n\t}\n\\end{ex}"
    },
    {
      "uid": "9deb957bee",
      "id6": "2D1V1-4",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "1",
      "lessonName": "Bài 1. Tính đơn điệu và cực trị của hàm số",
      "level": "V",
      "form": "4",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 1",
      "figures": [],
      "stem": "Có bao nhiêu giá trị nguyên của tham số $m$ để phương trình $\\sqrt{x} + \\sqrt{x + 5} = m$ có nghiệm thuộc đoạn $[4; 20]$?",
      "options": [
        {
          "label": "A",
          "text": "$5$.",
          "isTrue": true
        },
        {
          "label": "B",
          "text": "$4$.",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$6$.",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$10$.",
          "isTrue": false
        }
      ],
      "answer": "A",
      "solution": "Xét $f(x) = \\sqrt{x} + \\sqrt{x + 5}$ trên $[4; 20]$: $f'(x) = \\dfrac{1}{2\\sqrt{x}} + \\dfrac{1}{2\\sqrt{x + 5}} > 0$ nên $f$ đồng biến và liên tục trên $[4; 20]$.\\\\\n\t\tBảng biến thiên:\n\t\t\\begin{center}\n\t\t\t\\begin{tikzpicture}\n\t\t\t\t\\tkzTabInit[nocadre=false,lgt=1.3,espcl=3.2,deltacl=0.6]\n\t\t\t\t{$x$ /0.7,$f'(x)$ /0.7,$f(x)$ /2.0}\n\t\t\t\t{$4$,$20$}\n\t\t\t\t\\tkzTabLine{ ,+, }\n\t\t\t\t\\tkzTabVar{-/$5$,+/$5 + 2\\sqrt{5}$}\n\t\t\t\\end{tikzpicture}\n\t\t\\end{center}\n\t\tDo đó tập giá trị của $f$ trên $[4; 20]$ là $[f(4); f(20)] = \\left[5; 5 + 2\\sqrt{5}\\right]$, với $5 + 2\\sqrt{5} \\approx 9{,}47$.\\\\\n\t\tPhương trình có nghiệm thuộc $[4; 20] \\Leftrightarrow 5 \\le m \\le 5 + 2\\sqrt{5}$. Các giá trị nguyên: $5; 6; 7; 8; 9$, có $5$ giá trị.",
      "rawLatex": "\\begin{ex}%[2D1V1-4][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 1]\n\tCó bao nhiêu giá trị nguyên của tham số $m$ để phương trình $\\sqrt{x} + \\sqrt{x + 5} = m$ có nghiệm thuộc đoạn $[4; 20]$?\n\t\\choice\n\t{\\True $5$.}\n\t{$4$.}\n\t{$6$.}\n\t{$10$.}\n\t\\loigiai{\n\t\tXét $f(x) = \\sqrt{x} + \\sqrt{x + 5}$ trên $[4; 20]$: $f'(x) = \\dfrac{1}{2\\sqrt{x}} + \\dfrac{1}{2\\sqrt{x + 5}} > 0$ nên $f$ đồng biến và liên tục trên $[4; 20]$.\\\\\n\t\tBảng biến thiên:\n\t\t\\begin{center}\n\t\t\t\\begin{tikzpicture}\n\t\t\t\t\\tkzTabInit[nocadre=false,lgt=1.3,espcl=3.2,deltacl=0.6]\n\t\t\t\t{$x$ /0.7,$f'(x)$ /0.7,$f(x)$ /2.0}\n\t\t\t\t{$4$,$20$}\n\t\t\t\t\\tkzTabLine{ ,+, }\n\t\t\t\t\\tkzTabVar{-/$5$,+/$5 + 2\\sqrt{5}$}\n\t\t\t\\end{tikzpicture}\n\t\t\\end{center}\n\t\tDo đó tập giá trị của $f$ trên $[4; 20]$ là $[f(4); f(20)] = \\left[5; 5 + 2\\sqrt{5}\\right]$, với $5 + 2\\sqrt{5} \\approx 9{,}47$.\\\\\n\t\tPhương trình có nghiệm thuộc $[4; 20] \\Leftrightarrow 5 \\le m \\le 5 + 2\\sqrt{5}$. Các giá trị nguyên: $5; 6; 7; 8; 9$, có $5$ giá trị.\n\t}\n\\end{ex}"
    },
    {
      "uid": "b8204e891a",
      "id6": "2D1H5-3",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "5",
      "lessonName": "Bài 5. Ứng dụng đạo hàm giải quyết vấn đề thực tiễn",
      "level": "H",
      "form": "3",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 1",
      "figures": [],
      "stem": "Một công ty sản xuất và bán một loại sản phẩm với lợi nhuận biểu diễn bởi hàm số $P(x) = 50x - x^2$ (với $x$ là số lượng sản phẩm). Khẳng định nào sau đây là đúng về sự biến thiên của hàm số?",
      "options": [
        {
          "label": "A",
          "text": "Đồng biến trên $\\mathbb{R}$.",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "Nghịch biến trên $\\mathbb{R}$.",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "Nghịch biến trên $(0; 25)$ và đồng biến trên $(25; +\\infty)$.",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "Đồng biến trên $(0; 25)$ và nghịch biến trên $(25; +\\infty)$.",
          "isTrue": true
        }
      ],
      "answer": "D",
      "solution": "Ta có $P'(x) = 50 - 2x$. Cho $P'(x) = 0 \\Rightarrow 50 - 2x = 0 \\Rightarrow x = 25$. Với $x \\in (0; 25)$ thì $P'(x) > 0$, hàm số đồng biến. Với $x \\in (25; +\\infty)$ thì $P'(x) < 0$, hàm số nghịch biến. Vậy hàm số đồng biến trên $(0; 25)$ và nghịch biến trên $(25; +\\infty)$.\\\\\n\t\tBảng biến thiên:\n\t\t\\begin{center}\n\t\t\t\\begin{tikzpicture}\n\t\t\t\t\\tkzTabInit[nocadre=false,lgt=1.3,espcl=2.5,deltacl=0.5]\n\t\t\t\t{$x$ /0.7,$P'(x)$ /0.7,$P(x)$ /2.0}\n\t\t\t\t{$0$,$25$,$+\\infty$}\n\t\t\t\t\\tkzTabLine{ ,+,0,-, }\n\t\t\t\t\\tkzTabVar{-/$0$,+/$625$,-/$-\\infty$}\n\t\t\t\\end{tikzpicture}\n\t\t\\end{center}",
      "rawLatex": "\\begin{ex}%[2D1H5-3][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 1]\n\tMột công ty sản xuất và bán một loại sản phẩm với lợi nhuận biểu diễn bởi hàm số $P(x) = 50x - x^2$ (với $x$ là số lượng sản phẩm). Khẳng định nào sau đây là đúng về sự biến thiên của hàm số?\n\t\\choice\n\t{Đồng biến trên $\\mathbb{R}$.}\n\t{Nghịch biến trên $\\mathbb{R}$.}\n\t{Nghịch biến trên $(0; 25)$ và đồng biến trên $(25; +\\infty)$.}\n\t{\\True Đồng biến trên $(0; 25)$ và nghịch biến trên $(25; +\\infty)$.}\n\t\\loigiai{\n\t\tTa có $P'(x) = 50 - 2x$. Cho $P'(x) = 0 \\Rightarrow 50 - 2x = 0 \\Rightarrow x = 25$. Với $x \\in (0; 25)$ thì $P'(x) > 0$, hàm số đồng biến. Với $x \\in (25; +\\infty)$ thì $P'(x) < 0$, hàm số nghịch biến. Vậy hàm số đồng biến trên $(0; 25)$ và nghịch biến trên $(25; +\\infty)$.\\\\\n\t\tBảng biến thiên:\n\t\t\\begin{center}\n\t\t\t\\begin{tikzpicture}\n\t\t\t\t\\tkzTabInit[nocadre=false,lgt=1.3,espcl=2.5,deltacl=0.5]\n\t\t\t\t{$x$ /0.7,$P'(x)$ /0.7,$P(x)$ /2.0}\n\t\t\t\t{$0$,$25$,$+\\infty$}\n\t\t\t\t\\tkzTabLine{ ,+,0,-, }\n\t\t\t\t\\tkzTabVar{-/$0$,+/$625$,-/$-\\infty$}\n\t\t\t\\end{tikzpicture}\n\t\t\\end{center}\n\t}\n\\end{ex}"
    },
    {
      "uid": "7de2aa479d",
      "id6": "2D1H5-3",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "5",
      "lessonName": "Bài 5. Ứng dụng đạo hàm giải quyết vấn đề thực tiễn",
      "level": "H",
      "form": "3",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 1",
      "figures": [],
      "stem": "Thể tích nước trong một bể (đơn vị: lít) sau $t$ phút kể từ lúc bắt đầu theo dõi được cho bởi $V(t) = t^3 - 15t^2 + 48t + 200$ với $0 \\le t \\le 10$. Trong $10$ phút đó, tổng thời gian mà thể tích nước trong bể giảm là",
      "options": [
        {
          "label": "A",
          "text": "$2$ phút.",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$8$ phút.",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$4$ phút.",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$6$ phút.",
          "isTrue": true
        }
      ],
      "answer": "D",
      "solution": "Ta có $V'(t) = 3t^2 - 30t + 48 = 3(t - 2)(t - 8)$.\\\\\n\t\tTrên $[0; 10]$: $V'(t) < 0 \\Leftrightarrow 2 < t < 8$.\\\\\n\t\tBảng biến thiên:\n\t\t\\begin{center}\n\t\t\t\\begin{tikzpicture}\n\t\t\t\t\\tkzTabInit[nocadre=false,lgt=1.3,espcl=2.2,deltacl=0.5]\n\t\t\t\t{$t$ /0.7,$V'(t)$ /0.7,$V(t)$ /2.0}\n\t\t\t\t{$0$,$2$,$8$,$10$}\n\t\t\t\t\\tkzTabLine{ ,+,0,-,0,+, }\n\t\t\t\t\\tkzTabVar{-/$200$,+/$244$,-/$136$,+/$180$}\n\t\t\t\\end{tikzpicture}\n\t\t\\end{center}\n\t\tThể tích nước giảm trong khoảng $(2; 8)$, tổng thời gian là $8 - 2 = 6$ phút.",
      "rawLatex": "\\begin{ex}%[2D1H5-3][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 1]\n\tThể tích nước trong một bể (đơn vị: lít) sau $t$ phút kể từ lúc bắt đầu theo dõi được cho bởi $V(t) = t^3 - 15t^2 + 48t + 200$ với $0 \\le t \\le 10$. Trong $10$ phút đó, tổng thời gian mà thể tích nước trong bể giảm là\n\t\\choice\n\t{$2$ phút.}\n\t{$8$ phút.}\n\t{$4$ phút.}\n\t{\\True $6$ phút.}\n\t\\loigiai{\n\t\tTa có $V'(t) = 3t^2 - 30t + 48 = 3(t - 2)(t - 8)$.\\\\\n\t\tTrên $[0; 10]$: $V'(t) < 0 \\Leftrightarrow 2 < t < 8$.\\\\\n\t\tBảng biến thiên:\n\t\t\\begin{center}\n\t\t\t\\begin{tikzpicture}\n\t\t\t\t\\tkzTabInit[nocadre=false,lgt=1.3,espcl=2.2,deltacl=0.5]\n\t\t\t\t{$t$ /0.7,$V'(t)$ /0.7,$V(t)$ /2.0}\n\t\t\t\t{$0$,$2$,$8$,$10$}\n\t\t\t\t\\tkzTabLine{ ,+,0,-,0,+, }\n\t\t\t\t\\tkzTabVar{-/$200$,+/$244$,-/$136$,+/$180$}\n\t\t\t\\end{tikzpicture}\n\t\t\\end{center}\n\t\tThể tích nước giảm trong khoảng $(2; 8)$, tổng thời gian là $8 - 2 = 6$ phút.\n\t}\n\\end{ex}"
    },
    {
      "uid": "cc319c8295",
      "id6": "2D1N5-3",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "5",
      "lessonName": "Bài 5. Ứng dụng đạo hàm giải quyết vấn đề thực tiễn",
      "level": "N",
      "form": "3",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 1",
      "figures": [],
      "stem": "Xét một chất điểm chuyển động trên một trục số nằm ngang, chiều dương từ trái sang phải. Giả sử tọa độ $x(t)$ (mét) của chất điểm trên trục số đã chọn tại thời điểm $t \\ge 0$ (giây) được cho bởi công thức $x(t) = t^3 - 7t^2 + 11t + 5$. Vận tốc của chất điểm tại thời điểm $t = 4$ (giây) là bao nhiêu mét/giây?",
      "options": [
        {
          "label": "A",
          "text": "$1$.",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$2$.",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$3$.",
          "isTrue": true
        },
        {
          "label": "D",
          "text": "$5$.",
          "isTrue": false
        }
      ],
      "answer": "C",
      "solution": "Vận tốc $v(t) = x'(t) = 3t^2 - 14t + 11$.\\\\\n\t\t$v(4) = 3 \\cdot 16 - 14 \\cdot 4 + 11 = 3$ (m/s).",
      "rawLatex": "\\begin{ex}%[2D1N5-3][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 1]\n\tXét một chất điểm chuyển động trên một trục số nằm ngang, chiều dương từ trái sang phải. Giả sử tọa độ $x(t)$ (mét) của chất điểm trên trục số đã chọn tại thời điểm $t \\ge 0$ (giây) được cho bởi công thức $x(t) = t^3 - 7t^2 + 11t + 5$. Vận tốc của chất điểm tại thời điểm $t = 4$ (giây) là bao nhiêu mét/giây?\n\t\\choice\n\t{$1$.}\n\t{$2$.}\n\t{\\True $3$.}\n\t{$5$.}\n\t\\loigiai{\n\t\tVận tốc $v(t) = x'(t) = 3t^2 - 14t + 11$.\\\\\n\t\t$v(4) = 3 \\cdot 16 - 14 \\cdot 4 + 11 = 3$ (m/s).\n\t}\n\\end{ex}"
    },
    {
      "uid": "d6fa317b6c",
      "id6": "2D1V5-3",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "5",
      "lessonName": "Bài 5. Ứng dụng đạo hàm giải quyết vấn đề thực tiễn",
      "level": "V",
      "form": "3",
      "qtype": "TF",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 1",
      "figures": [],
      "stem": "Một hạt chuyển động trên một trục thẳng đứng chiều dương hướng lên trên sao cho tọa độ của hạt (đơn vị mét) tại thời điểm $t$ giây là $s = \\dfrac{2}{3}t^3 - 18t + 5$, $t \\ge 0$.",
      "options": [
        {
          "label": "a",
          "text": "Quãng đường hạt đi được trong $6$ giây đầu tiên là $108\\text{ m}$.",
          "isTrue": true
        },
        {
          "label": "b",
          "text": "Trong $3$ giây đầu tiên hạt chuyển động lên trên.",
          "isTrue": false
        },
        {
          "label": "c",
          "text": "Vận tốc của hạt theo thời gian $t$ là $v = 2t^2 - 18t$ (m/s).",
          "isTrue": false
        },
        {
          "label": "d",
          "text": "Hạt luôn tăng tốc.",
          "isTrue": false
        }
      ],
      "answer": "ĐSSS",
      "solution": "\\begin{itemchoice}\n\t\t\t\\itemch \\textbf{Đúng.} Ta có $s'(t) = 2t^2 - 18$, $s'(t) = 0 \\Leftrightarrow t = 3$ (do $t \\ge 0$). Bảng biến thiên của $s(t)$ như hình vẽ bên dưới:\n\t\t\t\\begin{center}\n\t\t\t\t\\begin{tikzpicture}\n\t\t\t\t\t\\tkzTabInit[nocadre=false,lgt=1.2,espcl=2.2,deltacl=0.5]\n\t\t\t\t\t{$t$ /0.7,$s'$ /0.7,$s$ /2.0}\n\t\t\t\t\t{$0$,$3$,$6$,$+\\infty$}\n\t\t\t\t\t\\tkzTabLine{ ,-,0,+,t,+, }\n\t\t\t\t\t\\tkzTabVar{+/$5$,-/$-31$,R/,+/$+\\infty$}\n\t\t\t\t\t\\tkzTabIma{2}{4}{3}{$41$}\n\t\t\t\t\\end{tikzpicture}\n\t\t\t\\end{center}\n\t\t\tQuãng đường hạt đi được trong $3$ giây đầu tiên là $|s(3) - s(0)| = |5 - (-31)| = 36\\text{ m}$.\\\\\n\t\t\tQuãng đường hạt đi được trong $3$ giây tiếp theo là $|s(6) - s(3)| = |41 - (-31)| = 72\\text{ m}$.\\\\\n\t\t\tQuãng đường hạt đi được trong $6$ giây đầu tiên là $S = 36 + 72 = 108\\text{ m}$.\n\t\t\t\\itemch \\textbf{Sai.} Trong $3$ giây đầu tiên hạt chuyển động từ vị trí $s(0) = 5\\text{ m}$ đến vị trí $s(3) = -31\\text{ m}$ nên hạt chuyển động xuống.\n\t\t\t\\itemch \\textbf{Sai.} Vận tốc của hạt theo thời gian $t$ là $v(t) = s'(t) = 2t^2 - 18$ (m/s).\n\t\t\t\\itemch \\textbf{Sai.} Ta có $v(t) = 0 \\Leftrightarrow t = 3$. Bảng biến thiên của $v(t)$ và $|v(t)|$ như hình vẽ bên dưới:\n\t\t\t\\begin{center}\n\t\t\t\t\\begin{tikzpicture}\n\t\t\t\t\t\\tkzTabInit[nocadre=false,lgt=1.3,espcl=2.5,deltacl=0.5]\n\t\t\t\t\t{$t$ /0.7,$v(t)$ /1.8,$|v(t)|$ /1.8}\n\t\t\t\t\t{$0$,$3$,$+\\infty$}\n\t\t\t\t\t\\tkzTabVar{-/$-18$,R/,+/$+\\infty$}\n\t\t\t\t\t\\tkzTabIma{1}{3}{2}{$0$}\n\t\t\t\t\t\\tkzTabVar{+/$18$,-/$0$,+/$+\\infty$}\n\t\t\t\t\\end{tikzpicture}\n\t\t\t\\end{center}\n\t\t\tDựa vào bảng biến thiên, ta thấy trong $3$ giây đầu tiên, hạt chuyển động chậm dần từ $18\\text{ m/s}$ xuống $0\\text{ m/s}$.\n\t\t\\end{itemchoice}",
      "rawLatex": "\\begin{ex}%[2D1V5-3][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 1]\n\tMột hạt chuyển động trên một trục thẳng đứng chiều dương hướng lên trên sao cho tọa độ của hạt (đơn vị mét) tại thời điểm $t$ giây là $s = \\dfrac{2}{3}t^3 - 18t + 5$, $t \\ge 0$.\n\t\\choiceTF\n\t{\\True Quãng đường hạt đi được trong $6$ giây đầu tiên là $108\\text{ m}$.}\n\t{Trong $3$ giây đầu tiên hạt chuyển động lên trên.}\n\t{Vận tốc của hạt theo thời gian $t$ là $v = 2t^2 - 18t$ (m/s).}\n\t{Hạt luôn tăng tốc.}\n\t\\loigiai{\n\t\t\\begin{itemchoice}\n\t\t\t\\itemch \\textbf{Đúng.} Ta có $s'(t) = 2t^2 - 18$, $s'(t) = 0 \\Leftrightarrow t = 3$ (do $t \\ge 0$). Bảng biến thiên của $s(t)$ như hình vẽ bên dưới:\n\t\t\t\\begin{center}\n\t\t\t\t\\begin{tikzpicture}\n\t\t\t\t\t\\tkzTabInit[nocadre=false,lgt=1.2,espcl=2.2,deltacl=0.5]\n\t\t\t\t\t{$t$ /0.7,$s'$ /0.7,$s$ /2.0}\n\t\t\t\t\t{$0$,$3$,$6$,$+\\infty$}\n\t\t\t\t\t\\tkzTabLine{ ,-,0,+,t,+, }\n\t\t\t\t\t\\tkzTabVar{+/$5$,-/$-31$,R/,+/$+\\infty$}\n\t\t\t\t\t\\tkzTabIma{2}{4}{3}{$41$}\n\t\t\t\t\\end{tikzpicture}\n\t\t\t\\end{center}\n\t\t\tQuãng đường hạt đi được trong $3$ giây đầu tiên là $|s(3) - s(0)| = |5 - (-31)| = 36\\text{ m}$.\\\\\n\t\t\tQuãng đường hạt đi được trong $3$ giây tiếp theo là $|s(6) - s(3)| = |41 - (-31)| = 72\\text{ m}$.\\\\\n\t\t\tQuãng đường hạt đi được trong $6$ giây đầu tiên là $S = 36 + 72 = 108\\text{ m}$.\n\t\t\t\\itemch \\textbf{Sai.} Trong $3$ giây đầu tiên hạt chuyển động từ vị trí $s(0) = 5\\text{ m}$ đến vị trí $s(3) = -31\\text{ m}$ nên hạt chuyển động xuống.\n\t\t\t\\itemch \\textbf{Sai.} Vận tốc của hạt theo thời gian $t$ là $v(t) = s'(t) = 2t^2 - 18$ (m/s).\n\t\t\t\\itemch \\textbf{Sai.} Ta có $v(t) = 0 \\Leftrightarrow t = 3$. Bảng biến thiên của $v(t)$ và $|v(t)|$ như hình vẽ bên dưới:\n\t\t\t\\begin{center}\n\t\t\t\t\\begin{tikzpicture}\n\t\t\t\t\t\\tkzTabInit[nocadre=false,lgt=1.3,espcl=2.5,deltacl=0.5]\n\t\t\t\t\t{$t$ /0.7,$v(t)$ /1.8,$|v(t)|$ /1.8}\n\t\t\t\t\t{$0$,$3$,$+\\infty$}\n\t\t\t\t\t\\tkzTabVar{-/$-18$,R/,+/$+\\infty$}\n\t\t\t\t\t\\tkzTabIma{1}{3}{2}{$0$}\n\t\t\t\t\t\\tkzTabVar{+/$18$,-/$0$,+/$+\\infty$}\n\t\t\t\t\\end{tikzpicture}\n\t\t\t\\end{center}\n\t\t\tDựa vào bảng biến thiên, ta thấy trong $3$ giây đầu tiên, hạt chuyển động chậm dần từ $18\\text{ m/s}$ xuống $0\\text{ m/s}$.\n\t\t\\end{itemchoice}\n\t}\n\\end{ex}"
    },
    {
      "uid": "a890c9e5ba",
      "id6": "2D1H5-3",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "5",
      "lessonName": "Bài 5. Ứng dụng đạo hàm giải quyết vấn đề thực tiễn",
      "level": "H",
      "form": "3",
      "qtype": "TF",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 1",
      "figures": [],
      "stem": "Số dân của một thị trấn sau $t$ năm kể từ năm $1970$ được ước tính bởi công thức $f(t) = \\dfrac{26t + 10}{t + 5}$ ($f(t)$ được tính bằng nghìn người).",
      "options": [
        {
          "label": "a",
          "text": "Số dân của thị trấn vào đầu năm $1980$ là $18$ nghìn người.",
          "isTrue": true
        },
        {
          "label": "b",
          "text": "Số dân của thị trấn vào đầu năm $1995$ là $23$ nghìn người.",
          "isTrue": false
        },
        {
          "label": "c",
          "text": "Xem $f$ là một hàm số xác định trên nửa khoảng $[0; +\\infty)$. Khi đó hàm số đồng biến trên $[0; +\\infty)$.",
          "isTrue": true
        },
        {
          "label": "d",
          "text": "Đạo hàm của hàm số $f$ biểu thị tốc độ tăng dân số của thị trấn (tính bằng nghìn người/năm). Vào năm $1998$ thì tốc độ tăng dân số là $0{,}125$ nghìn người/năm.",
          "isTrue": false
        }
      ],
      "answer": "ĐSĐS",
      "solution": "\\begin{itemchoice}\n\t\t\t\\itemch \\textbf{Đúng.} Do thời gian $t$ tính từ năm $1970$.\\\\\n\t\t\tNăm $1980$ ứng với $t = 1980 - 1970 = 10$ (năm).\\\\\n\t\t\tTa có $f(10) = \\dfrac{26 \\cdot 10 + 10}{10 + 5} = 18$.\\\\\n\t\t\tVậy số dân vào đầu năm $1980$ là $18$ (nghìn người).\n\t\t\t\\itemch \\textbf{Sai.} Năm $1995$ ứng với $t = 1995 - 1970 = 25$ (năm).\\\\\n\t\t\tKhi đó $f(25) = \\dfrac{26 \\cdot 25 + 10}{25 + 5} = 22$.\\\\\n\t\t\tVậy số dân vào đầu năm $1995$ là $22$ (nghìn người).\n\t\t\t\\itemch \\textbf{Đúng.} Xét hàm số $f(t) = \\dfrac{26t + 10}{t + 5}$ trên nửa khoảng $[0; +\\infty)$.\\\\\n\t\t\tTa có $f'(t) = \\dfrac{120}{(t + 5)^2} > 0$, với mọi $t \\in [0; +\\infty)$.\\\\\n\t\t\tBảng biến thiên:\n\t\t\t\\begin{center}\n\t\t\t\t\\begin{tikzpicture}\n\t\t\t\t\t\\tkzTabInit[nocadre=false,lgt=1.3,espcl=3.0,deltacl=0.5]\n\t\t\t\t\t{$t$ /0.7,$f'(t)$ /0.7,$f(t)$ /2.0}\n\t\t\t\t\t{$0$,$+\\infty$}\n\t\t\t\t\t\\tkzTabLine{ ,+, }\n\t\t\t\t\t\\tkzTabVar{-/$2$,+/$26$}\n\t\t\t\t\\end{tikzpicture}\n\t\t\t\\end{center}\n\t\t\tVậy hàm số $f(t)$ đồng biến trên $[0; +\\infty)$.\n\t\t\t\\itemch \\textbf{Sai.} Năm $1998$ ứng với $t = 1998 - 1970 = 28$ (năm).\\\\\n\t\t\tVậy tốc độ tăng dân số vào năm $1998$ là $f'(28) = \\dfrac{120}{(28 + 5)^2} \\approx 0{,}11$ (nghìn người/năm).\n\t\t\\end{itemchoice}",
      "rawLatex": "\\begin{ex}%[2D1H5-3][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 1]\n\tSố dân của một thị trấn sau $t$ năm kể từ năm $1970$ được ước tính bởi công thức $f(t) = \\dfrac{26t + 10}{t + 5}$ ($f(t)$ được tính bằng nghìn người).\n\t\\choiceTF\n\t{\\True Số dân của thị trấn vào đầu năm $1980$ là $18$ nghìn người.}\n\t{Số dân của thị trấn vào đầu năm $1995$ là $23$ nghìn người.}\n\t{\\True Xem $f$ là một hàm số xác định trên nửa khoảng $[0; +\\infty)$. Khi đó hàm số đồng biến trên $[0; +\\infty)$.}\n\t{Đạo hàm của hàm số $f$ biểu thị tốc độ tăng dân số của thị trấn (tính bằng nghìn người/năm). Vào năm $1998$ thì tốc độ tăng dân số là $0{,}125$ nghìn người/năm.}\n\t\\loigiai{\n\t\t\\begin{itemchoice}\n\t\t\t\\itemch \\textbf{Đúng.} Do thời gian $t$ tính từ năm $1970$.\\\\\n\t\t\tNăm $1980$ ứng với $t = 1980 - 1970 = 10$ (năm).\\\\\n\t\t\tTa có $f(10) = \\dfrac{26 \\cdot 10 + 10}{10 + 5} = 18$.\\\\\n\t\t\tVậy số dân vào đầu năm $1980$ là $18$ (nghìn người).\n\t\t\t\\itemch \\textbf{Sai.} Năm $1995$ ứng với $t = 1995 - 1970 = 25$ (năm).\\\\\n\t\t\tKhi đó $f(25) = \\dfrac{26 \\cdot 25 + 10}{25 + 5} = 22$.\\\\\n\t\t\tVậy số dân vào đầu năm $1995$ là $22$ (nghìn người).\n\t\t\t\\itemch \\textbf{Đúng.} Xét hàm số $f(t) = \\dfrac{26t + 10}{t + 5}$ trên nửa khoảng $[0; +\\infty)$.\\\\\n\t\t\tTa có $f'(t) = \\dfrac{120}{(t + 5)^2} > 0$, với mọi $t \\in [0; +\\infty)$.\\\\\n\t\t\tBảng biến thiên:\n\t\t\t\\begin{center}\n\t\t\t\t\\begin{tikzpicture}\n\t\t\t\t\t\\tkzTabInit[nocadre=false,lgt=1.3,espcl=3.0,deltacl=0.5]\n\t\t\t\t\t{$t$ /0.7,$f'(t)$ /0.7,$f(t)$ /2.0}\n\t\t\t\t\t{$0$,$+\\infty$}\n\t\t\t\t\t\\tkzTabLine{ ,+, }\n\t\t\t\t\t\\tkzTabVar{-/$2$,+/$26$}\n\t\t\t\t\\end{tikzpicture}\n\t\t\t\\end{center}\n\t\t\tVậy hàm số $f(t)$ đồng biến trên $[0; +\\infty)$.\n\t\t\t\\itemch \\textbf{Sai.} Năm $1998$ ứng với $t = 1998 - 1970 = 28$ (năm).\\\\\n\t\t\tVậy tốc độ tăng dân số vào năm $1998$ là $f'(28) = \\dfrac{120}{(28 + 5)^2} \\approx 0{,}11$ (nghìn người/năm).\n\t\t\\end{itemchoice}\n\t}\n\\end{ex}"
    },
    {
      "uid": "ae347e1d18",
      "id6": "2D1H1-3",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "1",
      "lessonName": "Bài 1. Tính đơn điệu và cực trị của hàm số",
      "level": "H",
      "form": "3",
      "qtype": "SA",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 1",
      "figures": [
        "figures/fig_5387c95ba354.svg"
      ],
      "stem": "Cho hàm số $y = f(x)$ có đạo hàm trên $\\mathbb{R}$ và bảng xét dấu của $f'(x)$ như sau:\n\t\n\t\t\n\t\n\tBiết hàm số đồng biến trên khoảng $(-\\infty; a)$, nghịch biến trên khoảng $(a; b)$ và đồng biến trên khoảng $(b; +\\infty)$. Tính $a + 2b$.",
      "options": [],
      "answer": "-1",
      "solution": "Từ bảng xét dấu: $f'(x) > 0$ trên $(-\\infty; -3)$; $f'(x) \\le 0$ trên $(-3; 1)$, chỉ bằng $0$ tại $x = -1$; $f'(x) \\ge 0$ trên $(1; +\\infty)$, chỉ bằng $0$ tại $x = 3$.\\\\\n\t\tDo đó hàm số đồng biến trên $(-\\infty; -3)$, nghịch biến trên $(-3; 1)$, đồng biến trên $(1; +\\infty)$.\\\\\n\t\tSuy ra $a = -3$, $b = 1$, $a + 2b = -1$.",
      "rawLatex": "\\begin{ex}%[2D1H1-3][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 1]\n\tCho hàm số $y = f(x)$ có đạo hàm trên $\\mathbb{R}$ và bảng xét dấu của $f'(x)$ như sau:\n\t\\begin{center}\n\t\t\\begin{tikzpicture}\n\t\t\t\\tkzTabInit[nocadre=false,lgt=1.3,espcl=1.7,deltacl=0.5]\n\t\t\t{$x$ /0.7,$f'(x)$ /0.7}\n\t\t\t{$-\\infty$,$-3$,$-1$,$1$,$3$,$+\\infty$}\n\t\t\t\\tkzTabLine{ ,+,0,-,0,-,0,+,0,+, }\n\t\t\\end{tikzpicture}\n\t\\end{center}\n\tBiết hàm số đồng biến trên khoảng $(-\\infty; a)$, nghịch biến trên khoảng $(a; b)$ và đồng biến trên khoảng $(b; +\\infty)$. Tính $a + 2b$.\n\t\\shortans{-1}\n\t\\loigiai{\n\t\tTừ bảng xét dấu: $f'(x) > 0$ trên $(-\\infty; -3)$; $f'(x) \\le 0$ trên $(-3; 1)$, chỉ bằng $0$ tại $x = -1$; $f'(x) \\ge 0$ trên $(1; +\\infty)$, chỉ bằng $0$ tại $x = 3$.\\\\\n\t\tDo đó hàm số đồng biến trên $(-\\infty; -3)$, nghịch biến trên $(-3; 1)$, đồng biến trên $(1; +\\infty)$.\\\\\n\t\tSuy ra $a = -3$, $b = 1$, $a + 2b = -1$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "e1f570e90f",
      "id6": "2D1V1-4",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "1",
      "lessonName": "Bài 1. Tính đơn điệu và cực trị của hàm số",
      "level": "V",
      "form": "4",
      "qtype": "SA",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 1",
      "figures": [],
      "stem": "Có bao nhiêu giá trị nguyên của tham số $m$ để hàm số $y = \\dfrac{x + 4}{x + m}$ đồng biến trên $(-\\infty; -7)$?",
      "options": [],
      "answer": "3",
      "solution": "Tập xác định $D = \\mathbb{R} \\setminus \\{-m\\}$.\\\\\n\t\tTa có $y' = \\dfrac{m - 4}{(x + m)^2}$.\\\\\n\t\tHàm số đã cho đồng biến trên khoảng $(-\\infty; -7) \\Leftrightarrow y' > 0$ với mọi $x \\in (-\\infty; -7)$.\\\\\n\t\tKhi đó\n\t\t$$\\heva{&m - 4 > 0 \\\\ &-m \\notin (-\\infty; -7)} \\Leftrightarrow \\heva{&m - 4 > 0 \\\\ &-m \\ge -7} \\Leftrightarrow 4 < m \\le 7.$$\n\t\tDo $m \\in \\mathbb{Z}$ nên có $3$ giá trị nguyên của $m$ thỏa đề bài.",
      "rawLatex": "\\begin{ex}%[2D1V1-4][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 1]\n\tCó bao nhiêu giá trị nguyên của tham số $m$ để hàm số $y = \\dfrac{x + 4}{x + m}$ đồng biến trên $(-\\infty; -7)$?\n\t\\shortans{3}\n\t\\loigiai{\n\t\tTập xác định $D = \\mathbb{R} \\setminus \\{-m\\}$.\\\\\n\t\tTa có $y' = \\dfrac{m - 4}{(x + m)^2}$.\\\\\n\t\tHàm số đã cho đồng biến trên khoảng $(-\\infty; -7) \\Leftrightarrow y' > 0$ với mọi $x \\in (-\\infty; -7)$.\\\\\n\t\tKhi đó\n\t\t$$\\heva{&m - 4 > 0 \\\\ &-m \\notin (-\\infty; -7)} \\Leftrightarrow \\heva{&m - 4 > 0 \\\\ &-m \\ge -7} \\Leftrightarrow 4 < m \\le 7.$$\n\t\tDo $m \\in \\mathbb{Z}$ nên có $3$ giá trị nguyên của $m$ thỏa đề bài.\n\t}\n\\end{ex}"
    },
    {
      "uid": "6d714a3a4d",
      "id6": "2D1C1-1",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "1",
      "lessonName": "Bài 1. Tính đơn điệu và cực trị của hàm số",
      "level": "C",
      "form": "1",
      "qtype": "SA",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 1",
      "figures": [],
      "stem": "Xét các cấp số cộng $(a_n)$ có số hạng đầu tiên $a_1$ và công sai $d$ đều là các số nguyên dương và thỏa mãn $2^{a_8} = 2^{27} a_8$. Tìm giá trị nhỏ nhất của $a_3$.",
      "options": [],
      "answer": "12",
      "solution": "Đặt $x = a_8$ (với $x \\in \\mathbb{Z}^+$). Phương trình đã cho trở thành\n\t\t$$2^x = 2^{27} \\cdot x \\Leftrightarrow \\dfrac{2^x}{2^{27}} = x \\Leftrightarrow 2^{x - 27} = x.$$\n\t\tLấy lô-ga-rít cơ số $2$ hai vế, ta được\n\t\t$$x - 27 = \\log_2 x \\Leftrightarrow x - 27 - \\log_2 x = 0.$$\n\t\tXét hàm số $g(x) = x - 27 - \\log_2 x$ trên khoảng $(0; +\\infty)$.\\\\\n\t\tTa có $g'(x) = 1 - \\dfrac{1}{x \\ln 2}$.\\\\\n\t\tGiải phương trình $g'(x) = 0 \\Leftrightarrow x \\ln 2 = 1 \\Leftrightarrow x = \\dfrac{1}{\\ln 2} \\approx 1{,}44$.\\\\\n\t\tBảng biến thiên của hàm số $g(x)$:\n\t\t\\begin{center}\n\t\t\t\\begin{tikzpicture}\n\t\t\t\t\\tkzTabInit[nocadre=false,lgt=1.3,espcl=2.8,deltacl=0.6]\n\t\t\t\t{$x$ /1.2,$g'(x)$ /0.7,$g(x)$ /2.4}\n\t\t\t\t{$0$,$\\dfrac{1}{\\ln 2}$,$+\\infty$}\n\t\t\t\t\\tkzTabLine{ ,-,0,+, }\n\t\t\t\t\\tkzTabVar{+/$+\\infty$,-/$g\\!\\left(\\dfrac{1}{\\ln 2}\\right)$,+/$+\\infty$}\n\t\t\t\\end{tikzpicture}\n\t\t\\end{center}\n\t\tDựa vào bảng biến thiên, phương trình $g(x) = 0$ có tối đa $2$ nghiệm.\\\\\n\t\t- Trên khoảng $\\left(0; \\dfrac{1}{\\ln 2}\\right)$ hàm số nghịch biến. Vì $x \\in \\mathbb{Z}^+$ nên ta chỉ xét $x = 1$. Thay $x = 1$ vào $g(x)$ ta được $g(1) = 1 - 27 - \\log_2 1 = -26 \\ne 0$. Vậy không có nghiệm nguyên dương trong khoảng này.\\\\\n\t\t- Trên khoảng $\\left(\\dfrac{1}{\\ln 2}; +\\infty\\right)$ hàm số đồng biến. Do đó phương trình $g(x) = 0$ nếu có nghiệm thì nghiệm đó là duy nhất. Nhẩm nghiệm: Ta thấy $x = 32$ thỏa mãn $g(32) = 32 - 27 - \\log_2 32 = 5 - 5 = 0$.\\\\\n\t\tVậy $x = 32$ là nghiệm nguyên dương duy nhất của phương trình. Suy ra $a_8 = 32$.\\\\\n\t\tTheo công thức số hạng tổng quát của cấp số cộng:\n\t\t$$a_8 = a_1 + 7d \\Rightarrow a_1 = 32 - 7d.$$\n\t\tVì $a_1 \\ge 1$ (do $a_1 \\in \\mathbb{Z}^+$) nên\n\t\t$$32 - 7d \\ge 1 \\Leftrightarrow 7d \\le 31 \\Leftrightarrow d \\le \\dfrac{31}{7} \\approx 4{,}4.$$\n\t\tVì $d \\in \\mathbb{Z}^+$ nên $d \\in \\{1; 2; 3; 4\\}$. Ta cần tìm giá trị nhỏ nhất của $a_3$. Ta có\n\t\t$$a_3 = a_1 + 2d = (32 - 7d) + 2d = 32 - 5d.$$\n\t\tĐể $a_3$ nhỏ nhất thì $5d$ phải lớn nhất nên $d$ phải lớn nhất. Chọn $d_{\\max} = 4$. Khi đó $a_1 = 32 - 7 \\cdot 4 = 4$.\\\\\n\t\tGiá trị nhỏ nhất của $a_3$ là $32 - 5 \\cdot 4 = 12$.",
      "rawLatex": "\\begin{ex}%[2D1C1-1][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 1]\n\tXét các cấp số cộng $(a_n)$ có số hạng đầu tiên $a_1$ và công sai $d$ đều là các số nguyên dương và thỏa mãn $2^{a_8} = 2^{27} a_8$. Tìm giá trị nhỏ nhất của $a_3$.\n\t\\shortans{12}\n\t\\loigiai{\n\t\tĐặt $x = a_8$ (với $x \\in \\mathbb{Z}^+$). Phương trình đã cho trở thành\n\t\t$$2^x = 2^{27} \\cdot x \\Leftrightarrow \\dfrac{2^x}{2^{27}} = x \\Leftrightarrow 2^{x - 27} = x.$$\n\t\tLấy lô-ga-rít cơ số $2$ hai vế, ta được\n\t\t$$x - 27 = \\log_2 x \\Leftrightarrow x - 27 - \\log_2 x = 0.$$\n\t\tXét hàm số $g(x) = x - 27 - \\log_2 x$ trên khoảng $(0; +\\infty)$.\\\\\n\t\tTa có $g'(x) = 1 - \\dfrac{1}{x \\ln 2}$.\\\\\n\t\tGiải phương trình $g'(x) = 0 \\Leftrightarrow x \\ln 2 = 1 \\Leftrightarrow x = \\dfrac{1}{\\ln 2} \\approx 1{,}44$.\\\\\n\t\tBảng biến thiên của hàm số $g(x)$:\n\t\t\\begin{center}\n\t\t\t\\begin{tikzpicture}\n\t\t\t\t\\tkzTabInit[nocadre=false,lgt=1.3,espcl=2.8,deltacl=0.6]\n\t\t\t\t{$x$ /1.2,$g'(x)$ /0.7,$g(x)$ /2.4}\n\t\t\t\t{$0$,$\\dfrac{1}{\\ln 2}$,$+\\infty$}\n\t\t\t\t\\tkzTabLine{ ,-,0,+, }\n\t\t\t\t\\tkzTabVar{+/$+\\infty$,-/$g\\!\\left(\\dfrac{1}{\\ln 2}\\right)$,+/$+\\infty$}\n\t\t\t\\end{tikzpicture}\n\t\t\\end{center}\n\t\tDựa vào bảng biến thiên, phương trình $g(x) = 0$ có tối đa $2$ nghiệm.\\\\\n\t\t- Trên khoảng $\\left(0; \\dfrac{1}{\\ln 2}\\right)$ hàm số nghịch biến. Vì $x \\in \\mathbb{Z}^+$ nên ta chỉ xét $x = 1$. Thay $x = 1$ vào $g(x)$ ta được $g(1) = 1 - 27 - \\log_2 1 = -26 \\ne 0$. Vậy không có nghiệm nguyên dương trong khoảng này.\\\\\n\t\t- Trên khoảng $\\left(\\dfrac{1}{\\ln 2}; +\\infty\\right)$ hàm số đồng biến. Do đó phương trình $g(x) = 0$ nếu có nghiệm thì nghiệm đó là duy nhất. Nhẩm nghiệm: Ta thấy $x = 32$ thỏa mãn $g(32) = 32 - 27 - \\log_2 32 = 5 - 5 = 0$.\\\\\n\t\tVậy $x = 32$ là nghiệm nguyên dương duy nhất của phương trình. Suy ra $a_8 = 32$.\\\\\n\t\tTheo công thức số hạng tổng quát của cấp số cộng:\n\t\t$$a_8 = a_1 + 7d \\Rightarrow a_1 = 32 - 7d.$$\n\t\tVì $a_1 \\ge 1$ (do $a_1 \\in \\mathbb{Z}^+$) nên\n\t\t$$32 - 7d \\ge 1 \\Leftrightarrow 7d \\le 31 \\Leftrightarrow d \\le \\dfrac{31}{7} \\approx 4{,}4.$$\n\t\tVì $d \\in \\mathbb{Z}^+$ nên $d \\in \\{1; 2; 3; 4\\}$. Ta cần tìm giá trị nhỏ nhất của $a_3$. Ta có\n\t\t$$a_3 = a_1 + 2d = (32 - 7d) + 2d = 32 - 5d.$$\n\t\tĐể $a_3$ nhỏ nhất thì $5d$ phải lớn nhất nên $d$ phải lớn nhất. Chọn $d_{\\max} = 4$. Khi đó $a_1 = 32 - 7 \\cdot 4 = 4$.\\\\\n\t\tGiá trị nhỏ nhất của $a_3$ là $32 - 5 \\cdot 4 = 12$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "05c15d9372",
      "id6": "2D1H5-3",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "5",
      "lessonName": "Bài 5. Ứng dụng đạo hàm giải quyết vấn đề thực tiễn",
      "level": "H",
      "form": "3",
      "qtype": "SA",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 1",
      "figures": [],
      "stem": "Sự ảnh hưởng khi sử dụng một loại độc tố đối với vi khuẩn HP được các bác sĩ mô tả bằng hàm số $P(t) = \\dfrac{2t + 1}{4t^2 + 2t + 4}$, trong đó $P(t)$ là số lượng vi khuẩn HP sau thời gian $t$ (giờ) sử dụng độc tố. Sau khi sử dụng độc tố bao lâu thì số lượng vi khuẩn HP bắt đầu giảm (\\textit{kết quả được làm tròn đến hàng phần chục})?",
      "options": [],
      "answer": "0,5",
      "solution": "Ta có $P'(t) = \\dfrac{-8t^2 - 8t + 6}{(4t^2 + 2t + 4)^2} = \\dfrac{2(2t - 1)(-2t - 3)}{(4t^2 + 2t + 4)^2}$; $P'(t) = 0 \\Rightarrow t = -\\dfrac{3}{2}$ hoặc $t = \\dfrac{1}{2}$.\\\\\n\t\tBảng biến thiên:\n\t\t\\begin{center}\n\t\t\t\\begin{tikzpicture}\n\t\t\t\t\\tkzTabInit[nocadre=false,lgt=1.3,espcl=2.4,deltacl=0.6]\n\t\t\t\t{$t$ /1.2,$P'(t)$ /0.7,$P(t)$ /2.4}\n\t\t\t\t{$-\\infty$,$-\\dfrac{3}{2}$,$\\dfrac{1}{2}$,$+\\infty$}\n\t\t\t\t\\tkzTabLine{ ,-,0,+,0,-, }\n\t\t\t\t\\tkzTabVar{+/$0$,-/$-\\dfrac{1}{5}$,+/$\\dfrac{1}{3}$,-/$0$}\n\t\t\t\\end{tikzpicture}\n\t\t\\end{center}\n\t\tTa thấy hàm số đạt cực đại tại $t = \\dfrac{1}{2}$ và $P'(t) < 0$, $\\forall t > \\dfrac{1}{2}$ nên sau $0{,}5$ giờ thì số lượng vi khuẩn bắt đầu giảm.",
      "rawLatex": "\\begin{ex}%[2D1H5-3][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 1]\n\tSự ảnh hưởng khi sử dụng một loại độc tố đối với vi khuẩn HP được các bác sĩ mô tả bằng hàm số $P(t) = \\dfrac{2t + 1}{4t^2 + 2t + 4}$, trong đó $P(t)$ là số lượng vi khuẩn HP sau thời gian $t$ (giờ) sử dụng độc tố. Sau khi sử dụng độc tố bao lâu thì số lượng vi khuẩn HP bắt đầu giảm (\\textit{kết quả được làm tròn đến hàng phần chục})?\n\t\\shortans{0,5}\n\t\\loigiai{\n\t\tTa có $P'(t) = \\dfrac{-8t^2 - 8t + 6}{(4t^2 + 2t + 4)^2} = \\dfrac{2(2t - 1)(-2t - 3)}{(4t^2 + 2t + 4)^2}$; $P'(t) = 0 \\Rightarrow t = -\\dfrac{3}{2}$ hoặc $t = \\dfrac{1}{2}$.\\\\\n\t\tBảng biến thiên:\n\t\t\\begin{center}\n\t\t\t\\begin{tikzpicture}\n\t\t\t\t\\tkzTabInit[nocadre=false,lgt=1.3,espcl=2.4,deltacl=0.6]\n\t\t\t\t{$t$ /1.2,$P'(t)$ /0.7,$P(t)$ /2.4}\n\t\t\t\t{$-\\infty$,$-\\dfrac{3}{2}$,$\\dfrac{1}{2}$,$+\\infty$}\n\t\t\t\t\\tkzTabLine{ ,-,0,+,0,-, }\n\t\t\t\t\\tkzTabVar{+/$0$,-/$-\\dfrac{1}{5}$,+/$\\dfrac{1}{3}$,-/$0$}\n\t\t\t\\end{tikzpicture}\n\t\t\\end{center}\n\t\tTa thấy hàm số đạt cực đại tại $t = \\dfrac{1}{2}$ và $P'(t) < 0$, $\\forall t > \\dfrac{1}{2}$ nên sau $0{,}5$ giờ thì số lượng vi khuẩn bắt đầu giảm.\n\t}\n\\end{ex}"
    },
    {
      "uid": "a7a817b5e0",
      "id6": "2D1H1-1",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "1",
      "lessonName": "Bài 1. Tính đơn điệu và cực trị của hàm số",
      "level": "H",
      "form": "1",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 1",
      "figures": [],
      "stem": "Cho hàm số $f(x) = (x^2 - 3x - 3)\\mathrm{e}^x$.\n\t\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\\item Tính $f'(x)$.\n\t\t\\item Giải phương trình $f'(x) = 0$.\n\t\t\\item Tìm các khoảng đồng biến, nghịch biến của hàm số.\n\t\\end{enumerate}",
      "options": [],
      "answer": "",
      "solution": "\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\t\\item $f'(x) = (2x - 3)\\mathrm{e}^x + (x^2 - 3x - 3)\\mathrm{e}^x = (x^2 - x - 6)\\mathrm{e}^x$.\n\t\t\t\\item Vì $\\mathrm{e}^x > 0$ nên $f'(x) = 0 \\Leftrightarrow x^2 - x - 6 = 0 \\Leftrightarrow x = -2$ hoặc $x = 3$.\n\t\t\t\\item $f'(x)$ cùng dấu với $x^2 - x - 6$: $f'(x) > 0$ trên $(-\\infty; -2)$ và $(3; +\\infty)$, $f'(x) < 0$ trên $(-2; 3)$.\\\\\n\t\t\tHàm số đồng biến trên $(-\\infty; -2)$ và $(3; +\\infty)$, nghịch biến trên $(-2; 3)$.\\\\\n\t\t\tBảng biến thiên:\n\t\t\t\\begin{center}\n\t\t\t\t\\begin{tikzpicture}\n\t\t\t\t\t\\tkzTabInit[nocadre=false,lgt=1.3,espcl=2.4,deltacl=0.6]\n\t\t\t\t\t{$x$ /0.7,$f'(x)$ /0.7,$f(x)$ /2.2}\n\t\t\t\t\t{$-\\infty$,$-2$,$3$,$+\\infty$}\n\t\t\t\t\t\\tkzTabLine{ ,+,0,-,0,+, }\n\t\t\t\t\t\\tkzTabVar{-/$0$,+/$\\dfrac{7}{\\mathrm{e}^2}$,-/$-3\\mathrm{e}^3$,+/$+\\infty$}\n\t\t\t\t\\end{tikzpicture}\n\t\t\t\\end{center}\n\t\t\\end{enumerate}",
      "rawLatex": "\\begin{ex}%[2D1H1-1][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 1]\n\tCho hàm số $f(x) = (x^2 - 3x - 3)\\mathrm{e}^x$.\n\t\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\\item Tính $f'(x)$.\n\t\t\\item Giải phương trình $f'(x) = 0$.\n\t\t\\item Tìm các khoảng đồng biến, nghịch biến của hàm số.\n\t\\end{enumerate}\n\t\\loigiai{\n\t\t\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\t\\item $f'(x) = (2x - 3)\\mathrm{e}^x + (x^2 - 3x - 3)\\mathrm{e}^x = (x^2 - x - 6)\\mathrm{e}^x$.\n\t\t\t\\item Vì $\\mathrm{e}^x > 0$ nên $f'(x) = 0 \\Leftrightarrow x^2 - x - 6 = 0 \\Leftrightarrow x = -2$ hoặc $x = 3$.\n\t\t\t\\item $f'(x)$ cùng dấu với $x^2 - x - 6$: $f'(x) > 0$ trên $(-\\infty; -2)$ và $(3; +\\infty)$, $f'(x) < 0$ trên $(-2; 3)$.\\\\\n\t\t\tHàm số đồng biến trên $(-\\infty; -2)$ và $(3; +\\infty)$, nghịch biến trên $(-2; 3)$.\\\\\n\t\t\tBảng biến thiên:\n\t\t\t\\begin{center}\n\t\t\t\t\\begin{tikzpicture}\n\t\t\t\t\t\\tkzTabInit[nocadre=false,lgt=1.3,espcl=2.4,deltacl=0.6]\n\t\t\t\t\t{$x$ /0.7,$f'(x)$ /0.7,$f(x)$ /2.2}\n\t\t\t\t\t{$-\\infty$,$-2$,$3$,$+\\infty$}\n\t\t\t\t\t\\tkzTabLine{ ,+,0,-,0,+, }\n\t\t\t\t\t\\tkzTabVar{-/$0$,+/$\\dfrac{7}{\\mathrm{e}^2}$,-/$-3\\mathrm{e}^3$,+/$+\\infty$}\n\t\t\t\t\\end{tikzpicture}\n\t\t\t\\end{center}\n\t\t\\end{enumerate}\n\t}\n\\end{ex}"
    },
    {
      "uid": "5c85be64c8",
      "id6": "2D1H5-3",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "5",
      "lessonName": "Bài 5. Ứng dụng đạo hàm giải quyết vấn đề thực tiễn",
      "level": "H",
      "form": "3",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 1",
      "figures": [],
      "stem": "Một chất điểm chuyển động dọc theo trục $Ox$. Tọa độ của chất điểm tại thời điểm $t$ (giây) là $x(t) = t^3 - 6t^2 + 9t$ với $t \\ge 0$. Biết $v(t) = x'(t)$ là vận tốc và $a(t) = v'(t)$ là gia tốc của chất điểm tại thời điểm $t$.\n\t\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\\item Tìm các hàm $v(t)$ và $a(t)$.\n\t\t\\item Trong khoảng thời gian nào vận tốc của chất điểm tăng, trong khoảng thời gian nào vận tốc của chất điểm giảm?\n\t\t\\item Trong khoảng thời gian nào chất điểm chuyển động theo chiều dương của trục $Ox$, trong khoảng thời gian nào chất điểm chuyển động theo chiều âm?\n\t\\end{enumerate}",
      "options": [],
      "answer": "",
      "solution": "\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\t\\item Ta có $v(t) = x'(t) = 3t^2 - 12t + 9$ và $a(t) = v'(t) = 6t - 12$.\n\t\t\t\\item Vận tốc $v(t)$ có đạo hàm $v'(t) = a(t) = 6t - 12$.\\\\\n\t\t\tTa có $a(t) < 0 \\Leftrightarrow 0 \\le t < 2$ và $a(t) > 0 \\Leftrightarrow t > 2$.\\\\\n\t\t\tVậy vận tốc của chất điểm giảm trong khoảng thời gian $(0; 2)$ và tăng trong khoảng thời gian $(2; +\\infty)$.\n\t\t\t\\item Ta có $v(t) = 3(t - 1)(t - 3)$. $v(t) > 0 \\Leftrightarrow 0 \\le t < 1$ hoặc $t > 3$; $v(t) < 0 \\Leftrightarrow 1 < t < 3$.\\\\\n\t\t\tBảng biến thiên của $x(t)$:\n\t\t\t\\begin{center}\n\t\t\t\t\\begin{tikzpicture}\n\t\t\t\t\t\\tkzTabInit[nocadre=false,lgt=1.3,espcl=2.3,deltacl=0.5]\n\t\t\t\t\t{$t$ /0.7,$x'(t)$ /0.7,$x(t)$ /2.0}\n\t\t\t\t\t{$0$,$1$,$3$,$+\\infty$}\n\t\t\t\t\t\\tkzTabLine{ ,+,0,-,0,+, }\n\t\t\t\t\t\\tkzTabVar{-/$0$,+/$4$,-/$0$,+/$+\\infty$}\n\t\t\t\t\\end{tikzpicture}\n\t\t\t\\end{center}\n\t\t\tVậy chất điểm chuyển động theo chiều dương trong các khoảng thời gian $(0; 1)$ và $(3; +\\infty)$, theo chiều âm trong khoảng thời gian $(1; 3)$.\n\t\t\\end{enumerate}",
      "rawLatex": "\\begin{ex}%[2D1H5-3][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 1]\n\tMột chất điểm chuyển động dọc theo trục $Ox$. Tọa độ của chất điểm tại thời điểm $t$ (giây) là $x(t) = t^3 - 6t^2 + 9t$ với $t \\ge 0$. Biết $v(t) = x'(t)$ là vận tốc và $a(t) = v'(t)$ là gia tốc của chất điểm tại thời điểm $t$.\n\t\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\\item Tìm các hàm $v(t)$ và $a(t)$.\n\t\t\\item Trong khoảng thời gian nào vận tốc của chất điểm tăng, trong khoảng thời gian nào vận tốc của chất điểm giảm?\n\t\t\\item Trong khoảng thời gian nào chất điểm chuyển động theo chiều dương của trục $Ox$, trong khoảng thời gian nào chất điểm chuyển động theo chiều âm?\n\t\\end{enumerate}\n\t\\loigiai{\n\t\t\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\t\\item Ta có $v(t) = x'(t) = 3t^2 - 12t + 9$ và $a(t) = v'(t) = 6t - 12$.\n\t\t\t\\item Vận tốc $v(t)$ có đạo hàm $v'(t) = a(t) = 6t - 12$.\\\\\n\t\t\tTa có $a(t) < 0 \\Leftrightarrow 0 \\le t < 2$ và $a(t) > 0 \\Leftrightarrow t > 2$.\\\\\n\t\t\tVậy vận tốc của chất điểm giảm trong khoảng thời gian $(0; 2)$ và tăng trong khoảng thời gian $(2; +\\infty)$.\n\t\t\t\\item Ta có $v(t) = 3(t - 1)(t - 3)$. $v(t) > 0 \\Leftrightarrow 0 \\le t < 1$ hoặc $t > 3$; $v(t) < 0 \\Leftrightarrow 1 < t < 3$.\\\\\n\t\t\tBảng biến thiên của $x(t)$:\n\t\t\t\\begin{center}\n\t\t\t\t\\begin{tikzpicture}\n\t\t\t\t\t\\tkzTabInit[nocadre=false,lgt=1.3,espcl=2.3,deltacl=0.5]\n\t\t\t\t\t{$t$ /0.7,$x'(t)$ /0.7,$x(t)$ /2.0}\n\t\t\t\t\t{$0$,$1$,$3$,$+\\infty$}\n\t\t\t\t\t\\tkzTabLine{ ,+,0,-,0,+, }\n\t\t\t\t\t\\tkzTabVar{-/$0$,+/$4$,-/$0$,+/$+\\infty$}\n\t\t\t\t\\end{tikzpicture}\n\t\t\t\\end{center}\n\t\t\tVậy chất điểm chuyển động theo chiều dương trong các khoảng thời gian $(0; 1)$ và $(3; +\\infty)$, theo chiều âm trong khoảng thời gian $(1; 3)$.\n\t\t\\end{enumerate}\n\t}\n\\end{ex}"
    },
    {
      "uid": "3abe2963d9",
      "id6": "2D1H5-3",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "5",
      "lessonName": "Bài 5. Ứng dụng đạo hàm giải quyết vấn đề thực tiễn",
      "level": "H",
      "form": "3",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 1",
      "figures": [],
      "stem": "Giả sử dân số của một thị trấn sau $t$ năm kể từ năm $2000$ được mô tả bởi hàm số $N(t) = \\dfrac{25t + 10}{t + 5}$, $t \\ge 0$, trong đó $N(t)$ được tính bằng nghìn người.\n\t\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\\item Tính số dân của thị trấn đó vào các năm $2000$ và $2015$.\n\t\t\\item Tính đạo hàm $N'(t)$ và $\\lim\\limits_{t \\to +\\infty} N(t)$. Từ đó giải thích tại sao dân số của thị trấn đó luôn tăng nhưng sẽ không vượt quá một ngưỡng nào đó.\n\t\\end{enumerate}",
      "options": [],
      "answer": "",
      "solution": "\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\t\\item Năm $2000$ ứng với $t = 0$: $N(0) = \\dfrac{10}{5} = 2$, tức là $2\\,000$ người.\\\\\n\t\t\tNăm $2015$ ứng với $t = 15$: $N(15) = \\dfrac{25 \\cdot 15 + 10}{15 + 5} = \\dfrac{385}{20} = 19{,}25$, tức là $19\\,250$ người.\n\t\t\t\\item $N'(t) = \\dfrac{25(t + 5) - (25t + 10)}{(t + 5)^2} = \\dfrac{115}{(t + 5)^2} > 0$ với mọi $t \\ge 0$.\\\\\n\t\t\t$\\lim\\limits_{t \\to +\\infty} N(t) = \\lim\\limits_{t \\to +\\infty} \\dfrac{25 + \\frac{10}{t}}{1 + \\frac{5}{t}} = 25$.\\\\\n\t\t\tBảng biến thiên:\n\t\t\t\\begin{center}\n\t\t\t\t\\begin{tikzpicture}\n\t\t\t\t\t\\tkzTabInit[nocadre=false,lgt=1.3,espcl=3.0,deltacl=0.5]\n\t\t\t\t\t{$t$ /0.7,$N'(t)$ /0.7,$N(t)$ /2.0}\n\t\t\t\t\t{$0$,$+\\infty$}\n\t\t\t\t\t\\tkzTabLine{ ,+, }\n\t\t\t\t\t\\tkzTabVar{-/$2$,+/$25$}\n\t\t\t\t\\end{tikzpicture}\n\t\t\t\\end{center}\n\t\t\tVì $N'(t) > 0$ nên $N(t)$ đồng biến trên $[0; +\\infty)$: dân số của thị trấn luôn tăng.\\\\\n\t\t\tMặt khác $N(t) = 25 - \\dfrac{115}{t + 5} < 25$ với mọi $t \\ge 0$ và $N(t)$ dần tới $25$ khi $t \\to +\\infty$.\\\\\n\t\t\tVậy dân số luôn tăng nhưng không vượt quá $25$ nghìn người.\n\t\t\\end{enumerate}",
      "rawLatex": "\\begin{ex}%[2D1H5-3][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 1]\n\tGiả sử dân số của một thị trấn sau $t$ năm kể từ năm $2000$ được mô tả bởi hàm số $N(t) = \\dfrac{25t + 10}{t + 5}$, $t \\ge 0$, trong đó $N(t)$ được tính bằng nghìn người.\n\t\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\\item Tính số dân của thị trấn đó vào các năm $2000$ và $2015$.\n\t\t\\item Tính đạo hàm $N'(t)$ và $\\lim\\limits_{t \\to +\\infty} N(t)$. Từ đó giải thích tại sao dân số của thị trấn đó luôn tăng nhưng sẽ không vượt quá một ngưỡng nào đó.\n\t\\end{enumerate}\n\t\\loigiai{\n\t\t\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\t\\item Năm $2000$ ứng với $t = 0$: $N(0) = \\dfrac{10}{5} = 2$, tức là $2\\,000$ người.\\\\\n\t\t\tNăm $2015$ ứng với $t = 15$: $N(15) = \\dfrac{25 \\cdot 15 + 10}{15 + 5} = \\dfrac{385}{20} = 19{,}25$, tức là $19\\,250$ người.\n\t\t\t\\item $N'(t) = \\dfrac{25(t + 5) - (25t + 10)}{(t + 5)^2} = \\dfrac{115}{(t + 5)^2} > 0$ với mọi $t \\ge 0$.\\\\\n\t\t\t$\\lim\\limits_{t \\to +\\infty} N(t) = \\lim\\limits_{t \\to +\\infty} \\dfrac{25 + \\frac{10}{t}}{1 + \\frac{5}{t}} = 25$.\\\\\n\t\t\tBảng biến thiên:\n\t\t\t\\begin{center}\n\t\t\t\t\\begin{tikzpicture}\n\t\t\t\t\t\\tkzTabInit[nocadre=false,lgt=1.3,espcl=3.0,deltacl=0.5]\n\t\t\t\t\t{$t$ /0.7,$N'(t)$ /0.7,$N(t)$ /2.0}\n\t\t\t\t\t{$0$,$+\\infty$}\n\t\t\t\t\t\\tkzTabLine{ ,+, }\n\t\t\t\t\t\\tkzTabVar{-/$2$,+/$25$}\n\t\t\t\t\\end{tikzpicture}\n\t\t\t\\end{center}\n\t\t\tVì $N'(t) > 0$ nên $N(t)$ đồng biến trên $[0; +\\infty)$: dân số của thị trấn luôn tăng.\\\\\n\t\t\tMặt khác $N(t) = 25 - \\dfrac{115}{t + 5} < 25$ với mọi $t \\ge 0$ và $N(t)$ dần tới $25$ khi $t \\to +\\infty$.\\\\\n\t\t\tVậy dân số luôn tăng nhưng không vượt quá $25$ nghìn người.\n\t\t\\end{enumerate}\n\t}\n\\end{ex}"
    },
    {
      "uid": "b0920e964a",
      "id6": "2D1N1-1",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "1",
      "lessonName": "Bài 1. Tính đơn điệu và cực trị của hàm số",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 2",
      "figures": [],
      "stem": "Hàm số $f(x) = x^3 - 3x^2 - 9x + 1$ đạt cực đại tại điểm",
      "options": [
        {
          "label": "A",
          "text": "$x = -3$.",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$x = -1$.",
          "isTrue": true
        },
        {
          "label": "C",
          "text": "$x = 1$.",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$x = 3$.",
          "isTrue": false
        }
      ],
      "answer": "B",
      "solution": "Ta có $y' = 3x^2 - 6x - 9$.\\\\\n\t$y' = 0 \\Leftrightarrow 3x^2 - 6x - 9 = 0 \\Leftrightarrow x = -1$ hoặc $x = 3$.\\\\\n\tBảng biến thiên của hàm số như hình vẽ:\n\t\\begin{center}\n\t\t\\begin{tikzpicture}\n\t\t\t\\tkzTabInit[lgt=1.3,espcl=2.2]\n\t\t\t{$x$/0.8, $y'$/0.8, $y$/2.0}\n\t\t\t{$-\\infty$, $-1$, $3$, $+\\infty$}\n\t\t\t\\tkzTabLine{,+,0,-,0,+,}\n\t\t\t\\tkzTabVar{-/ , +/ , -/ , +/ }\n\t\t\\end{tikzpicture}\n\t\\end{center}\n\tDựa vào bảng biến thiên, hàm số đạt cực đại tại điểm $x = -1$.",
      "rawLatex": "\\begin{ex}%[2D1N1-1][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 2]\nHàm số $f(x) = x^3 - 3x^2 - 9x + 1$ đạt cực đại tại điểm\n\\choice\n{$x = -3$.}\n{\\True $x = -1$.}\n{$x = 1$.}\n{$x = 3$.}\n\\loigiai{\n\tTa có $y' = 3x^2 - 6x - 9$.\\\\\n\t$y' = 0 \\Leftrightarrow 3x^2 - 6x - 9 = 0 \\Leftrightarrow x = -1$ hoặc $x = 3$.\\\\\n\tBảng biến thiên của hàm số như hình vẽ:\n\t\\begin{center}\n\t\t\\begin{tikzpicture}\n\t\t\t\\tkzTabInit[lgt=1.3,espcl=2.2]\n\t\t\t{$x$/0.8, $y'$/0.8, $y$/2.0}\n\t\t\t{$-\\infty$, $-1$, $3$, $+\\infty$}\n\t\t\t\\tkzTabLine{,+,0,-,0,+,}\n\t\t\t\\tkzTabVar{-/ , +/ , -/ , +/ }\n\t\t\\end{tikzpicture}\n\t\\end{center}\n\tDựa vào bảng biến thiên, hàm số đạt cực đại tại điểm $x = -1$.\n}\n\\end{ex}"
    },
    {
      "uid": "6f30869209",
      "id6": "2D1N1-1",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "1",
      "lessonName": "Bài 1. Tính đơn điệu và cực trị của hàm số",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 2",
      "figures": [],
      "stem": "Hàm số $y = -x^3 + 3x^2 + 1$ đạt cực tiểu tại điểm",
      "options": [
        {
          "label": "A",
          "text": "$x = 1$.",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$x = 2$.",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$x = -2$.",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$x = 0$.",
          "isTrue": true
        }
      ],
      "answer": "D",
      "solution": "Ta có $y' = -3x^2 + 6x$; $y' = 0 \\Leftrightarrow x = 0$ hoặc $x = 2$. Khi đó $y(0) = 1$, $y(2) = 5$.\\\\\n\tBảng biến thiên:\n\t\\begin{center}\n\t\t\\begin{tikzpicture}\n\t\t\t\\tkzTabInit[lgt=1.3,espcl=2.2]\n\t\t\t{$x$/0.8, $y'$/0.8, $y$/2.0}\n\t\t\t{$-\\infty$, $0$, $2$, $+\\infty$}\n\t\t\t\\tkzTabLine{,-,0,+,0,-,}\n\t\t\t\\tkzTabVar{+/ $+\\infty$, -/ $1$, +/ $5$, -/ $-\\infty$}\n\t\t\\end{tikzpicture}\n\t\\end{center}\n\tHàm số đạt cực tiểu tại $x = 0$.",
      "rawLatex": "\\begin{ex}%[2D1N1-1][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 2]\nHàm số $y = -x^3 + 3x^2 + 1$ đạt cực tiểu tại điểm\n\\choice\n{$x = 1$.}\n{$x = 2$.}\n{$x = -2$.}\n{\\True $x = 0$.}\n\\loigiai{\n\tTa có $y' = -3x^2 + 6x$; $y' = 0 \\Leftrightarrow x = 0$ hoặc $x = 2$. Khi đó $y(0) = 1$, $y(2) = 5$.\\\\\n\tBảng biến thiên:\n\t\\begin{center}\n\t\t\\begin{tikzpicture}\n\t\t\t\\tkzTabInit[lgt=1.3,espcl=2.2]\n\t\t\t{$x$/0.8, $y'$/0.8, $y$/2.0}\n\t\t\t{$-\\infty$, $0$, $2$, $+\\infty$}\n\t\t\t\\tkzTabLine{,-,0,+,0,-,}\n\t\t\t\\tkzTabVar{+/ $+\\infty$, -/ $1$, +/ $5$, -/ $-\\infty$}\n\t\t\\end{tikzpicture}\n\t\\end{center}\n\tHàm số đạt cực tiểu tại $x = 0$.\n}\n\\end{ex}"
    },
    {
      "uid": "49f1acb3a2",
      "id6": "2D1N1-1",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "1",
      "lessonName": "Bài 1. Tính đơn điệu và cực trị của hàm số",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 2",
      "figures": [],
      "stem": "Giá trị cực đại của hàm số $f(x) = 2x^3 - 9x^2 - 24x + 1$ là",
      "options": [
        {
          "label": "A",
          "text": "$-1$.",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$14$.",
          "isTrue": true
        },
        {
          "label": "C",
          "text": "$4$.",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$111$.",
          "isTrue": false
        }
      ],
      "answer": "B",
      "solution": "Tập xác định $\\mathcal{D} = \\mathbb{R}$.\\\\\n\tĐạo hàm $f'(x) = 6x^2 - 18x - 24$.\\\\\n\tCho $f'(x) = 0 \\Leftrightarrow x = -1$ hoặc $x = 4$.\\\\\n\tTa có $f(-1) = 14$ và $f(4) = -111$.\\\\\n\tBảng biến thiên:\n\t\\begin{center}\n\t\t\\begin{tikzpicture}\n\t\t\t\\tkzTabInit[lgt=1.5,espcl=2.2]\n\t\t\t{$x$/0.8, $f'(x)$/0.8, $f(x)$/2.0}\n\t\t\t{$-\\infty$, $-1$, $4$, $+\\infty$}\n\t\t\t\\tkzTabLine{,+,0,-,0,+,}\n\t\t\t\\tkzTabVar{-/ $-\\infty$, +/ $14$, -/ $-111$, +/ $+\\infty$}\n\t\t\\end{tikzpicture}\n\t\\end{center}\n\tDựa vào bảng biến thiên, giá trị cực đại của hàm số là $y_{\\text{CĐ}} = 14$ tại $x = -1$.",
      "rawLatex": "\\begin{ex}%[2D1N1-1][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 2]\nGiá trị cực đại của hàm số $f(x) = 2x^3 - 9x^2 - 24x + 1$ là\n\\choice\n{$-1$.}\n{\\True $14$.}\n{$4$.}\n{$111$.}\n\\loigiai{\n\tTập xác định $\\mathcal{D} = \\mathbb{R}$.\\\\\n\tĐạo hàm $f'(x) = 6x^2 - 18x - 24$.\\\\\n\tCho $f'(x) = 0 \\Leftrightarrow x = -1$ hoặc $x = 4$.\\\\\n\tTa có $f(-1) = 14$ và $f(4) = -111$.\\\\\n\tBảng biến thiên:\n\t\\begin{center}\n\t\t\\begin{tikzpicture}\n\t\t\t\\tkzTabInit[lgt=1.5,espcl=2.2]\n\t\t\t{$x$/0.8, $f'(x)$/0.8, $f(x)$/2.0}\n\t\t\t{$-\\infty$, $-1$, $4$, $+\\infty$}\n\t\t\t\\tkzTabLine{,+,0,-,0,+,}\n\t\t\t\\tkzTabVar{-/ $-\\infty$, +/ $14$, -/ $-111$, +/ $+\\infty$}\n\t\t\\end{tikzpicture}\n\t\\end{center}\n\tDựa vào bảng biến thiên, giá trị cực đại của hàm số là $y_{\\text{CĐ}} = 14$ tại $x = -1$.\n}\n\\end{ex}"
    },
    {
      "uid": "ce92201153",
      "id6": "2D1N1-3",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "1",
      "lessonName": "Bài 1. Tính đơn điệu và cực trị của hàm số",
      "level": "N",
      "form": "3",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 2",
      "figures": [
        "figures/fig_3ca6ebf0663e.svg"
      ],
      "stem": "Cho hàm số $f(x)$ có bảng biến thiên như sau\n\n\t\n\nĐiểm cực đại của hàm số đã cho là",
      "options": [
        {
          "label": "A",
          "text": "$x = 4$.",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$x = 5$.",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$x = 1$.",
          "isTrue": true
        },
        {
          "label": "D",
          "text": "$x = 0$.",
          "isTrue": false
        }
      ],
      "answer": "C",
      "solution": "Dựa vào bảng biến thiên ta có hàm số đạt cực đại tại điểm $x = 1$.",
      "rawLatex": "\\begin{ex}%[2D1N1-3][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 2]\nCho hàm số $f(x)$ có bảng biến thiên như sau\n\\begin{center}\n\t\\begin{tikzpicture}\n\t\t\\tkzTabInit[lgt=1.5,espcl=2.2]\n\t\t{$x$/0.8, $f'(x)$/0.8, $f(x)$/2.0}\n\t\t{$-\\infty$, $0$, $1$, $+\\infty$}\n\t\t\\tkzTabLine{,-,0,+,0,-,}\n\t\t\\tkzTabVar{+/ $+\\infty$, -/ $4$, +/ $5$, -/ $-\\infty$}\n\t\\end{tikzpicture}\n\\end{center}\nĐiểm cực đại của hàm số đã cho là\n\\choice\n{$x = 4$.}\n{$x = 5$.}\n{\\True $x = 1$.}\n{$x = 0$.}\n\\loigiai{\n\tDựa vào bảng biến thiên ta có hàm số đạt cực đại tại điểm $x = 1$.\n}\n\\end{ex}"
    },
    {
      "uid": "69fa707fda",
      "id6": "2D1N1-3",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "1",
      "lessonName": "Bài 1. Tính đơn điệu và cực trị của hàm số",
      "level": "N",
      "form": "3",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 2",
      "figures": [
        "figures/fig_f9e1113965e4.svg"
      ],
      "stem": "Cho hàm số $y = f(x)$ liên tục trên $[-3; 3]$ có bảng xét dấu như hình vẽ sau\n\n\t\n\nHàm số đã cho đạt cực đại tại điểm",
      "options": [
        {
          "label": "A",
          "text": "$x = 1$.",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$x = -2$.",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$x = 0$.",
          "isTrue": true
        },
        {
          "label": "D",
          "text": "$x = 3$.",
          "isTrue": false
        }
      ],
      "answer": "C",
      "solution": "Dựa vào bảng xét dấu, ta thấy $f'(x)$ đổi dấu từ $+$ sang $-$ khi qua $x = 0$ nên hàm số đã cho đạt cực đại tại điểm $x = 0$.",
      "rawLatex": "\\begin{ex}%[2D1N1-3][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 2]\nCho hàm số $y = f(x)$ liên tục trên $[-3; 3]$ có bảng xét dấu như hình vẽ sau\n\\begin{center}\n\t\\begin{tikzpicture}\n\t\t\\tkzTabInit[lgt=1.5,espcl=2.0]\n\t\t{$x$/0.8, $f'(x)$/0.8}\n\t\t{$-3$, $0$, $1$, $3$}\n\t\t\\tkzTabLine{,+, ,-,0,+,}\n\t\\end{tikzpicture}\n\\end{center}\nHàm số đã cho đạt cực đại tại điểm\n\\choice\n{$x = 1$.}\n{$x = -2$.}\n{\\True $x = 0$.}\n{$x = 3$.}\n\\loigiai{\n\tDựa vào bảng xét dấu, ta thấy $f'(x)$ đổi dấu từ $+$ sang $-$ khi qua $x = 0$ nên hàm số đã cho đạt cực đại tại điểm $x = 0$.\n}\n\\end{ex}"
    },
    {
      "uid": "99dc26f3f3",
      "id6": "2D1N1-2",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "1",
      "lessonName": "Bài 1. Tính đơn điệu và cực trị của hàm số",
      "level": "N",
      "form": "2",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 2",
      "figures": [
        "figures/fig_58a341fe675b.svg"
      ],
      "stem": "Cho hàm số $y = ax^3 + bx^2 + cx + d$ $(a, b, c, d \\in \\mathbb{R})$ có đồ thị là đường cong trong hình bên. Giá trị cực đại của hàm số đã cho bằng",
      "options": [
        {
          "label": "A",
          "text": "$0$.",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$1$.",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$3$.",
          "isTrue": true
        },
        {
          "label": "D",
          "text": "$-1$.",
          "isTrue": false
        }
      ],
      "answer": "C",
      "solution": "Dựa vào đồ thị hàm số ta có $y_{\\text{CĐ}} = 3$.",
      "rawLatex": "\\begin{ex}%[2D1N1-2][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 2]\nCho hàm số $y = ax^3 + bx^2 + cx + d$ $(a, b, c, d \\in \\mathbb{R})$ có đồ thị là đường cong trong hình bên. Giá trị cực đại của hàm số đã cho bằng\n\\begin{center}\n\t\\begin{tikzpicture}[scale=0.82, >=stealth]\n\t\t\\draw[->] (-2.4,0) -- (2.6,0) node[below] {$x$};\n\t\t\\draw[->] (0,-1.6) -- (0,3.8) node[right] {$y$};\n\t\t\\node[below right, font=\\small] at (0,0) {$O$};\n\t\t\\draw[thick, red, smooth, samples=120, domain=-2.05:2.05] plot (\\x, {-(\\x)^3 + 3*(\\x) + 1});\n\t\t\\draw[dashed] (-1,0) node[above, font=\\small] {$-1$} -- (-1,-1) -- (0,-1) node[right, font=\\small] {$-1$};\n\t\t\\draw[dashed] (1,0) node[below, font=\\small] {$1$} -- (1,3) -- (0,3) node[left, font=\\small] {$3$};\n\t\t\\fill (-1,-1) circle (1.3pt) (1,3) circle (1.3pt);\n\t\\end{tikzpicture}\n\\end{center}\n\\choice\n{$0$.}\n{$1$.}\n{\\True $3$.}\n{$-1$.}\n\\loigiai{\n\tDựa vào đồ thị hàm số ta có $y_{\\text{CĐ}} = 3$.\n}\n\\end{ex}"
    },
    {
      "uid": "e5631e7a23",
      "id6": "2D1N1-3",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "1",
      "lessonName": "Bài 1. Tính đơn điệu và cực trị của hàm số",
      "level": "N",
      "form": "3",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 2",
      "figures": [
        "figures/fig_454aecb6815d.svg"
      ],
      "stem": "Cho hàm số $y = f(x)$ có bảng biến thiên như sau\n\n\t\n\nGiá trị cực đại của hàm số đã cho bằng",
      "options": [
        {
          "label": "A",
          "text": "$2$.",
          "isTrue": true
        },
        {
          "label": "B",
          "text": "$3$.",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$0$.",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$-4$.",
          "isTrue": false
        }
      ],
      "answer": "A",
      "solution": "Từ bảng biến thiên ta thấy giá trị cực đại của hàm số đã cho là $y = 2$.",
      "rawLatex": "\\begin{ex}%[2D1N1-3][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 2]\nCho hàm số $y = f(x)$ có bảng biến thiên như sau\n\\begin{center}\n\t\\begin{tikzpicture}\n\t\t\\tkzTabInit[lgt=1.5,espcl=2.2]\n\t\t{$x$/0.8, $f'(x)$/0.8, $f(x)$/2.0}\n\t\t{$-\\infty$, $0$, $3$, $+\\infty$}\n\t\t\\tkzTabLine{,+,0,-,0,+,}\n\t\t\\tkzTabVar{-/ $-\\infty$, +/ $2$, -/ $-4$, +/ $+\\infty$}\n\t\\end{tikzpicture}\n\\end{center}\nGiá trị cực đại của hàm số đã cho bằng\n\\choice\n{\\True $2$.}\n{$3$.}\n{$0$.}\n{$-4$.}\n\\loigiai{\n\tTừ bảng biến thiên ta thấy giá trị cực đại của hàm số đã cho là $y = 2$.\n}\n\\end{ex}"
    },
    {
      "uid": "4345a88a52",
      "id6": "2D1N1-3",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "1",
      "lessonName": "Bài 1. Tính đơn điệu và cực trị của hàm số",
      "level": "N",
      "form": "3",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 2",
      "figures": [
        "figures/fig_14ffe121a0f1.svg"
      ],
      "stem": "Cho hàm số $y = f(x)$ có bảng biến thiên như hình bên. Gọi $D$ là giá trị cực đại và $d$ là giá trị cực tiểu của hàm số $y = f(x)$. Tính giá trị $D - d$.",
      "options": [
        {
          "label": "A",
          "text": "$5$.",
          "isTrue": true
        },
        {
          "label": "B",
          "text": "$-5$.",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$2$.",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$-2$.",
          "isTrue": false
        }
      ],
      "answer": "A",
      "solution": "Dựa vào bảng biến thiên:\\\\\n\t- Hàm số đạt cực đại tại $x_{\\text{CĐ}} = -1$ và $y_{\\text{CĐ}} = 3$, suy ra $D = 3$.\\\\\n\t- Hàm số đạt cực tiểu tại $x_{\\text{CT}} = 1$ và $y_{\\text{CT}} = -2$, suy ra $d = -2$.\\\\\n\tVậy $D - d = 3 - (-2) = 5$.",
      "rawLatex": "\\begin{ex}%[2D1N1-3][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 2]\nCho hàm số $y = f(x)$ có bảng biến thiên như hình bên. Gọi $D$ là giá trị cực đại và $d$ là giá trị cực tiểu của hàm số $y = f(x)$. Tính giá trị $D - d$.\n\\begin{center}\n\t\\begin{tikzpicture}\n\t\t\\tkzTabInit[lgt=1.5,espcl=2.2]\n\t\t{$x$/0.8, $f'(x)$/0.8, $f(x)$/2.0}\n\t\t{$-\\infty$, $-1$, $1$, $+\\infty$}\n\t\t\\tkzTabLine{,+,0,-,0,+,}\n\t\t\\tkzTabVar{-/ $-\\infty$, +/ $3$, -/ $-2$, +/ $+\\infty$}\n\t\\end{tikzpicture}\n\\end{center}\n\\choice\n{\\True $5$.}\n{$-5$.}\n{$2$.}\n{$-2$.}\n\\loigiai{\n\tDựa vào bảng biến thiên:\\\\\n\t- Hàm số đạt cực đại tại $x_{\\text{CĐ}} = -1$ và $y_{\\text{CĐ}} = 3$, suy ra $D = 3$.\\\\\n\t- Hàm số đạt cực tiểu tại $x_{\\text{CT}} = 1$ và $y_{\\text{CT}} = -2$, suy ra $d = -2$.\\\\\n\tVậy $D - d = 3 - (-2) = 5$.\n}\n\\end{ex}"
    },
    {
      "uid": "b0ff71c210",
      "id6": "2D1H1-1",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "1",
      "lessonName": "Bài 1. Tính đơn điệu và cực trị của hàm số",
      "level": "H",
      "form": "1",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 2",
      "figures": [],
      "stem": "Biết đồ thị hàm số $f(x) = ax^3 + bx^2 + cx + d$ $(a, b, c, d \\in \\mathbb{R})$ có $2$ điểm cực trị là $M(-2; 0)$ và $N(0; 4)$. Tính giá trị biểu thức $T = 10a + 5b + 100c - 7d$.",
      "options": [
        {
          "label": "A",
          "text": "$T = -53$.",
          "isTrue": true
        },
        {
          "label": "B",
          "text": "$T = 11$.",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$T = -33$.",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$T = 33$.",
          "isTrue": false
        }
      ],
      "answer": "A",
      "solution": "Ta có $f'(x) = 3ax^2 + 2bx + c$.\\\\\n\tVì $M, N$ thuộc đồ thị hàm số nên $d = 4$ và $-8a + 4b - 2c + 4 = 0$. Hơn nữa\n\t\\[\n\t\t\\heva{&f'(-2) = 0 \\\\ &f'(0) = 0} \\Rightarrow \\heva{&12a - 4b + c = 0 \\\\ &c = 0.}\n\t\\]\n\tDo đó $d = 4$, $c = 0$ và\n\t\\[\n\t\t\\heva{&12a - 4b = 0 \\\\ &-8a + 4b = -4} \\Rightarrow \\heva{&a = -1 \\\\ &b = -3.}\n\t\\]\n\tVậy $T = 10a + 5b + 100c - 7d = -10 - 15 + 0 - 28 = -53$.",
      "rawLatex": "\\begin{ex}%[2D1H1-1][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 2]\nBiết đồ thị hàm số $f(x) = ax^3 + bx^2 + cx + d$ $(a, b, c, d \\in \\mathbb{R})$ có $2$ điểm cực trị là $M(-2; 0)$ và $N(0; 4)$. Tính giá trị biểu thức $T = 10a + 5b + 100c - 7d$.\n\\choice\n{\\True $T = -53$.}\n{$T = 11$.}\n{$T = -33$.}\n{$T = 33$.}\n\\loigiai{\n\tTa có $f'(x) = 3ax^2 + 2bx + c$.\\\\\n\tVì $M, N$ thuộc đồ thị hàm số nên $d = 4$ và $-8a + 4b - 2c + 4 = 0$. Hơn nữa\n\t\\[\n\t\t\\heva{&f'(-2) = 0 \\\\ &f'(0) = 0} \\Rightarrow \\heva{&12a - 4b + c = 0 \\\\ &c = 0.}\n\t\\]\n\tDo đó $d = 4$, $c = 0$ và\n\t\\[\n\t\t\\heva{&12a - 4b = 0 \\\\ &-8a + 4b = -4} \\Rightarrow \\heva{&a = -1 \\\\ &b = -3.}\n\t\\]\n\tVậy $T = 10a + 5b + 100c - 7d = -10 - 15 + 0 - 28 = -53$.\n}\n\\end{ex}"
    },
    {
      "uid": "0358ce7b63",
      "id6": "2D1H1-4",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "1",
      "lessonName": "Bài 1. Tính đơn điệu và cực trị của hàm số",
      "level": "H",
      "form": "4",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 2",
      "figures": [],
      "stem": "Tập hợp tất cả các giá trị của tham số $m$ để hàm số $y = mx^4 + (m^2 - 9)x^2 + 10$ có ba điểm cực trị là",
      "options": [
        {
          "label": "A",
          "text": "$(-3; 0) \\cup (3; +\\infty)$.",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$(-3; 3)$.",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$(-\\infty; -3) \\cup (0; 3)$.",
          "isTrue": true
        },
        {
          "label": "D",
          "text": "$(0; 3)$.",
          "isTrue": false
        }
      ],
      "answer": "C",
      "solution": "Với $m = 0$, $y = -9x^2 + 10$ chỉ có một điểm cực trị.\\\\\n\tVới $m \\ne 0$: $y' = 4mx^3 + 2(m^2 - 9)x = 2x(2mx^2 + m^2 - 9)$.\\\\\n\tHàm số có ba điểm cực trị $\\Leftrightarrow$ phương trình $2mx^2 + m^2 - 9 = 0$ có hai nghiệm phân biệt khác $0 \\Leftrightarrow m(m^2 - 9) < 0$.\\\\\n\tLập bảng xét dấu: $m(m^2 - 9) < 0 \\Leftrightarrow m < -3$ hoặc $0 < m < 3$.",
      "rawLatex": "\\begin{ex}%[2D1H1-4][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 2]\nTập hợp tất cả các giá trị của tham số $m$ để hàm số $y = mx^4 + (m^2 - 9)x^2 + 10$ có ba điểm cực trị là\n\\choice\n{$(-3; 0) \\cup (3; +\\infty)$.}\n{$(-3; 3)$.}\n{\\True $(-\\infty; -3) \\cup (0; 3)$.}\n{$(0; 3)$.}\n\\loigiai{\n\tVới $m = 0$, $y = -9x^2 + 10$ chỉ có một điểm cực trị.\\\\\n\tVới $m \\ne 0$: $y' = 4mx^3 + 2(m^2 - 9)x = 2x(2mx^2 + m^2 - 9)$.\\\\\n\tHàm số có ba điểm cực trị $\\Leftrightarrow$ phương trình $2mx^2 + m^2 - 9 = 0$ có hai nghiệm phân biệt khác $0 \\Leftrightarrow m(m^2 - 9) < 0$.\\\\\n\tLập bảng xét dấu: $m(m^2 - 9) < 0 \\Leftrightarrow m < -3$ hoặc $0 < m < 3$.\n}\n\\end{ex}"
    },
    {
      "uid": "13d584ca4c",
      "id6": "2D1H1-4",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "1",
      "lessonName": "Bài 1. Tính đơn điệu và cực trị của hàm số",
      "level": "H",
      "form": "4",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 2",
      "figures": [],
      "stem": "Có bao nhiêu giá trị nguyên của tham số $m$ thuộc đoạn $[-10; 10]$ để hàm số $y = (x^2 + m)\\mathrm{e}^x$ có hai điểm cực trị?",
      "options": [
        {
          "label": "A",
          "text": "$10$.",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$11$.",
          "isTrue": true
        },
        {
          "label": "C",
          "text": "$12$.",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$21$.",
          "isTrue": false
        }
      ],
      "answer": "B",
      "solution": "Ta có $y' = 2x\\mathrm{e}^x + (x^2 + m)\\mathrm{e}^x = (x^2 + 2x + m)\\mathrm{e}^x$.\\\\\n\tVì $\\mathrm{e}^x > 0$ nên hàm số có hai điểm cực trị $\\Leftrightarrow x^2 + 2x + m = 0$ có hai nghiệm phân biệt $\\Leftrightarrow \\Delta' = 1 - m > 0 \\Leftrightarrow m < 1$.\\\\\n\tCác giá trị nguyên thuộc $[-10; 10]$: $m \\in \\{-10; -9; \\ldots; 0\\}$, có $11$ giá trị.",
      "rawLatex": "\\begin{ex}%[2D1H1-4][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 2]\nCó bao nhiêu giá trị nguyên của tham số $m$ thuộc đoạn $[-10; 10]$ để hàm số $y = (x^2 + m)\\mathrm{e}^x$ có hai điểm cực trị?\n\\choice\n{$10$.}\n{\\True $11$.}\n{$12$.}\n{$21$.}\n\\loigiai{\n\tTa có $y' = 2x\\mathrm{e}^x + (x^2 + m)\\mathrm{e}^x = (x^2 + 2x + m)\\mathrm{e}^x$.\\\\\n\tVì $\\mathrm{e}^x > 0$ nên hàm số có hai điểm cực trị $\\Leftrightarrow x^2 + 2x + m = 0$ có hai nghiệm phân biệt $\\Leftrightarrow \\Delta' = 1 - m > 0 \\Leftrightarrow m < 1$.\\\\\n\tCác giá trị nguyên thuộc $[-10; 10]$: $m \\in \\{-10; -9; \\ldots; 0\\}$, có $11$ giá trị.\n}\n\\end{ex}"
    },
    {
      "uid": "07e7a1e7ac",
      "id6": "2D1H5-3",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "5",
      "lessonName": "Bài 5. Ứng dụng đạo hàm giải quyết vấn đề thực tiễn",
      "level": "H",
      "form": "3",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 2",
      "figures": [],
      "stem": "Một chất điểm chuyển động thẳng có quãng đường $s(t) = -t^3 + 9t^2 + 5$ (mét), với $t$ (giây) là thời gian tính từ lúc bắt đầu chuyển động, $0 \\le t \\le 6$. Giá trị cực đại của vận tốc tức thời của chất điểm là",
      "options": [
        {
          "label": "A",
          "text": "$81\\text{ m/s}$.",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$54\\text{ m/s}$.",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$32\\text{ m/s}$.",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$27\\text{ m/s}$.",
          "isTrue": true
        }
      ],
      "answer": "D",
      "solution": "Vận tốc $v(t) = s'(t) = -3t^2 + 18t$; $v'(t) = -6t + 18 = 0 \\Leftrightarrow t = 3$.\\\\\n\tBảng biến thiên:\n\t\\begin{center}\n\t\t\\begin{tikzpicture}\n\t\t\t\\tkzTabInit[lgt=1.5,espcl=2.2]\n\t\t\t{$t$/0.8, $v'(t)$/0.8, $v(t)$/2.0}\n\t\t\t{$0$, $3$, $6$}\n\t\t\t\\tkzTabLine{,+,0,-,}\n\t\t\t\\tkzTabVar{-/ $0$, +/ $27$, -/ $0$}\n\t\t\\end{tikzpicture}\n\t\\end{center}\n\t$v'(t)$ đổi dấu từ dương sang âm qua $t = 3$ nên $v$ đạt cực đại tại $t = 3$, $v(3) = -27 + 54 = 27\\text{ (m/s)}$.",
      "rawLatex": "\\begin{ex}%[2D1H5-3][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 2]\nMột chất điểm chuyển động thẳng có quãng đường $s(t) = -t^3 + 9t^2 + 5$ (mét), với $t$ (giây) là thời gian tính từ lúc bắt đầu chuyển động, $0 \\le t \\le 6$. Giá trị cực đại của vận tốc tức thời của chất điểm là\n\\choice\n{$81\\text{ m/s}$.}\n{$54\\text{ m/s}$.}\n{$32\\text{ m/s}$.}\n{\\True $27\\text{ m/s}$.}\n\\loigiai{\n\tVận tốc $v(t) = s'(t) = -3t^2 + 18t$; $v'(t) = -6t + 18 = 0 \\Leftrightarrow t = 3$.\\\\\n\tBảng biến thiên:\n\t\\begin{center}\n\t\t\\begin{tikzpicture}\n\t\t\t\\tkzTabInit[lgt=1.5,espcl=2.2]\n\t\t\t{$t$/0.8, $v'(t)$/0.8, $v(t)$/2.0}\n\t\t\t{$0$, $3$, $6$}\n\t\t\t\\tkzTabLine{,+,0,-,}\n\t\t\t\\tkzTabVar{-/ $0$, +/ $27$, -/ $0$}\n\t\t\\end{tikzpicture}\n\t\\end{center}\n\t$v'(t)$ đổi dấu từ dương sang âm qua $t = 3$ nên $v$ đạt cực đại tại $t = 3$, $v(3) = -27 + 54 = 27\\text{ (m/s)}$.\n}\n\\end{ex}"
    },
    {
      "uid": "32c7e2e714",
      "id6": "2D1H1-1",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "1",
      "lessonName": "Bài 1. Tính đơn điệu và cực trị của hàm số",
      "level": "H",
      "form": "1",
      "qtype": "TF",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 2",
      "figures": [],
      "stem": "Cho hàm số $f(x) = \\mathrm{e}^{x^3 - 3x^2 - 9x + 2026}$.",
      "options": [
        {
          "label": "a",
          "text": "Hàm số đã cho có đạo hàm là $f'(x) = \\mathrm{e}^{x^3 - 3x^2 - 9x + 2026}$.",
          "isTrue": false
        },
        {
          "label": "b",
          "text": "Hàm số $f(x)$ đồng biến trên khoảng $(-\\infty; +\\infty)$.",
          "isTrue": false
        },
        {
          "label": "c",
          "text": "Hàm số $f(x)$ có hai cực trị trái dấu.",
          "isTrue": false
        },
        {
          "label": "d",
          "text": "Tích giá trị lớn nhất và giá trị nhỏ nhất của hàm số $f(x)$ trên đoạn $[-2; 2]$ bằng $\\mathrm{e}^{4035}$.",
          "isTrue": true
        }
      ],
      "answer": "SSSĐ",
      "solution": "\\begin{itemchoice}\n\t\t\\itemch \\textbf{Sai.} Ta có $f'(x) = (3x^2 - 6x - 9)\\mathrm{e}^{x^3 - 3x^2 - 9x + 2026}$.\n\t\t\\itemch \\textbf{Sai.} Xét $f'(x) = 0 \\Leftrightarrow \\hoac{&x = -1 \\\\ &x = 3.}$\\\\\n\t\tBảng biến thiên:\n\t\t\\begin{center}\n\t\t\t\\begin{tikzpicture}\n\t\t\t\t\\tkzTabInit[lgt=1.3,espcl=2.2]\n\t\t\t\t{$x$/0.8, $y'$/0.8, $y$/2.0}\n\t\t\t\t{$-\\infty$, $-1$, $3$, $+\\infty$}\n\t\t\t\t\\tkzTabLine{,+,0,-,0,+,}\n\t\t\t\t\\tkzTabVar{-/ $0$, +/ $\\mathrm{e}^{2031}$, -/ $\\mathrm{e}^{1999}$, +/ $+\\infty$}\n\t\t\t\\end{tikzpicture}\n\t\t\\end{center}\n\t\tDo đó hàm số không đồng biến trên $(-\\infty; +\\infty)$.\n\t\t\\itemch \\textbf{Sai.} Dựa vào bảng biến thiên, ta có $y_{\\text{CĐ}} \\cdot y_{\\text{CT}} = \\mathrm{e}^{2031} \\cdot \\mathrm{e}^{1999} = \\mathrm{e}^{4030} > 0$, nên hai giá trị cực trị cùng dấu.\n\t\t\\itemch \\textbf{Đúng.} Ta có $-1 \\in [-2; 2] \\Rightarrow \\max_{[-2; 2]} f(x) = f(-1) = \\mathrm{e}^{2031}$.\\\\\n\t\tLại có $f(-2) = \\mathrm{e}^{2024}$ và $f(2) = \\mathrm{e}^{2004}$ nên $\\min_{[-2; 2]} f(x) = \\mathrm{e}^{2004}$.\\\\\n\t\tVậy $\\max_{[-2; 2]} f(x) \\cdot \\min_{[-2; 2]} f(x) = \\mathrm{e}^{2031} \\cdot \\mathrm{e}^{2004} = \\mathrm{e}^{4035}$.\n\t\\end{itemchoice}",
      "rawLatex": "\\begin{ex}%[2D1H1-1][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 2]\nCho hàm số $f(x) = \\mathrm{e}^{x^3 - 3x^2 - 9x + 2026}$.\n\\choiceTF\n{Hàm số đã cho có đạo hàm là $f'(x) = \\mathrm{e}^{x^3 - 3x^2 - 9x + 2026}$.}\n{Hàm số $f(x)$ đồng biến trên khoảng $(-\\infty; +\\infty)$.}\n{Hàm số $f(x)$ có hai cực trị trái dấu.}\n{\\True Tích giá trị lớn nhất và giá trị nhỏ nhất của hàm số $f(x)$ trên đoạn $[-2; 2]$ bằng $\\mathrm{e}^{4035}$.}\n\\loigiai{\n\t\\begin{itemchoice}\n\t\t\\itemch \\textbf{Sai.} Ta có $f'(x) = (3x^2 - 6x - 9)\\mathrm{e}^{x^3 - 3x^2 - 9x + 2026}$.\n\t\t\\itemch \\textbf{Sai.} Xét $f'(x) = 0 \\Leftrightarrow \\hoac{&x = -1 \\\\ &x = 3.}$\\\\\n\t\tBảng biến thiên:\n\t\t\\begin{center}\n\t\t\t\\begin{tikzpicture}\n\t\t\t\t\\tkzTabInit[lgt=1.3,espcl=2.2]\n\t\t\t\t{$x$/0.8, $y'$/0.8, $y$/2.0}\n\t\t\t\t{$-\\infty$, $-1$, $3$, $+\\infty$}\n\t\t\t\t\\tkzTabLine{,+,0,-,0,+,}\n\t\t\t\t\\tkzTabVar{-/ $0$, +/ $\\mathrm{e}^{2031}$, -/ $\\mathrm{e}^{1999}$, +/ $+\\infty$}\n\t\t\t\\end{tikzpicture}\n\t\t\\end{center}\n\t\tDo đó hàm số không đồng biến trên $(-\\infty; +\\infty)$.\n\t\t\\itemch \\textbf{Sai.} Dựa vào bảng biến thiên, ta có $y_{\\text{CĐ}} \\cdot y_{\\text{CT}} = \\mathrm{e}^{2031} \\cdot \\mathrm{e}^{1999} = \\mathrm{e}^{4030} > 0$, nên hai giá trị cực trị cùng dấu.\n\t\t\\itemch \\textbf{Đúng.} Ta có $-1 \\in [-2; 2] \\Rightarrow \\max_{[-2; 2]} f(x) = f(-1) = \\mathrm{e}^{2031}$.\\\\\n\t\tLại có $f(-2) = \\mathrm{e}^{2024}$ và $f(2) = \\mathrm{e}^{2004}$ nên $\\min_{[-2; 2]} f(x) = \\mathrm{e}^{2004}$.\\\\\n\t\tVậy $\\max_{[-2; 2]} f(x) \\cdot \\min_{[-2; 2]} f(x) = \\mathrm{e}^{2031} \\cdot \\mathrm{e}^{2004} = \\mathrm{e}^{4035}$.\n\t\\end{itemchoice}\n}\n\\end{ex}"
    },
    {
      "uid": "74b8666fab",
      "id6": "2D1H1-3",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "1",
      "lessonName": "Bài 1. Tính đơn điệu và cực trị của hàm số",
      "level": "H",
      "form": "3",
      "qtype": "TF",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 2",
      "figures": [
        "figures/fig_ef0a0672b0be.svg"
      ],
      "stem": "Cho hàm số $y = f(x)$ có bảng biến thiên như sau",
      "options": [
        {
          "label": "a",
          "text": "$f'(x) = 0 \\Leftrightarrow \\hoac{&x = -1 \\\\ &x = 1.}$",
          "isTrue": true
        },
        {
          "label": "b",
          "text": "Đồ thị hàm số $y = f(x)$ cắt trục $Ox$ tại $3$ điểm phân biệt.",
          "isTrue": true
        },
        {
          "label": "c",
          "text": "Cực tiểu của hàm số bằng $1$.",
          "isTrue": false
        },
        {
          "label": "d",
          "text": "Hàm số $y = f(2 - x)$ đồng biến trên khoảng $(1; 3)$.",
          "isTrue": true
        }
      ],
      "answer": "ĐĐSĐ",
      "solution": "\\begin{itemchoice}\n\t\t\\itemch \\textbf{Đúng.} Dựa vào bảng biến thiên ta có $f'(x) = 0 \\Leftrightarrow \\hoac{&x = -1 \\\\ &x = 1.}$\n\t\t\\itemch \\textbf{Đúng.} Dựa vào bảng biến thiên ta thấy đồ thị hàm số đạt cực đại tại điểm $(-1; 3)$ và đạt cực tiểu tại điểm $(1; -1)$.\\\\\n\t\tKhi đó $y_{\\text{CĐ}} \\cdot y_{\\text{CT}} < 0$ suy ra đồ thị hàm số cắt trục hoành tại $3$ điểm phân biệt.\n\t\t\\itemch \\textbf{Sai.} Dựa vào bảng biến thiên, giá trị cực tiểu của hàm số bằng $-1$.\n\t\t\\itemch \\textbf{Đúng.} Ta có $y' = -f'(2 - x)$.\\\\\n\t\tCho $y' = 0 \\Leftrightarrow f'(2 - x) = 0 \\Leftrightarrow \\hoac{&2 - x = -1 \\\\ &2 - x = 1} \\Leftrightarrow \\hoac{&x = 3 \\\\ &x = 1.}$\\\\\n\t\tTa có bảng biến thiên của hàm số $y = f(2 - x)$ như sau:\n\t\t\\begin{center}\n\t\t\t\\begin{tikzpicture}\n\t\t\t\t\\tkzTabInit[lgt=2.6,espcl=2.2]\n\t\t\t\t{$x$/0.8, $y'$/0.8, $y = f(2-x)$/2.0}\n\t\t\t\t{$-\\infty$, $1$, $3$, $+\\infty$}\n\t\t\t\t\\tkzTabLine{,-,0,+,0,-,}\n\t\t\t\t\\tkzTabVar{+/ $+\\infty$, -/ $y_{\\text{CT}}$, +/ $y_{\\text{CĐ}}$, -/ $-\\infty$}\n\t\t\t\\end{tikzpicture}\n\t\t\\end{center}\n\t\tDựa vào bảng biến thiên, hàm số $y = f(2 - x)$ đồng biến trên khoảng $(1; 3)$.\n\t\\end{itemchoice}",
      "rawLatex": "\\begin{ex}%[2D1H1-3][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 2]\nCho hàm số $y = f(x)$ có bảng biến thiên như sau\n\\begin{center}\n\t\\begin{tikzpicture}\n\t\t\\tkzTabInit[lgt=1.3,espcl=2.2]\n\t\t{$x$/0.8, $y'$/0.8, $y$/2.0}\n\t\t{$-\\infty$, $-1$, $1$, $+\\infty$}\n\t\t\\tkzTabLine{,+,0,-,0,+,}\n\t\t\\tkzTabVar{-/ $-\\infty$, +/ $3$, -/ $-1$, +/ $+\\infty$}\n\t\\end{tikzpicture}\n\\end{center}\n\\choiceTF\n{\\True $f'(x) = 0 \\Leftrightarrow \\hoac{&x = -1 \\\\ &x = 1.}$}\n{\\True Đồ thị hàm số $y = f(x)$ cắt trục $Ox$ tại $3$ điểm phân biệt.}\n{Cực tiểu của hàm số bằng $1$.}\n{\\True Hàm số $y = f(2 - x)$ đồng biến trên khoảng $(1; 3)$.}\n\\loigiai{\n\t\\begin{itemchoice}\n\t\t\\itemch \\textbf{Đúng.} Dựa vào bảng biến thiên ta có $f'(x) = 0 \\Leftrightarrow \\hoac{&x = -1 \\\\ &x = 1.}$\n\t\t\\itemch \\textbf{Đúng.} Dựa vào bảng biến thiên ta thấy đồ thị hàm số đạt cực đại tại điểm $(-1; 3)$ và đạt cực tiểu tại điểm $(1; -1)$.\\\\\n\t\tKhi đó $y_{\\text{CĐ}} \\cdot y_{\\text{CT}} < 0$ suy ra đồ thị hàm số cắt trục hoành tại $3$ điểm phân biệt.\n\t\t\\itemch \\textbf{Sai.} Dựa vào bảng biến thiên, giá trị cực tiểu của hàm số bằng $-1$.\n\t\t\\itemch \\textbf{Đúng.} Ta có $y' = -f'(2 - x)$.\\\\\n\t\tCho $y' = 0 \\Leftrightarrow f'(2 - x) = 0 \\Leftrightarrow \\hoac{&2 - x = -1 \\\\ &2 - x = 1} \\Leftrightarrow \\hoac{&x = 3 \\\\ &x = 1.}$\\\\\n\t\tTa có bảng biến thiên của hàm số $y = f(2 - x)$ như sau:\n\t\t\\begin{center}\n\t\t\t\\begin{tikzpicture}\n\t\t\t\t\\tkzTabInit[lgt=2.6,espcl=2.2]\n\t\t\t\t{$x$/0.8, $y'$/0.8, $y = f(2-x)$/2.0}\n\t\t\t\t{$-\\infty$, $1$, $3$, $+\\infty$}\n\t\t\t\t\\tkzTabLine{,-,0,+,0,-,}\n\t\t\t\t\\tkzTabVar{+/ $+\\infty$, -/ $y_{\\text{CT}}$, +/ $y_{\\text{CĐ}}$, -/ $-\\infty$}\n\t\t\t\\end{tikzpicture}\n\t\t\\end{center}\n\t\tDựa vào bảng biến thiên, hàm số $y = f(2 - x)$ đồng biến trên khoảng $(1; 3)$.\n\t\\end{itemchoice}\n}\n\\end{ex}"
    },
    {
      "uid": "3d7b21000a",
      "id6": "2D1H1-1",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "1",
      "lessonName": "Bài 1. Tính đơn điệu và cực trị của hàm số",
      "level": "H",
      "form": "1",
      "qtype": "SA",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 2",
      "figures": [],
      "stem": "Cho hàm số $f(x)$ có đạo hàm $f'(x) = (x - 1)(x^2 - 3)(x^4 - 1)$, $\\forall x \\in \\mathbb{R}$. Tìm số điểm cực đại của hàm số $y = f(x)$.",
      "options": [],
      "answer": "1",
      "solution": "Xét phương trình:\n\t\\[\n\t\tf'(x) = 0 \\Leftrightarrow (x - 1)(x^2 - 3)(x^4 - 1) = 0 \\Leftrightarrow \\hoac{&x - 1 = 0 \\\\ &x^2 - 3 = 0 \\\\ &x^4 - 1 = 0} \\Leftrightarrow \\hoac{&x = 1 \\\\ &x = \\sqrt{3} \\\\ &x = -\\sqrt{3} \\\\ &x = -1.}\n\t\\]\n\tBảng xét dấu:\n\t\\begin{center}\n\t\t\\begin{tikzpicture}\n\t\t\t\\tkzTabInit[lgt=1.5,espcl=1.8]\n\t\t\t{$x$/0.8, $f'(x)$/0.8}\n\t\t\t{$-\\infty$, $-\\sqrt{3}$, $-1$, $1$, $\\sqrt{3}$, $+\\infty$}\n\t\t\t\\tkzTabLine{,-,0,+,0,-,0,-,0,+,}\n\t\t\\end{tikzpicture}\n\t\\end{center}\n\tVì $f'(x)$ đổi dấu từ dương sang âm $1$ lần tại $x = -1$ nên hàm số $f(x)$ có $1$ điểm cực đại.",
      "rawLatex": "\\begin{ex}%[2D1H1-1][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 2]\nCho hàm số $f(x)$ có đạo hàm $f'(x) = (x - 1)(x^2 - 3)(x^4 - 1)$, $\\forall x \\in \\mathbb{R}$. Tìm số điểm cực đại của hàm số $y = f(x)$.\n\\shortans{1}\n\\loigiai{\n\tXét phương trình:\n\t\\[\n\t\tf'(x) = 0 \\Leftrightarrow (x - 1)(x^2 - 3)(x^4 - 1) = 0 \\Leftrightarrow \\hoac{&x - 1 = 0 \\\\ &x^2 - 3 = 0 \\\\ &x^4 - 1 = 0} \\Leftrightarrow \\hoac{&x = 1 \\\\ &x = \\sqrt{3} \\\\ &x = -\\sqrt{3} \\\\ &x = -1.}\n\t\\]\n\tBảng xét dấu:\n\t\\begin{center}\n\t\t\\begin{tikzpicture}\n\t\t\t\\tkzTabInit[lgt=1.5,espcl=1.8]\n\t\t\t{$x$/0.8, $f'(x)$/0.8}\n\t\t\t{$-\\infty$, $-\\sqrt{3}$, $-1$, $1$, $\\sqrt{3}$, $+\\infty$}\n\t\t\t\\tkzTabLine{,-,0,+,0,-,0,-,0,+,}\n\t\t\\end{tikzpicture}\n\t\\end{center}\n\tVì $f'(x)$ đổi dấu từ dương sang âm $1$ lần tại $x = -1$ nên hàm số $f(x)$ có $1$ điểm cực đại.\n}\n\\end{ex}"
    },
    {
      "uid": "67ec6fefc2",
      "id6": "2D1V1-2",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "1",
      "lessonName": "Bài 1. Tính đơn điệu và cực trị của hàm số",
      "level": "V",
      "form": "2",
      "qtype": "SA",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 2",
      "figures": [
        "figures/fig_ec0ec9da1af6.svg"
      ],
      "stem": "Cho hàm số $f(x) = x^3 + bx^2 + cx + d$ có đồ thị như hình vẽ dưới. Tính giá trị của biểu thức $T = f(20) - f(0)$.",
      "options": [],
      "answer": "7280",
      "solution": "Ta có $f'(x) = 3x^2 + 2bx + c$. Dựa vào đồ thị, hàm số đạt cực trị tại $x = -1$ và $x = 2$, nên\n\t\\[\n\t\t\\heva{&f'(-1) = 0 \\\\ &f'(2) = 0} \\Leftrightarrow \\heva{&3 - 2b + c = 0 \\\\ &12 + 4b + c = 0} \\Leftrightarrow \\heva{&b = -\\dfrac{3}{2} \\\\ &c = -6.}\n\t\\]\n\tDo đó $f(x) = x^3 - \\dfrac{3}{2}x^2 - 6x + d$. Suy ra $T = f(20) - f(0) = 20^3 - \\dfrac{3}{2}\\cdot 20^2 - 6\\cdot 20 = 7280$.",
      "rawLatex": "\\begin{ex}%[2D1V1-2][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 2]\nCho hàm số $f(x) = x^3 + bx^2 + cx + d$ có đồ thị như hình vẽ dưới. Tính giá trị của biểu thức $T = f(20) - f(0)$.\n\\begin{center}\n\t\\begin{tikzpicture}[scale=0.82, >=stealth]\n\t\t\\draw[->] (-2.8,0) -- (3.9,0) node[below] {$x$};\n\t\t\\draw[->] (0,-2.4) -- (0,2.5) node[left] {$y$};\n\t\t\\node[above left, font=\\small] at (0,0) {$O$};\n\t\t\\draw[thick, smooth, samples=120, domain=-2.28:3.55] plot (\\x, {0.28*((\\x)^3 - 1.5*(\\x)^2 - 6*(\\x) + 3)});\n\t\t\\node[right, font=\\small] at (3.55, 1.95) {$f(x)$};\n\t\t\\draw[dashed] (-1,0) node[below, font=\\small] {$-1$} -- (-1, 1.82);\n\t\t\\draw[dashed] (2,0) node[above, font=\\small] {$2$} -- (2, -1.96);\n\t\t\\fill (-1, 1.82) circle (1.3pt) (2, -1.96) circle (1.3pt);\n\t\\end{tikzpicture}\n\\end{center}\n\\shortans{7280}\n\\loigiai{\n\tTa có $f'(x) = 3x^2 + 2bx + c$. Dựa vào đồ thị, hàm số đạt cực trị tại $x = -1$ và $x = 2$, nên\n\t\\[\n\t\t\\heva{&f'(-1) = 0 \\\\ &f'(2) = 0} \\Leftrightarrow \\heva{&3 - 2b + c = 0 \\\\ &12 + 4b + c = 0} \\Leftrightarrow \\heva{&b = -\\dfrac{3}{2} \\\\ &c = -6.}\n\t\\]\n\tDo đó $f(x) = x^3 - \\dfrac{3}{2}x^2 - 6x + d$. Suy ra $T = f(20) - f(0) = 20^3 - \\dfrac{3}{2}\\cdot 20^2 - 6\\cdot 20 = 7280$.\n}\n\\end{ex}"
    },
    {
      "uid": "b57a2cc516",
      "id6": "2D1H1-4",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "1",
      "lessonName": "Bài 1. Tính đơn điệu và cực trị của hàm số",
      "level": "H",
      "form": "4",
      "qtype": "SA",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 2",
      "figures": [],
      "stem": "Cho hàm số $y = 2x^3 - 6x^2 - m$, với $m$ là tham số. Hỏi giá trị $m$ bằng bao nhiêu thì điểm cực tiểu của đồ thị hàm số thuộc vào trục $Ox$?",
      "options": [],
      "answer": "-8",
      "solution": "Ta có $y' = 6x^2 - 12x$; $y' = 0 \\Leftrightarrow x = 0$ hoặc $x = 2$.\\\\\n\tBảng biến thiên:\n\t\\begin{center}\n\t\t\\begin{tikzpicture}\n\t\t\t\\tkzTabInit[lgt=1.5,espcl=2.2]\n\t\t\t{$x$/0.8, $f'(x)$/0.8, $f(x)$/2.0}\n\t\t\t{$-\\infty$, $0$, $2$, $+\\infty$}\n\t\t\t\\tkzTabLine{,+,0,-,0,+,}\n\t\t\t\\tkzTabVar{-/ $-\\infty$, +/ $-m$, -/ $-8-m$, +/ $+\\infty$}\n\t\t\\end{tikzpicture}\n\t\\end{center}\n\tĐể điểm cực tiểu của đồ thị hàm số thuộc trục $Ox$ thì $y_{\\text{CT}} = 0$, suy ra $-8 - m = 0 \\Leftrightarrow m = -8$.",
      "rawLatex": "\\begin{ex}%[2D1H1-4][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 2]\nCho hàm số $y = 2x^3 - 6x^2 - m$, với $m$ là tham số. Hỏi giá trị $m$ bằng bao nhiêu thì điểm cực tiểu của đồ thị hàm số thuộc vào trục $Ox$?\n\\shortans{-8}\n\\loigiai{\n\tTa có $y' = 6x^2 - 12x$; $y' = 0 \\Leftrightarrow x = 0$ hoặc $x = 2$.\\\\\n\tBảng biến thiên:\n\t\\begin{center}\n\t\t\\begin{tikzpicture}\n\t\t\t\\tkzTabInit[lgt=1.5,espcl=2.2]\n\t\t\t{$x$/0.8, $f'(x)$/0.8, $f(x)$/2.0}\n\t\t\t{$-\\infty$, $0$, $2$, $+\\infty$}\n\t\t\t\\tkzTabLine{,+,0,-,0,+,}\n\t\t\t\\tkzTabVar{-/ $-\\infty$, +/ $-m$, -/ $-8-m$, +/ $+\\infty$}\n\t\t\\end{tikzpicture}\n\t\\end{center}\n\tĐể điểm cực tiểu của đồ thị hàm số thuộc trục $Ox$ thì $y_{\\text{CT}} = 0$, suy ra $-8 - m = 0 \\Leftrightarrow m = -8$.\n}\n\\end{ex}"
    },
    {
      "uid": "48fd88562a",
      "id6": "2D1V5-3",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "5",
      "lessonName": "Bài 5. Ứng dụng đạo hàm giải quyết vấn đề thực tiễn",
      "level": "V",
      "form": "3",
      "qtype": "SA",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 2",
      "figures": [],
      "stem": "Khi loại thuốc $A$ được tiêm vào bệnh nhân, nồng độ $\\text{mg/l}$ của thuốc trong máu sau $x$ phút (kể từ khi bắt đầu tiêm) được xác định bởi công thức $C(x) = \\dfrac{30x}{x^2 + 2}$. Để đưa ra những lời khuyên và cách xử lí phù hợp cho bệnh nhân, ta cần tìm khoảng thời gian mà nồng độ của thuốc trong máu đang tăng. Em hãy cho biết hàm nồng độ thuốc trong máu $C(x)$ đạt giá trị cực đại là bao nhiêu trong khoảng thời gian $6$ phút sau khi tiêm (kết quả làm tròn đến hàng phần mười)?",
      "options": [],
      "answer": "10,6",
      "solution": "Ta có $C'(x) = \\dfrac{-30x^2 + 60}{(x^2 + 2)^2}$.\\\\\n\tSuy ra $C'(x) = 0 \\Leftrightarrow -30x^2 + 60 = 0 \\Leftrightarrow \\hoac{&x = \\sqrt{2} \\in [0; 6] \\\\ &x = -\\sqrt{2} \\notin [0; 6].}$\\\\\n\tTại $x = \\sqrt{2}$, ta có $C(\\sqrt{2}) = \\dfrac{15\\sqrt{2}}{2} \\approx 10,6$; tại $x = 0$, $C(0) = 0$; tại $x = 6$, $C(6) = \\dfrac{180}{38} \\approx 4,7$.\\\\\n\tBảng biến thiên:\n\t\\begin{center}\n\t\t\\begin{tikzpicture}\n\t\t\t\\tkzTabInit[lgt=1.5,espcl=2.2]\n\t\t\t{$x$/0.8, $C'(x)$/0.8, $C(x)$/2.0}\n\t\t\t{$0$, $\\sqrt{2}$, $6$}\n\t\t\t\\tkzTabLine{,+,0,-,}\n\t\t\t\\tkzTabVar{-/ $0$, +/ {$10,6$}, -/ {$4,7$}}\n\t\t\\end{tikzpicture}\n\t\\end{center}\n\tVậy $C(x)$ đạt cực đại trên khoảng thời gian $6$ phút sau khi tiêm bằng $10,6\\text{ (mg/l)}$.",
      "rawLatex": "\\begin{ex}%[2D1V5-3][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 2]\nKhi loại thuốc $A$ được tiêm vào bệnh nhân, nồng độ $\\text{mg/l}$ của thuốc trong máu sau $x$ phút (kể từ khi bắt đầu tiêm) được xác định bởi công thức $C(x) = \\dfrac{30x}{x^2 + 2}$. Để đưa ra những lời khuyên và cách xử lí phù hợp cho bệnh nhân, ta cần tìm khoảng thời gian mà nồng độ của thuốc trong máu đang tăng. Em hãy cho biết hàm nồng độ thuốc trong máu $C(x)$ đạt giá trị cực đại là bao nhiêu trong khoảng thời gian $6$ phút sau khi tiêm (kết quả làm tròn đến hàng phần mười)?\n\\shortans{10,6}\n\\loigiai{\n\tTa có $C'(x) = \\dfrac{-30x^2 + 60}{(x^2 + 2)^2}$.\\\\\n\tSuy ra $C'(x) = 0 \\Leftrightarrow -30x^2 + 60 = 0 \\Leftrightarrow \\hoac{&x = \\sqrt{2} \\in [0; 6] \\\\ &x = -\\sqrt{2} \\notin [0; 6].}$\\\\\n\tTại $x = \\sqrt{2}$, ta có $C(\\sqrt{2}) = \\dfrac{15\\sqrt{2}}{2} \\approx 10,6$; tại $x = 0$, $C(0) = 0$; tại $x = 6$, $C(6) = \\dfrac{180}{38} \\approx 4,7$.\\\\\n\tBảng biến thiên:\n\t\\begin{center}\n\t\t\\begin{tikzpicture}\n\t\t\t\\tkzTabInit[lgt=1.5,espcl=2.2]\n\t\t\t{$x$/0.8, $C'(x)$/0.8, $C(x)$/2.0}\n\t\t\t{$0$, $\\sqrt{2}$, $6$}\n\t\t\t\\tkzTabLine{,+,0,-,}\n\t\t\t\\tkzTabVar{-/ $0$, +/ {$10,6$}, -/ {$4,7$}}\n\t\t\\end{tikzpicture}\n\t\\end{center}\n\tVậy $C(x)$ đạt cực đại trên khoảng thời gian $6$ phút sau khi tiêm bằng $10,6\\text{ (mg/l)}$.\n}\n\\end{ex}"
    },
    {
      "uid": "db4e2f0743",
      "id6": "2D1V1-1",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "1",
      "lessonName": "Bài 1. Tính đơn điệu và cực trị của hàm số",
      "level": "V",
      "form": "1",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 2",
      "figures": [],
      "stem": "Cho hàm số $f(x)$ có đạo hàm $f'(x) = (x - 1)^2(x^2 - 3x + 2)$ với mọi $x \\in \\mathbb{R}$.\n\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\\item Giải phương trình $f'(x) = 0$.\n\t\\item Lập bảng xét dấu $f'(x)$, từ đó tìm các điểm cực trị của $f(x)$.\n\t\\item Hàm số $y = f(x^2 - 6x + 1)$ có bao nhiêu điểm cực đại?\n\\end{enumerate}",
      "options": [],
      "answer": "",
      "solution": "\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\\item $f'(x) = (x - 1)^2(x - 1)(x - 2) = (x - 1)^3(x - 2)$.\\\\\n\t\t$f'(x) = 0 \\Leftrightarrow x = 1$ hoặc $x = 2$.\n\t\t\\item $f'(x) > 0$ khi $x < 1$ hoặc $x > 2$; $f'(x) < 0$ khi $1 < x < 2$.\\\\\n\t\tHàm số đạt cực đại tại $x = 1$, cực tiểu tại $x = 2$ (hai điểm cực trị).\\\\\n\t\tBảng biến thiên:\n\t\t\\begin{center}\n\t\t\t\\begin{tikzpicture}\n\t\t\t\t\\tkzTabInit[lgt=1.5,espcl=2.2]\n\t\t\t\t{$x$/0.8, $f'(x)$/0.8, $f(x)$/2.0}\n\t\t\t\t{$-\\infty$, $1$, $2$, $+\\infty$}\n\t\t\t\t\\tkzTabLine{,+,0,-,0,+,}\n\t\t\t\t\\tkzTabVar{-/ , +/ $f(1)$, -/ $f(2)$, +/ }\n\t\t\t\\end{tikzpicture}\n\t\t\\end{center}\n\t\t\\item Đặt $u = x^2 - 6x + 1$: $y' = (2x - 6)(u - 1)^3(u - 2)$ với $u - 1 = x(x - 6)$, $u - 2 = x^2 - 6x - 1$.\\\\\n\t\t$y' = 0 \\Leftrightarrow x \\in \\{3 - \\sqrt{10}; 0; 3; 6; 3 + \\sqrt{10}\\}$ (đều là nghiệm bội lẻ).\\\\\n\t\tXét dấu: $y' < 0$ trên $(-\\infty; 3 - \\sqrt{10})$ rồi đổi dấu lần lượt qua từng nghiệm: $-, +, -, +, -, +$.\\\\\n\t\t$y'$ đổi từ $+$ sang $-$ tại $x = 0$ và $x = 6$: hàm số có $2$ điểm cực đại.\\\\\n\t\tBảng xét dấu và biến thiên:\n\t\t\\begin{center}\n\t\t\t\\begin{tikzpicture}\n\t\t\t\t\\tkzTabInit[lgt=1.2,espcl=1.65]\n\t\t\t\t{$x$/0.8, $y'$/0.8, $y$/2.0}\n\t\t\t\t{$-\\infty$, $3-\\sqrt{10}$, $0$, $3$, $6$, $3+\\sqrt{10}$, $+\\infty$}\n\t\t\t\t\\tkzTabLine{,-,0,+,0,-,0,+,0,-,0,+,}\n\t\t\t\t\\tkzTabVar{+/ , -/ $f(2)$, +/ $f(1)$, -/ $f(-8)$, +/ $f(1)$, -/ $f(2)$, +/ }\n\t\t\t\\end{tikzpicture}\n\t\t\\end{center}\n\t\\end{enumerate}",
      "rawLatex": "\\begin{ex}%[2D1V1-1][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 2]\nCho hàm số $f(x)$ có đạo hàm $f'(x) = (x - 1)^2(x^2 - 3x + 2)$ với mọi $x \\in \\mathbb{R}$.\n\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\\item Giải phương trình $f'(x) = 0$.\n\t\\item Lập bảng xét dấu $f'(x)$, từ đó tìm các điểm cực trị của $f(x)$.\n\t\\item Hàm số $y = f(x^2 - 6x + 1)$ có bao nhiêu điểm cực đại?\n\\end{enumerate}\n\\loigiai{\n\t\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\\item $f'(x) = (x - 1)^2(x - 1)(x - 2) = (x - 1)^3(x - 2)$.\\\\\n\t\t$f'(x) = 0 \\Leftrightarrow x = 1$ hoặc $x = 2$.\n\t\t\\item $f'(x) > 0$ khi $x < 1$ hoặc $x > 2$; $f'(x) < 0$ khi $1 < x < 2$.\\\\\n\t\tHàm số đạt cực đại tại $x = 1$, cực tiểu tại $x = 2$ (hai điểm cực trị).\\\\\n\t\tBảng biến thiên:\n\t\t\\begin{center}\n\t\t\t\\begin{tikzpicture}\n\t\t\t\t\\tkzTabInit[lgt=1.5,espcl=2.2]\n\t\t\t\t{$x$/0.8, $f'(x)$/0.8, $f(x)$/2.0}\n\t\t\t\t{$-\\infty$, $1$, $2$, $+\\infty$}\n\t\t\t\t\\tkzTabLine{,+,0,-,0,+,}\n\t\t\t\t\\tkzTabVar{-/ , +/ $f(1)$, -/ $f(2)$, +/ }\n\t\t\t\\end{tikzpicture}\n\t\t\\end{center}\n\t\t\\item Đặt $u = x^2 - 6x + 1$: $y' = (2x - 6)(u - 1)^3(u - 2)$ với $u - 1 = x(x - 6)$, $u - 2 = x^2 - 6x - 1$.\\\\\n\t\t$y' = 0 \\Leftrightarrow x \\in \\{3 - \\sqrt{10}; 0; 3; 6; 3 + \\sqrt{10}\\}$ (đều là nghiệm bội lẻ).\\\\\n\t\tXét dấu: $y' < 0$ trên $(-\\infty; 3 - \\sqrt{10})$ rồi đổi dấu lần lượt qua từng nghiệm: $-, +, -, +, -, +$.\\\\\n\t\t$y'$ đổi từ $+$ sang $-$ tại $x = 0$ và $x = 6$: hàm số có $2$ điểm cực đại.\\\\\n\t\tBảng xét dấu và biến thiên:\n\t\t\\begin{center}\n\t\t\t\\begin{tikzpicture}\n\t\t\t\t\\tkzTabInit[lgt=1.2,espcl=1.65]\n\t\t\t\t{$x$/0.8, $y'$/0.8, $y$/2.0}\n\t\t\t\t{$-\\infty$, $3-\\sqrt{10}$, $0$, $3$, $6$, $3+\\sqrt{10}$, $+\\infty$}\n\t\t\t\t\\tkzTabLine{,-,0,+,0,-,0,+,0,-,0,+,}\n\t\t\t\t\\tkzTabVar{+/ , -/ $f(2)$, +/ $f(1)$, -/ $f(-8)$, +/ $f(1)$, -/ $f(2)$, +/ }\n\t\t\t\\end{tikzpicture}\n\t\t\\end{center}\n\t\\end{enumerate}\n}\n\\end{ex}"
    },
    {
      "uid": "df53e46097",
      "id6": "2D1H1-1",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "1",
      "lessonName": "Bài 1. Tính đơn điệu và cực trị của hàm số",
      "level": "H",
      "form": "1",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 2",
      "figures": [],
      "stem": "Cho hàm số $y = \\dfrac{x^2 + 3x + 3}{x + 2}$ có đồ thị $(C)$.\n\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\\item Tính $y'$.\n\t\\item Tìm tọa độ hai điểm cực trị $A, B$ của $(C)$ (với $x_A < x_B$). Hai điểm này nằm cùng phía hay khác phía đối với trục tung?\n\t\\item Viết phương trình đường thẳng $AB$ và chứng minh $A, B$ đối xứng nhau qua đường thẳng $\\Delta\\colon x + 2y + 4 = 0$.\n\\end{enumerate}",
      "options": [],
      "answer": "",
      "solution": "\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\\item $y' = \\dfrac{(2x + 3)(x + 2) - (x^2 + 3x + 3)}{(x + 2)^2} = \\dfrac{x^2 + 4x + 3}{(x + 2)^2}$.\n\t\t\\item $y' = 0 \\Leftrightarrow x = -3$ hoặc $x = -1$. Suy ra $A(-3; -3)$ (cực đại), $B(-1; 1)$ (cực tiểu).\\\\\n\t\tCả hai điểm có hoành độ âm nên nằm cùng phía đối với trục tung.\\\\\n\t\tBảng biến thiên:\n\t\t\\begin{center}\n\t\t\t\\begin{tikzpicture}\n\t\t\t\t\\tkzTabInit[lgt=1.3,espcl=2.0]\n\t\t\t\t{$x$/0.8, $y'$/0.8, $y$/2.0}\n\t\t\t\t{$-\\infty$, $-3$, $-2$, $-1$, $+\\infty$}\n\t\t\t\t\\tkzTabLine{,+,0,-,d,-,0,+,}\n\t\t\t\t\\tkzTabVar{-/ $-\\infty$, +/ $-3$, -D+/ $-\\infty$ / $+\\infty$, -/ $1$, +/ $+\\infty$}\n\t\t\t\\end{tikzpicture}\n\t\t\\end{center}\n\t\t\\item Đường thẳng $AB$ có hệ số góc $\\dfrac{1 - (-3)}{-1 - (-3)} = 2$ nên có phương trình $y = 2x + 3$.\\\\\n\t\tTrung điểm $I(-2; -1)$ của $AB$ thỏa $-2 + 2\\cdot(-1) + 4 = 0$ nên $I \\in \\Delta$.\\\\\n\t\tVectơ $\\overrightarrow{AB} = (2; 4)$ cùng phương với vectơ pháp tuyến $(1; 2)$ của $\\Delta$ nên $AB \\perp \\Delta$.\\\\\n\t\tVậy $A, B$ đối xứng nhau qua $\\Delta$.\n\t\\end{enumerate}",
      "rawLatex": "\\begin{ex}%[2D1H1-1][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 2]\nCho hàm số $y = \\dfrac{x^2 + 3x + 3}{x + 2}$ có đồ thị $(C)$.\n\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\\item Tính $y'$.\n\t\\item Tìm tọa độ hai điểm cực trị $A, B$ của $(C)$ (với $x_A < x_B$). Hai điểm này nằm cùng phía hay khác phía đối với trục tung?\n\t\\item Viết phương trình đường thẳng $AB$ và chứng minh $A, B$ đối xứng nhau qua đường thẳng $\\Delta\\colon x + 2y + 4 = 0$.\n\\end{enumerate}\n\\loigiai{\n\t\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\\item $y' = \\dfrac{(2x + 3)(x + 2) - (x^2 + 3x + 3)}{(x + 2)^2} = \\dfrac{x^2 + 4x + 3}{(x + 2)^2}$.\n\t\t\\item $y' = 0 \\Leftrightarrow x = -3$ hoặc $x = -1$. Suy ra $A(-3; -3)$ (cực đại), $B(-1; 1)$ (cực tiểu).\\\\\n\t\tCả hai điểm có hoành độ âm nên nằm cùng phía đối với trục tung.\\\\\n\t\tBảng biến thiên:\n\t\t\\begin{center}\n\t\t\t\\begin{tikzpicture}\n\t\t\t\t\\tkzTabInit[lgt=1.3,espcl=2.0]\n\t\t\t\t{$x$/0.8, $y'$/0.8, $y$/2.0}\n\t\t\t\t{$-\\infty$, $-3$, $-2$, $-1$, $+\\infty$}\n\t\t\t\t\\tkzTabLine{,+,0,-,d,-,0,+,}\n\t\t\t\t\\tkzTabVar{-/ $-\\infty$, +/ $-3$, -D+/ $-\\infty$ / $+\\infty$, -/ $1$, +/ $+\\infty$}\n\t\t\t\\end{tikzpicture}\n\t\t\\end{center}\n\t\t\\item Đường thẳng $AB$ có hệ số góc $\\dfrac{1 - (-3)}{-1 - (-3)} = 2$ nên có phương trình $y = 2x + 3$.\\\\\n\t\tTrung điểm $I(-2; -1)$ của $AB$ thỏa $-2 + 2\\cdot(-1) + 4 = 0$ nên $I \\in \\Delta$.\\\\\n\t\tVectơ $\\overrightarrow{AB} = (2; 4)$ cùng phương với vectơ pháp tuyến $(1; 2)$ của $\\Delta$ nên $AB \\perp \\Delta$.\\\\\n\t\tVậy $A, B$ đối xứng nhau qua $\\Delta$.\n\t\\end{enumerate}\n}\n\\end{ex}"
    },
    {
      "uid": "bad82e44ac",
      "id6": "2D1H1-1",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "1",
      "lessonName": "Bài 1. Tính đơn điệu và cực trị của hàm số",
      "level": "H",
      "form": "1",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 2",
      "figures": [],
      "stem": "Cho hàm số $y = x^4 - 6x^2 + 8x + 1$.\n\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\\item Tính $y'$ và phân tích thành nhân tử.\n\t\\item Tìm điểm cực trị của hàm số. Vì sao $x = 1$ không phải điểm cực trị?\n\t\\item Tìm $m$ để phương trình $x^4 - 6x^2 + 8x + 1 = m$ có đúng hai nghiệm phân biệt.\n\\end{enumerate}",
      "options": [],
      "answer": "",
      "solution": "\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\\item $y' = 4x^3 - 12x + 8 = 4(x^3 - 3x + 2) = 4(x - 1)^2(x + 2)$.\n\t\t\\item $y' = 0 \\Leftrightarrow x = -2$ hoặc $x = 1$.\\\\\n\t\tVì $(x - 1)^2 \\ge 0$ nên dấu của $y'$ là dấu của $x + 2$: $y'$ đổi dấu từ $-$ sang $+$ qua $x = -2$, không đổi dấu qua $x = 1$.\\\\\n\t\tHàm số đạt cực tiểu tại $x = -2$, $y_{\\text{CT}} = -23$; $x = 1$ không là điểm cực trị.\\\\\n\t\tBảng biến thiên:\n\t\t\\begin{center}\n\t\t\t\\begin{tikzpicture}\n\t\t\t\t\\tkzTabInit[lgt=1.3,espcl=2.2]\n\t\t\t\t{$x$/0.8, $y'$/0.8, $y$/2.0}\n\t\t\t\t{$-\\infty$, $-2$, $1$, $+\\infty$}\n\t\t\t\t\\tkzTabLine{,-,0,+,0,+,}\n\t\t\t\t\\tkzTabVar{+/ $+\\infty$, -/ $-23$, R/, +/ $+\\infty$}\n\t\t\t\t\\tkzTabIma{2}{4}{3}{$4$}\n\t\t\t\\end{tikzpicture}\n\t\t\\end{center}\n\t\t\\item Hàm số nghịch biến trên $(-\\infty; -2)$, đồng biến trên $(-2; +\\infty)$, giá trị nhỏ nhất bằng $-23$, và $y \\to +\\infty$ khi $x \\to \\pm\\infty$.\\\\\n\t\tĐường thẳng $y = m$ cắt đồ thị tại đúng hai điểm khi $m > -23$.\n\t\\end{enumerate}",
      "rawLatex": "\\begin{ex}%[2D1H1-1][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 2]\nCho hàm số $y = x^4 - 6x^2 + 8x + 1$.\n\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\\item Tính $y'$ và phân tích thành nhân tử.\n\t\\item Tìm điểm cực trị của hàm số. Vì sao $x = 1$ không phải điểm cực trị?\n\t\\item Tìm $m$ để phương trình $x^4 - 6x^2 + 8x + 1 = m$ có đúng hai nghiệm phân biệt.\n\\end{enumerate}\n\\loigiai{\n\t\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\\item $y' = 4x^3 - 12x + 8 = 4(x^3 - 3x + 2) = 4(x - 1)^2(x + 2)$.\n\t\t\\item $y' = 0 \\Leftrightarrow x = -2$ hoặc $x = 1$.\\\\\n\t\tVì $(x - 1)^2 \\ge 0$ nên dấu của $y'$ là dấu của $x + 2$: $y'$ đổi dấu từ $-$ sang $+$ qua $x = -2$, không đổi dấu qua $x = 1$.\\\\\n\t\tHàm số đạt cực tiểu tại $x = -2$, $y_{\\text{CT}} = -23$; $x = 1$ không là điểm cực trị.\\\\\n\t\tBảng biến thiên:\n\t\t\\begin{center}\n\t\t\t\\begin{tikzpicture}\n\t\t\t\t\\tkzTabInit[lgt=1.3,espcl=2.2]\n\t\t\t\t{$x$/0.8, $y'$/0.8, $y$/2.0}\n\t\t\t\t{$-\\infty$, $-2$, $1$, $+\\infty$}\n\t\t\t\t\\tkzTabLine{,-,0,+,0,+,}\n\t\t\t\t\\tkzTabVar{+/ $+\\infty$, -/ $-23$, R/, +/ $+\\infty$}\n\t\t\t\t\\tkzTabIma{2}{4}{3}{$4$}\n\t\t\t\\end{tikzpicture}\n\t\t\\end{center}\n\t\t\\item Hàm số nghịch biến trên $(-\\infty; -2)$, đồng biến trên $(-2; +\\infty)$, giá trị nhỏ nhất bằng $-23$, và $y \\to +\\infty$ khi $x \\to \\pm\\infty$.\\\\\n\t\tĐường thẳng $y = m$ cắt đồ thị tại đúng hai điểm khi $m > -23$.\n\t\\end{enumerate}\n}\n\\end{ex}"
    },
    {
      "uid": "c7c5dda9e9",
      "id6": "2D1N2-1",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "2",
      "lessonName": "Bài 2. Giá trị lớn nhất và giá trị nhỏ nhất của hàm số",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 3",
      "figures": [],
      "stem": "Cho hàm số $y = x^3 - 12x + 6$. Giá trị lớn nhất của hàm số trên đoạn $[-3;3]$ là",
      "options": [
        {
          "label": "A",
          "text": "$17$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$6$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$15$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$22$",
          "isTrue": true
        }
      ],
      "answer": "D",
      "solution": "Đặt $f(x) = x^3 - 12x + 6$, ta có $f'(x) = 3x^2 - 12$.\\\\\n\t\t$f'(x) = 0 \\Leftrightarrow 3x^2 - 12 = 0 \\Leftrightarrow x = -2$ hoặc $x = 2$.\\\\\n\t\tBảng biến thiên:\n\t\t\\begin{center}\n\t\t\t\\begin{tikzpicture}\n\t\t\t\t\\tkzTabInit[nocadre=false, lgt=1.2, espcl=2.2, deltacl=0.5]\n\t\t\t\t{$x$/0.7, $f'(x)$/0.7, $f(x)$/2}\n\t\t\t\t{$-3$, $-2$, $2$, $3$}\n\t\t\t\t\\tkzTabLine{,+,0,-,0,+,}\n\t\t\t\t\\tkzTabVar{-/$15$, +/$22$, -/$-10$, +/$-3$}\n\t\t\t\\end{tikzpicture}\n\t\t\\end{center}\n\t\tTa có $f(-3) = 15$, $f(-2) = 22$, $f(2) = -10$, $f(3) = -3$ nên $\\max\\limits_{x\\in[-3;3]} f(x) = f(-2) = 22$.",
      "rawLatex": "\\begin{ex}%[2D1N2-1][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 3]\n\tCho hàm số $y = x^3 - 12x + 6$. Giá trị lớn nhất của hàm số trên đoạn $[-3;3]$ là\n\t\\choice\n\t{$17$}\n\t{$6$}\n\t{$15$}\n\t{\\True $22$}\n\t\\loigiai{\n\t\tĐặt $f(x) = x^3 - 12x + 6$, ta có $f'(x) = 3x^2 - 12$.\\\\\n\t\t$f'(x) = 0 \\Leftrightarrow 3x^2 - 12 = 0 \\Leftrightarrow x = -2$ hoặc $x = 2$.\\\\\n\t\tBảng biến thiên:\n\t\t\\begin{center}\n\t\t\t\\begin{tikzpicture}\n\t\t\t\t\\tkzTabInit[nocadre=false, lgt=1.2, espcl=2.2, deltacl=0.5]\n\t\t\t\t{$x$/0.7, $f'(x)$/0.7, $f(x)$/2}\n\t\t\t\t{$-3$, $-2$, $2$, $3$}\n\t\t\t\t\\tkzTabLine{,+,0,-,0,+,}\n\t\t\t\t\\tkzTabVar{-/$15$, +/$22$, -/$-10$, +/$-3$}\n\t\t\t\\end{tikzpicture}\n\t\t\\end{center}\n\t\tTa có $f(-3) = 15$, $f(-2) = 22$, $f(2) = -10$, $f(3) = -3$ nên $\\max\\limits_{x\\in[-3;3]} f(x) = f(-2) = 22$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "68962094db",
      "id6": "2D1N2-2",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "2",
      "lessonName": "Bài 2. Giá trị lớn nhất và giá trị nhỏ nhất của hàm số",
      "level": "N",
      "form": "2",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 3",
      "figures": [
        "figures/fig_b3bb8a9e3a4b.svg"
      ],
      "stem": "Cho hàm số $f(x)$ liên tục trên đoạn $[-1;3]$ và có đồ thị như hình vẽ bên. Gọi $M$ và $m$ lần lượt là giá trị lớn nhất và nhỏ nhất của hàm số đã cho trên $[-1;3]$. Giá trị của $M - m$ bằng",
      "options": [
        {
          "label": "A",
          "text": "$1$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$3$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$-4$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$5$",
          "isTrue": true
        }
      ],
      "answer": "D",
      "solution": "Theo đồ thị trên đoạn $[-1;3]$ ta có $M = 3$, $m = -2$ suy ra $M - m = 3 - (-2) = 5$.",
      "rawLatex": "\\begin{ex}%[2D1N2-2][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 3]\n\t\\immini{\n\t\tCho hàm số $f(x)$ liên tục trên đoạn $[-1;3]$ và có đồ thị như hình vẽ bên. Gọi $M$ và $m$ lần lượt là giá trị lớn nhất và nhỏ nhất của hàm số đã cho trên $[-1;3]$. Giá trị của $M - m$ bằng\n\t}{\n\t\t\\begin{tikzpicture}[scale=0.68, >=stealth, font=\\footnotesize]\n\t\t\t\\draw[->] (-1.9,0) -- (3.9,0) node[below]{$x$};\n\t\t\t\\draw[->] (0,-2.8) -- (0,3.8) node[left]{$y$};\n\t\t\t\\node[below right] at (0,0) {$O$};\n\t\t\t\\draw[dashed] (-1,0) node[below]{$-1$} -- (-1,1) -- (0,1) node[right]{$1$};\n\t\t\t\\draw[dashed] (2,0) node[above]{$2$} -- (2,-2) -- (0,-2);\n\t\t\t\\node[left] at (0,-2) {$-2$};\n\t\t\t\\draw[dashed] (3,0) node[below]{$3$} -- (3,3) -- (0,3) node[left]{$3$};\n\t\t\t\\node[above left] at (0,2) {$2$};\n\t\t\t\\draw[thick, smooth] plot coordinates {(-1,1) (-0.5,1.75) (0,2) (0.7,1.4) (1.2,0) (2,-2)};\n\t\t\t\\draw[thick] (2,-2) -- (3,3);\n\t\t\t\\node[right] at (3,2.7) {$y=f(x)$};\n\t\t\\end{tikzpicture}\n\t}\n\t\\choice\n\t{$1$}\n\t{$3$}\n\t{$-4$}\n\t{\\True $5$}\n\t\\loigiai{\n\t\tTheo đồ thị trên đoạn $[-1;3]$ ta có $M = 3$, $m = -2$ suy ra $M - m = 3 - (-2) = 5$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "51bcaed4fe",
      "id6": "2D1N2-1",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "2",
      "lessonName": "Bài 2. Giá trị lớn nhất và giá trị nhỏ nhất của hàm số",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 3",
      "figures": [],
      "stem": "Giá trị nhỏ nhất của hàm số $y = x^2 - 2x + 3$ trên đoạn $[2;4]$ là",
      "options": [
        {
          "label": "A",
          "text": "$-1$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$2$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$3$",
          "isTrue": true
        },
        {
          "label": "D",
          "text": "$1$",
          "isTrue": false
        }
      ],
      "answer": "C",
      "solution": "Ta có $y' = 2x - 2 > 0$, $\\forall x \\in [2;4]$.\\\\\n\t\tBảng biến thiên:\n\t\t\\begin{center}\n\t\t\t\\begin{tikzpicture}\n\t\t\t\t\\tkzTabInit[nocadre=false, lgt=1.1, espcl=3.0, deltacl=0.5]\n\t\t\t\t{$x$/0.7, $y'$/0.7, $y$/1.9}\n\t\t\t\t{$2$, $4$}\n\t\t\t\t\\tkzTabLine{,+,}\n\t\t\t\t\\tkzTabVar{-/$3$, +/$11$}\n\t\t\t\\end{tikzpicture}\n\t\t\\end{center}\n\t\tSuy ra hàm số đồng biến trên $[2;4]$, vậy giá trị nhỏ nhất của hàm số trên đoạn $[2;4]$ là $y(2) = 3$.",
      "rawLatex": "\\begin{ex}%[2D1N2-1][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 3]\n\tGiá trị nhỏ nhất của hàm số $y = x^2 - 2x + 3$ trên đoạn $[2;4]$ là\n\t\\choice\n\t{$-1$}\n\t{$2$}\n\t{\\True $3$}\n\t{$1$}\n\t\\loigiai{\n\t\tTa có $y' = 2x - 2 > 0$, $\\forall x \\in [2;4]$.\\\\\n\t\tBảng biến thiên:\n\t\t\\begin{center}\n\t\t\t\\begin{tikzpicture}\n\t\t\t\t\\tkzTabInit[nocadre=false, lgt=1.1, espcl=3.0, deltacl=0.5]\n\t\t\t\t{$x$/0.7, $y'$/0.7, $y$/1.9}\n\t\t\t\t{$2$, $4$}\n\t\t\t\t\\tkzTabLine{,+,}\n\t\t\t\t\\tkzTabVar{-/$3$, +/$11$}\n\t\t\t\\end{tikzpicture}\n\t\t\\end{center}\n\t\tSuy ra hàm số đồng biến trên $[2;4]$, vậy giá trị nhỏ nhất của hàm số trên đoạn $[2;4]$ là $y(2) = 3$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "8bc025dae5",
      "id6": "2D1N2-2",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "2",
      "lessonName": "Bài 2. Giá trị lớn nhất và giá trị nhỏ nhất của hàm số",
      "level": "N",
      "form": "2",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 3",
      "figures": [
        "figures/fig_c1395579906d.svg"
      ],
      "stem": "Cho hàm số $y = f(x)$ liên tục và có bảng biến thiên trên đoạn $[-1;3]$ như sau. Khẳng định nào sau đây là đúng?",
      "options": [
        {
          "label": "A",
          "text": "$\\max\\limits_{[-1;3]} f(x) = f(0)$",
          "isTrue": true
        },
        {
          "label": "B",
          "text": "$\\max\\limits_{[-1;3]} f(x) = f(2)$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$\\max\\limits_{[-1;3]} f(x) = f(-1)$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$\\max\\limits_{[-1;3]} f(x) = f(3)$",
          "isTrue": false
        }
      ],
      "answer": "A",
      "solution": "Dựa vào bảng biến thiên của hàm số $y = f(x)$, ta có $\\max\\limits_{[-1;3]} f(x) = 5 = f(0)$.",
      "rawLatex": "\\begin{ex}%[2D1N2-2][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 3]\n\tCho hàm số $y = f(x)$ liên tục và có bảng biến thiên trên đoạn $[-1;3]$ như sau. Khẳng định nào sau đây là đúng?\n\t\\begin{center}\n\t\t\\begin{tikzpicture}\n\t\t\t\\tkzTabInit[nocadre=false, lgt=1.1, espcl=2.2, deltacl=0.5]\n\t\t\t{$x$/0.7, $y'$/0.7, $y$/2}\n\t\t\t{$-1$, $0$, $2$, $3$}\n\t\t\t\\tkzTabLine{,+,0,-,0,+,}\n\t\t\t\\tkzTabVar{-/$0$, +/$5$, -/$1$, +/$4$}\n\t\t\\end{tikzpicture}\n\t\\end{center}\n\t\\choice\n\t{\\True $\\max\\limits_{[-1;3]} f(x) = f(0)$}\n\t{$\\max\\limits_{[-1;3]} f(x) = f(2)$}\n\t{$\\max\\limits_{[-1;3]} f(x) = f(-1)$}\n\t{$\\max\\limits_{[-1;3]} f(x) = f(3)$}\n\t\\loigiai{\n\t\tDựa vào bảng biến thiên của hàm số $y = f(x)$, ta có $\\max\\limits_{[-1;3]} f(x) = 5 = f(0)$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "a406166805",
      "id6": "2D1H2-1",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "2",
      "lessonName": "Bài 2. Giá trị lớn nhất và giá trị nhỏ nhất của hàm số",
      "level": "H",
      "form": "1",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 3",
      "figures": [],
      "stem": "Giá trị nhỏ nhất của hàm số $y = x + \\dfrac{9}{x}$ trên đoạn $[2;4]$ là",
      "options": [
        {
          "label": "A",
          "text": "$\\min\\limits_{[2;4]} y = 6$",
          "isTrue": true
        },
        {
          "label": "B",
          "text": "$\\min\\limits_{[2;4]} y = \\dfrac{25}{4}$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$\\min\\limits_{[2;4]} y = \\dfrac{13}{2}$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$\\min\\limits_{[2;4]} y = -6$",
          "isTrue": false
        }
      ],
      "answer": "A",
      "solution": "Xét hàm số $y = x + \\dfrac{9}{x}$ trên đoạn $[2;4]$.\\\\\n\t\tTa có $y' = 1 - \\dfrac{9}{x^2}$.\\\\\n\t\t$y' = 0 \\Leftrightarrow x^2 = 9 \\Leftrightarrow x = \\pm 3$. Vì $x \\in [2;4]$ nên $x = 3$.\\\\\n\t\tBảng biến thiên:\n\t\t\\begin{center}\n\t\t\t\\begin{tikzpicture}\n\t\t\t\t\\tkzTabInit[nocadre=false, lgt=1.1, espcl=2.4, deltacl=0.5]\n\t\t\t\t{$x$/0.7, $y'$/0.7, $y$/2.1}\n\t\t\t\t{$2$, $3$, $4$}\n\t\t\t\t\\tkzTabLine{,-,0,+,}\n\t\t\t\t\\tkzTabVar{+/$\\dfrac{13}{2}$, -/$6$, +/$\\dfrac{25}{4}$}\n\t\t\t\\end{tikzpicture}\n\t\t\\end{center}\n\t\tTa có $y(2) = 2 + \\dfrac{9}{2} = 6{,}5$; $y(3) = 3 + \\dfrac{9}{3} = 6$; $y(4) = 4 + \\dfrac{9}{4} = 6{,}25$.\\\\\n\t\tVậy giá trị nhỏ nhất của hàm số trên đoạn $[2;4]$ là $6$.",
      "rawLatex": "\\begin{ex}%[2D1H2-1][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 3]\n\tGiá trị nhỏ nhất của hàm số $y = x + \\dfrac{9}{x}$ trên đoạn $[2;4]$ là\n\t\\choice\n\t{\\True $\\min\\limits_{[2;4]} y = 6$}\n\t{$\\min\\limits_{[2;4]} y = \\dfrac{25}{4}$}\n\t{$\\min\\limits_{[2;4]} y = \\dfrac{13}{2}$}\n\t{$\\min\\limits_{[2;4]} y = -6$}\n\t\\loigiai{\n\t\tXét hàm số $y = x + \\dfrac{9}{x}$ trên đoạn $[2;4]$.\\\\\n\t\tTa có $y' = 1 - \\dfrac{9}{x^2}$.\\\\\n\t\t$y' = 0 \\Leftrightarrow x^2 = 9 \\Leftrightarrow x = \\pm 3$. Vì $x \\in [2;4]$ nên $x = 3$.\\\\\n\t\tBảng biến thiên:\n\t\t\\begin{center}\n\t\t\t\\begin{tikzpicture}\n\t\t\t\t\\tkzTabInit[nocadre=false, lgt=1.1, espcl=2.4, deltacl=0.5]\n\t\t\t\t{$x$/0.7, $y'$/0.7, $y$/2.1}\n\t\t\t\t{$2$, $3$, $4$}\n\t\t\t\t\\tkzTabLine{,-,0,+,}\n\t\t\t\t\\tkzTabVar{+/$\\dfrac{13}{2}$, -/$6$, +/$\\dfrac{25}{4}$}\n\t\t\t\\end{tikzpicture}\n\t\t\\end{center}\n\t\tTa có $y(2) = 2 + \\dfrac{9}{2} = 6{,}5$; $y(3) = 3 + \\dfrac{9}{3} = 6$; $y(4) = 4 + \\dfrac{9}{4} = 6{,}25$.\\\\\n\t\tVậy giá trị nhỏ nhất của hàm số trên đoạn $[2;4]$ là $6$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "e86255a0ca",
      "id6": "2D1N2-1",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "2",
      "lessonName": "Bài 2. Giá trị lớn nhất và giá trị nhỏ nhất của hàm số",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 3",
      "figures": [],
      "stem": "Giá trị nhỏ nhất của hàm số $y = \\dfrac{2x-1}{x+1}$ trên đoạn $[1;2]$ là",
      "options": [
        {
          "label": "A",
          "text": "$-1$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$\\dfrac{1}{2}$",
          "isTrue": true
        },
        {
          "label": "C",
          "text": "$1$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$-\\dfrac{1}{2}$",
          "isTrue": false
        }
      ],
      "answer": "B",
      "solution": "Tập xác định $D = \\mathbb{R} \\setminus \\{-1\\}$.\\\\\n\t\tTa có $y' = \\dfrac{3}{(x+1)^2} > 0$, $\\forall x \\in [1;2]$. Suy ra hàm số $y = f(x)$ đồng biến trên $[1;2]$.\\\\\n\t\tBảng biến thiên:\n\t\t\\begin{center}\n\t\t\t\\begin{tikzpicture}\n\t\t\t\t\\tkzTabInit[nocadre=false, lgt=1.1, espcl=3.0, deltacl=0.5]\n\t\t\t\t{$x$/0.7, $y'$/0.7, $y$/2}\n\t\t\t\t{$1$, $2$}\n\t\t\t\t\\tkzTabLine{,+,}\n\t\t\t\t\\tkzTabVar{-/$\\dfrac{1}{2}$, +/$1$}\n\t\t\t\\end{tikzpicture}\n\t\t\\end{center}\n\t\tVậy $\\min\\limits_{x\\in[1;2]} f(x) = f(1) = \\dfrac{1}{2}$.",
      "rawLatex": "\\begin{ex}%[2D1N2-1][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 3]\n\tGiá trị nhỏ nhất của hàm số $y = \\dfrac{2x-1}{x+1}$ trên đoạn $[1;2]$ là\n\t\\choice\n\t{$-1$}\n\t{\\True $\\dfrac{1}{2}$}\n\t{$1$}\n\t{$-\\dfrac{1}{2}$}\n\t\\loigiai{\n\t\tTập xác định $D = \\mathbb{R} \\setminus \\{-1\\}$.\\\\\n\t\tTa có $y' = \\dfrac{3}{(x+1)^2} > 0$, $\\forall x \\in [1;2]$. Suy ra hàm số $y = f(x)$ đồng biến trên $[1;2]$.\\\\\n\t\tBảng biến thiên:\n\t\t\\begin{center}\n\t\t\t\\begin{tikzpicture}\n\t\t\t\t\\tkzTabInit[nocadre=false, lgt=1.1, espcl=3.0, deltacl=0.5]\n\t\t\t\t{$x$/0.7, $y'$/0.7, $y$/2}\n\t\t\t\t{$1$, $2$}\n\t\t\t\t\\tkzTabLine{,+,}\n\t\t\t\t\\tkzTabVar{-/$\\dfrac{1}{2}$, +/$1$}\n\t\t\t\\end{tikzpicture}\n\t\t\\end{center}\n\t\tVậy $\\min\\limits_{x\\in[1;2]} f(x) = f(1) = \\dfrac{1}{2}$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "912de51bd9",
      "id6": "2D1N2-2",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "2",
      "lessonName": "Bài 2. Giá trị lớn nhất và giá trị nhỏ nhất của hàm số",
      "level": "N",
      "form": "2",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 3",
      "figures": [
        "figures/fig_8f579bdb5123.svg"
      ],
      "stem": "Cho hàm số $y = f(x)$ xác định, liên tục trên $\\left[-1;\\dfrac{5}{2}\\right]$ và có đồ thị là đường cong như hình vẽ bên. Giá trị lớn nhất $M$ và giá trị nhỏ nhất $m$ của hàm số $f(x)$ trên $\\left[-1;\\dfrac{5}{2}\\right]$ là",
      "options": [
        {
          "label": "A",
          "text": "$M = 4$; $m = 1$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$M = 4$; $m = -1$",
          "isTrue": true
        },
        {
          "label": "C",
          "text": "$M = \\dfrac{7}{2}$; $m = -1$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$M = \\dfrac{7}{2}$; $m = 1$",
          "isTrue": false
        }
      ],
      "answer": "B",
      "solution": "Dựa vào đồ thị hàm số, ta có:\n\t\t\\begin{itemize}\n\t\t\t\\item Giá trị lớn nhất của hàm số trên đoạn $\\left[-1;\\dfrac{5}{2}\\right]$ là $M = 4$.\n\t\t\t\\item Giá trị nhỏ nhất của hàm số trên đoạn $\\left[-1;\\dfrac{5}{2}\\right]$ là $m = -1$.\n\t\t\\end{itemize}",
      "rawLatex": "\\begin{ex}%[2D1N2-2][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 3]\n\t\\immini{\n\t\tCho hàm số $y = f(x)$ xác định, liên tục trên $\\left[-1;\\dfrac{5}{2}\\right]$ và có đồ thị là đường cong như hình vẽ bên. Giá trị lớn nhất $M$ và giá trị nhỏ nhất $m$ của hàm số $f(x)$ trên $\\left[-1;\\dfrac{5}{2}\\right]$ là\n\t}{\n\t\t\\begin{tikzpicture}[xscale=1.0, yscale=0.58, >=stealth, font=\\footnotesize]\n\t\t\t\\draw[->] (-1.6,0) -- (3.6,0) node[below]{$x$};\n\t\t\t\\draw[->] (0,-2.5) -- (0,4.9) node[left]{$y$};\n\t\t\t\\node[below right] at (0.02,-0.02) {$O$};\n\t\t\t\\foreach \\x/\\lab in {-1/{-1}, 1/{1}, 2/{2}, 3/{3}}{\n\t\t\t\t\\draw (\\x,0.12) -- (\\x,-0.12);\n\t\t\t}\n\t\t\t\\node[below] at (-1,-0.12) {$-1$};\n\t\t\t\\node[below left] at (1.05,-0.1) {$1$};\n\t\t\t\\node[below right] at (1.88,-0.1) {$2$};\n\t\t\t\\node[below] at (3,-0.12) {$3$};\n\t\t\t\\draw (2.5,0.12) -- (2.5,-0.12);\n\t\t\t\\node[below] at (2.5,-0.15) {$\\frac{5}{2}$};\n\t\t\t\\foreach \\y in {-2,-1,1,2,4}{\n\t\t\t\t\\draw (0.08,\\y) -- (-0.08,\\y) node[left]{$\\y$};\n\t\t\t}\n\t\t\t\\draw (0.08,3) -- (-0.08,3) node[below left, yshift=2pt]{$3$};\n\t\t\t\\draw[dashed] (0,4) -- (2.5,4) -- (2.5,0);\n\t\t\t\\draw[dashed] (0,-1) -- (1.5,-1);\n\t\t\t\\draw[thick, smooth] plot coordinates {(-1,0) (-0.65,2.35) (-0.25,3.4) (0,3) (0.5,1.5) (1,0) (1.5,-1) (2,0) (2.3,2.0) (2.5,4)};\n\t\t\\end{tikzpicture}\n\t}\n\t\\choice\n\t{$M = 4$; $m = 1$}\n\t{\\True $M = 4$; $m = -1$}\n\t{$M = \\dfrac{7}{2}$; $m = -1$}\n\t{$M = \\dfrac{7}{2}$; $m = 1$}\n\t\\loigiai{\n\t\tDựa vào đồ thị hàm số, ta có:\n\t\t\\begin{itemize}\n\t\t\t\\item Giá trị lớn nhất của hàm số trên đoạn $\\left[-1;\\dfrac{5}{2}\\right]$ là $M = 4$.\n\t\t\t\\item Giá trị nhỏ nhất của hàm số trên đoạn $\\left[-1;\\dfrac{5}{2}\\right]$ là $m = -1$.\n\t\t\\end{itemize}\n\t}\n\\end{ex}"
    },
    {
      "uid": "2f3cc47a4b",
      "id6": "2D1N2-1",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "2",
      "lessonName": "Bài 2. Giá trị lớn nhất và giá trị nhỏ nhất của hàm số",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 3",
      "figures": [],
      "stem": "Giá trị lớn nhất của hàm số $f(x) = \\dfrac{2x-3}{x+1}$ trên đoạn $[0;2]$ là",
      "options": [
        {
          "label": "A",
          "text": "$-3$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$3$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$\\dfrac{1}{3}$",
          "isTrue": true
        },
        {
          "label": "D",
          "text": "$1$",
          "isTrue": false
        }
      ],
      "answer": "C",
      "solution": "Tập xác định $D = \\mathbb{R} \\setminus \\{-1\\}$.\\\\\n\t\tTa có $f'(x) = \\dfrac{5}{(x+1)^2} > 0$, $\\forall x \\neq -1$.\\\\\n\t\tBảng biến thiên:\n\t\t\\begin{center}\n\t\t\t\\begin{tikzpicture}\n\t\t\t\t\\tkzTabInit[nocadre=false, lgt=1.2, espcl=3.0, deltacl=0.5]\n\t\t\t\t{$x$/0.7, $f'(x)$/0.7, $f(x)$/2}\n\t\t\t\t{$0$, $2$}\n\t\t\t\t\\tkzTabLine{,+,}\n\t\t\t\t\\tkzTabVar{-/$-3$, +/$\\dfrac{1}{3}$}\n\t\t\t\\end{tikzpicture}\n\t\t\\end{center}\n\t\tSuy ra hàm số $f(x)$ đồng biến trên đoạn $[0;2]$.\\\\\n\t\tVậy $\\max\\limits_{[0;2]} f(x) = f(2) = \\dfrac{1}{3}$.",
      "rawLatex": "\\begin{ex}%[2D1N2-1][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 3]\n\tGiá trị lớn nhất của hàm số $f(x) = \\dfrac{2x-3}{x+1}$ trên đoạn $[0;2]$ là\n\t\\choice\n\t{$-3$}\n\t{$3$}\n\t{\\True $\\dfrac{1}{3}$}\n\t{$1$}\n\t\\loigiai{\n\t\tTập xác định $D = \\mathbb{R} \\setminus \\{-1\\}$.\\\\\n\t\tTa có $f'(x) = \\dfrac{5}{(x+1)^2} > 0$, $\\forall x \\neq -1$.\\\\\n\t\tBảng biến thiên:\n\t\t\\begin{center}\n\t\t\t\\begin{tikzpicture}\n\t\t\t\t\\tkzTabInit[nocadre=false, lgt=1.2, espcl=3.0, deltacl=0.5]\n\t\t\t\t{$x$/0.7, $f'(x)$/0.7, $f(x)$/2}\n\t\t\t\t{$0$, $2$}\n\t\t\t\t\\tkzTabLine{,+,}\n\t\t\t\t\\tkzTabVar{-/$-3$, +/$\\dfrac{1}{3}$}\n\t\t\t\\end{tikzpicture}\n\t\t\\end{center}\n\t\tSuy ra hàm số $f(x)$ đồng biến trên đoạn $[0;2]$.\\\\\n\t\tVậy $\\max\\limits_{[0;2]} f(x) = f(2) = \\dfrac{1}{3}$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "09aae91ea7",
      "id6": "2D1N2-2",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "2",
      "lessonName": "Bài 2. Giá trị lớn nhất và giá trị nhỏ nhất của hàm số",
      "level": "N",
      "form": "2",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 3",
      "figures": [
        "figures/fig_2a9c50c12409.svg"
      ],
      "stem": "Cho hàm số $y = f(x)$ liên tục trên đoạn $[1;5]$ và có đồ thị như hình vẽ bên. Trên đoạn $[1;5]$, hàm số đã cho đạt giá trị lớn nhất tại điểm",
      "options": [
        {
          "label": "A",
          "text": "$x = 4$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$x = 2$",
          "isTrue": true
        },
        {
          "label": "C",
          "text": "$x = 5$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$x = 1$",
          "isTrue": false
        }
      ],
      "answer": "B",
      "solution": "Dựa vào đồ thị hàm số, trên đoạn $[1;5]$ hàm số đạt giá trị lớn nhất bằng $4$ tại $x = 2$.",
      "rawLatex": "\\begin{ex}%[2D1N2-2][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 3]\n\t\\immini{\n\t\tCho hàm số $y = f(x)$ liên tục trên đoạn $[1;5]$ và có đồ thị như hình vẽ bên. Trên đoạn $[1;5]$, hàm số đã cho đạt giá trị lớn nhất tại điểm\n\t}{\n\t\t\\begin{tikzpicture}[scale=0.68, >=stealth, font=\\footnotesize]\n\t\t\t\\draw[->] (-0.6,0) -- (6.0,0) node[below]{$x$};\n\t\t\t\\draw[->] (0,-0.6) -- (0,4.8) node[left]{$y$};\n\t\t\t\\node[below left] at (0,0) {$O$};\n\t\t\t\\draw[dashed] (1,0) node[below]{$1$} -- (1,3) -- (0,3) node[left]{$3$};\n\t\t\t\\draw[dashed] (2,0) node[below]{$2$} -- (2,4) -- (0,4) node[left]{$4$};\n\t\t\t\\draw[dashed] (5,0) node[below]{$5$} -- (5,2) -- (0,2) node[left]{$2$};\n\t\t\t\\draw[thick, smooth, samples=50, domain=1:4] plot (\\x, {4 - (\\x-2)^2});\n\t\t\t\\draw[thick] (4,0) -- (5,2);\n\t\t\\end{tikzpicture}\n\t}\n\t\\choice\n\t{$x = 4$}\n\t{\\True $x = 2$}\n\t{$x = 5$}\n\t{$x = 1$}\n\t\\loigiai{\n\t\tDựa vào đồ thị hàm số, trên đoạn $[1;5]$ hàm số đạt giá trị lớn nhất bằng $4$ tại $x = 2$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "59d4881f62",
      "id6": "2D1N2-2",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "2",
      "lessonName": "Bài 2. Giá trị lớn nhất và giá trị nhỏ nhất của hàm số",
      "level": "N",
      "form": "2",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 3",
      "figures": [
        "figures/fig_adcefabcb58a.svg"
      ],
      "stem": "Cho hàm số $y = f(x)$ có bảng biến thiên như sau:\n\t\n\t\t\n\t\n\tHàm số đã cho đạt giá trị lớn nhất trên khoảng $(-\\infty;2)$ tại điểm",
      "options": [
        {
          "label": "A",
          "text": "$x = 2$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$x = 11$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$x = 4$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$x = -1$",
          "isTrue": true
        }
      ],
      "answer": "D",
      "solution": "Dựa vào bảng biến thiên ta thấy hàm số đạt giá trị lớn nhất trên khoảng $(-\\infty;2)$ tại điểm $x = -1$.",
      "rawLatex": "\\begin{ex}%[2D1N2-2][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 3]\n\tCho hàm số $y = f(x)$ có bảng biến thiên như sau:\n\t\\begin{center}\n\t\t\\begin{tikzpicture}\n\t\t\t\\tkzTabInit[nocadre=false, lgt=1.1, espcl=2.2, deltacl=0.5]\n\t\t\t{$x$/0.7, $y'$/0.7, $y$/2}\n\t\t\t{$-\\infty$, $-1$, $2$, $+\\infty$}\n\t\t\t\\tkzTabLine{,+,0,-,0,+,}\n\t\t\t\\tkzTabVar{-/$-\\infty$, +/$11$, -/$4$, +/$+\\infty$}\n\t\t\\end{tikzpicture}\n\t\\end{center}\n\tHàm số đã cho đạt giá trị lớn nhất trên khoảng $(-\\infty;2)$ tại điểm\n\t\\choice\n\t{$x = 2$}\n\t{$x = 11$}\n\t{$x = 4$}\n\t{\\True $x = -1$}\n\t\\loigiai{\n\t\tDựa vào bảng biến thiên ta thấy hàm số đạt giá trị lớn nhất trên khoảng $(-\\infty;2)$ tại điểm $x = -1$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "502d6736d9",
      "id6": "2D1H5-3",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "5",
      "lessonName": "Bài 5. Ứng dụng đạo hàm giải quyết vấn đề thực tiễn",
      "level": "H",
      "form": "3",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 3",
      "figures": [],
      "stem": "Một chất điểm chuyển động theo quy luật $s(t) = 6t^2 - t^3$ (trong đó $t$ tính bằng giây và $s(t)$ tính bằng $\\text{m}$). Trong khoảng từ $0$ giây đến $4$ giây vận tốc $v(t)$ của chất điểm đạt giá trị lớn nhất bằng",
      "options": [
        {
          "label": "A",
          "text": "$12\\text{ (m/s)}$",
          "isTrue": true
        },
        {
          "label": "B",
          "text": "$24\\text{ (m/s)}$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$2\\text{ (m/s)}$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$6\\text{ (m/s)}$",
          "isTrue": false
        }
      ],
      "answer": "A",
      "solution": "Ta có $v(t) = s'(t) = 12t - 3t^2$.\\\\\n\t\tXét hàm số $f(t) = 12t - 3t^2$ với $0 \\le t \\le 4$.\\\\\n\t\tTa có $f'(t) = 12 - 6t$. Suy ra $f'(t) = 0 \\Leftrightarrow t = 2 \\in [0;4]$.\\\\\n\t\tBảng biến thiên:\n\t\t\\begin{center}\n\t\t\t\\begin{tikzpicture}\n\t\t\t\t\\tkzTabInit[nocadre=false, lgt=1.2, espcl=2.4, deltacl=0.5]\n\t\t\t\t{$t$/0.7, $f'(t)$/0.7, $f(t)$/2}\n\t\t\t\t{$0$, $2$, $4$}\n\t\t\t\t\\tkzTabLine{,+,0,-,}\n\t\t\t\t\\tkzTabVar{-/$0$, +/$f(2)$, -/$0$}\n\t\t\t\\end{tikzpicture}\n\t\t\\end{center}\n\t\tTừ bảng biến thiên ta có $\\max\\limits_{t\\in[0;4]} f(t) = f(2) = 12$.\\\\\n\t\tVậy trong khoảng từ $0$ giây đến $4$ giây vận tốc $v(t)$ của chất điểm đạt giá trị lớn nhất bằng $12\\text{ (m/s)}$.",
      "rawLatex": "\\begin{ex}%[2D1H5-3][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 3]\n\tMột chất điểm chuyển động theo quy luật $s(t) = 6t^2 - t^3$ (trong đó $t$ tính bằng giây và $s(t)$ tính bằng $\\text{m}$). Trong khoảng từ $0$ giây đến $4$ giây vận tốc $v(t)$ của chất điểm đạt giá trị lớn nhất bằng\n\t\\choice\n\t{\\True $12\\text{ (m/s)}$}\n\t{$24\\text{ (m/s)}$}\n\t{$2\\text{ (m/s)}$}\n\t{$6\\text{ (m/s)}$}\n\t\\loigiai{\n\t\tTa có $v(t) = s'(t) = 12t - 3t^2$.\\\\\n\t\tXét hàm số $f(t) = 12t - 3t^2$ với $0 \\le t \\le 4$.\\\\\n\t\tTa có $f'(t) = 12 - 6t$. Suy ra $f'(t) = 0 \\Leftrightarrow t = 2 \\in [0;4]$.\\\\\n\t\tBảng biến thiên:\n\t\t\\begin{center}\n\t\t\t\\begin{tikzpicture}\n\t\t\t\t\\tkzTabInit[nocadre=false, lgt=1.2, espcl=2.4, deltacl=0.5]\n\t\t\t\t{$t$/0.7, $f'(t)$/0.7, $f(t)$/2}\n\t\t\t\t{$0$, $2$, $4$}\n\t\t\t\t\\tkzTabLine{,+,0,-,}\n\t\t\t\t\\tkzTabVar{-/$0$, +/$f(2)$, -/$0$}\n\t\t\t\\end{tikzpicture}\n\t\t\\end{center}\n\t\tTừ bảng biến thiên ta có $\\max\\limits_{t\\in[0;4]} f(t) = f(2) = 12$.\\\\\n\t\tVậy trong khoảng từ $0$ giây đến $4$ giây vận tốc $v(t)$ của chất điểm đạt giá trị lớn nhất bằng $12\\text{ (m/s)}$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "aa933471a3",
      "id6": "2D1N5-3",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "5",
      "lessonName": "Bài 5. Ứng dụng đạo hàm giải quyết vấn đề thực tiễn",
      "level": "N",
      "form": "3",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 3",
      "figures": [
        "figures/fig_8098d12f9048.svg"
      ],
      "stem": "Một vật chuyển động với vận tốc biểu thị qua biểu thức $v = f(t)$ có bảng biến thiên như hình vẽ (với $t$ là khoảng thời gian tính từ lúc bắt đầu chuyển động). Hỏi trong khoảng thời gian $10$ giây kể từ lúc bắt đầu chuyển động, vật có vận tốc nhỏ nhất khi $t$ bằng bao nhiêu?",
      "options": [
        {
          "label": "A",
          "text": "$0\\text{ (s)}$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$9\\text{ (s)}$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$1\\text{ (s)}$",
          "isTrue": true
        },
        {
          "label": "D",
          "text": "$8\\text{ (s)}$",
          "isTrue": false
        }
      ],
      "answer": "C",
      "solution": "Trong khoảng thời gian $10$ giây kể từ lúc bắt đầu chuyển động, vật có vận tốc nhỏ nhất bằng $8$ khi $t = 1\\text{ (s)}$.",
      "rawLatex": "\\begin{ex}%[2D1N5-3][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 3]\n\tMột vật chuyển động với vận tốc biểu thị qua biểu thức $v = f(t)$ có bảng biến thiên như hình vẽ (với $t$ là khoảng thời gian tính từ lúc bắt đầu chuyển động). Hỏi trong khoảng thời gian $10$ giây kể từ lúc bắt đầu chuyển động, vật có vận tốc nhỏ nhất khi $t$ bằng bao nhiêu?\n\t\\begin{center}\n\t\t\\begin{tikzpicture}\n\t\t\t\\tkzTabInit[nocadre=false, lgt=1.2, espcl=2.6, deltacl=0.5]\n\t\t\t{$t$/0.7, $f'(t)$/0.7, $f(t)$/2}\n\t\t\t{$0$, $1$, $10$}\n\t\t\t\\tkzTabLine{,-,0,+,}\n\t\t\t\\tkzTabVar{+/$9$, -/$8$, +/$89$}\n\t\t\\end{tikzpicture}\n\t\\end{center}\n\t\\choice\n\t{$0\\text{ (s)}$}\n\t{$9\\text{ (s)}$}\n\t{\\True $1\\text{ (s)}$}\n\t{$8\\text{ (s)}$}\n\t\\loigiai{\n\t\tTrong khoảng thời gian $10$ giây kể từ lúc bắt đầu chuyển động, vật có vận tốc nhỏ nhất bằng $8$ khi $t = 1\\text{ (s)}$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "2c09f4b57f",
      "id6": "2D1H2-1",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "2",
      "lessonName": "Bài 2. Giá trị lớn nhất và giá trị nhỏ nhất của hàm số",
      "level": "H",
      "form": "1",
      "qtype": "TF",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 3",
      "figures": [],
      "stem": "Cho hàm số $y = x + \\sqrt{9 - x^2}$ có đồ thị $(C)$.",
      "options": [
        {
          "label": "a",
          "text": "Hàm số có tập xác định $D = [-3;3]$",
          "isTrue": true
        },
        {
          "label": "b",
          "text": "Hàm số có hai điểm cực trị",
          "isTrue": false
        },
        {
          "label": "c",
          "text": "Hàm số đồng biến trên khoảng $(-3;0)$",
          "isTrue": true
        },
        {
          "label": "d",
          "text": "Giá trị lớn nhất của hàm số là $3\\sqrt{2}$",
          "isTrue": true
        }
      ],
      "answer": "ĐSĐĐ",
      "solution": "\\begin{itemchoice}\n\t\t\t\\itemch Đúng. Điều kiện $9 - x^2 \\ge 0 \\Leftrightarrow -3 \\le x \\le 3$. Hàm số có tập xác định $D = [-3;3]$.\n\t\t\t\\itemch Sai. Ta có $y' = 1 - \\dfrac{x}{\\sqrt{9 - x^2}}$ với $x \\in (-3;3)$.\\\\\n\t\t\t$y' = 0 \\Leftrightarrow 1 = \\dfrac{x}{\\sqrt{9-x^2}} \\Leftrightarrow x = \\sqrt{9-x^2} \\Leftrightarrow \\begin{cases} x \\ge 0 \\\\ 9 - 2x^2 = 0 \\end{cases} \\Leftrightarrow x = \\dfrac{3\\sqrt{2}}{2}$.\\\\\n\t\t\tBảng biến thiên:\n\t\t\t\\begin{center}\n\t\t\t\t\\begin{tikzpicture}\n\t\t\t\t\t\\tkzTabInit[nocadre=false, lgt=1.2, espcl=2.5, deltacl=0.5]\n\t\t\t\t\t{$x$/1.15, $f'(x)$/0.7, $f(x)$/2}\n\t\t\t\t\t{$-3$, $\\dfrac{3\\sqrt{2}}{2}$, $3$}\n\t\t\t\t\t\\tkzTabLine{,+,0,-,}\n\t\t\t\t\t\\tkzTabVar{-/$-3$, +/$3\\sqrt{2}$, -/$3$}\n\t\t\t\t\\end{tikzpicture}\n\t\t\t\\end{center}\n\t\t\tHàm số có $1$ điểm cực trị.\n\t\t\t\\itemch Đúng. Dựa vào bảng biến thiên, hàm số đồng biến trên khoảng $\\left(-3;\\dfrac{3\\sqrt{2}}{2}\\right)$ nên đồng biến trên khoảng $(-3;0)$.\n\t\t\t\\itemch Đúng. Dựa vào bảng biến thiên, giá trị lớn nhất của hàm số là $3\\sqrt{2}$.\n\t\t\\end{itemchoice}",
      "rawLatex": "\\begin{ex}%[2D1H2-1][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 3]\n\tCho hàm số $y = x + \\sqrt{9 - x^2}$ có đồ thị $(C)$.\n\t\\choiceTF\n\t{\\True Hàm số có tập xác định $D = [-3;3]$}\n\t{Hàm số có hai điểm cực trị}\n\t{\\True Hàm số đồng biến trên khoảng $(-3;0)$}\n\t{\\True Giá trị lớn nhất của hàm số là $3\\sqrt{2}$}\n\t\\loigiai{\n\t\t\\begin{itemchoice}\n\t\t\t\\itemch Đúng. Điều kiện $9 - x^2 \\ge 0 \\Leftrightarrow -3 \\le x \\le 3$. Hàm số có tập xác định $D = [-3;3]$.\n\t\t\t\\itemch Sai. Ta có $y' = 1 - \\dfrac{x}{\\sqrt{9 - x^2}}$ với $x \\in (-3;3)$.\\\\\n\t\t\t$y' = 0 \\Leftrightarrow 1 = \\dfrac{x}{\\sqrt{9-x^2}} \\Leftrightarrow x = \\sqrt{9-x^2} \\Leftrightarrow \\begin{cases} x \\ge 0 \\\\ 9 - 2x^2 = 0 \\end{cases} \\Leftrightarrow x = \\dfrac{3\\sqrt{2}}{2}$.\\\\\n\t\t\tBảng biến thiên:\n\t\t\t\\begin{center}\n\t\t\t\t\\begin{tikzpicture}\n\t\t\t\t\t\\tkzTabInit[nocadre=false, lgt=1.2, espcl=2.5, deltacl=0.5]\n\t\t\t\t\t{$x$/1.15, $f'(x)$/0.7, $f(x)$/2}\n\t\t\t\t\t{$-3$, $\\dfrac{3\\sqrt{2}}{2}$, $3$}\n\t\t\t\t\t\\tkzTabLine{,+,0,-,}\n\t\t\t\t\t\\tkzTabVar{-/$-3$, +/$3\\sqrt{2}$, -/$3$}\n\t\t\t\t\\end{tikzpicture}\n\t\t\t\\end{center}\n\t\t\tHàm số có $1$ điểm cực trị.\n\t\t\t\\itemch Đúng. Dựa vào bảng biến thiên, hàm số đồng biến trên khoảng $\\left(-3;\\dfrac{3\\sqrt{2}}{2}\\right)$ nên đồng biến trên khoảng $(-3;0)$.\n\t\t\t\\itemch Đúng. Dựa vào bảng biến thiên, giá trị lớn nhất của hàm số là $3\\sqrt{2}$.\n\t\t\\end{itemchoice}\n\t}\n\\end{ex}"
    },
    {
      "uid": "88c26609f2",
      "id6": "2D1V5-3",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "5",
      "lessonName": "Bài 5. Ứng dụng đạo hàm giải quyết vấn đề thực tiễn",
      "level": "V",
      "form": "3",
      "qtype": "TF",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 3",
      "figures": [],
      "stem": "Để kỷ niệm $70$ năm ngày thành lập trường THPT Việt Đức, các cựu học sinh tổ chức phát hành áo kỷ niệm gây quỹ học bổng. Giả sử doanh số (tính bằng số áo bán được) tuân theo quy luật logistic được mô hình hóa bằng hàm số $f(t) = \\dfrac{7\\,000}{1 + 69\\mathrm{e}^{-t}}$, $t \\ge 0$, trong đó thời gian $t$ được tính theo đơn vị ngày, kể từ thời điểm ngày phát hành đầu tiên (ngày $11/8/2025$).",
      "options": [
        {
          "label": "a",
          "text": "Sau ba ngày kể từ thời điểm ngày phát hành đầu tiên, số áo bán ra vượt quá $2\\,000$ chiếc",
          "isTrue": false
        },
        {
          "label": "b",
          "text": "Tổng số áo được bán ra không vượt quá $7\\,000$ chiếc",
          "isTrue": true
        },
        {
          "label": "c",
          "text": "Ngay tại thời điểm ngày phát hành đầu tiên, số áo được bán ra đã đạt $100$ chiếc",
          "isTrue": true
        },
        {
          "label": "d",
          "text": "Đạo hàm $f'(t)$ sẽ biểu thị tốc độ phát hành. Sau $360$ giờ kể từ thời điểm phát hành đầu tiên thì tốc độ phát hành là lớn nhất",
          "isTrue": false
        }
      ],
      "answer": "SĐĐS",
      "solution": "Ta có $f(t) = \\dfrac{7\\,000}{1 + 69\\mathrm{e}^{-t}}$, $t \\ge 0 \\Rightarrow f'(t) = \\dfrac{483\\,000\\mathrm{e}^{-t}}{(1 + 69\\mathrm{e}^{-t})^2} > 0$, $\\forall t \\ge 0$.\n\t\t\\begin{itemchoice}\n\t\t\t\\itemch Sai. Ta có $f(3) = \\dfrac{7\\,000}{1 + 69\\mathrm{e}^{-3}} \\approx 1\\,578 < 2\\,000$.\n\t\t\t\\itemch Đúng. Vì $f(t)$ đồng biến trên $[0;+\\infty)$ và $\\lim\\limits_{t \\to +\\infty} 69\\mathrm{e}^{-t} = 0$ nên\n\t\t\t\\[\\lim\\limits_{t \\to +\\infty} f(t) = \\dfrac{7\\,000}{1 + \\lim\\limits_{t \\to +\\infty} 69\\mathrm{e}^{-t}} = 7\\,000.\\]\n\t\t\tDo đó tổng số áo bán ra không vượt quá $7\\,000$ chiếc.\n\t\t\t\\itemch Đúng. Ta có $f(0) = \\dfrac{7\\,000}{1 + 69\\mathrm{e}^0} = \\dfrac{7\\,000}{70} = 100$.\n\t\t\t\\itemch Sai. Đặt $g(t) = f'(t) = \\dfrac{483\\,000\\mathrm{e}^{-t}}{(1 + 69\\mathrm{e}^{-t})^2}$.\\\\\n\t\t\tTa có $g'(t) = f''(t) = \\dfrac{483\\,000\\mathrm{e}^{-t}(69\\mathrm{e}^{-t} - 1)}{(1 + 69\\mathrm{e}^{-t})^3}$.\\\\\n\t\t\t$g'(t) = 0 \\Leftrightarrow 69\\mathrm{e}^{-t} = 1 \\Leftrightarrow t = \\ln 69 \\approx 4{,}23\\text{ ngày} \\approx 101{,}6\\text{ giờ}$.\\\\\n\t\t\tBảng biến thiên của $g(t) = f'(t)$:\n\t\t\t\\begin{center}\n\t\t\t\t\\begin{tikzpicture}\n\t\t\t\t\t\\tkzTabInit[nocadre=false, lgt=1.2, espcl=2.5, deltacl=0.5]\n\t\t\t\t\t{$t$/0.7, $g'(t)$/0.7, $g(t)$/2.1}\n\t\t\t\t\t{$0$, $\\ln 69$, $+\\infty$}\n\t\t\t\t\t\\tkzTabLine{,+,0,-,}\n\t\t\t\t\t\\tkzTabVar{-/$\\dfrac{4830}{49}$, +/$1750$, -/$0$}\n\t\t\t\t\\end{tikzpicture}\n\t\t\t\\end{center}\n\t\t\tDo đó $f'(t)$ đạt giá trị lớn nhất tại $t = \\ln 69 \\approx 101{,}6\\text{ giờ}$. Còn $360\\text{ giờ} = 15\\text{ ngày} \\neq \\ln 69$ nên mệnh đề sai.\n\t\t\\end{itemchoice}",
      "rawLatex": "\\begin{ex}%[2D1V5-3][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 3]\n\tĐể kỷ niệm $70$ năm ngày thành lập trường THPT Việt Đức, các cựu học sinh tổ chức phát hành áo kỷ niệm gây quỹ học bổng. Giả sử doanh số (tính bằng số áo bán được) tuân theo quy luật logistic được mô hình hóa bằng hàm số $f(t) = \\dfrac{7\\,000}{1 + 69\\mathrm{e}^{-t}}$, $t \\ge 0$, trong đó thời gian $t$ được tính theo đơn vị ngày, kể từ thời điểm ngày phát hành đầu tiên (ngày $11/8/2025$).\n\t\\choiceTF\n\t{Sau ba ngày kể từ thời điểm ngày phát hành đầu tiên, số áo bán ra vượt quá $2\\,000$ chiếc}\n\t{\\True Tổng số áo được bán ra không vượt quá $7\\,000$ chiếc}\n\t{\\True Ngay tại thời điểm ngày phát hành đầu tiên, số áo được bán ra đã đạt $100$ chiếc}\n\t{Đạo hàm $f'(t)$ sẽ biểu thị tốc độ phát hành. Sau $360$ giờ kể từ thời điểm phát hành đầu tiên thì tốc độ phát hành là lớn nhất}\n\t\\loigiai{\n\t\tTa có $f(t) = \\dfrac{7\\,000}{1 + 69\\mathrm{e}^{-t}}$, $t \\ge 0 \\Rightarrow f'(t) = \\dfrac{483\\,000\\mathrm{e}^{-t}}{(1 + 69\\mathrm{e}^{-t})^2} > 0$, $\\forall t \\ge 0$.\n\t\t\\begin{itemchoice}\n\t\t\t\\itemch Sai. Ta có $f(3) = \\dfrac{7\\,000}{1 + 69\\mathrm{e}^{-3}} \\approx 1\\,578 < 2\\,000$.\n\t\t\t\\itemch Đúng. Vì $f(t)$ đồng biến trên $[0;+\\infty)$ và $\\lim\\limits_{t \\to +\\infty} 69\\mathrm{e}^{-t} = 0$ nên\n\t\t\t\\[\\lim\\limits_{t \\to +\\infty} f(t) = \\dfrac{7\\,000}{1 + \\lim\\limits_{t \\to +\\infty} 69\\mathrm{e}^{-t}} = 7\\,000.\\]\n\t\t\tDo đó tổng số áo bán ra không vượt quá $7\\,000$ chiếc.\n\t\t\t\\itemch Đúng. Ta có $f(0) = \\dfrac{7\\,000}{1 + 69\\mathrm{e}^0} = \\dfrac{7\\,000}{70} = 100$.\n\t\t\t\\itemch Sai. Đặt $g(t) = f'(t) = \\dfrac{483\\,000\\mathrm{e}^{-t}}{(1 + 69\\mathrm{e}^{-t})^2}$.\\\\\n\t\t\tTa có $g'(t) = f''(t) = \\dfrac{483\\,000\\mathrm{e}^{-t}(69\\mathrm{e}^{-t} - 1)}{(1 + 69\\mathrm{e}^{-t})^3}$.\\\\\n\t\t\t$g'(t) = 0 \\Leftrightarrow 69\\mathrm{e}^{-t} = 1 \\Leftrightarrow t = \\ln 69 \\approx 4{,}23\\text{ ngày} \\approx 101{,}6\\text{ giờ}$.\\\\\n\t\t\tBảng biến thiên của $g(t) = f'(t)$:\n\t\t\t\\begin{center}\n\t\t\t\t\\begin{tikzpicture}\n\t\t\t\t\t\\tkzTabInit[nocadre=false, lgt=1.2, espcl=2.5, deltacl=0.5]\n\t\t\t\t\t{$t$/0.7, $g'(t)$/0.7, $g(t)$/2.1}\n\t\t\t\t\t{$0$, $\\ln 69$, $+\\infty$}\n\t\t\t\t\t\\tkzTabLine{,+,0,-,}\n\t\t\t\t\t\\tkzTabVar{-/$\\dfrac{4830}{49}$, +/$1750$, -/$0$}\n\t\t\t\t\\end{tikzpicture}\n\t\t\t\\end{center}\n\t\t\tDo đó $f'(t)$ đạt giá trị lớn nhất tại $t = \\ln 69 \\approx 101{,}6\\text{ giờ}$. Còn $360\\text{ giờ} = 15\\text{ ngày} \\neq \\ln 69$ nên mệnh đề sai.\n\t\t\\end{itemchoice}\n\t}\n\\end{ex}"
    },
    {
      "uid": "9e2a1768ea",
      "id6": "2D1V2-1",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "2",
      "lessonName": "Bài 2. Giá trị lớn nhất và giá trị nhỏ nhất của hàm số",
      "level": "V",
      "form": "1",
      "qtype": "SA",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 3",
      "figures": [],
      "stem": "Cho hàm số $y = f(x) = ax^3 + bx^2 + cx + d$ có đồ thị cắt trục hoành tại ba điểm phân biệt có hoành độ lần lượt là $-1$; $1$; $2$. Biết rằng giá trị nhỏ nhất của hàm số $f(x)$ trên đoạn $\\left[0;\\dfrac{1}{2}\\right]$ bằng $\\dfrac{45}{8}$. Tính tổng $a^2 + b^2 + c^2 + d^2$.",
      "options": [],
      "answer": "250",
      "solution": "Đồ thị hàm số $y = f(x) = ax^3 + bx^2 + cx + d$ cắt trục hoành tại ba điểm phân biệt có hoành độ là $-1$; $1$; $2$ nên $f(x) = a(x+1)(x-1)(x-2)$ ($a \\neq 0$).\\\\\n\t\tKhai triển biểu thức trên, ta có $f(x) = a(x^2-1)(x-2) = a(x^3 - 2x^2 - x + 2)$.\\\\\n\t\tTa có $f'(x) = a(3x^2 - 4x - 1)$.\\\\\n\t\tGiải phương trình $f'(x) = 0 \\Leftrightarrow 3x^2 - 4x - 1 = 0$ (vì $a \\neq 0$).\\\\\n\t\tTa được hai nghiệm $x_1 = \\dfrac{2 - \\sqrt{7}}{3} \\approx -0{,}22$ và $x_2 = \\dfrac{2 + \\sqrt{7}}{3} \\approx 1{,}55$.\\\\\n\t\tCả hai nghiệm này đều không thuộc đoạn $\\left[0;\\dfrac{1}{2}\\right]$. Do đó, giá trị nhỏ nhất của hàm số trên đoạn này đạt được tại một trong hai đầu mút $x = 0$ hoặc $x = \\dfrac{1}{2}$.\\\\\n\t\tTa có $f(0) = 2a$ và $f\\left(\\dfrac{1}{2}\\right) = \\dfrac{9a}{8}$.\n\t\t\\begin{itemize}\n\t\t\t\\item Trường hợp 1: Nếu $a > 0$ thì $2a > \\dfrac{9a}{8}$ nên $\\min\\limits_{\\left[0;\\frac{1}{2}\\right]} f(x) = f\\left(\\dfrac{1}{2}\\right) = \\dfrac{9a}{8} = \\dfrac{45}{8} \\Rightarrow a = 5$ (thỏa mãn $a > 0$).\n\t\t\t\\item Trường hợp 2: Nếu $a < 0$ thì $f(0) = 2a < 0 < \\dfrac{45}{8}$ nên $\\min\\limits_{\\left[0;\\frac{1}{2}\\right]} f(x) < \\dfrac{45}{8}$, vô lí.\n\t\t\\end{itemize}\n\t\tVậy $a = 5$ và $f(x) = 5(x^3 - 2x^2 - x + 2) = 5x^3 - 10x^2 - 5x + 10$, suy ra $b = -10$, $c = -5$, $d = 10$.\\\\\n\t\tDo đó $a^2 + b^2 + c^2 + d^2 = 25 + 100 + 25 + 100 = 250$.",
      "rawLatex": "\\begin{ex}%[2D1V2-1][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 3]\n\tCho hàm số $y = f(x) = ax^3 + bx^2 + cx + d$ có đồ thị cắt trục hoành tại ba điểm phân biệt có hoành độ lần lượt là $-1$; $1$; $2$. Biết rằng giá trị nhỏ nhất của hàm số $f(x)$ trên đoạn $\\left[0;\\dfrac{1}{2}\\right]$ bằng $\\dfrac{45}{8}$. Tính tổng $a^2 + b^2 + c^2 + d^2$.\n\t\\shortans{250}\n\t\\loigiai{\n\t\tĐồ thị hàm số $y = f(x) = ax^3 + bx^2 + cx + d$ cắt trục hoành tại ba điểm phân biệt có hoành độ là $-1$; $1$; $2$ nên $f(x) = a(x+1)(x-1)(x-2)$ ($a \\neq 0$).\\\\\n\t\tKhai triển biểu thức trên, ta có $f(x) = a(x^2-1)(x-2) = a(x^3 - 2x^2 - x + 2)$.\\\\\n\t\tTa có $f'(x) = a(3x^2 - 4x - 1)$.\\\\\n\t\tGiải phương trình $f'(x) = 0 \\Leftrightarrow 3x^2 - 4x - 1 = 0$ (vì $a \\neq 0$).\\\\\n\t\tTa được hai nghiệm $x_1 = \\dfrac{2 - \\sqrt{7}}{3} \\approx -0{,}22$ và $x_2 = \\dfrac{2 + \\sqrt{7}}{3} \\approx 1{,}55$.\\\\\n\t\tCả hai nghiệm này đều không thuộc đoạn $\\left[0;\\dfrac{1}{2}\\right]$. Do đó, giá trị nhỏ nhất của hàm số trên đoạn này đạt được tại một trong hai đầu mút $x = 0$ hoặc $x = \\dfrac{1}{2}$.\\\\\n\t\tTa có $f(0) = 2a$ và $f\\left(\\dfrac{1}{2}\\right) = \\dfrac{9a}{8}$.\n\t\t\\begin{itemize}\n\t\t\t\\item Trường hợp 1: Nếu $a > 0$ thì $2a > \\dfrac{9a}{8}$ nên $\\min\\limits_{\\left[0;\\frac{1}{2}\\right]} f(x) = f\\left(\\dfrac{1}{2}\\right) = \\dfrac{9a}{8} = \\dfrac{45}{8} \\Rightarrow a = 5$ (thỏa mãn $a > 0$).\n\t\t\t\\item Trường hợp 2: Nếu $a < 0$ thì $f(0) = 2a < 0 < \\dfrac{45}{8}$ nên $\\min\\limits_{\\left[0;\\frac{1}{2}\\right]} f(x) < \\dfrac{45}{8}$, vô lí.\n\t\t\\end{itemize}\n\t\tVậy $a = 5$ và $f(x) = 5(x^3 - 2x^2 - x + 2) = 5x^3 - 10x^2 - 5x + 10$, suy ra $b = -10$, $c = -5$, $d = 10$.\\\\\n\t\tDo đó $a^2 + b^2 + c^2 + d^2 = 25 + 100 + 25 + 100 = 250$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "6ba9e88af0",
      "id6": "2D1H2-1",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "2",
      "lessonName": "Bài 2. Giá trị lớn nhất và giá trị nhỏ nhất của hàm số",
      "level": "H",
      "form": "1",
      "qtype": "SA",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 3",
      "figures": [],
      "stem": "Gọi $m$ là giá trị nhỏ nhất của hàm số $y = \\dfrac{x^2 - 2x + 5}{x - 1}$ trên khoảng $(1;+\\infty)$. Giá trị của $m$ bằng bao nhiêu?",
      "options": [],
      "answer": "4",
      "solution": "Xét hàm số $y = \\dfrac{x^2 - 2x + 5}{x - 1}$ trên khoảng $(1;+\\infty)$.\\\\\n\t\tTa có $y' = \\dfrac{x^2 - 2x - 3}{(x-1)^2} \\Rightarrow y' = 0 \\Leftrightarrow x = -1$ (loại) hoặc $x = 3$ (nhận).\\\\\n\t\tBảng biến thiên trên khoảng $(1;+\\infty)$:\n\t\t\\begin{center}\n\t\t\t\\begin{tikzpicture}\n\t\t\t\t\\tkzTabInit[nocadre=false, lgt=1.1, espcl=2.5, deltacl=0.5]\n\t\t\t\t{$x$/0.7, $y'$/0.7, $y$/2}\n\t\t\t\t{$1$, $3$, $+\\infty$}\n\t\t\t\t\\tkzTabLine{d,-,0,+,}\n\t\t\t\t\\tkzTabVar{D+/$+\\infty$, -/$4$, +/$+\\infty$}\n\t\t\t\\end{tikzpicture}\n\t\t\\end{center}\n\t\tSuy ra $m = \\min\\limits_{(1;+\\infty)} y = 4$ khi $x = 3$.",
      "rawLatex": "\\begin{ex}%[2D1H2-1][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 3]\n\tGọi $m$ là giá trị nhỏ nhất của hàm số $y = \\dfrac{x^2 - 2x + 5}{x - 1}$ trên khoảng $(1;+\\infty)$. Giá trị của $m$ bằng bao nhiêu?\n\t\\shortans{4}\n\t\\loigiai{\n\t\tXét hàm số $y = \\dfrac{x^2 - 2x + 5}{x - 1}$ trên khoảng $(1;+\\infty)$.\\\\\n\t\tTa có $y' = \\dfrac{x^2 - 2x - 3}{(x-1)^2} \\Rightarrow y' = 0 \\Leftrightarrow x = -1$ (loại) hoặc $x = 3$ (nhận).\\\\\n\t\tBảng biến thiên trên khoảng $(1;+\\infty)$:\n\t\t\\begin{center}\n\t\t\t\\begin{tikzpicture}\n\t\t\t\t\\tkzTabInit[nocadre=false, lgt=1.1, espcl=2.5, deltacl=0.5]\n\t\t\t\t{$x$/0.7, $y'$/0.7, $y$/2}\n\t\t\t\t{$1$, $3$, $+\\infty$}\n\t\t\t\t\\tkzTabLine{d,-,0,+,}\n\t\t\t\t\\tkzTabVar{D+/$+\\infty$, -/$4$, +/$+\\infty$}\n\t\t\t\\end{tikzpicture}\n\t\t\\end{center}\n\t\tSuy ra $m = \\min\\limits_{(1;+\\infty)} y = 4$ khi $x = 3$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "df5012b471",
      "id6": "2D1C2-3",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "2",
      "lessonName": "Bài 2. Giá trị lớn nhất và giá trị nhỏ nhất của hàm số",
      "level": "C",
      "form": "3",
      "qtype": "SA",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 3",
      "figures": [
        "figures/fig_5bb02dc5f1de.svg"
      ],
      "stem": "Cho hàm số $y = f(x)$ liên tục trên $\\mathbb{R}$ và thoả mãn $f(-2) = m + 1$, $f(1) = m - 2$. Hàm số $y = f'(x)$ có bảng biến thiên như sau:\n\t\n\t\t\n\t\n\tCó tất cả bao nhiêu giá trị nguyên của tham số $m$ thuộc khoảng $(-2024; 2024)$ để bất phương trình $\\dfrac{1}{2}f(x) - \\dfrac{2x+1}{x+3} \\le m$ có nghiệm trên $[-2;1]$?",
      "options": [],
      "answer": "2027",
      "solution": "Ta có $\\dfrac{1}{2}f(x) - \\dfrac{2x+1}{x+3} \\le m$ hay $m \\ge \\dfrac{1}{2}f(x) - \\dfrac{2x+1}{x+3} = g(x)$.\\\\\n\t\tTừ bảng biến thiên của $f'(x)$, ta có $f'(x) \\le 0$, $\\forall x \\in [-2;1]$.\\\\\n\t\tKhi đó $g'(x) = \\dfrac{1}{2}f'(x) - \\dfrac{5}{(x+3)^2} < 0$, $\\forall x \\in [-2;1]$.\\\\\n\t\tDo đó $g(x)$ nghịch biến trên $[-2;1]$.\\\\\n\t\tĐể bất phương trình $g(x) \\le m$ có nghiệm trên $[-2;1]$ thì $m \\ge \\min\\limits_{[-2;1]} g(x) = g(1)$, mà\n\t\t\\[g(1) = \\dfrac{1}{2}f(1) - \\dfrac{3}{4} = \\dfrac{1}{2}(m-2) - \\dfrac{3}{4} = \\dfrac{1}{2}m - \\dfrac{7}{4}.\\]\n\t\tDo đó $m \\ge \\dfrac{1}{2}m - \\dfrac{7}{4} \\Leftrightarrow m \\ge -\\dfrac{7}{2}$.\\\\\n\t\tMà $m \\in \\mathbb{Z}$ và $m \\in (-2024;2024)$ nên $-\\dfrac{7}{2} \\le m < 2024 \\Rightarrow m \\in \\{-3;-2;\\dots;2023\\}$.\\\\\n\t\tVậy có $2023 - (-3) + 1 = 2027$ giá trị nguyên của $m$ thoả mãn yêu cầu bài toán.",
      "rawLatex": "\\begin{ex}%[2D1C2-3][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 3]\n\tCho hàm số $y = f(x)$ liên tục trên $\\mathbb{R}$ và thoả mãn $f(-2) = m + 1$, $f(1) = m - 2$. Hàm số $y = f'(x)$ có bảng biến thiên như sau:\n\t\\begin{center}\n\t\t\\begin{tikzpicture}\n\t\t\t\\tkzTabInit[nocadre=false, lgt=1.2, espcl=2.2, deltacl=0.5]\n\t\t\t{$x$/0.7, $f'(x)$/2}\n\t\t\t{$-\\infty$, $0$, $2$, $+\\infty$}\n\t\t\t\\tkzTabVar{-/$-\\infty$, +/$0$, -/$-2$, +/$+\\infty$}\n\t\t\\end{tikzpicture}\n\t\\end{center}\n\tCó tất cả bao nhiêu giá trị nguyên của tham số $m$ thuộc khoảng $(-2024; 2024)$ để bất phương trình $\\dfrac{1}{2}f(x) - \\dfrac{2x+1}{x+3} \\le m$ có nghiệm trên $[-2;1]$?\n\t\\shortans{2027}\n\t\\loigiai{\n\t\tTa có $\\dfrac{1}{2}f(x) - \\dfrac{2x+1}{x+3} \\le m$ hay $m \\ge \\dfrac{1}{2}f(x) - \\dfrac{2x+1}{x+3} = g(x)$.\\\\\n\t\tTừ bảng biến thiên của $f'(x)$, ta có $f'(x) \\le 0$, $\\forall x \\in [-2;1]$.\\\\\n\t\tKhi đó $g'(x) = \\dfrac{1}{2}f'(x) - \\dfrac{5}{(x+3)^2} < 0$, $\\forall x \\in [-2;1]$.\\\\\n\t\tDo đó $g(x)$ nghịch biến trên $[-2;1]$.\\\\\n\t\tĐể bất phương trình $g(x) \\le m$ có nghiệm trên $[-2;1]$ thì $m \\ge \\min\\limits_{[-2;1]} g(x) = g(1)$, mà\n\t\t\\[g(1) = \\dfrac{1}{2}f(1) - \\dfrac{3}{4} = \\dfrac{1}{2}(m-2) - \\dfrac{3}{4} = \\dfrac{1}{2}m - \\dfrac{7}{4}.\\]\n\t\tDo đó $m \\ge \\dfrac{1}{2}m - \\dfrac{7}{4} \\Leftrightarrow m \\ge -\\dfrac{7}{2}$.\\\\\n\t\tMà $m \\in \\mathbb{Z}$ và $m \\in (-2024;2024)$ nên $-\\dfrac{7}{2} \\le m < 2024 \\Rightarrow m \\in \\{-3;-2;\\dots;2023\\}$.\\\\\n\t\tVậy có $2023 - (-3) + 1 = 2027$ giá trị nguyên của $m$ thoả mãn yêu cầu bài toán.\n\t}\n\\end{ex}"
    },
    {
      "uid": "163828a7bf",
      "id6": "2D1H5-1",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "5",
      "lessonName": "Bài 5. Ứng dụng đạo hàm giải quyết vấn đề thực tiễn",
      "level": "H",
      "form": "1",
      "qtype": "SA",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 3",
      "figures": [],
      "stem": "Một hộ làm nghề dệt vải lụa tơ tằm sản xuất mỗi ngày được $x$ mét vải lụa ($1 \\le x \\le 20$). Tổng chi phí sản xuất $x$ mét vải lụa cho bởi hàm chi phí $C(x) = \\dfrac{23}{36}x^3 + x^2 + 200$ (tính bằng nghìn đồng). Giá của vải lụa tơ tằm là $300$ nghìn đồng/mét và giả sử hộ luôn bán hết số sản phẩm làm ra trong một ngày. Để đạt lợi nhuận tối đa thì mỗi ngày hộ cần sản xuất bao nhiêu mét vải lụa?",
      "options": [],
      "answer": "12",
      "solution": "Lợi nhuận thu được khi sản xuất $x$ mét vải là\n\t\t\\[P(x) = 300x - \\left(\\dfrac{23}{36}x^3 + x^2 + 200\\right) = -\\dfrac{23}{36}x^3 - x^2 + 300x - 200 \\text{ (nghìn đồng)}.\\]\n\t\tSuy ra $P'(x) = -\\dfrac{23}{12}x^2 - 2x + 300$.\\\\\n\t\tTa có $P'(x) = 0 \\Leftrightarrow x = 12$ hoặc $x = -\\dfrac{300}{23}$ (loại).\\\\\n\t\tBảng biến thiên:\n\t\t\\begin{center}\n\t\t\t\\begin{tikzpicture}\n\t\t\t\t\\tkzTabInit[nocadre=false, lgt=1.2, espcl=2.5, deltacl=0.75]\n\t\t\t\t{$x$/0.7, $P'(x)$/0.7, $P(x)$/2}\n\t\t\t\t{$1$, $12$, $20$}\n\t\t\t\t\\tkzTabLine{,+,0,-,}\n\t\t\t\t\\tkzTabVar{-/$P(1)$, +/$P(12)$, -/$P(20)$}\n\t\t\t\\end{tikzpicture}\n\t\t\\end{center}\n\t\tVậy lợi nhuận đạt lớn nhất khi mỗi ngày sản xuất $12$ mét vải.",
      "rawLatex": "\\begin{ex}%[2D1H5-1][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 3]\n\tMột hộ làm nghề dệt vải lụa tơ tằm sản xuất mỗi ngày được $x$ mét vải lụa ($1 \\le x \\le 20$). Tổng chi phí sản xuất $x$ mét vải lụa cho bởi hàm chi phí $C(x) = \\dfrac{23}{36}x^3 + x^2 + 200$ (tính bằng nghìn đồng). Giá của vải lụa tơ tằm là $300$ nghìn đồng/mét và giả sử hộ luôn bán hết số sản phẩm làm ra trong một ngày. Để đạt lợi nhuận tối đa thì mỗi ngày hộ cần sản xuất bao nhiêu mét vải lụa?\n\t\\shortans{12}\n\t\\loigiai{\n\t\tLợi nhuận thu được khi sản xuất $x$ mét vải là\n\t\t\\[P(x) = 300x - \\left(\\dfrac{23}{36}x^3 + x^2 + 200\\right) = -\\dfrac{23}{36}x^3 - x^2 + 300x - 200 \\text{ (nghìn đồng)}.\\]\n\t\tSuy ra $P'(x) = -\\dfrac{23}{12}x^2 - 2x + 300$.\\\\\n\t\tTa có $P'(x) = 0 \\Leftrightarrow x = 12$ hoặc $x = -\\dfrac{300}{23}$ (loại).\\\\\n\t\tBảng biến thiên:\n\t\t\\begin{center}\n\t\t\t\\begin{tikzpicture}\n\t\t\t\t\\tkzTabInit[nocadre=false, lgt=1.2, espcl=2.5, deltacl=0.75]\n\t\t\t\t{$x$/0.7, $P'(x)$/0.7, $P(x)$/2}\n\t\t\t\t{$1$, $12$, $20$}\n\t\t\t\t\\tkzTabLine{,+,0,-,}\n\t\t\t\t\\tkzTabVar{-/$P(1)$, +/$P(12)$, -/$P(20)$}\n\t\t\t\\end{tikzpicture}\n\t\t\\end{center}\n\t\tVậy lợi nhuận đạt lớn nhất khi mỗi ngày sản xuất $12$ mét vải.\n\t}\n\\end{ex}"
    },
    {
      "uid": "267c938754",
      "id6": "2D1H2-1",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "2",
      "lessonName": "Bài 2. Giá trị lớn nhất và giá trị nhỏ nhất của hàm số",
      "level": "H",
      "form": "1",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 3",
      "figures": [],
      "stem": "Cho hàm số $y = \\ln(2x - 1) - x^2$.\n\t\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\\item Tìm tập xác định của hàm số.\n\t\t\\item Tính $y'$ và giải phương trình $y' = 0$.\n\t\t\\item Tìm giá trị lớn nhất của hàm số.\n\t\\end{enumerate}",
      "options": [],
      "answer": "",
      "solution": "\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.6em, itemsep=2pt, topsep=2pt]\n\t\t\t\\item Hàm số xác định khi $2x - 1 > 0 \\Leftrightarrow x > \\dfrac{1}{2}$. Vậy tập xác định là $D = \\left(\\dfrac{1}{2}; +\\infty\\right)$.\n\t\t\t\\item Ta có $y' = \\dfrac{2}{2x-1} - 2x = \\dfrac{-4x^2 + 2x + 2}{2x-1}$.\\\\\n\t\t\t$y' = 0 \\Leftrightarrow -4x^2 + 2x + 2 = 0 \\Leftrightarrow x = 1$ hoặc $x = -\\dfrac{1}{2}$; đối chiếu điều kiện $x > \\dfrac{1}{2}$ chỉ nhận $x = 1$.\n\t\t\t\\item Trên $D$, mẫu $2x - 1 > 0$ và $-4x^2 + 2x + 2 = -2(x-1)(2x+1)$ nên $y' > 0$ trên $\\left(\\dfrac{1}{2}; 1\\right)$, $y' < 0$ trên $(1; +\\infty)$.\\\\\n\t\t\tBảng biến thiên:\n\t\t\t\\begin{center}\n\t\t\t\t\\begin{tikzpicture}\n\t\t\t\t\t\\tkzTabInit[nocadre=false, lgt=1.1, espcl=2.5, deltacl=0.5]\n\t\t\t\t\t{$x$/1.15, $y'$/0.7, $y$/2}\n\t\t\t\t\t{$\\dfrac{1}{2}$, $1$, $+\\infty$}\n\t\t\t\t\t\\tkzTabLine{,+,0,-,}\n\t\t\t\t\t\\tkzTabVar{-/$-\\infty$, +/$-1$, -/$-\\infty$}\n\t\t\t\t\\end{tikzpicture}\n\t\t\t\\end{center}\n\t\t\tVậy giá trị lớn nhất của hàm số là $y(1) = \\ln 1 - 1 = -1$.\n\t\t\\end{enumerate}",
      "rawLatex": "\\begin{ex}%[2D1H2-1][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 3]\n\tCho hàm số $y = \\ln(2x - 1) - x^2$.\n\t\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\\item Tìm tập xác định của hàm số.\n\t\t\\item Tính $y'$ và giải phương trình $y' = 0$.\n\t\t\\item Tìm giá trị lớn nhất của hàm số.\n\t\\end{enumerate}\n\t\\loigiai{\n\t\t\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.6em, itemsep=2pt, topsep=2pt]\n\t\t\t\\item Hàm số xác định khi $2x - 1 > 0 \\Leftrightarrow x > \\dfrac{1}{2}$. Vậy tập xác định là $D = \\left(\\dfrac{1}{2}; +\\infty\\right)$.\n\t\t\t\\item Ta có $y' = \\dfrac{2}{2x-1} - 2x = \\dfrac{-4x^2 + 2x + 2}{2x-1}$.\\\\\n\t\t\t$y' = 0 \\Leftrightarrow -4x^2 + 2x + 2 = 0 \\Leftrightarrow x = 1$ hoặc $x = -\\dfrac{1}{2}$; đối chiếu điều kiện $x > \\dfrac{1}{2}$ chỉ nhận $x = 1$.\n\t\t\t\\item Trên $D$, mẫu $2x - 1 > 0$ và $-4x^2 + 2x + 2 = -2(x-1)(2x+1)$ nên $y' > 0$ trên $\\left(\\dfrac{1}{2}; 1\\right)$, $y' < 0$ trên $(1; +\\infty)$.\\\\\n\t\t\tBảng biến thiên:\n\t\t\t\\begin{center}\n\t\t\t\t\\begin{tikzpicture}\n\t\t\t\t\t\\tkzTabInit[nocadre=false, lgt=1.1, espcl=2.5, deltacl=0.5]\n\t\t\t\t\t{$x$/1.15, $y'$/0.7, $y$/2}\n\t\t\t\t\t{$\\dfrac{1}{2}$, $1$, $+\\infty$}\n\t\t\t\t\t\\tkzTabLine{,+,0,-,}\n\t\t\t\t\t\\tkzTabVar{-/$-\\infty$, +/$-1$, -/$-\\infty$}\n\t\t\t\t\\end{tikzpicture}\n\t\t\t\\end{center}\n\t\t\tVậy giá trị lớn nhất của hàm số là $y(1) = \\ln 1 - 1 = -1$.\n\t\t\\end{enumerate}\n\t}\n\\end{ex}"
    },
    {
      "uid": "576812b9b9",
      "id6": "2D1V5-1",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "5",
      "lessonName": "Bài 5. Ứng dụng đạo hàm giải quyết vấn đề thực tiễn",
      "level": "V",
      "form": "1",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 3",
      "figures": [],
      "stem": "Một villa nghỉ dưỡng thống kê: với giá $3$ triệu đồng/người/ngày, mỗi tháng có $160$ khách, mỗi khách ở $10$ ngày. Cứ tăng giá $500$ nghìn đồng/người/ngày thì mỗi tháng giảm $4$ khách và thời gian lưu trú mỗi khách giảm $2$ ngày; cứ giảm giá $500$ nghìn đồng thì tăng $4$ khách và tăng $2$ ngày. Chi phí cho một ngày lưu trú của mỗi khách là $2$ triệu đồng.\n\t\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\\item Gọi $x$ là số lần tăng giá $500$ nghìn đồng ($x < 0$ ứng với giảm giá). Biểu diễn số khách mỗi tháng, số ngày lưu trú mỗi khách và lợi nhuận mỗi người mỗi ngày theo $x$.\n\t\t\\item Lập hàm lợi nhuận hằng tháng $f(x)$ và tính $f'(x)$.\n\t\t\\item Villa nên áp dụng mức giá bao nhiêu để lợi nhuận hằng tháng lớn nhất (làm tròn đến hàng phần trăm, đơn vị triệu đồng)?\n\t\\end{enumerate}",
      "options": [],
      "answer": "",
      "solution": "\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.6em, itemsep=2pt, topsep=2pt]\n\t\t\t\\item Số khách mỗi tháng là $160 - 4x$; số ngày lưu trú mỗi khách là $10 - 2x$; giá phòng là $3 + 0{,}5x$ (triệu đồng/người/ngày) nên lợi nhuận mỗi người mỗi ngày là $3 + 0{,}5x - 2 = 1 + 0{,}5x$ (triệu đồng).\\\\\n\t\t\tĐiều kiện để các đại lượng dương: $\\begin{cases} 160 - 4x > 0 \\\\ 10 - 2x > 0 \\\\ 1 + 0{,}5x > 0 \\end{cases} \\Leftrightarrow -2 < x < 5$.\n\t\t\t\\item Hàm lợi nhuận hằng tháng là\n\t\t\t\\[f(x) = (160 - 4x)(10 - 2x)(1 + 0{,}5x) = 4x^3 - 172x^2 + 440x + 1\\,600 \\text{ (triệu đồng)}.\\]\n\t\t\tĐạo hàm $f'(x) = 12x^2 - 344x + 440$.\n\t\t\t\\item Ta có $f'(x) = 0 \\Leftrightarrow 3x^2 - 86x + 110 = 0 \\Leftrightarrow x = \\dfrac{43 \\pm \\sqrt{1\\,519}}{3}$.\\\\\n\t\t\tTrên $(-2;5)$ chỉ nhận nghiệm $x_0 = \\dfrac{43 - \\sqrt{1\\,519}}{3} \\approx 1{,}342$.\\\\\n\t\t\tBảng biến thiên:\n\t\t\t\\begin{center}\n\t\t\t\t\\begin{tikzpicture}\n\t\t\t\t\t\\tkzTabInit[nocadre=false, lgt=1.2, espcl=2.5, deltacl=0.5]\n\t\t\t\t\t{$x$/0.7, $f'(x)$/0.7, $f(x)$/2}\n\t\t\t\t\t{$-2$, $x_0$, $5$}\n\t\t\t\t\t\\tkzTabLine{,+,0,-,}\n\t\t\t\t\t\\tkzTabVar{-/$0$, +/$f(x_0)$, -/$0$}\n\t\t\t\t\\end{tikzpicture}\n\t\t\t\\end{center}\n\t\t\tVì $f'(x) > 0$ trên $(-2;x_0)$ và $f'(x) < 0$ trên $(x_0;5)$ nên lợi nhuận đạt lớn nhất tại $x_0$.\\\\\n\t\t\tMức giá cần áp dụng là $3 + 0{,}5x_0 \\approx 3{,}67$ (triệu đồng/người/ngày).\n\t\t\\end{enumerate}",
      "rawLatex": "\\begin{ex}%[2D1V5-1][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 3]\n\tMột villa nghỉ dưỡng thống kê: với giá $3$ triệu đồng/người/ngày, mỗi tháng có $160$ khách, mỗi khách ở $10$ ngày. Cứ tăng giá $500$ nghìn đồng/người/ngày thì mỗi tháng giảm $4$ khách và thời gian lưu trú mỗi khách giảm $2$ ngày; cứ giảm giá $500$ nghìn đồng thì tăng $4$ khách và tăng $2$ ngày. Chi phí cho một ngày lưu trú của mỗi khách là $2$ triệu đồng.\n\t\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\\item Gọi $x$ là số lần tăng giá $500$ nghìn đồng ($x < 0$ ứng với giảm giá). Biểu diễn số khách mỗi tháng, số ngày lưu trú mỗi khách và lợi nhuận mỗi người mỗi ngày theo $x$.\n\t\t\\item Lập hàm lợi nhuận hằng tháng $f(x)$ và tính $f'(x)$.\n\t\t\\item Villa nên áp dụng mức giá bao nhiêu để lợi nhuận hằng tháng lớn nhất (làm tròn đến hàng phần trăm, đơn vị triệu đồng)?\n\t\\end{enumerate}\n\t\\loigiai{\n\t\t\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.6em, itemsep=2pt, topsep=2pt]\n\t\t\t\\item Số khách mỗi tháng là $160 - 4x$; số ngày lưu trú mỗi khách là $10 - 2x$; giá phòng là $3 + 0{,}5x$ (triệu đồng/người/ngày) nên lợi nhuận mỗi người mỗi ngày là $3 + 0{,}5x - 2 = 1 + 0{,}5x$ (triệu đồng).\\\\\n\t\t\tĐiều kiện để các đại lượng dương: $\\begin{cases} 160 - 4x > 0 \\\\ 10 - 2x > 0 \\\\ 1 + 0{,}5x > 0 \\end{cases} \\Leftrightarrow -2 < x < 5$.\n\t\t\t\\item Hàm lợi nhuận hằng tháng là\n\t\t\t\\[f(x) = (160 - 4x)(10 - 2x)(1 + 0{,}5x) = 4x^3 - 172x^2 + 440x + 1\\,600 \\text{ (triệu đồng)}.\\]\n\t\t\tĐạo hàm $f'(x) = 12x^2 - 344x + 440$.\n\t\t\t\\item Ta có $f'(x) = 0 \\Leftrightarrow 3x^2 - 86x + 110 = 0 \\Leftrightarrow x = \\dfrac{43 \\pm \\sqrt{1\\,519}}{3}$.\\\\\n\t\t\tTrên $(-2;5)$ chỉ nhận nghiệm $x_0 = \\dfrac{43 - \\sqrt{1\\,519}}{3} \\approx 1{,}342$.\\\\\n\t\t\tBảng biến thiên:\n\t\t\t\\begin{center}\n\t\t\t\t\\begin{tikzpicture}\n\t\t\t\t\t\\tkzTabInit[nocadre=false, lgt=1.2, espcl=2.5, deltacl=0.5]\n\t\t\t\t\t{$x$/0.7, $f'(x)$/0.7, $f(x)$/2}\n\t\t\t\t\t{$-2$, $x_0$, $5$}\n\t\t\t\t\t\\tkzTabLine{,+,0,-,}\n\t\t\t\t\t\\tkzTabVar{-/$0$, +/$f(x_0)$, -/$0$}\n\t\t\t\t\\end{tikzpicture}\n\t\t\t\\end{center}\n\t\t\tVì $f'(x) > 0$ trên $(-2;x_0)$ và $f'(x) < 0$ trên $(x_0;5)$ nên lợi nhuận đạt lớn nhất tại $x_0$.\\\\\n\t\t\tMức giá cần áp dụng là $3 + 0{,}5x_0 \\approx 3{,}67$ (triệu đồng/người/ngày).\n\t\t\\end{enumerate}\n\t}\n\\end{ex}"
    },
    {
      "uid": "0af1db7c45",
      "id6": "2D1V5-2",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "5",
      "lessonName": "Bài 5. Ứng dụng đạo hàm giải quyết vấn đề thực tiễn",
      "level": "V",
      "form": "2",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 3",
      "figures": [
        "figures/fig_07e7d062f94f.svg"
      ],
      "stem": "Một hành lang giữa hai nhà có hình dạng của một lăng trụ đứng $ABC.A'B'C'$ (xem hình). Hai mặt bên $ABB'A'$ và $ACC'A'$ là hai tấm kính hình chữ nhật dài $20\\text{ m}$ (theo cạnh bên $AA'$), rộng $5\\text{ m}$ (theo cạnh $AB, AC$). Gọi $x\\text{ (m)}$ là độ dài của cạnh $BC$.\n\t\t\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\t\\item Tính thể tích $V$ của hình lăng trụ theo $x$.\n\t\t\t\\item Tìm $x$ sao cho hình lăng trụ có thể tích lớn nhất và tính giá trị lớn nhất đó.\n\t\t\\end{enumerate}",
      "options": [],
      "answer": "",
      "solution": "\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.6em, itemsep=2pt, topsep=2pt]\n\t\t\t\\item Ta có $AB = AC = 5\\text{ m}$, $AA' = 20\\text{ m}$, $BC = x\\text{ m}$ với $0 < x < 10$.\\\\\n\t\t\tGọi $H$ là trung điểm $BC$; tam giác $ABC$ cân tại $A$ nên $AH \\perp BC$.\n\t\t\t\\begin{center}\n\t\t\t\t\\begin{tikzpicture}[scale=0.85, font=\\footnotesize]\n\t\t\t\t\t\\coordinate (C) at (-1.8,0);\n\t\t\t\t\t\\coordinate (B) at (1.8,0);\n\t\t\t\t\t\\coordinate (H) at (0,0);\n\t\t\t\t\t\\coordinate (A) at (0,2.3);\n\t\t\t\t\t\\draw[thick] (C) -- (B) -- (A) -- cycle;\n\t\t\t\t\t\\draw (A) -- (H);\n\t\t\t\t\t\\draw (0,0.28) -| (0.28,0);\n\t\t\t\t\t\\node[above] at (A) {$A$};\n\t\t\t\t\t\\node[below left] at (C) {$C$};\n\t\t\t\t\t\\node[below right] at (B) {$B$};\n\t\t\t\t\t\\node[below] at (H) {$H$};\n\t\t\t\t\t\\node[above left] at (-0.9,1.15) {$5$};\n\t\t\t\t\t\\node[above right] at (0.9,1.15) {$5$};\n\t\t\t\t\t\\node[below] at (-0.9,-0.05) {$\\dfrac{x}{2}$};\n\t\t\t\t\\end{tikzpicture}\n\t\t\t\\end{center}\n\t\t\tTa có $AH = \\sqrt{25 - \\left(\\dfrac{x}{2}\\right)^2} = \\dfrac{1}{2}\\sqrt{100 - x^2}$.\\\\\n\t\t\tDiện tích đáy là $S_{ABC} = \\dfrac{1}{2}BC \\cdot AH = \\dfrac{1}{4}x\\sqrt{100 - x^2}$.\\\\\n\t\t\tThể tích hình lăng trụ là $V = S_{ABC} \\cdot AA' = 5x\\sqrt{100 - x^2}\\text{ (m}^3\\text{)}$, với $0 < x < 10$.\n\t\t\t\\item Xét hàm số $f(x) = 5x\\sqrt{100 - x^2}$ trên khoảng $(0;10)$.\\\\\n\t\t\tTa có $f'(x) = 5\\sqrt{100 - x^2} - \\dfrac{5x^2}{\\sqrt{100 - x^2}} = \\dfrac{500 - 10x^2}{\\sqrt{100 - x^2}}$.\\\\\n\t\t\t$f'(x) = 0 \\Leftrightarrow 500 - 10x^2 = 0 \\Leftrightarrow x = 5\\sqrt{2}$ (vì $x > 0$).\\\\\n\t\t\tTa có $f\\left(5\\sqrt{2}\\right) = 5 \\cdot 5\\sqrt{2} \\cdot 5\\sqrt{2} = 250$ và $\\lim\\limits_{x \\to 0^+} f(x) = \\lim\\limits_{x \\to 10^-} f(x) = 0$.\\\\\n\t\t\tBảng biến thiên:\n\t\t\t\\begin{center}\n\t\t\t\t\\begin{tikzpicture}\n\t\t\t\t\t\\tkzTabInit[nocadre=false, lgt=1.2, espcl=2.5, deltacl=0.5]\n\t\t\t\t\t{$x$/0.7, $f'(x)$/0.7, $f(x)$/2}\n\t\t\t\t\t{$0$, $5\\sqrt{2}$, $10$}\n\t\t\t\t\t\\tkzTabLine{,+,0,-,}\n\t\t\t\t\t\\tkzTabVar{-/$0$, +/$250$, -/$0$}\n\t\t\t\t\\end{tikzpicture}\n\t\t\t\\end{center}\n\t\t\tVậy hình lăng trụ có thể tích lớn nhất bằng $250\\text{ m}^3$ khi $x = 5\\sqrt{2}\\text{ m}$.\n\t\t\\end{enumerate}",
      "rawLatex": "\\begin{ex}%[2D1V5-2][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 3]\n\t\\immini{\n\t\tMột hành lang giữa hai nhà có hình dạng của một lăng trụ đứng $ABC.A'B'C'$ (xem hình). Hai mặt bên $ABB'A'$ và $ACC'A'$ là hai tấm kính hình chữ nhật dài $20\\text{ m}$ (theo cạnh bên $AA'$), rộng $5\\text{ m}$ (theo cạnh $AB, AC$). Gọi $x\\text{ (m)}$ là độ dài của cạnh $BC$.\n\t\t\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\t\\item Tính thể tích $V$ của hình lăng trụ theo $x$.\n\t\t\t\\item Tìm $x$ sao cho hình lăng trụ có thể tích lớn nhất và tính giá trị lớn nhất đó.\n\t\t\\end{enumerate}\n\t}{\n\t\t\\begin{tikzpicture}[scale=0.72, font=\\footnotesize]\n\t\t\t\\coordinate (C) at (0,0);\n\t\t\t\\coordinate (B) at (2.8,0);\n\t\t\t\\coordinate (A) at (1.4,1.9);\n\t\t\t\\coordinate (C1) at (2.6,1.5);\n\t\t\t\\coordinate (B1) at (5.4,1.5);\n\t\t\t\\coordinate (A1) at (4.0,3.4);\n\t\t\t\\draw[dashed] (C) -- (C1) -- (A1) (C1) -- (B1);\n\t\t\t\\draw[thick] (C) -- (B) -- (A) -- cycle;\n\t\t\t\\draw[thick] (A) -- (A1) -- (B1) -- (B);\n\t\t\t\\node[below left] at (C) {$C$};\n\t\t\t\\node[below] at (B) {$B$};\n\t\t\t\\node[above left] at (A) {$A$};\n\t\t\t\\node[below right] at (C1) {$C'$};\n\t\t\t\\node[right] at (B1) {$B'$};\n\t\t\t\\node[above right] at (A1) {$A'$};\n\t\t\\end{tikzpicture}\n\t}\n\t\\loigiai{\n\t\t\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.6em, itemsep=2pt, topsep=2pt]\n\t\t\t\\item Ta có $AB = AC = 5\\text{ m}$, $AA' = 20\\text{ m}$, $BC = x\\text{ m}$ với $0 < x < 10$.\\\\\n\t\t\tGọi $H$ là trung điểm $BC$; tam giác $ABC$ cân tại $A$ nên $AH \\perp BC$.\n\t\t\t\\begin{center}\n\t\t\t\t\\begin{tikzpicture}[scale=0.85, font=\\footnotesize]\n\t\t\t\t\t\\coordinate (C) at (-1.8,0);\n\t\t\t\t\t\\coordinate (B) at (1.8,0);\n\t\t\t\t\t\\coordinate (H) at (0,0);\n\t\t\t\t\t\\coordinate (A) at (0,2.3);\n\t\t\t\t\t\\draw[thick] (C) -- (B) -- (A) -- cycle;\n\t\t\t\t\t\\draw (A) -- (H);\n\t\t\t\t\t\\draw (0,0.28) -| (0.28,0);\n\t\t\t\t\t\\node[above] at (A) {$A$};\n\t\t\t\t\t\\node[below left] at (C) {$C$};\n\t\t\t\t\t\\node[below right] at (B) {$B$};\n\t\t\t\t\t\\node[below] at (H) {$H$};\n\t\t\t\t\t\\node[above left] at (-0.9,1.15) {$5$};\n\t\t\t\t\t\\node[above right] at (0.9,1.15) {$5$};\n\t\t\t\t\t\\node[below] at (-0.9,-0.05) {$\\dfrac{x}{2}$};\n\t\t\t\t\\end{tikzpicture}\n\t\t\t\\end{center}\n\t\t\tTa có $AH = \\sqrt{25 - \\left(\\dfrac{x}{2}\\right)^2} = \\dfrac{1}{2}\\sqrt{100 - x^2}$.\\\\\n\t\t\tDiện tích đáy là $S_{ABC} = \\dfrac{1}{2}BC \\cdot AH = \\dfrac{1}{4}x\\sqrt{100 - x^2}$.\\\\\n\t\t\tThể tích hình lăng trụ là $V = S_{ABC} \\cdot AA' = 5x\\sqrt{100 - x^2}\\text{ (m}^3\\text{)}$, với $0 < x < 10$.\n\t\t\t\\item Xét hàm số $f(x) = 5x\\sqrt{100 - x^2}$ trên khoảng $(0;10)$.\\\\\n\t\t\tTa có $f'(x) = 5\\sqrt{100 - x^2} - \\dfrac{5x^2}{\\sqrt{100 - x^2}} = \\dfrac{500 - 10x^2}{\\sqrt{100 - x^2}}$.\\\\\n\t\t\t$f'(x) = 0 \\Leftrightarrow 500 - 10x^2 = 0 \\Leftrightarrow x = 5\\sqrt{2}$ (vì $x > 0$).\\\\\n\t\t\tTa có $f\\left(5\\sqrt{2}\\right) = 5 \\cdot 5\\sqrt{2} \\cdot 5\\sqrt{2} = 250$ và $\\lim\\limits_{x \\to 0^+} f(x) = \\lim\\limits_{x \\to 10^-} f(x) = 0$.\\\\\n\t\t\tBảng biến thiên:\n\t\t\t\\begin{center}\n\t\t\t\t\\begin{tikzpicture}\n\t\t\t\t\t\\tkzTabInit[nocadre=false, lgt=1.2, espcl=2.5, deltacl=0.5]\n\t\t\t\t\t{$x$/0.7, $f'(x)$/0.7, $f(x)$/2}\n\t\t\t\t\t{$0$, $5\\sqrt{2}$, $10$}\n\t\t\t\t\t\\tkzTabLine{,+,0,-,}\n\t\t\t\t\t\\tkzTabVar{-/$0$, +/$250$, -/$0$}\n\t\t\t\t\\end{tikzpicture}\n\t\t\t\\end{center}\n\t\t\tVậy hình lăng trụ có thể tích lớn nhất bằng $250\\text{ m}^3$ khi $x = 5\\sqrt{2}\\text{ m}$.\n\t\t\\end{enumerate}\n\t}\n\\end{ex}"
    },
    {
      "uid": "10e523d273",
      "id6": "2D1N3-2",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "3",
      "lessonName": "Bài 3. Đường tiệm cận của đồ thị hàm số",
      "level": "N",
      "form": "2",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 4",
      "figures": [
        "figures/fig_89cd95f74972.svg"
      ],
      "stem": "Cho hàm số $y = f(x)$ có bảng biến thiên như sau\n\t\n\t\t\n\t\n\tĐồ thị của hàm số đã cho có mấy đường tiệm cận?",
      "options": [
        {
          "label": "A",
          "text": "$4$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$3$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$1$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$2$",
          "isTrue": true
        }
      ],
      "answer": "D",
      "solution": "Có $\\lim\\limits_{x \\to \\pm\\infty} y = 4$ nên $y = 4$ là đường tiệm cận ngang.\\\\\n\t\tCó $\\lim\\limits_{x \\to 2^+} y = -\\infty$ nên $x = 2$ là đường tiệm cận đứng.\\\\\n\t\tVậy đồ thị của hàm số đã cho có $2$ đường tiệm cận.",
      "rawLatex": "\\begin{ex}%[2D1N3-2][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 4]\n\tCho hàm số $y = f(x)$ có bảng biến thiên như sau\n\t\\begin{center}\n\t\t\\begin{tikzpicture}\n\t\t\t\\tkzTabInit[nocadre=false, lgt=1.2, espcl=2.5, deltacl=0.5]\n\t\t\t{$x$/0.7, $y'$/0.7, $y$/2}\n\t\t\t{$-\\infty$, $2$, $+\\infty$}\n\t\t\t\\tkzTabLine{,+,d,+,}\n\t\t\t\\tkzTabVar{-/$4$, +D-/$+\\infty$/$-\\infty$, +/$4$}\n\t\t\\end{tikzpicture}\n\t\\end{center}\n\tĐồ thị của hàm số đã cho có mấy đường tiệm cận?\n\t\\choice\n\t{$4$}\n\t{$3$}\n\t{$1$}\n\t{\\True $2$}\n\t\\loigiai{\n\t\tCó $\\lim\\limits_{x \\to \\pm\\infty} y = 4$ nên $y = 4$ là đường tiệm cận ngang.\\\\\n\t\tCó $\\lim\\limits_{x \\to 2^+} y = -\\infty$ nên $x = 2$ là đường tiệm cận đứng.\\\\\n\t\tVậy đồ thị của hàm số đã cho có $2$ đường tiệm cận.\n\t}\n\\end{ex}"
    },
    {
      "uid": "da902c4a5c",
      "id6": "2D1N3-1",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "3",
      "lessonName": "Bài 3. Đường tiệm cận của đồ thị hàm số",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 4",
      "figures": [],
      "stem": "Đồ thị hàm số $y = \\dfrac{1 - 3x}{x + 2}$ có các đường tiệm cận đứng và tiệm cận ngang lần lượt là",
      "options": [
        {
          "label": "A",
          "text": "$x = -2$ và $y = 1$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$x = -2$ và $y = -3$",
          "isTrue": true
        },
        {
          "label": "C",
          "text": "$x = -2$ và $y = 3$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$x = 2$ và $y = 1$",
          "isTrue": false
        }
      ],
      "answer": "B",
      "solution": "Ta có $\\lim\\limits_{x \\to +\\infty} \\dfrac{1 - 3x}{x + 2} = \\lim\\limits_{x \\to +\\infty} \\dfrac{\\dfrac{1}{x} - 3}{1 + \\dfrac{2}{x}} = -3$ và $\\lim\\limits_{x \\to -\\infty} \\dfrac{1 - 3x}{x + 2} = \\lim\\limits_{x \\to -\\infty} \\dfrac{\\dfrac{1}{x} - 3}{1 + \\dfrac{2}{x}} = -3$ nên đường thẳng $y = -3$ là tiệm cận ngang của đồ thị hàm số.\\\\\n\t\tTa có $\\lim\\limits_{x \\to -2^-} \\dfrac{1 - 3x}{x + 2} = -\\infty$ và $\\lim\\limits_{x \\to -2^+} \\dfrac{1 - 3x}{x + 2} = +\\infty$ nên đường thẳng $x = -2$ là tiệm cận đứng của đồ thị hàm số.",
      "rawLatex": "\\begin{ex}%[2D1N3-1][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 4]\n\tĐồ thị hàm số $y = \\dfrac{1 - 3x}{x + 2}$ có các đường tiệm cận đứng và tiệm cận ngang lần lượt là\n\t\\choice\n\t{$x = -2$ và $y = 1$}\n\t{\\True $x = -2$ và $y = -3$}\n\t{$x = -2$ và $y = 3$}\n\t{$x = 2$ và $y = 1$}\n\t\\loigiai{\n\t\tTa có $\\lim\\limits_{x \\to +\\infty} \\dfrac{1 - 3x}{x + 2} = \\lim\\limits_{x \\to +\\infty} \\dfrac{\\dfrac{1}{x} - 3}{1 + \\dfrac{2}{x}} = -3$ và $\\lim\\limits_{x \\to -\\infty} \\dfrac{1 - 3x}{x + 2} = \\lim\\limits_{x \\to -\\infty} \\dfrac{\\dfrac{1}{x} - 3}{1 + \\dfrac{2}{x}} = -3$ nên đường thẳng $y = -3$ là tiệm cận ngang của đồ thị hàm số.\\\\\n\t\tTa có $\\lim\\limits_{x \\to -2^-} \\dfrac{1 - 3x}{x + 2} = -\\infty$ và $\\lim\\limits_{x \\to -2^+} \\dfrac{1 - 3x}{x + 2} = +\\infty$ nên đường thẳng $x = -2$ là tiệm cận đứng của đồ thị hàm số.\n\t}\n\\end{ex}"
    },
    {
      "uid": "3d535de210",
      "id6": "2D1N3-1",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "3",
      "lessonName": "Bài 3. Đường tiệm cận của đồ thị hàm số",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 4",
      "figures": [],
      "stem": "Cho hàm số $y = 2x - 3 + \\dfrac{1}{x - 1}$, tiệm cận xiên của đồ thị hàm số có phương trình",
      "options": [
        {
          "label": "A",
          "text": "$y = 2x - 3$",
          "isTrue": true
        },
        {
          "label": "B",
          "text": "$y = 2x + 1$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$x = 1$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$y = 2x$",
          "isTrue": false
        }
      ],
      "answer": "A",
      "solution": "Ta có $\\lim\\limits_{x \\to \\pm\\infty} \\left[y - (2x - 3)\\right] = \\lim\\limits_{x \\to \\pm\\infty} \\left(\\dfrac{1}{x - 1}\\right) = 0$.\\\\\n\t\tDo đó $y = 2x - 3$ là tiệm cận xiên của đồ thị hàm số.",
      "rawLatex": "\\begin{ex}%[2D1N3-1][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 4]\n\tCho hàm số $y = 2x - 3 + \\dfrac{1}{x - 1}$, tiệm cận xiên của đồ thị hàm số có phương trình\n\t\\choice\n\t{\\True $y = 2x - 3$}\n\t{$y = 2x + 1$}\n\t{$x = 1$}\n\t{$y = 2x$}\n\t\\loigiai{\n\t\tTa có $\\lim\\limits_{x \\to \\pm\\infty} \\left[y - (2x - 3)\\right] = \\lim\\limits_{x \\to \\pm\\infty} \\left(\\dfrac{1}{x - 1}\\right) = 0$.\\\\\n\t\tDo đó $y = 2x - 3$ là tiệm cận xiên của đồ thị hàm số.\n\t}\n\\end{ex}"
    },
    {
      "uid": "c2fb59eeed",
      "id6": "2D1N3-1",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "3",
      "lessonName": "Bài 3. Đường tiệm cận của đồ thị hàm số",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 4",
      "figures": [],
      "stem": "Tổng số lượng đường tiệm cận đứng và tiệm cận ngang của đồ thị hàm số $y = \\dfrac{2}{x^2 - x}$ bằng",
      "options": [
        {
          "label": "A",
          "text": "$3$",
          "isTrue": true
        },
        {
          "label": "B",
          "text": "$2$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$1$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$0$",
          "isTrue": false
        }
      ],
      "answer": "A",
      "solution": "Tập xác định: $D = \\mathbb{R} \\setminus \\{0; 1\\}$.\\\\\n\t\tTa có:\\\\\n\t\t$\\lim\\limits_{x \\to -\\infty} y = 0$. Tương tự: $\\lim\\limits_{x \\to +\\infty} y = 0$. Đồ thị hàm số có tiệm cận ngang $y = 0$.\\\\\n\t\t$\\lim\\limits_{x \\to 0^-} y = +\\infty$. Tương tự: $\\lim\\limits_{x \\to 0^+} y = -\\infty$.\\\\\n\t\t$\\lim\\limits_{x \\to 1^-} y = -\\infty$. Tương tự: $\\lim\\limits_{x \\to 1^+} y = +\\infty$.\\\\\n\t\tĐồ thị hàm số có tiệm cận đứng là $x = 0$ và $x = 1$.\\\\\n\t\tVậy tổng số lượng đường tiệm cận đứng và tiệm cận ngang của đồ thị hàm số đã cho là $3$.",
      "rawLatex": "\\begin{ex}%[2D1N3-1][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 4]\n\tTổng số lượng đường tiệm cận đứng và tiệm cận ngang của đồ thị hàm số $y = \\dfrac{2}{x^2 - x}$ bằng\n\t\\choice\n\t{\\True $3$}\n\t{$2$}\n\t{$1$}\n\t{$0$}\n\t\\loigiai{\n\t\tTập xác định: $D = \\mathbb{R} \\setminus \\{0; 1\\}$.\\\\\n\t\tTa có:\\\\\n\t\t$\\lim\\limits_{x \\to -\\infty} y = 0$. Tương tự: $\\lim\\limits_{x \\to +\\infty} y = 0$. Đồ thị hàm số có tiệm cận ngang $y = 0$.\\\\\n\t\t$\\lim\\limits_{x \\to 0^-} y = +\\infty$. Tương tự: $\\lim\\limits_{x \\to 0^+} y = -\\infty$.\\\\\n\t\t$\\lim\\limits_{x \\to 1^-} y = -\\infty$. Tương tự: $\\lim\\limits_{x \\to 1^+} y = +\\infty$.\\\\\n\t\tĐồ thị hàm số có tiệm cận đứng là $x = 0$ và $x = 1$.\\\\\n\t\tVậy tổng số lượng đường tiệm cận đứng và tiệm cận ngang của đồ thị hàm số đã cho là $3$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "c663605dec",
      "id6": "2D1H3-1",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "3",
      "lessonName": "Bài 3. Đường tiệm cận của đồ thị hàm số",
      "level": "H",
      "form": "1",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 4",
      "figures": [],
      "stem": "Đường tiệm cận xiên của đồ thị hàm số $y = \\dfrac{2x^2 + x - 3}{x + 1}$ có phương trình là",
      "options": [
        {
          "label": "A",
          "text": "$y = x + 2$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$y = x - 2$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$y = 2x + 1$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$y = 2x - 1$",
          "isTrue": true
        }
      ],
      "answer": "D",
      "solution": "Ta có $y = \\dfrac{2x^2 + x - 3}{x + 1} = 2x - 1 - \\dfrac{2}{x + 1}$.\\\\\n\t\tMà $\\lim\\limits_{x \\to +\\infty} \\left(\\dfrac{2x^2 + x - 3}{x + 1} - (2x - 1)\\right) = \\lim\\limits_{x \\to +\\infty} \\dfrac{-2}{x + 1} = 0$ nên đường tiệm cận xiên của đồ thị hàm số $y = \\dfrac{2x^2 + x - 3}{x + 1}$ có phương trình là $y = 2x - 1$.",
      "rawLatex": "\\begin{ex}%[2D1H3-1][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 4]\n\tĐường tiệm cận xiên của đồ thị hàm số $y = \\dfrac{2x^2 + x - 3}{x + 1}$ có phương trình là\n\t\\choice\n\t{$y = x + 2$}\n\t{$y = x - 2$}\n\t{$y = 2x + 1$}\n\t{\\True $y = 2x - 1$}\n\t\\loigiai{\n\t\tTa có $y = \\dfrac{2x^2 + x - 3}{x + 1} = 2x - 1 - \\dfrac{2}{x + 1}$.\\\\\n\t\tMà $\\lim\\limits_{x \\to +\\infty} \\left(\\dfrac{2x^2 + x - 3}{x + 1} - (2x - 1)\\right) = \\lim\\limits_{x \\to +\\infty} \\dfrac{-2}{x + 1} = 0$ nên đường tiệm cận xiên của đồ thị hàm số $y = \\dfrac{2x^2 + x - 3}{x + 1}$ có phương trình là $y = 2x - 1$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "b3c3f90d1b",
      "id6": "2D1H3-1",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "3",
      "lessonName": "Bài 3. Đường tiệm cận của đồ thị hàm số",
      "level": "H",
      "form": "1",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 4",
      "figures": [],
      "stem": "Đường tiệm cận xiên của đồ thị hàm số $y = \\dfrac{2x^2 - x + 2}{x + 1}$ có phương trình là",
      "options": [
        {
          "label": "A",
          "text": "$y = 2x - 3$",
          "isTrue": true
        },
        {
          "label": "B",
          "text": "$y = 2x + 3$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$y = x + 1$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$y = 2x - 1$",
          "isTrue": false
        }
      ],
      "answer": "A",
      "solution": "Ta có $\\lim\\limits_{x \\to +\\infty} \\dfrac{2x^2 - x + 2}{x(x + 1)} = 2$ và\n\t\t\\[\\lim\\limits_{x \\to +\\infty} (y - 2x) = \\lim\\limits_{x \\to +\\infty} \\dfrac{2x^2 - x + 2}{x + 1} - 2x = \\lim\\limits_{x \\to +\\infty} \\dfrac{-3x + 2}{x + 1} = -3.\\]\n\t\tVậy đồ thị hàm số đã cho có một đường tiệm cận xiên là $y = 2x - 3$.",
      "rawLatex": "\\begin{ex}%[2D1H3-1][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 4]\n\tĐường tiệm cận xiên của đồ thị hàm số $y = \\dfrac{2x^2 - x + 2}{x + 1}$ có phương trình là\n\t\\choice\n\t{\\True $y = 2x - 3$}\n\t{$y = 2x + 3$}\n\t{$y = x + 1$}\n\t{$y = 2x - 1$}\n\t\\loigiai{\n\t\tTa có $\\lim\\limits_{x \\to +\\infty} \\dfrac{2x^2 - x + 2}{x(x + 1)} = 2$ và\n\t\t\\[\\lim\\limits_{x \\to +\\infty} (y - 2x) = \\lim\\limits_{x \\to +\\infty} \\dfrac{2x^2 - x + 2}{x + 1} - 2x = \\lim\\limits_{x \\to +\\infty} \\dfrac{-3x + 2}{x + 1} = -3.\\]\n\t\tVậy đồ thị hàm số đã cho có một đường tiệm cận xiên là $y = 2x - 3$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "463ca332ad",
      "id6": "2D1N3-1",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "3",
      "lessonName": "Bài 3. Đường tiệm cận của đồ thị hàm số",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 4",
      "figures": [],
      "stem": "Tiệm cận đứng của đồ thị hàm số $y = \\dfrac{5}{x - 1}$ là đường thẳng có phương trình",
      "options": [
        {
          "label": "A",
          "text": "$x = 5$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$y = 0$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$y = 1$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$x = 1$",
          "isTrue": true
        }
      ],
      "answer": "D",
      "solution": "Ta có $\\lim\\limits_{x \\to 1^-} y = -\\infty$; $\\lim\\limits_{x \\to 1^+} y = +\\infty$.\\\\\n\t\tSuy ra $x = 1$ là đường tiệm cận đứng của đồ thị hàm số.",
      "rawLatex": "\\begin{ex}%[2D1N3-1][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 4]\n\tTiệm cận đứng của đồ thị hàm số $y = \\dfrac{5}{x - 1}$ là đường thẳng có phương trình\n\t\\choice\n\t{$x = 5$}\n\t{$y = 0$}\n\t{$y = 1$}\n\t{\\True $x = 1$}\n\t\\loigiai{\n\t\tTa có $\\lim\\limits_{x \\to 1^-} y = -\\infty$; $\\lim\\limits_{x \\to 1^+} y = +\\infty$.\\\\\n\t\tSuy ra $x = 1$ là đường tiệm cận đứng của đồ thị hàm số.\n\t}\n\\end{ex}"
    },
    {
      "uid": "2136200754",
      "id6": "2D1H3-1",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "3",
      "lessonName": "Bài 3. Đường tiệm cận của đồ thị hàm số",
      "level": "H",
      "form": "1",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 4",
      "figures": [],
      "stem": "Đường tiệm cận xiên của đồ thị hàm số $y = \\dfrac{x^2 + 2x - 2}{x - 2}$ là",
      "options": [
        {
          "label": "A",
          "text": "$y = -x + 3$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$y = x + 3$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$y = x - 3$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$y = x + 4$",
          "isTrue": true
        }
      ],
      "answer": "D",
      "solution": "Ta có $y = \\dfrac{x^2 + 2x - 2}{x - 2} = x + 4 + \\dfrac{6}{x - 2}$.\\\\\n\t\tVì $\\lim\\limits_{x \\to \\infty} \\left[y - (x + 4)\\right] = \\lim\\limits_{x \\to \\infty} \\dfrac{6}{x - 2} = 0$, nên đường thẳng $y = x + 4$ là tiệm cận xiên của đồ thị hàm số.",
      "rawLatex": "\\begin{ex}%[2D1H3-1][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 4]\n\tĐường tiệm cận xiên của đồ thị hàm số $y = \\dfrac{x^2 + 2x - 2}{x - 2}$ là\n\t\\choice\n\t{$y = -x + 3$}\n\t{$y = x + 3$}\n\t{$y = x - 3$}\n\t{\\True $y = x + 4$}\n\t\\loigiai{\n\t\tTa có $y = \\dfrac{x^2 + 2x - 2}{x - 2} = x + 4 + \\dfrac{6}{x - 2}$.\\\\\n\t\tVì $\\lim\\limits_{x \\to \\infty} \\left[y - (x + 4)\\right] = \\lim\\limits_{x \\to \\infty} \\dfrac{6}{x - 2} = 0$, nên đường thẳng $y = x + 4$ là tiệm cận xiên của đồ thị hàm số.\n\t}\n\\end{ex}"
    },
    {
      "uid": "dd05a18099",
      "id6": "2D1H3-2",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "3",
      "lessonName": "Bài 3. Đường tiệm cận của đồ thị hàm số",
      "level": "H",
      "form": "2",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 4",
      "figures": [
        "figures/fig_00589648a487.svg"
      ],
      "stem": "Cho hàm số $y = f(x)$ có bảng biến thiên như hình vẽ sau.\n\t\n\t\t\n\t\n\tTổng số đường tiệm cận đứng và tiệm cận ngang của đồ thị hàm số đã cho là",
      "options": [
        {
          "label": "A",
          "text": "$2$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$3$",
          "isTrue": true
        },
        {
          "label": "C",
          "text": "$4$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$1$",
          "isTrue": false
        }
      ],
      "answer": "B",
      "solution": "Từ bảng biến thiên, ta có:\n\t\t\\begin{itemize}\n\t\t\t\\item $\\lim\\limits_{x \\to -\\infty} y = 3 \\Rightarrow$ tiệm cận ngang $y = 3$.\n\t\t\t\\item $\\lim\\limits_{x \\to +\\infty} y = 2 \\Rightarrow$ tiệm cận ngang $y = 2$.\n\t\t\t\\item $\\lim\\limits_{x \\to 1^+} y = -\\infty \\Rightarrow$ tiệm cận đứng $x = 1$.\n\t\t\\end{itemize}\n\t\tVậy tổng số đường tiệm cận đứng và tiệm cận ngang là $3$.",
      "rawLatex": "\\begin{ex}%[2D1H3-2][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 4]\n\tCho hàm số $y = f(x)$ có bảng biến thiên như hình vẽ sau.\n\t\\begin{center}\n\t\t\\begin{tikzpicture}\n\t\t\t\\tkzTabInit[nocadre=false, lgt=1.2, espcl=2.2, deltacl=0.5]\n\t\t\t{$x$/0.7, $f'(x)$/0.7, $f(x)$/2}\n\t\t\t{$-\\infty$, $1$, $2$, $+\\infty$}\n\t\t\t\\tkzTabLine{,-,d,+,0,-,}\n\t\t\t\\tkzTabVar{+/$3$, -D-/$-2$/$-\\infty$, +/$4$, -/$2$}\n\t\t\\end{tikzpicture}\n\t\\end{center}\n\tTổng số đường tiệm cận đứng và tiệm cận ngang của đồ thị hàm số đã cho là\n\t\\choice\n\t{$2$}\n\t{\\True $3$}\n\t{$4$}\n\t{$1$}\n\t\\loigiai{\n\t\tTừ bảng biến thiên, ta có:\n\t\t\\begin{itemize}\n\t\t\t\\item $\\lim\\limits_{x \\to -\\infty} y = 3 \\Rightarrow$ tiệm cận ngang $y = 3$.\n\t\t\t\\item $\\lim\\limits_{x \\to +\\infty} y = 2 \\Rightarrow$ tiệm cận ngang $y = 2$.\n\t\t\t\\item $\\lim\\limits_{x \\to 1^+} y = -\\infty \\Rightarrow$ tiệm cận đứng $x = 1$.\n\t\t\\end{itemize}\n\t\tVậy tổng số đường tiệm cận đứng và tiệm cận ngang là $3$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "ee0750923a",
      "id6": "2D1H3-3",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "3",
      "lessonName": "Bài 3. Đường tiệm cận của đồ thị hàm số",
      "level": "H",
      "form": "3",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 4",
      "figures": [],
      "stem": "Cho hàm số $y = \\dfrac{2x - m}{mx + 1}$ với $m \\ne 0$. Tìm $m$ để hai đường tiệm cận của đồ thị hàm số cùng với hai trục tọa độ tạo thành một hình chữ nhật có diện tích bằng $2$.",
      "options": [
        {
          "label": "A",
          "text": "$m = \\pm 2$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$m = \\pm\\sqrt{2}$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$m = \\pm 1$",
          "isTrue": true
        },
        {
          "label": "D",
          "text": "$m = 1$",
          "isTrue": false
        }
      ],
      "answer": "C",
      "solution": "Mẫu bằng $0$ tại $x = -\\dfrac{1}{m}$; tử tại đó bằng $-\\dfrac{2}{m} - m = -\\dfrac{2 + m^2}{m} \\ne 0$ với mọi $m \\ne 0$, nên đồ thị luôn có tiệm cận đứng $x = -\\dfrac{1}{m}$.\\\\\n\t\t$\\lim\\limits_{x \\to \\pm\\infty} y = \\dfrac{2}{m}$ nên đồ thị có tiệm cận ngang $y = \\dfrac{2}{m}$.\\\\\n\t\tHình chữ nhật tạo bởi hai tiệm cận và hai trục tọa độ có hai cạnh $\\left|-\\dfrac{1}{m}\\right|$ và $\\left|\\dfrac{2}{m}\\right|$, diện tích $\\dfrac{2}{m^2}$.\\\\\n\t\tTa có $\\dfrac{2}{m^2} = 2 \\Leftrightarrow m^2 = 1 \\Leftrightarrow m = \\pm 1$.",
      "rawLatex": "\\begin{ex}%[2D1H3-3][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 4]\n\tCho hàm số $y = \\dfrac{2x - m}{mx + 1}$ với $m \\ne 0$. Tìm $m$ để hai đường tiệm cận của đồ thị hàm số cùng với hai trục tọa độ tạo thành một hình chữ nhật có diện tích bằng $2$.\n\t\\choice\n\t{$m = \\pm 2$}\n\t{$m = \\pm\\sqrt{2}$}\n\t{\\True $m = \\pm 1$}\n\t{$m = 1$}\n\t\\loigiai{\n\t\tMẫu bằng $0$ tại $x = -\\dfrac{1}{m}$; tử tại đó bằng $-\\dfrac{2}{m} - m = -\\dfrac{2 + m^2}{m} \\ne 0$ với mọi $m \\ne 0$, nên đồ thị luôn có tiệm cận đứng $x = -\\dfrac{1}{m}$.\\\\\n\t\t$\\lim\\limits_{x \\to \\pm\\infty} y = \\dfrac{2}{m}$ nên đồ thị có tiệm cận ngang $y = \\dfrac{2}{m}$.\\\\\n\t\tHình chữ nhật tạo bởi hai tiệm cận và hai trục tọa độ có hai cạnh $\\left|-\\dfrac{1}{m}\\right|$ và $\\left|\\dfrac{2}{m}\\right|$, diện tích $\\dfrac{2}{m^2}$.\\\\\n\t\tTa có $\\dfrac{2}{m^2} = 2 \\Leftrightarrow m^2 = 1 \\Leftrightarrow m = \\pm 1$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "870e2bfe81",
      "id6": "2D1N3-1",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "3",
      "lessonName": "Bài 3. Đường tiệm cận của đồ thị hàm số",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 4",
      "figures": [],
      "stem": "Tâm đối xứng của đồ thị hàm số $y = \\dfrac{ax + b}{cx + d}$ ($c \\ne 0$, $ad - bc \\ne 0$) là giao điểm của hai đường thẳng nào sau đây?",
      "options": [
        {
          "label": "A",
          "text": "$x = \\dfrac{d}{c}$ và $y = \\dfrac{a}{c}$",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$y = \\dfrac{d}{c}$ và $x = \\dfrac{a}{c}$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$x = -\\dfrac{d}{c}$ và $y = \\dfrac{a}{c}$",
          "isTrue": true
        },
        {
          "label": "D",
          "text": "$y = -\\dfrac{d}{c}$ và $x = \\dfrac{a}{c}$",
          "isTrue": false
        }
      ],
      "answer": "C",
      "solution": "Đồ thị hàm số $y = \\dfrac{ax + b}{cx + d}$ có tiệm cận đứng $x = -\\dfrac{d}{c}$ và tiệm cận ngang $y = \\dfrac{a}{c}$; tâm đối xứng là giao điểm của hai đường tiệm cận này.",
      "rawLatex": "\\begin{ex}%[2D1N3-1][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 4]\n\tTâm đối xứng của đồ thị hàm số $y = \\dfrac{ax + b}{cx + d}$ ($c \\ne 0$, $ad - bc \\ne 0$) là giao điểm của hai đường thẳng nào sau đây?\n\t\\choice\n\t{$x = \\dfrac{d}{c}$ và $y = \\dfrac{a}{c}$}\n\t{$y = \\dfrac{d}{c}$ và $x = \\dfrac{a}{c}$}\n\t{\\True $x = -\\dfrac{d}{c}$ và $y = \\dfrac{a}{c}$}\n\t{$y = -\\dfrac{d}{c}$ và $x = \\dfrac{a}{c}$}\n\t\\loigiai{\n\t\tĐồ thị hàm số $y = \\dfrac{ax + b}{cx + d}$ có tiệm cận đứng $x = -\\dfrac{d}{c}$ và tiệm cận ngang $y = \\dfrac{a}{c}$; tâm đối xứng là giao điểm của hai đường tiệm cận này.\n\t}\n\\end{ex}"
    },
    {
      "uid": "277bdd6726",
      "id6": "2D1H5-1",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "5",
      "lessonName": "Bài 5. Ứng dụng đạo hàm giải quyết vấn đề thực tiễn",
      "level": "H",
      "form": "1",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 4",
      "figures": [],
      "stem": "Một mảnh vườn hình chữ nhật có diện tích bằng $150\\text{ m}^2$. Biết độ dài một cạnh của mảnh vườn là $(x - 2)\\text{ m}$. Biểu thức tính chu vi của mảnh vườn là $P(x)\\text{ m}$. Phương trình đường tiệm cận xiên của đồ thị hàm số $P(x)$ là",
      "options": [
        {
          "label": "A",
          "text": "$y = 2x - 4$",
          "isTrue": true
        },
        {
          "label": "B",
          "text": "$y = 2x$",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$y = 2x + 4$",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$y = x - 2$",
          "isTrue": false
        }
      ],
      "answer": "A",
      "solution": "Cạnh còn lại của hình chữ nhật là $\\dfrac{150}{x - 2}\\text{ m}$.\\\\\n\t\tChu vi của mảnh vườn là\n\t\t\\begin{align*}\n\t\t\tP(x) &= \\left[x - 2 + \\dfrac{150}{x - 2}\\right] \\cdot 2 \\\\\n\t\t\t\\Rightarrow P(x) &= 2x - 4 + \\dfrac{300}{x - 2}, \\text{ với } x > 2.\n\t\t\\end{align*}\n\t\tTa có $\\lim\\limits_{x \\to +\\infty} \\left(P(x) - (2x - 4)\\right) = \\lim\\limits_{x \\to +\\infty} \\dfrac{300}{x - 2} = 0$. Vậy đồ thị hàm số $P(x)$ có tiệm cận xiên là đường thẳng $y = 2x - 4$.",
      "rawLatex": "\\begin{ex}%[2D1H5-1][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 4]\n\tMột mảnh vườn hình chữ nhật có diện tích bằng $150\\text{ m}^2$. Biết độ dài một cạnh của mảnh vườn là $(x - 2)\\text{ m}$. Biểu thức tính chu vi của mảnh vườn là $P(x)\\text{ m}$. Phương trình đường tiệm cận xiên của đồ thị hàm số $P(x)$ là\n\t\\choice\n\t{\\True $y = 2x - 4$}\n\t{$y = 2x$}\n\t{$y = 2x + 4$}\n\t{$y = x - 2$}\n\t\\loigiai{\n\t\tCạnh còn lại của hình chữ nhật là $\\dfrac{150}{x - 2}\\text{ m}$.\\\\\n\t\tChu vi của mảnh vườn là\n\t\t\\begin{align*}\n\t\t\tP(x) &= \\left[x - 2 + \\dfrac{150}{x - 2}\\right] \\cdot 2 \\\\\n\t\t\t\\Rightarrow P(x) &= 2x - 4 + \\dfrac{300}{x - 2}, \\text{ với } x > 2.\n\t\t\\end{align*}\n\t\tTa có $\\lim\\limits_{x \\to +\\infty} \\left(P(x) - (2x - 4)\\right) = \\lim\\limits_{x \\to +\\infty} \\dfrac{300}{x - 2} = 0$. Vậy đồ thị hàm số $P(x)$ có tiệm cận xiên là đường thẳng $y = 2x - 4$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "223bd25bab",
      "id6": "2D1V3-1",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "3",
      "lessonName": "Bài 3. Đường tiệm cận của đồ thị hàm số",
      "level": "V",
      "form": "1",
      "qtype": "TF",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 4",
      "figures": [],
      "stem": "Cho hàm số $y = \\dfrac{x^2 - 3x + 6}{x - 1}$ có đồ thị $(C)$.",
      "options": [
        {
          "label": "a",
          "text": "Hàm số có đạo hàm $y' = \\dfrac{x^2 - 2x - 3}{(x - 1)^2}$",
          "isTrue": true
        },
        {
          "label": "b",
          "text": "Hàm số có tập xác định $D = \\mathbb{R} \\setminus \\{-1\\}$",
          "isTrue": false
        },
        {
          "label": "c",
          "text": "Các khoảng nghịch biến của hàm số chứa $5$ số nguyên",
          "isTrue": false
        },
        {
          "label": "d",
          "text": "Gọi $I$ tâm đối xứng của đồ thị $(C)$. Tiếp tuyến của đồ thị tại điểm có hoành độ $x = 2$ cắt hai đường tiệm cận tại $A$, $B$. Diện tích tam giác $IAB$ bằng $12$",
          "isTrue": false
        }
      ],
      "answer": "ĐSSS",
      "solution": "\\begin{itemchoice}\n\t\t\t\\itemch \\textbf{Đúng.} Ta có\n\t\t\t\\[y' = \\dfrac{(x^2 - 3x + 6)'(x - 1) - (x^2 - 3x + 6)(x - 1)'}{(x - 1)^2} = \\dfrac{(2x - 3)(x - 1) - (x^2 - 3x + 6) \\cdot 1}{(x - 1)^2} = \\dfrac{x^2 - 2x - 3}{(x - 1)^2}.\\]\n\t\t\t\\itemch \\textbf{Sai.} Tập xác định của hàm số là $D = \\mathbb{R} \\setminus \\{1\\}$.\n\t\t\t\\itemch \\textbf{Sai.} Ta có $y' = 0 \\Leftrightarrow x^2 - 2x - 3 = 0 \\Leftrightarrow x = -1$ hoặc $x = 3$.\\\\\n\t\t\tBảng xét dấu:\n\t\t\t\\begin{center}\n\t\t\t\t\\begin{tikzpicture}\n\t\t\t\t\t\\tkzTabInit[nocadre=false, lgt=1.2, espcl=2, deltacl=0.5]\n\t\t\t\t\t{$x$/0.7, $f'(x)$/0.7}\n\t\t\t\t\t{$-\\infty$, $-1$, $1$, $3$, $+\\infty$}\n\t\t\t\t\t\\tkzTabLine{,+,0,-,d,-,0,+,}\n\t\t\t\t\\end{tikzpicture}\n\t\t\t\\end{center}\n\t\t\tHàm số nghịch biến trên khoảng $(-1; 1)$ và $(1; 3)$, chứa các số nguyên là $0$; $2$ (chỉ có $2$ số nguyên).\n\t\t\t\\itemch \\textbf{Sai.} Ta có $\\lim\\limits_{x \\to 1^+} y = \\lim\\limits_{x \\to 1^+} \\dfrac{x^2 - 3x + 6}{x - 1} = +\\infty$ và $\\lim\\limits_{x \\to 1^-} y = \\lim\\limits_{x \\to 1^-} \\dfrac{x^2 - 3x + 6}{x - 1} = -\\infty \\Rightarrow x = 1$ là đường tiệm cận đứng của đồ thị hàm số.\\\\\n\t\t\tTa có $y = \\dfrac{x^2 - 3x + 6}{x - 1} = \\dfrac{(x - 1)^2 - (x - 1) + 4}{x - 1} = x - 2 + \\dfrac{4}{x - 1} \\Rightarrow y = x - 2$ là đường tiệm cận xiên của đồ thị hàm số.\\\\\n\t\t\tTâm đối xứng $I$ của đồ thị $(C)$ là giao điểm của hai đường tiệm cận $\\Rightarrow I(1; -1)$.\\\\\n\t\t\tTa có $y'(2) = -3$; $y(2) = 4$.\\\\\n\t\t\tPhương trình tiếp tuyến của đồ thị tại điểm có hoành độ $x = 2$ là $y - 4 = -3(x - 2) \\Leftrightarrow y = -3x + 10$.\\\\\n\t\t\tTiếp tuyến giao với đường tiệm cận đứng $x = 1$ tại điểm $A(1; 7)$.\\\\\n\t\t\tTiếp tuyến giao với đường tiệm cận xiên tại điểm $B(3; 1)$.\\\\\n\t\t\tTa có $IA = 8$, $IB = 2\\sqrt{2}$, $AB = 2\\sqrt{10}$. Nửa chu vi tam giác $IAB$ là $p = 4 + \\sqrt{2} + \\sqrt{10}$.\\\\\n\t\t\tDiện tích tam giác $IAB$ là\n\t\t\t\\begin{align*}\n\t\t\t\tS &= \\sqrt{p(p - IA)(p - IB)(p - AB)} \\\\\n\t\t\t\t&= \\sqrt{\\left(4 + \\sqrt{2} + \\sqrt{10}\\right)\\left(\\sqrt{2} + \\sqrt{10} - 4\\right)\\left(4 - \\sqrt{2} + \\sqrt{10}\\right)\\left(4 + \\sqrt{2} - \\sqrt{10}\\right)} = 8.\n\t\t\t\\end{align*}\n\t\t\\end{itemchoice}",
      "rawLatex": "\\begin{ex}%[2D1V3-1][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 4]\n\tCho hàm số $y = \\dfrac{x^2 - 3x + 6}{x - 1}$ có đồ thị $(C)$.\n\t\\choiceTF\n\t{\\True Hàm số có đạo hàm $y' = \\dfrac{x^2 - 2x - 3}{(x - 1)^2}$}\n\t{Hàm số có tập xác định $D = \\mathbb{R} \\setminus \\{-1\\}$}\n\t{Các khoảng nghịch biến của hàm số chứa $5$ số nguyên}\n\t{Gọi $I$ tâm đối xứng của đồ thị $(C)$. Tiếp tuyến của đồ thị tại điểm có hoành độ $x = 2$ cắt hai đường tiệm cận tại $A$, $B$. Diện tích tam giác $IAB$ bằng $12$}\n\t\\loigiai{\n\t\t\\begin{itemchoice}\n\t\t\t\\itemch \\textbf{Đúng.} Ta có\n\t\t\t\\[y' = \\dfrac{(x^2 - 3x + 6)'(x - 1) - (x^2 - 3x + 6)(x - 1)'}{(x - 1)^2} = \\dfrac{(2x - 3)(x - 1) - (x^2 - 3x + 6) \\cdot 1}{(x - 1)^2} = \\dfrac{x^2 - 2x - 3}{(x - 1)^2}.\\]\n\t\t\t\\itemch \\textbf{Sai.} Tập xác định của hàm số là $D = \\mathbb{R} \\setminus \\{1\\}$.\n\t\t\t\\itemch \\textbf{Sai.} Ta có $y' = 0 \\Leftrightarrow x^2 - 2x - 3 = 0 \\Leftrightarrow x = -1$ hoặc $x = 3$.\\\\\n\t\t\tBảng xét dấu:\n\t\t\t\\begin{center}\n\t\t\t\t\\begin{tikzpicture}\n\t\t\t\t\t\\tkzTabInit[nocadre=false, lgt=1.2, espcl=2, deltacl=0.5]\n\t\t\t\t\t{$x$/0.7, $f'(x)$/0.7}\n\t\t\t\t\t{$-\\infty$, $-1$, $1$, $3$, $+\\infty$}\n\t\t\t\t\t\\tkzTabLine{,+,0,-,d,-,0,+,}\n\t\t\t\t\\end{tikzpicture}\n\t\t\t\\end{center}\n\t\t\tHàm số nghịch biến trên khoảng $(-1; 1)$ và $(1; 3)$, chứa các số nguyên là $0$; $2$ (chỉ có $2$ số nguyên).\n\t\t\t\\itemch \\textbf{Sai.} Ta có $\\lim\\limits_{x \\to 1^+} y = \\lim\\limits_{x \\to 1^+} \\dfrac{x^2 - 3x + 6}{x - 1} = +\\infty$ và $\\lim\\limits_{x \\to 1^-} y = \\lim\\limits_{x \\to 1^-} \\dfrac{x^2 - 3x + 6}{x - 1} = -\\infty \\Rightarrow x = 1$ là đường tiệm cận đứng của đồ thị hàm số.\\\\\n\t\t\tTa có $y = \\dfrac{x^2 - 3x + 6}{x - 1} = \\dfrac{(x - 1)^2 - (x - 1) + 4}{x - 1} = x - 2 + \\dfrac{4}{x - 1} \\Rightarrow y = x - 2$ là đường tiệm cận xiên của đồ thị hàm số.\\\\\n\t\t\tTâm đối xứng $I$ của đồ thị $(C)$ là giao điểm của hai đường tiệm cận $\\Rightarrow I(1; -1)$.\\\\\n\t\t\tTa có $y'(2) = -3$; $y(2) = 4$.\\\\\n\t\t\tPhương trình tiếp tuyến của đồ thị tại điểm có hoành độ $x = 2$ là $y - 4 = -3(x - 2) \\Leftrightarrow y = -3x + 10$.\\\\\n\t\t\tTiếp tuyến giao với đường tiệm cận đứng $x = 1$ tại điểm $A(1; 7)$.\\\\\n\t\t\tTiếp tuyến giao với đường tiệm cận xiên tại điểm $B(3; 1)$.\\\\\n\t\t\tTa có $IA = 8$, $IB = 2\\sqrt{2}$, $AB = 2\\sqrt{10}$. Nửa chu vi tam giác $IAB$ là $p = 4 + \\sqrt{2} + \\sqrt{10}$.\\\\\n\t\t\tDiện tích tam giác $IAB$ là\n\t\t\t\\begin{align*}\n\t\t\t\tS &= \\sqrt{p(p - IA)(p - IB)(p - AB)} \\\\\n\t\t\t\t&= \\sqrt{\\left(4 + \\sqrt{2} + \\sqrt{10}\\right)\\left(\\sqrt{2} + \\sqrt{10} - 4\\right)\\left(4 - \\sqrt{2} + \\sqrt{10}\\right)\\left(4 + \\sqrt{2} - \\sqrt{10}\\right)} = 8.\n\t\t\t\\end{align*}\n\t\t\\end{itemchoice}\n\t}\n\\end{ex}"
    },
    {
      "uid": "278746e110",
      "id6": "2D1V3-2",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "3",
      "lessonName": "Bài 3. Đường tiệm cận của đồ thị hàm số",
      "level": "V",
      "form": "2",
      "qtype": "TF",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 4",
      "figures": [
        "figures/fig_49db9f2eb2be.svg"
      ],
      "stem": "Cho hàm số $y = g(x)$ có bảng biến thiên như hình vẽ sau",
      "options": [
        {
          "label": "a",
          "text": "Hàm số $y = g(x)$ nghịch biến trên $(0; +\\infty)$",
          "isTrue": true
        },
        {
          "label": "b",
          "text": "Hàm số $y = g(x)$ đạt cực đại tại $x = 0$",
          "isTrue": false
        },
        {
          "label": "c",
          "text": "Đồ thị hàm số $y = g(x)$ luôn cắt trục hoành tại ít nhất một điểm",
          "isTrue": true
        },
        {
          "label": "d",
          "text": "Đồ thị hàm số $y = \\dfrac{1}{g(x) - 1}$ có $a$ đường tiệm cận đứng và $b$ đường tiệm cận ngang. Khi đó $a^2 + b^2 = 10$",
          "isTrue": false
        }
      ],
      "answer": "ĐSĐS",
      "solution": "\\begin{itemchoice}\n\t\t\t\\itemch \\textbf{Đúng.} Từ bảng biến thiên ta thấy hàm số nghịch biến trên $(0; +\\infty)$.\n\t\t\t\\itemch \\textbf{Sai.} Vì $\\lim\\limits_{x \\to 0^-} g(x) = +\\infty$ nên hàm số không đạt cực đại tại $x = 0$.\n\t\t\t\\itemch \\textbf{Đúng.} Trên $(0; +\\infty)$, $g$ liên tục, giảm từ $1$ xuống $-\\infty$ nên phương trình $g(x) = 0$ có nghiệm. Do đó đồ thị luôn cắt trục hoành tại ít nhất một điểm.\n\t\t\t\\itemch \\textbf{Sai.} Trên $(-2; 0)$, $g$ tăng từ $0$ đến $+\\infty$ nên $g(x) = 1$ có đúng một nghiệm $x_1 \\in (-2; 0)$; trên $(0; +\\infty)$ ta có $g(x) < 1$ nên không có nghiệm. Vì thế $x = x_1$ là tiệm cận đứng của $y = \\dfrac{1}{g(x) - 1}$.\\\\\n\t\t\tDo $\\lim\\limits_{x \\to 0^+} g(x) = 1^-$ nên $\\lim\\limits_{x \\to 0^+} \\dfrac{1}{g(x) - 1} = -\\infty$, suy ra $x = 0$ là tiệm cận đứng. Vậy $a = 2$.\\\\\n\t\t\tVì $\\lim\\limits_{x \\to +\\infty} g(x) = -\\infty$ nên $y = 0$ là tiệm cận ngang; hàm số không xác định khi $x < -2$ nên $b = 1$.\\\\\n\t\t\tKhi đó $a^2 + b^2 = 5 \\ne 10$, mệnh đề sai.\n\t\t\\end{itemchoice}",
      "rawLatex": "\\begin{ex}%[2D1V3-2][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 4]\n\tCho hàm số $y = g(x)$ có bảng biến thiên như hình vẽ sau\n\t\\begin{center}\n\t\t\\begin{tikzpicture}\n\t\t\t\\tkzTabInit[nocadre=false, lgt=1.2, espcl=2.4, deltacl=0.5]\n\t\t\t{$x$/0.7, $g'(x)$/0.7, $g(x)$/2}\n\t\t\t{$-\\infty$, $-2$, $0$, $+\\infty$}\n\t\t\t\\tkzTabLine{,h,d,+,d,-,}\n\t\t\t\\tkzTabVar{+H/, -/$0$, +D+/$+\\infty$/$1$, -/$-\\infty$}\n\t\t\\end{tikzpicture}\n\t\\end{center}\n\t\\choiceTF\n\t{\\True Hàm số $y = g(x)$ nghịch biến trên $(0; +\\infty)$}\n\t{Hàm số $y = g(x)$ đạt cực đại tại $x = 0$}\n\t{\\True Đồ thị hàm số $y = g(x)$ luôn cắt trục hoành tại ít nhất một điểm}\n\t{Đồ thị hàm số $y = \\dfrac{1}{g(x) - 1}$ có $a$ đường tiệm cận đứng và $b$ đường tiệm cận ngang. Khi đó $a^2 + b^2 = 10$}\n\t\\loigiai{\n\t\t\\begin{itemchoice}\n\t\t\t\\itemch \\textbf{Đúng.} Từ bảng biến thiên ta thấy hàm số nghịch biến trên $(0; +\\infty)$.\n\t\t\t\\itemch \\textbf{Sai.} Vì $\\lim\\limits_{x \\to 0^-} g(x) = +\\infty$ nên hàm số không đạt cực đại tại $x = 0$.\n\t\t\t\\itemch \\textbf{Đúng.} Trên $(0; +\\infty)$, $g$ liên tục, giảm từ $1$ xuống $-\\infty$ nên phương trình $g(x) = 0$ có nghiệm. Do đó đồ thị luôn cắt trục hoành tại ít nhất một điểm.\n\t\t\t\\itemch \\textbf{Sai.} Trên $(-2; 0)$, $g$ tăng từ $0$ đến $+\\infty$ nên $g(x) = 1$ có đúng một nghiệm $x_1 \\in (-2; 0)$; trên $(0; +\\infty)$ ta có $g(x) < 1$ nên không có nghiệm. Vì thế $x = x_1$ là tiệm cận đứng của $y = \\dfrac{1}{g(x) - 1}$.\\\\\n\t\t\tDo $\\lim\\limits_{x \\to 0^+} g(x) = 1^-$ nên $\\lim\\limits_{x \\to 0^+} \\dfrac{1}{g(x) - 1} = -\\infty$, suy ra $x = 0$ là tiệm cận đứng. Vậy $a = 2$.\\\\\n\t\t\tVì $\\lim\\limits_{x \\to +\\infty} g(x) = -\\infty$ nên $y = 0$ là tiệm cận ngang; hàm số không xác định khi $x < -2$ nên $b = 1$.\\\\\n\t\t\tKhi đó $a^2 + b^2 = 5 \\ne 10$, mệnh đề sai.\n\t\t\\end{itemchoice}\n\t}\n\\end{ex}"
    },
    {
      "uid": "1c6f797f9a",
      "id6": "2D1H3-1",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "3",
      "lessonName": "Bài 3. Đường tiệm cận của đồ thị hàm số",
      "level": "H",
      "form": "1",
      "qtype": "SA",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 4",
      "figures": [],
      "stem": "Cho hàm số $y = \\dfrac{x^2 + 3x + 2}{x - 3}$ có đường tiệm cận xiên của đồ thị là $y = g(x) = ax + b$. Tính $g(-2)$?",
      "options": [],
      "answer": "4",
      "solution": "Ta có $a = \\lim\\limits_{x \\to +\\infty} \\dfrac{f(x)}{x} = \\lim\\limits_{x \\to +\\infty} \\dfrac{x^2 + 3x + 2}{x(x - 3)} = 1$ và $b = \\lim\\limits_{x \\to +\\infty} \\left[f(x) - x\\right] = \\lim\\limits_{x \\to +\\infty} \\dfrac{6x + 2}{x - 3} = 6$.\\\\\n\t\tVậy đường tiệm cận xiên của đồ thị hàm số là $y = g(x) = x + 6$.\\\\\n\t\tDo đó $g(-2) = 4$.",
      "rawLatex": "\\begin{ex}%[2D1H3-1][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 4]\n\tCho hàm số $y = \\dfrac{x^2 + 3x + 2}{x - 3}$ có đường tiệm cận xiên của đồ thị là $y = g(x) = ax + b$. Tính $g(-2)$?\n\t\\shortans{4}\n\t\\loigiai{\n\t\tTa có $a = \\lim\\limits_{x \\to +\\infty} \\dfrac{f(x)}{x} = \\lim\\limits_{x \\to +\\infty} \\dfrac{x^2 + 3x + 2}{x(x - 3)} = 1$ và $b = \\lim\\limits_{x \\to +\\infty} \\left[f(x) - x\\right] = \\lim\\limits_{x \\to +\\infty} \\dfrac{6x + 2}{x - 3} = 6$.\\\\\n\t\tVậy đường tiệm cận xiên của đồ thị hàm số là $y = g(x) = x + 6$.\\\\\n\t\tDo đó $g(-2) = 4$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "f5363c3e38",
      "id6": "2D1V3-3",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "3",
      "lessonName": "Bài 3. Đường tiệm cận của đồ thị hàm số",
      "level": "V",
      "form": "3",
      "qtype": "SA",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 4",
      "figures": [],
      "stem": "Hàm số $y = f(x) = \\dfrac{x + 1}{(3 - x) \\cdot \\sqrt{x - m}}$, $m$ là tham số. Có tất cả bao nhiêu giá trị nguyên của $m \\in [-50; 50]$ để đồ thị hàm số có đúng $2$ đường tiệm cận?",
      "options": [],
      "answer": "49",
      "solution": "Tập xác định $D = (m; +\\infty) \\setminus \\{3\\}$.\\\\\n\t\tTa có $\\lim\\limits_{x \\to +\\infty} f(x) = 0$ nên đồ thị hàm số có tiệm cận ngang là $y = 0$.\\\\\n\t\tĐồ thị hàm số có đúng $2$ đường tiệm cận khi và chỉ khi đồ thị hàm số có đúng $1$ đường tiệm cận đứng. Khi đó xảy ra $2$ trường hợp sau:\n\t\t\\begin{itemize}\n\t\t\t\\item \\textbf{Trường hợp 1:} $m = -1$. Tập xác định $D = (-1; +\\infty) \\setminus \\{3\\}$.\\\\\n\t\t\tKhi đó $f(x) = \\dfrac{x + 1}{(3 - x)\\sqrt{x + 1}} = \\dfrac{\\sqrt{x + 1}}{3 - x} \\Rightarrow \\lim\\limits_{x \\to 3^+} f(x) = -\\infty$, $\\lim\\limits_{x \\to 3^-} f(x) = +\\infty$ nên đồ thị hàm số có duy nhất $1$ tiệm cận đứng là $x = 3$.\n\t\t\t\\item \\textbf{Trường hợp 2:} $m \\ne -1$. Ta có $\\lim\\limits_{x \\to m^+} |f(x)| = +\\infty$ nên $x = m$ là một tiệm cận đứng của đồ thị hàm số.\\\\\n\t\t\tĐể $x = m$ là tiệm cận đứng duy nhất của đồ thị hàm số thì $m \\ge 3$.\n\t\t\\end{itemize}\n\t\tDo đó $m = -1$ hoặc $m \\ge 3$.\\\\\n\t\tVới $m$ nguyên và $m \\in [-50; 50] \\Rightarrow m \\in \\{-1; 3; 4; 5; \\ldots; 50\\}$.\\\\\n\t\tVậy có $49$ giá trị nguyên của $m$ thỏa mãn.",
      "rawLatex": "\\begin{ex}%[2D1V3-3][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 4]\n\tHàm số $y = f(x) = \\dfrac{x + 1}{(3 - x) \\cdot \\sqrt{x - m}}$, $m$ là tham số. Có tất cả bao nhiêu giá trị nguyên của $m \\in [-50; 50]$ để đồ thị hàm số có đúng $2$ đường tiệm cận?\n\t\\shortans{49}\n\t\\loigiai{\n\t\tTập xác định $D = (m; +\\infty) \\setminus \\{3\\}$.\\\\\n\t\tTa có $\\lim\\limits_{x \\to +\\infty} f(x) = 0$ nên đồ thị hàm số có tiệm cận ngang là $y = 0$.\\\\\n\t\tĐồ thị hàm số có đúng $2$ đường tiệm cận khi và chỉ khi đồ thị hàm số có đúng $1$ đường tiệm cận đứng. Khi đó xảy ra $2$ trường hợp sau:\n\t\t\\begin{itemize}\n\t\t\t\\item \\textbf{Trường hợp 1:} $m = -1$. Tập xác định $D = (-1; +\\infty) \\setminus \\{3\\}$.\\\\\n\t\t\tKhi đó $f(x) = \\dfrac{x + 1}{(3 - x)\\sqrt{x + 1}} = \\dfrac{\\sqrt{x + 1}}{3 - x} \\Rightarrow \\lim\\limits_{x \\to 3^+} f(x) = -\\infty$, $\\lim\\limits_{x \\to 3^-} f(x) = +\\infty$ nên đồ thị hàm số có duy nhất $1$ tiệm cận đứng là $x = 3$.\n\t\t\t\\item \\textbf{Trường hợp 2:} $m \\ne -1$. Ta có $\\lim\\limits_{x \\to m^+} |f(x)| = +\\infty$ nên $x = m$ là một tiệm cận đứng của đồ thị hàm số.\\\\\n\t\t\tĐể $x = m$ là tiệm cận đứng duy nhất của đồ thị hàm số thì $m \\ge 3$.\n\t\t\\end{itemize}\n\t\tDo đó $m = -1$ hoặc $m \\ge 3$.\\\\\n\t\tVới $m$ nguyên và $m \\in [-50; 50] \\Rightarrow m \\in \\{-1; 3; 4; 5; \\ldots; 50\\}$.\\\\\n\t\tVậy có $49$ giá trị nguyên của $m$ thỏa mãn.\n\t}\n\\end{ex}"
    },
    {
      "uid": "17616d1c38",
      "id6": "2D1H3-1",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "3",
      "lessonName": "Bài 3. Đường tiệm cận của đồ thị hàm số",
      "level": "H",
      "form": "1",
      "qtype": "SA",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 4",
      "figures": [],
      "stem": "Đường tiệm cận đứng và đường tiệm cận ngang của đồ thị hàm số $y = \\dfrac{5x + 2026}{x - 2025}$ cùng với hai trục tọa độ tạo thành hình chữ nhật có chu vi bằng bao nhiêu?",
      "options": [],
      "answer": "4060",
      "solution": "Xét hàm số $y = \\dfrac{5x + 2026}{x - 2025}$. Tập xác định: $D = \\mathbb{R} \\setminus \\{2025\\}$.\n\t\t\\begin{itemize}\n\t\t\t\\item Tiệm cận đứng: Ta có $\\lim\\limits_{x \\to 2025^+} y = +\\infty$ và $\\lim\\limits_{x \\to 2025^-} y = -\\infty$.\\\\\n\t\t\tVậy đường tiệm cận đứng của đồ thị hàm số là đường thẳng $x = 2025$.\n\t\t\t\\item Tiệm cận ngang: Ta có\n\t\t\t\\[\\lim\\limits_{x \\to \\pm\\infty} y = \\lim\\limits_{x \\to \\pm\\infty} \\dfrac{5x + 2026}{x - 2025} = \\lim\\limits_{x \\to \\pm\\infty} \\dfrac{5 + \\dfrac{2026}{x}}{1 - \\dfrac{2025}{x}} = 5.\\]\n\t\t\tVậy đường tiệm cận ngang của đồ thị hàm số là đường thẳng $y = 5$.\n\t\t\t\\item Các trục tọa độ là các đường thẳng $x = 0$ (trục $Oy$) và $y = 0$ (trục $Ox$).\\\\\n\t\t\tBốn đường thẳng $x = 2025$, $y = 5$, $x = 0$ và $y = 0$ tạo thành một hình chữ nhật có các đỉnh tại $(0; 0)$, $(2025; 0)$, $(2025; 5)$ và $(0; 5)$.\n\t\t\\end{itemize}\n\t\tHình chữ nhật này có chiều dài là $2025 - 0 = 2025$ và chiều rộng là $5 - 0 = 5$.\\\\\n\t\tChu vi của hình chữ nhật là $P = 2 \\cdot (2025 + 5) = 2 \\cdot 2030 = 4060$.",
      "rawLatex": "\\begin{ex}%[2D1H3-1][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 4]\n\tĐường tiệm cận đứng và đường tiệm cận ngang của đồ thị hàm số $y = \\dfrac{5x + 2026}{x - 2025}$ cùng với hai trục tọa độ tạo thành hình chữ nhật có chu vi bằng bao nhiêu?\n\t\\shortans{4060}\n\t\\loigiai{\n\t\tXét hàm số $y = \\dfrac{5x + 2026}{x - 2025}$. Tập xác định: $D = \\mathbb{R} \\setminus \\{2025\\}$.\n\t\t\\begin{itemize}\n\t\t\t\\item Tiệm cận đứng: Ta có $\\lim\\limits_{x \\to 2025^+} y = +\\infty$ và $\\lim\\limits_{x \\to 2025^-} y = -\\infty$.\\\\\n\t\t\tVậy đường tiệm cận đứng của đồ thị hàm số là đường thẳng $x = 2025$.\n\t\t\t\\item Tiệm cận ngang: Ta có\n\t\t\t\\[\\lim\\limits_{x \\to \\pm\\infty} y = \\lim\\limits_{x \\to \\pm\\infty} \\dfrac{5x + 2026}{x - 2025} = \\lim\\limits_{x \\to \\pm\\infty} \\dfrac{5 + \\dfrac{2026}{x}}{1 - \\dfrac{2025}{x}} = 5.\\]\n\t\t\tVậy đường tiệm cận ngang của đồ thị hàm số là đường thẳng $y = 5$.\n\t\t\t\\item Các trục tọa độ là các đường thẳng $x = 0$ (trục $Oy$) và $y = 0$ (trục $Ox$).\\\\\n\t\t\tBốn đường thẳng $x = 2025$, $y = 5$, $x = 0$ và $y = 0$ tạo thành một hình chữ nhật có các đỉnh tại $(0; 0)$, $(2025; 0)$, $(2025; 5)$ và $(0; 5)$.\n\t\t\\end{itemize}\n\t\tHình chữ nhật này có chiều dài là $2025 - 0 = 2025$ và chiều rộng là $5 - 0 = 5$.\\\\\n\t\tChu vi của hình chữ nhật là $P = 2 \\cdot (2025 + 5) = 2 \\cdot 2030 = 4060$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "b304948221",
      "id6": "2D1V5-3",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "5",
      "lessonName": "Bài 5. Ứng dụng đạo hàm giải quyết vấn đề thực tiễn",
      "level": "V",
      "form": "3",
      "qtype": "SA",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 4",
      "figures": [],
      "stem": "Một quần thể vi khuẩn được nuôi cấy trong phòng thí nghiệm. Nồng độ dinh dưỡng $S$ (đơn vị $\\text{mg/l}$) thay đổi theo thời gian $t$ giờ ($t \\ge 0$) được mô hình hóa bởi hàm số $S(t) = \\dfrac{10t + 5}{t + 1}$. Biết rằng tốc độ sinh trưởng $V$ của vi khuẩn phụ thuộc vào nồng độ dinh dưỡng theo hàm số $V(S) = \\dfrac{5S}{S + 2}$. Khi thời gian $t$ kéo dài, tốc độ sinh trưởng $V$ tăng dần và ổn định quanh một ngưỡng $K$ nhất định. Hỏi sau bao nhiêu \\textbf{phút} thì tốc độ sinh trưởng của vi khuẩn đạt $90\\%$ của ngưỡng $K$ đó?",
      "options": [],
      "answer": "15",
      "solution": "Khi thời gian $t$ kéo dài thì ta có\n\t\t\\[\\lim\\limits_{t \\to +\\infty} S(t) = \\lim\\limits_{t \\to +\\infty} \\dfrac{10t + 5}{t + 1} = 10.\\]\n\t\tDo đó\n\t\t\\[\\lim\\limits_{t \\to +\\infty} V(t) = \\lim\\limits_{S \\to 10} V(S) = \\lim\\limits_{S \\to 10} \\dfrac{5S}{S + 2} = \\dfrac{5 \\cdot 10}{10 + 2} = \\dfrac{25}{6}.\\]\n\t\tSuy ra $K = \\dfrac{25}{6}$.\\\\\n\t\tTa có $V(S) = 90\\% \\cdot \\dfrac{25}{6} = \\dfrac{15}{4}$.\\\\\n\t\tKhi đó $\\dfrac{5S}{S + 2} = \\dfrac{15}{4} \\Leftrightarrow S = 6$.\\\\\n\t\tSuy ra\n\t\t\\[S = 6 \\Leftrightarrow \\dfrac{10t + 5}{t + 1} = 6 \\Leftrightarrow 10t + 5 = 6t + 6 \\Leftrightarrow t = \\dfrac{1}{4} = 0{,}25\\text{ h} = 15\\text{ phút}.\\]",
      "rawLatex": "\\begin{ex}%[2D1V5-3][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 4]\n\tMột quần thể vi khuẩn được nuôi cấy trong phòng thí nghiệm. Nồng độ dinh dưỡng $S$ (đơn vị $\\text{mg/l}$) thay đổi theo thời gian $t$ giờ ($t \\ge 0$) được mô hình hóa bởi hàm số $S(t) = \\dfrac{10t + 5}{t + 1}$. Biết rằng tốc độ sinh trưởng $V$ của vi khuẩn phụ thuộc vào nồng độ dinh dưỡng theo hàm số $V(S) = \\dfrac{5S}{S + 2}$. Khi thời gian $t$ kéo dài, tốc độ sinh trưởng $V$ tăng dần và ổn định quanh một ngưỡng $K$ nhất định. Hỏi sau bao nhiêu \\textbf{phút} thì tốc độ sinh trưởng của vi khuẩn đạt $90\\%$ của ngưỡng $K$ đó?\n\t\\shortans{15}\n\t\\loigiai{\n\t\tKhi thời gian $t$ kéo dài thì ta có\n\t\t\\[\\lim\\limits_{t \\to +\\infty} S(t) = \\lim\\limits_{t \\to +\\infty} \\dfrac{10t + 5}{t + 1} = 10.\\]\n\t\tDo đó\n\t\t\\[\\lim\\limits_{t \\to +\\infty} V(t) = \\lim\\limits_{S \\to 10} V(S) = \\lim\\limits_{S \\to 10} \\dfrac{5S}{S + 2} = \\dfrac{5 \\cdot 10}{10 + 2} = \\dfrac{25}{6}.\\]\n\t\tSuy ra $K = \\dfrac{25}{6}$.\\\\\n\t\tTa có $V(S) = 90\\% \\cdot \\dfrac{25}{6} = \\dfrac{15}{4}$.\\\\\n\t\tKhi đó $\\dfrac{5S}{S + 2} = \\dfrac{15}{4} \\Leftrightarrow S = 6$.\\\\\n\t\tSuy ra\n\t\t\\[S = 6 \\Leftrightarrow \\dfrac{10t + 5}{t + 1} = 6 \\Leftrightarrow 10t + 5 = 6t + 6 \\Leftrightarrow t = \\dfrac{1}{4} = 0{,}25\\text{ h} = 15\\text{ phút}.\\]\n\t}\n\\end{ex}"
    },
    {
      "uid": "d4e9a13c91",
      "id6": "2D1V5-1",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "5",
      "lessonName": "Bài 5. Ứng dụng đạo hàm giải quyết vấn đề thực tiễn",
      "level": "V",
      "form": "1",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 4",
      "figures": [],
      "stem": "Một doanh nghiệp mua một chiếc máy giá $5\\,000$ USD để sản xuất $x$ (kg) sản phẩm loại A; mỗi kg sản phẩm cần nguyên liệu giá $4$ USD.\n\t\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\\item Viết công thức tổng chi phí $C(x)$ và chi phí trung bình $T(x)$ cho mỗi kg sản phẩm.\n\t\t\\item Chứng minh chi phí trung bình cho mỗi kg giảm khi số lượng sản xuất tăng.\n\t\t\\item Tìm tiệm cận ngang của đồ thị hàm số $y = T(x)$ và nêu ý nghĩa. Có thể nói chi phí trung bình nhỏ nhất là $4{,}1\\text{ USD/kg}$ hay không?\n\t\\end{enumerate}",
      "options": [],
      "answer": "",
      "solution": "\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.6em, itemsep=2pt, topsep=2pt]\n\t\t\t\\item $C(x) = 5\\,000 + 4x$ (USD), $T(x) = \\dfrac{5\\,000 + 4x}{x} = 4 + \\dfrac{5\\,000}{x}$ (USD/kg), $x > 0$.\n\t\t\t\\item $T'(x) = -\\dfrac{5\\,000}{x^2} < 0$ với mọi $x > 0$ nên $T$ nghịch biến trên $(0; +\\infty)$.\\\\\n\t\t\tBảng biến thiên:\n\t\t\t\\begin{center}\n\t\t\t\t\\begin{tikzpicture}\n\t\t\t\t\t\\tkzTabInit[nocadre=false, lgt=1.2, espcl=3, deltacl=0.5]\n\t\t\t\t\t{$x$/0.7, $T'(x)$/0.7, $T(x)$/2}\n\t\t\t\t\t{$0$, $+\\infty$}\n\t\t\t\t\t\\tkzTabLine{,-,}\n\t\t\t\t\t\\tkzTabVar{+/$+\\infty$, -/$4$}\n\t\t\t\t\\end{tikzpicture}\n\t\t\t\\end{center}\n\t\t\t\\item $\\lim\\limits_{x \\to +\\infty} T(x) = 4$ nên $y = 4$ là tiệm cận ngang: khi sản xuất rất nhiều, chi phí trung bình mỗi kg tiến dần về $4$ USD nhưng luôn lớn hơn $4$ USD.\\\\\n\t\t\tKhông thể nói chi phí nhỏ nhất là $4{,}1$ USD vì chẳng hạn $T\\left(10^5\\right) = 4{,}05 < 4{,}1$; thực tế $T$ không có giá trị nhỏ nhất trên $(0; +\\infty)$.\n\t\t\\end{enumerate}",
      "rawLatex": "\\begin{ex}%[2D1V5-1][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 4]\n\tMột doanh nghiệp mua một chiếc máy giá $5\\,000$ USD để sản xuất $x$ (kg) sản phẩm loại A; mỗi kg sản phẩm cần nguyên liệu giá $4$ USD.\n\t\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\\item Viết công thức tổng chi phí $C(x)$ và chi phí trung bình $T(x)$ cho mỗi kg sản phẩm.\n\t\t\\item Chứng minh chi phí trung bình cho mỗi kg giảm khi số lượng sản xuất tăng.\n\t\t\\item Tìm tiệm cận ngang của đồ thị hàm số $y = T(x)$ và nêu ý nghĩa. Có thể nói chi phí trung bình nhỏ nhất là $4{,}1\\text{ USD/kg}$ hay không?\n\t\\end{enumerate}\n\t\\loigiai{\n\t\t\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.6em, itemsep=2pt, topsep=2pt]\n\t\t\t\\item $C(x) = 5\\,000 + 4x$ (USD), $T(x) = \\dfrac{5\\,000 + 4x}{x} = 4 + \\dfrac{5\\,000}{x}$ (USD/kg), $x > 0$.\n\t\t\t\\item $T'(x) = -\\dfrac{5\\,000}{x^2} < 0$ với mọi $x > 0$ nên $T$ nghịch biến trên $(0; +\\infty)$.\\\\\n\t\t\tBảng biến thiên:\n\t\t\t\\begin{center}\n\t\t\t\t\\begin{tikzpicture}\n\t\t\t\t\t\\tkzTabInit[nocadre=false, lgt=1.2, espcl=3, deltacl=0.5]\n\t\t\t\t\t{$x$/0.7, $T'(x)$/0.7, $T(x)$/2}\n\t\t\t\t\t{$0$, $+\\infty$}\n\t\t\t\t\t\\tkzTabLine{,-,}\n\t\t\t\t\t\\tkzTabVar{+/$+\\infty$, -/$4$}\n\t\t\t\t\\end{tikzpicture}\n\t\t\t\\end{center}\n\t\t\t\\item $\\lim\\limits_{x \\to +\\infty} T(x) = 4$ nên $y = 4$ là tiệm cận ngang: khi sản xuất rất nhiều, chi phí trung bình mỗi kg tiến dần về $4$ USD nhưng luôn lớn hơn $4$ USD.\\\\\n\t\t\tKhông thể nói chi phí nhỏ nhất là $4{,}1$ USD vì chẳng hạn $T\\left(10^5\\right) = 4{,}05 < 4{,}1$; thực tế $T$ không có giá trị nhỏ nhất trên $(0; +\\infty)$.\n\t\t\\end{enumerate}\n\t}\n\\end{ex}"
    },
    {
      "uid": "8270af3f5e",
      "id6": "2D1V3-1",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "3",
      "lessonName": "Bài 3. Đường tiệm cận của đồ thị hàm số",
      "level": "V",
      "form": "1",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 4",
      "figures": [],
      "stem": "Cho hàm số $f(x) = \\dfrac{x^2 - x - 1}{x + 1}$ có đồ thị $(C)$ và điểm $A(-1; -3)$.\n\t\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\\item Tính $f'(x)$ và tìm số điểm cực trị của hàm số.\n\t\t\\item Tìm các đường tiệm cận của $(C)$. Chứng tỏ $A$ là giao điểm của hai đường tiệm cận.\n\t\t\\item Xét điểm $M$ thuộc $(C)$. Tìm giá trị nhỏ nhất của độ dài đoạn $AM$ (làm tròn đến hàng phần nghìn). Có phải $AM$ luôn lớn hơn $2{,}2$ không?\n\t\\end{enumerate}",
      "options": [],
      "answer": "",
      "solution": "\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.6em, itemsep=2pt, topsep=2pt]\n\t\t\t\\item $f'(x) = \\dfrac{(2x - 1)(x + 1) - (x^2 - x - 1)}{(x + 1)^2} = \\dfrac{x^2 + 2x}{(x + 1)^2}$;\\\\\n\t\t\t$f'(x) = 0 \\Leftrightarrow x = 0$ hoặc $x = -2$, đều là nghiệm đơn.\\\\\n\t\t\tHàm số có $2$ điểm cực trị.\\\\\n\t\t\tBảng biến thiên:\n\t\t\t\\begin{center}\n\t\t\t\t\\begin{tikzpicture}\n\t\t\t\t\t\\tkzTabInit[nocadre=false, lgt=1.2, espcl=2, deltacl=0.5]\n\t\t\t\t\t{$x$/0.7, $f'(x)$/0.7, $f(x)$/2}\n\t\t\t\t\t{$-\\infty$, $-2$, $-1$, $0$, $+\\infty$}\n\t\t\t\t\t\\tkzTabLine{,+,0,-,d,-,0,+,}\n\t\t\t\t\t\\tkzTabVar{-/$-\\infty$, +/$-5$, -D+/$-\\infty$/$+\\infty$, -/$-1$, +/$+\\infty$}\n\t\t\t\t\\end{tikzpicture}\n\t\t\t\\end{center}\n\t\t\t\\item $f(x) = x - 2 + \\dfrac{1}{x + 1}$.\\\\\n\t\t\tTiệm cận đứng $x = -1$, tiệm cận xiên $y = x - 2$.\\\\\n\t\t\tHai đường này cắt nhau tại điểm có hoành độ $-1$, tung độ $-1 - 2 = -3$, chính là $A(-1; -3)$.\n\t\t\t\\item Đặt $t = x + 1 \\ne 0$.\\\\\n\t\t\tKhi đó $M\\left(t - 1; t - 3 + \\dfrac{1}{t}\\right)$ nên $AM^2 = t^2 + \\left(t + \\dfrac{1}{t}\\right)^2 = 2t^2 + \\dfrac{1}{t^2} + 2$.\\\\\n\t\t\tĐặt $u = t^2 > 0$, xét $g(u) = 2u + \\dfrac{1}{u} + 2$: $g'(u) = 2 - \\dfrac{1}{u^2} = 0 \\Leftrightarrow u = \\dfrac{1}{\\sqrt{2}}$; $g' < 0$ trên $\\left(0; \\dfrac{1}{\\sqrt{2}}\\right)$, $g' > 0$ trên $\\left(\\dfrac{1}{\\sqrt{2}}; +\\infty\\right)$ nên $\\min g = g\\left(\\dfrac{1}{\\sqrt{2}}\\right) = 2 + 2\\sqrt{2}$.\\\\\n\t\t\tVậy $AM$ nhỏ nhất bằng $\\sqrt{2 + 2\\sqrt{2}} \\approx 2{,}197 < 2{,}2$; do đó $AM$ không phải luôn lớn hơn $2{,}2$.\n\t\t\\end{enumerate}",
      "rawLatex": "\\begin{ex}%[2D1V3-1][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 4]\n\tCho hàm số $f(x) = \\dfrac{x^2 - x - 1}{x + 1}$ có đồ thị $(C)$ và điểm $A(-1; -3)$.\n\t\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\\item Tính $f'(x)$ và tìm số điểm cực trị của hàm số.\n\t\t\\item Tìm các đường tiệm cận của $(C)$. Chứng tỏ $A$ là giao điểm của hai đường tiệm cận.\n\t\t\\item Xét điểm $M$ thuộc $(C)$. Tìm giá trị nhỏ nhất của độ dài đoạn $AM$ (làm tròn đến hàng phần nghìn). Có phải $AM$ luôn lớn hơn $2{,}2$ không?\n\t\\end{enumerate}\n\t\\loigiai{\n\t\t\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.6em, itemsep=2pt, topsep=2pt]\n\t\t\t\\item $f'(x) = \\dfrac{(2x - 1)(x + 1) - (x^2 - x - 1)}{(x + 1)^2} = \\dfrac{x^2 + 2x}{(x + 1)^2}$;\\\\\n\t\t\t$f'(x) = 0 \\Leftrightarrow x = 0$ hoặc $x = -2$, đều là nghiệm đơn.\\\\\n\t\t\tHàm số có $2$ điểm cực trị.\\\\\n\t\t\tBảng biến thiên:\n\t\t\t\\begin{center}\n\t\t\t\t\\begin{tikzpicture}\n\t\t\t\t\t\\tkzTabInit[nocadre=false, lgt=1.2, espcl=2, deltacl=0.5]\n\t\t\t\t\t{$x$/0.7, $f'(x)$/0.7, $f(x)$/2}\n\t\t\t\t\t{$-\\infty$, $-2$, $-1$, $0$, $+\\infty$}\n\t\t\t\t\t\\tkzTabLine{,+,0,-,d,-,0,+,}\n\t\t\t\t\t\\tkzTabVar{-/$-\\infty$, +/$-5$, -D+/$-\\infty$/$+\\infty$, -/$-1$, +/$+\\infty$}\n\t\t\t\t\\end{tikzpicture}\n\t\t\t\\end{center}\n\t\t\t\\item $f(x) = x - 2 + \\dfrac{1}{x + 1}$.\\\\\n\t\t\tTiệm cận đứng $x = -1$, tiệm cận xiên $y = x - 2$.\\\\\n\t\t\tHai đường này cắt nhau tại điểm có hoành độ $-1$, tung độ $-1 - 2 = -3$, chính là $A(-1; -3)$.\n\t\t\t\\item Đặt $t = x + 1 \\ne 0$.\\\\\n\t\t\tKhi đó $M\\left(t - 1; t - 3 + \\dfrac{1}{t}\\right)$ nên $AM^2 = t^2 + \\left(t + \\dfrac{1}{t}\\right)^2 = 2t^2 + \\dfrac{1}{t^2} + 2$.\\\\\n\t\t\tĐặt $u = t^2 > 0$, xét $g(u) = 2u + \\dfrac{1}{u} + 2$: $g'(u) = 2 - \\dfrac{1}{u^2} = 0 \\Leftrightarrow u = \\dfrac{1}{\\sqrt{2}}$; $g' < 0$ trên $\\left(0; \\dfrac{1}{\\sqrt{2}}\\right)$, $g' > 0$ trên $\\left(\\dfrac{1}{\\sqrt{2}}; +\\infty\\right)$ nên $\\min g = g\\left(\\dfrac{1}{\\sqrt{2}}\\right) = 2 + 2\\sqrt{2}$.\\\\\n\t\t\tVậy $AM$ nhỏ nhất bằng $\\sqrt{2 + 2\\sqrt{2}} \\approx 2{,}197 < 2{,}2$; do đó $AM$ không phải luôn lớn hơn $2{,}2$.\n\t\t\\end{enumerate}\n\t}\n\\end{ex}"
    },
    {
      "uid": "05542c4da9",
      "id6": "2D1H3-1",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "3",
      "lessonName": "Bài 3. Đường tiệm cận của đồ thị hàm số",
      "level": "H",
      "form": "1",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 4",
      "figures": [],
      "stem": "Tìm tiệm cận đứng và tiệm cận xiên của đồ thị các hàm số sau:\n\t\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\\item $y = \\dfrac{x^2 - x - 5}{x - 2}$;\n\t\t\\item $y = \\dfrac{3x^2 + 8x - 2}{x + 3}$.\n\t\\end{enumerate}",
      "options": [],
      "answer": "",
      "solution": "\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.6em, itemsep=2pt, topsep=2pt]\n\t\t\t\\item Tập xác định: $D = \\mathbb{R} \\setminus \\{2\\}$.\\\\\n\t\t\tChia tử cho mẫu: $y = x + 1 - \\dfrac{3}{x - 2}$.\\\\\n\t\t\t$\\lim\\limits_{x \\to \\pm\\infty} \\left[y - (x + 1)\\right] = \\lim\\limits_{x \\to \\pm\\infty} \\left(-\\dfrac{3}{x - 2}\\right) = 0$ nên $y = x + 1$ là tiệm cận xiên.\\\\\n\t\t\t$\\lim\\limits_{x \\to 2^+} y = -\\infty$ nên $x = 2$ là tiệm cận đứng.\n\t\t\t\\item Tập xác định: $D = \\mathbb{R} \\setminus \\{-3\\}$.\\\\\n\t\t\tChia tử cho mẫu: $y = 3x - 1 + \\dfrac{1}{x + 3}$.\\\\\n\t\t\t$\\lim\\limits_{x \\to \\pm\\infty} \\left[y - (3x - 1)\\right] = \\lim\\limits_{x \\to \\pm\\infty} \\dfrac{1}{x + 3} = 0$ nên $y = 3x - 1$ là tiệm cận xiên.\\\\\n\t\t\t$\\lim\\limits_{x \\to -3^+} y = +\\infty$ nên $x = -3$ là tiệm cận đứng.\n\t\t\\end{enumerate}",
      "rawLatex": "\\begin{ex}%[2D1H3-1][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 4]\n\tTìm tiệm cận đứng và tiệm cận xiên của đồ thị các hàm số sau:\n\t\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\\item $y = \\dfrac{x^2 - x - 5}{x - 2}$;\n\t\t\\item $y = \\dfrac{3x^2 + 8x - 2}{x + 3}$.\n\t\\end{enumerate}\n\t\\loigiai{\n\t\t\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.6em, itemsep=2pt, topsep=2pt]\n\t\t\t\\item Tập xác định: $D = \\mathbb{R} \\setminus \\{2\\}$.\\\\\n\t\t\tChia tử cho mẫu: $y = x + 1 - \\dfrac{3}{x - 2}$.\\\\\n\t\t\t$\\lim\\limits_{x \\to \\pm\\infty} \\left[y - (x + 1)\\right] = \\lim\\limits_{x \\to \\pm\\infty} \\left(-\\dfrac{3}{x - 2}\\right) = 0$ nên $y = x + 1$ là tiệm cận xiên.\\\\\n\t\t\t$\\lim\\limits_{x \\to 2^+} y = -\\infty$ nên $x = 2$ là tiệm cận đứng.\n\t\t\t\\item Tập xác định: $D = \\mathbb{R} \\setminus \\{-3\\}$.\\\\\n\t\t\tChia tử cho mẫu: $y = 3x - 1 + \\dfrac{1}{x + 3}$.\\\\\n\t\t\t$\\lim\\limits_{x \\to \\pm\\infty} \\left[y - (3x - 1)\\right] = \\lim\\limits_{x \\to \\pm\\infty} \\dfrac{1}{x + 3} = 0$ nên $y = 3x - 1$ là tiệm cận xiên.\\\\\n\t\t\t$\\lim\\limits_{x \\to -3^+} y = +\\infty$ nên $x = -3$ là tiệm cận đứng.\n\t\t\\end{enumerate}\n\t}\n\\end{ex}"
    },
    {
      "uid": "710ab7de57",
      "id6": "2D1N4-1",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "4",
      "lessonName": "Bài 4. Khảo sát sự biến thiên và vẽ đồ thị của hàm số",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 5",
      "figures": [
        "figures/fig_282cb5077678.svg"
      ],
      "stem": "Bảng biến thiên dưới đây là của hàm số nào trong bốn hàm số được liệt kê ở bốn phương án A, B, C, D?",
      "options": [
        {
          "label": "A",
          "text": "$y = x^3 - 3x^2 - 1$.",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$y = x^3 + 3x^2 + 1$.",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$y = -x^3 - 3x^2 - 1$.",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$y = -x^3 + 3x^2 - 1$.",
          "isTrue": true
        }
      ],
      "answer": "D",
      "solution": "Ta có đồ thị hàm số đi qua các điểm $(0; -1)$ và $(2; 3)$ nên chọn $y = -x^3 + 3x^2 - 1$.",
      "rawLatex": "\\begin{ex}%[2D1N4-1][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 5]\n\tBảng biến thiên dưới đây là của hàm số nào trong bốn hàm số được liệt kê ở bốn phương án A, B, C, D?\n\t\\begin{center}\n\t\t\\begin{tikzpicture}\n\t\t\t\\tkzTabInit[nocadre=false,lgt=1.2,espcl=2.2,deltacl=0.5]\n\t\t\t{$x$ /0.7,$y'$ /0.7,$y$ /2.0}\n\t\t\t{$-\\infty$,$0$,$2$,$+\\infty$}\n\t\t\t\\tkzTabLine{ ,-,0,+,0,-, }\n\t\t\t\\tkzTabVar{+/$+\\infty$,-/$-1$,+/$3$,-/$-\\infty$}\n\t\t\\end{tikzpicture}\n\t\\end{center}\n\t\\choice\n\t{$y = x^3 - 3x^2 - 1$.}\n\t{$y = x^3 + 3x^2 + 1$.}\n\t{$y = -x^3 - 3x^2 - 1$.}\n\t{\\True $y = -x^3 + 3x^2 - 1$.}\n\t\\loigiai{\n\t\tTa có đồ thị hàm số đi qua các điểm $(0; -1)$ và $(2; 3)$ nên chọn $y = -x^3 + 3x^2 - 1$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "d061130801",
      "id6": "2D1N4-1",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "4",
      "lessonName": "Bài 4. Khảo sát sự biến thiên và vẽ đồ thị của hàm số",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 5",
      "figures": [
        "figures/fig_eb9fe73a7890.svg"
      ],
      "stem": "Đường cong trong hình vẽ bên là của đồ thị hàm số nào sau đây?",
      "options": [
        {
          "label": "A",
          "text": "$y = \\dfrac{x + 2}{x - 2}$.",
          "isTrue": true
        },
        {
          "label": "B",
          "text": "$y = -x^3 + 3x^2 - 1$.",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$y = \\dfrac{x - 1}{x - 2}$.",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$y = x^4 - 3x^2 + 2$.",
          "isTrue": false
        }
      ],
      "answer": "A",
      "solution": "Đồ thị hàm số có tiệm cận đứng $x = 2$ và tiệm cận ngang $y = 1$.\\\\\n\t\tĐồ thị hàm số cắt trục $Oy$ tại điểm có tung độ âm.\\\\\n\t\tVới hàm số $y = \\dfrac{x + 2}{x - 2}$, ta có $x = 0$ suy ra $y = \\dfrac{0 + 2}{0 - 2} = -1 < 0$.\\\\\n\t\tVậy đường cong trong hình vẽ bên là của đồ thị hàm số $y = \\dfrac{x + 2}{x - 2}$.",
      "rawLatex": "\\begin{ex}%[2D1N4-1][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 5]\n\tĐường cong trong hình vẽ bên là của đồ thị hàm số nào sau đây?\n\t\\begin{center}\n\t\t\\begin{tikzpicture}[scale=0.65,>=stealth]\n\t\t\t\\draw[->] (-3.5,0) -- (6.2,0) node[below] {$x$};\n\t\t\t\\draw[->] (0,-3.2) -- (0,5.2) node[left] {$y$};\n\t\t\t\\draw[dashed] (2,-3.0) -- (2,4.9);\n\t\t\t\\draw[dashed] (-3.3,1) -- (5.9,1);\n\t\t\t\\draw[thick,smooth,samples=100,domain=-3.2:1.05] plot (\\x,{(\\x+2)/(\\x-2)});\n\t\t\t\\draw[thick,smooth,samples=100,domain=2.95:5.9] plot (\\x,{(\\x+2)/(\\x-2)});\n\t\t\t\\node[below left,font=\\footnotesize] at (0,0) {$O$};\n\t\t\t\\node[above left,font=\\footnotesize] at (0,1) {$1$};\n\t\t\t\\node[below right,font=\\footnotesize] at (2,0) {$2$};\n\t\t\\end{tikzpicture}\n\t\\end{center}\n\t\\choice\n\t{\\True $y = \\dfrac{x + 2}{x - 2}$.}\n\t{$y = -x^3 + 3x^2 - 1$.}\n\t{$y = \\dfrac{x - 1}{x - 2}$.}\n\t{$y = x^4 - 3x^2 + 2$.}\n\t\\loigiai{\n\t\tĐồ thị hàm số có tiệm cận đứng $x = 2$ và tiệm cận ngang $y = 1$.\\\\\n\t\tĐồ thị hàm số cắt trục $Oy$ tại điểm có tung độ âm.\\\\\n\t\tVới hàm số $y = \\dfrac{x + 2}{x - 2}$, ta có $x = 0$ suy ra $y = \\dfrac{0 + 2}{0 - 2} = -1 < 0$.\\\\\n\t\tVậy đường cong trong hình vẽ bên là của đồ thị hàm số $y = \\dfrac{x + 2}{x - 2}$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "d2cc9fb9ab",
      "id6": "2D1N4-1",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "4",
      "lessonName": "Bài 4. Khảo sát sự biến thiên và vẽ đồ thị của hàm số",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 5",
      "figures": [
        "figures/fig_1779aa4b4baa.svg"
      ],
      "stem": "Đồ thị của hàm số nào dưới đây có dạng đường cong như hình bên?",
      "options": [
        {
          "label": "A",
          "text": "$y = -x^3 + 3x^2 - 1$.",
          "isTrue": true
        },
        {
          "label": "B",
          "text": "$y = x^3 - 3x^2 - 1$.",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$y = \\dfrac{x^2 - 3x + 1}{x - 1}$.",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$y = \\dfrac{x + 1}{x - 1}$.",
          "isTrue": false
        }
      ],
      "answer": "A",
      "solution": "Dựa vào đồ thị, ta thấy đây là đồ thị của hàm số bậc ba có dạng $y = ax^3 + bx^2 + cx + d$ với $a < 0$.",
      "rawLatex": "\\begin{ex}%[2D1N4-1][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 5]\n\tĐồ thị của hàm số nào dưới đây có dạng đường cong như hình bên?\n\t\\begin{center}\n\t\t\\begin{tikzpicture}[xscale=0.8,yscale=0.6,>=stealth]\n\t\t\t\\draw[->] (-1.3,0) -- (3.5,0) node[below] {$x$};\n\t\t\t\\draw[->] (0,-2.2) -- (0,4.2) node[left] {$y$};\n\t\t\t\\draw[thick,smooth,samples=100,domain=-0.88:3.08] plot (\\x,{-(\\x)^3 + 3*(\\x)^2 - 1});\n\t\t\t\\node[above right,font=\\footnotesize] at (0,0) {$O$};\n\t\t\\end{tikzpicture}\n\t\\end{center}\n\t\\choice\n\t{\\True $y = -x^3 + 3x^2 - 1$.}\n\t{$y = x^3 - 3x^2 - 1$.}\n\t{$y = \\dfrac{x^2 - 3x + 1}{x - 1}$.}\n\t{$y = \\dfrac{x + 1}{x - 1}$.}\n\t\\loigiai{\n\t\tDựa vào đồ thị, ta thấy đây là đồ thị của hàm số bậc ba có dạng $y = ax^3 + bx^2 + cx + d$ với $a < 0$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "3a225d2133",
      "id6": "2D1N4-1",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "4",
      "lessonName": "Bài 4. Khảo sát sự biến thiên và vẽ đồ thị của hàm số",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 5",
      "figures": [
        "figures/fig_0f728c22365f.svg"
      ],
      "stem": "Hình vẽ bên là đồ thị của hàm số nào sau đây?",
      "options": [
        {
          "label": "A",
          "text": "$y = x^3 + 3x^2 - 2$.",
          "isTrue": true
        },
        {
          "label": "B",
          "text": "$y = -x^3 + 3x^2 - 2$.",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$y = x^3 - 3x^2 - 2$.",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$y = \\dfrac{1}{2}x^3 + \\dfrac{3}{2}x^2 - 2$.",
          "isTrue": false
        }
      ],
      "answer": "A",
      "solution": "Đường cong ở hình vẽ đi qua điểm $(-2; 2)$ nên là đồ thị của hàm số $y = x^3 + 3x^2 - 2$.",
      "rawLatex": "\\begin{ex}%[2D1N4-1][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 5]\n\tHình vẽ bên là đồ thị của hàm số nào sau đây?\n\t\\begin{center}\n\t\t\\begin{tikzpicture}[xscale=0.85,yscale=0.7,>=stealth]\n\t\t\t\\draw[->] (-3.4,0) -- (1.6,0) node[below] {$x$};\n\t\t\t\\draw[->] (0,-3.0) -- (0,3.2) node[left] {$y$};\n\t\t\t\\draw[thick,smooth,samples=100,domain=-3.05:1.05] plot (\\x,{(\\x)^3 + 3*(\\x)^2 - 2});\n\t\t\t\\draw[dashed] (-2,0) -- (-2,2) -- (0,2);\n\t\t\t\\node[below right,font=\\footnotesize] at (0,0) {$O$};\n\t\t\t\\node[below,font=\\footnotesize] at (-2,0) {$-2$};\n\t\t\t\\node[above right,font=\\footnotesize] at (-1,0) {$-1$};\n\t\t\t\\node[right,font=\\footnotesize] at (0,2) {$2$};\n\t\t\t\\node[below left,font=\\footnotesize] at (0,-2) {$-2$};\n\t\t\\end{tikzpicture}\n\t\\end{center}\n\t\\choice\n\t{\\True $y = x^3 + 3x^2 - 2$.}\n\t{$y = -x^3 + 3x^2 - 2$.}\n\t{$y = x^3 - 3x^2 - 2$.}\n\t{$y = \\dfrac{1}{2}x^3 + \\dfrac{3}{2}x^2 - 2$.}\n\t\\loigiai{\n\t\tĐường cong ở hình vẽ đi qua điểm $(-2; 2)$ nên là đồ thị của hàm số $y = x^3 + 3x^2 - 2$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "8790821b86",
      "id6": "2D1H4-3",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "4",
      "lessonName": "Bài 4. Khảo sát sự biến thiên và vẽ đồ thị của hàm số",
      "level": "H",
      "form": "3",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 5",
      "figures": [
        "figures/fig_7398c34350ac.svg"
      ],
      "stem": "Cho hàm số $y = f(x)$ liên tục trên $\\mathbb{R}$ có đồ thị như hình vẽ bên dưới. Số điểm cực trị của hàm số $y = |f(x)|$ là",
      "options": [
        {
          "label": "A",
          "text": "$4$.",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$3$.",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$5$.",
          "isTrue": true
        },
        {
          "label": "D",
          "text": "$6$.",
          "isTrue": false
        }
      ],
      "answer": "C",
      "solution": "Từ đồ thị, hàm số $y = f(x)$ có $2$ điểm cực trị ($x = 1$, $x = 3$) và phương trình $f(x) = 0$ có $3$ nghiệm phân biệt (đồ thị cắt trục hoành tại $3$ điểm, khác các điểm cực trị).\\\\\n\t\tĐồ thị $y = |f(x)|$ có được bằng cách giữ phần đồ thị $y = f(x)$ phía trên trục hoành và lấy đối xứng phần phía dưới qua trục hoành.\\\\\n\t\tKhi đó $y = |f(x)|$ có các điểm cực trị là $2$ điểm cực trị của $f$ và $3$ giao điểm với trục hoành (đều là điểm cực tiểu).\\\\\n\t\tVậy hàm số $y = |f(x)|$ có $5$ điểm cực trị.",
      "rawLatex": "\\begin{ex}%[2D1H4-3][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 5]\n\tCho hàm số $y = f(x)$ liên tục trên $\\mathbb{R}$ có đồ thị như hình vẽ bên dưới. Số điểm cực trị của hàm số $y = |f(x)|$ là\n\t\\begin{center}\n\t\t\\begin{tikzpicture}[xscale=0.75,yscale=0.65,>=stealth]\n\t\t\t\\draw[->] (-2.4,0) -- (4.9,0) node[below] {$x$};\n\t\t\t\\draw[->] (0,-3.3) -- (0,3.4) node[left] {$y$};\n\t\t\t\\draw[thick,blue,smooth,samples=120,domain=-0.12:4.13] plot (\\x,{(\\x)^3 - 6*(\\x)^2 + 9*\\x - 2});\n\t\t\t\\draw[dashed] (0,2) -- (1,2);\n\t\t\t\\foreach \\x in {-2,2,4}{\\draw (\\x,0.08)--(\\x,-0.08);}\n\t\t\t\\foreach \\y in {-2,2}{\\draw (0.08,\\y)--(-0.08,\\y);}\n\t\t\t\\node[below left,font=\\footnotesize] at (0,0) {$O$};\n\t\t\t\\node[below,font=\\footnotesize] at (-2,0) {$-2$};\n\t\t\t\\node[below left,font=\\footnotesize] at (2,0) {$2$};\n\t\t\t\\node[below,font=\\footnotesize] at (4,0) {$4$};\n\t\t\t\\node[left,font=\\footnotesize] at (0,2) {$2$};\n\t\t\t\\node[left,font=\\footnotesize] at (0,-2) {$-2$};\n\t\t\\end{tikzpicture}\n\t\\end{center}\n\t\\choice\n\t{$4$.}\n\t{$3$.}\n\t{\\True $5$.}\n\t{$6$.}\n\t\\loigiai{\n\t\tTừ đồ thị, hàm số $y = f(x)$ có $2$ điểm cực trị ($x = 1$, $x = 3$) và phương trình $f(x) = 0$ có $3$ nghiệm phân biệt (đồ thị cắt trục hoành tại $3$ điểm, khác các điểm cực trị).\\\\\n\t\tĐồ thị $y = |f(x)|$ có được bằng cách giữ phần đồ thị $y = f(x)$ phía trên trục hoành và lấy đối xứng phần phía dưới qua trục hoành.\\\\\n\t\tKhi đó $y = |f(x)|$ có các điểm cực trị là $2$ điểm cực trị của $f$ và $3$ giao điểm với trục hoành (đều là điểm cực tiểu).\\\\\n\t\tVậy hàm số $y = |f(x)|$ có $5$ điểm cực trị.\n\t}\n\\end{ex}"
    },
    {
      "uid": "25e80ec937",
      "id6": "2D1N4-3",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "4",
      "lessonName": "Bài 4. Khảo sát sự biến thiên và vẽ đồ thị của hàm số",
      "level": "N",
      "form": "3",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 5",
      "figures": [
        "figures/fig_1e36c299c5b0.svg"
      ],
      "stem": "Cho hàm số bậc ba $y = f(x)$ có đồ thị là đường cong trong hình bên. Số nghiệm thực của phương trình $f(x) = -1$ là",
      "options": [
        {
          "label": "A",
          "text": "$2$.",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$1$.",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$0$.",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$3$.",
          "isTrue": true
        }
      ],
      "answer": "D",
      "solution": "Vẽ đường thẳng $y = -1$.\n\t\t\\begin{center}\n\t\t\t\\begin{tikzpicture}[xscale=0.85,yscale=0.7,>=stealth]\n\t\t\t\t\\draw[->] (-2.5,0) -- (2.7,0) node[below] {$x$};\n\t\t\t\t\\draw[->] (0,-2.9) -- (0,3.1) node[left] {$y$};\n\t\t\t\t\\draw[thick,smooth,samples=100,domain=-2.05:2.05] plot (\\x,{(\\x)^3 - 3*\\x});\n\t\t\t\t\\draw[dashed] (-1,0) -- (-1,2) -- (0,2);\n\t\t\t\t\\draw[dashed] (1,0) -- (1,-2) -- (0,-2);\n\t\t\t\t\\draw[thick,blue] (-2.3,-1) -- (2.4,-1) node[right,black,font=\\footnotesize] {$y = -1$};\n\t\t\t\t\\foreach \\x in {-2,-1,1,2}{\\draw (\\x,0.08)--(\\x,-0.08);}\n\t\t\t\t\\foreach \\y in {-2,-1,1,2}{\\draw (0.08,\\y)--(-0.08,\\y);}\n\t\t\t\t\\node[above right,font=\\footnotesize] at (0,0) {$O$};\n\t\t\t\t\\node[below left,font=\\footnotesize] at (-2,0) {$-2$};\n\t\t\t\t\\node[below,font=\\footnotesize] at (-1,0) {$-1$};\n\t\t\t\t\\node[above,font=\\footnotesize] at (1,0) {$1$};\n\t\t\t\t\\node[below right,font=\\footnotesize] at (2,0) {$2$};\n\t\t\t\t\\node[right,font=\\footnotesize] at (0,2) {$2$};\n\t\t\t\t\\node[right,font=\\footnotesize] at (0,1) {$1$};\n\t\t\t\t\\node[below left,font=\\footnotesize] at (0,-1) {$-1$};\n\t\t\t\t\\node[left,font=\\footnotesize] at (0,-2) {$-2$};\n\t\t\t\\end{tikzpicture}\n\t\t\\end{center}\n\t\tĐường thẳng $y = -1$ cắt đồ thị hàm số tại $3$ điểm nên phương trình $f(x) = -1$ có $3$ nghiệm.",
      "rawLatex": "\\begin{ex}%[2D1N4-3][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 5]\n\tCho hàm số bậc ba $y = f(x)$ có đồ thị là đường cong trong hình bên. Số nghiệm thực của phương trình $f(x) = -1$ là\n\t\\begin{center}\n\t\t\\begin{tikzpicture}[xscale=0.8,yscale=0.68,>=stealth]\n\t\t\t\\draw[->] (-2.4,0) -- (2.8,0) node[below] {$x$};\n\t\t\t\\draw[->] (0,-2.9) -- (0,3.1) node[left] {$y$};\n\t\t\t\\draw[thick,smooth,samples=100,domain=-2.05:2.05] plot (\\x,{(\\x)^3 - 3*\\x});\n\t\t\t\\draw[dashed] (-1,0) -- (-1,2) -- (0,2);\n\t\t\t\\draw[dashed] (1,0) -- (1,-2) -- (0,-2);\n\t\t\t\\foreach \\x in {-2,-1,1,2}{\\draw (\\x,0.08)--(\\x,-0.08);}\n\t\t\t\\foreach \\y in {-2,-1,1,2}{\\draw (0.08,\\y)--(-0.08,\\y);}\n\t\t\t\\node[below left,font=\\footnotesize] at (0,0) {$O$};\n\t\t\t\\node[below left,font=\\footnotesize] at (-2,0) {$-2$};\n\t\t\t\\node[below,font=\\footnotesize] at (-1,0) {$-1$};\n\t\t\t\\node[above,font=\\footnotesize] at (1,0) {$1$};\n\t\t\t\\node[below,font=\\footnotesize] at (2,0) {$2$};\n\t\t\t\\node[right,font=\\footnotesize] at (0,2) {$2$};\n\t\t\t\\node[right,font=\\footnotesize] at (0,1) {$1$};\n\t\t\t\\node[left,font=\\footnotesize] at (0,-1) {$-1$};\n\t\t\t\\node[left,font=\\footnotesize] at (0,-2) {$-2$};\n\t\t\\end{tikzpicture}\n\t\\end{center}\n\t\\choice\n\t{$2$.}\n\t{$1$.}\n\t{$0$.}\n\t{\\True $3$.}\n\t\\loigiai{\n\t\tVẽ đường thẳng $y = -1$.\n\t\t\\begin{center}\n\t\t\t\\begin{tikzpicture}[xscale=0.85,yscale=0.7,>=stealth]\n\t\t\t\t\\draw[->] (-2.5,0) -- (2.7,0) node[below] {$x$};\n\t\t\t\t\\draw[->] (0,-2.9) -- (0,3.1) node[left] {$y$};\n\t\t\t\t\\draw[thick,smooth,samples=100,domain=-2.05:2.05] plot (\\x,{(\\x)^3 - 3*\\x});\n\t\t\t\t\\draw[dashed] (-1,0) -- (-1,2) -- (0,2);\n\t\t\t\t\\draw[dashed] (1,0) -- (1,-2) -- (0,-2);\n\t\t\t\t\\draw[thick,blue] (-2.3,-1) -- (2.4,-1) node[right,black,font=\\footnotesize] {$y = -1$};\n\t\t\t\t\\foreach \\x in {-2,-1,1,2}{\\draw (\\x,0.08)--(\\x,-0.08);}\n\t\t\t\t\\foreach \\y in {-2,-1,1,2}{\\draw (0.08,\\y)--(-0.08,\\y);}\n\t\t\t\t\\node[above right,font=\\footnotesize] at (0,0) {$O$};\n\t\t\t\t\\node[below left,font=\\footnotesize] at (-2,0) {$-2$};\n\t\t\t\t\\node[below,font=\\footnotesize] at (-1,0) {$-1$};\n\t\t\t\t\\node[above,font=\\footnotesize] at (1,0) {$1$};\n\t\t\t\t\\node[below right,font=\\footnotesize] at (2,0) {$2$};\n\t\t\t\t\\node[right,font=\\footnotesize] at (0,2) {$2$};\n\t\t\t\t\\node[right,font=\\footnotesize] at (0,1) {$1$};\n\t\t\t\t\\node[below left,font=\\footnotesize] at (0,-1) {$-1$};\n\t\t\t\t\\node[left,font=\\footnotesize] at (0,-2) {$-2$};\n\t\t\t\\end{tikzpicture}\n\t\t\\end{center}\n\t\tĐường thẳng $y = -1$ cắt đồ thị hàm số tại $3$ điểm nên phương trình $f(x) = -1$ có $3$ nghiệm.\n\t}\n\\end{ex}"
    },
    {
      "uid": "77b0c9a3d9",
      "id6": "2D1N4-3",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "4",
      "lessonName": "Bài 4. Khảo sát sự biến thiên và vẽ đồ thị của hàm số",
      "level": "N",
      "form": "3",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 5",
      "figures": [],
      "stem": "Số giao điểm của đồ thị hàm số $y = x^3 - 3x^2 + 2x$ với trục $Ox$ là",
      "options": [
        {
          "label": "A",
          "text": "$2$.",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$0$.",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$3$.",
          "isTrue": true
        },
        {
          "label": "D",
          "text": "$1$.",
          "isTrue": false
        }
      ],
      "answer": "C",
      "solution": "Phương trình hoành độ giao điểm của đồ thị hàm số $y = x^3 - 3x^2 + 2x$ với trục $Ox$ là\n\t\t\\[x^3 - 3x^2 + 2x = 0. \\qquad (1)\\]\n\t\tTa thấy phương trình $(1)$ có $3$ nghiệm phân biệt là $0$, $1$, $2$ nên đồ thị hàm số $y = x^3 - 3x^2 + 2x$ cắt trục $Ox$ tại $3$ điểm phân biệt.",
      "rawLatex": "\\begin{ex}%[2D1N4-3][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 5]\n\tSố giao điểm của đồ thị hàm số $y = x^3 - 3x^2 + 2x$ với trục $Ox$ là\n\t\\choice\n\t{$2$.}\n\t{$0$.}\n\t{\\True $3$.}\n\t{$1$.}\n\t\\loigiai{\n\t\tPhương trình hoành độ giao điểm của đồ thị hàm số $y = x^3 - 3x^2 + 2x$ với trục $Ox$ là\n\t\t\\[x^3 - 3x^2 + 2x = 0. \\qquad (1)\\]\n\t\tTa thấy phương trình $(1)$ có $3$ nghiệm phân biệt là $0$, $1$, $2$ nên đồ thị hàm số $y = x^3 - 3x^2 + 2x$ cắt trục $Ox$ tại $3$ điểm phân biệt.\n\t}\n\\end{ex}"
    },
    {
      "uid": "5f0176a301",
      "id6": "2D1H4-2",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "4",
      "lessonName": "Bài 4. Khảo sát sự biến thiên và vẽ đồ thị của hàm số",
      "level": "H",
      "form": "2",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 5",
      "figures": [
        "figures/fig_f0309961b325.svg"
      ],
      "stem": "Cho hàm số $y = f(x)$ liên tục trên $\\mathbb{R}$ và đồ thị hàm số $y = f'(x)$ như hình vẽ bên. Phát biểu nào sau đây đúng?",
      "options": [
        {
          "label": "A",
          "text": "Hàm số đã cho nghịch biến trên $(-1; 2)$.",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "Hàm số đã cho nghịch biến trên $(0; 1)$.",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "Hàm số đã cho đồng biến trên $(-\\infty; -1)$.",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "Hàm số đã cho đồng biến trên $(-1; 1)$.",
          "isTrue": true
        }
      ],
      "answer": "D",
      "solution": "Đồ thị hàm số $y = f'(x)$ cắt trục $Ox$ tại $3$ điểm nên phương trình $f'(x) = 0$ có $3$ nghiệm phân biệt $x = -1$, $x = 1$ và $x = 2$.\\\\\n\t\tBảng biến thiên:\n\t\t\\begin{center}\n\t\t\t\\begin{tikzpicture}\n\t\t\t\t\\tkzTabInit[nocadre=false,lgt=1.3,espcl=2.1,deltacl=0.5]\n\t\t\t\t{$x$ /0.7,$f'(x)$ /0.7,$f(x)$ /2.0}\n\t\t\t\t{$-\\infty$,$-1$,$1$,$2$,$+\\infty$}\n\t\t\t\t\\tkzTabLine{ ,-,0,+,0,-,0,+, }\n\t\t\t\t\\tkzTabVar{+/$ $,-/$f(-1)$,+/$f(1)$,-/$f(2)$,+/$ $}\n\t\t\t\\end{tikzpicture}\n\t\t\\end{center}\n\t\tDựa vào hình vẽ, đồ thị hàm số $y = f'(x)$ nằm phía trên trục $Ox$ trên khoảng $(-1; 1)$, khi đó $f'(x) > 0$, $\\forall x \\in (-1; 1)$ nên hàm số $y = f(x)$ đồng biến trên $(-1; 1)$.",
      "rawLatex": "\\begin{ex}%[2D1H4-2][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 5]\n\tCho hàm số $y = f(x)$ liên tục trên $\\mathbb{R}$ và đồ thị hàm số $y = f'(x)$ như hình vẽ bên. Phát biểu nào sau đây đúng?\n\t\\begin{center}\n\t\t\\begin{tikzpicture}[xscale=0.95,yscale=0.85,>=stealth]\n\t\t\t\\draw[->] (-2.1,0) -- (3.1,0) node[below] {$x$};\n\t\t\t\\draw[->] (0,-1.6) -- (0,2.7) node[left] {$y$};\n\t\t\t\\draw[thick,smooth,samples=100,domain=-1.3:2.55] plot (\\x,{0.7*(\\x+1)*(\\x-1)*(\\x-2)});\n\t\t\t\\node[below left,font=\\footnotesize] at (0,0) {$O$};\n\t\t\t\\node[above left,font=\\footnotesize] at (-1,0) {$-1$};\n\t\t\t\\node[above right,font=\\footnotesize] at (1,0) {$1$};\n\t\t\t\\node[above left,font=\\footnotesize] at (2,0) {$2$};\n\t\t\\end{tikzpicture}\n\t\\end{center}\n\t\\choice\n\t{Hàm số đã cho nghịch biến trên $(-1; 2)$.}\n\t{Hàm số đã cho nghịch biến trên $(0; 1)$.}\n\t{Hàm số đã cho đồng biến trên $(-\\infty; -1)$.}\n\t{\\True Hàm số đã cho đồng biến trên $(-1; 1)$.}\n\t\\loigiai{\n\t\tĐồ thị hàm số $y = f'(x)$ cắt trục $Ox$ tại $3$ điểm nên phương trình $f'(x) = 0$ có $3$ nghiệm phân biệt $x = -1$, $x = 1$ và $x = 2$.\\\\\n\t\tBảng biến thiên:\n\t\t\\begin{center}\n\t\t\t\\begin{tikzpicture}\n\t\t\t\t\\tkzTabInit[nocadre=false,lgt=1.3,espcl=2.1,deltacl=0.5]\n\t\t\t\t{$x$ /0.7,$f'(x)$ /0.7,$f(x)$ /2.0}\n\t\t\t\t{$-\\infty$,$-1$,$1$,$2$,$+\\infty$}\n\t\t\t\t\\tkzTabLine{ ,-,0,+,0,-,0,+, }\n\t\t\t\t\\tkzTabVar{+/$ $,-/$f(-1)$,+/$f(1)$,-/$f(2)$,+/$ $}\n\t\t\t\\end{tikzpicture}\n\t\t\\end{center}\n\t\tDựa vào hình vẽ, đồ thị hàm số $y = f'(x)$ nằm phía trên trục $Ox$ trên khoảng $(-1; 1)$, khi đó $f'(x) > 0$, $\\forall x \\in (-1; 1)$ nên hàm số $y = f(x)$ đồng biến trên $(-1; 1)$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "7944027432",
      "id6": "2D1V4-2",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "4",
      "lessonName": "Bài 4. Khảo sát sự biến thiên và vẽ đồ thị của hàm số",
      "level": "V",
      "form": "2",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 5",
      "figures": [
        "figures/fig_2170742f921d.svg"
      ],
      "stem": "Cho đồ thị của ba hàm số $y = f(x)$, $y = f'(x)$, $y = f''(x)$ được vẽ mô tả ở hình dưới đây. Hỏi đồ thị các hàm số $y = f(x)$, $y = f'(x)$ và $y = f''(x)$ theo thứ tự, lần lượt tương ứng với đường cong nào?",
      "options": [
        {
          "label": "A",
          "text": "$(C_3)$; $(C_1)$; $(C_2)$.",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$(C_1)$; $(C_3)$; $(C_2)$.",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$(C_2)$; $(C_1)$; $(C_3)$.",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$(C_1)$; $(C_2)$; $(C_3)$.",
          "isTrue": true
        }
      ],
      "answer": "D",
      "solution": "Dựa vào các điểm cực trị của đồ thị hàm số và các giao điểm của đồ thị hàm số với trục hoành, ta thấy:\\\\\n\t\t- Đường cong $(C_1)$ là đồ thị của hàm số $y = f(x)$.\\\\\n\t\t- Đường cong $(C_2)$ là đồ thị của hàm số $y = f'(x)$.\\\\\n\t\t- Đường cong $(C_3)$ là đồ thị của hàm số $y = f''(x)$.",
      "rawLatex": "\\begin{ex}%[2D1V4-2][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 5]\n\tCho đồ thị của ba hàm số $y = f(x)$, $y = f'(x)$, $y = f''(x)$ được vẽ mô tả ở hình dưới đây. Hỏi đồ thị các hàm số $y = f(x)$, $y = f'(x)$ và $y = f''(x)$ theo thứ tự, lần lượt tương ứng với đường cong nào?\n\t\\begin{center}\n\t\t\\begin{tikzpicture}[xscale=0.95,yscale=0.8,>=stealth]\n\t\t\t\\draw[->] (-2.8,0) -- (2.9,0) node[below] {$x$};\n\t\t\t\\draw[->] (0,-2.6) -- (0,2.8) node[left] {$y$};\n\t\t\t% (C1): f(x) = (1/6)x^4 - x^2 + 0.35\n\t\t\t\\draw[thick,smooth,samples=100,domain=-2.55:2.55] plot (\\x,{(1/6)*(\\x)^4 - (\\x)^2 + 0.35});\n\t\t\t% (C2): f'(x) = (2/3)x^3 - 2x\n\t\t\t\\draw[thick,smooth,samples=100,domain=-2.08:2.08] plot (\\x,{(2/3)*(\\x)^3 - 2*\\x});\n\t\t\t% (C3): f''(x) = 2x^2 - 2\n\t\t\t\\draw[thick,smooth,samples=100,domain=-1.52:1.52] plot (\\x,{2*(\\x)^2 - 2});\n\t\t\t\\draw (1,0.08)--(1,-0.08);\n\t\t\t\\draw (0.08,1)--(-0.08,1);\n\t\t\t\\node[below left,font=\\footnotesize] at (0,0) {$O$};\n\t\t\t\\node[below right,font=\\footnotesize] at (1,0) {$1$};\n\t\t\t\\node[left,font=\\footnotesize] at (0,1) {$1$};\n\t\t\t\\node[left,font=\\footnotesize] at (-2.48,1.2) {$(C_1)$};\n\t\t\t\\node[right,font=\\footnotesize] at (2.05,1.8) {$(C_2)$};\n\t\t\t\\node[below right,font=\\footnotesize] at (0.15,-2.05) {$(C_3)$};\n\t\t\\end{tikzpicture}\n\t\\end{center}\n\t\\choice\n\t{$(C_3)$; $(C_1)$; $(C_2)$.}\n\t{$(C_1)$; $(C_3)$; $(C_2)$.}\n\t{$(C_2)$; $(C_1)$; $(C_3)$.}\n\t{\\True $(C_1)$; $(C_2)$; $(C_3)$.}\n\t\\loigiai{\n\t\tDựa vào các điểm cực trị của đồ thị hàm số và các giao điểm của đồ thị hàm số với trục hoành, ta thấy:\\\\\n\t\t- Đường cong $(C_1)$ là đồ thị của hàm số $y = f(x)$.\\\\\n\t\t- Đường cong $(C_2)$ là đồ thị của hàm số $y = f'(x)$.\\\\\n\t\t- Đường cong $(C_3)$ là đồ thị của hàm số $y = f''(x)$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "37b479a52e",
      "id6": "2D1H4-3",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "4",
      "lessonName": "Bài 4. Khảo sát sự biến thiên và vẽ đồ thị của hàm số",
      "level": "H",
      "form": "3",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 5",
      "figures": [],
      "stem": "Đường thẳng $x + y = 2m$ là tiếp tuyến của đường cong $y = -x^3 + 2x + 4$ khi $m$ bằng",
      "options": [
        {
          "label": "A",
          "text": "$-3$ hoặc $1$.",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$1$ hoặc $3$.",
          "isTrue": true
        },
        {
          "label": "C",
          "text": "$-1$ hoặc $3$.",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$-3$ hoặc $-1$.",
          "isTrue": false
        }
      ],
      "answer": "B",
      "solution": "$x + y = 2m \\Leftrightarrow y = -x + 2m$ $(d)$. Đường thẳng $d$ tiếp xúc với đường cong $y = -x^3 + 2x + 4$ khi và chỉ khi\n\t\t\\[\\begin{cases}\n\t\t\t-3x^2 + 2 = -1 \\\\\n\t\t\t-x^3 + 2x + 4 = -x + 2m.\n\t\t\\end{cases}\\]\n\t\tGiải hệ ta được $x = \\pm 1$, suy ra $m = 1$ hoặc $m = 3$.",
      "rawLatex": "\\begin{ex}%[2D1H4-3][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 5]\n\tĐường thẳng $x + y = 2m$ là tiếp tuyến của đường cong $y = -x^3 + 2x + 4$ khi $m$ bằng\n\t\\choice\n\t{$-3$ hoặc $1$.}\n\t{\\True $1$ hoặc $3$.}\n\t{$-1$ hoặc $3$.}\n\t{$-3$ hoặc $-1$.}\n\t\\loigiai{\n\t\t$x + y = 2m \\Leftrightarrow y = -x + 2m$ $(d)$. Đường thẳng $d$ tiếp xúc với đường cong $y = -x^3 + 2x + 4$ khi và chỉ khi\n\t\t\\[\\begin{cases}\n\t\t\t-3x^2 + 2 = -1 \\\\\n\t\t\t-x^3 + 2x + 4 = -x + 2m.\n\t\t\\end{cases}\\]\n\t\tGiải hệ ta được $x = \\pm 1$, suy ra $m = 1$ hoặc $m = 3$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "916ef6a0cc",
      "id6": "2D1N4-1",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "4",
      "lessonName": "Bài 4. Khảo sát sự biến thiên và vẽ đồ thị của hàm số",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 5",
      "figures": [
        "figures/fig_286083e38249.svg"
      ],
      "stem": "Cho hàm số $y = \\dfrac{ax + b}{cx + d}$ có đồ thị như đường cong trong hình bên. Tâm đối xứng của đồ thị hàm số có tọa độ là",
      "options": [
        {
          "label": "A",
          "text": "$(2; 0)$.",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$(-1; 2)$.",
          "isTrue": true
        },
        {
          "label": "C",
          "text": "$(2; -1)$.",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$(-1; 0)$.",
          "isTrue": false
        }
      ],
      "answer": "B",
      "solution": "Dựa vào đồ thị ta có tiệm cận ngang là $y = 2$ và tiệm cận đứng là $x = -1$.\\\\\n\t\tSuy ra tâm đối xứng của đồ thị có tọa độ $(-1; 2)$.",
      "rawLatex": "\\begin{ex}%[2D1N4-1][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 5]\n\tCho hàm số $y = \\dfrac{ax + b}{cx + d}$ có đồ thị như đường cong trong hình bên. Tâm đối xứng của đồ thị hàm số có tọa độ là\n\t\\begin{center}\n\t\t\\begin{tikzpicture}[scale=0.65,>=stealth]\n\t\t\t\\draw[->] (-4.6,0) -- (3.8,0) node[below] {$x$};\n\t\t\t\\draw[->] (0,-3.6) -- (0,5.6) node[left] {$y$};\n\t\t\t\\draw[blue] (-1,-3.4) -- (-1,5.3);\n\t\t\t\\draw[blue] (-4.4,2) -- (3.5,2);\n\t\t\t\\draw[thick,smooth,samples=100,domain=-4.4:-1.85] plot (\\x,{(2*\\x-1)/(\\x+1)});\n\t\t\t\\draw[thick,smooth,samples=100,domain=-0.4:3.5] plot (\\x,{(2*\\x-1)/(\\x+1)});\n\t\t\t\\node[below left,font=\\footnotesize] at (0,0) {$O$};\n\t\t\t\\node[above left,font=\\footnotesize] at (-1,0) {$-1$};\n\t\t\t\\node[above right,font=\\footnotesize] at (0,2) {$2$};\n\t\t\t\\node[below right,font=\\footnotesize] at (0,-1) {$-1$};\n\t\t\\end{tikzpicture}\n\t\\end{center}\n\t\\choice\n\t{$(2; 0)$.}\n\t{\\True $(-1; 2)$.}\n\t{$(2; -1)$.}\n\t{$(-1; 0)$.}\n\t\\loigiai{\n\t\tDựa vào đồ thị ta có tiệm cận ngang là $y = 2$ và tiệm cận đứng là $x = -1$.\\\\\n\t\tSuy ra tâm đối xứng của đồ thị có tọa độ $(-1; 2)$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "c1bf29b6c3",
      "id6": "2D1N5-3",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "5",
      "lessonName": "Bài 5. Ứng dụng đạo hàm giải quyết vấn đề thực tiễn",
      "level": "N",
      "form": "3",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 5",
      "figures": [],
      "stem": "Một vật được ném theo phương thẳng đứng từ điểm cách mặt đất $3\\text{ m}$ với vận tốc ban đầu $20\\text{ m/s}$ thì có phương trình là $h(t) = 3 + 20t - 4{,}9t^2$ với $t$ (s) là khoảng thời gian tính từ lúc ném vật đó theo phương thẳng đứng. Vận tốc của vật đó sau $2\\text{ s}$ là",
      "options": [
        {
          "label": "A",
          "text": "$0{,}8\\text{ m/s}$.",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$0{,}4\\text{ m/s}$.",
          "isTrue": true
        },
        {
          "label": "C",
          "text": "$0{,}2\\text{ m/s}$.",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$0{,}1\\text{ m/s}$.",
          "isTrue": false
        }
      ],
      "answer": "B",
      "solution": "Vận tốc $v(t) = h'(t) = 20 - 9{,}8t$. Vận tốc sau $2\\text{ s}$ là $v(2) = 20 - 9{,}8 \\cdot 2 = 20 - 19{,}6 = 0{,}4\\text{ m/s}$.",
      "rawLatex": "\\begin{ex}%[2D1N5-3][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 5]\n\tMột vật được ném theo phương thẳng đứng từ điểm cách mặt đất $3\\text{ m}$ với vận tốc ban đầu $20\\text{ m/s}$ thì có phương trình là $h(t) = 3 + 20t - 4{,}9t^2$ với $t$ (s) là khoảng thời gian tính từ lúc ném vật đó theo phương thẳng đứng. Vận tốc của vật đó sau $2\\text{ s}$ là\n\t\\choice\n\t{$0{,}8\\text{ m/s}$.}\n\t{\\True $0{,}4\\text{ m/s}$.}\n\t{$0{,}2\\text{ m/s}$.}\n\t{$0{,}1\\text{ m/s}$.}\n\t\\loigiai{\n\t\tVận tốc $v(t) = h'(t) = 20 - 9{,}8t$. Vận tốc sau $2\\text{ s}$ là $v(2) = 20 - 9{,}8 \\cdot 2 = 20 - 19{,}6 = 0{,}4\\text{ m/s}$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "a321ba1a6b",
      "id6": "2D1H4-2",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "4",
      "lessonName": "Bài 4. Khảo sát sự biến thiên và vẽ đồ thị của hàm số",
      "level": "H",
      "form": "2",
      "qtype": "TF",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 5",
      "figures": [
        "figures/fig_1cf3254451c2.svg"
      ],
      "stem": "Cho hàm số $y = f(x) = \\dfrac{ax + b}{cx + 1}$ với $a$, $b$, $c \\in \\mathbb{R}$ có đồ thị như hình vẽ:",
      "options": [
        {
          "label": "a",
          "text": "Đạo hàm của hàm số $f'(x) < 0$, $\\forall x \\in \\mathbb{R}$.",
          "isTrue": false
        },
        {
          "label": "b",
          "text": "Hàm số $y = f(x)$ nghịch biến trên khoảng $(1; +\\infty)$ và đồng biến trên khoảng $(-\\infty; 1)$.",
          "isTrue": false
        },
        {
          "label": "c",
          "text": "Đồ thị hàm số có tiệm cận đứng là $x = 1$ và tiệm cận ngang là $y = -1$.",
          "isTrue": true
        },
        {
          "label": "d",
          "text": "Tổng $a + b + c = 5$.",
          "isTrue": false
        }
      ],
      "answer": "SSĐS",
      "solution": "Đồ thị nhận đường thẳng $y = -1$ làm tiệm cận ngang nên $\\lim\\limits_{x \\to +\\infty} \\dfrac{ax + b}{cx + 1} = -1 \\Leftrightarrow \\dfrac{a}{c} = -1$. \\quad $(1)$\\\\\n\t\tĐồ thị nhận đường thẳng $x = 1$ làm tiệm cận đứng nên $1 \\cdot c + 1 = 0$ và $1 \\cdot a + b \\ne 0$. \\quad $(2)$\\\\\n\t\tĐồ thị đi qua các điểm $(2; 0)$, $(0; -2)$ nên ta có $2a + b = 0$ và $f(0) = -2$. \\quad $(3)$\\\\\n\t\tTừ $(1)$, $(2)$ và $(3)$ ta có $\\begin{cases} b = -2 \\\\ c = -1 \\\\ a = 1. \\end{cases}$\\\\\n\t\tVậy đồ thị đã cho là đồ thị của hàm số $y = \\dfrac{x - 2}{-x + 1}$.\n\t\t\\begin{itemchoice}\n\t\t\t\\itemch \\textbf{Sai.} Ta có $f'(x) = \\dfrac{-2}{(-x + 1)^2} < 0$, $\\forall x \\in \\mathbb{R} \\setminus \\{1\\}$.\n\t\t\t\\itemch \\textbf{Sai.} Hàm số nghịch biến trên mỗi khoảng $(-\\infty; 1)$, $(1; +\\infty)$.\n\t\t\t\\itemch \\textbf{Đúng.} Đồ thị hàm số có tiệm cận đứng là đường thẳng $x = 1$ và tiệm cận ngang là đường thẳng $y = -1$.\n\t\t\t\\itemch \\textbf{Sai.} Vì $\\begin{cases} b = -2 \\\\ c = -1 \\\\ a = 1 \\end{cases}$ nên $a + b + c = -2$.\n\t\t\\end{itemchoice}",
      "rawLatex": "\\begin{ex}%[2D1H4-2][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 5]\n\tCho hàm số $y = f(x) = \\dfrac{ax + b}{cx + 1}$ với $a$, $b$, $c \\in \\mathbb{R}$ có đồ thị như hình vẽ:\n\t\\begin{center}\n\t\t\\begin{tikzpicture}[scale=0.68,>=stealth]\n\t\t\t\\draw[->] (-3.2,0) -- (4.2,0) node[below] {$x$};\n\t\t\t\\draw[->] (0,-4.2) -- (0,3.8) node[left] {$y$};\n\t\t\t\\draw[dashed] (1,-4.0) -- (1,3.6);\n\t\t\t\\draw[dashed] (-3.0,-1) -- (3.9,-1);\n\t\t\t\\draw[thick,smooth,samples=100,domain=-3.0:0.65] plot (\\x,{(\\x-2)/(-\\x+1)});\n\t\t\t\\draw[thick,smooth,samples=100,domain=1.22:3.9] plot (\\x,{(\\x-2)/(-\\x+1)});\n\t\t\t\\node[above left,font=\\footnotesize] at (0,0) {$O$};\n\t\t\t\\node[above left,font=\\footnotesize] at (1,0) {$1$};\n\t\t\t\\node[above right,font=\\footnotesize] at (2,0) {$2$};\n\t\t\t\\node[above left,font=\\footnotesize] at (0,-1) {$-1$};\n\t\t\t\\node[below left,font=\\footnotesize] at (0,-2) {$-2$};\n\t\t\\end{tikzpicture}\n\t\\end{center}\n\t\\choiceTF\n\t{Đạo hàm của hàm số $f'(x) < 0$, $\\forall x \\in \\mathbb{R}$.}\n\t{Hàm số $y = f(x)$ nghịch biến trên khoảng $(1; +\\infty)$ và đồng biến trên khoảng $(-\\infty; 1)$.}\n\t{\\True Đồ thị hàm số có tiệm cận đứng là $x = 1$ và tiệm cận ngang là $y = -1$.}\n\t{Tổng $a + b + c = 5$.}\n\t\\loigiai{\n\t\tĐồ thị nhận đường thẳng $y = -1$ làm tiệm cận ngang nên $\\lim\\limits_{x \\to +\\infty} \\dfrac{ax + b}{cx + 1} = -1 \\Leftrightarrow \\dfrac{a}{c} = -1$. \\quad $(1)$\\\\\n\t\tĐồ thị nhận đường thẳng $x = 1$ làm tiệm cận đứng nên $1 \\cdot c + 1 = 0$ và $1 \\cdot a + b \\ne 0$. \\quad $(2)$\\\\\n\t\tĐồ thị đi qua các điểm $(2; 0)$, $(0; -2)$ nên ta có $2a + b = 0$ và $f(0) = -2$. \\quad $(3)$\\\\\n\t\tTừ $(1)$, $(2)$ và $(3)$ ta có $\\begin{cases} b = -2 \\\\ c = -1 \\\\ a = 1. \\end{cases}$\\\\\n\t\tVậy đồ thị đã cho là đồ thị của hàm số $y = \\dfrac{x - 2}{-x + 1}$.\n\t\t\\begin{itemchoice}\n\t\t\t\\itemch \\textbf{Sai.} Ta có $f'(x) = \\dfrac{-2}{(-x + 1)^2} < 0$, $\\forall x \\in \\mathbb{R} \\setminus \\{1\\}$.\n\t\t\t\\itemch \\textbf{Sai.} Hàm số nghịch biến trên mỗi khoảng $(-\\infty; 1)$, $(1; +\\infty)$.\n\t\t\t\\itemch \\textbf{Đúng.} Đồ thị hàm số có tiệm cận đứng là đường thẳng $x = 1$ và tiệm cận ngang là đường thẳng $y = -1$.\n\t\t\t\\itemch \\textbf{Sai.} Vì $\\begin{cases} b = -2 \\\\ c = -1 \\\\ a = 1 \\end{cases}$ nên $a + b + c = -2$.\n\t\t\\end{itemchoice}\n\t}\n\\end{ex}"
    },
    {
      "uid": "28c954cbbb",
      "id6": "2D1H4-3",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "4",
      "lessonName": "Bài 4. Khảo sát sự biến thiên và vẽ đồ thị của hàm số",
      "level": "H",
      "form": "3",
      "qtype": "TF",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 5",
      "figures": [],
      "stem": "Cho hàm số $y = f(x) = \\dfrac{x^2 - x + 2}{x - 2}$ có đồ thị $(C)$.",
      "options": [
        {
          "label": "a",
          "text": "Đồ thị $(C)$ có tiệm cận đứng là đường thẳng $x = 2$.",
          "isTrue": true
        },
        {
          "label": "b",
          "text": "Đường thẳng $y = x + 1$ là tiệm cận xiên của đồ thị hàm số.",
          "isTrue": true
        },
        {
          "label": "c",
          "text": "Đồ thị $(C)$ đi qua điểm $M(0; 1)$.",
          "isTrue": false
        },
        {
          "label": "d",
          "text": "Có đúng $3$ giá trị $m$ nguyên thuộc đoạn $[0; 10]$ để đường thẳng $y = m$ cắt đồ thị $(C)$ tại hai điểm phân biệt.",
          "isTrue": true
        }
      ],
      "answer": "ĐĐSĐ",
      "solution": "\\begin{itemchoice}\n\t\t\t\\itemch \\textbf{Đúng.} Tập xác định $D = \\mathbb{R} \\setminus \\{2\\}$.\\\\\n\t\t\t$\\lim\\limits_{x \\to 2^+} f(x) = +\\infty$ nên đồ thị $(C)$ có tiệm cận đứng là đường thẳng $x = 2$.\n\t\t\t\\itemch \\textbf{Đúng.} $y = \\dfrac{x^2 - x + 2}{x - 2} = x + 1 + \\dfrac{4}{x - 2}$ nên $y = x + 1$ là tiệm cận xiên của đồ thị hàm số.\n\t\t\t\\itemch \\textbf{Sai.} Với $x = 0$ suy ra $y = -1$. Vậy điểm $(0; -1) \\in (C)$.\n\t\t\t\\itemch \\textbf{Đúng.} $y' = \\dfrac{x^2 - 4x}{(x - 2)^2}$.\\\\\n\t\t\t$y' = 0 \\Leftrightarrow \\left[\\begin{aligned} &x = 0 \\\\ &x = 4. \\end{aligned}\\right.$\\\\\n\t\t\tTa có bảng biến thiên:\n\t\t\t\\begin{center}\n\t\t\t\t\\begin{tikzpicture}\n\t\t\t\t\t\\tkzTabInit[nocadre=false,lgt=1.3,espcl=2.0,deltacl=0.5]\n\t\t\t\t\t{$x$ /0.7,$f'(x)$ /0.7,$f(x)$ /2.0}\n\t\t\t\t\t{$-\\infty$,$0$,$2$,$4$,$+\\infty$}\n\t\t\t\t\t\\tkzTabLine{ ,+,0,-,d,-,0,+, }\n\t\t\t\t\t\\tkzTabVar{-/$-\\infty$,+/$-1$,-D+/$-\\infty$/$+\\infty$,-/$7$,+/$+\\infty$}\n\t\t\t\t\\end{tikzpicture}\n\t\t\t\\end{center}\n\t\t\tĐường thẳng $y = m$ cắt $(C)$ tại hai điểm phân biệt khi và chỉ khi $m > 7$ hoặc $m < -1$.\\\\\n\t\t\tVì $m$ là số nguyên thuộc $[0; 10]$ nên $m \\in \\{8; 9; 10\\}$.\n\t\t\\end{itemchoice}",
      "rawLatex": "\\begin{ex}%[2D1H4-3][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 5]\n\tCho hàm số $y = f(x) = \\dfrac{x^2 - x + 2}{x - 2}$ có đồ thị $(C)$.\n\t\\choiceTF\n\t{\\True Đồ thị $(C)$ có tiệm cận đứng là đường thẳng $x = 2$.}\n\t{\\True Đường thẳng $y = x + 1$ là tiệm cận xiên của đồ thị hàm số.}\n\t{Đồ thị $(C)$ đi qua điểm $M(0; 1)$.}\n\t{\\True Có đúng $3$ giá trị $m$ nguyên thuộc đoạn $[0; 10]$ để đường thẳng $y = m$ cắt đồ thị $(C)$ tại hai điểm phân biệt.}\n\t\\loigiai{\n\t\t\\begin{itemchoice}\n\t\t\t\\itemch \\textbf{Đúng.} Tập xác định $D = \\mathbb{R} \\setminus \\{2\\}$.\\\\\n\t\t\t$\\lim\\limits_{x \\to 2^+} f(x) = +\\infty$ nên đồ thị $(C)$ có tiệm cận đứng là đường thẳng $x = 2$.\n\t\t\t\\itemch \\textbf{Đúng.} $y = \\dfrac{x^2 - x + 2}{x - 2} = x + 1 + \\dfrac{4}{x - 2}$ nên $y = x + 1$ là tiệm cận xiên của đồ thị hàm số.\n\t\t\t\\itemch \\textbf{Sai.} Với $x = 0$ suy ra $y = -1$. Vậy điểm $(0; -1) \\in (C)$.\n\t\t\t\\itemch \\textbf{Đúng.} $y' = \\dfrac{x^2 - 4x}{(x - 2)^2}$.\\\\\n\t\t\t$y' = 0 \\Leftrightarrow \\left[\\begin{aligned} &x = 0 \\\\ &x = 4. \\end{aligned}\\right.$\\\\\n\t\t\tTa có bảng biến thiên:\n\t\t\t\\begin{center}\n\t\t\t\t\\begin{tikzpicture}\n\t\t\t\t\t\\tkzTabInit[nocadre=false,lgt=1.3,espcl=2.0,deltacl=0.5]\n\t\t\t\t\t{$x$ /0.7,$f'(x)$ /0.7,$f(x)$ /2.0}\n\t\t\t\t\t{$-\\infty$,$0$,$2$,$4$,$+\\infty$}\n\t\t\t\t\t\\tkzTabLine{ ,+,0,-,d,-,0,+, }\n\t\t\t\t\t\\tkzTabVar{-/$-\\infty$,+/$-1$,-D+/$-\\infty$/$+\\infty$,-/$7$,+/$+\\infty$}\n\t\t\t\t\\end{tikzpicture}\n\t\t\t\\end{center}\n\t\t\tĐường thẳng $y = m$ cắt $(C)$ tại hai điểm phân biệt khi và chỉ khi $m > 7$ hoặc $m < -1$.\\\\\n\t\t\tVì $m$ là số nguyên thuộc $[0; 10]$ nên $m \\in \\{8; 9; 10\\}$.\n\t\t\\end{itemchoice}\n\t}\n\\end{ex}"
    },
    {
      "uid": "f72d08a0be",
      "id6": "2D1H4-3",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "4",
      "lessonName": "Bài 4. Khảo sát sự biến thiên và vẽ đồ thị của hàm số",
      "level": "H",
      "form": "3",
      "qtype": "SA",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 5",
      "figures": [
        "figures/fig_fe3c1afc54c5.svg"
      ],
      "stem": "Cho hàm số $y = f(x)$ có bảng biến thiên như sau:\n\t\n\t\t\n\t\n\tCó bao nhiêu giá trị nguyên của tham số $m$ thuộc đoạn $[-10; 10]$ để phương trình $f(x) = m$ có đúng hai nghiệm thực phân biệt?",
      "options": [],
      "answer": "9",
      "solution": "Từ bảng biến thiên: với $m > 2$ đường thẳng $y = m$ cắt đồ thị tại $2$ điểm; với $m = 2$ tại $3$ điểm; với $-4 < m < 2$ tại $4$ điểm; với $m = -4$ tại $2$ điểm; với $m < -4$ không cắt.\\\\\n\t\tPhương trình có đúng hai nghiệm $\\Leftrightarrow m > 2$ hoặc $m = -4$.\\\\\n\t\tVới $m \\in [-10; 10]$ nguyên: $m \\in \\{3; 4; \\ldots; 10\\}$ ($8$ giá trị) và $m = -4$. Có $9$ giá trị.",
      "rawLatex": "\\begin{ex}%[2D1H4-3][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 5]\n\tCho hàm số $y = f(x)$ có bảng biến thiên như sau:\n\t\\begin{center}\n\t\t\\begin{tikzpicture}\n\t\t\t\\tkzTabInit[nocadre=false,lgt=1.3,espcl=2.0,deltacl=0.5]\n\t\t\t{$x$ /0.7,$f'(x)$ /0.7,$f(x)$ /2.0}\n\t\t\t{$-\\infty$,$-2$,$0$,$2$,$+\\infty$}\n\t\t\t\\tkzTabLine{ ,-,0,+,0,-,0,+, }\n\t\t\t\\tkzTabVar{+/$+\\infty$,-/$-4$,+/$2$,-/$-4$,+/$+\\infty$}\n\t\t\\end{tikzpicture}\n\t\\end{center}\n\tCó bao nhiêu giá trị nguyên của tham số $m$ thuộc đoạn $[-10; 10]$ để phương trình $f(x) = m$ có đúng hai nghiệm thực phân biệt?\n\t\\shortans{9}\n\t\\loigiai{\n\t\tTừ bảng biến thiên: với $m > 2$ đường thẳng $y = m$ cắt đồ thị tại $2$ điểm; với $m = 2$ tại $3$ điểm; với $-4 < m < 2$ tại $4$ điểm; với $m = -4$ tại $2$ điểm; với $m < -4$ không cắt.\\\\\n\t\tPhương trình có đúng hai nghiệm $\\Leftrightarrow m > 2$ hoặc $m = -4$.\\\\\n\t\tVới $m \\in [-10; 10]$ nguyên: $m \\in \\{3; 4; \\ldots; 10\\}$ ($8$ giá trị) và $m = -4$. Có $9$ giá trị.\n\t}\n\\end{ex}"
    },
    {
      "uid": "06e4d6f73a",
      "id6": "2D1N4-3",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "4",
      "lessonName": "Bài 4. Khảo sát sự biến thiên và vẽ đồ thị của hàm số",
      "level": "N",
      "form": "3",
      "qtype": "SA",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 5",
      "figures": [],
      "stem": "Tính tổng hoành độ các giao điểm của đồ thị hàm số $y = x^3 - 2x^2 + x$ và đường thẳng $y = 4x$.",
      "options": [],
      "answer": "2",
      "solution": "Phương trình hoành độ giao điểm:\n\t\t\\[x^3 - 2x^2 + x = 4x \\Leftrightarrow x(x^2 - 2x - 3) = 0 \\Leftrightarrow x = 0,\\; x = -1 \\text{ hoặc } x = 3.\\]\n\t\tTổng hoành độ các giao điểm: $0 + (-1) + 3 = 2$.",
      "rawLatex": "\\begin{ex}%[2D1N4-3][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 5]\n\tTính tổng hoành độ các giao điểm của đồ thị hàm số $y = x^3 - 2x^2 + x$ và đường thẳng $y = 4x$.\n\t\\shortans{2}\n\t\\loigiai{\n\t\tPhương trình hoành độ giao điểm:\n\t\t\\[x^3 - 2x^2 + x = 4x \\Leftrightarrow x(x^2 - 2x - 3) = 0 \\Leftrightarrow x = 0,\\; x = -1 \\text{ hoặc } x = 3.\\]\n\t\tTổng hoành độ các giao điểm: $0 + (-1) + 3 = 2$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "58a54611e7",
      "id6": "2D1H4-3",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "4",
      "lessonName": "Bài 4. Khảo sát sự biến thiên và vẽ đồ thị của hàm số",
      "level": "H",
      "form": "3",
      "qtype": "SA",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 5",
      "figures": [],
      "stem": "Trong các tiếp tuyến của đồ thị hàm số $y = x^3 + 3x^2 - 1$, tiếp tuyến có hệ số góc nhỏ nhất cắt trục tung tại điểm có tung độ bằng bao nhiêu?",
      "options": [],
      "answer": "-2",
      "solution": "Hệ số góc tiếp tuyến tại điểm có hoành độ $x_0$ là $k = y'(x_0) = 3x_0^2 + 6x_0 = 3(x_0 + 1)^2 - 3 \\ge -3$, nhỏ nhất khi $x_0 = -1$.\\\\\n\t\tKhi đó $y_0 = -1 + 3 - 1 = 1$, tiếp tuyến $y = -3(x + 1) + 1 = -3x - 2$, cắt trục tung tại điểm có tung độ $-2$.",
      "rawLatex": "\\begin{ex}%[2D1H4-3][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 5]\n\tTrong các tiếp tuyến của đồ thị hàm số $y = x^3 + 3x^2 - 1$, tiếp tuyến có hệ số góc nhỏ nhất cắt trục tung tại điểm có tung độ bằng bao nhiêu?\n\t\\shortans{-2}\n\t\\loigiai{\n\t\tHệ số góc tiếp tuyến tại điểm có hoành độ $x_0$ là $k = y'(x_0) = 3x_0^2 + 6x_0 = 3(x_0 + 1)^2 - 3 \\ge -3$, nhỏ nhất khi $x_0 = -1$.\\\\\n\t\tKhi đó $y_0 = -1 + 3 - 1 = 1$, tiếp tuyến $y = -3(x + 1) + 1 = -3x - 2$, cắt trục tung tại điểm có tung độ $-2$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "c7511a7a86",
      "id6": "2D1V5-3",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "5",
      "lessonName": "Bài 5. Ứng dụng đạo hàm giải quyết vấn đề thực tiễn",
      "level": "V",
      "form": "3",
      "qtype": "SA",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 5",
      "figures": [
        "figures/fig_60716d94b9be.svg"
      ],
      "stem": "Trong hệ trục tọa độ $Oxy$, đơn vị mỗi trục là mét, một đường trượt mới sẽ được xây dựng theo bản thiết kế đã trình bày như hình vẽ. Thanh trượt bắt đầu từ $A$ và kết thúc tại $C$, đường cong của thanh trượt là một phần của đồ thị hàm số $f(x) = \\dfrac{ax^2 + bx + c}{x + d}$, biết đồ thị hàm số $f(x)$ tiếp xúc với trục $Ox$ tại điểm $B$. Bạn Nam bắt đầu trượt từ điểm $A$, hỏi khi Nam cách vị trí ban đầu theo phương ngang một khoảng $5\\text{ mét}$ thì Nam cách mặt đất bao nhiêu mét, biết trục $Ox$ nằm trên mặt đất (\\textit{kết quả làm tròn đến hàng phần trăm}).",
      "options": [],
      "answer": "1,67",
      "solution": "Ta có đồ thị hàm số $f(x)$ tiếp xúc với trục $Ox$ tại điểm $B(10; 0)$ nên $f(x) = \\dfrac{a(x - 10)^2}{x + d}$.\\\\\n\t\tĐồ thị đi qua $A(0; 10) \\Rightarrow 10 = \\dfrac{a \\cdot 100}{d} \\Rightarrow d = 10a$.\\\\\n\t\tĐồ thị đi qua $C(15; 1)$:\n\t\t\\[\\begin{aligned}\n\t\t\t1 = \\dfrac{a \\cdot 25}{15 + d} &\\Rightarrow 15 + d = 25a \\\\\n\t\t\t&\\Rightarrow 15 + 10a = 25a \\\\\n\t\t\t&\\Rightarrow a = 1 \\Rightarrow d = 10.\n\t\t\\end{aligned}\\]\n\t\tDo đó $f(x) = \\dfrac{(x - 10)^2}{x + 10}$.\\\\\n\t\tVới $x = 5 \\Rightarrow y = \\dfrac{25}{15} \\approx 1{,}67$.\\\\\n\t\tVậy Nam cách vị trí ban đầu theo phương ngang $5\\text{ mét}$ thì Nam cách mặt đất $1{,}67\\text{ (m)}$.",
      "rawLatex": "\\begin{ex}%[2D1V5-3][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 5]\n\tTrong hệ trục tọa độ $Oxy$, đơn vị mỗi trục là mét, một đường trượt mới sẽ được xây dựng theo bản thiết kế đã trình bày như hình vẽ. Thanh trượt bắt đầu từ $A$ và kết thúc tại $C$, đường cong của thanh trượt là một phần của đồ thị hàm số $f(x) = \\dfrac{ax^2 + bx + c}{x + d}$, biết đồ thị hàm số $f(x)$ tiếp xúc với trục $Ox$ tại điểm $B$. Bạn Nam bắt đầu trượt từ điểm $A$, hỏi khi Nam cách vị trí ban đầu theo phương ngang một khoảng $5\\text{ mét}$ thì Nam cách mặt đất bao nhiêu mét, biết trục $Ox$ nằm trên mặt đất (\\textit{kết quả làm tròn đến hàng phần trăm}).\n\t\\begin{center}\n\t\t\\begin{tikzpicture}[scale=0.35,>=stealth]\n\t\t\t% Bệ đỡ bên trái trục Oy\n\t\t\t\\fill[gray!35] (-2.6,0) rectangle (0,10);\n\t\t\t\\draw (-2.6,0) rectangle (0,10);\n\t\t\t\\draw (-3.3,10) -- (-2.6,10) -- (-2.6,0) -- (-3.9,0) -- cycle;\n\t\t\t\\foreach \\y in {1,2,...,9}{\\draw[thin] (-3.25,\\y) -- (-2.6,\\y-0.5);}\n\t\t\t\\fill[black!85] (-4.1,-1.4) rectangle (0,0);\n\t\t\t% Hệ trục tọa độ\n\t\t\t\\draw[->] (-4.2,0) -- (17.5,0) node[below] {$x$};\n\t\t\t\\draw[->] (0,-1.5) -- (0,12.2) node[left] {$y$};\n\t\t\t% Đường trượt f(x) = (x-10)^2 / (x+10)\n\t\t\t\\draw[thick,smooth,samples=100,domain=0:15] plot (\\x,{((\\x-10)^2)/(\\x+10)});\n\t\t\t% Đường gióng và kích thước\n\t\t\t\\draw[thin] (10,0) -- (10,-1.4);\n\t\t\t\\draw[thin] (15,0) -- (15,-1.4);\n\t\t\t\\draw[<->] (-1.3,0) -- (-1.3,10) node[midway,fill=gray!35,inner sep=1pt,font=\\scriptsize] {$10\\text{ m}$};\n\t\t\t\\draw[<->] (0,-1.0) -- (10,-1.0) node[midway,fill=white,inner sep=1pt,font=\\scriptsize] {$10\\text{ m}$};\n\t\t\t\\draw[<->] (10,-1.0) -- (15,-1.0) node[midway,fill=white,inner sep=1pt,font=\\scriptsize] {$5\\text{ m}$};\n\t\t\t\\draw[<->] (15,0) -- (15,1) node[midway,right,font=\\scriptsize] {$1\\text{ m}$};\n\t\t\t% Nhãn điểm\n\t\t\t\\node[above right,font=\\footnotesize] at (0,0) {$O$};\n\t\t\t\\node[right,font=\\footnotesize] at (0.2,10) {$A$};\n\t\t\t\\node[above,font=\\footnotesize] at (10,0.4) {$B$};\n\t\t\t\\node[above,font=\\footnotesize] at (15,1.15) {$C$};\n\t\t\\end{tikzpicture}\n\t\\end{center}\n\t\\shortans{1,67}\n\t\\loigiai{\n\t\tTa có đồ thị hàm số $f(x)$ tiếp xúc với trục $Ox$ tại điểm $B(10; 0)$ nên $f(x) = \\dfrac{a(x - 10)^2}{x + d}$.\\\\\n\t\tĐồ thị đi qua $A(0; 10) \\Rightarrow 10 = \\dfrac{a \\cdot 100}{d} \\Rightarrow d = 10a$.\\\\\n\t\tĐồ thị đi qua $C(15; 1)$:\n\t\t\\[\\begin{aligned}\n\t\t\t1 = \\dfrac{a \\cdot 25}{15 + d} &\\Rightarrow 15 + d = 25a \\\\\n\t\t\t&\\Rightarrow 15 + 10a = 25a \\\\\n\t\t\t&\\Rightarrow a = 1 \\Rightarrow d = 10.\n\t\t\\end{aligned}\\]\n\t\tDo đó $f(x) = \\dfrac{(x - 10)^2}{x + 10}$.\\\\\n\t\tVới $x = 5 \\Rightarrow y = \\dfrac{25}{15} \\approx 1{,}67$.\\\\\n\t\tVậy Nam cách vị trí ban đầu theo phương ngang $5\\text{ mét}$ thì Nam cách mặt đất $1{,}67\\text{ (m)}$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "ffc7a14883",
      "id6": "2D1N4-1",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "4",
      "lessonName": "Bài 4. Khảo sát sự biến thiên và vẽ đồ thị của hàm số",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 5",
      "figures": [],
      "stem": "Cho hàm số $y = \\dfrac{2x + 1}{x - 1}$ có đồ thị $(C)$.\n\t\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\\item Tìm các đường tiệm cận và tọa độ tâm đối xứng $I$ của $(C)$.\n\t\t\\item Gọi $A$ là giao điểm của $(C)$ với trục $Oy$. Tìm điểm $B$ đối xứng với $A$ qua $I$ và chứng minh rằng $B$ cũng thuộc $(C)$.\n\t\\end{enumerate}",
      "options": [],
      "answer": "",
      "solution": "\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\t\\item $\\lim\\limits_{x \\to \\pm\\infty} y = 2$ nên $(C)$ có tiệm cận ngang $y = 2$; $\\lim\\limits_{x \\to 1^+} y = +\\infty$, $\\lim\\limits_{x \\to 1^-} y = -\\infty$ nên $(C)$ có tiệm cận đứng $x = 1$.\\\\\n\t\t\tTâm đối xứng của $(C)$ là giao điểm của hai tiệm cận: $I(1; 2)$.\n\t\t\t\\item Với $x = 0$ thì $y = -1$ nên $A(0; -1)$. $I$ là trung điểm của $AB$ nên $x_B = 2 \\cdot 1 - 0 = 2$, $y_B = 2 \\cdot 2 - (-1) = 5$, tức là $B(2; 5)$.\\\\\n\t\t\tThay $x = 2$ vào hàm số: $y = \\dfrac{2 \\cdot 2 + 1}{2 - 1} = 5$.\\\\\n\t\t\tVậy $B \\in (C)$.\n\t\t\\end{enumerate}",
      "rawLatex": "\\begin{ex}%[2D1N4-1][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 5]\n\tCho hàm số $y = \\dfrac{2x + 1}{x - 1}$ có đồ thị $(C)$.\n\t\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\\item Tìm các đường tiệm cận và tọa độ tâm đối xứng $I$ của $(C)$.\n\t\t\\item Gọi $A$ là giao điểm của $(C)$ với trục $Oy$. Tìm điểm $B$ đối xứng với $A$ qua $I$ và chứng minh rằng $B$ cũng thuộc $(C)$.\n\t\\end{enumerate}\n\t\\loigiai{\n\t\t\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\t\\item $\\lim\\limits_{x \\to \\pm\\infty} y = 2$ nên $(C)$ có tiệm cận ngang $y = 2$; $\\lim\\limits_{x \\to 1^+} y = +\\infty$, $\\lim\\limits_{x \\to 1^-} y = -\\infty$ nên $(C)$ có tiệm cận đứng $x = 1$.\\\\\n\t\t\tTâm đối xứng của $(C)$ là giao điểm của hai tiệm cận: $I(1; 2)$.\n\t\t\t\\item Với $x = 0$ thì $y = -1$ nên $A(0; -1)$. $I$ là trung điểm của $AB$ nên $x_B = 2 \\cdot 1 - 0 = 2$, $y_B = 2 \\cdot 2 - (-1) = 5$, tức là $B(2; 5)$.\\\\\n\t\t\tThay $x = 2$ vào hàm số: $y = \\dfrac{2 \\cdot 2 + 1}{2 - 1} = 5$.\\\\\n\t\t\tVậy $B \\in (C)$.\n\t\t\\end{enumerate}\n\t}\n\\end{ex}"
    },
    {
      "uid": "57501224f5",
      "id6": "2D1H4-1",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "4",
      "lessonName": "Bài 4. Khảo sát sự biến thiên và vẽ đồ thị của hàm số",
      "level": "H",
      "form": "1",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 5",
      "figures": [],
      "stem": "Khảo sát sự biến thiên và vẽ đồ thị của các hàm số sau:\n\t\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\\item $y = -x^3 + 6x^2 - 9x + 12$;\n\t\t\\item $y = \\dfrac{2x - 1}{x + 1}$;\n\t\t\\item $y = \\dfrac{x^2 - 2x}{x - 1}$.\n\t\\end{enumerate}",
      "options": [],
      "answer": "",
      "solution": "\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\t\\item Tập xác định: $\\mathbb{R}$.\\\\\n\t\t\tSự biến thiên: $y' = -3x^2 + 12x - 9 = -3(x - 1)(x - 3)$; $y' = 0 \\Leftrightarrow x = 1$ hoặc $x = 3$.\\\\\n\t\t\t$\\lim\\limits_{x \\to -\\infty} y = +\\infty$, $\\lim\\limits_{x \\to +\\infty} y = -\\infty$; $y(1) = 8$, $y(3) = 12$.\\\\\n\t\t\tBảng biến thiên:\n\t\t\t\\begin{center}\n\t\t\t\t\\begin{tikzpicture}\n\t\t\t\t\t\\tkzTabInit[nocadre=false,lgt=1.2,espcl=2.2,deltacl=0.5]\n\t\t\t\t\t{$x$ /0.7,$y'$ /0.7,$y$ /2.0}\n\t\t\t\t\t{$-\\infty$,$1$,$3$,$+\\infty$}\n\t\t\t\t\t\\tkzTabLine{ ,-,0,+,0,-, }\n\t\t\t\t\t\\tkzTabVar{+/$+\\infty$,-/$8$,+/$12$,-/$-\\infty$}\n\t\t\t\t\\end{tikzpicture}\n\t\t\t\\end{center}\n\t\t\tHàm số đồng biến trên khoảng $(1; 3)$; nghịch biến trên các khoảng $(-\\infty; 1)$, $(3; +\\infty)$.\\\\\n\t\t\tHàm số đạt cực tiểu tại $x = 1$, $y_{\\text{CT}} = 8$; đạt cực đại tại $x = 3$, $y_{\\text{CĐ}} = 12$.\\\\\n\t\t\tĐồ thị: cắt trục tung tại điểm $(0; 12)$, đi qua các điểm $(1; 8)$, $(3; 12)$, $(4; 8)$ và nhận điểm $(2; 10)$ làm tâm đối xứng.\n\t\t\t\\begin{center}\n\t\t\t\t\\begin{tikzpicture}[xscale=0.85,yscale=0.3,>=stealth]\n\t\t\t\t\t\\draw[->] (-0.8,0) -- (5.2,0) node[below] {$x$};\n\t\t\t\t\t\\draw[->] (0,-1.5) -- (0,15.2) node[left] {$y$};\n\t\t\t\t\t\\draw[thick,smooth,samples=100,domain=-0.12:4.3] plot (\\x,{-(\\x)^3 + 6*(\\x)^2 - 9*\\x + 12});\n\t\t\t\t\t\\draw[dashed] (1,0) -- (1,8) -- (0,8);\n\t\t\t\t\t\\draw[dashed] (2,0) -- (2,10) -- (0,10);\n\t\t\t\t\t\\draw[dashed] (3,0) -- (3,12);\n\t\t\t\t\t\\draw[dashed] (4,0) -- (4,8);\n\t\t\t\t\t\\node[below left,font=\\footnotesize] at (0,0) {$O$};\n\t\t\t\t\t\\foreach \\x in {1,2,3,4}{\\node[below,font=\\footnotesize] at (\\x,0) {$\\x$};}\n\t\t\t\t\t\\node[left,font=\\footnotesize] at (0,8) {$8$};\n\t\t\t\t\t\\node[left,font=\\footnotesize] at (0,10) {$10$};\n\t\t\t\t\t\\node[left,font=\\footnotesize] at (0,12) {$12$};\n\t\t\t\t\\end{tikzpicture}\n\t\t\t\\end{center}\n\n\t\t\t\\item Tập xác định: $D = \\mathbb{R} \\setminus \\{-1\\}$.\\\\\n\t\t\tSự biến thiên: $y' = \\dfrac{3}{(x + 1)^2} > 0$ với mọi $x \\ne -1$.\\\\\n\t\t\t$\\lim\\limits_{x \\to \\pm\\infty} y = 2$ nên đường thẳng $y = 2$ là tiệm cận ngang; $\\lim\\limits_{x \\to -1^-} y = +\\infty$, $\\lim\\limits_{x \\to -1^+} y = -\\infty$ nên đường thẳng $x = -1$ là tiệm cận đứng.\\\\\n\t\t\tBảng biến thiên:\n\t\t\t\\begin{center}\n\t\t\t\t\\begin{tikzpicture}\n\t\t\t\t\t\\tkzTabInit[nocadre=false,lgt=1.2,espcl=2.5,deltacl=0.5]\n\t\t\t\t\t{$x$ /0.7,$y'$ /0.7,$y$ /2.0}\n\t\t\t\t\t{$-\\infty$,$-1$,$+\\infty$}\n\t\t\t\t\t\\tkzTabLine{ ,+,d,+, }\n\t\t\t\t\t\\tkzTabVar{-/$2$,+D-/$+\\infty$/$-\\infty$,+/$2$}\n\t\t\t\t\\end{tikzpicture}\n\t\t\t\\end{center}\n\t\t\tHàm số đồng biến trên các khoảng $(-\\infty; -1)$ và $(-1; +\\infty)$, không có cực trị.\\\\\n\t\t\tĐồ thị: cắt trục tung tại điểm $(0; -1)$, cắt trục hoành tại điểm $\\left(\\dfrac{1}{2}; 0\\right)$, nhận giao điểm $I(-1; 2)$ của hai tiệm cận làm tâm đối xứng.\n\t\t\t\\begin{center}\n\t\t\t\t\\begin{tikzpicture}[scale=0.68,>=stealth]\n\t\t\t\t\t\\draw[->] (-4.6,0) -- (3.2,0) node[below] {$x$};\n\t\t\t\t\t\\draw[->] (0,-3.2) -- (0,5.8) node[left] {$y$};\n\t\t\t\t\t\\draw[dashed] (-1,-3.0) -- (-1,5.5);\n\t\t\t\t\t\\draw[dashed] (-4.4,2) -- (3.0,2);\n\t\t\t\t\t\\draw[thick,smooth,samples=100,domain=-4.4:-1.85] plot (\\x,{(2*\\x-1)/(\\x+1)});\n\t\t\t\t\t\\draw[thick,smooth,samples=100,domain=-0.4:3.0] plot (\\x,{(2*\\x-1)/(\\x+1)});\n\t\t\t\t\t\\node[above left,font=\\footnotesize] at (-1,2) {$I$};\n\t\t\t\t\t\\node[above right,font=\\footnotesize] at (0,2) {$2$};\n\t\t\t\t\t\\node[above left,font=\\footnotesize] at (0,0) {$O$};\n\t\t\t\t\t\\node[below left,font=\\footnotesize] at (-1,0) {$-1$};\n\t\t\t\t\t\\node[below right,font=\\footnotesize] at (0.5,0) {$\\frac{1}{2}$};\n\t\t\t\t\t\\node[below left,font=\\footnotesize] at (0,-1) {$-1$};\n\t\t\t\t\\end{tikzpicture}\n\t\t\t\\end{center}\n\n\t\t\t\\item Tập xác định: $D = \\mathbb{R} \\setminus \\{1\\}$.\\\\\n\t\t\tSự biến thiên: $y = x - 1 - \\dfrac{1}{x - 1}$; $y' = 1 + \\dfrac{1}{(x - 1)^2} > 0$ với mọi $x \\ne 1$.\\\\\n\t\t\t$\\lim\\limits_{x \\to 1^-} y = +\\infty$, $\\lim\\limits_{x \\to 1^+} y = -\\infty$ nên đường thẳng $x = 1$ là tiệm cận đứng.\\\\\n\t\t\t$\\lim\\limits_{x \\to \\pm\\infty} [y - (x - 1)] = \\lim\\limits_{x \\to \\pm\\infty} \\dfrac{-1}{x - 1} = 0$ nên đường thẳng $y = x - 1$ là tiệm cận xiên; $\\lim\\limits_{x \\to -\\infty} y = -\\infty$, $\\lim\\limits_{x \\to +\\infty} y = +\\infty$.\\\\\n\t\t\tBảng biến thiên:\n\t\t\t\\begin{center}\n\t\t\t\t\\begin{tikzpicture}\n\t\t\t\t\t\\tkzTabInit[nocadre=false,lgt=1.2,espcl=2.5,deltacl=0.5]\n\t\t\t\t\t{$x$ /0.7,$y'$ /0.7,$y$ /2.0}\n\t\t\t\t\t{$-\\infty$,$1$,$+\\infty$}\n\t\t\t\t\t\\tkzTabLine{ ,+,d,+, }\n\t\t\t\t\t\\tkzTabVar{-/$-\\infty$,+D-/$+\\infty$/$-\\infty$,+/$+\\infty$}\n\t\t\t\t\\end{tikzpicture}\n\t\t\t\\end{center}\n\t\t\tHàm số đồng biến trên các khoảng $(-\\infty; 1)$ và $(1; +\\infty)$, không có cực trị.\\\\\n\t\t\tĐồ thị: cắt trục hoành tại các điểm $(0; 0)$, $(2; 0)$, nhận giao điểm $I(1; 0)$ của hai tiệm cận làm tâm đối xứng.\n\t\t\t\\begin{center}\n\t\t\t\t\\begin{tikzpicture}[scale=0.72,>=stealth]\n\t\t\t\t\t\\draw[->] (-2.8,0) -- (4.8,0) node[below] {$x$};\n\t\t\t\t\t\\draw[->] (0,-3.8) -- (0,4.2) node[left] {$y$};\n\t\t\t\t\t\\draw[dashed] (1,-3.6) -- (1,3.9);\n\t\t\t\t\t\\draw[dashed] (-2.4,-3.4) -- (4.6,3.6) node[below right,font=\\footnotesize] {$y = x - 1$};\n\t\t\t\t\t\\draw[thick,smooth,samples=100,domain=-2.3:0.74] plot (\\x,{\\x - 1 - 1/(\\x-1)});\n\t\t\t\t\t\\draw[thick,smooth,samples=100,domain=1.27:4.5] plot (\\x,{\\x - 1 - 1/(\\x-1)});\n\t\t\t\t\t\\node[above left,font=\\footnotesize] at (0,0) {$O$};\n\t\t\t\t\t\\node[below right,font=\\footnotesize] at (1,0) {$I$};\n\t\t\t\t\t\\node[below right,font=\\footnotesize] at (2,0) {$2$};\n\t\t\t\t\\end{tikzpicture}\n\t\t\t\\end{center}\n\t\t\\end{enumerate}",
      "rawLatex": "\\begin{ex}%[2D1H4-1][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 5]\n\tKhảo sát sự biến thiên và vẽ đồ thị của các hàm số sau:\n\t\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\\item $y = -x^3 + 6x^2 - 9x + 12$;\n\t\t\\item $y = \\dfrac{2x - 1}{x + 1}$;\n\t\t\\item $y = \\dfrac{x^2 - 2x}{x - 1}$.\n\t\\end{enumerate}\n\t\\loigiai{\n\t\t\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\t\\item Tập xác định: $\\mathbb{R}$.\\\\\n\t\t\tSự biến thiên: $y' = -3x^2 + 12x - 9 = -3(x - 1)(x - 3)$; $y' = 0 \\Leftrightarrow x = 1$ hoặc $x = 3$.\\\\\n\t\t\t$\\lim\\limits_{x \\to -\\infty} y = +\\infty$, $\\lim\\limits_{x \\to +\\infty} y = -\\infty$; $y(1) = 8$, $y(3) = 12$.\\\\\n\t\t\tBảng biến thiên:\n\t\t\t\\begin{center}\n\t\t\t\t\\begin{tikzpicture}\n\t\t\t\t\t\\tkzTabInit[nocadre=false,lgt=1.2,espcl=2.2,deltacl=0.5]\n\t\t\t\t\t{$x$ /0.7,$y'$ /0.7,$y$ /2.0}\n\t\t\t\t\t{$-\\infty$,$1$,$3$,$+\\infty$}\n\t\t\t\t\t\\tkzTabLine{ ,-,0,+,0,-, }\n\t\t\t\t\t\\tkzTabVar{+/$+\\infty$,-/$8$,+/$12$,-/$-\\infty$}\n\t\t\t\t\\end{tikzpicture}\n\t\t\t\\end{center}\n\t\t\tHàm số đồng biến trên khoảng $(1; 3)$; nghịch biến trên các khoảng $(-\\infty; 1)$, $(3; +\\infty)$.\\\\\n\t\t\tHàm số đạt cực tiểu tại $x = 1$, $y_{\\text{CT}} = 8$; đạt cực đại tại $x = 3$, $y_{\\text{CĐ}} = 12$.\\\\\n\t\t\tĐồ thị: cắt trục tung tại điểm $(0; 12)$, đi qua các điểm $(1; 8)$, $(3; 12)$, $(4; 8)$ và nhận điểm $(2; 10)$ làm tâm đối xứng.\n\t\t\t\\begin{center}\n\t\t\t\t\\begin{tikzpicture}[xscale=0.85,yscale=0.3,>=stealth]\n\t\t\t\t\t\\draw[->] (-0.8,0) -- (5.2,0) node[below] {$x$};\n\t\t\t\t\t\\draw[->] (0,-1.5) -- (0,15.2) node[left] {$y$};\n\t\t\t\t\t\\draw[thick,smooth,samples=100,domain=-0.12:4.3] plot (\\x,{-(\\x)^3 + 6*(\\x)^2 - 9*\\x + 12});\n\t\t\t\t\t\\draw[dashed] (1,0) -- (1,8) -- (0,8);\n\t\t\t\t\t\\draw[dashed] (2,0) -- (2,10) -- (0,10);\n\t\t\t\t\t\\draw[dashed] (3,0) -- (3,12);\n\t\t\t\t\t\\draw[dashed] (4,0) -- (4,8);\n\t\t\t\t\t\\node[below left,font=\\footnotesize] at (0,0) {$O$};\n\t\t\t\t\t\\foreach \\x in {1,2,3,4}{\\node[below,font=\\footnotesize] at (\\x,0) {$\\x$};}\n\t\t\t\t\t\\node[left,font=\\footnotesize] at (0,8) {$8$};\n\t\t\t\t\t\\node[left,font=\\footnotesize] at (0,10) {$10$};\n\t\t\t\t\t\\node[left,font=\\footnotesize] at (0,12) {$12$};\n\t\t\t\t\\end{tikzpicture}\n\t\t\t\\end{center}\n\n\t\t\t\\item Tập xác định: $D = \\mathbb{R} \\setminus \\{-1\\}$.\\\\\n\t\t\tSự biến thiên: $y' = \\dfrac{3}{(x + 1)^2} > 0$ với mọi $x \\ne -1$.\\\\\n\t\t\t$\\lim\\limits_{x \\to \\pm\\infty} y = 2$ nên đường thẳng $y = 2$ là tiệm cận ngang; $\\lim\\limits_{x \\to -1^-} y = +\\infty$, $\\lim\\limits_{x \\to -1^+} y = -\\infty$ nên đường thẳng $x = -1$ là tiệm cận đứng.\\\\\n\t\t\tBảng biến thiên:\n\t\t\t\\begin{center}\n\t\t\t\t\\begin{tikzpicture}\n\t\t\t\t\t\\tkzTabInit[nocadre=false,lgt=1.2,espcl=2.5,deltacl=0.5]\n\t\t\t\t\t{$x$ /0.7,$y'$ /0.7,$y$ /2.0}\n\t\t\t\t\t{$-\\infty$,$-1$,$+\\infty$}\n\t\t\t\t\t\\tkzTabLine{ ,+,d,+, }\n\t\t\t\t\t\\tkzTabVar{-/$2$,+D-/$+\\infty$/$-\\infty$,+/$2$}\n\t\t\t\t\\end{tikzpicture}\n\t\t\t\\end{center}\n\t\t\tHàm số đồng biến trên các khoảng $(-\\infty; -1)$ và $(-1; +\\infty)$, không có cực trị.\\\\\n\t\t\tĐồ thị: cắt trục tung tại điểm $(0; -1)$, cắt trục hoành tại điểm $\\left(\\dfrac{1}{2}; 0\\right)$, nhận giao điểm $I(-1; 2)$ của hai tiệm cận làm tâm đối xứng.\n\t\t\t\\begin{center}\n\t\t\t\t\\begin{tikzpicture}[scale=0.68,>=stealth]\n\t\t\t\t\t\\draw[->] (-4.6,0) -- (3.2,0) node[below] {$x$};\n\t\t\t\t\t\\draw[->] (0,-3.2) -- (0,5.8) node[left] {$y$};\n\t\t\t\t\t\\draw[dashed] (-1,-3.0) -- (-1,5.5);\n\t\t\t\t\t\\draw[dashed] (-4.4,2) -- (3.0,2);\n\t\t\t\t\t\\draw[thick,smooth,samples=100,domain=-4.4:-1.85] plot (\\x,{(2*\\x-1)/(\\x+1)});\n\t\t\t\t\t\\draw[thick,smooth,samples=100,domain=-0.4:3.0] plot (\\x,{(2*\\x-1)/(\\x+1)});\n\t\t\t\t\t\\node[above left,font=\\footnotesize] at (-1,2) {$I$};\n\t\t\t\t\t\\node[above right,font=\\footnotesize] at (0,2) {$2$};\n\t\t\t\t\t\\node[above left,font=\\footnotesize] at (0,0) {$O$};\n\t\t\t\t\t\\node[below left,font=\\footnotesize] at (-1,0) {$-1$};\n\t\t\t\t\t\\node[below right,font=\\footnotesize] at (0.5,0) {$\\frac{1}{2}$};\n\t\t\t\t\t\\node[below left,font=\\footnotesize] at (0,-1) {$-1$};\n\t\t\t\t\\end{tikzpicture}\n\t\t\t\\end{center}\n\n\t\t\t\\item Tập xác định: $D = \\mathbb{R} \\setminus \\{1\\}$.\\\\\n\t\t\tSự biến thiên: $y = x - 1 - \\dfrac{1}{x - 1}$; $y' = 1 + \\dfrac{1}{(x - 1)^2} > 0$ với mọi $x \\ne 1$.\\\\\n\t\t\t$\\lim\\limits_{x \\to 1^-} y = +\\infty$, $\\lim\\limits_{x \\to 1^+} y = -\\infty$ nên đường thẳng $x = 1$ là tiệm cận đứng.\\\\\n\t\t\t$\\lim\\limits_{x \\to \\pm\\infty} [y - (x - 1)] = \\lim\\limits_{x \\to \\pm\\infty} \\dfrac{-1}{x - 1} = 0$ nên đường thẳng $y = x - 1$ là tiệm cận xiên; $\\lim\\limits_{x \\to -\\infty} y = -\\infty$, $\\lim\\limits_{x \\to +\\infty} y = +\\infty$.\\\\\n\t\t\tBảng biến thiên:\n\t\t\t\\begin{center}\n\t\t\t\t\\begin{tikzpicture}\n\t\t\t\t\t\\tkzTabInit[nocadre=false,lgt=1.2,espcl=2.5,deltacl=0.5]\n\t\t\t\t\t{$x$ /0.7,$y'$ /0.7,$y$ /2.0}\n\t\t\t\t\t{$-\\infty$,$1$,$+\\infty$}\n\t\t\t\t\t\\tkzTabLine{ ,+,d,+, }\n\t\t\t\t\t\\tkzTabVar{-/$-\\infty$,+D-/$+\\infty$/$-\\infty$,+/$+\\infty$}\n\t\t\t\t\\end{tikzpicture}\n\t\t\t\\end{center}\n\t\t\tHàm số đồng biến trên các khoảng $(-\\infty; 1)$ và $(1; +\\infty)$, không có cực trị.\\\\\n\t\t\tĐồ thị: cắt trục hoành tại các điểm $(0; 0)$, $(2; 0)$, nhận giao điểm $I(1; 0)$ của hai tiệm cận làm tâm đối xứng.\n\t\t\t\\begin{center}\n\t\t\t\t\\begin{tikzpicture}[scale=0.72,>=stealth]\n\t\t\t\t\t\\draw[->] (-2.8,0) -- (4.8,0) node[below] {$x$};\n\t\t\t\t\t\\draw[->] (0,-3.8) -- (0,4.2) node[left] {$y$};\n\t\t\t\t\t\\draw[dashed] (1,-3.6) -- (1,3.9);\n\t\t\t\t\t\\draw[dashed] (-2.4,-3.4) -- (4.6,3.6) node[below right,font=\\footnotesize] {$y = x - 1$};\n\t\t\t\t\t\\draw[thick,smooth,samples=100,domain=-2.3:0.74] plot (\\x,{\\x - 1 - 1/(\\x-1)});\n\t\t\t\t\t\\draw[thick,smooth,samples=100,domain=1.27:4.5] plot (\\x,{\\x - 1 - 1/(\\x-1)});\n\t\t\t\t\t\\node[above left,font=\\footnotesize] at (0,0) {$O$};\n\t\t\t\t\t\\node[below right,font=\\footnotesize] at (1,0) {$I$};\n\t\t\t\t\t\\node[below right,font=\\footnotesize] at (2,0) {$2$};\n\t\t\t\t\\end{tikzpicture}\n\t\t\t\\end{center}\n\t\t\\end{enumerate}\n\t}\n\\end{ex}"
    },
    {
      "uid": "e63b9a8316",
      "id6": "2D1V4-3",
      "chapter": "2D1",
      "chapterName": "Chương I",
      "lesson": "4",
      "lessonName": "Bài 4. Khảo sát sự biến thiên và vẽ đồ thị của hàm số",
      "level": "V",
      "form": "3",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 5",
      "figures": [],
      "stem": "Cho hàm số $y = \\dfrac{2x - 1}{x - 1}$ có đồ thị $(H)$.\n\t\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\\item Khảo sát sự biến thiên và vẽ đồ thị $(H)$ của hàm số. Tìm tọa độ tâm đối xứng $I$ của đồ thị.\n\t\t\\item Tìm điều kiện của tham số $m$ để đường thẳng $d\\colon y = -x + m$ cắt đồ thị $(H)$ tại hai điểm phân biệt.\n\t\t\\item Chứng minh rằng tiếp tuyến của đồ thị $(H)$ tại mọi điểm $M$ thuộc $(H)$ luôn cắt hai tiệm cận của $(H)$ tại hai điểm $A$ và $B$ và diện tích tam giác $IAB$ không đổi.\n\t\\end{enumerate}",
      "options": [],
      "answer": "",
      "solution": "\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\t\\item Tập xác định: $D = \\mathbb{R} \\setminus \\{1\\}$.\\\\\n\t\t\tSự biến thiên: $y' = \\dfrac{-1}{(x - 1)^2} < 0$ với mọi $x \\ne 1$.\\\\\n\t\t\tTiệm cận: $\\lim\\limits_{x \\to \\pm\\infty} y = 2$ nên $y = 2$ là tiệm cận ngang; $\\lim\\limits_{x \\to 1^-} y = -\\infty$, $\\lim\\limits_{x \\to 1^+} y = +\\infty$ nên $x = 1$ là tiệm cận đứng.\\\\\n\t\t\tBảng biến thiên:\n\t\t\t\\begin{center}\n\t\t\t\t\\begin{tikzpicture}\n\t\t\t\t\t\\tkzTabInit[nocadre=false,lgt=1.2,espcl=2.5,deltacl=0.5]\n\t\t\t\t\t{$x$ /0.7,$y'$ /0.7,$y$ /2.0}\n\t\t\t\t\t{$-\\infty$,$1$,$+\\infty$}\n\t\t\t\t\t\\tkzTabLine{ ,-,d,-, }\n\t\t\t\t\t\\tkzTabVar{+/$2$,-D+/$-\\infty$/$+\\infty$,-/$2$}\n\t\t\t\t\\end{tikzpicture}\n\t\t\t\\end{center}\n\t\t\tHàm số nghịch biến trên mỗi khoảng $(-\\infty; 1)$ và $(1; +\\infty)$, không có cực trị.\\\\\n\t\t\tĐồ thị: cắt trục tung tại $(0; 1)$, cắt trục hoành tại $\\left(\\dfrac{1}{2}; 0\\right)$.\n\t\t\t\\begin{center}\n\t\t\t\t\\begin{tikzpicture}[scale=0.68,>=stealth]\n\t\t\t\t\t\\draw[->] (-3.2,0) -- (5.2,0) node[below] {$x$};\n\t\t\t\t\t\\draw[->] (0,-2.4) -- (0,6.2) node[left] {$y$};\n\t\t\t\t\t\\draw[dashed] (1,-2.2) -- (1,5.9);\n\t\t\t\t\t\\draw[dashed] (-3.0,2) -- (5.0,2);\n\t\t\t\t\t\\draw[thick,smooth,samples=100,domain=-3.0:0.76] plot (\\x,{(2*\\x-1)/(\\x-1)});\n\t\t\t\t\t\\draw[thick,smooth,samples=100,domain=1.27:5.0] plot (\\x,{(2*\\x-1)/(\\x-1)});\n\t\t\t\t\t\\node[below left,font=\\footnotesize] at (0,0) {$O$};\n\t\t\t\t\t\\node[below right,font=\\footnotesize] at (1,0) {$1$};\n\t\t\t\t\t\\node[below left,font=\\footnotesize] at (0,1) {$1$};\n\t\t\t\t\t\\node[above left,font=\\footnotesize] at (0,2) {$2$};\n\t\t\t\t\t\\node[above right,font=\\footnotesize] at (1,2) {$I$};\n\t\t\t\t\\end{tikzpicture}\n\t\t\t\\end{center}\n\t\t\tĐồ thị nhận giao điểm $I(1; 2)$ của hai đường tiệm cận làm tâm đối xứng.\n\n\t\t\t\\item Phương trình hoành độ giao điểm:\n\t\t\t\\[\\dfrac{2x - 1}{x - 1} = -x + m \\Leftrightarrow x^2 + (1 - m)x + m - 1 = 0 \\quad (1) \\text{ với } x \\ne 1.\\]\n\t\t\t$d$ cắt $(H)$ tại hai điểm phân biệt khi và chỉ khi $(1)$ có hai nghiệm phân biệt khác $1$:\n\t\t\t\\[\\begin{cases}\n\t\t\t\t\\Delta = (1 - m)^2 - 4(m - 1) > 0 \\\\\n\t\t\t\t1^2 + (1 - m)\\cdot 1 + m - 1 \\ne 0\n\t\t\t\\end{cases}\n\t\t\t\\Leftrightarrow \\begin{cases}\n\t\t\t\tm^2 - 6m + 5 > 0 \\\\\n\t\t\t\t1 \\ne 0\n\t\t\t\\end{cases}\n\t\t\t\\Leftrightarrow m < 1 \\text{ hoặc } m > 5.\\]\n\t\t\tVậy $m \\in (-\\infty; 1) \\cup (5; +\\infty)$.\n\n\t\t\t\\item Lấy $M\\left(t; \\dfrac{2t - 1}{t - 1}\\right) \\in (H)$ với $t \\ne 1$.\\\\\n\t\t\tTiếp tuyến $\\Delta$ của $(H)$ tại $M$:\n\t\t\t\\[y = -\\dfrac{1}{(t - 1)^2}(x - t) + \\dfrac{2t - 1}{t - 1}.\\]\n\t\t\tVới $x = 1$: $y = \\dfrac{1}{t - 1} + \\dfrac{2t - 1}{t - 1} = \\dfrac{2t}{t - 1}$, nên $\\Delta$ cắt tiệm cận đứng tại $A\\left(1; \\dfrac{2t}{t - 1}\\right)$.\\\\\n\t\t\tVới $y = 2$: $\\dfrac{x - t}{(t - 1)^2} = \\dfrac{2t - 1}{t - 1} - 2 = \\dfrac{1}{t - 1} \\Leftrightarrow x = 2t - 1$, nên $\\Delta$ cắt tiệm cận ngang tại $B(2t - 1; 2)$.\n\t\t\t\\begin{center}\n\t\t\t\t\\begin{tikzpicture}[scale=0.72,>=stealth]\n\t\t\t\t\t\\fill[gray!25] (1,2) -- (1,4) -- (3,2) -- cycle;\n\t\t\t\t\t\\draw[->] (-2.2,0) -- (5.2,0) node[below] {$x$};\n\t\t\t\t\t\\draw[->] (0,-1.8) -- (0,6.2) node[left] {$y$};\n\t\t\t\t\t\\draw[dashed] (1,-1.6) -- (1,5.9);\n\t\t\t\t\t\\draw[dashed] (-2.0,2) -- (5.0,2);\n\t\t\t\t\t\\draw[thick,smooth,samples=100,domain=-2.0:0.72] plot (\\x,{(2*\\x-1)/(\\x-1)});\n\t\t\t\t\t\\draw[thick,smooth,samples=100,domain=1.27:5.0] plot (\\x,{(2*\\x-1)/(\\x-1)});\n\t\t\t\t\t% Tiếp tuyến tại M(2,3): y = -x + 5\n\t\t\t\t\t\\draw[thick] (0.4,4.6) -- (3.8,1.2);\n\t\t\t\t\t\\fill (1,4) circle (1.5pt) node[below left,font=\\footnotesize] {$A$};\n\t\t\t\t\t\\fill (2,3) circle (1.5pt) node[above right,font=\\footnotesize] {$M$};\n\t\t\t\t\t\\fill (3,2) circle (1.5pt) node[below,font=\\footnotesize] {$B$};\n\t\t\t\t\t\\node[below left,font=\\footnotesize] at (1,2) {$I$};\n\t\t\t\t\t\\node[below left,font=\\footnotesize] at (0,0) {$O$};\n\t\t\t\t\t\\node[below right,font=\\footnotesize] at (1,0) {$1$};\n\t\t\t\t\t\\node[above left,font=\\footnotesize] at (0,2) {$2$};\n\t\t\t\t\\end{tikzpicture}\n\t\t\t\\end{center}\n\t\t\tTa có $IA = \\left|\\dfrac{2t}{t - 1} - 2\\right| = \\dfrac{2}{|t - 1|}$, $IB = |2t - 1 - 1| = 2|t - 1|$, và $IA \\perp IB$ (hai tiệm cận vuông góc).\n\t\t\t\\[S_{IAB} = \\dfrac{1}{2} IA \\cdot IB = \\dfrac{1}{2} \\cdot \\dfrac{2}{|t - 1|} \\cdot 2|t - 1| = 2\\]\n\t\t\t(không phụ thuộc vào $t$).\\\\\n\t\t\tVậy diện tích tam giác $IAB$ không đổi, bằng $2$.\n\t\t\\end{enumerate}",
      "rawLatex": "\\begin{ex}%[2D1V4-3][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 5]\n\tCho hàm số $y = \\dfrac{2x - 1}{x - 1}$ có đồ thị $(H)$.\n\t\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\\item Khảo sát sự biến thiên và vẽ đồ thị $(H)$ của hàm số. Tìm tọa độ tâm đối xứng $I$ của đồ thị.\n\t\t\\item Tìm điều kiện của tham số $m$ để đường thẳng $d\\colon y = -x + m$ cắt đồ thị $(H)$ tại hai điểm phân biệt.\n\t\t\\item Chứng minh rằng tiếp tuyến của đồ thị $(H)$ tại mọi điểm $M$ thuộc $(H)$ luôn cắt hai tiệm cận của $(H)$ tại hai điểm $A$ và $B$ và diện tích tam giác $IAB$ không đổi.\n\t\\end{enumerate}\n\t\\loigiai{\n\t\t\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\t\\item Tập xác định: $D = \\mathbb{R} \\setminus \\{1\\}$.\\\\\n\t\t\tSự biến thiên: $y' = \\dfrac{-1}{(x - 1)^2} < 0$ với mọi $x \\ne 1$.\\\\\n\t\t\tTiệm cận: $\\lim\\limits_{x \\to \\pm\\infty} y = 2$ nên $y = 2$ là tiệm cận ngang; $\\lim\\limits_{x \\to 1^-} y = -\\infty$, $\\lim\\limits_{x \\to 1^+} y = +\\infty$ nên $x = 1$ là tiệm cận đứng.\\\\\n\t\t\tBảng biến thiên:\n\t\t\t\\begin{center}\n\t\t\t\t\\begin{tikzpicture}\n\t\t\t\t\t\\tkzTabInit[nocadre=false,lgt=1.2,espcl=2.5,deltacl=0.5]\n\t\t\t\t\t{$x$ /0.7,$y'$ /0.7,$y$ /2.0}\n\t\t\t\t\t{$-\\infty$,$1$,$+\\infty$}\n\t\t\t\t\t\\tkzTabLine{ ,-,d,-, }\n\t\t\t\t\t\\tkzTabVar{+/$2$,-D+/$-\\infty$/$+\\infty$,-/$2$}\n\t\t\t\t\\end{tikzpicture}\n\t\t\t\\end{center}\n\t\t\tHàm số nghịch biến trên mỗi khoảng $(-\\infty; 1)$ và $(1; +\\infty)$, không có cực trị.\\\\\n\t\t\tĐồ thị: cắt trục tung tại $(0; 1)$, cắt trục hoành tại $\\left(\\dfrac{1}{2}; 0\\right)$.\n\t\t\t\\begin{center}\n\t\t\t\t\\begin{tikzpicture}[scale=0.68,>=stealth]\n\t\t\t\t\t\\draw[->] (-3.2,0) -- (5.2,0) node[below] {$x$};\n\t\t\t\t\t\\draw[->] (0,-2.4) -- (0,6.2) node[left] {$y$};\n\t\t\t\t\t\\draw[dashed] (1,-2.2) -- (1,5.9);\n\t\t\t\t\t\\draw[dashed] (-3.0,2) -- (5.0,2);\n\t\t\t\t\t\\draw[thick,smooth,samples=100,domain=-3.0:0.76] plot (\\x,{(2*\\x-1)/(\\x-1)});\n\t\t\t\t\t\\draw[thick,smooth,samples=100,domain=1.27:5.0] plot (\\x,{(2*\\x-1)/(\\x-1)});\n\t\t\t\t\t\\node[below left,font=\\footnotesize] at (0,0) {$O$};\n\t\t\t\t\t\\node[below right,font=\\footnotesize] at (1,0) {$1$};\n\t\t\t\t\t\\node[below left,font=\\footnotesize] at (0,1) {$1$};\n\t\t\t\t\t\\node[above left,font=\\footnotesize] at (0,2) {$2$};\n\t\t\t\t\t\\node[above right,font=\\footnotesize] at (1,2) {$I$};\n\t\t\t\t\\end{tikzpicture}\n\t\t\t\\end{center}\n\t\t\tĐồ thị nhận giao điểm $I(1; 2)$ của hai đường tiệm cận làm tâm đối xứng.\n\n\t\t\t\\item Phương trình hoành độ giao điểm:\n\t\t\t\\[\\dfrac{2x - 1}{x - 1} = -x + m \\Leftrightarrow x^2 + (1 - m)x + m - 1 = 0 \\quad (1) \\text{ với } x \\ne 1.\\]\n\t\t\t$d$ cắt $(H)$ tại hai điểm phân biệt khi và chỉ khi $(1)$ có hai nghiệm phân biệt khác $1$:\n\t\t\t\\[\\begin{cases}\n\t\t\t\t\\Delta = (1 - m)^2 - 4(m - 1) > 0 \\\\\n\t\t\t\t1^2 + (1 - m)\\cdot 1 + m - 1 \\ne 0\n\t\t\t\\end{cases}\n\t\t\t\\Leftrightarrow \\begin{cases}\n\t\t\t\tm^2 - 6m + 5 > 0 \\\\\n\t\t\t\t1 \\ne 0\n\t\t\t\\end{cases}\n\t\t\t\\Leftrightarrow m < 1 \\text{ hoặc } m > 5.\\]\n\t\t\tVậy $m \\in (-\\infty; 1) \\cup (5; +\\infty)$.\n\n\t\t\t\\item Lấy $M\\left(t; \\dfrac{2t - 1}{t - 1}\\right) \\in (H)$ với $t \\ne 1$.\\\\\n\t\t\tTiếp tuyến $\\Delta$ của $(H)$ tại $M$:\n\t\t\t\\[y = -\\dfrac{1}{(t - 1)^2}(x - t) + \\dfrac{2t - 1}{t - 1}.\\]\n\t\t\tVới $x = 1$: $y = \\dfrac{1}{t - 1} + \\dfrac{2t - 1}{t - 1} = \\dfrac{2t}{t - 1}$, nên $\\Delta$ cắt tiệm cận đứng tại $A\\left(1; \\dfrac{2t}{t - 1}\\right)$.\\\\\n\t\t\tVới $y = 2$: $\\dfrac{x - t}{(t - 1)^2} = \\dfrac{2t - 1}{t - 1} - 2 = \\dfrac{1}{t - 1} \\Leftrightarrow x = 2t - 1$, nên $\\Delta$ cắt tiệm cận ngang tại $B(2t - 1; 2)$.\n\t\t\t\\begin{center}\n\t\t\t\t\\begin{tikzpicture}[scale=0.72,>=stealth]\n\t\t\t\t\t\\fill[gray!25] (1,2) -- (1,4) -- (3,2) -- cycle;\n\t\t\t\t\t\\draw[->] (-2.2,0) -- (5.2,0) node[below] {$x$};\n\t\t\t\t\t\\draw[->] (0,-1.8) -- (0,6.2) node[left] {$y$};\n\t\t\t\t\t\\draw[dashed] (1,-1.6) -- (1,5.9);\n\t\t\t\t\t\\draw[dashed] (-2.0,2) -- (5.0,2);\n\t\t\t\t\t\\draw[thick,smooth,samples=100,domain=-2.0:0.72] plot (\\x,{(2*\\x-1)/(\\x-1)});\n\t\t\t\t\t\\draw[thick,smooth,samples=100,domain=1.27:5.0] plot (\\x,{(2*\\x-1)/(\\x-1)});\n\t\t\t\t\t% Tiếp tuyến tại M(2,3): y = -x + 5\n\t\t\t\t\t\\draw[thick] (0.4,4.6) -- (3.8,1.2);\n\t\t\t\t\t\\fill (1,4) circle (1.5pt) node[below left,font=\\footnotesize] {$A$};\n\t\t\t\t\t\\fill (2,3) circle (1.5pt) node[above right,font=\\footnotesize] {$M$};\n\t\t\t\t\t\\fill (3,2) circle (1.5pt) node[below,font=\\footnotesize] {$B$};\n\t\t\t\t\t\\node[below left,font=\\footnotesize] at (1,2) {$I$};\n\t\t\t\t\t\\node[below left,font=\\footnotesize] at (0,0) {$O$};\n\t\t\t\t\t\\node[below right,font=\\footnotesize] at (1,0) {$1$};\n\t\t\t\t\t\\node[above left,font=\\footnotesize] at (0,2) {$2$};\n\t\t\t\t\\end{tikzpicture}\n\t\t\t\\end{center}\n\t\t\tTa có $IA = \\left|\\dfrac{2t}{t - 1} - 2\\right| = \\dfrac{2}{|t - 1|}$, $IB = |2t - 1 - 1| = 2|t - 1|$, và $IA \\perp IB$ (hai tiệm cận vuông góc).\n\t\t\t\\[S_{IAB} = \\dfrac{1}{2} IA \\cdot IB = \\dfrac{1}{2} \\cdot \\dfrac{2}{|t - 1|} \\cdot 2|t - 1| = 2\\]\n\t\t\t(không phụ thuộc vào $t$).\\\\\n\t\t\tVậy diện tích tam giác $IAB$ không đổi, bằng $2$.\n\t\t\\end{enumerate}\n\t}\n\\end{ex}"
    },
    {
      "uid": "130cc1bc03",
      "id6": "2H2N1-1",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "1",
      "lessonName": "Bài 6. Vectơ trong không gian",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 6",
      "figures": [],
      "stem": "Cho hình hộp $ABCD.A'B'C'D'$. Phát biểu nào sau đây là đúng?",
      "options": [
        {
          "label": "A",
          "text": "$\\overrightarrow{BA} + \\overrightarrow{BC} + \\overrightarrow{BB'} = \\overrightarrow{BD}$.",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$\\overrightarrow{BA} + \\overrightarrow{BC} + \\overrightarrow{BB'} = \\overrightarrow{BA'}$.",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$\\overrightarrow{BA} + \\overrightarrow{BC} + \\overrightarrow{BB'} = \\overrightarrow{BD'}$.",
          "isTrue": true
        },
        {
          "label": "D",
          "text": "$\\overrightarrow{BA} + \\overrightarrow{BC} + \\overrightarrow{BB'} = \\overrightarrow{BC'}$.",
          "isTrue": false
        }
      ],
      "answer": "C",
      "solution": "\\begin{center}\n\t\t\t\\begin{tikzpicture}[scale=0.85, line join=round, line cap=round, >=stealth, font=\\footnotesize]\n\t\t\t\t\\coordinate (B) at (0,0);\n\t\t\t\t\\coordinate (C) at (2.8,0);\n\t\t\t\t\\coordinate (A) at (1.1,0.9);\n\t\t\t\t\\coordinate (D) at (3.9,0.9);\n\t\t\t\t\\coordinate (B') at (0,2.7);\n\t\t\t\t\\coordinate (C') at (2.8,2.7);\n\t\t\t\t\\coordinate (A') at (1.1,3.6);\n\t\t\t\t\\coordinate (D') at (3.9,3.6);\n\t\t\t\t\\draw (B)--(C)--(D)--(D')--(C')--(B')--cycle;\n\t\t\t\t\\draw (B')--(A')--(D') (C)--(C');\n\t\t\t\t\\draw[dashed] (B)--(A)--(D) (A)--(A') (B)--(D');\n\t\t\t\t\\foreach \\p/\\g in {B/225, C/-45, D/0, A/135, B'/180, C'/-35, D'/45, A'/135}\n\t\t\t\t\t\\fill (\\p) circle (1pt) node[shift={(\\g:2.8mm)}]{$\\p$};\n\t\t\t\\end{tikzpicture}\n\t\t\\end{center}\n\t\tTheo quy tắc hình hộp ta có: $\\overrightarrow{BA} + \\overrightarrow{BC} + \\overrightarrow{BB'} = \\overrightarrow{BD'}$.",
      "rawLatex": "\\begin{ex}%[2H2N1-1][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 6]\n\tCho hình hộp $ABCD.A'B'C'D'$. Phát biểu nào sau đây là đúng?\n\t\\choice\n\t{$\\overrightarrow{BA} + \\overrightarrow{BC} + \\overrightarrow{BB'} = \\overrightarrow{BD}$.}\n\t{$\\overrightarrow{BA} + \\overrightarrow{BC} + \\overrightarrow{BB'} = \\overrightarrow{BA'}$.}\n\t{\\True $\\overrightarrow{BA} + \\overrightarrow{BC} + \\overrightarrow{BB'} = \\overrightarrow{BD'}$.}\n\t{$\\overrightarrow{BA} + \\overrightarrow{BC} + \\overrightarrow{BB'} = \\overrightarrow{BC'}$.}\n\t\\loigiai{\n\t\t\\begin{center}\n\t\t\t\\begin{tikzpicture}[scale=0.85, line join=round, line cap=round, >=stealth, font=\\footnotesize]\n\t\t\t\t\\coordinate (B) at (0,0);\n\t\t\t\t\\coordinate (C) at (2.8,0);\n\t\t\t\t\\coordinate (A) at (1.1,0.9);\n\t\t\t\t\\coordinate (D) at (3.9,0.9);\n\t\t\t\t\\coordinate (B') at (0,2.7);\n\t\t\t\t\\coordinate (C') at (2.8,2.7);\n\t\t\t\t\\coordinate (A') at (1.1,3.6);\n\t\t\t\t\\coordinate (D') at (3.9,3.6);\n\t\t\t\t\\draw (B)--(C)--(D)--(D')--(C')--(B')--cycle;\n\t\t\t\t\\draw (B')--(A')--(D') (C)--(C');\n\t\t\t\t\\draw[dashed] (B)--(A)--(D) (A)--(A') (B)--(D');\n\t\t\t\t\\foreach \\p/\\g in {B/225, C/-45, D/0, A/135, B'/180, C'/-35, D'/45, A'/135}\n\t\t\t\t\t\\fill (\\p) circle (1pt) node[shift={(\\g:2.8mm)}]{$\\p$};\n\t\t\t\\end{tikzpicture}\n\t\t\\end{center}\n\t\tTheo quy tắc hình hộp ta có: $\\overrightarrow{BA} + \\overrightarrow{BC} + \\overrightarrow{BB'} = \\overrightarrow{BD'}$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "750b66c76c",
      "id6": "2H2N1-1",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "1",
      "lessonName": "Bài 6. Vectơ trong không gian",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 6",
      "figures": [
        "figures/fig_360d9ea10e1e.svg"
      ],
      "stem": "Cho hình hộp chữ nhật $ABCD.A'B'C'D'$ (tham khảo hình vẽ dưới). Khẳng định nào dưới đây đúng?",
      "options": [
        {
          "label": "A",
          "text": "$\\overrightarrow{AC'} = \\overrightarrow{BD'}$.",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$\\overrightarrow{AC'}$ cùng phương với $\\overrightarrow{A'C'}$.",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$\\overrightarrow{AD}$ cùng hướng với $\\overrightarrow{B'C'}$.",
          "isTrue": true
        },
        {
          "label": "D",
          "text": "$\\overrightarrow{CD}$ cùng hướng với $\\overrightarrow{D'C'}$.",
          "isTrue": false
        }
      ],
      "answer": "C",
      "solution": "Vì $ABCD.A'B'C'D'$ là hình hộp nên $AD \\parallel B'C'$ và $AD = B'C'$. Do đó $\\overrightarrow{AD}$ cùng hướng với $\\overrightarrow{B'C'}$.",
      "rawLatex": "\\begin{ex}%[2H2N1-1][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 6]\n\tCho hình hộp chữ nhật $ABCD.A'B'C'D'$ (tham khảo hình vẽ dưới). Khẳng định nào dưới đây đúng?\n\t\\begin{center}\n\t\t\\begin{tikzpicture}[scale=0.85, line join=round, line cap=round, >=stealth, font=\\footnotesize]\n\t\t\t\\coordinate (B') at (0,0);\n\t\t\t\\coordinate (C') at (2.6,0);\n\t\t\t\\coordinate (A') at (1.0,0.95);\n\t\t\t\\coordinate (D') at (3.6,0.95);\n\t\t\t\\coordinate (B) at (0,2.5);\n\t\t\t\\coordinate (C) at (2.6,2.5);\n\t\t\t\\coordinate (A) at (1.0,3.45);\n\t\t\t\\coordinate (D) at (3.6,3.45);\n\t\t\t\\draw (B')--(C')--(D')--(D)--(C)--(B)--cycle;\n\t\t\t\\draw (B)--(A)--(D) (C)--(C');\n\t\t\t\\draw[dashed] (B')--(A')--(D') (A)--(A') (A)--(C');\n\t\t\t\\foreach \\p/\\g in {B'/210, C'/-45, D'/0, A'/160, B/180, C/-30, D/45, A/110}\n\t\t\t\t\\fill (\\p) circle (1pt) node[shift={(\\g:2.8mm)}]{$\\p$};\n\t\t\\end{tikzpicture}\n\t\\end{center}\n\t\\choice\n\t{$\\overrightarrow{AC'} = \\overrightarrow{BD'}$.}\n\t{$\\overrightarrow{AC'}$ cùng phương với $\\overrightarrow{A'C'}$.}\n\t{\\True $\\overrightarrow{AD}$ cùng hướng với $\\overrightarrow{B'C'}$.}\n\t{$\\overrightarrow{CD}$ cùng hướng với $\\overrightarrow{D'C'}$.}\n\t\\loigiai{\n\t\tVì $ABCD.A'B'C'D'$ là hình hộp nên $AD \\parallel B'C'$ và $AD = B'C'$. Do đó $\\overrightarrow{AD}$ cùng hướng với $\\overrightarrow{B'C'}$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "f080c626ea",
      "id6": "2H2N1-1",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "1",
      "lessonName": "Bài 6. Vectơ trong không gian",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 6",
      "figures": [],
      "stem": "Cho ba điểm phân biệt $A$, $C$, $E$. Biết $\\overrightarrow{a} = \\overrightarrow{AE} + \\overrightarrow{EC}$, tìm khẳng định đúng?",
      "options": [
        {
          "label": "A",
          "text": "$\\overrightarrow{a} = \\overrightarrow{EC}$.",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$\\overrightarrow{a} = \\overrightarrow{AC}$.",
          "isTrue": true
        },
        {
          "label": "C",
          "text": "$\\overrightarrow{a} = \\overrightarrow{AE}$.",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$\\overrightarrow{a} = \\overrightarrow{CA}$.",
          "isTrue": false
        }
      ],
      "answer": "B",
      "solution": "Ta có $\\overrightarrow{a} = \\overrightarrow{AE} + \\overrightarrow{EC} = \\overrightarrow{AC}$.",
      "rawLatex": "\\begin{ex}%[2H2N1-1][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 6]\n\tCho ba điểm phân biệt $A$, $C$, $E$. Biết $\\overrightarrow{a} = \\overrightarrow{AE} + \\overrightarrow{EC}$, tìm khẳng định đúng?\n\t\\choice\n\t{$\\overrightarrow{a} = \\overrightarrow{EC}$.}\n\t{\\True $\\overrightarrow{a} = \\overrightarrow{AC}$.}\n\t{$\\overrightarrow{a} = \\overrightarrow{AE}$.}\n\t{$\\overrightarrow{a} = \\overrightarrow{CA}$.}\n\t\\loigiai{\n\t\tTa có $\\overrightarrow{a} = \\overrightarrow{AE} + \\overrightarrow{EC} = \\overrightarrow{AC}$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "9a47cac150",
      "id6": "2H2H1-1",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "1",
      "lessonName": "Bài 6. Vectơ trong không gian",
      "level": "H",
      "form": "1",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 6",
      "figures": [],
      "stem": "Cho tứ diện $ABCD$. Gọi $M$, $N$ lần lượt là trung điểm của $AB$, $CD$ và $G$ là trung điểm của $MN$. Trong các khẳng định sau, khẳng định nào \\textbf{sai}?",
      "options": [
        {
          "label": "A",
          "text": "$\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} = \\overrightarrow{GD}$.",
          "isTrue": true
        },
        {
          "label": "B",
          "text": "$\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} + \\overrightarrow{GD} = \\overrightarrow{0}$.",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$\\overrightarrow{GM} + \\overrightarrow{GN} = \\overrightarrow{0}$.",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$\\overrightarrow{MA} + \\overrightarrow{MB} + \\overrightarrow{MC} + \\overrightarrow{MD} = 4\\overrightarrow{MG}$.",
          "isTrue": false
        }
      ],
      "answer": "A",
      "solution": "\\begin{center}\n\t\t\t\\begin{tikzpicture}[scale=0.85, line join=round, line cap=round, >=stealth, font=\\footnotesize]\n\t\t\t\t\\coordinate (B) at (0,0);\n\t\t\t\t\\coordinate (C) at (1.8,-1.1);\n\t\t\t\t\\coordinate (D) at (4.0,0);\n\t\t\t\t\\coordinate (A) at (1.8,2.9);\n\t\t\t\t\\coordinate (M) at (0.9,1.45);\n\t\t\t\t\\coordinate (N) at (2.9,-0.55);\n\t\t\t\t\\coordinate (G) at (1.9,0.45);\n\t\t\t\t\\draw (A)--(B)--(C)--(D)--cycle (A)--(C);\n\t\t\t\t\\draw[dashed] (B)--(D) (M)--(N);\n\t\t\t\t\\foreach \\p/\\g in {A/90, B/180, C/-90, D/0, M/150, N/-45, G/25}\n\t\t\t\t\t\\fill (\\p) circle (1.2pt) node[shift={(\\g:2.8mm)}]{$\\p$};\n\t\t\t\\end{tikzpicture}\n\t\t\\end{center}\n\t\tVì $G$ là trung điểm của $MN$ nên $\\overrightarrow{GM} + \\overrightarrow{GN} = \\overrightarrow{0}$ đúng.\\\\\n\t\tTa có\n\t\t$$\\heva{&\\overrightarrow{GA} + \\overrightarrow{GB} = 2\\overrightarrow{GM} \\\\ &\\overrightarrow{GC} + \\overrightarrow{GD} = 2\\overrightarrow{GN}} \\Rightarrow \\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} + \\overrightarrow{GD} = 2\\left(\\overrightarrow{GM} + \\overrightarrow{GN}\\right) = 2 \\cdot \\overrightarrow{0} = \\overrightarrow{0}.$$\n\t\tDo đó khẳng định $\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} + \\overrightarrow{GD} = \\overrightarrow{0}$ đúng, suy ra khẳng định $\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} = \\overrightarrow{GD}$ sai.\\\\\n\t\tTa có $\\overrightarrow{MA} + \\overrightarrow{MB} + \\overrightarrow{MC} + \\overrightarrow{MD} = 4\\overrightarrow{MG} + \\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} + \\overrightarrow{GD} = 4\\overrightarrow{MG}$.\\\\\n\t\tSuy ra khẳng định $\\overrightarrow{MA} + \\overrightarrow{MB} + \\overrightarrow{MC} + \\overrightarrow{MD} = 4\\overrightarrow{MG}$ đúng.",
      "rawLatex": "\\begin{ex}%[2H2H1-1][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 6]\n\tCho tứ diện $ABCD$. Gọi $M$, $N$ lần lượt là trung điểm của $AB$, $CD$ và $G$ là trung điểm của $MN$. Trong các khẳng định sau, khẳng định nào \\textbf{sai}?\n\t\\choice\n\t{\\True $\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} = \\overrightarrow{GD}$.}\n\t{$\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} + \\overrightarrow{GD} = \\overrightarrow{0}$.}\n\t{$\\overrightarrow{GM} + \\overrightarrow{GN} = \\overrightarrow{0}$.}\n\t{$\\overrightarrow{MA} + \\overrightarrow{MB} + \\overrightarrow{MC} + \\overrightarrow{MD} = 4\\overrightarrow{MG}$.}\n\t\\loigiai{\n\t\t\\begin{center}\n\t\t\t\\begin{tikzpicture}[scale=0.85, line join=round, line cap=round, >=stealth, font=\\footnotesize]\n\t\t\t\t\\coordinate (B) at (0,0);\n\t\t\t\t\\coordinate (C) at (1.8,-1.1);\n\t\t\t\t\\coordinate (D) at (4.0,0);\n\t\t\t\t\\coordinate (A) at (1.8,2.9);\n\t\t\t\t\\coordinate (M) at (0.9,1.45);\n\t\t\t\t\\coordinate (N) at (2.9,-0.55);\n\t\t\t\t\\coordinate (G) at (1.9,0.45);\n\t\t\t\t\\draw (A)--(B)--(C)--(D)--cycle (A)--(C);\n\t\t\t\t\\draw[dashed] (B)--(D) (M)--(N);\n\t\t\t\t\\foreach \\p/\\g in {A/90, B/180, C/-90, D/0, M/150, N/-45, G/25}\n\t\t\t\t\t\\fill (\\p) circle (1.2pt) node[shift={(\\g:2.8mm)}]{$\\p$};\n\t\t\t\\end{tikzpicture}\n\t\t\\end{center}\n\t\tVì $G$ là trung điểm của $MN$ nên $\\overrightarrow{GM} + \\overrightarrow{GN} = \\overrightarrow{0}$ đúng.\\\\\n\t\tTa có\n\t\t$$\\heva{&\\overrightarrow{GA} + \\overrightarrow{GB} = 2\\overrightarrow{GM} \\\\ &\\overrightarrow{GC} + \\overrightarrow{GD} = 2\\overrightarrow{GN}} \\Rightarrow \\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} + \\overrightarrow{GD} = 2\\left(\\overrightarrow{GM} + \\overrightarrow{GN}\\right) = 2 \\cdot \\overrightarrow{0} = \\overrightarrow{0}.$$\n\t\tDo đó khẳng định $\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} + \\overrightarrow{GD} = \\overrightarrow{0}$ đúng, suy ra khẳng định $\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} = \\overrightarrow{GD}$ sai.\\\\\n\t\tTa có $\\overrightarrow{MA} + \\overrightarrow{MB} + \\overrightarrow{MC} + \\overrightarrow{MD} = 4\\overrightarrow{MG} + \\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} + \\overrightarrow{GD} = 4\\overrightarrow{MG}$.\\\\\n\t\tSuy ra khẳng định $\\overrightarrow{MA} + \\overrightarrow{MB} + \\overrightarrow{MC} + \\overrightarrow{MD} = 4\\overrightarrow{MG}$ đúng.\n\t}\n\\end{ex}"
    },
    {
      "uid": "98151b7343",
      "id6": "2H2H1-1",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "1",
      "lessonName": "Bài 6. Vectơ trong không gian",
      "level": "H",
      "form": "1",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 6",
      "figures": [
        "figures/fig_a5071e88c6ed.svg"
      ],
      "stem": "Cho tứ diện $ABCD$. Gọi $E$, $F$ lần lượt là trung điểm của cạnh $AB$ và cạnh $CD$. Gọi $G$ là trung điểm của đoạn $EF$. Khẳng định nào dưới đây đúng?",
      "options": [
        {
          "label": "A",
          "text": "$\\overrightarrow{GA} + \\overrightarrow{GB} = \\overrightarrow{GC} + \\overrightarrow{GD}$.",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$\\overrightarrow{EF} = \\overrightarrow{AD} + \\overrightarrow{BC}$.",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$\\overrightarrow{AB} + \\overrightarrow{AC} + \\overrightarrow{AD} = 3\\overrightarrow{AG}$.",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$2\\overrightarrow{EF} = \\overrightarrow{AD} + \\overrightarrow{BC}$.",
          "isTrue": true
        }
      ],
      "answer": "D",
      "solution": "Ta có $\\overrightarrow{AD} + \\overrightarrow{BC} = 2\\overrightarrow{EF} + \\overrightarrow{AE} + \\overrightarrow{BE} + \\overrightarrow{FD} + \\overrightarrow{FC}$.\\\\\n\t\tDo $E$, $F$ lần lượt là trung điểm của hai cạnh $AB$ và $CD$ nên $\\overrightarrow{AE} + \\overrightarrow{BE} = \\overrightarrow{0}$ và $\\overrightarrow{FC} + \\overrightarrow{FD} = \\overrightarrow{0}$.\\\\\n\t\tVậy $\\overrightarrow{AD} + \\overrightarrow{BC} = 2\\overrightarrow{EF}$.",
      "rawLatex": "\\begin{ex}%[2H2H1-1][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 6]\n\tCho tứ diện $ABCD$. Gọi $E$, $F$ lần lượt là trung điểm của cạnh $AB$ và cạnh $CD$. Gọi $G$ là trung điểm của đoạn $EF$. Khẳng định nào dưới đây đúng?\n\t\\begin{center}\n\t\t\\begin{tikzpicture}[scale=0.85, line join=round, line cap=round, >=stealth, font=\\footnotesize]\n\t\t\t\\coordinate (B) at (0,0);\n\t\t\t\\coordinate (C) at (1.5,-1.1);\n\t\t\t\\coordinate (D) at (3.6,0);\n\t\t\t\\coordinate (A) at (1.4,2.8);\n\t\t\t\\coordinate (E) at (0.7,1.4);\n\t\t\t\\coordinate (F) at (2.55,-0.55);\n\t\t\t\\coordinate (G) at (1.625,0.425);\n\t\t\t\\draw (A)--(B)--(C)--(D)--cycle (A)--(C);\n\t\t\t\\draw[dashed] (B)--(D) (E)--(F);\n\t\t\t\\foreach \\p/\\g in {A/90, B/200, C/-80, D/0, E/155, F/-45, G/45}\n\t\t\t\t\\fill (\\p) circle (1.2pt) node[shift={(\\g:2.8mm)}]{$\\p$};\n\t\t\\end{tikzpicture}\n\t\\end{center}\n\t\\choice\n\t{$\\overrightarrow{GA} + \\overrightarrow{GB} = \\overrightarrow{GC} + \\overrightarrow{GD}$.}\n\t{$\\overrightarrow{EF} = \\overrightarrow{AD} + \\overrightarrow{BC}$.}\n\t{$\\overrightarrow{AB} + \\overrightarrow{AC} + \\overrightarrow{AD} = 3\\overrightarrow{AG}$.}\n\t{\\True $2\\overrightarrow{EF} = \\overrightarrow{AD} + \\overrightarrow{BC}$.}\n\t\\loigiai{\n\t\tTa có $\\overrightarrow{AD} + \\overrightarrow{BC} = 2\\overrightarrow{EF} + \\overrightarrow{AE} + \\overrightarrow{BE} + \\overrightarrow{FD} + \\overrightarrow{FC}$.\\\\\n\t\tDo $E$, $F$ lần lượt là trung điểm của hai cạnh $AB$ và $CD$ nên $\\overrightarrow{AE} + \\overrightarrow{BE} = \\overrightarrow{0}$ và $\\overrightarrow{FC} + \\overrightarrow{FD} = \\overrightarrow{0}$.\\\\\n\t\tVậy $\\overrightarrow{AD} + \\overrightarrow{BC} = 2\\overrightarrow{EF}$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "a8ded54877",
      "id6": "2H2N1-1",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "1",
      "lessonName": "Bài 6. Vectơ trong không gian",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 6",
      "figures": [],
      "stem": "Gọi $G$ là trọng tâm của tứ diện $ABCD$. Trong các khẳng định sau, khẳng định nào \\textbf{sai}?",
      "options": [
        {
          "label": "A",
          "text": "$\\overrightarrow{AG} = \\dfrac{1}{4}\\left(\\overrightarrow{AB} + \\overrightarrow{AC} + \\overrightarrow{AD}\\right)$.",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$\\overrightarrow{AG} = \\dfrac{2}{3}\\left(\\overrightarrow{AB} + \\overrightarrow{AC} + \\overrightarrow{AD}\\right)$.",
          "isTrue": true
        },
        {
          "label": "C",
          "text": "$\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} + \\overrightarrow{GD} = \\overrightarrow{0}$.",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$\\overrightarrow{OG} = \\dfrac{1}{4}\\left(\\overrightarrow{OA} + \\overrightarrow{OB} + \\overrightarrow{OC} + \\overrightarrow{OD}\\right)$ với $O$ bất kì.",
          "isTrue": false
        }
      ],
      "answer": "B",
      "solution": "\\begin{center}\n\t\t\t\\begin{tikzpicture}[scale=0.85, line join=round, line cap=round, >=stealth, font=\\footnotesize]\n\t\t\t\t\\coordinate (B) at (0,0);\n\t\t\t\t\\coordinate (C) at (1.5,-1.1);\n\t\t\t\t\\coordinate (D) at (3.7,0);\n\t\t\t\t\\coordinate (A) at (0.8,2.7);\n\t\t\t\t\\coordinate (G) at (1.5,0.4);\n\t\t\t\t\\draw (A)--(B)--(C)--(D)--cycle (A)--(C);\n\t\t\t\t\\draw[dashed] (B)--(D) (G)--(A) (G)--(B) (G)--(C) (G)--(D);\n\t\t\t\t\\foreach \\p/\\g in {A/90, B/180, C/-90, D/0, G/55}\n\t\t\t\t\t\\fill (\\p) circle (1.2pt) node[shift={(\\g:2.6mm)}]{$\\p$};\n\t\t\t\\end{tikzpicture}\n\t\t\\end{center}\n\t\tVì $G$ là trọng tâm của tứ diện $ABCD$ nên ta luôn có $\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} + \\overrightarrow{GD} = \\overrightarrow{0}$.\n\t\t\\begin{itemize}\n\t\t\t\\item Xét $\\overrightarrow{AG} = \\dfrac{1}{4}\\left(\\overrightarrow{AB} + \\overrightarrow{AC} + \\overrightarrow{AD}\\right)$: ta có\n\t\t\t\\begin{align*}\n\t\t\t\t\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} + \\overrightarrow{GD} = \\overrightarrow{0}\n\t\t\t\t&\\Leftrightarrow \\overrightarrow{AG} = \\overrightarrow{GB} + \\overrightarrow{GC} + \\overrightarrow{GD}\\\\\n\t\t\t\t&\\Leftrightarrow \\overrightarrow{AG} = \\left(\\overrightarrow{AB} - \\overrightarrow{AG}\\right) + \\left(\\overrightarrow{AC} - \\overrightarrow{AG}\\right) + \\left(\\overrightarrow{AD} - \\overrightarrow{AG}\\right)\\\\\n\t\t\t\t&\\Leftrightarrow \\overrightarrow{AG} = \\dfrac{1}{4}\\left(\\overrightarrow{AB} + \\overrightarrow{AC} + \\overrightarrow{AD}\\right).\n\t\t\t\\end{align*}\n\t\t\tDo đó khẳng định $\\overrightarrow{AG} = \\dfrac{1}{4}\\left(\\overrightarrow{AB} + \\overrightarrow{AC} + \\overrightarrow{AD}\\right)$ đúng và khẳng định $\\overrightarrow{AG} = \\dfrac{2}{3}\\left(\\overrightarrow{AB} + \\overrightarrow{AC} + \\overrightarrow{AD}\\right)$ sai.\n\t\t\t\\item Với $O$ bất kì, ta có\n\t\t\t\\begin{align*}\n\t\t\t\t\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} + \\overrightarrow{GD} = \\overrightarrow{0}\n\t\t\t\t&\\Leftrightarrow \\overrightarrow{OA} - \\overrightarrow{OG} + \\overrightarrow{OB} - \\overrightarrow{OG} + \\overrightarrow{OC} - \\overrightarrow{OG} + \\overrightarrow{OD} - \\overrightarrow{OG} = \\overrightarrow{0}\\\\\n\t\t\t\t&\\Leftrightarrow 4\\overrightarrow{OG} = \\overrightarrow{OA} + \\overrightarrow{OB} + \\overrightarrow{OC} + \\overrightarrow{OD}\\\\\n\t\t\t\t&\\Leftrightarrow \\overrightarrow{OG} = \\dfrac{1}{4}\\left(\\overrightarrow{OA} + \\overrightarrow{OB} + \\overrightarrow{OC} + \\overrightarrow{OD}\\right).\n\t\t\t\\end{align*}\n\t\t\\end{itemize}",
      "rawLatex": "\\begin{ex}%[2H2N1-1][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 6]\n\tGọi $G$ là trọng tâm của tứ diện $ABCD$. Trong các khẳng định sau, khẳng định nào \\textbf{sai}?\n\t\\choice\n\t{$\\overrightarrow{AG} = \\dfrac{1}{4}\\left(\\overrightarrow{AB} + \\overrightarrow{AC} + \\overrightarrow{AD}\\right)$.}\n\t{\\True $\\overrightarrow{AG} = \\dfrac{2}{3}\\left(\\overrightarrow{AB} + \\overrightarrow{AC} + \\overrightarrow{AD}\\right)$.}\n\t{$\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} + \\overrightarrow{GD} = \\overrightarrow{0}$.}\n\t{$\\overrightarrow{OG} = \\dfrac{1}{4}\\left(\\overrightarrow{OA} + \\overrightarrow{OB} + \\overrightarrow{OC} + \\overrightarrow{OD}\\right)$ với $O$ bất kì.}\n\t\\loigiai{\n\t\t\\begin{center}\n\t\t\t\\begin{tikzpicture}[scale=0.85, line join=round, line cap=round, >=stealth, font=\\footnotesize]\n\t\t\t\t\\coordinate (B) at (0,0);\n\t\t\t\t\\coordinate (C) at (1.5,-1.1);\n\t\t\t\t\\coordinate (D) at (3.7,0);\n\t\t\t\t\\coordinate (A) at (0.8,2.7);\n\t\t\t\t\\coordinate (G) at (1.5,0.4);\n\t\t\t\t\\draw (A)--(B)--(C)--(D)--cycle (A)--(C);\n\t\t\t\t\\draw[dashed] (B)--(D) (G)--(A) (G)--(B) (G)--(C) (G)--(D);\n\t\t\t\t\\foreach \\p/\\g in {A/90, B/180, C/-90, D/0, G/55}\n\t\t\t\t\t\\fill (\\p) circle (1.2pt) node[shift={(\\g:2.6mm)}]{$\\p$};\n\t\t\t\\end{tikzpicture}\n\t\t\\end{center}\n\t\tVì $G$ là trọng tâm của tứ diện $ABCD$ nên ta luôn có $\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} + \\overrightarrow{GD} = \\overrightarrow{0}$.\n\t\t\\begin{itemize}\n\t\t\t\\item Xét $\\overrightarrow{AG} = \\dfrac{1}{4}\\left(\\overrightarrow{AB} + \\overrightarrow{AC} + \\overrightarrow{AD}\\right)$: ta có\n\t\t\t\\begin{align*}\n\t\t\t\t\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} + \\overrightarrow{GD} = \\overrightarrow{0}\n\t\t\t\t&\\Leftrightarrow \\overrightarrow{AG} = \\overrightarrow{GB} + \\overrightarrow{GC} + \\overrightarrow{GD}\\\\\n\t\t\t\t&\\Leftrightarrow \\overrightarrow{AG} = \\left(\\overrightarrow{AB} - \\overrightarrow{AG}\\right) + \\left(\\overrightarrow{AC} - \\overrightarrow{AG}\\right) + \\left(\\overrightarrow{AD} - \\overrightarrow{AG}\\right)\\\\\n\t\t\t\t&\\Leftrightarrow \\overrightarrow{AG} = \\dfrac{1}{4}\\left(\\overrightarrow{AB} + \\overrightarrow{AC} + \\overrightarrow{AD}\\right).\n\t\t\t\\end{align*}\n\t\t\tDo đó khẳng định $\\overrightarrow{AG} = \\dfrac{1}{4}\\left(\\overrightarrow{AB} + \\overrightarrow{AC} + \\overrightarrow{AD}\\right)$ đúng và khẳng định $\\overrightarrow{AG} = \\dfrac{2}{3}\\left(\\overrightarrow{AB} + \\overrightarrow{AC} + \\overrightarrow{AD}\\right)$ sai.\n\t\t\t\\item Với $O$ bất kì, ta có\n\t\t\t\\begin{align*}\n\t\t\t\t\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} + \\overrightarrow{GD} = \\overrightarrow{0}\n\t\t\t\t&\\Leftrightarrow \\overrightarrow{OA} - \\overrightarrow{OG} + \\overrightarrow{OB} - \\overrightarrow{OG} + \\overrightarrow{OC} - \\overrightarrow{OG} + \\overrightarrow{OD} - \\overrightarrow{OG} = \\overrightarrow{0}\\\\\n\t\t\t\t&\\Leftrightarrow 4\\overrightarrow{OG} = \\overrightarrow{OA} + \\overrightarrow{OB} + \\overrightarrow{OC} + \\overrightarrow{OD}\\\\\n\t\t\t\t&\\Leftrightarrow \\overrightarrow{OG} = \\dfrac{1}{4}\\left(\\overrightarrow{OA} + \\overrightarrow{OB} + \\overrightarrow{OC} + \\overrightarrow{OD}\\right).\n\t\t\t\\end{align*}\n\t\t\\end{itemize}\n\t}\n\\end{ex}"
    },
    {
      "uid": "d764414d99",
      "id6": "2H2V1-1",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "1",
      "lessonName": "Bài 6. Vectơ trong không gian",
      "level": "V",
      "form": "1",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 6",
      "figures": [],
      "stem": "Cho hình chóp $S.ABCD$, có đáy $ABCD$ là hình thoi, $SA = AB = 2$, $\\widehat{ABC} = 60^\\circ$, $SA$ vuông góc với mặt đáy. Gọi $H$ là trung điểm của $SA$. Tính $D = \\left|2\\overrightarrow{SH} + \\overrightarrow{AD} - 2\\overrightarrow{BH}\\right|$.",
      "options": [
        {
          "label": "A",
          "text": "$2\\sqrt{7}$.",
          "isTrue": true
        },
        {
          "label": "B",
          "text": "$2\\sqrt{2}$.",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$\\sqrt{5}$.",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$4$.",
          "isTrue": false
        }
      ],
      "answer": "A",
      "solution": "Ta có $ABCD$ là hình thoi $\\Rightarrow BA = BC \\Rightarrow \\triangle ABC$ cân tại $B$.\\\\\n\t\tLại có $\\widehat{ABC} = 60^\\circ \\Rightarrow \\triangle ABC$ là tam giác đều $\\Rightarrow BA = BC = AC = 2$.\\\\\n\t\tSuy ra $\\triangle SAB = \\triangle SAC$ (c.g.c) $\\Rightarrow SB = SC$. Do đó $\\triangle SBC$ cân tại $S$.\\\\\n\t\tGọi $I$ là trung điểm của $BC$ thì ta có $SI \\perp BC$, suy ra\n\t\t$$SI^2 = SB^2 - BI^2 = SA^2 + AB^2 - \\left(\\dfrac{1}{2}BC\\right)^2 = 2^2 + 2^2 - 1^2 = 7.$$\n\t\tMặt khác:\n\t\t$$2\\overrightarrow{SH} + \\overrightarrow{AD} - 2\\overrightarrow{BH} = 2\\left(\\overrightarrow{SH} + \\overrightarrow{HB}\\right) + \\overrightarrow{BC} = \\overrightarrow{SB} + \\overrightarrow{SB} + \\overrightarrow{BC} = \\overrightarrow{SB} + \\overrightarrow{SC} = 2\\overrightarrow{SI}.$$\n\t\tSuy ra $D^2 = \\left|2\\overrightarrow{SI}\\right|^2 = 2^2 \\cdot 7 = 28 \\Rightarrow D = 2\\sqrt{7}$.",
      "rawLatex": "\\begin{ex}%[2H2V1-1][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 6]\n\tCho hình chóp $S.ABCD$, có đáy $ABCD$ là hình thoi, $SA = AB = 2$, $\\widehat{ABC} = 60^\\circ$, $SA$ vuông góc với mặt đáy. Gọi $H$ là trung điểm của $SA$. Tính $D = \\left|2\\overrightarrow{SH} + \\overrightarrow{AD} - 2\\overrightarrow{BH}\\right|$.\n\t\\choice\n\t{\\True $2\\sqrt{7}$.}\n\t{$2\\sqrt{2}$.}\n\t{$\\sqrt{5}$.}\n\t{$4$.}\n\t\\loigiai{\n\t\tTa có $ABCD$ là hình thoi $\\Rightarrow BA = BC \\Rightarrow \\triangle ABC$ cân tại $B$.\\\\\n\t\tLại có $\\widehat{ABC} = 60^\\circ \\Rightarrow \\triangle ABC$ là tam giác đều $\\Rightarrow BA = BC = AC = 2$.\\\\\n\t\tSuy ra $\\triangle SAB = \\triangle SAC$ (c.g.c) $\\Rightarrow SB = SC$. Do đó $\\triangle SBC$ cân tại $S$.\\\\\n\t\tGọi $I$ là trung điểm của $BC$ thì ta có $SI \\perp BC$, suy ra\n\t\t$$SI^2 = SB^2 - BI^2 = SA^2 + AB^2 - \\left(\\dfrac{1}{2}BC\\right)^2 = 2^2 + 2^2 - 1^2 = 7.$$\n\t\tMặt khác:\n\t\t$$2\\overrightarrow{SH} + \\overrightarrow{AD} - 2\\overrightarrow{BH} = 2\\left(\\overrightarrow{SH} + \\overrightarrow{HB}\\right) + \\overrightarrow{BC} = \\overrightarrow{SB} + \\overrightarrow{SB} + \\overrightarrow{BC} = \\overrightarrow{SB} + \\overrightarrow{SC} = 2\\overrightarrow{SI}.$$\n\t\tSuy ra $D^2 = \\left|2\\overrightarrow{SI}\\right|^2 = 2^2 \\cdot 7 = 28 \\Rightarrow D = 2\\sqrt{7}$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "bc4f260836",
      "id6": "2H2N1-2",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "1",
      "lessonName": "Bài 6. Vectơ trong không gian",
      "level": "N",
      "form": "2",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 6",
      "figures": [],
      "stem": "Trong không gian cho hai vectơ $\\overrightarrow{a}$ và $\\overrightarrow{b}$ biết $\\left|\\overrightarrow{a}\\right| = 1$, $\\left|\\overrightarrow{b}\\right| = 2$ và $\\left(\\overrightarrow{a}, \\overrightarrow{b}\\right) = 60^\\circ$. Tích vô hướng của $\\overrightarrow{a}$ và $\\overrightarrow{b}$ bằng",
      "options": [
        {
          "label": "A",
          "text": "$-1$.",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$1$.",
          "isTrue": true
        },
        {
          "label": "C",
          "text": "$0$.",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$2$.",
          "isTrue": false
        }
      ],
      "answer": "B",
      "solution": "Ta có $\\overrightarrow{a} \\cdot \\overrightarrow{b} = \\left|\\overrightarrow{a}\\right| \\cdot \\left|\\overrightarrow{b}\\right| \\cdot \\cos\\left(\\overrightarrow{a}, \\overrightarrow{b}\\right) = 1 \\cdot 2 \\cdot \\cos 60^\\circ = 1$.",
      "rawLatex": "\\begin{ex}%[2H2N1-2][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 6]\n\tTrong không gian cho hai vectơ $\\overrightarrow{a}$ và $\\overrightarrow{b}$ biết $\\left|\\overrightarrow{a}\\right| = 1$, $\\left|\\overrightarrow{b}\\right| = 2$ và $\\left(\\overrightarrow{a}, \\overrightarrow{b}\\right) = 60^\\circ$. Tích vô hướng của $\\overrightarrow{a}$ và $\\overrightarrow{b}$ bằng\n\t\\choice\n\t{$-1$.}\n\t{\\True $1$.}\n\t{$0$.}\n\t{$2$.}\n\t\\loigiai{\n\t\tTa có $\\overrightarrow{a} \\cdot \\overrightarrow{b} = \\left|\\overrightarrow{a}\\right| \\cdot \\left|\\overrightarrow{b}\\right| \\cdot \\cos\\left(\\overrightarrow{a}, \\overrightarrow{b}\\right) = 1 \\cdot 2 \\cdot \\cos 60^\\circ = 1$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "b07a223d5a",
      "id6": "2H2H1-2",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "1",
      "lessonName": "Bài 6. Vectơ trong không gian",
      "level": "H",
      "form": "2",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 6",
      "figures": [
        "figures/fig_e4e29b6c02f6.svg"
      ],
      "stem": "Cho tứ diện đều $ABCD$ có tất cả các cạnh bằng $a$. Tích vô hướng $\\overrightarrow{AB} \\cdot \\overrightarrow{AC}$ bằng",
      "options": [
        {
          "label": "A",
          "text": "$-\\dfrac{a^2\\sqrt{3}}{2}$.",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$\\dfrac{a^2\\sqrt{3}}{2}$.",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$-\\dfrac{a^2}{2}$.",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$\\dfrac{a^2}{2}$.",
          "isTrue": true
        }
      ],
      "answer": "D",
      "solution": "Do $ABCD$ là tứ diện đều cạnh $a$ nên tam giác $ABC$ là tam giác đều cạnh $a$.\\\\\n\t\tVậy ta có $\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = \\left|\\overrightarrow{AB}\\right| \\cdot \\left|\\overrightarrow{AC}\\right| \\cdot \\cos\\left(\\overrightarrow{AB}, \\overrightarrow{AC}\\right) = a \\cdot a \\cdot \\cos 60^\\circ = \\dfrac{a^2}{2}$.",
      "rawLatex": "\\begin{ex}%[2H2H1-2][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 6]\n\tCho tứ diện đều $ABCD$ có tất cả các cạnh bằng $a$. Tích vô hướng $\\overrightarrow{AB} \\cdot \\overrightarrow{AC}$ bằng\n\t\\begin{center}\n\t\t\\begin{tikzpicture}[scale=0.85, line join=round, line cap=round, >=stealth, font=\\footnotesize]\n\t\t\t\\coordinate (B) at (0,0);\n\t\t\t\\coordinate (C) at (1.5,-1.0);\n\t\t\t\\coordinate (D) at (3.6,0);\n\t\t\t\\coordinate (A) at (1.7,2.7);\n\t\t\t\\draw (A)--(B)--(C)--(D)--cycle (A)--(C);\n\t\t\t\\draw[dashed] (B)--(D);\n\t\t\t\\foreach \\p/\\g in {A/90, B/200, C/-90, D/0}\n\t\t\t\t\\fill (\\p) circle (1.1pt) node[shift={(\\g:2.6mm)}]{$\\p$};\n\t\t\\end{tikzpicture}\n\t\\end{center}\n\t\\choice\n\t{$-\\dfrac{a^2\\sqrt{3}}{2}$.}\n\t{$\\dfrac{a^2\\sqrt{3}}{2}$.}\n\t{$-\\dfrac{a^2}{2}$.}\n\t{\\True $\\dfrac{a^2}{2}$.}\n\t\\loigiai{\n\t\tDo $ABCD$ là tứ diện đều cạnh $a$ nên tam giác $ABC$ là tam giác đều cạnh $a$.\\\\\n\t\tVậy ta có $\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = \\left|\\overrightarrow{AB}\\right| \\cdot \\left|\\overrightarrow{AC}\\right| \\cdot \\cos\\left(\\overrightarrow{AB}, \\overrightarrow{AC}\\right) = a \\cdot a \\cdot \\cos 60^\\circ = \\dfrac{a^2}{2}$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "ab5d28c4fd",
      "id6": "2H2N1-2",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "1",
      "lessonName": "Bài 6. Vectơ trong không gian",
      "level": "N",
      "form": "2",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 6",
      "figures": [],
      "stem": "Trong không gian, cho ba vectơ $\\overrightarrow{a}$, $\\overrightarrow{b}$, $\\overrightarrow{c}$ và số thực $k$. Khẳng định nào sau đây \\textbf{sai}?",
      "options": [
        {
          "label": "A",
          "text": "$\\overrightarrow{a} \\cdot \\overrightarrow{b} = \\overrightarrow{b} \\cdot \\overrightarrow{a}$.",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$\\left(\\overrightarrow{a} \\cdot \\overrightarrow{b}\\right)^2 = \\overrightarrow{a}^2 \\cdot \\overrightarrow{b}^2$.",
          "isTrue": true
        },
        {
          "label": "C",
          "text": "$\\overrightarrow{a} \\cdot \\left(\\overrightarrow{b} + \\overrightarrow{c}\\right) = \\overrightarrow{a} \\cdot \\overrightarrow{b} + \\overrightarrow{a} \\cdot \\overrightarrow{c}$.",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$\\left(k\\overrightarrow{a}\\right) \\cdot \\overrightarrow{b} = k\\left(\\overrightarrow{a} \\cdot \\overrightarrow{b}\\right) = \\overrightarrow{a} \\cdot \\left(k\\overrightarrow{b}\\right)$.",
          "isTrue": false
        }
      ],
      "answer": "B",
      "solution": "Ta có $\\left(\\overrightarrow{a} \\cdot \\overrightarrow{b}\\right)^2 = \\left[\\left|\\overrightarrow{a}\\right| \\cdot \\left|\\overrightarrow{b}\\right| \\cdot \\cos\\left(\\overrightarrow{a}, \\overrightarrow{b}\\right)\\right]^2$.\\\\\n\t\tĐẳng thức $\\left(\\overrightarrow{a} \\cdot \\overrightarrow{b}\\right)^2 = \\overrightarrow{a}^2 \\cdot \\overrightarrow{b}^2$ chỉ xảy ra khi hai vectơ cùng phương.",
      "rawLatex": "\\begin{ex}%[2H2N1-2][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 6]\n\tTrong không gian, cho ba vectơ $\\overrightarrow{a}$, $\\overrightarrow{b}$, $\\overrightarrow{c}$ và số thực $k$. Khẳng định nào sau đây \\textbf{sai}?\n\t\\choice\n\t{$\\overrightarrow{a} \\cdot \\overrightarrow{b} = \\overrightarrow{b} \\cdot \\overrightarrow{a}$.}\n\t{\\True $\\left(\\overrightarrow{a} \\cdot \\overrightarrow{b}\\right)^2 = \\overrightarrow{a}^2 \\cdot \\overrightarrow{b}^2$.}\n\t{$\\overrightarrow{a} \\cdot \\left(\\overrightarrow{b} + \\overrightarrow{c}\\right) = \\overrightarrow{a} \\cdot \\overrightarrow{b} + \\overrightarrow{a} \\cdot \\overrightarrow{c}$.}\n\t{$\\left(k\\overrightarrow{a}\\right) \\cdot \\overrightarrow{b} = k\\left(\\overrightarrow{a} \\cdot \\overrightarrow{b}\\right) = \\overrightarrow{a} \\cdot \\left(k\\overrightarrow{b}\\right)$.}\n\t\\loigiai{\n\t\tTa có $\\left(\\overrightarrow{a} \\cdot \\overrightarrow{b}\\right)^2 = \\left[\\left|\\overrightarrow{a}\\right| \\cdot \\left|\\overrightarrow{b}\\right| \\cdot \\cos\\left(\\overrightarrow{a}, \\overrightarrow{b}\\right)\\right]^2$.\\\\\n\t\tĐẳng thức $\\left(\\overrightarrow{a} \\cdot \\overrightarrow{b}\\right)^2 = \\overrightarrow{a}^2 \\cdot \\overrightarrow{b}^2$ chỉ xảy ra khi hai vectơ cùng phương.\n\t}\n\\end{ex}"
    },
    {
      "uid": "06a14f7e45",
      "id6": "2H2H1-3",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "1",
      "lessonName": "Bài 6. Vectơ trong không gian",
      "level": "H",
      "form": "3",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 6",
      "figures": [
        "figures/fig_9488a4edde67.svg"
      ],
      "stem": "Lực cản của không khí tác dụng lên máy bay ngược hướng với lực đẩy của động cơ và có độ lớn tỉ lệ thuận với bình phương vận tốc máy bay. Một máy bay giữ nguyên hướng bay và tăng vận tốc từ $900\\text{ km/h}$ lên $920\\text{ km/h}$. Lực cản của không khí khi máy bay có vận tốc $900\\text{ km/h}$ và $920\\text{ km/h}$ lần lượt biểu diễn bởi $\\overrightarrow{F_1}$ và $\\overrightarrow{F_2}$, với $\\overrightarrow{F_1} = k\\overrightarrow{F_2}$. Giá trị của $k$ (làm tròn đến hàng phần trăm) là",
      "options": [
        {
          "label": "A",
          "text": "$1{,}04$.",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$0{,}96$.",
          "isTrue": true
        },
        {
          "label": "C",
          "text": "$0{,}98$.",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$1{,}02$.",
          "isTrue": false
        }
      ],
      "answer": "B",
      "solution": "Máy bay giữ nguyên hướng bay nên $\\overrightarrow{F_1}$, $\\overrightarrow{F_2}$ cùng hướng, do đó $k > 0$ và $k = \\dfrac{\\left|\\overrightarrow{F_1}\\right|}{\\left|\\overrightarrow{F_2}\\right|}$.\\\\\n\t\tĐộ lớn lực cản tỉ lệ thuận với bình phương vận tốc nên $k = \\dfrac{900^2}{920^2} = \\dfrac{2025}{2116} \\approx 0{,}96$.",
      "rawLatex": "\\begin{ex}%[2H2H1-3][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 6]\n\tLực cản của không khí tác dụng lên máy bay ngược hướng với lực đẩy của động cơ và có độ lớn tỉ lệ thuận với bình phương vận tốc máy bay. Một máy bay giữ nguyên hướng bay và tăng vận tốc từ $900\\text{ km/h}$ lên $920\\text{ km/h}$. Lực cản của không khí khi máy bay có vận tốc $900\\text{ km/h}$ và $920\\text{ km/h}$ lần lượt biểu diễn bởi $\\overrightarrow{F_1}$ và $\\overrightarrow{F_2}$, với $\\overrightarrow{F_1} = k\\overrightarrow{F_2}$. Giá trị của $k$ (làm tròn đến hàng phần trăm) là\n\t\\begin{center}\n\t\t\\begin{tikzpicture}[scale=0.95, line join=round, line cap=round, >=stealth, font=\\footnotesize]\n\t\t\t% Thân máy bay\n\t\t\t\\draw[fill=gray!15] (-2.2,0) .. controls (-2.0,0.22) and (-0.8,0.28) .. (0.8,0.25)\n\t\t\t\t.. controls (1.5,0.22) and (1.9,0.10) .. (2.1,0)\n\t\t\t\t.. controls (1.9,-0.12) and (1.3,-0.20) .. (0.5,-0.20)\n\t\t\t\t-- (-1.6,-0.16) .. controls (-2.0,-0.13) and (-2.15,-0.07) .. (-2.2,0);\n\t\t\t% Đuôi đứng\n\t\t\t\\draw[fill=gray!25] (-2.05,0.08) -- (-2.45,0.72) -- (-2.15,0.72) -- (-1.65,0.18) -- cycle;\n\t\t\t% Cánh trên\n\t\t\t\\draw[fill=gray!25] (-0.35,0.22) -- (-1.05,0.95) -- (-0.65,0.95) -- (0.35,0.24) -- cycle;\n\t\t\t% Các lực\n\t\t\t\\draw[->, thick] (0.55,0.24) -- (0.55,1.65) node[above]{Lực nâng};\n\t\t\t\\draw[->, thick] (0.55,-0.20) -- (0.55,-1.55) node[below]{Trọng lực};\n\t\t\t\\draw[->, thick] (2.1,0) -- (3.6,0) node[right]{Lực đẩy};\n\t\t\t\\draw[->, thick] (-2.2,0) -- (-3.7,0) node[left]{Lực cản};\n\t\t\\end{tikzpicture}\n\t\\end{center}\n\t\\choice\n\t{$1{,}04$.}\n\t{\\True $0{,}96$.}\n\t{$0{,}98$.}\n\t{$1{,}02$.}\n\t\\loigiai{\n\t\tMáy bay giữ nguyên hướng bay nên $\\overrightarrow{F_1}$, $\\overrightarrow{F_2}$ cùng hướng, do đó $k > 0$ và $k = \\dfrac{\\left|\\overrightarrow{F_1}\\right|}{\\left|\\overrightarrow{F_2}\\right|}$.\\\\\n\t\tĐộ lớn lực cản tỉ lệ thuận với bình phương vận tốc nên $k = \\dfrac{900^2}{920^2} = \\dfrac{2025}{2116} \\approx 0{,}96$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "fc3452b4f6",
      "id6": "2H2H1-2",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "1",
      "lessonName": "Bài 6. Vectơ trong không gian",
      "level": "H",
      "form": "2",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 6",
      "figures": [
        "figures/fig_2c70b3e29cf1.svg"
      ],
      "stem": "Trong không gian, cho hình lập phương $ABCD.A'B'C'D'$. Góc giữa hai vectơ $\\overrightarrow{BD}$, $\\overrightarrow{B'C}$ bằng",
      "options": [
        {
          "label": "A",
          "text": "$60^\\circ$.",
          "isTrue": true
        },
        {
          "label": "B",
          "text": "$30^\\circ$.",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$90^\\circ$.",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$45^\\circ$.",
          "isTrue": false
        }
      ],
      "answer": "A",
      "solution": "Ta có $\\overrightarrow{BD} = \\overrightarrow{B'D'}$, do đó $\\left(\\overrightarrow{BD}; \\overrightarrow{B'C}\\right) = \\left(\\overrightarrow{B'D'}; \\overrightarrow{B'C}\\right) = \\widehat{CB'D'} = 60^\\circ$ (vì $\\triangle CB'D'$ là tam giác đều).",
      "rawLatex": "\\begin{ex}%[2H2H1-2][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 6]\n\tTrong không gian, cho hình lập phương $ABCD.A'B'C'D'$. Góc giữa hai vectơ $\\overrightarrow{BD}$, $\\overrightarrow{B'C}$ bằng\n\t\\begin{center}\n\t\t\\begin{tikzpicture}[scale=0.82, line join=round, line cap=round, >=stealth, font=\\footnotesize]\n\t\t\t\\coordinate (A') at (0,0);\n\t\t\t\\coordinate (D') at (2.5,0);\n\t\t\t\\coordinate (B') at (0.85,1.0);\n\t\t\t\\coordinate (C') at (3.35,1.0);\n\t\t\t\\coordinate (A) at (0,2.5);\n\t\t\t\\coordinate (D) at (2.5,2.5);\n\t\t\t\\coordinate (B) at (0.85,3.5);\n\t\t\t\\coordinate (C) at (3.35,3.5);\n\t\t\t\\draw (A')--(D')--(C')--(C)--(B)--(A)--cycle;\n\t\t\t\\draw (A)--(D)--(C) (D)--(D') (B)--(D);\n\t\t\t\\draw[dashed] (A')--(B')--(C') (B)--(B') (B')--(C);\n\t\t\t\\foreach \\p/\\g in {A'/225, D'/-45, C'/0, B'/170, A/180, D/-35, C/45, B/135}\n\t\t\t\t\\fill (\\p) circle (1pt) node[shift={(\\g:2.8mm)}]{$\\p$};\n\t\t\\end{tikzpicture}\n\t\\end{center}\n\t\\choice\n\t{\\True $60^\\circ$.}\n\t{$30^\\circ$.}\n\t{$90^\\circ$.}\n\t{$45^\\circ$.}\n\t\\loigiai{\n\t\tTa có $\\overrightarrow{BD} = \\overrightarrow{B'D'}$, do đó $\\left(\\overrightarrow{BD}; \\overrightarrow{B'C}\\right) = \\left(\\overrightarrow{B'D'}; \\overrightarrow{B'C}\\right) = \\widehat{CB'D'} = 60^\\circ$ (vì $\\triangle CB'D'$ là tam giác đều).\n\t}\n\\end{ex}"
    },
    {
      "uid": "509c07c30f",
      "id6": "2H2H1-2",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "1",
      "lessonName": "Bài 6. Vectơ trong không gian",
      "level": "H",
      "form": "2",
      "qtype": "TF",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 6",
      "figures": [
        "figures/fig_198a9a4628fe.svg"
      ],
      "stem": "Cho hình lập phương $ABCD.A'B'C'D'$ (tham khảo hình vẽ bên).",
      "options": [
        {
          "label": "a",
          "text": "Có $3$ vectơ đối với vectơ $\\overrightarrow{AB}$.",
          "isTrue": false
        },
        {
          "label": "b",
          "text": "Gọi $G$ là trọng tâm tam giác $BA'D$. Khi đó $\\overrightarrow{AC'} = 2\\overrightarrow{AG}$.",
          "isTrue": false
        },
        {
          "label": "c",
          "text": "$\\overrightarrow{AB} + \\overrightarrow{AD} = \\overrightarrow{B'C'} + \\overrightarrow{D'C'}$.",
          "isTrue": true
        },
        {
          "label": "d",
          "text": "Góc giữa hai vectơ $\\overrightarrow{BD}$ và $\\overrightarrow{CD'}$ bằng $120^\\circ$.",
          "isTrue": false
        }
      ],
      "answer": "SSĐS",
      "solution": "\\begin{center}\n\t\t\t\\begin{tikzpicture}[scale=0.82, line join=round, line cap=round, >=stealth, font=\\footnotesize]\n\t\t\t\t\\coordinate (A) at (0,0);\n\t\t\t\t\\coordinate (B) at (2.5,0);\n\t\t\t\t\\coordinate (D) at (1.0,0.85);\n\t\t\t\t\\coordinate (C) at (3.5,0.85);\n\t\t\t\t\\coordinate (A') at (0,2.5);\n\t\t\t\t\\coordinate (B') at (2.5,2.5);\n\t\t\t\t\\coordinate (D') at (1.0,3.35);\n\t\t\t\t\\coordinate (C') at (3.5,3.35);\n\t\t\t\t\\draw (A)--(B)--(C)--(C')--(B')--(A')--cycle;\n\t\t\t\t\\draw (A')--(D')--(C') (B)--(B') (A')--(B);\n\t\t\t\t\\draw[dashed] (A)--(D)--(C) (D)--(D') (B)--(D) (A')--(D) (C)--(D');\n\t\t\t\t\\foreach \\p/\\g in {A/225, B/-45, C/0, D/165, A'/160, B'/120, C'/45, D'/100}\n\t\t\t\t\t\\fill (\\p) circle (1pt) node[shift={(\\g:2.8mm)}]{$\\p$};\n\t\t\t\\end{tikzpicture}\n\t\t\\end{center}\n\t\t\\begin{itemchoice}\n\t\t\t\\itemch \\textbf{Sai.} Các vectơ đối với vectơ $\\overrightarrow{AB}$ (có điểm đầu và điểm cuối là đỉnh của hình lập phương) là $\\overrightarrow{BA}$, $\\overrightarrow{CD}$, $\\overrightarrow{C'D'}$ và $\\overrightarrow{B'A'}$ (có $4$ vectơ).\n\t\t\t\\itemch \\textbf{Sai.} Vì $G$ là trọng tâm tam giác $BA'D$ nên\n\t\t\t$$\\overrightarrow{GB} + \\overrightarrow{GA'} + \\overrightarrow{GD} = \\overrightarrow{0} \\Leftrightarrow \\overrightarrow{AB} + \\overrightarrow{AA'} + \\overrightarrow{AD} = 3\\overrightarrow{AG} \\Leftrightarrow \\overrightarrow{AC'} = 3\\overrightarrow{AG} \\quad \\text{(quy tắc hình hộp)}.$$\n\t\t\t\\itemch \\textbf{Đúng.} Ta có:\n\t\t\t\\begin{itemize}\n\t\t\t\t\\item $\\overrightarrow{AB} + \\overrightarrow{AD} = \\overrightarrow{AC}$ (quy tắc hình bình hành).\n\t\t\t\t\\item $\\overrightarrow{B'C'} + \\overrightarrow{D'C'} = \\overrightarrow{B'C'} - \\overrightarrow{B'A'} = \\overrightarrow{A'C'}$.\n\t\t\t\t\\item $\\overrightarrow{AC} = \\overrightarrow{A'C'}$ (do $AA'C'C$ là hình chữ nhật).\n\t\t\t\\end{itemize}\n\t\t\tDo đó $\\overrightarrow{AB} + \\overrightarrow{AD} = \\overrightarrow{B'C'} + \\overrightarrow{D'C'}$.\n\t\t\t\\itemch \\textbf{Sai.} Ta có $CD' \\parallel BA'$ và $CD' = BA'$ (cùng hướng) nên $\\overrightarrow{CD'} = \\overrightarrow{BA'}$. Suy ra\n\t\t\t$$\\left(\\overrightarrow{BD}, \\overrightarrow{CD'}\\right) = \\left(\\overrightarrow{BD}, \\overrightarrow{BA'}\\right) = 60^\\circ \\quad \\text{(do } \\triangle BDA' \\text{ đều)}.$$\n\t\t\\end{itemchoice}",
      "rawLatex": "\\begin{ex}%[2H2H1-2][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 6]\n\tCho hình lập phương $ABCD.A'B'C'D'$ (tham khảo hình vẽ bên).\n\t\\begin{center}\n\t\t\\begin{tikzpicture}[scale=0.82, line join=round, line cap=round, >=stealth, font=\\footnotesize]\n\t\t\t\\coordinate (B) at (0,0);\n\t\t\t\\coordinate (C) at (2.7,0);\n\t\t\t\\coordinate (A) at (0.95,0.95);\n\t\t\t\\coordinate (D) at (3.65,0.95);\n\t\t\t\\coordinate (B') at (0,2.7);\n\t\t\t\\coordinate (C') at (2.7,2.7);\n\t\t\t\\coordinate (A') at (0.95,3.65);\n\t\t\t\\coordinate (D') at (3.65,3.65);\n\t\t\t\\draw (B)--(C)--(D)--(D')--(C')--(B')--cycle;\n\t\t\t\\draw (B')--(A')--(D') (C)--(C');\n\t\t\t\\draw[dashed] (B)--(A)--(D) (A)--(A');\n\t\t\t\\foreach \\p/\\g in {B/210, C/-45, D/0, A/165, B'/180, C'/-35, D'/45, A'/135}\n\t\t\t\t\\fill (\\p) circle (1pt) node[shift={(\\g:2.8mm)}]{$\\p$};\n\t\t\\end{tikzpicture}\n\t\\end{center}\n\t\\choiceTF\n\t{Có $3$ vectơ đối với vectơ $\\overrightarrow{AB}$.}\n\t{Gọi $G$ là trọng tâm tam giác $BA'D$. Khi đó $\\overrightarrow{AC'} = 2\\overrightarrow{AG}$.}\n\t{\\True $\\overrightarrow{AB} + \\overrightarrow{AD} = \\overrightarrow{B'C'} + \\overrightarrow{D'C'}$.}\n\t{Góc giữa hai vectơ $\\overrightarrow{BD}$ và $\\overrightarrow{CD'}$ bằng $120^\\circ$.}\n\t\\loigiai{\n\t\t\\begin{center}\n\t\t\t\\begin{tikzpicture}[scale=0.82, line join=round, line cap=round, >=stealth, font=\\footnotesize]\n\t\t\t\t\\coordinate (A) at (0,0);\n\t\t\t\t\\coordinate (B) at (2.5,0);\n\t\t\t\t\\coordinate (D) at (1.0,0.85);\n\t\t\t\t\\coordinate (C) at (3.5,0.85);\n\t\t\t\t\\coordinate (A') at (0,2.5);\n\t\t\t\t\\coordinate (B') at (2.5,2.5);\n\t\t\t\t\\coordinate (D') at (1.0,3.35);\n\t\t\t\t\\coordinate (C') at (3.5,3.35);\n\t\t\t\t\\draw (A)--(B)--(C)--(C')--(B')--(A')--cycle;\n\t\t\t\t\\draw (A')--(D')--(C') (B)--(B') (A')--(B);\n\t\t\t\t\\draw[dashed] (A)--(D)--(C) (D)--(D') (B)--(D) (A')--(D) (C)--(D');\n\t\t\t\t\\foreach \\p/\\g in {A/225, B/-45, C/0, D/165, A'/160, B'/120, C'/45, D'/100}\n\t\t\t\t\t\\fill (\\p) circle (1pt) node[shift={(\\g:2.8mm)}]{$\\p$};\n\t\t\t\\end{tikzpicture}\n\t\t\\end{center}\n\t\t\\begin{itemchoice}\n\t\t\t\\itemch \\textbf{Sai.} Các vectơ đối với vectơ $\\overrightarrow{AB}$ (có điểm đầu và điểm cuối là đỉnh của hình lập phương) là $\\overrightarrow{BA}$, $\\overrightarrow{CD}$, $\\overrightarrow{C'D'}$ và $\\overrightarrow{B'A'}$ (có $4$ vectơ).\n\t\t\t\\itemch \\textbf{Sai.} Vì $G$ là trọng tâm tam giác $BA'D$ nên\n\t\t\t$$\\overrightarrow{GB} + \\overrightarrow{GA'} + \\overrightarrow{GD} = \\overrightarrow{0} \\Leftrightarrow \\overrightarrow{AB} + \\overrightarrow{AA'} + \\overrightarrow{AD} = 3\\overrightarrow{AG} \\Leftrightarrow \\overrightarrow{AC'} = 3\\overrightarrow{AG} \\quad \\text{(quy tắc hình hộp)}.$$\n\t\t\t\\itemch \\textbf{Đúng.} Ta có:\n\t\t\t\\begin{itemize}\n\t\t\t\t\\item $\\overrightarrow{AB} + \\overrightarrow{AD} = \\overrightarrow{AC}$ (quy tắc hình bình hành).\n\t\t\t\t\\item $\\overrightarrow{B'C'} + \\overrightarrow{D'C'} = \\overrightarrow{B'C'} - \\overrightarrow{B'A'} = \\overrightarrow{A'C'}$.\n\t\t\t\t\\item $\\overrightarrow{AC} = \\overrightarrow{A'C'}$ (do $AA'C'C$ là hình chữ nhật).\n\t\t\t\\end{itemize}\n\t\t\tDo đó $\\overrightarrow{AB} + \\overrightarrow{AD} = \\overrightarrow{B'C'} + \\overrightarrow{D'C'}$.\n\t\t\t\\itemch \\textbf{Sai.} Ta có $CD' \\parallel BA'$ và $CD' = BA'$ (cùng hướng) nên $\\overrightarrow{CD'} = \\overrightarrow{BA'}$. Suy ra\n\t\t\t$$\\left(\\overrightarrow{BD}, \\overrightarrow{CD'}\\right) = \\left(\\overrightarrow{BD}, \\overrightarrow{BA'}\\right) = 60^\\circ \\quad \\text{(do } \\triangle BDA' \\text{ đều)}.$$\n\t\t\\end{itemchoice}\n\t}\n\\end{ex}"
    },
    {
      "uid": "01561a3890",
      "id6": "2H2V1-2",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "1",
      "lessonName": "Bài 6. Vectơ trong không gian",
      "level": "V",
      "form": "2",
      "qtype": "TF",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 6",
      "figures": [],
      "stem": "Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình chữ nhật. Biết $AB = a$, $AD = 2a$, cạnh bên $SA = 2a$ và vuông góc với mặt đáy. Gọi $M$, $N$ lần lượt là trung điểm của các cạnh $SB$, $SD$.",
      "options": [
        {
          "label": "a",
          "text": "Hai vectơ $\\overrightarrow{AB}$, $\\overrightarrow{CD}$ cùng hướng.",
          "isTrue": false
        },
        {
          "label": "b",
          "text": "Giá trị $\\tan$ của góc giữa hai vectơ $\\overrightarrow{CS}$ và $\\overrightarrow{CA}$ bằng $\\dfrac{2\\sqrt{5}}{5}$.",
          "isTrue": true
        },
        {
          "label": "c",
          "text": "Tích vô hướng $\\overrightarrow{AM} \\cdot \\overrightarrow{AB} = \\dfrac{a^2}{2}$.",
          "isTrue": true
        },
        {
          "label": "d",
          "text": "Độ dài của vectơ $\\overrightarrow{AM} - \\overrightarrow{AN}$ là $\\dfrac{a\\sqrt{3}}{2}$.",
          "isTrue": false
        }
      ],
      "answer": "SĐĐS",
      "solution": "\\begin{center}\n\t\t\t\\begin{tikzpicture}[scale=0.85, line join=round, line cap=round, >=stealth, font=\\footnotesize]\n\t\t\t\t\\coordinate (B) at (0,0);\n\t\t\t\t\\coordinate (C) at (2.8,0);\n\t\t\t\t\\coordinate (A) at (1.0,1.25);\n\t\t\t\t\\coordinate (D) at (3.8,1.25);\n\t\t\t\t\\coordinate (S) at (1.0,3.6);\n\t\t\t\t\\coordinate (M) at (0.5,1.8);\n\t\t\t\t\\coordinate (N) at (2.4,2.425);\n\t\t\t\t\\draw (S)--(B)--(C)--(D)--cycle (S)--(C);\n\t\t\t\t\\draw[dashed] (S)--(A)--(B) (A)--(D) (A)--(M) (A)--(N) (M)--(N);\n\t\t\t\t\\foreach \\p/\\g in {S/90, B/210, C/-45, D/0, A/170, M/155, N/45}\n\t\t\t\t\t\\fill (\\p) circle (1.1pt) node[shift={(\\g:2.6mm)}]{$\\p$};\n\t\t\t\\end{tikzpicture}\n\t\t\\end{center}\n\t\t\\begin{itemchoice}\n\t\t\t\\itemch \\textbf{Sai.} Ta thấy $ABCD$ là hình chữ nhật nên $AB \\parallel CD$, do đó hai vectơ $\\overrightarrow{AB}$, $\\overrightarrow{CD}$ ngược hướng.\n\t\t\t\\itemch \\textbf{Đúng.} Ta có $\\left(\\overrightarrow{CS}, \\overrightarrow{CA}\\right) = \\widehat{SCA}$.\\\\\n\t\t\tDo $ABCD$ là hình chữ nhật nên $AC = \\sqrt{AB^2 + AD^2} = a\\sqrt{5}$.\\\\\n\t\t\tHình chóp $S.ABCD$ có $SA$ vuông góc với mặt đáy nên tam giác $SAC$ vuông tại $A$.\\\\\n\t\t\tSuy ra $\\tan\\widehat{SCA} = \\dfrac{SA}{AC} = \\dfrac{2a}{a\\sqrt{5}} = \\dfrac{2\\sqrt{5}}{5}$. Do đó $\\tan\\left(\\overrightarrow{CS}, \\overrightarrow{CA}\\right) = \\dfrac{2\\sqrt{5}}{5}$.\n\t\t\t\\itemch \\textbf{Đúng.} Ta có:\n\t\t\t$$\\overrightarrow{AM} \\cdot \\overrightarrow{AB} = \\left|\\overrightarrow{AM}\\right| \\cdot \\left|\\overrightarrow{AB}\\right| \\cdot \\cos\\left(\\overrightarrow{AM}, \\overrightarrow{AB}\\right) = \\left|\\overrightarrow{AM}\\right| \\cdot \\left|\\overrightarrow{AB}\\right| \\cdot \\cos\\widehat{MAB}.$$\n\t\t\tHình chóp $S.ABCD$ có $SA$ vuông góc với mặt đáy nên tam giác $SAB$ vuông tại $A$.\\\\\n\t\t\tSuy ra $SB = \\sqrt{SA^2 + AB^2} = a\\sqrt{5}$.\\\\\n\t\t\tTrong tam giác $SAB$ vuông tại $A$ có $AM$ là đường trung tuyến nên $AM = \\dfrac{1}{2}SB = \\dfrac{a\\sqrt{5}}{2}$. Lại có $M$ là trung điểm của $SB$ nên $MB = \\dfrac{1}{2}SB = \\dfrac{a\\sqrt{5}}{2}$, suy ra tam giác $MAB$ cân tại $M$.\\\\\n\t\t\tDo đó $\\cos\\widehat{MAB} = \\cos\\widehat{MBA} = \\dfrac{AB}{SB}$.\\\\\n\t\t\tSuy ra $\\overrightarrow{AM} \\cdot \\overrightarrow{AB} = AM \\cdot AB \\cdot \\dfrac{AB}{SB} = \\dfrac{AM}{SB} \\cdot AB^2 = \\dfrac{a^2}{2}$.\n\t\t\t\\itemch \\textbf{Sai.} Ta có $\\left|\\overrightarrow{AM} - \\overrightarrow{AN}\\right| = \\left|\\overrightarrow{NM}\\right| = MN$.\\\\\n\t\t\tVì $M$, $N$ lần lượt là trung điểm của các cạnh $SB$, $SD$ nên $MN$ là đường trung bình của tam giác $SBD$. Do đó\n\t\t\t$$MN = \\dfrac{1}{2}BD = \\dfrac{1}{2}\\sqrt{AB^2 + AD^2} = \\dfrac{a\\sqrt{5}}{2}.$$\n\t\t\tVậy $\\left|\\overrightarrow{AM} - \\overrightarrow{AN}\\right| = \\dfrac{a\\sqrt{5}}{2}$.\n\t\t\\end{itemchoice}",
      "rawLatex": "\\begin{ex}%[2H2V1-2][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 6]\n\tCho hình chóp $S.ABCD$ có đáy $ABCD$ là hình chữ nhật. Biết $AB = a$, $AD = 2a$, cạnh bên $SA = 2a$ và vuông góc với mặt đáy. Gọi $M$, $N$ lần lượt là trung điểm của các cạnh $SB$, $SD$.\n\t\\choiceTF\n\t{Hai vectơ $\\overrightarrow{AB}$, $\\overrightarrow{CD}$ cùng hướng.}\n\t{\\True Giá trị $\\tan$ của góc giữa hai vectơ $\\overrightarrow{CS}$ và $\\overrightarrow{CA}$ bằng $\\dfrac{2\\sqrt{5}}{5}$.}\n\t{\\True Tích vô hướng $\\overrightarrow{AM} \\cdot \\overrightarrow{AB} = \\dfrac{a^2}{2}$.}\n\t{Độ dài của vectơ $\\overrightarrow{AM} - \\overrightarrow{AN}$ là $\\dfrac{a\\sqrt{3}}{2}$.}\n\t\\loigiai{\n\t\t\\begin{center}\n\t\t\t\\begin{tikzpicture}[scale=0.85, line join=round, line cap=round, >=stealth, font=\\footnotesize]\n\t\t\t\t\\coordinate (B) at (0,0);\n\t\t\t\t\\coordinate (C) at (2.8,0);\n\t\t\t\t\\coordinate (A) at (1.0,1.25);\n\t\t\t\t\\coordinate (D) at (3.8,1.25);\n\t\t\t\t\\coordinate (S) at (1.0,3.6);\n\t\t\t\t\\coordinate (M) at (0.5,1.8);\n\t\t\t\t\\coordinate (N) at (2.4,2.425);\n\t\t\t\t\\draw (S)--(B)--(C)--(D)--cycle (S)--(C);\n\t\t\t\t\\draw[dashed] (S)--(A)--(B) (A)--(D) (A)--(M) (A)--(N) (M)--(N);\n\t\t\t\t\\foreach \\p/\\g in {S/90, B/210, C/-45, D/0, A/170, M/155, N/45}\n\t\t\t\t\t\\fill (\\p) circle (1.1pt) node[shift={(\\g:2.6mm)}]{$\\p$};\n\t\t\t\\end{tikzpicture}\n\t\t\\end{center}\n\t\t\\begin{itemchoice}\n\t\t\t\\itemch \\textbf{Sai.} Ta thấy $ABCD$ là hình chữ nhật nên $AB \\parallel CD$, do đó hai vectơ $\\overrightarrow{AB}$, $\\overrightarrow{CD}$ ngược hướng.\n\t\t\t\\itemch \\textbf{Đúng.} Ta có $\\left(\\overrightarrow{CS}, \\overrightarrow{CA}\\right) = \\widehat{SCA}$.\\\\\n\t\t\tDo $ABCD$ là hình chữ nhật nên $AC = \\sqrt{AB^2 + AD^2} = a\\sqrt{5}$.\\\\\n\t\t\tHình chóp $S.ABCD$ có $SA$ vuông góc với mặt đáy nên tam giác $SAC$ vuông tại $A$.\\\\\n\t\t\tSuy ra $\\tan\\widehat{SCA} = \\dfrac{SA}{AC} = \\dfrac{2a}{a\\sqrt{5}} = \\dfrac{2\\sqrt{5}}{5}$. Do đó $\\tan\\left(\\overrightarrow{CS}, \\overrightarrow{CA}\\right) = \\dfrac{2\\sqrt{5}}{5}$.\n\t\t\t\\itemch \\textbf{Đúng.} Ta có:\n\t\t\t$$\\overrightarrow{AM} \\cdot \\overrightarrow{AB} = \\left|\\overrightarrow{AM}\\right| \\cdot \\left|\\overrightarrow{AB}\\right| \\cdot \\cos\\left(\\overrightarrow{AM}, \\overrightarrow{AB}\\right) = \\left|\\overrightarrow{AM}\\right| \\cdot \\left|\\overrightarrow{AB}\\right| \\cdot \\cos\\widehat{MAB}.$$\n\t\t\tHình chóp $S.ABCD$ có $SA$ vuông góc với mặt đáy nên tam giác $SAB$ vuông tại $A$.\\\\\n\t\t\tSuy ra $SB = \\sqrt{SA^2 + AB^2} = a\\sqrt{5}$.\\\\\n\t\t\tTrong tam giác $SAB$ vuông tại $A$ có $AM$ là đường trung tuyến nên $AM = \\dfrac{1}{2}SB = \\dfrac{a\\sqrt{5}}{2}$. Lại có $M$ là trung điểm của $SB$ nên $MB = \\dfrac{1}{2}SB = \\dfrac{a\\sqrt{5}}{2}$, suy ra tam giác $MAB$ cân tại $M$.\\\\\n\t\t\tDo đó $\\cos\\widehat{MAB} = \\cos\\widehat{MBA} = \\dfrac{AB}{SB}$.\\\\\n\t\t\tSuy ra $\\overrightarrow{AM} \\cdot \\overrightarrow{AB} = AM \\cdot AB \\cdot \\dfrac{AB}{SB} = \\dfrac{AM}{SB} \\cdot AB^2 = \\dfrac{a^2}{2}$.\n\t\t\t\\itemch \\textbf{Sai.} Ta có $\\left|\\overrightarrow{AM} - \\overrightarrow{AN}\\right| = \\left|\\overrightarrow{NM}\\right| = MN$.\\\\\n\t\t\tVì $M$, $N$ lần lượt là trung điểm của các cạnh $SB$, $SD$ nên $MN$ là đường trung bình của tam giác $SBD$. Do đó\n\t\t\t$$MN = \\dfrac{1}{2}BD = \\dfrac{1}{2}\\sqrt{AB^2 + AD^2} = \\dfrac{a\\sqrt{5}}{2}.$$\n\t\t\tVậy $\\left|\\overrightarrow{AM} - \\overrightarrow{AN}\\right| = \\dfrac{a\\sqrt{5}}{2}$.\n\t\t\\end{itemchoice}\n\t}\n\\end{ex}"
    },
    {
      "uid": "2b6e1d8553",
      "id6": "2H2H1-1",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "1",
      "lessonName": "Bài 6. Vectơ trong không gian",
      "level": "H",
      "form": "1",
      "qtype": "SA",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 6",
      "figures": [],
      "stem": "Cho hình lăng trụ $ABC.A'B'C'$. Gọi $O$ là giao điểm của $AB'$ và $A'B$, $M$ là trung điểm của $AB$. Biết $\\overrightarrow{CC'} = k\\overrightarrow{OM}$. Giá trị $k$ bằng",
      "options": [],
      "answer": "-2",
      "solution": "\\begin{center}\n\t\t\t\\begin{tikzpicture}[scale=0.85, line join=round, line cap=round, >=stealth, font=\\footnotesize]\n\t\t\t\t\\coordinate (A) at (0,0);\n\t\t\t\t\\coordinate (B) at (1.0,-0.85);\n\t\t\t\t\\coordinate (C) at (2.8,0);\n\t\t\t\t\\coordinate (A') at (0.55,2.7);\n\t\t\t\t\\coordinate (B') at (1.55,1.85);\n\t\t\t\t\\coordinate (C') at (3.35,2.7);\n\t\t\t\t\\coordinate (O) at (0.775,0.925);\n\t\t\t\t\\coordinate (M) at (0.5,-0.425);\n\t\t\t\t\\draw (A)--(B)--(C)--(C')--(B')--(A')--cycle;\n\t\t\t\t\\draw (A')--(C') (B)--(B') (A)--(B') (A')--(B);\n\t\t\t\t\\draw[dashed] (A)--(C);\n\t\t\t\t\\draw[->, thick] (O)--(M);\n\t\t\t\t\\draw[->, thick] (C)--(C');\n\t\t\t\t\\foreach \\p/\\g in {A/180, B/-75, C/0, A'/150, B'/-30, C'/30, O/20, M/215}\n\t\t\t\t\t\\fill (\\p) circle (1.1pt) node[shift={(\\g:2.6mm)}]{$\\p$};\n\t\t\t\\end{tikzpicture}\n\t\t\\end{center}\n\t\tTa có tứ giác $ABB'A'$ là hình bình hành nên $O$ là trung điểm của $AB'$ và $M$ là trung điểm của $AB$.\\\\\n\t\tDo đó $OM$ là đường trung bình của tam giác $AB'B$. Suy ra $BB' \\parallel OM$ và $BB' = 2OM$.\\\\\n\t\tTứ giác $BCC'B'$ là hình bình hành nên $BB' \\parallel CC'$ và $BB' = CC'$. Do đó $CC' = 2OM$.\\\\\n\t\tMặt khác $\\overrightarrow{CC'}$ và $\\overrightarrow{OM}$ ngược hướng nên $\\overrightarrow{CC'} = (-2)\\overrightarrow{OM}$.\\\\\n\t\tVậy $k = -2$.",
      "rawLatex": "\\begin{ex}%[2H2H1-1][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 6]\n\tCho hình lăng trụ $ABC.A'B'C'$. Gọi $O$ là giao điểm của $AB'$ và $A'B$, $M$ là trung điểm của $AB$. Biết $\\overrightarrow{CC'} = k\\overrightarrow{OM}$. Giá trị $k$ bằng\n\t\\shortans{-2}\n\t\\loigiai{\n\t\t\\begin{center}\n\t\t\t\\begin{tikzpicture}[scale=0.85, line join=round, line cap=round, >=stealth, font=\\footnotesize]\n\t\t\t\t\\coordinate (A) at (0,0);\n\t\t\t\t\\coordinate (B) at (1.0,-0.85);\n\t\t\t\t\\coordinate (C) at (2.8,0);\n\t\t\t\t\\coordinate (A') at (0.55,2.7);\n\t\t\t\t\\coordinate (B') at (1.55,1.85);\n\t\t\t\t\\coordinate (C') at (3.35,2.7);\n\t\t\t\t\\coordinate (O) at (0.775,0.925);\n\t\t\t\t\\coordinate (M) at (0.5,-0.425);\n\t\t\t\t\\draw (A)--(B)--(C)--(C')--(B')--(A')--cycle;\n\t\t\t\t\\draw (A')--(C') (B)--(B') (A)--(B') (A')--(B);\n\t\t\t\t\\draw[dashed] (A)--(C);\n\t\t\t\t\\draw[->, thick] (O)--(M);\n\t\t\t\t\\draw[->, thick] (C)--(C');\n\t\t\t\t\\foreach \\p/\\g in {A/180, B/-75, C/0, A'/150, B'/-30, C'/30, O/20, M/215}\n\t\t\t\t\t\\fill (\\p) circle (1.1pt) node[shift={(\\g:2.6mm)}]{$\\p$};\n\t\t\t\\end{tikzpicture}\n\t\t\\end{center}\n\t\tTa có tứ giác $ABB'A'$ là hình bình hành nên $O$ là trung điểm của $AB'$ và $M$ là trung điểm của $AB$.\\\\\n\t\tDo đó $OM$ là đường trung bình của tam giác $AB'B$. Suy ra $BB' \\parallel OM$ và $BB' = 2OM$.\\\\\n\t\tTứ giác $BCC'B'$ là hình bình hành nên $BB' \\parallel CC'$ và $BB' = CC'$. Do đó $CC' = 2OM$.\\\\\n\t\tMặt khác $\\overrightarrow{CC'}$ và $\\overrightarrow{OM}$ ngược hướng nên $\\overrightarrow{CC'} = (-2)\\overrightarrow{OM}$.\\\\\n\t\tVậy $k = -2$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "f057062b4e",
      "id6": "2H2H1-2",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "1",
      "lessonName": "Bài 6. Vectơ trong không gian",
      "level": "H",
      "form": "2",
      "qtype": "SA",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 6",
      "figures": [],
      "stem": "Cho $2$ vectơ $\\overrightarrow{a}$, $\\overrightarrow{b}$ biết $\\left|\\overrightarrow{a}\\right| = \\left|\\overrightarrow{b}\\right| = 1$ và hai vectơ $\\overrightarrow{u} = \\dfrac{2}{5}\\overrightarrow{a} - 3\\overrightarrow{b}$ và $\\overrightarrow{v} = \\overrightarrow{a} + \\overrightarrow{b}$ vuông góc với nhau. Khi đó cosin góc giữa $2$ vectơ $\\overrightarrow{a}$ và $\\overrightarrow{b}$ bằng",
      "options": [],
      "answer": "-1",
      "solution": "Ta có:\n\t\t\\begin{align*}\n\t\t\t\\overrightarrow{u} \\cdot \\overrightarrow{v} = 0\n\t\t\t&\\Leftrightarrow \\left(\\dfrac{2}{5}\\overrightarrow{a} - 3\\overrightarrow{b}\\right) \\cdot \\left(\\overrightarrow{a} + \\overrightarrow{b}\\right) = 0\\\\\n\t\t\t&\\Leftrightarrow \\dfrac{2}{5}\\overrightarrow{a}^2 + \\dfrac{2}{5}\\overrightarrow{a} \\cdot \\overrightarrow{b} - 3\\overrightarrow{a} \\cdot \\overrightarrow{b} - 3\\overrightarrow{b}^2 = 0\\\\\n\t\t\t&\\Leftrightarrow \\dfrac{2}{5}\\left|\\overrightarrow{a}\\right|^2 - \\dfrac{13}{5}\\overrightarrow{a} \\cdot \\overrightarrow{b} - 3\\left|\\overrightarrow{b}\\right|^2 = 0\\\\\n\t\t\t&\\Leftrightarrow \\dfrac{2}{5} - \\dfrac{13}{5}\\overrightarrow{a} \\cdot \\overrightarrow{b} - 3 = 0\\\\\n\t\t\t&\\Leftrightarrow \\overrightarrow{a} \\cdot \\overrightarrow{b} = -1.\n\t\t\\end{align*}\n\t\tMà $\\cos\\left(\\overrightarrow{a}; \\overrightarrow{b}\\right) = \\dfrac{\\overrightarrow{a} \\cdot \\overrightarrow{b}}{\\left|\\overrightarrow{a}\\right| \\cdot \\left|\\overrightarrow{b}\\right|} = -1$ nên cosin góc giữa $2$ vectơ $\\overrightarrow{a}$ và $\\overrightarrow{b}$ bằng $-1$.",
      "rawLatex": "\\begin{ex}%[2H2H1-2][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 6]\n\tCho $2$ vectơ $\\overrightarrow{a}$, $\\overrightarrow{b}$ biết $\\left|\\overrightarrow{a}\\right| = \\left|\\overrightarrow{b}\\right| = 1$ và hai vectơ $\\overrightarrow{u} = \\dfrac{2}{5}\\overrightarrow{a} - 3\\overrightarrow{b}$ và $\\overrightarrow{v} = \\overrightarrow{a} + \\overrightarrow{b}$ vuông góc với nhau. Khi đó cosin góc giữa $2$ vectơ $\\overrightarrow{a}$ và $\\overrightarrow{b}$ bằng\n\t\\shortans{-1}\n\t\\loigiai{\n\t\tTa có:\n\t\t\\begin{align*}\n\t\t\t\\overrightarrow{u} \\cdot \\overrightarrow{v} = 0\n\t\t\t&\\Leftrightarrow \\left(\\dfrac{2}{5}\\overrightarrow{a} - 3\\overrightarrow{b}\\right) \\cdot \\left(\\overrightarrow{a} + \\overrightarrow{b}\\right) = 0\\\\\n\t\t\t&\\Leftrightarrow \\dfrac{2}{5}\\overrightarrow{a}^2 + \\dfrac{2}{5}\\overrightarrow{a} \\cdot \\overrightarrow{b} - 3\\overrightarrow{a} \\cdot \\overrightarrow{b} - 3\\overrightarrow{b}^2 = 0\\\\\n\t\t\t&\\Leftrightarrow \\dfrac{2}{5}\\left|\\overrightarrow{a}\\right|^2 - \\dfrac{13}{5}\\overrightarrow{a} \\cdot \\overrightarrow{b} - 3\\left|\\overrightarrow{b}\\right|^2 = 0\\\\\n\t\t\t&\\Leftrightarrow \\dfrac{2}{5} - \\dfrac{13}{5}\\overrightarrow{a} \\cdot \\overrightarrow{b} - 3 = 0\\\\\n\t\t\t&\\Leftrightarrow \\overrightarrow{a} \\cdot \\overrightarrow{b} = -1.\n\t\t\\end{align*}\n\t\tMà $\\cos\\left(\\overrightarrow{a}; \\overrightarrow{b}\\right) = \\dfrac{\\overrightarrow{a} \\cdot \\overrightarrow{b}}{\\left|\\overrightarrow{a}\\right| \\cdot \\left|\\overrightarrow{b}\\right|} = -1$ nên cosin góc giữa $2$ vectơ $\\overrightarrow{a}$ và $\\overrightarrow{b}$ bằng $-1$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "a4c3283853",
      "id6": "2H2H1-3",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "1",
      "lessonName": "Bài 6. Vectơ trong không gian",
      "level": "H",
      "form": "3",
      "qtype": "SA",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 6",
      "figures": [],
      "stem": "Một máy bay bay theo phương ngang với vận tốc so với không khí có độ lớn $300\\text{ km/h}$ theo hướng đông. Gió thổi theo phương ngang với vận tốc có độ lớn $50\\text{ km/h}$ theo hướng đông bắc (hợp với hướng đông góc $45^\\circ$). Tính độ lớn vận tốc (đơn vị: $\\text{km/h}$) của máy bay so với mặt đất (kết quả làm tròn đến hàng đơn vị).",
      "options": [],
      "answer": "337",
      "solution": "Vận tốc của máy bay so với mặt đất là $\\overrightarrow{v} = \\overrightarrow{v_1} + \\overrightarrow{v_2}$, với $\\left(\\overrightarrow{v_1}, \\overrightarrow{v_2}\\right) = 45^\\circ$.\\\\\n\t\tTa có:\n\t\t$$\\left|\\overrightarrow{v}\\right|^2 = 300^2 + 50^2 + 2 \\cdot 300 \\cdot 50 \\cdot \\cos 45^\\circ = 92\\,500 + 15\\,000\\sqrt{2} \\approx 113\\,713{,}2.$$\n\t\tVậy $\\left|\\overrightarrow{v}\\right| \\approx 337\\text{ (km/h)}$.",
      "rawLatex": "\\begin{ex}%[2H2H1-3][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 6]\n\tMột máy bay bay theo phương ngang với vận tốc so với không khí có độ lớn $300\\text{ km/h}$ theo hướng đông. Gió thổi theo phương ngang với vận tốc có độ lớn $50\\text{ km/h}$ theo hướng đông bắc (hợp với hướng đông góc $45^\\circ$). Tính độ lớn vận tốc (đơn vị: $\\text{km/h}$) của máy bay so với mặt đất (kết quả làm tròn đến hàng đơn vị).\n\t\\shortans{337}\n\t\\loigiai{\n\t\tVận tốc của máy bay so với mặt đất là $\\overrightarrow{v} = \\overrightarrow{v_1} + \\overrightarrow{v_2}$, với $\\left(\\overrightarrow{v_1}, \\overrightarrow{v_2}\\right) = 45^\\circ$.\\\\\n\t\tTa có:\n\t\t$$\\left|\\overrightarrow{v}\\right|^2 = 300^2 + 50^2 + 2 \\cdot 300 \\cdot 50 \\cdot \\cos 45^\\circ = 92\\,500 + 15\\,000\\sqrt{2} \\approx 113\\,713{,}2.$$\n\t\tVậy $\\left|\\overrightarrow{v}\\right| \\approx 337\\text{ (km/h)}$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "8e39d8aadf",
      "id6": "2H2H1-2",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "1",
      "lessonName": "Bài 6. Vectơ trong không gian",
      "level": "H",
      "form": "2",
      "qtype": "SA",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 6",
      "figures": [],
      "stem": "Trong không gian, cho hai vectơ $\\overrightarrow{a}$ và $\\overrightarrow{b}$ có cùng độ dài bằng $6$. Biết độ dài của vectơ $\\overrightarrow{a} + 2\\overrightarrow{b}$ bằng $6\\sqrt{3}$. Biết số đo góc giữa hai vectơ $\\overrightarrow{a}$ và $\\overrightarrow{b}$ là $x$ độ. Giá trị của $x$ là bao nhiêu?",
      "options": [],
      "answer": "120",
      "solution": "Ta có:\n\t\t\\begin{align*}\n\t\t\t\\left|\\overrightarrow{a} + 2\\overrightarrow{b}\\right| = 6\\sqrt{3}\n\t\t\t&\\Leftrightarrow \\left|\\overrightarrow{a} + 2\\overrightarrow{b}\\right|^2 = 108\\\\\n\t\t\t&\\Leftrightarrow \\left|\\overrightarrow{a}\\right|^2 + 4\\overrightarrow{a} \\cdot \\overrightarrow{b} + 4\\left|\\overrightarrow{b}\\right|^2 = 108\\\\\n\t\t\t&\\Leftrightarrow 36 + 4\\overrightarrow{a} \\cdot \\overrightarrow{b} + 4 \\cdot 36 = 108\\\\\n\t\t\t&\\Leftrightarrow 4\\overrightarrow{a} \\cdot \\overrightarrow{b} = -72\\\\\n\t\t\t&\\Leftrightarrow \\overrightarrow{a} \\cdot \\overrightarrow{b} = -18.\n\t\t\\end{align*}\n\t\tMà $\\cos\\left(\\overrightarrow{a}, \\overrightarrow{b}\\right) = \\dfrac{\\overrightarrow{a} \\cdot \\overrightarrow{b}}{\\left|\\overrightarrow{a}\\right| \\cdot \\left|\\overrightarrow{b}\\right|} = \\dfrac{-18}{6 \\cdot 6} = -\\dfrac{1}{2}$.\\\\\n\t\tSuy ra $\\left(\\overrightarrow{a}, \\overrightarrow{b}\\right) = 120^\\circ$ hay $x = 120$.",
      "rawLatex": "\\begin{ex}%[2H2H1-2][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 6]\n\tTrong không gian, cho hai vectơ $\\overrightarrow{a}$ và $\\overrightarrow{b}$ có cùng độ dài bằng $6$. Biết độ dài của vectơ $\\overrightarrow{a} + 2\\overrightarrow{b}$ bằng $6\\sqrt{3}$. Biết số đo góc giữa hai vectơ $\\overrightarrow{a}$ và $\\overrightarrow{b}$ là $x$ độ. Giá trị của $x$ là bao nhiêu?\n\t\\shortans{120}\n\t\\loigiai{\n\t\tTa có:\n\t\t\\begin{align*}\n\t\t\t\\left|\\overrightarrow{a} + 2\\overrightarrow{b}\\right| = 6\\sqrt{3}\n\t\t\t&\\Leftrightarrow \\left|\\overrightarrow{a} + 2\\overrightarrow{b}\\right|^2 = 108\\\\\n\t\t\t&\\Leftrightarrow \\left|\\overrightarrow{a}\\right|^2 + 4\\overrightarrow{a} \\cdot \\overrightarrow{b} + 4\\left|\\overrightarrow{b}\\right|^2 = 108\\\\\n\t\t\t&\\Leftrightarrow 36 + 4\\overrightarrow{a} \\cdot \\overrightarrow{b} + 4 \\cdot 36 = 108\\\\\n\t\t\t&\\Leftrightarrow 4\\overrightarrow{a} \\cdot \\overrightarrow{b} = -72\\\\\n\t\t\t&\\Leftrightarrow \\overrightarrow{a} \\cdot \\overrightarrow{b} = -18.\n\t\t\\end{align*}\n\t\tMà $\\cos\\left(\\overrightarrow{a}, \\overrightarrow{b}\\right) = \\dfrac{\\overrightarrow{a} \\cdot \\overrightarrow{b}}{\\left|\\overrightarrow{a}\\right| \\cdot \\left|\\overrightarrow{b}\\right|} = \\dfrac{-18}{6 \\cdot 6} = -\\dfrac{1}{2}$.\\\\\n\t\tSuy ra $\\left(\\overrightarrow{a}, \\overrightarrow{b}\\right) = 120^\\circ$ hay $x = 120$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "cb55123e53",
      "id6": "2H2H1-3",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "1",
      "lessonName": "Bài 6. Vectơ trong không gian",
      "level": "H",
      "form": "3",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 6",
      "figures": [],
      "stem": "Ba lực $\\overrightarrow{F_1}$, $\\overrightarrow{F_2}$, $\\overrightarrow{F_3}$ cùng tác động vào một vật. $\\overrightarrow{F_1}$, $\\overrightarrow{F_2}$ hợp với nhau góc $110^\\circ$ và có độ lớn lần lượt $24\\text{ N}$ và $16\\text{ N}$. $\\overrightarrow{F_3}$ vuông góc với mặt phẳng chứa $\\overrightarrow{F_1}$, $\\overrightarrow{F_2}$ và có độ lớn $4\\text{ N}$.\n\t\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\\item Tính các tích vô hướng $\\overrightarrow{F_1} \\cdot \\overrightarrow{F_2}$, $\\overrightarrow{F_1} \\cdot \\overrightarrow{F_3}$, $\\overrightarrow{F_2} \\cdot \\overrightarrow{F_3}$.\n\t\t\\item Viết biểu thức của $\\left|\\overrightarrow{F_1} + \\overrightarrow{F_2} + \\overrightarrow{F_3}\\right|^2$ theo độ lớn các lực và các tích vô hướng.\n\t\t\\item Tính độ lớn hợp lực của ba lực (làm tròn đến hàng phần chục).\n\t\\end{enumerate}",
      "options": [],
      "answer": "",
      "solution": "\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\t\\item $\\overrightarrow{F_1} \\cdot \\overrightarrow{F_2} = 24 \\cdot 16 \\cdot \\cos 110^\\circ = 384\\cos 110^\\circ$; $\\overrightarrow{F_1} \\cdot \\overrightarrow{F_3} = \\overrightarrow{F_2} \\cdot \\overrightarrow{F_3} = 0$ vì $\\overrightarrow{F_3}$ vuông góc với mặt phẳng chứa hai lực kia.\n\t\t\t\\item $\\left|\\overrightarrow{F_1} + \\overrightarrow{F_2} + \\overrightarrow{F_3}\\right|^2 = F_1^2 + F_2^2 + F_3^2 + 2\\overrightarrow{F_1} \\cdot \\overrightarrow{F_2} + 2\\overrightarrow{F_2} \\cdot \\overrightarrow{F_3} + 2\\overrightarrow{F_3} \\cdot \\overrightarrow{F_1}$.\n\t\t\t\\item Đặt $\\overrightarrow{F} = \\overrightarrow{F_1} + \\overrightarrow{F_2} + \\overrightarrow{F_3}$, ta có:\n\t\t\t$$\\left|\\overrightarrow{F}\\right|^2 = 24^2 + 16^2 + 4^2 + 2 \\cdot 384\\cos 110^\\circ = 848 + 768\\cos 110^\\circ \\approx 585{,}3.$$\n\t\t\tSuy ra $\\left|\\overrightarrow{F}\\right| \\approx 24{,}2\\text{ N}$.\n\t\t\\end{enumerate}",
      "rawLatex": "\\begin{ex}%[2H2H1-3][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 6]\n\tBa lực $\\overrightarrow{F_1}$, $\\overrightarrow{F_2}$, $\\overrightarrow{F_3}$ cùng tác động vào một vật. $\\overrightarrow{F_1}$, $\\overrightarrow{F_2}$ hợp với nhau góc $110^\\circ$ và có độ lớn lần lượt $24\\text{ N}$ và $16\\text{ N}$. $\\overrightarrow{F_3}$ vuông góc với mặt phẳng chứa $\\overrightarrow{F_1}$, $\\overrightarrow{F_2}$ và có độ lớn $4\\text{ N}$.\n\t\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\\item Tính các tích vô hướng $\\overrightarrow{F_1} \\cdot \\overrightarrow{F_2}$, $\\overrightarrow{F_1} \\cdot \\overrightarrow{F_3}$, $\\overrightarrow{F_2} \\cdot \\overrightarrow{F_3}$.\n\t\t\\item Viết biểu thức của $\\left|\\overrightarrow{F_1} + \\overrightarrow{F_2} + \\overrightarrow{F_3}\\right|^2$ theo độ lớn các lực và các tích vô hướng.\n\t\t\\item Tính độ lớn hợp lực của ba lực (làm tròn đến hàng phần chục).\n\t\\end{enumerate}\n\t\\loigiai{\n\t\t\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\t\\item $\\overrightarrow{F_1} \\cdot \\overrightarrow{F_2} = 24 \\cdot 16 \\cdot \\cos 110^\\circ = 384\\cos 110^\\circ$; $\\overrightarrow{F_1} \\cdot \\overrightarrow{F_3} = \\overrightarrow{F_2} \\cdot \\overrightarrow{F_3} = 0$ vì $\\overrightarrow{F_3}$ vuông góc với mặt phẳng chứa hai lực kia.\n\t\t\t\\item $\\left|\\overrightarrow{F_1} + \\overrightarrow{F_2} + \\overrightarrow{F_3}\\right|^2 = F_1^2 + F_2^2 + F_3^2 + 2\\overrightarrow{F_1} \\cdot \\overrightarrow{F_2} + 2\\overrightarrow{F_2} \\cdot \\overrightarrow{F_3} + 2\\overrightarrow{F_3} \\cdot \\overrightarrow{F_1}$.\n\t\t\t\\item Đặt $\\overrightarrow{F} = \\overrightarrow{F_1} + \\overrightarrow{F_2} + \\overrightarrow{F_3}$, ta có:\n\t\t\t$$\\left|\\overrightarrow{F}\\right|^2 = 24^2 + 16^2 + 4^2 + 2 \\cdot 384\\cos 110^\\circ = 848 + 768\\cos 110^\\circ \\approx 585{,}3.$$\n\t\t\tSuy ra $\\left|\\overrightarrow{F}\\right| \\approx 24{,}2\\text{ N}$.\n\t\t\\end{enumerate}\n\t}\n\\end{ex}"
    },
    {
      "uid": "69dfd94b8b",
      "id6": "2H2N1-1",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "1",
      "lessonName": "Bài 6. Vectơ trong không gian",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 6",
      "figures": [],
      "stem": "Cho hình chóp tứ giác đều $S.ABCD$.\n\t\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\\item Chỉ ra các vectơ có điểm đầu là $S$ và điểm cuối là các đỉnh của đáy.\n\t\t\\item Trong các vectơ ở ý a, những vectơ nào có độ dài bằng độ dài của vectơ $\\overrightarrow{SA}$? Vì sao?\n\t\t\\item Tìm các vectơ (có điểm đầu, điểm cuối là đỉnh của hình chóp) đối của vectơ $\\overrightarrow{CB}$.\n\t\\end{enumerate}",
      "options": [],
      "answer": "",
      "solution": "\\begin{center}\n\t\t\t\\begin{tikzpicture}[scale=0.85, line join=round, line cap=round, >=stealth, font=\\footnotesize]\n\t\t\t\t\\coordinate (A) at (0,0);\n\t\t\t\t\\coordinate (B) at (2.8,0);\n\t\t\t\t\\coordinate (D) at (1.1,0.95);\n\t\t\t\t\\coordinate (C) at (3.9,0.95);\n\t\t\t\t\\coordinate (O) at (1.95,0.475);\n\t\t\t\t\\coordinate (S) at (1.95,3.275);\n\t\t\t\t\\draw (S)--(A)--(B)--(C)--cycle (S)--(B);\n\t\t\t\t\\draw[dashed] (A)--(D)--(C) (A)--(C) (B)--(D) (S)--(D) (S)--(O);\n\t\t\t\t\\foreach \\p/\\g in {S/90, A/215, B/-45, C/0, D/165, O/-90}\n\t\t\t\t\t\\fill (\\p) circle (1.1pt) node[shift={(\\g:2.6mm)}]{$\\p$};\n\t\t\t\\end{tikzpicture}\n\t\t\\end{center}\n\t\t\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\t\\item Đó là các vectơ $\\overrightarrow{SA}$, $\\overrightarrow{SB}$, $\\overrightarrow{SC}$, $\\overrightarrow{SD}$.\n\t\t\t\\item Độ dài các vectơ $\\overrightarrow{SA}$, $\\overrightarrow{SB}$, $\\overrightarrow{SC}$, $\\overrightarrow{SD}$ lần lượt bằng $SA$, $SB$, $SC$, $SD$.\\\\\n\t\t\tHình chóp đều có các cạnh bên bằng nhau nên $SA = SB = SC = SD$.\\\\\n\t\t\tVậy $\\overrightarrow{SB}$, $\\overrightarrow{SC}$, $\\overrightarrow{SD}$ có độ dài bằng độ dài của $\\overrightarrow{SA}$.\n\t\t\t\\item Đáy $ABCD$ là hình vuông nên $\\overrightarrow{AD}$ cùng độ dài và ngược hướng với $\\overrightarrow{CB}$.\\\\\n\t\t\tVậy các vectơ đối của $\\overrightarrow{CB}$ là $\\overrightarrow{BC}$ và $\\overrightarrow{AD}$.\n\t\t\\end{enumerate}",
      "rawLatex": "\\begin{ex}%[2H2N1-1][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 6]\n\tCho hình chóp tứ giác đều $S.ABCD$.\n\t\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\\item Chỉ ra các vectơ có điểm đầu là $S$ và điểm cuối là các đỉnh của đáy.\n\t\t\\item Trong các vectơ ở ý a, những vectơ nào có độ dài bằng độ dài của vectơ $\\overrightarrow{SA}$? Vì sao?\n\t\t\\item Tìm các vectơ (có điểm đầu, điểm cuối là đỉnh của hình chóp) đối của vectơ $\\overrightarrow{CB}$.\n\t\\end{enumerate}\n\t\\loigiai{\n\t\t\\begin{center}\n\t\t\t\\begin{tikzpicture}[scale=0.85, line join=round, line cap=round, >=stealth, font=\\footnotesize]\n\t\t\t\t\\coordinate (A) at (0,0);\n\t\t\t\t\\coordinate (B) at (2.8,0);\n\t\t\t\t\\coordinate (D) at (1.1,0.95);\n\t\t\t\t\\coordinate (C) at (3.9,0.95);\n\t\t\t\t\\coordinate (O) at (1.95,0.475);\n\t\t\t\t\\coordinate (S) at (1.95,3.275);\n\t\t\t\t\\draw (S)--(A)--(B)--(C)--cycle (S)--(B);\n\t\t\t\t\\draw[dashed] (A)--(D)--(C) (A)--(C) (B)--(D) (S)--(D) (S)--(O);\n\t\t\t\t\\foreach \\p/\\g in {S/90, A/215, B/-45, C/0, D/165, O/-90}\n\t\t\t\t\t\\fill (\\p) circle (1.1pt) node[shift={(\\g:2.6mm)}]{$\\p$};\n\t\t\t\\end{tikzpicture}\n\t\t\\end{center}\n\t\t\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\t\\item Đó là các vectơ $\\overrightarrow{SA}$, $\\overrightarrow{SB}$, $\\overrightarrow{SC}$, $\\overrightarrow{SD}$.\n\t\t\t\\item Độ dài các vectơ $\\overrightarrow{SA}$, $\\overrightarrow{SB}$, $\\overrightarrow{SC}$, $\\overrightarrow{SD}$ lần lượt bằng $SA$, $SB$, $SC$, $SD$.\\\\\n\t\t\tHình chóp đều có các cạnh bên bằng nhau nên $SA = SB = SC = SD$.\\\\\n\t\t\tVậy $\\overrightarrow{SB}$, $\\overrightarrow{SC}$, $\\overrightarrow{SD}$ có độ dài bằng độ dài của $\\overrightarrow{SA}$.\n\t\t\t\\item Đáy $ABCD$ là hình vuông nên $\\overrightarrow{AD}$ cùng độ dài và ngược hướng với $\\overrightarrow{CB}$.\\\\\n\t\t\tVậy các vectơ đối của $\\overrightarrow{CB}$ là $\\overrightarrow{BC}$ và $\\overrightarrow{AD}$.\n\t\t\\end{enumerate}\n\t}\n\\end{ex}"
    },
    {
      "uid": "f73f7af9cb",
      "id6": "2H2H1-1",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "1",
      "lessonName": "Bài 6. Vectơ trong không gian",
      "level": "H",
      "form": "1",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 6",
      "figures": [],
      "stem": "Cho hình hộp $ABCD.A'B'C'D'$. Chứng minh các đẳng thức vectơ sau.\n\t\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\\item $\\overrightarrow{AB} + \\overrightarrow{B'C'} + \\overrightarrow{DD'} = \\overrightarrow{AC'}$.\n\t\t\\item $\\overrightarrow{DB'} + \\overrightarrow{D'D} + \\overrightarrow{BD'} = \\overrightarrow{BB'}$.\n\t\t\\item $\\overrightarrow{AC} + \\overrightarrow{BA'} + \\overrightarrow{DB} + \\overrightarrow{C'D} = \\overrightarrow{0}$.\n\t\\end{enumerate}",
      "options": [],
      "answer": "",
      "solution": "\\begin{center}\n\t\t\t\\begin{tikzpicture}[scale=0.85, line join=round, line cap=round, >=stealth, font=\\footnotesize]\n\t\t\t\t\\coordinate (A) at (0,0);\n\t\t\t\t\\coordinate (B) at (2.8,0);\n\t\t\t\t\\coordinate (D) at (1.1,0.75);\n\t\t\t\t\\coordinate (C) at (3.9,0.75);\n\t\t\t\t\\coordinate (A') at (0,2.3);\n\t\t\t\t\\coordinate (B') at (2.8,2.3);\n\t\t\t\t\\coordinate (D') at (1.1,3.05);\n\t\t\t\t\\coordinate (C') at (3.9,3.05);\n\t\t\t\t\\draw (A)--(B)--(C)--(C')--(B')--(A')--cycle;\n\t\t\t\t\\draw (A')--(D')--(C') (B)--(B') (A')--(B) (A)--(B');\n\t\t\t\t\\draw[dashed] (A)--(D)--(C) (D)--(D') (A)--(C) (A)--(C') (B)--(D) (B)--(D') (D)--(B') (C')--(D);\n\t\t\t\t\\foreach \\p/\\g in {A/225, B/-45, C/0, D/-110, A'/180, B'/100, C'/45, D'/100}\n\t\t\t\t\t\\fill (\\p) circle (1pt) node[shift={(\\g:2.7mm)}]{$\\p$};\n\t\t\t\\end{tikzpicture}\n\t\t\\end{center}\n\t\t\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\t\\item Vì $\\overrightarrow{DD'} = \\overrightarrow{BB'}$ nên\n\t\t\t$$\\overrightarrow{AB} + \\overrightarrow{B'C'} + \\overrightarrow{DD'} = \\left(\\overrightarrow{AB} + \\overrightarrow{BB'}\\right) + \\overrightarrow{B'C'} = \\overrightarrow{AB'} + \\overrightarrow{B'C'} = \\overrightarrow{AC'}.$$\n\t\t\t\\item Ta có\n\t\t\t$$\\overrightarrow{DB'} + \\overrightarrow{D'D} + \\overrightarrow{BD'} = \\left(\\overrightarrow{BD'} + \\overrightarrow{D'D}\\right) + \\overrightarrow{DB'} = \\overrightarrow{BD} + \\overrightarrow{DB'} = \\overrightarrow{BB'}.$$\n\t\t\t\\item Ta có $\\overrightarrow{DB} + \\overrightarrow{BA'} = \\overrightarrow{DA'}$ và $\\overrightarrow{C'D} + \\overrightarrow{DA'} = \\overrightarrow{C'A'}$.\\\\\n\t\t\tSuy ra vế trái bằng $\\overrightarrow{AC} + \\overrightarrow{C'A'}$.\\\\\n\t\t\tVì $ACC'A'$ là hình bình hành nên $\\overrightarrow{C'A'} = \\overrightarrow{CA}$.\\\\\n\t\t\tVậy vế trái bằng $\\overrightarrow{AC} + \\overrightarrow{CA} = \\overrightarrow{0}$.\n\t\t\\end{enumerate}",
      "rawLatex": "\\begin{ex}%[2H2H1-1][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 6]\n\tCho hình hộp $ABCD.A'B'C'D'$. Chứng minh các đẳng thức vectơ sau.\n\t\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\\item $\\overrightarrow{AB} + \\overrightarrow{B'C'} + \\overrightarrow{DD'} = \\overrightarrow{AC'}$.\n\t\t\\item $\\overrightarrow{DB'} + \\overrightarrow{D'D} + \\overrightarrow{BD'} = \\overrightarrow{BB'}$.\n\t\t\\item $\\overrightarrow{AC} + \\overrightarrow{BA'} + \\overrightarrow{DB} + \\overrightarrow{C'D} = \\overrightarrow{0}$.\n\t\\end{enumerate}\n\t\\loigiai{\n\t\t\\begin{center}\n\t\t\t\\begin{tikzpicture}[scale=0.85, line join=round, line cap=round, >=stealth, font=\\footnotesize]\n\t\t\t\t\\coordinate (A) at (0,0);\n\t\t\t\t\\coordinate (B) at (2.8,0);\n\t\t\t\t\\coordinate (D) at (1.1,0.75);\n\t\t\t\t\\coordinate (C) at (3.9,0.75);\n\t\t\t\t\\coordinate (A') at (0,2.3);\n\t\t\t\t\\coordinate (B') at (2.8,2.3);\n\t\t\t\t\\coordinate (D') at (1.1,3.05);\n\t\t\t\t\\coordinate (C') at (3.9,3.05);\n\t\t\t\t\\draw (A)--(B)--(C)--(C')--(B')--(A')--cycle;\n\t\t\t\t\\draw (A')--(D')--(C') (B)--(B') (A')--(B) (A)--(B');\n\t\t\t\t\\draw[dashed] (A)--(D)--(C) (D)--(D') (A)--(C) (A)--(C') (B)--(D) (B)--(D') (D)--(B') (C')--(D);\n\t\t\t\t\\foreach \\p/\\g in {A/225, B/-45, C/0, D/-110, A'/180, B'/100, C'/45, D'/100}\n\t\t\t\t\t\\fill (\\p) circle (1pt) node[shift={(\\g:2.7mm)}]{$\\p$};\n\t\t\t\\end{tikzpicture}\n\t\t\\end{center}\n\t\t\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\t\\item Vì $\\overrightarrow{DD'} = \\overrightarrow{BB'}$ nên\n\t\t\t$$\\overrightarrow{AB} + \\overrightarrow{B'C'} + \\overrightarrow{DD'} = \\left(\\overrightarrow{AB} + \\overrightarrow{BB'}\\right) + \\overrightarrow{B'C'} = \\overrightarrow{AB'} + \\overrightarrow{B'C'} = \\overrightarrow{AC'}.$$\n\t\t\t\\item Ta có\n\t\t\t$$\\overrightarrow{DB'} + \\overrightarrow{D'D} + \\overrightarrow{BD'} = \\left(\\overrightarrow{BD'} + \\overrightarrow{D'D}\\right) + \\overrightarrow{DB'} = \\overrightarrow{BD} + \\overrightarrow{DB'} = \\overrightarrow{BB'}.$$\n\t\t\t\\item Ta có $\\overrightarrow{DB} + \\overrightarrow{BA'} = \\overrightarrow{DA'}$ và $\\overrightarrow{C'D} + \\overrightarrow{DA'} = \\overrightarrow{C'A'}$.\\\\\n\t\t\tSuy ra vế trái bằng $\\overrightarrow{AC} + \\overrightarrow{C'A'}$.\\\\\n\t\t\tVì $ACC'A'$ là hình bình hành nên $\\overrightarrow{C'A'} = \\overrightarrow{CA}$.\\\\\n\t\t\tVậy vế trái bằng $\\overrightarrow{AC} + \\overrightarrow{CA} = \\overrightarrow{0}$.\n\t\t\\end{enumerate}\n\t}\n\\end{ex}"
    },
    {
      "uid": "d7f804159e",
      "id6": "2H2N2-1",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "2",
      "lessonName": "Bài 7. Hệ trục tọa độ trong không gian",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 7",
      "figures": [],
      "stem": "Trong không gian $Oxyz$, cho điểm $M(0; -3; 2)$. Mệnh đề nào dưới đây đúng?",
      "options": [
        {
          "label": "A",
          "text": "$\\overrightarrow{OM} = -3\\overrightarrow{i} + 2\\overrightarrow{k}$.",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$\\overrightarrow{OM} = -3\\overrightarrow{i} + 2\\overrightarrow{j} + \\overrightarrow{k}$.",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$\\overrightarrow{OM} = -3\\overrightarrow{j} + 2\\overrightarrow{k}$.",
          "isTrue": true
        },
        {
          "label": "D",
          "text": "$\\overrightarrow{OM} = -3\\overrightarrow{i} + 2\\overrightarrow{j}$.",
          "isTrue": false
        }
      ],
      "answer": "C",
      "solution": "Với $M(0; -3; 2)$, ta có $\\overrightarrow{OM} = 0\\overrightarrow{i} - 3\\overrightarrow{j} + 2\\overrightarrow{k} = -3\\overrightarrow{j} + 2\\overrightarrow{k}$.",
      "rawLatex": "\\begin{ex}%[2H2N2-1][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 7]\n\tTrong không gian $Oxyz$, cho điểm $M(0; -3; 2)$. Mệnh đề nào dưới đây đúng?\n\t\\choice\n\t{$\\overrightarrow{OM} = -3\\overrightarrow{i} + 2\\overrightarrow{k}$.}\n\t{$\\overrightarrow{OM} = -3\\overrightarrow{i} + 2\\overrightarrow{j} + \\overrightarrow{k}$.}\n\t{\\True $\\overrightarrow{OM} = -3\\overrightarrow{j} + 2\\overrightarrow{k}$.}\n\t{$\\overrightarrow{OM} = -3\\overrightarrow{i} + 2\\overrightarrow{j}$.}\n\t\\loigiai{\n\t\tVới $M(0; -3; 2)$, ta có $\\overrightarrow{OM} = 0\\overrightarrow{i} - 3\\overrightarrow{j} + 2\\overrightarrow{k} = -3\\overrightarrow{j} + 2\\overrightarrow{k}$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "ce3b6ad561",
      "id6": "2H2N3-2",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "3",
      "lessonName": "Bài 8. Biểu thức tọa độ của các phép toán vectơ",
      "level": "N",
      "form": "2",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 7",
      "figures": [
        "figures/fig_5be95d7d59e2.svg"
      ],
      "stem": "Trong không gian $Oxyz$, cho hình bình hành $OBCD$ có $B(2; 1; 2)$ và $D(1; -1; 1)$. Khi đó tọa độ của điểm $C$ là",
      "options": [
        {
          "label": "A",
          "text": "$(3; 0; 3)$.",
          "isTrue": true
        },
        {
          "label": "B",
          "text": "$(-1; -2; -1)$.",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$(3; -2; 3)$.",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$(1; 2; 1)$.",
          "isTrue": false
        }
      ],
      "answer": "A",
      "solution": "Gọi $C(x; y; z)$. Ta có\n\t\t\\begin{align*}\n\t\t\t\\overrightarrow{OB} = \\overrightarrow{DC}\n\t\t\t&\\Leftrightarrow \\heva{&2 = x - 1\\\\ &1 = y + 1\\\\ &2 = z - 1}\n\t\t\t\\Leftrightarrow \\heva{&x = 3\\\\ &y = 0\\\\ &z = 3.}\n\t\t\\end{align*}\n\t\tSuy ra $C(3; 0; 3)$.",
      "rawLatex": "\\begin{ex}%[2H2N3-2][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 7]\n\tTrong không gian $Oxyz$, cho hình bình hành $OBCD$ có $B(2; 1; 2)$ và $D(1; -1; 1)$. Khi đó tọa độ của điểm $C$ là\n\t\\begin{center}\n\t\t\\begin{tikzpicture}[scale=0.9, line join=round, line cap=round, >=stealth, font=\\footnotesize]\n\t\t\t\\coordinate (D) at (0,0);\n\t\t\t\\coordinate (C) at (3.2,0);\n\t\t\t\\coordinate (O) at (1.0,1.7);\n\t\t\t\\coordinate (B) at (4.2,1.7);\n\t\t\t\\draw (D)--(C)--(B)--(O)--cycle;\n\t\t\t\\foreach \\p/\\g in {D/225, C/-45, O/135, B/45}\n\t\t\t\t\\fill (\\p) circle (1.2pt) node[shift={(\\g:2.8mm)}]{$\\p$};\n\t\t\\end{tikzpicture}\n\t\\end{center}\n\t\\choice\n\t{\\True $(3; 0; 3)$.}\n\t{$(-1; -2; -1)$.}\n\t{$(3; -2; 3)$.}\n\t{$(1; 2; 1)$.}\n\t\\loigiai{\n\t\tGọi $C(x; y; z)$. Ta có\n\t\t\\begin{align*}\n\t\t\t\\overrightarrow{OB} = \\overrightarrow{DC}\n\t\t\t&\\Leftrightarrow \\heva{&2 = x - 1\\\\ &1 = y + 1\\\\ &2 = z - 1}\n\t\t\t\\Leftrightarrow \\heva{&x = 3\\\\ &y = 0\\\\ &z = 3.}\n\t\t\\end{align*}\n\t\tSuy ra $C(3; 0; 3)$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "e2855e5180",
      "id6": "2H2N3-2",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "3",
      "lessonName": "Bài 8. Biểu thức tọa độ của các phép toán vectơ",
      "level": "N",
      "form": "2",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 7",
      "figures": [],
      "stem": "Trong không gian $Oxyz$, cho ba điểm $A(1; 2; -1)$, $B(2; -1; 3)$, $C(-3; 5; 1)$. Tìm tọa độ điểm $D$ sao cho tứ giác $ABCD$ là hình bình hành.",
      "options": [
        {
          "label": "A",
          "text": "$D(-4; 8; -5)$.",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$D(-2; 2; 5)$.",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$D(-4; 8; -3)$.",
          "isTrue": true
        },
        {
          "label": "D",
          "text": "$D(-2; 8; -3)$.",
          "isTrue": false
        }
      ],
      "answer": "C",
      "solution": "Đặt $D(x; y; z)$. Tứ giác $ABCD$ là hình bình hành suy ra $\\overrightarrow{AB} = \\overrightarrow{DC}$, khi đó ta có\n\t\t\\begin{align*}\n\t\t\t\\heva{&1 = -3 - x\\\\ &-3 = 5 - y\\\\ &4 = 1 - z}\n\t\t\t\\Rightarrow \\heva{&x = -4\\\\ &y = 8\\\\ &z = -3}\n\t\t\t\\Rightarrow D(-4; 8; -3).\n\t\t\\end{align*}",
      "rawLatex": "\\begin{ex}%[2H2N3-2][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 7]\n\tTrong không gian $Oxyz$, cho ba điểm $A(1; 2; -1)$, $B(2; -1; 3)$, $C(-3; 5; 1)$. Tìm tọa độ điểm $D$ sao cho tứ giác $ABCD$ là hình bình hành.\n\t\\choice\n\t{$D(-4; 8; -5)$.}\n\t{$D(-2; 2; 5)$.}\n\t{\\True $D(-4; 8; -3)$.}\n\t{$D(-2; 8; -3)$.}\n\t\\loigiai{\n\t\tĐặt $D(x; y; z)$. Tứ giác $ABCD$ là hình bình hành suy ra $\\overrightarrow{AB} = \\overrightarrow{DC}$, khi đó ta có\n\t\t\\begin{align*}\n\t\t\t\\heva{&1 = -3 - x\\\\ &-3 = 5 - y\\\\ &4 = 1 - z}\n\t\t\t\\Rightarrow \\heva{&x = -4\\\\ &y = 8\\\\ &z = -3}\n\t\t\t\\Rightarrow D(-4; 8; -3).\n\t\t\\end{align*}\n\t}\n\\end{ex}"
    },
    {
      "uid": "4f359331b0",
      "id6": "2H2N2-1",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "2",
      "lessonName": "Bài 7. Hệ trục tọa độ trong không gian",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 7",
      "figures": [],
      "stem": "Cho $M(1; 2; 3)$. Tìm tọa độ hình chiếu của $M$ lên $Ox$.",
      "options": [
        {
          "label": "A",
          "text": "$(2; 0; 0)$.",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$(1; 0; 0)$.",
          "isTrue": true
        },
        {
          "label": "C",
          "text": "$(3; 0; 0)$.",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$(0; 2; 3)$.",
          "isTrue": false
        }
      ],
      "answer": "B",
      "solution": "Hình chiếu vuông góc của $M(x; y; z)$ lên trục $Ox$ là $(x; 0; 0)$. Vậy hình chiếu của $M$ là $(1; 0; 0)$.",
      "rawLatex": "\\begin{ex}%[2H2N2-1][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 7]\n\tCho $M(1; 2; 3)$. Tìm tọa độ hình chiếu của $M$ lên $Ox$.\n\t\\choice\n\t{$(2; 0; 0)$.}\n\t{\\True $(1; 0; 0)$.}\n\t{$(3; 0; 0)$.}\n\t{$(0; 2; 3)$.}\n\t\\loigiai{\n\t\tHình chiếu vuông góc của $M(x; y; z)$ lên trục $Ox$ là $(x; 0; 0)$. Vậy hình chiếu của $M$ là $(1; 0; 0)$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "c78e19fd76",
      "id6": "2H2N2-1",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "2",
      "lessonName": "Bài 7. Hệ trục tọa độ trong không gian",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 7",
      "figures": [],
      "stem": "Cho điểm $A(4; 1; -2)$. Tọa độ điểm $A'$ đối xứng với điểm $A$ qua mặt phẳng $(Oxz)$ là",
      "options": [
        {
          "label": "A",
          "text": "$A'(4; -1; 2)$.",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$A'(-4; -1; 2)$.",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$A'(4; -1; -2)$.",
          "isTrue": true
        },
        {
          "label": "D",
          "text": "$A'(4; 1; 2)$.",
          "isTrue": false
        }
      ],
      "answer": "C",
      "solution": "Điểm đối xứng với $M(x; y; z)$ qua mặt phẳng $(Oxz)$ là $M'(x; -y; z)$. Vậy $A'(4; -1; -2)$.",
      "rawLatex": "\\begin{ex}%[2H2N2-1][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 7]\n\tCho điểm $A(4; 1; -2)$. Tọa độ điểm $A'$ đối xứng với điểm $A$ qua mặt phẳng $(Oxz)$ là\n\t\\choice\n\t{$A'(4; -1; 2)$.}\n\t{$A'(-4; -1; 2)$.}\n\t{\\True $A'(4; -1; -2)$.}\n\t{$A'(4; 1; 2)$.}\n\t\\loigiai{\n\t\tĐiểm đối xứng với $M(x; y; z)$ qua mặt phẳng $(Oxz)$ là $M'(x; -y; z)$. Vậy $A'(4; -1; -2)$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "d55f965690",
      "id6": "2H2N3-3",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "3",
      "lessonName": "Bài 8. Biểu thức tọa độ của các phép toán vectơ",
      "level": "N",
      "form": "3",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 7",
      "figures": [],
      "stem": "Trong không gian $Oxyz$, cho hai điểm $A(1; -3; 1)$, $B(3; 0; -2)$. Tính độ dài đoạn thẳng $AB$.",
      "options": [
        {
          "label": "A",
          "text": "$22$.",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$\\sqrt{22}$.",
          "isTrue": true
        },
        {
          "label": "C",
          "text": "$\\sqrt{26}$.",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$26$.",
          "isTrue": false
        }
      ],
      "answer": "B",
      "solution": "Độ dài đoạn thẳng $AB = \\sqrt{(3 - 1)^2 + (0 + 3)^2 + (-2 - 1)^2} = \\sqrt{22}$.",
      "rawLatex": "\\begin{ex}%[2H2N3-3][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 7]\n\tTrong không gian $Oxyz$, cho hai điểm $A(1; -3; 1)$, $B(3; 0; -2)$. Tính độ dài đoạn thẳng $AB$.\n\t\\choice\n\t{$22$.}\n\t{\\True $\\sqrt{22}$.}\n\t{$\\sqrt{26}$.}\n\t{$26$.}\n\t\\loigiai{\n\t\tĐộ dài đoạn thẳng $AB = \\sqrt{(3 - 1)^2 + (0 + 3)^2 + (-2 - 1)^2} = \\sqrt{22}$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "7aaa73aa3b",
      "id6": "2H2N3-1",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "3",
      "lessonName": "Bài 8. Biểu thức tọa độ của các phép toán vectơ",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 7",
      "figures": [],
      "stem": "Trong không gian $Oxyz$ cho các vectơ $\\overrightarrow{a} = (2; 3; -1)$, $\\overrightarrow{b} = (2; 3; -7)$ và $\\overrightarrow{x} = \\overrightarrow{a} - \\overrightarrow{b}$. Vectơ $\\overrightarrow{x}$ có tọa độ bằng",
      "options": [
        {
          "label": "A",
          "text": "$(0; 0; -8)$.",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$(0; 0; 6)$.",
          "isTrue": true
        },
        {
          "label": "C",
          "text": "$(4; 6; -8)$.",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$(0; 0; -6)$.",
          "isTrue": false
        }
      ],
      "answer": "B",
      "solution": "Ta có $\\overrightarrow{x} = \\overrightarrow{a} - \\overrightarrow{b} = (2 - 2; 3 - 3; -1 - (-7)) = (0; 0; 6)$.",
      "rawLatex": "\\begin{ex}%[2H2N3-1][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 7]\n\tTrong không gian $Oxyz$ cho các vectơ $\\overrightarrow{a} = (2; 3; -1)$, $\\overrightarrow{b} = (2; 3; -7)$ và $\\overrightarrow{x} = \\overrightarrow{a} - \\overrightarrow{b}$. Vectơ $\\overrightarrow{x}$ có tọa độ bằng\n\t\\choice\n\t{$(0; 0; -8)$.}\n\t{\\True $(0; 0; 6)$.}\n\t{$(4; 6; -8)$.}\n\t{$(0; 0; -6)$.}\n\t\\loigiai{\n\t\tTa có $\\overrightarrow{x} = \\overrightarrow{a} - \\overrightarrow{b} = (2 - 2; 3 - 3; -1 - (-7)) = (0; 0; 6)$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "1534e8f018",
      "id6": "2H2H3-3",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "3",
      "lessonName": "Bài 8. Biểu thức tọa độ của các phép toán vectơ",
      "level": "H",
      "form": "3",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 7",
      "figures": [],
      "stem": "Trong không gian $Oxyz$, tam giác $ABC$ có $\\overrightarrow{AB} = (-2; -5; 0)$, $\\overrightarrow{AC} = (2; -2; 0)$. Độ dài đoạn thẳng $BC$ bằng",
      "options": [
        {
          "label": "A",
          "text": "$\\sqrt{10}$.",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$3$.",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$5$.",
          "isTrue": true
        },
        {
          "label": "D",
          "text": "$1$.",
          "isTrue": false
        }
      ],
      "answer": "C",
      "solution": "Ta có\n\t\t\\begin{align*}\n\t\t\t\\overrightarrow{BC} &= \\overrightarrow{AC} - \\overrightarrow{AB} = (4; 3; 0)\\\\\n\t\t\t\\Rightarrow BC &= \\left|\\overrightarrow{BC}\\right| = \\sqrt{4^2 + 3^2 + 0^2} = 5.\n\t\t\\end{align*}",
      "rawLatex": "\\begin{ex}%[2H2H3-3][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 7]\n\tTrong không gian $Oxyz$, tam giác $ABC$ có $\\overrightarrow{AB} = (-2; -5; 0)$, $\\overrightarrow{AC} = (2; -2; 0)$. Độ dài đoạn thẳng $BC$ bằng\n\t\\choice\n\t{$\\sqrt{10}$.}\n\t{$3$.}\n\t{\\True $5$.}\n\t{$1$.}\n\t\\loigiai{\n\t\tTa có\n\t\t\\begin{align*}\n\t\t\t\\overrightarrow{BC} &= \\overrightarrow{AC} - \\overrightarrow{AB} = (4; 3; 0)\\\\\n\t\t\t\\Rightarrow BC &= \\left|\\overrightarrow{BC}\\right| = \\sqrt{4^2 + 3^2 + 0^2} = 5.\n\t\t\\end{align*}\n\t}\n\\end{ex}"
    },
    {
      "uid": "48e91f93a7",
      "id6": "2H2N3-3",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "3",
      "lessonName": "Bài 8. Biểu thức tọa độ của các phép toán vectơ",
      "level": "N",
      "form": "3",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 7",
      "figures": [],
      "stem": "Trong không gian với hệ tọa độ $Oxyz$, tích vô hướng của hai vectơ $\\overrightarrow{a} = (2; -1; 3)$ và $\\overrightarrow{b} = (4; -8; 3)$?",
      "options": [
        {
          "label": "A",
          "text": "$\\overrightarrow{a} \\cdot \\overrightarrow{b} = 5$.",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$\\overrightarrow{a} \\cdot \\overrightarrow{b} = \\sqrt{53}$.",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$\\overrightarrow{a} \\cdot \\overrightarrow{b} = 3$.",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$\\overrightarrow{a} \\cdot \\overrightarrow{b} = 25$.",
          "isTrue": true
        }
      ],
      "answer": "D",
      "solution": "$\\overrightarrow{a} \\cdot \\overrightarrow{b} = 2 \\cdot 4 + (-1) \\cdot (-8) + 3 \\cdot 3 = 8 + 8 + 9 = 25$.",
      "rawLatex": "\\begin{ex}%[2H2N3-3][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 7]\n\tTrong không gian với hệ tọa độ $Oxyz$, tích vô hướng của hai vectơ $\\overrightarrow{a} = (2; -1; 3)$ và $\\overrightarrow{b} = (4; -8; 3)$?\n\t\\choice\n\t{$\\overrightarrow{a} \\cdot \\overrightarrow{b} = 5$.}\n\t{$\\overrightarrow{a} \\cdot \\overrightarrow{b} = \\sqrt{53}$.}\n\t{$\\overrightarrow{a} \\cdot \\overrightarrow{b} = 3$.}\n\t{\\True $\\overrightarrow{a} \\cdot \\overrightarrow{b} = 25$.}\n\t\\loigiai{\n\t\t$\\overrightarrow{a} \\cdot \\overrightarrow{b} = 2 \\cdot 4 + (-1) \\cdot (-8) + 3 \\cdot 3 = 8 + 8 + 9 = 25$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "fe0fc121a4",
      "id6": "2H2H3-3",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "3",
      "lessonName": "Bài 8. Biểu thức tọa độ của các phép toán vectơ",
      "level": "H",
      "form": "3",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 7",
      "figures": [],
      "stem": "Trong không gian $Oxyz$, cho hai vectơ $\\overrightarrow{a} = (1; 0; 2)$ và $\\overrightarrow{b} = (-2; 1; 0)$. Tọa độ vectơ $\\overrightarrow{c}$ khác $\\overrightarrow{0}$ vuông góc với cả hai vectơ $\\overrightarrow{a}$ và $\\overrightarrow{b}$ là",
      "options": [
        {
          "label": "A",
          "text": "$\\overrightarrow{c} = (2; -4; 1)$.",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$\\overrightarrow{c} = (-2; -4; -1)$.",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$\\overrightarrow{c} = (-2; 4; 1)$.",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$\\overrightarrow{c} = (-2; -4; 1)$.",
          "isTrue": true
        }
      ],
      "answer": "D",
      "solution": "Vectơ $\\overrightarrow{c}$ vuông góc với cả $\\overrightarrow{a}$ và $\\overrightarrow{b}$ nên $\\overrightarrow{c}$ cùng phương với tích có hướng $\\left[\\overrightarrow{a}, \\overrightarrow{b}\\right]$.\\\\\n\t\tTa có tích có hướng $\\left[\\overrightarrow{a}, \\overrightarrow{b}\\right] = (-2; -4; 1)$.\\\\\n\t\tVậy một vectơ thỏa mãn là $\\overrightarrow{c} = (-2; -4; 1)$.",
      "rawLatex": "\\begin{ex}%[2H2H3-3][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 7]\n\tTrong không gian $Oxyz$, cho hai vectơ $\\overrightarrow{a} = (1; 0; 2)$ và $\\overrightarrow{b} = (-2; 1; 0)$. Tọa độ vectơ $\\overrightarrow{c}$ khác $\\overrightarrow{0}$ vuông góc với cả hai vectơ $\\overrightarrow{a}$ và $\\overrightarrow{b}$ là\n\t\\choice\n\t{$\\overrightarrow{c} = (2; -4; 1)$.}\n\t{$\\overrightarrow{c} = (-2; -4; -1)$.}\n\t{$\\overrightarrow{c} = (-2; 4; 1)$.}\n\t{\\True $\\overrightarrow{c} = (-2; -4; 1)$.}\n\t\\loigiai{\n\t\tVectơ $\\overrightarrow{c}$ vuông góc với cả $\\overrightarrow{a}$ và $\\overrightarrow{b}$ nên $\\overrightarrow{c}$ cùng phương với tích có hướng $\\left[\\overrightarrow{a}, \\overrightarrow{b}\\right]$.\\\\\n\t\tTa có tích có hướng $\\left[\\overrightarrow{a}, \\overrightarrow{b}\\right] = (-2; -4; 1)$.\\\\\n\t\tVậy một vectơ thỏa mãn là $\\overrightarrow{c} = (-2; -4; 1)$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "48c33d6842",
      "id6": "2H2H3-4",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "3",
      "lessonName": "Bài 8. Biểu thức tọa độ của các phép toán vectơ",
      "level": "H",
      "form": "4",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 7",
      "figures": [],
      "stem": "Trong không gian, chọn hệ trục tọa độ cho trước, đơn vị đo lấy kilômét, ra đa phát hiện một máy bay di chuyển với vận tốc và hướng không đổi từ điểm $A(100; 50; 5)$ đến điểm $B(200; 100; 10)$ trong $10$ phút. Nếu máy bay tiếp tục giữ nguyên vận tốc và hướng bay thì tọa độ của máy bay sau $10$ phút tiếp theo là điểm nào?",
      "options": [
        {
          "label": "A",
          "text": "$M(100; 50; 5)$.",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$N(200; 150; -15)$.",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$D(-300; 150; 15)$.",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$C(300; 150; 15)$.",
          "isTrue": true
        }
      ],
      "answer": "D",
      "solution": "Nếu máy bay tiếp tục giữ nguyên vận tốc và hướng bay thì sau $10$ phút tiếp theo máy bay sẽ bay đến một vị trí mới $(x; y; z)$ sao cho $B(200; 100; 10)$ là trung điểm của đoạn nối $A(100; 50; 5)$ với vị trí đó. Nên ta có\n\t\t\\begin{align*}\n\t\t\t\\heva{&100 + x = 400\\\\ &50 + y = 200\\\\ &5 + z = 20}\n\t\t\t\\Leftrightarrow \\heva{&x = 300\\\\ &y = 150\\\\ &z = 15.}\n\t\t\\end{align*}\n\t\tVậy điểm cần tìm có tọa độ là $(300; 150; 15)$.",
      "rawLatex": "\\begin{ex}%[2H2H3-4][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 7]\n\tTrong không gian, chọn hệ trục tọa độ cho trước, đơn vị đo lấy kilômét, ra đa phát hiện một máy bay di chuyển với vận tốc và hướng không đổi từ điểm $A(100; 50; 5)$ đến điểm $B(200; 100; 10)$ trong $10$ phút. Nếu máy bay tiếp tục giữ nguyên vận tốc và hướng bay thì tọa độ của máy bay sau $10$ phút tiếp theo là điểm nào?\n\t\\choice\n\t{$M(100; 50; 5)$.}\n\t{$N(200; 150; -15)$.}\n\t{$D(-300; 150; 15)$.}\n\t{\\True $C(300; 150; 15)$.}\n\t\\loigiai{\n\t\tNếu máy bay tiếp tục giữ nguyên vận tốc và hướng bay thì sau $10$ phút tiếp theo máy bay sẽ bay đến một vị trí mới $(x; y; z)$ sao cho $B(200; 100; 10)$ là trung điểm của đoạn nối $A(100; 50; 5)$ với vị trí đó. Nên ta có\n\t\t\\begin{align*}\n\t\t\t\\heva{&100 + x = 400\\\\ &50 + y = 200\\\\ &5 + z = 20}\n\t\t\t\\Leftrightarrow \\heva{&x = 300\\\\ &y = 150\\\\ &z = 15.}\n\t\t\\end{align*}\n\t\tVậy điểm cần tìm có tọa độ là $(300; 150; 15)$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "e0098a49bd",
      "id6": "2H2H3-4",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "3",
      "lessonName": "Bài 8. Biểu thức tọa độ của các phép toán vectơ",
      "level": "H",
      "form": "4",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 7",
      "figures": [],
      "stem": "Trong không gian $Oxyz$ (đơn vị trên mỗi trục là kilômét), ba trạm phát sóng đặt tại $A(2; 4; 0)$, $B(8; -2; 0)$, $C(5; 7; 9)$. Người ta đặt một trạm điều khiển tại trọng tâm $G$ của tam giác $ABC$. Khoảng cách từ trạm điều khiển đến gốc tọa độ $O$ (làm tròn đến hàng phần trăm) là",
      "options": [
        {
          "label": "A",
          "text": "$5{,}83\\text{ km}$.",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$7{,}68\\text{ km}$.",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$9{,}11\\text{ km}$.",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$6{,}56\\text{ km}$.",
          "isTrue": true
        }
      ],
      "answer": "D",
      "solution": "Trọng tâm $G\\left(\\dfrac{2 + 8 + 5}{3}; \\dfrac{4 - 2 + 7}{3}; \\dfrac{0 + 0 + 9}{3}\\right) = (5; 3; 3)$.\\\\\n\t\t$OG = \\sqrt{25 + 9 + 9} = \\sqrt{43} \\approx 6{,}56\\text{ (km)}$.",
      "rawLatex": "\\begin{ex}%[2H2H3-4][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 7]\n\tTrong không gian $Oxyz$ (đơn vị trên mỗi trục là kilômét), ba trạm phát sóng đặt tại $A(2; 4; 0)$, $B(8; -2; 0)$, $C(5; 7; 9)$. Người ta đặt một trạm điều khiển tại trọng tâm $G$ của tam giác $ABC$. Khoảng cách từ trạm điều khiển đến gốc tọa độ $O$ (làm tròn đến hàng phần trăm) là\n\t\\choice\n\t{$5{,}83\\text{ km}$.}\n\t{$7{,}68\\text{ km}$.}\n\t{$9{,}11\\text{ km}$.}\n\t{\\True $6{,}56\\text{ km}$.}\n\t\\loigiai{\n\t\tTrọng tâm $G\\left(\\dfrac{2 + 8 + 5}{3}; \\dfrac{4 - 2 + 7}{3}; \\dfrac{0 + 0 + 9}{3}\\right) = (5; 3; 3)$.\\\\\n\t\t$OG = \\sqrt{25 + 9 + 9} = \\sqrt{43} \\approx 6{,}56\\text{ (km)}$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "b976a6c9a5",
      "id6": "2H2H3-2",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "3",
      "lessonName": "Bài 8. Biểu thức tọa độ của các phép toán vectơ",
      "level": "H",
      "form": "2",
      "qtype": "TF",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 7",
      "figures": [],
      "stem": "Trong không gian hệ tọa độ $Oxyz$ cho tam giác $ABC$ có $A(1; -2; 0)$, $B(2; 1; -2)$, $C(0; 3; 4)$.",
      "options": [
        {
          "label": "a",
          "text": "$\\overrightarrow{AB} = (1; 3; -2)$.",
          "isTrue": true
        },
        {
          "label": "b",
          "text": "Tọa độ hình chiếu $B$ lên mặt phẳng $Oyz$ là $H(0; 0; -2)$.",
          "isTrue": false
        },
        {
          "label": "c",
          "text": "Gọi $G(a; b; c)$ là trọng tâm của tam giác $ABC$, khi đó $a + b - c = 1$.",
          "isTrue": true
        },
        {
          "label": "d",
          "text": "Tọa độ điểm $M$ thuộc mặt $(Ozx)$ sao cho $T = MB^2 + MC^2$ nhỏ nhất là $M\\left(\\dfrac{3}{2}; 0; -\\dfrac{1}{2}\\right)$.",
          "isTrue": false
        }
      ],
      "answer": "ĐSĐS",
      "solution": "\\begin{itemchoice}\n\t\t\t\\itemch \\textbf{Đúng.} $\\overrightarrow{AB} = (2 - 1; 1 - (-2); -2 - 0) = (1; 3; -2)$.\n\t\t\t\\itemch \\textbf{Sai.} Tọa độ hình chiếu $B$ lên mặt phẳng $Oyz$ là $H(0; 1; -2)$.\n\t\t\t\\itemch \\textbf{Đúng.} Gọi $G$ là trọng tâm của tam giác $ABC$, khi đó\n\t\t\t$$G\\left(\\dfrac{1 + 2 + 0}{3}; \\dfrac{-2 + 1 + 3}{3}; \\dfrac{0 - 2 + 4}{3}\\right) = \\left(1; \\dfrac{2}{3}; \\dfrac{2}{3}\\right).$$\n\t\t\tSuy ra $a = 1$, $b = \\dfrac{2}{3}$, $c = \\dfrac{2}{3}$. Vậy $a + b - c = 1$.\n\t\t\t\\itemch \\textbf{Sai.} Tọa độ điểm $M$ thuộc mặt phẳng $(Oxz)$ nên $M(x_M; 0; z_M)$. Ta có\n\t\t\t\\begin{align*}\n\t\t\t\tT &= MB^2 + MC^2\\\\\n\t\t\t\t&= (2 - x_M)^2 + 1 + (-2 - z_M)^2 + x_M^2 + 9 + (4 - z_M)^2\\\\\n\t\t\t\t&= 2(x_M - 1)^2 + 2(z_M - 1)^2 + 30.\n\t\t\t\\end{align*}\n\t\t\tVậy $T_{\\min} = 30$ khi $M(1; 0; 1)$.\n\t\t\\end{itemchoice}",
      "rawLatex": "\\begin{ex}%[2H2H3-2][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 7]\n\tTrong không gian hệ tọa độ $Oxyz$ cho tam giác $ABC$ có $A(1; -2; 0)$, $B(2; 1; -2)$, $C(0; 3; 4)$.\n\t\\choiceTF\n\t{\\True $\\overrightarrow{AB} = (1; 3; -2)$.}\n\t{Tọa độ hình chiếu $B$ lên mặt phẳng $Oyz$ là $H(0; 0; -2)$.}\n\t{\\True Gọi $G(a; b; c)$ là trọng tâm của tam giác $ABC$, khi đó $a + b - c = 1$.}\n\t{Tọa độ điểm $M$ thuộc mặt $(Ozx)$ sao cho $T = MB^2 + MC^2$ nhỏ nhất là $M\\left(\\dfrac{3}{2}; 0; -\\dfrac{1}{2}\\right)$.}\n\t\\loigiai{\n\t\t\\begin{itemchoice}\n\t\t\t\\itemch \\textbf{Đúng.} $\\overrightarrow{AB} = (2 - 1; 1 - (-2); -2 - 0) = (1; 3; -2)$.\n\t\t\t\\itemch \\textbf{Sai.} Tọa độ hình chiếu $B$ lên mặt phẳng $Oyz$ là $H(0; 1; -2)$.\n\t\t\t\\itemch \\textbf{Đúng.} Gọi $G$ là trọng tâm của tam giác $ABC$, khi đó\n\t\t\t$$G\\left(\\dfrac{1 + 2 + 0}{3}; \\dfrac{-2 + 1 + 3}{3}; \\dfrac{0 - 2 + 4}{3}\\right) = \\left(1; \\dfrac{2}{3}; \\dfrac{2}{3}\\right).$$\n\t\t\tSuy ra $a = 1$, $b = \\dfrac{2}{3}$, $c = \\dfrac{2}{3}$. Vậy $a + b - c = 1$.\n\t\t\t\\itemch \\textbf{Sai.} Tọa độ điểm $M$ thuộc mặt phẳng $(Oxz)$ nên $M(x_M; 0; z_M)$. Ta có\n\t\t\t\\begin{align*}\n\t\t\t\tT &= MB^2 + MC^2\\\\\n\t\t\t\t&= (2 - x_M)^2 + 1 + (-2 - z_M)^2 + x_M^2 + 9 + (4 - z_M)^2\\\\\n\t\t\t\t&= 2(x_M - 1)^2 + 2(z_M - 1)^2 + 30.\n\t\t\t\\end{align*}\n\t\t\tVậy $T_{\\min} = 30$ khi $M(1; 0; 1)$.\n\t\t\\end{itemchoice}\n\t}\n\\end{ex}"
    },
    {
      "uid": "bbeac65881",
      "id6": "2H2H2-2",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "2",
      "lessonName": "Bài 7. Hệ trục tọa độ trong không gian",
      "level": "H",
      "form": "2",
      "qtype": "TF",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 7",
      "figures": [
        "figures/fig_621f4b3958ea.svg"
      ],
      "stem": "Cho hình hộp chữ nhật $ABCD.A'B'C'D'$ có đáy $ABCD$ là hình chữ nhật với $AB = 5$, $AD = 6$, $AA' = 10$ và $G$ là trọng tâm của tam giác $BDA'$. Gắn một hệ tọa độ $Oxyz$ có gốc $O$ trùng với điểm $A$, tia $Ox$ trùng với tia $AB$, tia $Oy$ trùng với tia $AD$, tia $Oz$ trùng với tia $AA'$.",
      "options": [
        {
          "label": "a",
          "text": "Tọa độ của điểm $C$ là $(5; 6; 0)$.",
          "isTrue": true
        },
        {
          "label": "b",
          "text": "$\\left|\\overrightarrow{AC} + 2\\overrightarrow{A'B}\\right| = \\sqrt{661}$.",
          "isTrue": true
        },
        {
          "label": "c",
          "text": "Tọa độ điểm $G$ là $\\left(2; \\dfrac{5}{3}; \\dfrac{10}{3}\\right)$.",
          "isTrue": false
        },
        {
          "label": "d",
          "text": "$\\overrightarrow{AG} \\cdot \\overrightarrow{B'C} = -\\dfrac{64}{3}$.",
          "isTrue": true
        }
      ],
      "answer": "ĐĐSĐ",
      "solution": "Thiết lập tọa độ các điểm: $A(0; 0; 0)$, $B(5; 0; 0)$, $D(0; 6; 0)$, $C(5; 6; 0)$, $A'(0; 0; 10)$, $B'(5; 0; 10)$.\n\t\t\\begin{itemchoice}\n\t\t\t\\itemch \\textbf{Đúng.} Điểm $C$ có tọa độ $(5; 6; 0)$.\n\t\t\t\\itemch \\textbf{Đúng.} $\\overrightarrow{AC} = (5; 6; 0)$; $\\overrightarrow{A'B} = (5; 0; -10) \\Rightarrow 2\\overrightarrow{A'B} = (10; 0; -20)$.\\\\\n\t\t\tĐặt $\\overrightarrow{u} = \\overrightarrow{AC} + 2\\overrightarrow{A'B} = (15; 6; -20)$. Suy ra\n\t\t\t$$\\left|\\overrightarrow{u}\\right| = \\sqrt{15^2 + 6^2 + (-20)^2} = \\sqrt{225 + 36 + 400} = \\sqrt{661}.$$\n\t\t\t\\itemch \\textbf{Sai.} $G$ là trọng tâm $\\triangle BDA'$ nên\n\t\t\t$$x_G = \\dfrac{5 + 0 + 0}{3} = \\dfrac{5}{3}; \\quad y_G = \\dfrac{0 + 6 + 0}{3} = 2; \\quad z_G = \\dfrac{0 + 0 + 10}{3} = \\dfrac{10}{3}.$$\n\t\t\tVậy $G\\left(\\dfrac{5}{3}; 2; \\dfrac{10}{3}\\right)$.\n\t\t\t\\itemch \\textbf{Đúng.} $\\overrightarrow{AG} = \\left(\\dfrac{5}{3}; 2; \\dfrac{10}{3}\\right)$ và $\\overrightarrow{B'C} = (5 - 5; 6 - 0; 0 - 10) = (0; 6; -10)$.\\\\\n\t\t\tSuy ra $\\overrightarrow{AG} \\cdot \\overrightarrow{B'C} = \\dfrac{5}{3} \\cdot 0 + 2 \\cdot 6 + \\dfrac{10}{3} \\cdot (-10) = -\\dfrac{64}{3}$.\n\t\t\\end{itemchoice}",
      "rawLatex": "\\begin{ex}%[2H2H2-2][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 7]\n\tCho hình hộp chữ nhật $ABCD.A'B'C'D'$ có đáy $ABCD$ là hình chữ nhật với $AB = 5$, $AD = 6$, $AA' = 10$ và $G$ là trọng tâm của tam giác $BDA'$. Gắn một hệ tọa độ $Oxyz$ có gốc $O$ trùng với điểm $A$, tia $Ox$ trùng với tia $AB$, tia $Oy$ trùng với tia $AD$, tia $Oz$ trùng với tia $AA'$.\n\t\\begin{center}\n\t\t\\begin{tikzpicture}[scale=0.88, line join=round, line cap=round, >=stealth, font=\\footnotesize]\n\t\t\t\\coordinate (A) at (0,0);\n\t\t\t\\coordinate (B) at (-1.2,-1.1);\n\t\t\t\\coordinate (D) at (2.5,0);\n\t\t\t\\coordinate (C) at (1.3,-1.1);\n\t\t\t\\coordinate (A') at (0,2.2);\n\t\t\t\\coordinate (B') at (-1.2,1.1);\n\t\t\t\\coordinate (D') at (2.5,2.2);\n\t\t\t\\coordinate (C') at (1.3,1.1);\n\t\t\t\\draw (B)--(C)--(D)--(D')--(C')--(B')--cycle;\n\t\t\t\\draw (B')--(A')--(D') (C)--(C');\n\t\t\t\\draw[dashed] (A)--(B) (A)--(D) (A)--(A');\n\t\t\t\\draw[->] (B)--(-1.8,-1.65) node[right]{$x$};\n\t\t\t\\draw[->] (D)--(3.5,0) node[below]{$y$};\n\t\t\t\\draw[->] (A')--(0,3.1) node[right]{$z$};\n\t\t\t\\foreach \\p/\\g in {A/155, B/155, C/-60, D/45, A'/155, B'/180, C'/-25, D'/45}\n\t\t\t\t\\fill (\\p) circle (1.1pt) node[shift={(\\g:2.8mm)}]{$\\p$};\n\t\t\\end{tikzpicture}\n\t\\end{center}\n\t\\choiceTF\n\t{\\True Tọa độ của điểm $C$ là $(5; 6; 0)$.}\n\t{\\True $\\left|\\overrightarrow{AC} + 2\\overrightarrow{A'B}\\right| = \\sqrt{661}$.}\n\t{Tọa độ điểm $G$ là $\\left(2; \\dfrac{5}{3}; \\dfrac{10}{3}\\right)$.}\n\t{\\True $\\overrightarrow{AG} \\cdot \\overrightarrow{B'C} = -\\dfrac{64}{3}$.}\n\t\\loigiai{\n\t\tThiết lập tọa độ các điểm: $A(0; 0; 0)$, $B(5; 0; 0)$, $D(0; 6; 0)$, $C(5; 6; 0)$, $A'(0; 0; 10)$, $B'(5; 0; 10)$.\n\t\t\\begin{itemchoice}\n\t\t\t\\itemch \\textbf{Đúng.} Điểm $C$ có tọa độ $(5; 6; 0)$.\n\t\t\t\\itemch \\textbf{Đúng.} $\\overrightarrow{AC} = (5; 6; 0)$; $\\overrightarrow{A'B} = (5; 0; -10) \\Rightarrow 2\\overrightarrow{A'B} = (10; 0; -20)$.\\\\\n\t\t\tĐặt $\\overrightarrow{u} = \\overrightarrow{AC} + 2\\overrightarrow{A'B} = (15; 6; -20)$. Suy ra\n\t\t\t$$\\left|\\overrightarrow{u}\\right| = \\sqrt{15^2 + 6^2 + (-20)^2} = \\sqrt{225 + 36 + 400} = \\sqrt{661}.$$\n\t\t\t\\itemch \\textbf{Sai.} $G$ là trọng tâm $\\triangle BDA'$ nên\n\t\t\t$$x_G = \\dfrac{5 + 0 + 0}{3} = \\dfrac{5}{3}; \\quad y_G = \\dfrac{0 + 6 + 0}{3} = 2; \\quad z_G = \\dfrac{0 + 0 + 10}{3} = \\dfrac{10}{3}.$$\n\t\t\tVậy $G\\left(\\dfrac{5}{3}; 2; \\dfrac{10}{3}\\right)$.\n\t\t\t\\itemch \\textbf{Đúng.} $\\overrightarrow{AG} = \\left(\\dfrac{5}{3}; 2; \\dfrac{10}{3}\\right)$ và $\\overrightarrow{B'C} = (5 - 5; 6 - 0; 0 - 10) = (0; 6; -10)$.\\\\\n\t\t\tSuy ra $\\overrightarrow{AG} \\cdot \\overrightarrow{B'C} = \\dfrac{5}{3} \\cdot 0 + 2 \\cdot 6 + \\dfrac{10}{3} \\cdot (-10) = -\\dfrac{64}{3}$.\n\t\t\\end{itemchoice}\n\t}\n\\end{ex}"
    },
    {
      "uid": "7fd6a21072",
      "id6": "2H2V3-2",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "3",
      "lessonName": "Bài 8. Biểu thức tọa độ của các phép toán vectơ",
      "level": "V",
      "form": "2",
      "qtype": "SA",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 7",
      "figures": [],
      "stem": "Trong không gian $Oxyz$, cho điểm $A(0; -2; -3)$, $B(-4; -4; 1)$, $C(2; -3; 3)$. Giả sử điểm $M(a; 0; c)$ trong mặt phẳng $Oxz$ thỏa mãn $P = MA^2 + MB^2 + 2MC^2$ đạt giá trị nhỏ nhất. Tính $a^2 - c^2$.",
      "options": [],
      "answer": "-1",
      "solution": "Giả sử $I$ thỏa mãn $\\overrightarrow{IA} + \\overrightarrow{IB} + 2\\overrightarrow{IC} = \\overrightarrow{0}$.\\\\\n\t\tKhi đó tọa độ điểm $I$ là $(0; -3; 1)$ và $P = 4MI^2 + IA^2 + IB^2 + 2IC^2$.\\\\\n\t\tVì $I$ cố định nên $P$ đạt giá trị nhỏ nhất khi $MI$ nhỏ nhất, hay $M$ là hình chiếu của $I$ trên $(Oxz)$.\\\\\n\t\tVậy $M(0; 0; 1)$ và $a^2 - c^2 = 0^2 - 1^2 = -1$.",
      "rawLatex": "\\begin{ex}%[2H2V3-2][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 7]\n\tTrong không gian $Oxyz$, cho điểm $A(0; -2; -3)$, $B(-4; -4; 1)$, $C(2; -3; 3)$. Giả sử điểm $M(a; 0; c)$ trong mặt phẳng $Oxz$ thỏa mãn $P = MA^2 + MB^2 + 2MC^2$ đạt giá trị nhỏ nhất. Tính $a^2 - c^2$.\n\t\\shortans{-1}\n\t\\loigiai{\n\t\tGiả sử $I$ thỏa mãn $\\overrightarrow{IA} + \\overrightarrow{IB} + 2\\overrightarrow{IC} = \\overrightarrow{0}$.\\\\\n\t\tKhi đó tọa độ điểm $I$ là $(0; -3; 1)$ và $P = 4MI^2 + IA^2 + IB^2 + 2IC^2$.\\\\\n\t\tVì $I$ cố định nên $P$ đạt giá trị nhỏ nhất khi $MI$ nhỏ nhất, hay $M$ là hình chiếu của $I$ trên $(Oxz)$.\\\\\n\t\tVậy $M(0; 0; 1)$ và $a^2 - c^2 = 0^2 - 1^2 = -1$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "e8f3948321",
      "id6": "2H2H3-1",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "3",
      "lessonName": "Bài 8. Biểu thức tọa độ của các phép toán vectơ",
      "level": "H",
      "form": "1",
      "qtype": "SA",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 7",
      "figures": [],
      "stem": "Trong không gian $Oxyz$ cho ba điểm $A(3; 2; -1)$, $B(-1; x; 1)$, $C(7; -1; y)$. Khi $A$, $B$, $C$ thẳng hàng thì giá trị biểu thức $x + y$ bằng bao nhiêu?",
      "options": [],
      "answer": "2",
      "solution": "Ta có $\\overrightarrow{AB} = (-4; x - 2; 2)$; $\\overrightarrow{AC} = (4; -3; y + 1)$.\\\\\n\t\tĐể $A$, $B$, $C$ thẳng hàng thì $\\dfrac{-4}{4} = \\dfrac{x - 2}{-3} = \\dfrac{2}{y + 1}$, suy ra $\\dfrac{x - 2}{-3} = -1 \\Leftrightarrow x = 5$ và $\\dfrac{2}{y + 1} = -1 \\Leftrightarrow y = -3$.\\\\\n\t\tVậy $x + y = 5 - 3 = 2$.",
      "rawLatex": "\\begin{ex}%[2H2H3-1][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 7]\n\tTrong không gian $Oxyz$ cho ba điểm $A(3; 2; -1)$, $B(-1; x; 1)$, $C(7; -1; y)$. Khi $A$, $B$, $C$ thẳng hàng thì giá trị biểu thức $x + y$ bằng bao nhiêu?\n\t\\shortans{2}\n\t\\loigiai{\n\t\tTa có $\\overrightarrow{AB} = (-4; x - 2; 2)$; $\\overrightarrow{AC} = (4; -3; y + 1)$.\\\\\n\t\tĐể $A$, $B$, $C$ thẳng hàng thì $\\dfrac{-4}{4} = \\dfrac{x - 2}{-3} = \\dfrac{2}{y + 1}$, suy ra $\\dfrac{x - 2}{-3} = -1 \\Leftrightarrow x = 5$ và $\\dfrac{2}{y + 1} = -1 \\Leftrightarrow y = -3$.\\\\\n\t\tVậy $x + y = 5 - 3 = 2$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "510df21d7f",
      "id6": "2H2H2-2",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "2",
      "lessonName": "Bài 7. Hệ trục tọa độ trong không gian",
      "level": "H",
      "form": "2",
      "qtype": "SA",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 7",
      "figures": [
        "figures/fig_8df875bec691.svg"
      ],
      "stem": "Trong không gian $Oxyz$, cho hình chóp $S.ABCD$ có đáy là hình thang vuông tại $A$ và $D$. Điểm $A$ trùng với gốc tọa độ $O$, $S\\left(0; 0; 3\\sqrt{2}\\right)$, $B(0; 4; 0)$, $C(3; 2; 0)$ (như hình vẽ). Gọi $G$ là trọng tâm của tam giác $SBC$. Tính côsin của góc giữa hai vectơ $\\overrightarrow{AG}$ và $\\overrightarrow{BD}$ (kết quả làm tròn đến hàng phần chục).",
      "options": [],
      "answer": "-0,4",
      "solution": "Ta có $S\\left(0; 0; 3\\sqrt{2}\\right)$; $B(0; 4; 0)$, $C(3; 2; 0)$ và $A(0; 0; 0)$.\\\\\n\t\tVì $ABCD$ là hình thang vuông tại $A$ và $D$ nên $D(3; 0; 0)$.\\\\\n\t\tVì $G$ là trọng tâm của tam giác $SBC$ nên $G\\left(1; 2; \\sqrt{2}\\right)$.\\\\\n\t\tKhi đó ta có $\\overrightarrow{AG} = \\left(1; 2; \\sqrt{2}\\right) \\Rightarrow AG = \\sqrt{7}$; $\\overrightarrow{BD} = (3; -4; 0) \\Rightarrow BD = 5$. Do đó\n\t\t$$\\cos\\left(\\overrightarrow{AG}; \\overrightarrow{BD}\\right) = \\dfrac{\\overrightarrow{AG} \\cdot \\overrightarrow{BD}}{AG \\cdot BD} = \\dfrac{-5}{\\sqrt{7} \\cdot 5} \\approx -0{,}4.$$",
      "rawLatex": "\\begin{ex}%[2H2H2-2][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 7]\n\tTrong không gian $Oxyz$, cho hình chóp $S.ABCD$ có đáy là hình thang vuông tại $A$ và $D$. Điểm $A$ trùng với gốc tọa độ $O$, $S\\left(0; 0; 3\\sqrt{2}\\right)$, $B(0; 4; 0)$, $C(3; 2; 0)$ (như hình vẽ). Gọi $G$ là trọng tâm của tam giác $SBC$. Tính côsin của góc giữa hai vectơ $\\overrightarrow{AG}$ và $\\overrightarrow{BD}$ (kết quả làm tròn đến hàng phần chục).\n\t\\begin{center}\n\t\t\\begin{tikzpicture}[scale=0.95, line join=round, line cap=round, >=stealth, font=\\footnotesize]\n\t\t\t\\coordinate (A) at (0,0);\n\t\t\t\\coordinate (D) at (-0.9,-0.75);\n\t\t\t\\coordinate (B) at (3.4,0);\n\t\t\t\\coordinate (C) at (0.8,-0.75);\n\t\t\t\\coordinate (S) at (0,2.8);\n\t\t\t\\draw (S)--(D)--(C)--(B)--(S) (S)--(C);\n\t\t\t\\draw (A)--(D) (A)--(B) (A)--(S);\n\t\t\t\\draw[->] (D)--(-1.45,-1.21) node[below left]{$x$};\n\t\t\t\\draw[->] (B)--(4.35,0) node[right]{$y$};\n\t\t\t\\draw[->] (S)--(0,3.45) node[left]{$z$};\n\t\t\t\\foreach \\p/\\g in {S/155, A/135, D/150, C/-80, B/65}\n\t\t\t\t\\fill (\\p) circle (1.1pt) node[shift={(\\g:2.6mm)}]{$\\p$};\n\t\t\\end{tikzpicture}\n\t\\end{center}\n\t\\shortans{-0,4}\n\t\\loigiai{\n\t\tTa có $S\\left(0; 0; 3\\sqrt{2}\\right)$; $B(0; 4; 0)$, $C(3; 2; 0)$ và $A(0; 0; 0)$.\\\\\n\t\tVì $ABCD$ là hình thang vuông tại $A$ và $D$ nên $D(3; 0; 0)$.\\\\\n\t\tVì $G$ là trọng tâm của tam giác $SBC$ nên $G\\left(1; 2; \\sqrt{2}\\right)$.\\\\\n\t\tKhi đó ta có $\\overrightarrow{AG} = \\left(1; 2; \\sqrt{2}\\right) \\Rightarrow AG = \\sqrt{7}$; $\\overrightarrow{BD} = (3; -4; 0) \\Rightarrow BD = 5$. Do đó\n\t\t$$\\cos\\left(\\overrightarrow{AG}; \\overrightarrow{BD}\\right) = \\dfrac{\\overrightarrow{AG} \\cdot \\overrightarrow{BD}}{AG \\cdot BD} = \\dfrac{-5}{\\sqrt{7} \\cdot 5} \\approx -0{,}4.$$\n\t}\n\\end{ex}"
    },
    {
      "uid": "25e178f601",
      "id6": "2H2V3-4",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "3",
      "lessonName": "Bài 8. Biểu thức tọa độ của các phép toán vectơ",
      "level": "V",
      "form": "4",
      "qtype": "SA",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 7",
      "figures": [
        "figures/fig_61a1075febae.svg"
      ],
      "stem": "Trong không gian $Oxyz$, mặt đất là mặt phẳng $(Oxy)$, có hai trạm phát sóng trên không: trạm $A$ đặt trên không tại vị trí $A(1; 1; 3)$, trạm $B$ đặt trên không tại vị trí $(10; 13; 6)$. Trên mặt đất người ta cần đặt hai trạm thu tín hiệu $M$ và $N$ sao cho khoảng cách giữa hai trạm thu là cố định: $MN = 5$ và tổng chiều dài dây nối từ trạm $A$ đến $M$ và từ trạm $B$ đến $N$ là ngắn nhất. Khi đó, tổng hoành độ hai điểm $M$ và $N$ bằng bao nhiêu?",
      "options": [],
      "answer": "9",
      "solution": "\\begin{center}\n\t\t\t\\begin{tikzpicture}[scale=0.88, line join=round, line cap=round, >=stealth, font=\\footnotesize]\n\t\t\t\t\\coordinate (P1) at (0,0);\n\t\t\t\t\\coordinate (P2) at (4.8,0);\n\t\t\t\t\\coordinate (P3) at (6.1,1.8);\n\t\t\t\t\\coordinate (P4) at (1.3,1.8);\n\t\t\t\t\\coordinate (H) at (1.1,0.7);\n\t\t\t\t\\coordinate (K) at (4.7,1.35);\n\t\t\t\t\\coordinate (A) at (1.1,2.35);\n\t\t\t\t\\coordinate (A') at (1.1,-0.95);\n\t\t\t\t\\coordinate (B) at (4.7,3.65);\n\t\t\t\t\\coordinate (M) at (2.103,0.881);\n\t\t\t\t\\coordinate (N) at (3.303,1.098);\n\t\t\t\t\\coordinate (C) at (3.50,3.433);\n\t\t\t\t\\draw (P1)--(P2)--(P3)--(P4)--cycle;\n\t\t\t\t\\draw (A)--(M)--(N)--(B)--(C)--(M) (A)--(H) (B)--(K);\n\t\t\t\t\\draw[dashed] (H)--(A')--(M);\n\t\t\t\t\\draw (H) ++(0,0.22) -- ++(0.22,0.04) -- ++(0,-0.22);\n\t\t\t\t\\draw (K) ++(0,0.22) -- ++(-0.22,-0.04) -- ++(0,-0.22);\n\t\t\t\t\\draw (P1) ++(0.85,0) arc (0:54:0.85);\n\t\t\t\t\\node at (0.48,0.24) {\\scriptsize $Oxy$};\n\t\t\t\t\\foreach \\p/\\g in {A/145, A'/200, H/-35, M/-60, N/-75, K/-55, B/20, C/135}\n\t\t\t\t\t\\fill (\\p) circle (1.1pt) node[shift={(\\g:2.7mm)}]{$\\p$};\n\t\t\t\\end{tikzpicture}\n\t\t\\end{center}\n\t\tGọi $H$, $K$ lần lượt là hình chiếu vuông góc của $A$, $B$ lên mặt phẳng $(Oxy)$.\\\\\n\t\tKhi đó $H(1; 1; 0)$, $K(10; 13; 0) \\Rightarrow \\overrightarrow{HK} = (9; 12; 0) \\Rightarrow HK = 15$.\\\\\n\t\tTổng chiều dài dây nối từ trạm $A$ đến $M$ và từ trạm $B$ đến $N$ là $AM + BN$ ngắn nhất khi $\\overrightarrow{MN}$ và $\\overrightarrow{HK}$ cùng hướng.\\\\\n\t\tSuy ra\n\t\t$$\\overrightarrow{MN} = \\dfrac{5}{15}\\overrightarrow{HK} = \\dfrac{1}{3}\\overrightarrow{HK} = (3; 4; 0).$$\n\t\tGọi $C$ là điểm sao cho $MNBC$ là hình bình hành. Khi đó\n\t\t$$\\overrightarrow{BC} = \\overrightarrow{NM} = (-3; -4; 0) \\Rightarrow C(7; 9; 6).$$\n\t\tVì $AM + BN = AM + MC$ nên để $AM + BN$ ngắn nhất thì $AM + MC$ phải ngắn nhất.\\\\\n\t\tGọi $A'$ là điểm đối xứng của $A$ qua $(Oxy) \\Rightarrow A'(1; 1; -3)$.\\\\\n\t\tKhi đó $(Oxy)$ là mặt phẳng trung trực của $AA'$.\\\\\n\t\tGọi $M = A'C \\cap (Oxy)$. Với mọi điểm $M' \\in (Oxy)$ ta có\n\t\t$$AM' + M'C = A'M' + M'C \\ge A'C.$$\n\t\tDấu ``$=$'' xảy ra khi $M' \\equiv M$. Ta có $\\overrightarrow{A'C} = (6; 8; 9)$.\\\\\n\t\tSuy ra phương trình tham số của đường thẳng $A'C$ là $\\heva{&x = 1 + 6t\\\\ &y = 1 + 8t\\\\ &z = -3 + 9t} \\quad (t \\in \\mathbb{R})$.\\\\\n\t\tVì $M \\in A'C$ nên đặt $M(1 + 6t; 1 + 8t; -3 + 9t)$. Do $M \\in (Oxy)$ nên\n\t\t$$-3 + 9t = 0 \\Rightarrow t = \\dfrac{1}{3} \\Rightarrow M\\left(3; \\dfrac{11}{3}; 0\\right).$$\n\t\tVì $\\overrightarrow{NM} = (-3; -4; 0) \\Rightarrow N\\left(6; \\dfrac{23}{3}; 0\\right)$.\\\\\n\t\tDo đó tổng hoành độ của hai điểm $M$ và $N$ là $3 + 6 = 9$.",
      "rawLatex": "\\begin{ex}%[2H2V3-4][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 7]\n\tTrong không gian $Oxyz$, mặt đất là mặt phẳng $(Oxy)$, có hai trạm phát sóng trên không: trạm $A$ đặt trên không tại vị trí $A(1; 1; 3)$, trạm $B$ đặt trên không tại vị trí $(10; 13; 6)$. Trên mặt đất người ta cần đặt hai trạm thu tín hiệu $M$ và $N$ sao cho khoảng cách giữa hai trạm thu là cố định: $MN = 5$ và tổng chiều dài dây nối từ trạm $A$ đến $M$ và từ trạm $B$ đến $N$ là ngắn nhất. Khi đó, tổng hoành độ hai điểm $M$ và $N$ bằng bao nhiêu?\n\t\\begin{center}\n\t\t\\begin{tikzpicture}[scale=0.88, line join=round, line cap=round, >=stealth, font=\\footnotesize]\n\t\t\t\\coordinate (P1) at (0,0);\n\t\t\t\\coordinate (P2) at (4.4,0);\n\t\t\t\\coordinate (P3) at (5.7,1.8);\n\t\t\t\\coordinate (P4) at (1.3,1.8);\n\t\t\t\\coordinate (M) at (2.1,0.8);\n\t\t\t\\coordinate (N) at (3.6,0.8);\n\t\t\t\\coordinate (A) at (0.6,2.1);\n\t\t\t\\coordinate (B) at (5.2,3.2);\n\t\t\t\\draw (P1)--(P2)--(P3)--(P4)--cycle;\n\t\t\t\\draw (A)--(M)--(N)--(B);\n\t\t\t\\draw (P1) ++(0.95,0) arc (0:54:0.95);\n\t\t\t\\node at (0.55,0.28) {\\scriptsize $Oxy$};\n\t\t\t\\foreach \\p/\\g in {A/145, B/20, M/-90, N/-90}\n\t\t\t\t\\fill (\\p) circle (1.1pt) node[shift={(\\g:2.6mm)}]{$\\p$};\n\t\t\\end{tikzpicture}\n\t\\end{center}\n\t\\shortans{9}\n\t\\loigiai{\n\t\t\\begin{center}\n\t\t\t\\begin{tikzpicture}[scale=0.88, line join=round, line cap=round, >=stealth, font=\\footnotesize]\n\t\t\t\t\\coordinate (P1) at (0,0);\n\t\t\t\t\\coordinate (P2) at (4.8,0);\n\t\t\t\t\\coordinate (P3) at (6.1,1.8);\n\t\t\t\t\\coordinate (P4) at (1.3,1.8);\n\t\t\t\t\\coordinate (H) at (1.1,0.7);\n\t\t\t\t\\coordinate (K) at (4.7,1.35);\n\t\t\t\t\\coordinate (A) at (1.1,2.35);\n\t\t\t\t\\coordinate (A') at (1.1,-0.95);\n\t\t\t\t\\coordinate (B) at (4.7,3.65);\n\t\t\t\t\\coordinate (M) at (2.103,0.881);\n\t\t\t\t\\coordinate (N) at (3.303,1.098);\n\t\t\t\t\\coordinate (C) at (3.50,3.433);\n\t\t\t\t\\draw (P1)--(P2)--(P3)--(P4)--cycle;\n\t\t\t\t\\draw (A)--(M)--(N)--(B)--(C)--(M) (A)--(H) (B)--(K);\n\t\t\t\t\\draw[dashed] (H)--(A')--(M);\n\t\t\t\t\\draw (H) ++(0,0.22) -- ++(0.22,0.04) -- ++(0,-0.22);\n\t\t\t\t\\draw (K) ++(0,0.22) -- ++(-0.22,-0.04) -- ++(0,-0.22);\n\t\t\t\t\\draw (P1) ++(0.85,0) arc (0:54:0.85);\n\t\t\t\t\\node at (0.48,0.24) {\\scriptsize $Oxy$};\n\t\t\t\t\\foreach \\p/\\g in {A/145, A'/200, H/-35, M/-60, N/-75, K/-55, B/20, C/135}\n\t\t\t\t\t\\fill (\\p) circle (1.1pt) node[shift={(\\g:2.7mm)}]{$\\p$};\n\t\t\t\\end{tikzpicture}\n\t\t\\end{center}\n\t\tGọi $H$, $K$ lần lượt là hình chiếu vuông góc của $A$, $B$ lên mặt phẳng $(Oxy)$.\\\\\n\t\tKhi đó $H(1; 1; 0)$, $K(10; 13; 0) \\Rightarrow \\overrightarrow{HK} = (9; 12; 0) \\Rightarrow HK = 15$.\\\\\n\t\tTổng chiều dài dây nối từ trạm $A$ đến $M$ và từ trạm $B$ đến $N$ là $AM + BN$ ngắn nhất khi $\\overrightarrow{MN}$ và $\\overrightarrow{HK}$ cùng hướng.\\\\\n\t\tSuy ra\n\t\t$$\\overrightarrow{MN} = \\dfrac{5}{15}\\overrightarrow{HK} = \\dfrac{1}{3}\\overrightarrow{HK} = (3; 4; 0).$$\n\t\tGọi $C$ là điểm sao cho $MNBC$ là hình bình hành. Khi đó\n\t\t$$\\overrightarrow{BC} = \\overrightarrow{NM} = (-3; -4; 0) \\Rightarrow C(7; 9; 6).$$\n\t\tVì $AM + BN = AM + MC$ nên để $AM + BN$ ngắn nhất thì $AM + MC$ phải ngắn nhất.\\\\\n\t\tGọi $A'$ là điểm đối xứng của $A$ qua $(Oxy) \\Rightarrow A'(1; 1; -3)$.\\\\\n\t\tKhi đó $(Oxy)$ là mặt phẳng trung trực của $AA'$.\\\\\n\t\tGọi $M = A'C \\cap (Oxy)$. Với mọi điểm $M' \\in (Oxy)$ ta có\n\t\t$$AM' + M'C = A'M' + M'C \\ge A'C.$$\n\t\tDấu ``$=$'' xảy ra khi $M' \\equiv M$. Ta có $\\overrightarrow{A'C} = (6; 8; 9)$.\\\\\n\t\tSuy ra phương trình tham số của đường thẳng $A'C$ là $\\heva{&x = 1 + 6t\\\\ &y = 1 + 8t\\\\ &z = -3 + 9t} \\quad (t \\in \\mathbb{R})$.\\\\\n\t\tVì $M \\in A'C$ nên đặt $M(1 + 6t; 1 + 8t; -3 + 9t)$. Do $M \\in (Oxy)$ nên\n\t\t$$-3 + 9t = 0 \\Rightarrow t = \\dfrac{1}{3} \\Rightarrow M\\left(3; \\dfrac{11}{3}; 0\\right).$$\n\t\tVì $\\overrightarrow{NM} = (-3; -4; 0) \\Rightarrow N\\left(6; \\dfrac{23}{3}; 0\\right)$.\\\\\n\t\tDo đó tổng hoành độ của hai điểm $M$ và $N$ là $3 + 6 = 9$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "26a2ef0dfd",
      "id6": "2H2H3-3",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "3",
      "lessonName": "Bài 8. Biểu thức tọa độ của các phép toán vectơ",
      "level": "H",
      "form": "3",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 7",
      "figures": [],
      "stem": "Trong không gian $Oxyz$, cho tam giác $ABC$ có $A(7; 3; 3)$, $B(1; 2; 4)$, $C(2; 3; 5)$.\n\t\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\\item Tìm tọa độ điểm $H$ là chân đường cao kẻ từ $A$ của tam giác $ABC$.\n\t\t\\item Tính độ dài các cạnh $AB$ và $AC$.\n\t\t\\item Tính góc $A$ của tam giác $ABC$ (làm tròn đến hàng phần trăm của độ).\n\t\\end{enumerate}",
      "options": [],
      "answer": "",
      "solution": "\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\t\\item Ta có $\\overrightarrow{BC} = (1; 1; 1)$. $H$ thuộc đường thẳng $BC$ nên $\\overrightarrow{BH} = t\\overrightarrow{BC}$, suy ra $H(1 + t; 2 + t; 4 + t)$ và $\\overrightarrow{AH} = (t - 6; t - 1; t + 1)$.\n\t\t\t\\begin{align*}\n\t\t\t\tAH \\perp BC\n\t\t\t\t&\\Leftrightarrow \\overrightarrow{AH} \\cdot \\overrightarrow{BC} = 0\\\\\n\t\t\t\t&\\Leftrightarrow (t - 6) + (t - 1) + (t + 1) = 0\\\\\n\t\t\t\t&\\Leftrightarrow t = 2.\n\t\t\t\\end{align*}\n\t\t\tVậy $H(3; 4; 6)$.\n\t\t\t\\item $\\overrightarrow{AB} = (-6; -1; 1)$ nên $AB = \\sqrt{36 + 1 + 1} = \\sqrt{38}$; $\\overrightarrow{AC} = (-5; 0; 2)$ nên $AC = \\sqrt{25 + 0 + 4} = \\sqrt{29}$.\n\t\t\t\\item $\\cos A = \\dfrac{\\overrightarrow{AB} \\cdot \\overrightarrow{AC}}{AB \\cdot AC} = \\dfrac{30 + 0 + 2}{\\sqrt{38} \\cdot \\sqrt{29}} = \\dfrac{32}{\\sqrt{1102}}$.\\\\\n\t\t\tSuy ra $\\widehat{A} \\approx 15{,}43^\\circ$.\n\t\t\\end{enumerate}",
      "rawLatex": "\\begin{ex}%[2H2H3-3][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 7]\n\tTrong không gian $Oxyz$, cho tam giác $ABC$ có $A(7; 3; 3)$, $B(1; 2; 4)$, $C(2; 3; 5)$.\n\t\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\\item Tìm tọa độ điểm $H$ là chân đường cao kẻ từ $A$ của tam giác $ABC$.\n\t\t\\item Tính độ dài các cạnh $AB$ và $AC$.\n\t\t\\item Tính góc $A$ của tam giác $ABC$ (làm tròn đến hàng phần trăm của độ).\n\t\\end{enumerate}\n\t\\loigiai{\n\t\t\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\t\\item Ta có $\\overrightarrow{BC} = (1; 1; 1)$. $H$ thuộc đường thẳng $BC$ nên $\\overrightarrow{BH} = t\\overrightarrow{BC}$, suy ra $H(1 + t; 2 + t; 4 + t)$ và $\\overrightarrow{AH} = (t - 6; t - 1; t + 1)$.\n\t\t\t\\begin{align*}\n\t\t\t\tAH \\perp BC\n\t\t\t\t&\\Leftrightarrow \\overrightarrow{AH} \\cdot \\overrightarrow{BC} = 0\\\\\n\t\t\t\t&\\Leftrightarrow (t - 6) + (t - 1) + (t + 1) = 0\\\\\n\t\t\t\t&\\Leftrightarrow t = 2.\n\t\t\t\\end{align*}\n\t\t\tVậy $H(3; 4; 6)$.\n\t\t\t\\item $\\overrightarrow{AB} = (-6; -1; 1)$ nên $AB = \\sqrt{36 + 1 + 1} = \\sqrt{38}$; $\\overrightarrow{AC} = (-5; 0; 2)$ nên $AC = \\sqrt{25 + 0 + 4} = \\sqrt{29}$.\n\t\t\t\\item $\\cos A = \\dfrac{\\overrightarrow{AB} \\cdot \\overrightarrow{AC}}{AB \\cdot AC} = \\dfrac{30 + 0 + 2}{\\sqrt{38} \\cdot \\sqrt{29}} = \\dfrac{32}{\\sqrt{1102}}$.\\\\\n\t\t\tSuy ra $\\widehat{A} \\approx 15{,}43^\\circ$.\n\t\t\\end{enumerate}\n\t}\n\\end{ex}"
    },
    {
      "uid": "508635d4f4",
      "id6": "2H2H3-4",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "3",
      "lessonName": "Bài 8. Biểu thức tọa độ của các phép toán vectơ",
      "level": "H",
      "form": "4",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 7",
      "figures": [],
      "stem": "Trong không gian $Oxyz$ với mặt phẳng $(Oxy)$ là mặt đất, trục $Oz$ hướng thẳng lên trên (đơn vị: mét), một viên đạn được bắn ra từ vị trí $A(7; 2; 5)$ và chuyển động thẳng với vectơ vận tốc không đổi $\\overrightarrow{v} = (1; 2; 6)$ (mét/giây).\n\t\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\\item Tìm tọa độ vị trí của viên đạn sau $1$ giây.\n\t\t\\item Giả sử sau $3$ giây viên đạn ở vị trí $B(x; y; z)$. Tính $x + y + z$.\n\t\t\\item Sau bao nhiêu giây thì viên đạn ở độ cao $47\\text{ m}$ so với mặt đất? Tính quãng đường viên đạn đã bay đến lúc đó (làm tròn đến hàng phần trăm).\n\t\\end{enumerate}",
      "options": [],
      "answer": "",
      "solution": "\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\t\\item Sau $1$ giây viên đạn ở vị trí $A_1$ với $\\overrightarrow{AA_1} = \\overrightarrow{v}$, suy ra $A_1(8; 4; 11)$.\n\t\t\t\\item Ta có $\\overrightarrow{AB} = 3\\overrightarrow{v} = (3; 6; 18)$ nên $x = 10$, $y = 8$, $z = 23$, tức $B(10; 8; 23)$.\\\\\n\t\t\tVậy $x + y + z = 41$.\n\t\t\t\\item Sau $t$ giây viên đạn ở vị trí $(7 + t; 2 + 2t; 5 + 6t)$; độ cao so với mặt đất là $5 + 6t$.\\\\\n\t\t\t$5 + 6t = 47 \\Leftrightarrow t = 7$; khi đó viên đạn ở $(14; 16; 47)$.\\\\\n\t\t\tQuãng đường đã bay là $7\\left|\\overrightarrow{v}\\right| = 7\\sqrt{1 + 4 + 36} = 7\\sqrt{41} \\approx 44{,}82\\text{ (m)}$.\n\t\t\\end{enumerate}",
      "rawLatex": "\\begin{ex}%[2H2H3-4][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 7]\n\tTrong không gian $Oxyz$ với mặt phẳng $(Oxy)$ là mặt đất, trục $Oz$ hướng thẳng lên trên (đơn vị: mét), một viên đạn được bắn ra từ vị trí $A(7; 2; 5)$ và chuyển động thẳng với vectơ vận tốc không đổi $\\overrightarrow{v} = (1; 2; 6)$ (mét/giây).\n\t\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\\item Tìm tọa độ vị trí của viên đạn sau $1$ giây.\n\t\t\\item Giả sử sau $3$ giây viên đạn ở vị trí $B(x; y; z)$. Tính $x + y + z$.\n\t\t\\item Sau bao nhiêu giây thì viên đạn ở độ cao $47\\text{ m}$ so với mặt đất? Tính quãng đường viên đạn đã bay đến lúc đó (làm tròn đến hàng phần trăm).\n\t\\end{enumerate}\n\t\\loigiai{\n\t\t\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\t\\item Sau $1$ giây viên đạn ở vị trí $A_1$ với $\\overrightarrow{AA_1} = \\overrightarrow{v}$, suy ra $A_1(8; 4; 11)$.\n\t\t\t\\item Ta có $\\overrightarrow{AB} = 3\\overrightarrow{v} = (3; 6; 18)$ nên $x = 10$, $y = 8$, $z = 23$, tức $B(10; 8; 23)$.\\\\\n\t\t\tVậy $x + y + z = 41$.\n\t\t\t\\item Sau $t$ giây viên đạn ở vị trí $(7 + t; 2 + 2t; 5 + 6t)$; độ cao so với mặt đất là $5 + 6t$.\\\\\n\t\t\t$5 + 6t = 47 \\Leftrightarrow t = 7$; khi đó viên đạn ở $(14; 16; 47)$.\\\\\n\t\t\tQuãng đường đã bay là $7\\left|\\overrightarrow{v}\\right| = 7\\sqrt{1 + 4 + 36} = 7\\sqrt{41} \\approx 44{,}82\\text{ (m)}$.\n\t\t\\end{enumerate}\n\t}\n\\end{ex}"
    },
    {
      "uid": "8f6dd196e8",
      "id6": "2H2N3-3",
      "chapter": "2H2",
      "chapterName": "Chương II",
      "lesson": "3",
      "lessonName": "Bài 8. Biểu thức tọa độ của các phép toán vectơ",
      "level": "N",
      "form": "3",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 7",
      "figures": [],
      "stem": "Trong không gian $Oxyz$, cho ba vectơ $\\overrightarrow{a} = (3; 0; 4)$, $\\overrightarrow{b} = (2; 7; 7)$ và $\\overrightarrow{c} = (2; 7; 2)$.\n\t\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\\item Tìm tọa độ của các vectơ $\\overrightarrow{a} - \\overrightarrow{b} + \\overrightarrow{c}$ và $2\\overrightarrow{a} + 3\\overrightarrow{b} - 4\\overrightarrow{c}$.\n\t\t\\item Tính các tích vô hướng $(-\\overrightarrow{a}) \\cdot \\overrightarrow{b}$ và $(3\\overrightarrow{a}) \\cdot \\overrightarrow{c}$.\n\t\t\\item Tính côsin của các góc $\\left(\\overrightarrow{a}, \\overrightarrow{b}\\right)$ và $\\left(\\overrightarrow{a}, \\overrightarrow{c}\\right)$.\n\t\\end{enumerate}",
      "options": [],
      "answer": "",
      "solution": "\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\t\\item $\\overrightarrow{a} - \\overrightarrow{b} + \\overrightarrow{c} = (3 - 2 + 2; 0 - 7 + 7; 4 - 7 + 2) = (3; 0; -1)$.\\\\\n\t\t\t$2\\overrightarrow{a} = (6; 0; 8)$, $3\\overrightarrow{b} = (6; 21; 21)$, $4\\overrightarrow{c} = (8; 28; 8)$.\n\t\t\t$$2\\overrightarrow{a} + 3\\overrightarrow{b} - 4\\overrightarrow{c} = (6 + 6 - 8; 0 + 21 - 28; 8 + 21 - 8) = (4; -7; 21).$$\n\t\t\t\\item $-\\overrightarrow{a} = (-3; 0; -4)$ nên $(-\\overrightarrow{a}) \\cdot \\overrightarrow{b} = (-3) \\cdot 2 + 0 \\cdot 7 + (-4) \\cdot 7 = -34$.\\\\\n\t\t\t$3\\overrightarrow{a} = (9; 0; 12)$ nên $(3\\overrightarrow{a}) \\cdot \\overrightarrow{c} = 9 \\cdot 2 + 0 \\cdot 7 + 12 \\cdot 2 = 42$.\n\t\t\t\\item $\\left|\\overrightarrow{a}\\right| = \\sqrt{3^2 + 0^2 + 4^2} = 5$, $\\left|\\overrightarrow{b}\\right| = \\sqrt{2^2 + 7^2 + 7^2} = \\sqrt{102}$, $\\left|\\overrightarrow{c}\\right| = \\sqrt{2^2 + 7^2 + 2^2} = \\sqrt{57}$.\\\\\n\t\t\t$\\overrightarrow{a} \\cdot \\overrightarrow{b} = 3 \\cdot 2 + 0 \\cdot 7 + 4 \\cdot 7 = 34$ nên $\\cos\\left(\\overrightarrow{a}, \\overrightarrow{b}\\right) = \\dfrac{34}{5\\sqrt{102}} = \\dfrac{\\sqrt{102}}{15}$.\\\\\n\t\t\t$\\overrightarrow{a} \\cdot \\overrightarrow{c} = 3 \\cdot 2 + 0 \\cdot 7 + 4 \\cdot 2 = 14$ nên $\\cos\\left(\\overrightarrow{a}, \\overrightarrow{c}\\right) = \\dfrac{14}{5\\sqrt{57}}$.\n\t\t\\end{enumerate}",
      "rawLatex": "\\begin{ex}%[2H2N3-3][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 7]\n\tTrong không gian $Oxyz$, cho ba vectơ $\\overrightarrow{a} = (3; 0; 4)$, $\\overrightarrow{b} = (2; 7; 7)$ và $\\overrightarrow{c} = (2; 7; 2)$.\n\t\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\\item Tìm tọa độ của các vectơ $\\overrightarrow{a} - \\overrightarrow{b} + \\overrightarrow{c}$ và $2\\overrightarrow{a} + 3\\overrightarrow{b} - 4\\overrightarrow{c}$.\n\t\t\\item Tính các tích vô hướng $(-\\overrightarrow{a}) \\cdot \\overrightarrow{b}$ và $(3\\overrightarrow{a}) \\cdot \\overrightarrow{c}$.\n\t\t\\item Tính côsin của các góc $\\left(\\overrightarrow{a}, \\overrightarrow{b}\\right)$ và $\\left(\\overrightarrow{a}, \\overrightarrow{c}\\right)$.\n\t\\end{enumerate}\n\t\\loigiai{\n\t\t\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\t\\item $\\overrightarrow{a} - \\overrightarrow{b} + \\overrightarrow{c} = (3 - 2 + 2; 0 - 7 + 7; 4 - 7 + 2) = (3; 0; -1)$.\\\\\n\t\t\t$2\\overrightarrow{a} = (6; 0; 8)$, $3\\overrightarrow{b} = (6; 21; 21)$, $4\\overrightarrow{c} = (8; 28; 8)$.\n\t\t\t$$2\\overrightarrow{a} + 3\\overrightarrow{b} - 4\\overrightarrow{c} = (6 + 6 - 8; 0 + 21 - 28; 8 + 21 - 8) = (4; -7; 21).$$\n\t\t\t\\item $-\\overrightarrow{a} = (-3; 0; -4)$ nên $(-\\overrightarrow{a}) \\cdot \\overrightarrow{b} = (-3) \\cdot 2 + 0 \\cdot 7 + (-4) \\cdot 7 = -34$.\\\\\n\t\t\t$3\\overrightarrow{a} = (9; 0; 12)$ nên $(3\\overrightarrow{a}) \\cdot \\overrightarrow{c} = 9 \\cdot 2 + 0 \\cdot 7 + 12 \\cdot 2 = 42$.\n\t\t\t\\item $\\left|\\overrightarrow{a}\\right| = \\sqrt{3^2 + 0^2 + 4^2} = 5$, $\\left|\\overrightarrow{b}\\right| = \\sqrt{2^2 + 7^2 + 7^2} = \\sqrt{102}$, $\\left|\\overrightarrow{c}\\right| = \\sqrt{2^2 + 7^2 + 2^2} = \\sqrt{57}$.\\\\\n\t\t\t$\\overrightarrow{a} \\cdot \\overrightarrow{b} = 3 \\cdot 2 + 0 \\cdot 7 + 4 \\cdot 7 = 34$ nên $\\cos\\left(\\overrightarrow{a}, \\overrightarrow{b}\\right) = \\dfrac{34}{5\\sqrt{102}} = \\dfrac{\\sqrt{102}}{15}$.\\\\\n\t\t\t$\\overrightarrow{a} \\cdot \\overrightarrow{c} = 3 \\cdot 2 + 0 \\cdot 7 + 4 \\cdot 2 = 14$ nên $\\cos\\left(\\overrightarrow{a}, \\overrightarrow{c}\\right) = \\dfrac{14}{5\\sqrt{57}}$.\n\t\t\\end{enumerate}\n\t}\n\\end{ex}"
    },
    {
      "uid": "1ddc8e9c5c",
      "id6": "2D3N1-1",
      "chapter": "2D3",
      "chapterName": "Chương III",
      "lesson": "1",
      "lessonName": "Bài 9. Khoảng biến thiên và khoảng tứ phân vị",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 8",
      "figures": [],
      "stem": "Phát biểu nào sau đây là \\textbf{sai}?",
      "options": [
        {
          "label": "A",
          "text": "Khoảng tứ phân vị càng lớn thì mẫu số liệu càng phân tán.",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "Khoảng tứ phân vị không phụ thuộc vào các giá trị bất thường.",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "Khoảng biến thiên càng bé thì độ phân tán càng bé.",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "Khoảng biến thiên không phụ thuộc vào các giá trị bất thường.",
          "isTrue": true
        }
      ],
      "answer": "D",
      "solution": "Nếu mẫu số liệu chứa giá trị bất thường, quá cao hoặc quá thấp thì khoảng biến thiên sẽ thay đổi nhiều. Do đó khoảng biến thiên phụ thuộc vào các giá trị bất thường.",
      "rawLatex": "\\begin{ex}%[2D3N1-1][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 8]\n\tPhát biểu nào sau đây là \\textbf{sai}?\n\t\\choice\n\t{Khoảng tứ phân vị càng lớn thì mẫu số liệu càng phân tán.}\n\t{Khoảng tứ phân vị không phụ thuộc vào các giá trị bất thường.}\n\t{Khoảng biến thiên càng bé thì độ phân tán càng bé.}\n\t{\\True Khoảng biến thiên không phụ thuộc vào các giá trị bất thường.}\n\t\\loigiai{\n\t\tNếu mẫu số liệu chứa giá trị bất thường, quá cao hoặc quá thấp thì khoảng biến thiên sẽ thay đổi nhiều. Do đó khoảng biến thiên phụ thuộc vào các giá trị bất thường.\n\t}\n\\end{ex}"
    },
    {
      "uid": "7baef7dda6",
      "id6": "2D3N1-1",
      "chapter": "2D3",
      "chapterName": "Chương III",
      "lesson": "1",
      "lessonName": "Bài 9. Khoảng biến thiên và khoảng tứ phân vị",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 8",
      "figures": [],
      "stem": "Khảo sát thời gian tập thể dục của một số học sinh khối 11 thu được mẫu số liệu ghép nhóm sau:\n\t\n\t\t\\renewcommand{\\arraystretch}{1.25}\n\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tThời gian & $[0; 20)$ & $[20; 40)$ & $[40; 60)$ & $[60; 80)$ & $[80; 100)$ \\\\\n\t\t\t\\hline\n\t\t\tSố học sinh & $5$ & $9$ & $12$ & $10$ & $6$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\n\tTìm khoảng biến thiên của mẫu số liệu ghép nhóm trên.",
      "options": [
        {
          "label": "A",
          "text": "$80$.",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$60$.",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$100$.",
          "isTrue": true
        },
        {
          "label": "D",
          "text": "$12$.",
          "isTrue": false
        }
      ],
      "answer": "C",
      "solution": "Xác định $u_1 = 0$ là giá trị đầu mút trái của nhóm đầu tiên và $u_{k+1} = 100$ là giá trị đầu mút phải của nhóm cuối cùng có chứa dữ liệu. Suy ra $R = u_{k+1} - u_1 = 100 - 0 = 100$.",
      "rawLatex": "\\begin{ex}%[2D3N1-1][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 8]\n\tKhảo sát thời gian tập thể dục của một số học sinh khối 11 thu được mẫu số liệu ghép nhóm sau:\n\t\\begin{center}\n\t\t\\renewcommand{\\arraystretch}{1.25}\n\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tThời gian & $[0; 20)$ & $[20; 40)$ & $[40; 60)$ & $[60; 80)$ & $[80; 100)$ \\\\\n\t\t\t\\hline\n\t\t\tSố học sinh & $5$ & $9$ & $12$ & $10$ & $6$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\\end{center}\n\tTìm khoảng biến thiên của mẫu số liệu ghép nhóm trên.\n\t\\choice\n\t{$80$.}\n\t{$60$.}\n\t{\\True $100$.}\n\t{$12$.}\n\t\\loigiai{\n\t\tXác định $u_1 = 0$ là giá trị đầu mút trái của nhóm đầu tiên và $u_{k+1} = 100$ là giá trị đầu mút phải của nhóm cuối cùng có chứa dữ liệu. Suy ra $R = u_{k+1} - u_1 = 100 - 0 = 100$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "c66c732626",
      "id6": "2D3N1-1",
      "chapter": "2D3",
      "chapterName": "Chương III",
      "lesson": "1",
      "lessonName": "Bài 9. Khoảng biến thiên và khoảng tứ phân vị",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 8",
      "figures": [],
      "stem": "Thời gian hoàn thành bài kiểm tra môn Toán của các bạn trong lớp 12C được cho trong bảng sau:\n\t\n\t\t\\renewcommand{\\arraystretch}{1.25}\n\t\t\\begin{tabular}{|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tThời gian (phút) & $[25; 30)$ & $[30; 35)$ & $[35; 40)$ & $[40; 45)$ \\\\\n\t\t\t\\hline\n\t\t\tSố học sinh & $8$ & $16$ & $12$ & $2$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\n\tTìm khoảng biến thiên của mẫu số liệu ghép nhóm trên.",
      "options": [
        {
          "label": "A",
          "text": "$24$.",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$15$.",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$2$.",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$20$.",
          "isTrue": true
        }
      ],
      "answer": "D",
      "solution": "Xác định $u_1 = 25$ là giá trị đầu mút trái của nhóm đầu tiên và $u_{k+1} = 45$ là giá trị đầu mút phải của nhóm cuối cùng có chứa dữ liệu. Suy ra $R = u_{k+1} - u_1 = 45 - 25 = 20$.",
      "rawLatex": "\\begin{ex}%[2D3N1-1][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 8]\n\tThời gian hoàn thành bài kiểm tra môn Toán của các bạn trong lớp 12C được cho trong bảng sau:\n\t\\begin{center}\n\t\t\\renewcommand{\\arraystretch}{1.25}\n\t\t\\begin{tabular}{|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tThời gian (phút) & $[25; 30)$ & $[30; 35)$ & $[35; 40)$ & $[40; 45)$ \\\\\n\t\t\t\\hline\n\t\t\tSố học sinh & $8$ & $16$ & $12$ & $2$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\\end{center}\n\tTìm khoảng biến thiên của mẫu số liệu ghép nhóm trên.\n\t\\choice\n\t{$24$.}\n\t{$15$.}\n\t{$2$.}\n\t{\\True $20$.}\n\t\\loigiai{\n\t\tXác định $u_1 = 25$ là giá trị đầu mút trái của nhóm đầu tiên và $u_{k+1} = 45$ là giá trị đầu mút phải của nhóm cuối cùng có chứa dữ liệu. Suy ra $R = u_{k+1} - u_1 = 45 - 25 = 20$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "120df26c20",
      "id6": "2D3N1-1",
      "chapter": "2D3",
      "chapterName": "Chương III",
      "lesson": "1",
      "lessonName": "Bài 9. Khoảng biến thiên và khoảng tứ phân vị",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 8",
      "figures": [],
      "stem": "Cho mẫu số liệu ghép nhóm có nhóm thứ nhất là $[a_1; a_2)$, nhóm cuối cùng là $[a_k; a_{k+1})$. Giá trị trung bình của mẫu số liệu trên là $\\overline{x}$. Khoảng biến thiên của mẫu số liệu đã cho là",
      "options": [
        {
          "label": "A",
          "text": "$a_k - a_2$.",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$a_{k+1} - a_2$.",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$a_{k+1} - a_1$.",
          "isTrue": true
        },
        {
          "label": "D",
          "text": "$a_{k+1} + a_1 - \\overline{x}$.",
          "isTrue": false
        }
      ],
      "answer": "C",
      "solution": "Khoảng biến thiên của mẫu số liệu đã cho là $R = a_{k+1} - a_1$.",
      "rawLatex": "\\begin{ex}%[2D3N1-1][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 8]\n\tCho mẫu số liệu ghép nhóm có nhóm thứ nhất là $[a_1; a_2)$, nhóm cuối cùng là $[a_k; a_{k+1})$. Giá trị trung bình của mẫu số liệu trên là $\\overline{x}$. Khoảng biến thiên của mẫu số liệu đã cho là\n\t\\choice\n\t{$a_k - a_2$.}\n\t{$a_{k+1} - a_2$.}\n\t{\\True $a_{k+1} - a_1$.}\n\t{$a_{k+1} + a_1 - \\overline{x}$.}\n\t\\loigiai{\n\t\tKhoảng biến thiên của mẫu số liệu đã cho là $R = a_{k+1} - a_1$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "8e5074bd61",
      "id6": "2D3N1-2",
      "chapter": "2D3",
      "chapterName": "Chương III",
      "lesson": "1",
      "lessonName": "Bài 9. Khoảng biến thiên và khoảng tứ phân vị",
      "level": "N",
      "form": "2",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 8",
      "figures": [],
      "stem": "Khi thống kê điểm kiểm tra học kì 1 môn Toán khối 12 ở một trường phổ thông, người ta tổng hợp kết quả bằng một mẫu số liệu ghép nhóm. Mẫu số liệu ghép nhóm đó có tứ phân vị thứ nhất, tứ phân vị thứ hai, tứ phân vị thứ ba lần lượt là $4{,}0$; $5{,}5$ và $7{,}0$. Khoảng tứ phân vị của mẫu số liệu ghép nhóm đó bằng bao nhiêu?",
      "options": [
        {
          "label": "A",
          "text": "$5{,}5$.",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$7$.",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$2{,}5$.",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$3$.",
          "isTrue": true
        }
      ],
      "answer": "D",
      "solution": "Khoảng tứ phân vị của mẫu số liệu ghép nhóm là $\\Delta_Q = Q_3 - Q_1 = 7{,}0 - 4{,}0 = 3$.",
      "rawLatex": "\\begin{ex}%[2D3N1-2][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 8]\n\tKhi thống kê điểm kiểm tra học kì 1 môn Toán khối 12 ở một trường phổ thông, người ta tổng hợp kết quả bằng một mẫu số liệu ghép nhóm. Mẫu số liệu ghép nhóm đó có tứ phân vị thứ nhất, tứ phân vị thứ hai, tứ phân vị thứ ba lần lượt là $4{,}0$; $5{,}5$ và $7{,}0$. Khoảng tứ phân vị của mẫu số liệu ghép nhóm đó bằng bao nhiêu?\n\t\\choice\n\t{$5{,}5$.}\n\t{$7$.}\n\t{$2{,}5$.}\n\t{\\True $3$.}\n\t\\loigiai{\n\t\tKhoảng tứ phân vị của mẫu số liệu ghép nhóm là $\\Delta_Q = Q_3 - Q_1 = 7{,}0 - 4{,}0 = 3$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "8190051b5e",
      "id6": "2D3N1-2",
      "chapter": "2D3",
      "chapterName": "Chương III",
      "lesson": "1",
      "lessonName": "Bài 9. Khoảng biến thiên và khoảng tứ phân vị",
      "level": "N",
      "form": "2",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 8",
      "figures": [],
      "stem": "Một mẫu số liệu ghép nhóm có tứ phân vị là $Q_1 = 4$, $Q_2 = 6$, $Q_3 = 9$. Khoảng tứ phân vị của mẫu số liệu ghép nhóm đó bằng",
      "options": [
        {
          "label": "A",
          "text": "$5$.",
          "isTrue": true
        },
        {
          "label": "B",
          "text": "$2$.",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$7$.",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$13$.",
          "isTrue": false
        }
      ],
      "answer": "A",
      "solution": "Khoảng tứ phân vị của mẫu số liệu ghép nhóm là $\\Delta_Q = Q_3 - Q_1 = 9 - 4 = 5$.",
      "rawLatex": "\\begin{ex}%[2D3N1-2][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 8]\n\tMột mẫu số liệu ghép nhóm có tứ phân vị là $Q_1 = 4$, $Q_2 = 6$, $Q_3 = 9$. Khoảng tứ phân vị của mẫu số liệu ghép nhóm đó bằng\n\t\\choice\n\t{\\True $5$.}\n\t{$2$.}\n\t{$7$.}\n\t{$13$.}\n\t\\loigiai{\n\t\tKhoảng tứ phân vị của mẫu số liệu ghép nhóm là $\\Delta_Q = Q_3 - Q_1 = 9 - 4 = 5$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "b31e4317d1",
      "id6": "2D3H1-2",
      "chapter": "2D3",
      "chapterName": "Chương III",
      "lesson": "1",
      "lessonName": "Bài 9. Khoảng biến thiên và khoảng tứ phân vị",
      "level": "H",
      "form": "2",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 8",
      "figures": [],
      "stem": "Thời gian (phút) hoàn thành một bài tập của $40$ học sinh được cho trong bảng sau:\n\t\n\t\t\\renewcommand{\\arraystretch}{1.25}\n\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tThời gian (phút) & $[8; 9)$ & $[9; 10)$ & $[10; 11)$ & $[11; 12)$ & $[12; 13)$ \\\\\n\t\t\t\\hline\n\t\t\tSố học sinh & $3$ & $7$ & $15$ & $11$ & $4$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\n\tGiá trị nào sau đây xấp xỉ mức thời gian mà khoảng $75\\%$ số học sinh hoàn thành bài tập trong thời gian không vượt quá mức đó?",
      "options": [
        {
          "label": "A",
          "text": "$11{,}45$ phút.",
          "isTrue": true
        },
        {
          "label": "B",
          "text": "$10$ phút.",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$1{,}45$ phút.",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$12{,}5$ phút.",
          "isTrue": false
        }
      ],
      "answer": "A",
      "solution": "Mức thời gian cần tìm là tứ phân vị thứ ba $Q_3$ của mẫu số liệu.\\\\\n\t\tCỡ mẫu $n = 40$, $\\dfrac{3n}{4} = 30$. Nhóm chứa $Q_3$ là nhóm $[11; 12)$ (vì tần số tích lũy đến nhóm trước là $25 < 30$ và đến nhóm này là $36 \\ge 30$), nên\n\t\t$$Q_3 = 11 + \\dfrac{30 - 25}{11} \\cdot 1 = \\dfrac{126}{11} \\approx 11{,}45.$$\n\t\tVậy khoảng $75\\%$ số học sinh hoàn thành bài tập trong không quá khoảng $11{,}45$ phút. ($10$ phút là $Q_1$, còn $1{,}45$ là khoảng tứ phân vị.)",
      "rawLatex": "\\begin{ex}%[2D3H1-2][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 8]\n\tThời gian (phút) hoàn thành một bài tập của $40$ học sinh được cho trong bảng sau:\n\t\\begin{center}\n\t\t\\renewcommand{\\arraystretch}{1.25}\n\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tThời gian (phút) & $[8; 9)$ & $[9; 10)$ & $[10; 11)$ & $[11; 12)$ & $[12; 13)$ \\\\\n\t\t\t\\hline\n\t\t\tSố học sinh & $3$ & $7$ & $15$ & $11$ & $4$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\\end{center}\n\tGiá trị nào sau đây xấp xỉ mức thời gian mà khoảng $75\\%$ số học sinh hoàn thành bài tập trong thời gian không vượt quá mức đó?\n\t\\choice\n\t{\\True $11{,}45$ phút.}\n\t{$10$ phút.}\n\t{$1{,}45$ phút.}\n\t{$12{,}5$ phút.}\n\t\\loigiai{\n\t\tMức thời gian cần tìm là tứ phân vị thứ ba $Q_3$ của mẫu số liệu.\\\\\n\t\tCỡ mẫu $n = 40$, $\\dfrac{3n}{4} = 30$. Nhóm chứa $Q_3$ là nhóm $[11; 12)$ (vì tần số tích lũy đến nhóm trước là $25 < 30$ và đến nhóm này là $36 \\ge 30$), nên\n\t\t$$Q_3 = 11 + \\dfrac{30 - 25}{11} \\cdot 1 = \\dfrac{126}{11} \\approx 11{,}45.$$\n\t\tVậy khoảng $75\\%$ số học sinh hoàn thành bài tập trong không quá khoảng $11{,}45$ phút. ($10$ phút là $Q_1$, còn $1{,}45$ là khoảng tứ phân vị.)\n\t}\n\\end{ex}"
    },
    {
      "uid": "84f095142a",
      "id6": "2D3H1-2",
      "chapter": "2D3",
      "chapterName": "Chương III",
      "lesson": "1",
      "lessonName": "Bài 9. Khoảng biến thiên và khoảng tứ phân vị",
      "level": "H",
      "form": "2",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 8",
      "figures": [],
      "stem": "Cân nặng (kg) của $48$ học sinh khối 12 được ghi lại như sau:\n\t\n\t\t\\renewcommand{\\arraystretch}{1.25}\n\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tCân nặng (kg) & $[40; 45)$ & $[45; 50)$ & $[50; 55)$ & $[55; 60)$ & $[60; 65)$ \\\\\n\t\t\t\\hline\n\t\t\tSố học sinh & $5$ & $12$ & $16$ & $10$ & $5$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\n\tGọi $R$ và $\\Delta_Q$ lần lượt là khoảng biến thiên và khoảng tứ phân vị của mẫu số liệu ghép nhóm trên. Giá trị của $R - \\Delta_Q$ xấp xỉ bằng (làm tròn đến hàng phần trăm)",
      "options": [
        {
          "label": "A",
          "text": "$8{,}58$.",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$15{,}5$.",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$16{,}42$.",
          "isTrue": true
        },
        {
          "label": "D",
          "text": "$17{,}08$.",
          "isTrue": false
        }
      ],
      "answer": "C",
      "solution": "Khoảng biến thiên $R = 65 - 40 = 25$.\\\\\n\t\tCỡ mẫu $n = 48$, $\\dfrac{n}{4} = 12$, $\\dfrac{3n}{4} = 36$.\\\\\n\t\tNhóm chứa $Q_1$ là nhóm $[45; 50)$ (vì tần số tích lũy đến nhóm trước là $5 < 12$ và đến nhóm này là $17 \\ge 12$), nên\n\t\t$$Q_1 = 45 + \\dfrac{12 - 5}{12} \\cdot 5 = \\dfrac{575}{12} \\approx 47{,}92.$$\n\t\tNhóm chứa $Q_3$ là nhóm $[55; 60)$ (vì tần số tích lũy đến nhóm trước là $33 < 36$ và đến nhóm này là $43 \\ge 36$), nên\n\t\t$$Q_3 = 55 + \\dfrac{36 - 33}{10} \\cdot 5 = 56{,}5.$$\n\t\tSuy ra $\\Delta_Q = Q_3 - Q_1 \\approx 8{,}58$.\\\\\n\t\tVậy $R - \\Delta_Q \\approx 16{,}42$.",
      "rawLatex": "\\begin{ex}%[2D3H1-2][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 8]\n\tCân nặng (kg) của $48$ học sinh khối 12 được ghi lại như sau:\n\t\\begin{center}\n\t\t\\renewcommand{\\arraystretch}{1.25}\n\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tCân nặng (kg) & $[40; 45)$ & $[45; 50)$ & $[50; 55)$ & $[55; 60)$ & $[60; 65)$ \\\\\n\t\t\t\\hline\n\t\t\tSố học sinh & $5$ & $12$ & $16$ & $10$ & $5$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\\end{center}\n\tGọi $R$ và $\\Delta_Q$ lần lượt là khoảng biến thiên và khoảng tứ phân vị của mẫu số liệu ghép nhóm trên. Giá trị của $R - \\Delta_Q$ xấp xỉ bằng (làm tròn đến hàng phần trăm)\n\t\\choice\n\t{$8{,}58$.}\n\t{$15{,}5$.}\n\t{\\True $16{,}42$.}\n\t{$17{,}08$.}\n\t\\loigiai{\n\t\tKhoảng biến thiên $R = 65 - 40 = 25$.\\\\\n\t\tCỡ mẫu $n = 48$, $\\dfrac{n}{4} = 12$, $\\dfrac{3n}{4} = 36$.\\\\\n\t\tNhóm chứa $Q_1$ là nhóm $[45; 50)$ (vì tần số tích lũy đến nhóm trước là $5 < 12$ và đến nhóm này là $17 \\ge 12$), nên\n\t\t$$Q_1 = 45 + \\dfrac{12 - 5}{12} \\cdot 5 = \\dfrac{575}{12} \\approx 47{,}92.$$\n\t\tNhóm chứa $Q_3$ là nhóm $[55; 60)$ (vì tần số tích lũy đến nhóm trước là $33 < 36$ và đến nhóm này là $43 \\ge 36$), nên\n\t\t$$Q_3 = 55 + \\dfrac{36 - 33}{10} \\cdot 5 = 56{,}5.$$\n\t\tSuy ra $\\Delta_Q = Q_3 - Q_1 \\approx 8{,}58$.\\\\\n\t\tVậy $R - \\Delta_Q \\approx 16{,}42$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "f20f366962",
      "id6": "2D3H1-2",
      "chapter": "2D3",
      "chapterName": "Chương III",
      "lesson": "1",
      "lessonName": "Bài 9. Khoảng biến thiên và khoảng tứ phân vị",
      "level": "H",
      "form": "2",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 8",
      "figures": [],
      "stem": "Thời gian (phút) mà nhân viên hai bộ phận A và B dùng để di chuyển đến công ty mỗi ngày được thống kê như sau:\\\\\n\tBộ phận A:\n\t\n\t\t\\small\n\t\t\\setlength{\\tabcolsep}{4.5pt}\n\t\t\\renewcommand{\\arraystretch}{1.25}\n\t\t\\begin{tabular}{|c|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tThời gian (phút) & $[10; 20)$ & $[20; 30)$ & $[30; 40)$ & $[40; 50)$ & $[50; 60)$ & $[60; 70)$ \\\\\n\t\t\t\\hline\n\t\t\tSố nhân viên & $2$ & $6$ & $14$ & $13$ & $4$ & $1$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\n\tBộ phận B:\n\t\n\t\t\\small\n\t\t\\setlength{\\tabcolsep}{5pt}\n\t\t\\renewcommand{\\arraystretch}{1.25}\n\t\t\\begin{tabular}{|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tThời gian (phút) & $[20; 30)$ & $[30; 40)$ & $[40; 50)$ & $[50; 60)$ \\\\\n\t\t\t\\hline\n\t\t\tSố nhân viên & $8$ & $12$ & $12$ & $8$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\n\tKhẳng định nào sau đây đúng?",
      "options": [
        {
          "label": "A",
          "text": "Khoảng biến thiên và khoảng tứ phân vị của A đều lớn hơn của B.",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "Khoảng biến thiên và khoảng tứ phân vị của A đều nhỏ hơn của B.",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "Khoảng biến thiên của A nhỏ hơn của B nhưng khoảng tứ phân vị của A lớn hơn của B.",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "Khoảng biến thiên của A lớn hơn của B nhưng khoảng tứ phân vị của A nhỏ hơn của B.",
          "isTrue": true
        }
      ],
      "answer": "D",
      "solution": "Ta có $R_A = 70 - 10 = 60$, $R_B = 60 - 20 = 40$ nên $R_A > R_B$.\\\\\n\t\t\\textit{Bộ phận A:} Cỡ mẫu $n = 40$, $\\dfrac{n}{4} = 10$, $\\dfrac{3n}{4} = 30$.\\\\\n\t\tNhóm chứa $Q_1$ là nhóm $[30; 40)$ (vì tần số tích lũy đến nhóm trước là $8 < 10$ và đến nhóm này là $22 \\ge 10$), nên\n\t\t$$Q_1 = 30 + \\dfrac{10 - 8}{14} \\cdot 10 = \\dfrac{220}{7} \\approx 31{,}43.$$\n\t\tNhóm chứa $Q_3$ là nhóm $[40; 50)$ (vì tần số tích lũy đến nhóm trước là $22 < 30$ và đến nhóm này là $35 \\ge 30$), nên\n\t\t$$Q_3 = 40 + \\dfrac{30 - 22}{13} \\cdot 10 = \\dfrac{600}{13} \\approx 46{,}15.$$\n\t\tSuy ra $\\Delta_Q^A \\approx 14{,}73$.\\\\\n\t\t\\textit{Bộ phận B:} Cỡ mẫu $n = 40$, $\\dfrac{n}{4} = 10$, $\\dfrac{3n}{4} = 30$.\\\\\n\t\tNhóm chứa $Q_1$ là nhóm $[30; 40)$ (vì tần số tích lũy đến nhóm trước là $8 < 10$ và đến nhóm này là $20 \\ge 10$), nên\n\t\t$$Q_1 = 30 + \\dfrac{10 - 8}{12} \\cdot 10 = \\dfrac{95}{3} \\approx 31{,}67.$$\n\t\tNhóm chứa $Q_3$ là nhóm $[40; 50)$ (vì tần số tích lũy đến nhóm trước là $20 < 30$ và đến nhóm này là $32 \\ge 30$), nên\n\t\t$$Q_3 = 40 + \\dfrac{30 - 20}{12} \\cdot 10 = \\dfrac{145}{3} \\approx 48{,}33.$$\n\t\tSuy ra $\\Delta_Q^B \\approx 16{,}67$.\\\\\n\t\tVậy $R_A > R_B$ nhưng $\\Delta_Q^A < \\Delta_Q^B$.",
      "rawLatex": "\\begin{ex}%[2D3H1-2][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 8]\n\tThời gian (phút) mà nhân viên hai bộ phận A và B dùng để di chuyển đến công ty mỗi ngày được thống kê như sau:\\\\\n\tBộ phận A:\n\t\\begin{center}\n\t\t\\small\n\t\t\\setlength{\\tabcolsep}{4.5pt}\n\t\t\\renewcommand{\\arraystretch}{1.25}\n\t\t\\begin{tabular}{|c|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tThời gian (phút) & $[10; 20)$ & $[20; 30)$ & $[30; 40)$ & $[40; 50)$ & $[50; 60)$ & $[60; 70)$ \\\\\n\t\t\t\\hline\n\t\t\tSố nhân viên & $2$ & $6$ & $14$ & $13$ & $4$ & $1$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\\end{center}\n\tBộ phận B:\n\t\\begin{center}\n\t\t\\small\n\t\t\\setlength{\\tabcolsep}{5pt}\n\t\t\\renewcommand{\\arraystretch}{1.25}\n\t\t\\begin{tabular}{|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tThời gian (phút) & $[20; 30)$ & $[30; 40)$ & $[40; 50)$ & $[50; 60)$ \\\\\n\t\t\t\\hline\n\t\t\tSố nhân viên & $8$ & $12$ & $12$ & $8$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\\end{center}\n\tKhẳng định nào sau đây đúng?\n\t\\choice\n\t{Khoảng biến thiên và khoảng tứ phân vị của A đều lớn hơn của B.}\n\t{Khoảng biến thiên và khoảng tứ phân vị của A đều nhỏ hơn của B.}\n\t{Khoảng biến thiên của A nhỏ hơn của B nhưng khoảng tứ phân vị của A lớn hơn của B.}\n\t{\\True Khoảng biến thiên của A lớn hơn của B nhưng khoảng tứ phân vị của A nhỏ hơn của B.}\n\t\\loigiai{\n\t\tTa có $R_A = 70 - 10 = 60$, $R_B = 60 - 20 = 40$ nên $R_A > R_B$.\\\\\n\t\t\\textit{Bộ phận A:} Cỡ mẫu $n = 40$, $\\dfrac{n}{4} = 10$, $\\dfrac{3n}{4} = 30$.\\\\\n\t\tNhóm chứa $Q_1$ là nhóm $[30; 40)$ (vì tần số tích lũy đến nhóm trước là $8 < 10$ và đến nhóm này là $22 \\ge 10$), nên\n\t\t$$Q_1 = 30 + \\dfrac{10 - 8}{14} \\cdot 10 = \\dfrac{220}{7} \\approx 31{,}43.$$\n\t\tNhóm chứa $Q_3$ là nhóm $[40; 50)$ (vì tần số tích lũy đến nhóm trước là $22 < 30$ và đến nhóm này là $35 \\ge 30$), nên\n\t\t$$Q_3 = 40 + \\dfrac{30 - 22}{13} \\cdot 10 = \\dfrac{600}{13} \\approx 46{,}15.$$\n\t\tSuy ra $\\Delta_Q^A \\approx 14{,}73$.\\\\\n\t\t\\textit{Bộ phận B:} Cỡ mẫu $n = 40$, $\\dfrac{n}{4} = 10$, $\\dfrac{3n}{4} = 30$.\\\\\n\t\tNhóm chứa $Q_1$ là nhóm $[30; 40)$ (vì tần số tích lũy đến nhóm trước là $8 < 10$ và đến nhóm này là $20 \\ge 10$), nên\n\t\t$$Q_1 = 30 + \\dfrac{10 - 8}{12} \\cdot 10 = \\dfrac{95}{3} \\approx 31{,}67.$$\n\t\tNhóm chứa $Q_3$ là nhóm $[40; 50)$ (vì tần số tích lũy đến nhóm trước là $20 < 30$ và đến nhóm này là $32 \\ge 30$), nên\n\t\t$$Q_3 = 40 + \\dfrac{30 - 20}{12} \\cdot 10 = \\dfrac{145}{3} \\approx 48{,}33.$$\n\t\tSuy ra $\\Delta_Q^B \\approx 16{,}67$.\\\\\n\t\tVậy $R_A > R_B$ nhưng $\\Delta_Q^A < \\Delta_Q^B$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "0beaa2a570",
      "id6": "2D3H1-2",
      "chapter": "2D3",
      "chapterName": "Chương III",
      "lesson": "1",
      "lessonName": "Bài 9. Khoảng biến thiên và khoảng tứ phân vị",
      "level": "H",
      "form": "2",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 8",
      "figures": [],
      "stem": "Thời gian (giây) chạy $200\\text{ m}$ của $40$ học sinh nam được ghi lại như sau:\n\t\n\t\t\\small\n\t\t\\setlength{\\tabcolsep}{4pt}\n\t\t\\renewcommand{\\arraystretch}{1.25}\n\t\t\\begin{tabular}{|c|c|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\t\\begin{tabular}{@{}c@{}}Thời gian\\\\(giây)\\end{tabular} & $[25; 30)$ & $[30; 35)$ & $[35; 40)$ & $[40; 45)$ & $[45; 50)$ & $[50; 55)$ & $[55; 60)$ \\\\\n\t\t\t\\hline\n\t\t\t\\begin{tabular}{@{}c@{}}Số học\\\\sinh\\end{tabular} & $2$ & $6$ & $12$ & $10$ & $6$ & $3$ & $1$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\n\tKhẳng định nào sau đây đúng?",
      "options": [
        {
          "label": "A",
          "text": "$Q_1$ thuộc nhóm $[35; 40)$ và $\\Delta_Q \\approx 9{,}17$.",
          "isTrue": true
        },
        {
          "label": "B",
          "text": "$Q_1$ thuộc nhóm $[30; 35)$ và $\\Delta_Q \\approx 9{,}17$.",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$Q_1$ thuộc nhóm $[35; 40)$ và $\\Delta_Q = 35$.",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$Q_1$ thuộc nhóm $[35; 40)$ và $\\Delta_Q \\approx 10{,}83$.",
          "isTrue": false
        }
      ],
      "answer": "A",
      "solution": "Cỡ mẫu $n = 40$, $\\dfrac{n}{4} = 10$, $\\dfrac{3n}{4} = 30$.\\\\\n\t\tNhóm chứa $Q_1$ là nhóm $[35; 40)$ (vì tần số tích lũy đến nhóm trước là $8 < 10$ và đến nhóm này là $20 \\ge 10$), nên\n\t\t$$Q_1 = 35 + \\dfrac{10 - 8}{12} \\cdot 5 = \\dfrac{215}{6} \\approx 35{,}83.$$\n\t\tNhóm chứa $Q_3$ là nhóm $[40; 45)$ (vì tần số tích lũy đến nhóm trước là $20 < 30$ và đến nhóm này là $30 \\ge 30$), nên\n\t\t$$Q_3 = 40 + \\dfrac{30 - 20}{10} \\cdot 5 = 45.$$\n\t\tSuy ra $\\Delta_Q = 45 - \\dfrac{215}{6} \\approx 9{,}17$; khoảng biến thiên $R = 60 - 25 = 35$.\\\\\n\t\tVậy $Q_1$ thuộc nhóm $[35; 40)$ và $\\Delta_Q \\approx 9{,}17$.",
      "rawLatex": "\\begin{ex}%[2D3H1-2][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 8]\n\tThời gian (giây) chạy $200\\text{ m}$ của $40$ học sinh nam được ghi lại như sau:\n\t\\begin{center}\n\t\t\\small\n\t\t\\setlength{\\tabcolsep}{4pt}\n\t\t\\renewcommand{\\arraystretch}{1.25}\n\t\t\\begin{tabular}{|c|c|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\t\\begin{tabular}{@{}c@{}}Thời gian\\\\(giây)\\end{tabular} & $[25; 30)$ & $[30; 35)$ & $[35; 40)$ & $[40; 45)$ & $[45; 50)$ & $[50; 55)$ & $[55; 60)$ \\\\\n\t\t\t\\hline\n\t\t\t\\begin{tabular}{@{}c@{}}Số học\\\\sinh\\end{tabular} & $2$ & $6$ & $12$ & $10$ & $6$ & $3$ & $1$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\\end{center}\n\tKhẳng định nào sau đây đúng?\n\t\\choice\n\t{\\True $Q_1$ thuộc nhóm $[35; 40)$ và $\\Delta_Q \\approx 9{,}17$.}\n\t{$Q_1$ thuộc nhóm $[30; 35)$ và $\\Delta_Q \\approx 9{,}17$.}\n\t{$Q_1$ thuộc nhóm $[35; 40)$ và $\\Delta_Q = 35$.}\n\t{$Q_1$ thuộc nhóm $[35; 40)$ và $\\Delta_Q \\approx 10{,}83$.}\n\t\\loigiai{\n\t\tCỡ mẫu $n = 40$, $\\dfrac{n}{4} = 10$, $\\dfrac{3n}{4} = 30$.\\\\\n\t\tNhóm chứa $Q_1$ là nhóm $[35; 40)$ (vì tần số tích lũy đến nhóm trước là $8 < 10$ và đến nhóm này là $20 \\ge 10$), nên\n\t\t$$Q_1 = 35 + \\dfrac{10 - 8}{12} \\cdot 5 = \\dfrac{215}{6} \\approx 35{,}83.$$\n\t\tNhóm chứa $Q_3$ là nhóm $[40; 45)$ (vì tần số tích lũy đến nhóm trước là $20 < 30$ và đến nhóm này là $30 \\ge 30$), nên\n\t\t$$Q_3 = 40 + \\dfrac{30 - 20}{10} \\cdot 5 = 45.$$\n\t\tSuy ra $\\Delta_Q = 45 - \\dfrac{215}{6} \\approx 9{,}17$; khoảng biến thiên $R = 60 - 25 = 35$.\\\\\n\t\tVậy $Q_1$ thuộc nhóm $[35; 40)$ và $\\Delta_Q \\approx 9{,}17$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "8f42c03361",
      "id6": "2D3H1-2",
      "chapter": "2D3",
      "chapterName": "Chương III",
      "lesson": "1",
      "lessonName": "Bài 9. Khoảng biến thiên và khoảng tứ phân vị",
      "level": "H",
      "form": "2",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 8",
      "figures": [],
      "stem": "Số tiền điện (nghìn đồng) trong một tháng của $40$ hộ gia đình được thống kê như sau:\n\t\n\t\t\\small\n\t\t\\setlength{\\tabcolsep}{4pt}\n\t\t\\renewcommand{\\arraystretch}{1.25}\n\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\t\\begin{tabular}{@{}c@{}}Tiền điện (nghìn\\\\đồng)\\end{tabular} & $[100; 150)$ & $[150; 200)$ & $[200; 250)$ & $[250; 300)$ & $[300; 350)$ \\\\\n\t\t\t\\hline\n\t\t\tSố hộ & $5$ & $9$ & $13$ & $9$ & $4$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\n\tMột hộ được xem là có mức tiền điện bất thường cao nếu số tiền vượt quá $Q_3 + 1{,}5\\Delta_Q$. Ngưỡng $Q_3 + 1{,}5\\Delta_Q$ bằng",
      "options": [
        {
          "label": "A",
          "text": "$355{,}56$ nghìn đồng.",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$350$ nghìn đồng.",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$444{,}44$ nghìn đồng.",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$400$ nghìn đồng.",
          "isTrue": true
        }
      ],
      "answer": "D",
      "solution": "Cỡ mẫu $n = 40$, $\\dfrac{n}{4} = 10$, $\\dfrac{3n}{4} = 30$.\\\\\n\t\tNhóm chứa $Q_1$ là nhóm $[150; 200)$ (vì tần số tích lũy đến nhóm trước là $5 < 10$ và đến nhóm này là $14 \\ge 10$), nên\n\t\t$$Q_1 = 150 + \\dfrac{10 - 5}{9} \\cdot 50 = \\dfrac{1600}{9} \\approx 177{,}78.$$\n\t\tNhóm chứa $Q_3$ là nhóm $[250; 300)$ (vì tần số tích lũy đến nhóm trước là $27 < 30$ và đến nhóm này là $36 \\ge 30$), nên\n\t\t$$Q_3 = 250 + \\dfrac{30 - 27}{9} \\cdot 50 = \\dfrac{800}{3} \\approx 266{,}67.$$\n\t\tSuy ra $\\Delta_Q = \\dfrac{800}{3} - \\dfrac{1600}{9} = \\dfrac{800}{9}$.\\\\\n\t\tDo đó\n\t\t$$Q_3 + 1{,}5\\Delta_Q = \\dfrac{800}{3} + \\dfrac{3}{2} \\cdot \\dfrac{800}{9} = \\dfrac{800}{3} + \\dfrac{400}{3} = 400 \\text{ (nghìn đồng)}.$$",
      "rawLatex": "\\begin{ex}%[2D3H1-2][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 8]\n\tSố tiền điện (nghìn đồng) trong một tháng của $40$ hộ gia đình được thống kê như sau:\n\t\\begin{center}\n\t\t\\small\n\t\t\\setlength{\\tabcolsep}{4pt}\n\t\t\\renewcommand{\\arraystretch}{1.25}\n\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\t\\begin{tabular}{@{}c@{}}Tiền điện (nghìn\\\\đồng)\\end{tabular} & $[100; 150)$ & $[150; 200)$ & $[200; 250)$ & $[250; 300)$ & $[300; 350)$ \\\\\n\t\t\t\\hline\n\t\t\tSố hộ & $5$ & $9$ & $13$ & $9$ & $4$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\\end{center}\n\tMột hộ được xem là có mức tiền điện bất thường cao nếu số tiền vượt quá $Q_3 + 1{,}5\\Delta_Q$. Ngưỡng $Q_3 + 1{,}5\\Delta_Q$ bằng\n\t\\choice\n\t{$355{,}56$ nghìn đồng.}\n\t{$350$ nghìn đồng.}\n\t{$444{,}44$ nghìn đồng.}\n\t{\\True $400$ nghìn đồng.}\n\t\\loigiai{\n\t\tCỡ mẫu $n = 40$, $\\dfrac{n}{4} = 10$, $\\dfrac{3n}{4} = 30$.\\\\\n\t\tNhóm chứa $Q_1$ là nhóm $[150; 200)$ (vì tần số tích lũy đến nhóm trước là $5 < 10$ và đến nhóm này là $14 \\ge 10$), nên\n\t\t$$Q_1 = 150 + \\dfrac{10 - 5}{9} \\cdot 50 = \\dfrac{1600}{9} \\approx 177{,}78.$$\n\t\tNhóm chứa $Q_3$ là nhóm $[250; 300)$ (vì tần số tích lũy đến nhóm trước là $27 < 30$ và đến nhóm này là $36 \\ge 30$), nên\n\t\t$$Q_3 = 250 + \\dfrac{30 - 27}{9} \\cdot 50 = \\dfrac{800}{3} \\approx 266{,}67.$$\n\t\tSuy ra $\\Delta_Q = \\dfrac{800}{3} - \\dfrac{1600}{9} = \\dfrac{800}{9}$.\\\\\n\t\tDo đó\n\t\t$$Q_3 + 1{,}5\\Delta_Q = \\dfrac{800}{3} + \\dfrac{3}{2} \\cdot \\dfrac{800}{9} = \\dfrac{800}{3} + \\dfrac{400}{3} = 400 \\text{ (nghìn đồng)}.$$\n\t}\n\\end{ex}"
    },
    {
      "uid": "de7117497a",
      "id6": "2D3H1-2",
      "chapter": "2D3",
      "chapterName": "Chương III",
      "lesson": "1",
      "lessonName": "Bài 9. Khoảng biến thiên và khoảng tứ phân vị",
      "level": "H",
      "form": "2",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 8",
      "figures": [],
      "stem": "Điểm thi (thang điểm $100$) của $40$ học sinh lớp 12A và của $80$ học sinh khối 12 một trường được thống kê như sau (nhóm cuối là $[90; 100]$):\n\t\n\t\t\\renewcommand{\\arraystretch}{1.25}\n\t\t\\begin{tabular}{|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tĐiểm & $[60; 70)$ & $[70; 80)$ & $[80; 90)$ & $[90; 100]$ \\\\\n\t\t\t\\hline\n\t\t\tLớp 12A & $6$ & $14$ & $16$ & $4$ \\\\\n\t\t\t\\hline\n\t\t\tKhối 12 & $12$ & $28$ & $32$ & $8$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\n\tGọi $\\Delta_1$, $\\Delta_2$ lần lượt là khoảng tứ phân vị của mẫu số liệu lớp 12A và khối 12. Khẳng định nào sau đây đúng?",
      "options": [
        {
          "label": "A",
          "text": "$\\Delta_2 = 2\\Delta_1 \\approx 26{,}79$.",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$\\Delta_1 = \\Delta_2 \\approx 13{,}39$.",
          "isTrue": true
        },
        {
          "label": "C",
          "text": "$\\Delta_1 = \\Delta_2 = 40$.",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$\\Delta_1 \\approx 13{,}39$ và $\\Delta_2 \\approx 6{,}70$.",
          "isTrue": false
        }
      ],
      "answer": "B",
      "solution": "\\textit{Lớp 12A:} Cỡ mẫu $n = 40$, $\\dfrac{n}{4} = 10$, $\\dfrac{3n}{4} = 30$.\\\\\n\t\tNhóm chứa $Q_1$ là nhóm $[70; 80)$ (vì tần số tích lũy đến nhóm trước là $6 < 10$ và đến nhóm này là $20 \\ge 10$), nên\n\t\t$$Q_1 = 70 + \\dfrac{10 - 6}{14} \\cdot 10 = \\dfrac{510}{7} \\approx 72{,}86.$$\n\t\tNhóm chứa $Q_3$ là nhóm $[80; 90)$ (vì tần số tích lũy đến nhóm trước là $20 < 30$ và đến nhóm này là $36 \\ge 30$), nên\n\t\t$$Q_3 = 80 + \\dfrac{30 - 20}{16} \\cdot 10 = 86{,}25 = \\dfrac{345}{4}.$$\n\t\tSuy ra $\\Delta_1 = \\dfrac{345}{4} - \\dfrac{510}{7} \\approx 13{,}39$.\\\\\n\t\t\\textit{Khối 12:} Tần số mỗi nhóm gấp đôi, $n = 80$, $\\dfrac{n}{4} = 20$, $\\dfrac{3n}{4} = 60$.\\\\\n\t\tNhóm chứa $Q_1$ là $[70; 80)$: $Q_1 = 70 + \\dfrac{20 - 12}{28} \\cdot 10 = \\dfrac{510}{7}$.\\\\\n\t\tNhóm chứa $Q_3$ là $[80; 90)$: $Q_3 = 80 + \\dfrac{60 - 40}{32} \\cdot 10 = \\dfrac{345}{4}$.\\\\\n\t\tVậy $\\Delta_1 = \\Delta_2 \\approx 13{,}39$.",
      "rawLatex": "\\begin{ex}%[2D3H1-2][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 8]\n\tĐiểm thi (thang điểm $100$) của $40$ học sinh lớp 12A và của $80$ học sinh khối 12 một trường được thống kê như sau (nhóm cuối là $[90; 100]$):\n\t\\begin{center}\n\t\t\\renewcommand{\\arraystretch}{1.25}\n\t\t\\begin{tabular}{|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tĐiểm & $[60; 70)$ & $[70; 80)$ & $[80; 90)$ & $[90; 100]$ \\\\\n\t\t\t\\hline\n\t\t\tLớp 12A & $6$ & $14$ & $16$ & $4$ \\\\\n\t\t\t\\hline\n\t\t\tKhối 12 & $12$ & $28$ & $32$ & $8$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\\end{center}\n\tGọi $\\Delta_1$, $\\Delta_2$ lần lượt là khoảng tứ phân vị của mẫu số liệu lớp 12A và khối 12. Khẳng định nào sau đây đúng?\n\t\\choice\n\t{$\\Delta_2 = 2\\Delta_1 \\approx 26{,}79$.}\n\t{\\True $\\Delta_1 = \\Delta_2 \\approx 13{,}39$.}\n\t{$\\Delta_1 = \\Delta_2 = 40$.}\n\t{$\\Delta_1 \\approx 13{,}39$ và $\\Delta_2 \\approx 6{,}70$.}\n\t\\loigiai{\n\t\t\\textit{Lớp 12A:} Cỡ mẫu $n = 40$, $\\dfrac{n}{4} = 10$, $\\dfrac{3n}{4} = 30$.\\\\\n\t\tNhóm chứa $Q_1$ là nhóm $[70; 80)$ (vì tần số tích lũy đến nhóm trước là $6 < 10$ và đến nhóm này là $20 \\ge 10$), nên\n\t\t$$Q_1 = 70 + \\dfrac{10 - 6}{14} \\cdot 10 = \\dfrac{510}{7} \\approx 72{,}86.$$\n\t\tNhóm chứa $Q_3$ là nhóm $[80; 90)$ (vì tần số tích lũy đến nhóm trước là $20 < 30$ và đến nhóm này là $36 \\ge 30$), nên\n\t\t$$Q_3 = 80 + \\dfrac{30 - 20}{16} \\cdot 10 = 86{,}25 = \\dfrac{345}{4}.$$\n\t\tSuy ra $\\Delta_1 = \\dfrac{345}{4} - \\dfrac{510}{7} \\approx 13{,}39$.\\\\\n\t\t\\textit{Khối 12:} Tần số mỗi nhóm gấp đôi, $n = 80$, $\\dfrac{n}{4} = 20$, $\\dfrac{3n}{4} = 60$.\\\\\n\t\tNhóm chứa $Q_1$ là $[70; 80)$: $Q_1 = 70 + \\dfrac{20 - 12}{28} \\cdot 10 = \\dfrac{510}{7}$.\\\\\n\t\tNhóm chứa $Q_3$ là $[80; 90)$: $Q_3 = 80 + \\dfrac{60 - 40}{32} \\cdot 10 = \\dfrac{345}{4}$.\\\\\n\t\tVậy $\\Delta_1 = \\Delta_2 \\approx 13{,}39$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "f3b168f1f9",
      "id6": "2D3H1-2",
      "chapter": "2D3",
      "chapterName": "Chương III",
      "lesson": "1",
      "lessonName": "Bài 9. Khoảng biến thiên và khoảng tứ phân vị",
      "level": "H",
      "form": "2",
      "qtype": "TF",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 8",
      "figures": [],
      "stem": "Thời gian tập luyện trong một ngày (tính theo giờ) của $39$ vận động viên được ghi lại ở bảng sau:\n\t\n\t\t\\renewcommand{\\arraystretch}{1.25}\n\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tThời gian luyện tập (giờ) & $[0; 2)$ & $[2; 4)$ & $[4; 6)$ & $[6; 8)$ & $[8; 10)$ \\\\\n\t\t\t\\hline\n\t\t\tSố vận động viên & $3$ & $8$ & $12$ & $12$ & $4$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}",
      "options": [
        {
          "label": "a",
          "text": "Bảng tần số ghép lớp trên có $5$ nhóm.",
          "isTrue": true
        },
        {
          "label": "b",
          "text": "Tứ phân vị thứ ba của mẫu số liệu trên (làm tròn đến hàng phần trăm) là $7{,}04$.",
          "isTrue": true
        },
        {
          "label": "c",
          "text": "Giá trị đại diện của nhóm $[6; 8)$ là $6{,}5$.",
          "isTrue": false
        },
        {
          "label": "d",
          "text": "Giá trị trung bình của mẫu số liệu trên (làm tròn đến hàng phần trăm) là $5{,}31$.",
          "isTrue": true
        }
      ],
      "answer": "ĐĐSĐ",
      "solution": "Ta lập bảng giá trị đại diện và tần số tích lũy:\n\t\t\\begin{center}\n\t\t\t\\renewcommand{\\arraystretch}{1.25}\n\t\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\t\\hline\n\t\t\t\tThời gian luyện tập (giờ) & $[0; 2)$ & $[2; 4)$ & $[4; 6)$ & $[6; 8)$ & $[8; 10)$ \\\\\n\t\t\t\t\\hline\n\t\t\t\tGiá trị đại diện & $1$ & $3$ & $5$ & $7$ & $9$ \\\\\n\t\t\t\t\\hline\n\t\t\t\tSố vận động viên & $3$ & $8$ & $12$ & $12$ & $4$ \\\\\n\t\t\t\t\\hline\n\t\t\t\tTần số tích lũy & $3$ & $11$ & $23$ & $35$ & $39$ \\\\\n\t\t\t\t\\hline\n\t\t\t\\end{tabular}\n\t\t\\end{center}\n\t\t\\begin{itemchoice}\n\t\t\t\\itemch \\textbf{Đúng.} Bảng tần số ghép lớp trên có $5$ nhóm gồm: $[0; 2)$; $[2; 4)$; $[4; 6)$; $[6; 8)$; $[8; 10)$.\n\t\t\t\\itemch \\textbf{Đúng.} Ta có $\\dfrac{3n}{4} = \\dfrac{3 \\cdot 39}{4} = 29{,}25$.\\\\\n\t\t\tKể từ nhóm $[6; 8)$ thì tần số tích lũy là $35 > \\dfrac{3n}{4}$ nên nhóm $[6; 8)$ chứa $Q_3$.\\\\\n\t\t\tVậy\n\t\t\t$$Q_3 = 6 + \\dfrac{29{,}25 - 23}{12} \\cdot (8 - 6) = 6 + \\dfrac{6{,}25}{12} \\cdot 2 = 6 + \\dfrac{12{,}5}{12} \\approx 7{,}0416 \\approx 7{,}04.$$\n\t\t\t\\itemch \\textbf{Sai.} Giá trị đại diện của nhóm $[6; 8)$ là $\\dfrac{6 + 8}{2} = 7$.\n\t\t\t\\itemch \\textbf{Đúng.} Giá trị trung bình của mẫu số liệu là\n\t\t\t$$\\overline{x} = \\dfrac{3 \\cdot 1 + 8 \\cdot 3 + 12 \\cdot 5 + 12 \\cdot 7 + 4 \\cdot 9}{39} = \\dfrac{3 + 24 + 60 + 84 + 36}{39} = \\dfrac{207}{39} \\approx 5{,}3076 \\approx 5{,}31.$$\n\t\t\\end{itemchoice}",
      "rawLatex": "\\begin{ex}%[2D3H1-2][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 8]\n\tThời gian tập luyện trong một ngày (tính theo giờ) của $39$ vận động viên được ghi lại ở bảng sau:\n\t\\begin{center}\n\t\t\\renewcommand{\\arraystretch}{1.25}\n\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tThời gian luyện tập (giờ) & $[0; 2)$ & $[2; 4)$ & $[4; 6)$ & $[6; 8)$ & $[8; 10)$ \\\\\n\t\t\t\\hline\n\t\t\tSố vận động viên & $3$ & $8$ & $12$ & $12$ & $4$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\\end{center}\n\t\\choiceTF\n\t{\\True Bảng tần số ghép lớp trên có $5$ nhóm.}\n\t{\\True Tứ phân vị thứ ba của mẫu số liệu trên (làm tròn đến hàng phần trăm) là $7{,}04$.}\n\t{Giá trị đại diện của nhóm $[6; 8)$ là $6{,}5$.}\n\t{\\True Giá trị trung bình của mẫu số liệu trên (làm tròn đến hàng phần trăm) là $5{,}31$.}\n\t\\loigiai{\n\t\tTa lập bảng giá trị đại diện và tần số tích lũy:\n\t\t\\begin{center}\n\t\t\t\\renewcommand{\\arraystretch}{1.25}\n\t\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\t\\hline\n\t\t\t\tThời gian luyện tập (giờ) & $[0; 2)$ & $[2; 4)$ & $[4; 6)$ & $[6; 8)$ & $[8; 10)$ \\\\\n\t\t\t\t\\hline\n\t\t\t\tGiá trị đại diện & $1$ & $3$ & $5$ & $7$ & $9$ \\\\\n\t\t\t\t\\hline\n\t\t\t\tSố vận động viên & $3$ & $8$ & $12$ & $12$ & $4$ \\\\\n\t\t\t\t\\hline\n\t\t\t\tTần số tích lũy & $3$ & $11$ & $23$ & $35$ & $39$ \\\\\n\t\t\t\t\\hline\n\t\t\t\\end{tabular}\n\t\t\\end{center}\n\t\t\\begin{itemchoice}\n\t\t\t\\itemch \\textbf{Đúng.} Bảng tần số ghép lớp trên có $5$ nhóm gồm: $[0; 2)$; $[2; 4)$; $[4; 6)$; $[6; 8)$; $[8; 10)$.\n\t\t\t\\itemch \\textbf{Đúng.} Ta có $\\dfrac{3n}{4} = \\dfrac{3 \\cdot 39}{4} = 29{,}25$.\\\\\n\t\t\tKể từ nhóm $[6; 8)$ thì tần số tích lũy là $35 > \\dfrac{3n}{4}$ nên nhóm $[6; 8)$ chứa $Q_3$.\\\\\n\t\t\tVậy\n\t\t\t$$Q_3 = 6 + \\dfrac{29{,}25 - 23}{12} \\cdot (8 - 6) = 6 + \\dfrac{6{,}25}{12} \\cdot 2 = 6 + \\dfrac{12{,}5}{12} \\approx 7{,}0416 \\approx 7{,}04.$$\n\t\t\t\\itemch \\textbf{Sai.} Giá trị đại diện của nhóm $[6; 8)$ là $\\dfrac{6 + 8}{2} = 7$.\n\t\t\t\\itemch \\textbf{Đúng.} Giá trị trung bình của mẫu số liệu là\n\t\t\t$$\\overline{x} = \\dfrac{3 \\cdot 1 + 8 \\cdot 3 + 12 \\cdot 5 + 12 \\cdot 7 + 4 \\cdot 9}{39} = \\dfrac{3 + 24 + 60 + 84 + 36}{39} = \\dfrac{207}{39} \\approx 5{,}3076 \\approx 5{,}31.$$\n\t\t\\end{itemchoice}\n\t}\n\\end{ex}"
    },
    {
      "uid": "963ac6b322",
      "id6": "2D3N1-1",
      "chapter": "2D3",
      "chapterName": "Chương III",
      "lesson": "1",
      "lessonName": "Bài 9. Khoảng biến thiên và khoảng tứ phân vị",
      "level": "N",
      "form": "1",
      "qtype": "TF",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 8",
      "figures": [],
      "stem": "Cho mẫu số liệu ghép nhóm có tứ phân vị thứ nhất, thứ hai, thứ ba lần lượt là $Q_1$, $Q_2$, $Q_3$.",
      "options": [
        {
          "label": "a",
          "text": "Khoảng tứ phân vị của mẫu số liệu ghép nhóm đó bằng $Q_3 + Q_1 - Q_2$.",
          "isTrue": false
        },
        {
          "label": "b",
          "text": "Khoảng biến thiên của mẫu số liệu ghép nhóm luôn lớn hơn hoặc bằng khoảng biến thiên của mẫu số liệu gốc.",
          "isTrue": true
        },
        {
          "label": "c",
          "text": "Khoảng biến thiên được dùng để đo mức độ phân tán của mẫu số liệu ghép nhóm. Khoảng biến thiên càng nhỏ thì mẫu số liệu càng phân tán.",
          "isTrue": false
        },
        {
          "label": "d",
          "text": "Khoảng tứ phân vị được dùng để đo mức độ phân tán của mẫu số liệu ghép nhóm. Khoảng tứ phân vị càng lớn thì mẫu số liệu càng phân tán.",
          "isTrue": true
        }
      ],
      "answer": "SĐSĐ",
      "solution": "\\begin{itemchoice}\n\t\t\t\\itemch \\textbf{Sai.} Khoảng tứ phân vị của mẫu số liệu ghép nhóm bằng $Q_3 - Q_1$.\n\t\t\t\\itemch \\textbf{Đúng.} Khoảng biến thiên của mẫu số liệu ghép nhóm luôn lớn hơn hoặc bằng khoảng biến thiên của mẫu số liệu gốc.\n\t\t\t\\itemch \\textbf{Sai.} Khoảng biến thiên được dùng để đo mức độ phân tán của mẫu số liệu ghép nhóm. Khoảng biến thiên càng ``lớn'' thì mẫu số liệu càng phân tán.\n\t\t\t\\itemch \\textbf{Đúng.} Khoảng tứ phân vị được dùng để đo mức độ phân tán của mẫu số liệu ghép nhóm. Khoảng tứ phân vị càng lớn thì mẫu số liệu càng phân tán.\n\t\t\\end{itemchoice}",
      "rawLatex": "\\begin{ex}%[2D3N1-1][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 8]\n\tCho mẫu số liệu ghép nhóm có tứ phân vị thứ nhất, thứ hai, thứ ba lần lượt là $Q_1$, $Q_2$, $Q_3$.\n\t\\choiceTF\n\t{Khoảng tứ phân vị của mẫu số liệu ghép nhóm đó bằng $Q_3 + Q_1 - Q_2$.}\n\t{\\True Khoảng biến thiên của mẫu số liệu ghép nhóm luôn lớn hơn hoặc bằng khoảng biến thiên của mẫu số liệu gốc.}\n\t{Khoảng biến thiên được dùng để đo mức độ phân tán của mẫu số liệu ghép nhóm. Khoảng biến thiên càng nhỏ thì mẫu số liệu càng phân tán.}\n\t{\\True Khoảng tứ phân vị được dùng để đo mức độ phân tán của mẫu số liệu ghép nhóm. Khoảng tứ phân vị càng lớn thì mẫu số liệu càng phân tán.}\n\t\\loigiai{\n\t\t\\begin{itemchoice}\n\t\t\t\\itemch \\textbf{Sai.} Khoảng tứ phân vị của mẫu số liệu ghép nhóm bằng $Q_3 - Q_1$.\n\t\t\t\\itemch \\textbf{Đúng.} Khoảng biến thiên của mẫu số liệu ghép nhóm luôn lớn hơn hoặc bằng khoảng biến thiên của mẫu số liệu gốc.\n\t\t\t\\itemch \\textbf{Sai.} Khoảng biến thiên được dùng để đo mức độ phân tán của mẫu số liệu ghép nhóm. Khoảng biến thiên càng ``lớn'' thì mẫu số liệu càng phân tán.\n\t\t\t\\itemch \\textbf{Đúng.} Khoảng tứ phân vị được dùng để đo mức độ phân tán của mẫu số liệu ghép nhóm. Khoảng tứ phân vị càng lớn thì mẫu số liệu càng phân tán.\n\t\t\\end{itemchoice}\n\t}\n\\end{ex}"
    },
    {
      "uid": "bec37159bf",
      "id6": "2D3N1-1",
      "chapter": "2D3",
      "chapterName": "Chương III",
      "lesson": "1",
      "lessonName": "Bài 9. Khoảng biến thiên và khoảng tứ phân vị",
      "level": "N",
      "form": "1",
      "qtype": "SA",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 8",
      "figures": [],
      "stem": "Khảo sát thời gian tự học buổi tối của học sinh lớp 12A thu được mẫu số liệu ghép nhóm sau:\n\t\n\t\t\\small\n\t\t\\setlength{\\tabcolsep}{4pt}\n\t\t\\renewcommand{\\arraystretch}{1.25}\n\t\t\\begin{tabular}{|c|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\t\\begin{tabular}{@{}c@{}}\\textbf{Thời gian}\\\\\\textbf{(phút)}\\end{tabular} & $[0; 30)$ & $[30; 60)$ & $[60; 90)$ & $[90; 120)$ & $[120; 150)$ & $[150; 180)$ \\\\\n\t\t\t\\hline\n\t\t\t\\textbf{Số học sinh} & $5$ & $9$ & $12$ & $8$ & $5$ & $8$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\n\tTìm giá trị đại diện của nhóm $[60; 90)$.",
      "options": [],
      "answer": "75",
      "solution": "Giá trị đại diện của nhóm $[60; 90)$ là $\\dfrac{60 + 90}{2} = 75$.",
      "rawLatex": "\\begin{ex}%[2D3N1-1][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 8]\n\tKhảo sát thời gian tự học buổi tối của học sinh lớp 12A thu được mẫu số liệu ghép nhóm sau:\n\t\\begin{center}\n\t\t\\small\n\t\t\\setlength{\\tabcolsep}{4pt}\n\t\t\\renewcommand{\\arraystretch}{1.25}\n\t\t\\begin{tabular}{|c|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\t\\begin{tabular}{@{}c@{}}\\textbf{Thời gian}\\\\\\textbf{(phút)}\\end{tabular} & $[0; 30)$ & $[30; 60)$ & $[60; 90)$ & $[90; 120)$ & $[120; 150)$ & $[150; 180)$ \\\\\n\t\t\t\\hline\n\t\t\t\\textbf{Số học sinh} & $5$ & $9$ & $12$ & $8$ & $5$ & $8$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\\end{center}\n\tTìm giá trị đại diện của nhóm $[60; 90)$.\n\t\\shortans{75}\n\t\\loigiai{\n\t\tGiá trị đại diện của nhóm $[60; 90)$ là $\\dfrac{60 + 90}{2} = 75$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "db5b982945",
      "id6": "2D3N1-1",
      "chapter": "2D3",
      "chapterName": "Chương III",
      "lesson": "1",
      "lessonName": "Bài 9. Khoảng biến thiên và khoảng tứ phân vị",
      "level": "N",
      "form": "1",
      "qtype": "SA",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 8",
      "figures": [],
      "stem": "Cho bảng thống kê thời gian sử dụng điện thoại vào buổi sáng mỗi ngày trong tháng 4 năm 2024 của Tuấn và An ở bảng như sau:\n\t\n\t\t\\renewcommand{\\arraystretch}{1.25}\n\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tThời gian (phút) & $[15; 20)$ & $[20; 25)$ & $[25; 30)$ & $[30; 35)$ & $[35; 40)$ \\\\\n\t\t\t\\hline\n\t\t\tTuấn & $5$ & $12$ & $8$ & $3$ & $2$ \\\\\n\t\t\t\\hline\n\t\t\tAn & $0$ & $25$ & $5$ & $0$ & $0$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\n\tGọi $R_1$ và $R_2$ lần lượt là khoảng biến thiên của mẫu số liệu ghép nhóm về thời gian sử dụng điện thoại vào buổi sáng mỗi ngày của Tuấn và An. Tính $R_1 + R_2$.",
      "options": [],
      "answer": "35",
      "solution": "Khoảng biến thiên của mẫu số liệu ghép nhóm về thời gian sử dụng điện thoại vào buổi sáng mỗi ngày của Tuấn là $R_1 = 40 - 15 = 25$ phút.\\\\\n\t\tKhoảng biến thiên của mẫu số liệu ghép nhóm về thời gian sử dụng điện thoại vào buổi sáng mỗi ngày của An là $R_2 = 30 - 20 = 10$ phút.\\\\\n\t\tVậy $R_1 + R_2 = 35$ (phút).",
      "rawLatex": "\\begin{ex}%[2D3N1-1][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 8]\n\tCho bảng thống kê thời gian sử dụng điện thoại vào buổi sáng mỗi ngày trong tháng 4 năm 2024 của Tuấn và An ở bảng như sau:\n\t\\begin{center}\n\t\t\\renewcommand{\\arraystretch}{1.25}\n\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tThời gian (phút) & $[15; 20)$ & $[20; 25)$ & $[25; 30)$ & $[30; 35)$ & $[35; 40)$ \\\\\n\t\t\t\\hline\n\t\t\tTuấn & $5$ & $12$ & $8$ & $3$ & $2$ \\\\\n\t\t\t\\hline\n\t\t\tAn & $0$ & $25$ & $5$ & $0$ & $0$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\\end{center}\n\tGọi $R_1$ và $R_2$ lần lượt là khoảng biến thiên của mẫu số liệu ghép nhóm về thời gian sử dụng điện thoại vào buổi sáng mỗi ngày của Tuấn và An. Tính $R_1 + R_2$.\n\t\\shortans{35}\n\t\\loigiai{\n\t\tKhoảng biến thiên của mẫu số liệu ghép nhóm về thời gian sử dụng điện thoại vào buổi sáng mỗi ngày của Tuấn là $R_1 = 40 - 15 = 25$ phút.\\\\\n\t\tKhoảng biến thiên của mẫu số liệu ghép nhóm về thời gian sử dụng điện thoại vào buổi sáng mỗi ngày của An là $R_2 = 30 - 20 = 10$ phút.\\\\\n\t\tVậy $R_1 + R_2 = 35$ (phút).\n\t}\n\\end{ex}"
    },
    {
      "uid": "ab7df36dac",
      "id6": "2D3H1-2",
      "chapter": "2D3",
      "chapterName": "Chương III",
      "lesson": "1",
      "lessonName": "Bài 9. Khoảng biến thiên và khoảng tứ phân vị",
      "level": "H",
      "form": "2",
      "qtype": "SA",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 8",
      "figures": [],
      "stem": "Tốc độ của $20$ xe hơi khi đi qua một trạm kiểm tra tốc độ (đơn vị $\\text{km/h}$) được thống kê lại như sau:\n\t\n\t\t\\renewcommand{\\arraystretch}{1.25}\n\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tTốc độ (km/h) & $[42; 46)$ & $[46; 50)$ & $[50; 54)$ & $[54; 58)$ & $[58; 62)$ \\\\\n\t\t\t\\hline\n\t\t\tSố xe & $3$ & $7$ & $4$ & $3$ & $3$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\n\tTìm khoảng tứ phân vị của mẫu số liệu trên (kết quả làm tròn đến hàng phần mười).",
      "options": [],
      "answer": "8,2",
      "solution": "Ta có khoảng biến thiên $R = 62 - 42 = 20$.\\\\\n\t\tTa có nhóm chứa trung vị là nhóm $[46; 50)$, từ đó ta có\n\t\t$$Q_2 = 46 + \\dfrac{\\dfrac{20}{2} - 3}{7}(50 - 46) = 50.$$\n\t\tTa có nhóm chứa tứ phân vị thứ nhất là nhóm $[46; 50)$, từ đó ta có\n\t\t$$Q_1 = 46 + \\dfrac{\\dfrac{20}{4} - 3}{7}(50 - 46) = \\dfrac{330}{7}.$$\n\t\tTa có nhóm chứa tứ phân vị thứ ba là nhóm $[54; 58)$, từ đó ta có\n\t\t$$Q_3 = 54 + \\dfrac{\\dfrac{3 \\cdot 20}{4} - 14}{3}(58 - 54) = \\dfrac{166}{3}.$$\n\t\tTừ đó suy ra khoảng tứ phân vị $\\Delta_Q = Q_3 - Q_1 = \\dfrac{172}{21} \\approx 8{,}2$.",
      "rawLatex": "\\begin{ex}%[2D3H1-2][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 8]\n\tTốc độ của $20$ xe hơi khi đi qua một trạm kiểm tra tốc độ (đơn vị $\\text{km/h}$) được thống kê lại như sau:\n\t\\begin{center}\n\t\t\\renewcommand{\\arraystretch}{1.25}\n\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tTốc độ (km/h) & $[42; 46)$ & $[46; 50)$ & $[50; 54)$ & $[54; 58)$ & $[58; 62)$ \\\\\n\t\t\t\\hline\n\t\t\tSố xe & $3$ & $7$ & $4$ & $3$ & $3$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\\end{center}\n\tTìm khoảng tứ phân vị của mẫu số liệu trên (kết quả làm tròn đến hàng phần mười).\n\t\\shortans{8,2}\n\t\\loigiai{\n\t\tTa có khoảng biến thiên $R = 62 - 42 = 20$.\\\\\n\t\tTa có nhóm chứa trung vị là nhóm $[46; 50)$, từ đó ta có\n\t\t$$Q_2 = 46 + \\dfrac{\\dfrac{20}{2} - 3}{7}(50 - 46) = 50.$$\n\t\tTa có nhóm chứa tứ phân vị thứ nhất là nhóm $[46; 50)$, từ đó ta có\n\t\t$$Q_1 = 46 + \\dfrac{\\dfrac{20}{4} - 3}{7}(50 - 46) = \\dfrac{330}{7}.$$\n\t\tTa có nhóm chứa tứ phân vị thứ ba là nhóm $[54; 58)$, từ đó ta có\n\t\t$$Q_3 = 54 + \\dfrac{\\dfrac{3 \\cdot 20}{4} - 14}{3}(58 - 54) = \\dfrac{166}{3}.$$\n\t\tTừ đó suy ra khoảng tứ phân vị $\\Delta_Q = Q_3 - Q_1 = \\dfrac{172}{21} \\approx 8{,}2$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "c2d0bcbcdd",
      "id6": "2D3H1-2",
      "chapter": "2D3",
      "chapterName": "Chương III",
      "lesson": "1",
      "lessonName": "Bài 9. Khoảng biến thiên và khoảng tứ phân vị",
      "level": "H",
      "form": "2",
      "qtype": "SA",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 8",
      "figures": [],
      "stem": "Một siêu thị thống kê số tiền (đơn vị: chục nghìn đồng) mà $44$ khách hàng mua hàng ở siêu thị đó trong một ngày. Số liệu được ghi lại trong bảng sau:\n\t\n\t\t\\small\n\t\t\\setlength{\\tabcolsep}{4.5pt}\n\t\t\\renewcommand{\\arraystretch}{1.25}\n\t\t\\begin{tabular}{|c|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\t\\textbf{Nhóm} & $[40; 45)$ & $[45; 50)$ & $[50; 55)$ & $[55; 60)$ & $[60; 65)$ & $[65; 70)$ \\\\\n\t\t\t\\hline\n\t\t\t\\textbf{Tần số} & $4$ & $14$ & $8$ & $10$ & $6$ & $2$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\n\tHiệu giữa khoảng biến thiên và khoảng tứ phân vị của mẫu số liệu trên bằng bao nhiêu?",
      "options": [],
      "answer": "19",
      "solution": "Khoảng biến thiên: $R = 70 - 40 = 30$.\\\\\n\t\tCỡ mẫu $n = 44$; tần số tích lũy: $4$; $18$; $26$; $36$; $42$; $44$.\\\\\n\t\tTa có $\\dfrac{n}{4} = 11$: nhóm chứa $Q_1$ là $[45; 50)$, suy ra\n\t\t$$Q_1 = 45 + \\dfrac{11 - 4}{14} \\cdot 5 = 47{,}5.$$\n\t\tTa có $\\dfrac{3n}{4} = 33$: nhóm chứa $Q_3$ là $[55; 60)$, suy ra\n\t\t$$Q_3 = 55 + \\dfrac{33 - 26}{10} \\cdot 5 = 58{,}5.$$\n\t\tKhoảng tứ phân vị: $\\Delta_Q = Q_3 - Q_1 = 11$.\\\\\n\t\tHiệu cần tìm: $R - \\Delta_Q = 30 - 11 = 19$.",
      "rawLatex": "\\begin{ex}%[2D3H1-2][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 8]\n\tMột siêu thị thống kê số tiền (đơn vị: chục nghìn đồng) mà $44$ khách hàng mua hàng ở siêu thị đó trong một ngày. Số liệu được ghi lại trong bảng sau:\n\t\\begin{center}\n\t\t\\small\n\t\t\\setlength{\\tabcolsep}{4.5pt}\n\t\t\\renewcommand{\\arraystretch}{1.25}\n\t\t\\begin{tabular}{|c|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\t\\textbf{Nhóm} & $[40; 45)$ & $[45; 50)$ & $[50; 55)$ & $[55; 60)$ & $[60; 65)$ & $[65; 70)$ \\\\\n\t\t\t\\hline\n\t\t\t\\textbf{Tần số} & $4$ & $14$ & $8$ & $10$ & $6$ & $2$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\\end{center}\n\tHiệu giữa khoảng biến thiên và khoảng tứ phân vị của mẫu số liệu trên bằng bao nhiêu?\n\t\\shortans{19}\n\t\\loigiai{\n\t\tKhoảng biến thiên: $R = 70 - 40 = 30$.\\\\\n\t\tCỡ mẫu $n = 44$; tần số tích lũy: $4$; $18$; $26$; $36$; $42$; $44$.\\\\\n\t\tTa có $\\dfrac{n}{4} = 11$: nhóm chứa $Q_1$ là $[45; 50)$, suy ra\n\t\t$$Q_1 = 45 + \\dfrac{11 - 4}{14} \\cdot 5 = 47{,}5.$$\n\t\tTa có $\\dfrac{3n}{4} = 33$: nhóm chứa $Q_3$ là $[55; 60)$, suy ra\n\t\t$$Q_3 = 55 + \\dfrac{33 - 26}{10} \\cdot 5 = 58{,}5.$$\n\t\tKhoảng tứ phân vị: $\\Delta_Q = Q_3 - Q_1 = 11$.\\\\\n\t\tHiệu cần tìm: $R - \\Delta_Q = 30 - 11 = 19$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "5cf8124fe3",
      "id6": "2D3H1-2",
      "chapter": "2D3",
      "chapterName": "Chương III",
      "lesson": "1",
      "lessonName": "Bài 9. Khoảng biến thiên và khoảng tứ phân vị",
      "level": "H",
      "form": "2",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 8",
      "figures": [],
      "stem": "Kết quả khảo sát độ tuổi kết hôn của một số phụ nữ vừa lập gia đình ở hai khu vực A, B cho ở bảng sau:\n\t\n\t\t\\renewcommand{\\arraystretch}{1.25}\n\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tTuổi kết hôn & $[19; 22)$ & $[22; 25)$ & $[25; 28)$ & $[28; 31)$ & $[31; 34)$ \\\\\n\t\t\t\\hline\n\t\t\tKhu vực A & $10$ & $27$ & $31$ & $25$ & $7$ \\\\\n\t\t\t\\hline\n\t\t\tKhu vực B & $47$ & $40$ & $11$ & $2$ & $0$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\n\t\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\\item Tìm khoảng biến thiên của mỗi mẫu số liệu.\n\t\t\\item Tìm khoảng tứ phân vị của mỗi mẫu số liệu (làm tròn đến hàng phần trăm).\n\t\t\\item Theo khoảng biến thiên và theo khoảng tứ phân vị, độ tuổi kết hôn ở khu vực nào đồng đều hơn?\n\t\\end{enumerate}",
      "options": [],
      "answer": "",
      "solution": "\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\t\\item Khu vực A: $R_A = 34 - 19 = 15$.\\\\\n\t\t\tKhu vực B (nhóm $[31; 34)$ có tần số $0$): $R_B = 31 - 19 = 12$.\n\t\t\t\\item Khu vực A ($n = 100$):\n\t\t\t$$Q_1 = 22 + \\dfrac{25 - 10}{27} \\cdot 3 \\approx 23{,}67, \\quad Q_3 = 28 + \\dfrac{75 - 68}{25} \\cdot 3 = 28{,}84, \\quad \\Delta_{Q_A} \\approx 5{,}17.$$\n\t\t\tKhu vực B ($n = 100$):\n\t\t\t$$Q_1 = 19 + \\dfrac{25}{47} \\cdot 3 \\approx 20{,}60, \\quad Q_3 = 22 + \\dfrac{75 - 47}{40} \\cdot 3 = 24{,}1, \\quad \\Delta_{Q_B} \\approx 3{,}50.$$\n\t\t\t\\item Theo khoảng biến thiên: $R_B = 12 < R_A = 15$.\\\\\n\t\t\tTheo khoảng tứ phân vị: $\\Delta_{Q_B} \\approx 3{,}50 < \\Delta_{Q_A} \\approx 5{,}17$.\\\\\n\t\t\tCả hai cách so sánh đều cho thấy độ tuổi kết hôn ở khu vực B đồng đều hơn.\n\t\t\\end{enumerate}",
      "rawLatex": "\\begin{ex}%[2D3H1-2][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 8]\n\tKết quả khảo sát độ tuổi kết hôn của một số phụ nữ vừa lập gia đình ở hai khu vực A, B cho ở bảng sau:\n\t\\begin{center}\n\t\t\\renewcommand{\\arraystretch}{1.25}\n\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tTuổi kết hôn & $[19; 22)$ & $[22; 25)$ & $[25; 28)$ & $[28; 31)$ & $[31; 34)$ \\\\\n\t\t\t\\hline\n\t\t\tKhu vực A & $10$ & $27$ & $31$ & $25$ & $7$ \\\\\n\t\t\t\\hline\n\t\t\tKhu vực B & $47$ & $40$ & $11$ & $2$ & $0$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\\end{center}\n\t\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\\item Tìm khoảng biến thiên của mỗi mẫu số liệu.\n\t\t\\item Tìm khoảng tứ phân vị của mỗi mẫu số liệu (làm tròn đến hàng phần trăm).\n\t\t\\item Theo khoảng biến thiên và theo khoảng tứ phân vị, độ tuổi kết hôn ở khu vực nào đồng đều hơn?\n\t\\end{enumerate}\n\t\\loigiai{\n\t\t\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\t\\item Khu vực A: $R_A = 34 - 19 = 15$.\\\\\n\t\t\tKhu vực B (nhóm $[31; 34)$ có tần số $0$): $R_B = 31 - 19 = 12$.\n\t\t\t\\item Khu vực A ($n = 100$):\n\t\t\t$$Q_1 = 22 + \\dfrac{25 - 10}{27} \\cdot 3 \\approx 23{,}67, \\quad Q_3 = 28 + \\dfrac{75 - 68}{25} \\cdot 3 = 28{,}84, \\quad \\Delta_{Q_A} \\approx 5{,}17.$$\n\t\t\tKhu vực B ($n = 100$):\n\t\t\t$$Q_1 = 19 + \\dfrac{25}{47} \\cdot 3 \\approx 20{,}60, \\quad Q_3 = 22 + \\dfrac{75 - 47}{40} \\cdot 3 = 24{,}1, \\quad \\Delta_{Q_B} \\approx 3{,}50.$$\n\t\t\t\\item Theo khoảng biến thiên: $R_B = 12 < R_A = 15$.\\\\\n\t\t\tTheo khoảng tứ phân vị: $\\Delta_{Q_B} \\approx 3{,}50 < \\Delta_{Q_A} \\approx 5{,}17$.\\\\\n\t\t\tCả hai cách so sánh đều cho thấy độ tuổi kết hôn ở khu vực B đồng đều hơn.\n\t\t\\end{enumerate}\n\t}\n\\end{ex}"
    },
    {
      "uid": "51ea327782",
      "id6": "2D3H1-2",
      "chapter": "2D3",
      "chapterName": "Chương III",
      "lesson": "1",
      "lessonName": "Bài 9. Khoảng biến thiên và khoảng tứ phân vị",
      "level": "H",
      "form": "2",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 8",
      "figures": [],
      "stem": "Hằng ngày ông Minh đi xe buýt từ nhà đến cơ quan. Thời gian (phút) ông đi xe buýt trong $100$ lần được thống kê như sau:\n\t\n\t\t\\small\n\t\t\\setlength{\\tabcolsep}{4.5pt}\n\t\t\\renewcommand{\\arraystretch}{1.25}\n\t\t\\begin{tabular}{|c|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tThời gian (phút) & $[15; 18)$ & $[18; 21)$ & $[21; 24)$ & $[24; 27)$ & $[27; 30)$ & $[30; 33)$ \\\\\n\t\t\t\\hline\n\t\t\tSố lần & $22$ & $38$ & $27$ & $8$ & $4$ & $1$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\n\t\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\\item Tìm khoảng biến thiên của mẫu số liệu ghép nhóm và cho biết thời gian hai lần đi bất kì chênh nhau tối đa bao nhiêu phút.\n\t\t\\item Tính tứ phân vị thứ nhất, tứ phân vị thứ ba và khoảng tứ phân vị của mẫu số liệu (làm tròn đến hàng phần trăm).\n\t\t\\item Ông Minh phải có mặt ở cơ quan lúc $7$ giờ $30$ phút. Dựa vào tứ phân vị thứ ba, ông nên lên xe buýt muộn nhất lúc mấy giờ để khoảng $75\\%$ số ngày ông đến đúng giờ (làm tròn đến phút)?\n\t\\end{enumerate}",
      "options": [],
      "answer": "",
      "solution": "\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\t\\item Khoảng biến thiên $R = 33 - 15 = 18$.\\\\\n\t\t\tThời gian các lần đi đều thuộc $[15; 33)$ nên hai lần bất kì chênh nhau dưới $18$ phút.\n\t\t\t\\item Cỡ mẫu $n = 100$.\\\\\n\t\t\tTa có $\\dfrac{n}{4} = 25$; nhóm đầu tiên có tần số tích lũy lớn hơn hoặc bằng $25$ là $[18; 21)$ nên\n\t\t\t$$Q_1 = 18 + \\dfrac{25 - 22}{38} \\cdot 3 \\approx 18{,}24.$$\n\t\t\tTa có $\\dfrac{3n}{4} = 75$; nhóm đầu tiên có tần số tích lũy lớn hơn hoặc bằng $75$ là $[21; 24)$ nên\n\t\t\t$$Q_3 = 21 + \\dfrac{75 - 60}{27} \\cdot 3 \\approx 22{,}67.$$\n\t\t\tKhoảng tứ phân vị $\\Delta_Q = Q_3 - Q_1 \\approx 4{,}43$.\n\t\t\t\\item Khoảng $75\\%$ số lần đi có thời gian không quá $Q_3 \\approx 22{,}67$ phút.\\\\\n\t\t\tVậy ông nên lên xe muộn nhất khoảng $23$ phút trước $7$ giờ $30$ phút, tức lúc $7$ giờ $7$ phút.\n\t\t\\end{enumerate}",
      "rawLatex": "\\begin{ex}%[2D3H1-2][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 8]\n\tHằng ngày ông Minh đi xe buýt từ nhà đến cơ quan. Thời gian (phút) ông đi xe buýt trong $100$ lần được thống kê như sau:\n\t\\begin{center}\n\t\t\\small\n\t\t\\setlength{\\tabcolsep}{4.5pt}\n\t\t\\renewcommand{\\arraystretch}{1.25}\n\t\t\\begin{tabular}{|c|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tThời gian (phút) & $[15; 18)$ & $[18; 21)$ & $[21; 24)$ & $[24; 27)$ & $[27; 30)$ & $[30; 33)$ \\\\\n\t\t\t\\hline\n\t\t\tSố lần & $22$ & $38$ & $27$ & $8$ & $4$ & $1$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\\end{center}\n\t\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\\item Tìm khoảng biến thiên của mẫu số liệu ghép nhóm và cho biết thời gian hai lần đi bất kì chênh nhau tối đa bao nhiêu phút.\n\t\t\\item Tính tứ phân vị thứ nhất, tứ phân vị thứ ba và khoảng tứ phân vị của mẫu số liệu (làm tròn đến hàng phần trăm).\n\t\t\\item Ông Minh phải có mặt ở cơ quan lúc $7$ giờ $30$ phút. Dựa vào tứ phân vị thứ ba, ông nên lên xe buýt muộn nhất lúc mấy giờ để khoảng $75\\%$ số ngày ông đến đúng giờ (làm tròn đến phút)?\n\t\\end{enumerate}\n\t\\loigiai{\n\t\t\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\t\\item Khoảng biến thiên $R = 33 - 15 = 18$.\\\\\n\t\t\tThời gian các lần đi đều thuộc $[15; 33)$ nên hai lần bất kì chênh nhau dưới $18$ phút.\n\t\t\t\\item Cỡ mẫu $n = 100$.\\\\\n\t\t\tTa có $\\dfrac{n}{4} = 25$; nhóm đầu tiên có tần số tích lũy lớn hơn hoặc bằng $25$ là $[18; 21)$ nên\n\t\t\t$$Q_1 = 18 + \\dfrac{25 - 22}{38} \\cdot 3 \\approx 18{,}24.$$\n\t\t\tTa có $\\dfrac{3n}{4} = 75$; nhóm đầu tiên có tần số tích lũy lớn hơn hoặc bằng $75$ là $[21; 24)$ nên\n\t\t\t$$Q_3 = 21 + \\dfrac{75 - 60}{27} \\cdot 3 \\approx 22{,}67.$$\n\t\t\tKhoảng tứ phân vị $\\Delta_Q = Q_3 - Q_1 \\approx 4{,}43$.\n\t\t\t\\item Khoảng $75\\%$ số lần đi có thời gian không quá $Q_3 \\approx 22{,}67$ phút.\\\\\n\t\t\tVậy ông nên lên xe muộn nhất khoảng $23$ phút trước $7$ giờ $30$ phút, tức lúc $7$ giờ $7$ phút.\n\t\t\\end{enumerate}\n\t}\n\\end{ex}"
    },
    {
      "uid": "3ad1f77dcc",
      "id6": "2D3H1-2",
      "chapter": "2D3",
      "chapterName": "Chương III",
      "lesson": "1",
      "lessonName": "Bài 9. Khoảng biến thiên và khoảng tứ phân vị",
      "level": "H",
      "form": "2",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 8",
      "figures": [],
      "stem": "Khảo sát chiều cao (cm) của $20$ học sinh nam lớp 12A được kết quả như bảng sau:\n\t\n\t\t\\renewcommand{\\arraystretch}{1.25}\n\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tChiều cao (cm) & $[160; 165)$ & $[165; 170)$ & $[170; 175)$ & $[175; 180)$ & $[180; 185)$ \\\\\n\t\t\t\\hline\n\t\t\tSố học sinh & $3$ & $5$ & $7$ & $4$ & $1$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\n\t\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\\item Tìm khoảng biến thiên của mẫu số liệu ghép nhóm. Gọi $x_1 \\le x_2 \\le \\dots \\le x_{20}$ là chiều cao các học sinh; $x_3$ và $x_9$ thuộc nhóm nào?\n\t\t\\item Tính tứ phân vị thứ nhất, tứ phân vị thứ ba và khoảng tứ phân vị của mẫu số liệu (làm tròn đến hàng phần trăm).\n\t\t\\item Chọn ngẫu nhiên một học sinh trong nhóm. Tính xác suất chọn được học sinh cao từ $175\\text{ cm}$ trở lên và so sánh với ý nghĩa của $Q_3$.\n\t\\end{enumerate}",
      "options": [],
      "answer": "",
      "solution": "\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\t\\item Khoảng biến thiên $R = 185 - 160 = 25$.\\\\\n\t\t\tTần số tích lũy các nhóm là $3$; $8$; $15$; $19$; $20$ nên $x_3 \\in [160; 165)$, $x_9 \\in [170; 175)$.\n\t\t\t\\item Cỡ mẫu $n = 20$.\\\\\n\t\t\tTa có $\\dfrac{n}{4} = 5$; nhóm đầu tiên có tần số tích lũy lớn hơn hoặc bằng $5$ là $[165; 170)$ nên\n\t\t\t$$Q_1 = 165 + \\dfrac{5 - 3}{5} \\cdot 5 = 167.$$\n\t\t\tTa có $\\dfrac{3n}{4} = 15$; nhóm đầu tiên có tần số tích lũy lớn hơn hoặc bằng $15$ là $[170; 175)$ nên\n\t\t\t$$Q_3 = 170 + \\dfrac{15 - 8}{7} \\cdot 5 = 175.$$\n\t\t\tKhoảng tứ phân vị $\\Delta_Q = Q_3 - Q_1 = 8$.\n\t\t\t\\item Số học sinh cao từ $175\\text{ cm}$ trở lên là $4 + 1 = 5$, xác suất cần tìm là $\\dfrac{5}{20} = 0{,}25$.\\\\\n\t\t\tĐiều này khớp với $Q_3 = 175$: khoảng $25\\%$ số học sinh có chiều cao từ $Q_3$ trở lên.\n\t\t\\end{enumerate}",
      "rawLatex": "\\begin{ex}%[2D3H1-2][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 8]\n\tKhảo sát chiều cao (cm) của $20$ học sinh nam lớp 12A được kết quả như bảng sau:\n\t\\begin{center}\n\t\t\\renewcommand{\\arraystretch}{1.25}\n\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tChiều cao (cm) & $[160; 165)$ & $[165; 170)$ & $[170; 175)$ & $[175; 180)$ & $[180; 185)$ \\\\\n\t\t\t\\hline\n\t\t\tSố học sinh & $3$ & $5$ & $7$ & $4$ & $1$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\\end{center}\n\t\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\\item Tìm khoảng biến thiên của mẫu số liệu ghép nhóm. Gọi $x_1 \\le x_2 \\le \\dots \\le x_{20}$ là chiều cao các học sinh; $x_3$ và $x_9$ thuộc nhóm nào?\n\t\t\\item Tính tứ phân vị thứ nhất, tứ phân vị thứ ba và khoảng tứ phân vị của mẫu số liệu (làm tròn đến hàng phần trăm).\n\t\t\\item Chọn ngẫu nhiên một học sinh trong nhóm. Tính xác suất chọn được học sinh cao từ $175\\text{ cm}$ trở lên và so sánh với ý nghĩa của $Q_3$.\n\t\\end{enumerate}\n\t\\loigiai{\n\t\t\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\t\\item Khoảng biến thiên $R = 185 - 160 = 25$.\\\\\n\t\t\tTần số tích lũy các nhóm là $3$; $8$; $15$; $19$; $20$ nên $x_3 \\in [160; 165)$, $x_9 \\in [170; 175)$.\n\t\t\t\\item Cỡ mẫu $n = 20$.\\\\\n\t\t\tTa có $\\dfrac{n}{4} = 5$; nhóm đầu tiên có tần số tích lũy lớn hơn hoặc bằng $5$ là $[165; 170)$ nên\n\t\t\t$$Q_1 = 165 + \\dfrac{5 - 3}{5} \\cdot 5 = 167.$$\n\t\t\tTa có $\\dfrac{3n}{4} = 15$; nhóm đầu tiên có tần số tích lũy lớn hơn hoặc bằng $15$ là $[170; 175)$ nên\n\t\t\t$$Q_3 = 170 + \\dfrac{15 - 8}{7} \\cdot 5 = 175.$$\n\t\t\tKhoảng tứ phân vị $\\Delta_Q = Q_3 - Q_1 = 8$.\n\t\t\t\\item Số học sinh cao từ $175\\text{ cm}$ trở lên là $4 + 1 = 5$, xác suất cần tìm là $\\dfrac{5}{20} = 0{,}25$.\\\\\n\t\t\tĐiều này khớp với $Q_3 = 175$: khoảng $25\\%$ số học sinh có chiều cao từ $Q_3$ trở lên.\n\t\t\\end{enumerate}\n\t}\n\\end{ex}"
    },
    {
      "uid": "ba7778d407",
      "id6": "2D3N2-1",
      "chapter": "2D3",
      "chapterName": "Chương III",
      "lesson": "2",
      "lessonName": "Bài 10. Phương sai và độ lệch chuẩn",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 9",
      "figures": [],
      "stem": "Cho mẫu số liệu ghép nhóm\n\t\n\t\t\\renewcommand{\\arraystretch}{1.2}\n\t\t\\begin{tabular}{|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tNhóm & $[u_1; u_2)$ & $[u_2; u_3)$ & $\\dots$ & $[u_k; u_{k+1})$ \\\\\n\t\t\t\\hline\n\t\t\tGiá trị đại diện & $c_1$ & $c_2$ & & $c_k$ \\\\\n\t\t\t\\hline\n\t\t\tTần số & $n_1$ & $n_2$ & $\\dots$ & $n_k$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\n\tGọi $\\overline{x}$ là số trung bình. Phương sai của mẫu số liệu ghép nhóm được tính theo công thức",
      "options": [
        {
          "label": "A",
          "text": "$s^2 = \\dfrac{n_1 c_1^2 + n_2 c_2^2 + \\dots + n_k c_k^2}{n} - \\overline{x}^2$.",
          "isTrue": true
        },
        {
          "label": "B",
          "text": "$s^2 = \\dfrac{n_1(c_1 - \\overline{x}) + n_2(c_2 - \\overline{x}) + \\dots + n_k(c_k - \\overline{x})}{n}$.",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$s^2 = \\dfrac{n_1 c_1^2 + n_2 c_2^2 + \\dots + n_k c_k^2 - \\overline{x}^2}{n}$.",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$s^2 = \\dfrac{n_1 c_1 + n_2 c_2 + \\dots + n_k c_k}{n} - \\overline{x}$.",
          "isTrue": false
        }
      ],
      "answer": "A",
      "solution": "Công thức tính phương sai của mẫu số liệu ghép nhóm là $s^2 = \\dfrac{n_1 c_1^2 + n_2 c_2^2 + \\dots + n_k c_k^2}{n} - \\overline{x}^2$.",
      "rawLatex": "\\begin{ex}%[2D3N2-1][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 9]\n\tCho mẫu số liệu ghép nhóm\n\t\\begin{center}\n\t\t\\renewcommand{\\arraystretch}{1.2}\n\t\t\\begin{tabular}{|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tNhóm & $[u_1; u_2)$ & $[u_2; u_3)$ & $\\dots$ & $[u_k; u_{k+1})$ \\\\\n\t\t\t\\hline\n\t\t\tGiá trị đại diện & $c_1$ & $c_2$ & & $c_k$ \\\\\n\t\t\t\\hline\n\t\t\tTần số & $n_1$ & $n_2$ & $\\dots$ & $n_k$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\\end{center}\n\tGọi $\\overline{x}$ là số trung bình. Phương sai của mẫu số liệu ghép nhóm được tính theo công thức\n\t\\choice\n\t{\\True $s^2 = \\dfrac{n_1 c_1^2 + n_2 c_2^2 + \\dots + n_k c_k^2}{n} - \\overline{x}^2$.}\n\t{$s^2 = \\dfrac{n_1(c_1 - \\overline{x}) + n_2(c_2 - \\overline{x}) + \\dots + n_k(c_k - \\overline{x})}{n}$.}\n\t{$s^2 = \\dfrac{n_1 c_1^2 + n_2 c_2^2 + \\dots + n_k c_k^2 - \\overline{x}^2}{n}$.}\n\t{$s^2 = \\dfrac{n_1 c_1 + n_2 c_2 + \\dots + n_k c_k}{n} - \\overline{x}$.}\n\t\\loigiai{\n\t\tCông thức tính phương sai của mẫu số liệu ghép nhóm là $s^2 = \\dfrac{n_1 c_1^2 + n_2 c_2^2 + \\dots + n_k c_k^2}{n} - \\overline{x}^2$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "87f646d063",
      "id6": "2D3N2-1",
      "chapter": "2D3",
      "chapterName": "Chương III",
      "lesson": "2",
      "lessonName": "Bài 10. Phương sai và độ lệch chuẩn",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 9",
      "figures": [],
      "stem": "Cho mẫu số liệu ghép nhóm có phương sai bằng $16$. Độ lệch chuẩn của mẫu số liệu ghép nhóm đó bằng",
      "options": [
        {
          "label": "A",
          "text": "$8$.",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$256$.",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$4$.",
          "isTrue": true
        },
        {
          "label": "D",
          "text": "$2$.",
          "isTrue": false
        }
      ],
      "answer": "C",
      "solution": "Độ lệch chuẩn bằng căn bậc hai số học của phương sai: $s = \\sqrt{16} = 4$.",
      "rawLatex": "\\begin{ex}%[2D3N2-1][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 9]\n\tCho mẫu số liệu ghép nhóm có phương sai bằng $16$. Độ lệch chuẩn của mẫu số liệu ghép nhóm đó bằng\n\t\\choice\n\t{$8$.}\n\t{$256$.}\n\t{\\True $4$.}\n\t{$2$.}\n\t\\loigiai{\n\t\tĐộ lệch chuẩn bằng căn bậc hai số học của phương sai: $s = \\sqrt{16} = 4$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "14b815f3dd",
      "id6": "2D3N2-1",
      "chapter": "2D3",
      "chapterName": "Chương III",
      "lesson": "2",
      "lessonName": "Bài 10. Phương sai và độ lệch chuẩn",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 9",
      "figures": [],
      "stem": "Qua thống kê thời gian chơi Pickleball mỗi ngày trong một tuần (đơn vị: giờ) của một người, tính được phương sai của mẫu số liệu ghép nhóm là $0{,}1314$. Độ lệch chuẩn của mẫu số liệu trên là (làm tròn đến hàng phần trăm)",
      "options": [
        {
          "label": "A",
          "text": "$3{,}39$.",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$11{,}62$.",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$0{,}36$.",
          "isTrue": true
        },
        {
          "label": "D",
          "text": "$0{,}13$.",
          "isTrue": false
        }
      ],
      "answer": "C",
      "solution": "Độ lệch chuẩn bằng căn bậc hai của phương sai: $s = \\sqrt{0{,}1314} \\approx 0{,}36$.",
      "rawLatex": "\\begin{ex}%[2D3N2-1][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 9]\n\tQua thống kê thời gian chơi Pickleball mỗi ngày trong một tuần (đơn vị: giờ) của một người, tính được phương sai của mẫu số liệu ghép nhóm là $0{,}1314$. Độ lệch chuẩn của mẫu số liệu trên là (làm tròn đến hàng phần trăm)\n\t\\choice\n\t{$3{,}39$.}\n\t{$11{,}62$.}\n\t{\\True $0{,}36$.}\n\t{$0{,}13$.}\n\t\\loigiai{\n\t\tĐộ lệch chuẩn bằng căn bậc hai của phương sai: $s = \\sqrt{0{,}1314} \\approx 0{,}36$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "777430765d",
      "id6": "2D3H2-2",
      "chapter": "2D3",
      "chapterName": "Chương III",
      "lesson": "2",
      "lessonName": "Bài 10. Phương sai và độ lệch chuẩn",
      "level": "H",
      "form": "2",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 9",
      "figures": [],
      "stem": "Thống kê độ tuổi tập thể dục thể thao hàng ngày trong một cụm dân cư có bảng số liệu sau\n\t\n\t\t\\renewcommand{\\arraystretch}{1.2}\n\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tĐộ tuổi & $[10; 20)$ & $[20; 30)$ & $[30; 40)$ & $[40; 50)$ & $[50; 60)$ \\\\\n\t\t\t\\hline\n\t\t\tSố người & $10$ & $6$ & $15$ & $19$ & $25$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\n\tTính phương sai của mẫu số liệu trên (kết quả làm tròn đến hàng phần trăm).",
      "options": [
        {
          "label": "A",
          "text": "$189{,}66$.",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$13{,}68$.",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$187{,}13$.",
          "isTrue": true
        },
        {
          "label": "D",
          "text": "$187{,}03$.",
          "isTrue": false
        }
      ],
      "answer": "C",
      "solution": "Ta có cỡ mẫu $n = 10 + 6 + 15 + 19 + 25 = 75$.\\\\\n\t\tTa tính giá trị đại diện của mẫu số liệu:\n\t\t\\begin{center}\n\t\t\t\\renewcommand{\\arraystretch}{1.2}\n\t\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\t\\hline\n\t\t\t\tĐộ tuổi & $[10; 20)$ & $[20; 30)$ & $[30; 40)$ & $[40; 50)$ & $[50; 60)$ \\\\\n\t\t\t\t\\hline\n\t\t\t\tGiá trị đại diện & $15$ & $25$ & $35$ & $45$ & $55$ \\\\\n\t\t\t\t\\hline\n\t\t\t\tSố người & $10$ & $6$ & $15$ & $19$ & $25$ \\\\\n\t\t\t\t\\hline\n\t\t\t\\end{tabular}\n\t\t\\end{center}\n\t\tGiá trị trung bình của mẫu số liệu là\n\t\t$$\\overline{x} = \\dfrac{15 \\cdot 10 + 25 \\cdot 6 + 35 \\cdot 15 + 45 \\cdot 19 + 55 \\cdot 25}{75} = \\dfrac{611}{15} \\approx 40{,}73.$$\n\t\tPhương sai của mẫu số liệu là\n\t\t\\begin{align*}\n\t\t\ts^2 &= \\dfrac{1}{75} \\cdot \\left(10 \\cdot 15^2 + 6 \\cdot 25^2 + 15 \\cdot 35^2 + 19 \\cdot 45^2 + 25 \\cdot 55^2\\right) - \\left(\\dfrac{611}{15}\\right)^2 \\\\\n\t\t\t&\\approx 187{,}13.\n\t\t\\end{align*}",
      "rawLatex": "\\begin{ex}%[2D3H2-2][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 9]\n\tThống kê độ tuổi tập thể dục thể thao hàng ngày trong một cụm dân cư có bảng số liệu sau\n\t\\begin{center}\n\t\t\\renewcommand{\\arraystretch}{1.2}\n\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tĐộ tuổi & $[10; 20)$ & $[20; 30)$ & $[30; 40)$ & $[40; 50)$ & $[50; 60)$ \\\\\n\t\t\t\\hline\n\t\t\tSố người & $10$ & $6$ & $15$ & $19$ & $25$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\\end{center}\n\tTính phương sai của mẫu số liệu trên (kết quả làm tròn đến hàng phần trăm).\n\t\\choice\n\t{$189{,}66$.}\n\t{$13{,}68$.}\n\t{\\True $187{,}13$.}\n\t{$187{,}03$.}\n\t\\loigiai{\n\t\tTa có cỡ mẫu $n = 10 + 6 + 15 + 19 + 25 = 75$.\\\\\n\t\tTa tính giá trị đại diện của mẫu số liệu:\n\t\t\\begin{center}\n\t\t\t\\renewcommand{\\arraystretch}{1.2}\n\t\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\t\\hline\n\t\t\t\tĐộ tuổi & $[10; 20)$ & $[20; 30)$ & $[30; 40)$ & $[40; 50)$ & $[50; 60)$ \\\\\n\t\t\t\t\\hline\n\t\t\t\tGiá trị đại diện & $15$ & $25$ & $35$ & $45$ & $55$ \\\\\n\t\t\t\t\\hline\n\t\t\t\tSố người & $10$ & $6$ & $15$ & $19$ & $25$ \\\\\n\t\t\t\t\\hline\n\t\t\t\\end{tabular}\n\t\t\\end{center}\n\t\tGiá trị trung bình của mẫu số liệu là\n\t\t$$\\overline{x} = \\dfrac{15 \\cdot 10 + 25 \\cdot 6 + 35 \\cdot 15 + 45 \\cdot 19 + 55 \\cdot 25}{75} = \\dfrac{611}{15} \\approx 40{,}73.$$\n\t\tPhương sai của mẫu số liệu là\n\t\t\\begin{align*}\n\t\t\ts^2 &= \\dfrac{1}{75} \\cdot \\left(10 \\cdot 15^2 + 6 \\cdot 25^2 + 15 \\cdot 35^2 + 19 \\cdot 45^2 + 25 \\cdot 55^2\\right) - \\left(\\dfrac{611}{15}\\right)^2 \\\\\n\t\t\t&\\approx 187{,}13.\n\t\t\\end{align*}\n\t}\n\\end{ex}"
    },
    {
      "uid": "a985cc7d4c",
      "id6": "2D3N2-1",
      "chapter": "2D3",
      "chapterName": "Chương III",
      "lesson": "2",
      "lessonName": "Bài 10. Phương sai và độ lệch chuẩn",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 9",
      "figures": [],
      "stem": "Cho mẫu số liệu ghép nhóm có phương sai bằng $32$. Độ lệch chuẩn của mẫu số liệu trên là",
      "options": [
        {
          "label": "A",
          "text": "$1024$.",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$4\\sqrt{2}$.",
          "isTrue": true
        },
        {
          "label": "C",
          "text": "$16$.",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$4\\sqrt{3}$.",
          "isTrue": false
        }
      ],
      "answer": "B",
      "solution": "Mẫu số liệu ghép nhóm có phương sai bằng $32$ suy ra độ lệch chuẩn của mẫu số liệu trên là $\\sqrt{32} = 4\\sqrt{2}$.",
      "rawLatex": "\\begin{ex}%[2D3N2-1][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 9]\n\tCho mẫu số liệu ghép nhóm có phương sai bằng $32$. Độ lệch chuẩn của mẫu số liệu trên là\n\t\\choice\n\t{$1024$.}\n\t{\\True $4\\sqrt{2}$.}\n\t{$16$.}\n\t{$4\\sqrt{3}$.}\n\t\\loigiai{\n\t\tMẫu số liệu ghép nhóm có phương sai bằng $32$ suy ra độ lệch chuẩn của mẫu số liệu trên là $\\sqrt{32} = 4\\sqrt{2}$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "5654f1cc81",
      "id6": "2D3H2-2",
      "chapter": "2D3",
      "chapterName": "Chương III",
      "lesson": "2",
      "lessonName": "Bài 10. Phương sai và độ lệch chuẩn",
      "level": "H",
      "form": "2",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 9",
      "figures": [],
      "stem": "Chiều cao (đơn vị: mét) của $40$ học sinh nam khối $12$ của một trường được thống kê trong bảng sau:\n\t\n\t\t\\renewcommand{\\arraystretch}{1.2}\n\t\t\\setlength{\\tabcolsep}{5pt}\n\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tChiều cao (m) & $[1{,}50; 1{,}55)$ & $[1{,}55; 1{,}60)$ & $[1{,}60; 1{,}65)$ & $[1{,}65; 1{,}70)$ & $[1{,}70; 1{,}75]$ \\\\\n\t\t\t\\hline\n\t\t\tSố học sinh & $4$ & $9$ & $13$ & $10$ & $4$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\n\tĐộ lệch chuẩn của mẫu số liệu ghép nhóm trên, tính theo đơn vị xăng-ti-mét (làm tròn đến hàng phần mười), là",
      "options": [
        {
          "label": "A",
          "text": "$5{,}7\\text{ cm}$.",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$5{,}6\\text{ cm}$.",
          "isTrue": true
        },
        {
          "label": "C",
          "text": "$4{,}4\\text{ cm}$.",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$0{,}6\\text{ cm}$.",
          "isTrue": false
        }
      ],
      "answer": "B",
      "solution": "Giá trị đại diện của các nhóm lần lượt là $1{,}525$; $1{,}575$; $1{,}625$; $1{,}675$; $1{,}725$.\\\\\n\t\tCỡ mẫu $n = 40$.\\\\\n\t\tSố trung bình $\\overline{x} = 1{,}62625$.\\\\\n\t\tPhương sai\n\t\t$$s^2 = \\dfrac{1}{n}\\left(n_1 c_1^2 + n_2 c_2^2 + \\dots + n_k c_k^2\\right) - \\overline{x}^2 = \\dfrac{2039}{640000} \\approx 0{,}0032.$$\n\t\tĐộ lệch chuẩn $s = \\sqrt{s^2} \\approx 0{,}0564$.\\\\\n\t\tĐổi sang xăng-ti-mét: $s \\approx 0{,}0564\\text{ m} \\approx 5{,}6\\text{ cm}$.",
      "rawLatex": "\\begin{ex}%[2D3H2-2][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 9]\n\tChiều cao (đơn vị: mét) của $40$ học sinh nam khối $12$ của một trường được thống kê trong bảng sau:\n\t\\begin{center}\n\t\t\\renewcommand{\\arraystretch}{1.2}\n\t\t\\setlength{\\tabcolsep}{5pt}\n\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tChiều cao (m) & $[1{,}50; 1{,}55)$ & $[1{,}55; 1{,}60)$ & $[1{,}60; 1{,}65)$ & $[1{,}65; 1{,}70)$ & $[1{,}70; 1{,}75]$ \\\\\n\t\t\t\\hline\n\t\t\tSố học sinh & $4$ & $9$ & $13$ & $10$ & $4$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\\end{center}\n\tĐộ lệch chuẩn của mẫu số liệu ghép nhóm trên, tính theo đơn vị xăng-ti-mét (làm tròn đến hàng phần mười), là\n\t\\choice\n\t{$5{,}7\\text{ cm}$.}\n\t{\\True $5{,}6\\text{ cm}$.}\n\t{$4{,}4\\text{ cm}$.}\n\t{$0{,}6\\text{ cm}$.}\n\t\\loigiai{\n\t\tGiá trị đại diện của các nhóm lần lượt là $1{,}525$; $1{,}575$; $1{,}625$; $1{,}675$; $1{,}725$.\\\\\n\t\tCỡ mẫu $n = 40$.\\\\\n\t\tSố trung bình $\\overline{x} = 1{,}62625$.\\\\\n\t\tPhương sai\n\t\t$$s^2 = \\dfrac{1}{n}\\left(n_1 c_1^2 + n_2 c_2^2 + \\dots + n_k c_k^2\\right) - \\overline{x}^2 = \\dfrac{2039}{640000} \\approx 0{,}0032.$$\n\t\tĐộ lệch chuẩn $s = \\sqrt{s^2} \\approx 0{,}0564$.\\\\\n\t\tĐổi sang xăng-ti-mét: $s \\approx 0{,}0564\\text{ m} \\approx 5{,}6\\text{ cm}$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "68079502c0",
      "id6": "2D3H2-2",
      "chapter": "2D3",
      "chapterName": "Chương III",
      "lesson": "2",
      "lessonName": "Bài 10. Phương sai và độ lệch chuẩn",
      "level": "H",
      "form": "2",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 9",
      "figures": [],
      "stem": "Thống kê tổng số giờ nắng trong tháng $9$ tại một trạm quan trắc đặt ở Cà Mau trong các năm từ $2001$ đến $2021$ được thống kê như sau\n\t\n\t\t\\renewcommand{\\arraystretch}{1.2}\n\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tSố giờ nắng & $[80; 98)$ & $[98; 116)$ & $[116; 134)$ & $[134; 152)$ & $[152; 170)$ \\\\\n\t\t\t\\hline\n\t\t\tSố năm & $3$ & $6$ & $3$ & $5$ & $3$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\n\tTính độ lệch chuẩn của mẫu số liệu ghép nhóm trên (Không làm tròn kết quả các phép tính trung gian, chỉ làm tròn kết quả cuối cùng đến hàng phần chục).",
      "options": [
        {
          "label": "A",
          "text": "$23{,}8$.",
          "isTrue": true
        },
        {
          "label": "B",
          "text": "$566{,}2$.",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$22{,}7$.",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$515{,}5$.",
          "isTrue": false
        }
      ],
      "answer": "A",
      "solution": "Ta có bảng giá trị đại diện và tần số:\n\t\t\\begin{center}\n\t\t\t\\renewcommand{\\arraystretch}{1.2}\n\t\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\t\\hline\n\t\t\t\t$x_i$ & $89$ & $107$ & $125$ & $143$ & $161$ \\\\\n\t\t\t\t\\hline\n\t\t\t\t$n_i$ & $3$ & $6$ & $3$ & $5$ & $3$ \\\\\n\t\t\t\t\\hline\n\t\t\t\\end{tabular}\n\t\t\\end{center}\n\t\tCỡ mẫu $N = 3 + 6 + 3 + 5 + 3 = 20$.\\\\\n\t\tSố trung bình:\n\t\t$$\\overline{x} = \\dfrac{3 \\cdot 89 + 6 \\cdot 107 + 3 \\cdot 125 + 5 \\cdot 143 + 3 \\cdot 161}{20} = 124{,}1.$$\n\t\tPhương sai:\n\t\t$$s^2 = \\dfrac{1}{20}\\left[3(89 - 124{,}1)^2 + 6(107 - 124{,}1)^2 + \\dots + 3(161 - 124{,}1)^2\\right].$$\n\t\tĐộ lệch chuẩn: $s = \\sqrt{s^2} \\approx 23{,}8$.",
      "rawLatex": "\\begin{ex}%[2D3H2-2][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 9]\n\tThống kê tổng số giờ nắng trong tháng $9$ tại một trạm quan trắc đặt ở Cà Mau trong các năm từ $2001$ đến $2021$ được thống kê như sau\n\t\\begin{center}\n\t\t\\renewcommand{\\arraystretch}{1.2}\n\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tSố giờ nắng & $[80; 98)$ & $[98; 116)$ & $[116; 134)$ & $[134; 152)$ & $[152; 170)$ \\\\\n\t\t\t\\hline\n\t\t\tSố năm & $3$ & $6$ & $3$ & $5$ & $3$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\\end{center}\n\tTính độ lệch chuẩn của mẫu số liệu ghép nhóm trên (Không làm tròn kết quả các phép tính trung gian, chỉ làm tròn kết quả cuối cùng đến hàng phần chục).\n\t\\choice\n\t{\\True $23{,}8$.}\n\t{$566{,}2$.}\n\t{$22{,}7$.}\n\t{$515{,}5$.}\n\t\\loigiai{\n\t\tTa có bảng giá trị đại diện và tần số:\n\t\t\\begin{center}\n\t\t\t\\renewcommand{\\arraystretch}{1.2}\n\t\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\t\\hline\n\t\t\t\t$x_i$ & $89$ & $107$ & $125$ & $143$ & $161$ \\\\\n\t\t\t\t\\hline\n\t\t\t\t$n_i$ & $3$ & $6$ & $3$ & $5$ & $3$ \\\\\n\t\t\t\t\\hline\n\t\t\t\\end{tabular}\n\t\t\\end{center}\n\t\tCỡ mẫu $N = 3 + 6 + 3 + 5 + 3 = 20$.\\\\\n\t\tSố trung bình:\n\t\t$$\\overline{x} = \\dfrac{3 \\cdot 89 + 6 \\cdot 107 + 3 \\cdot 125 + 5 \\cdot 143 + 3 \\cdot 161}{20} = 124{,}1.$$\n\t\tPhương sai:\n\t\t$$s^2 = \\dfrac{1}{20}\\left[3(89 - 124{,}1)^2 + 6(107 - 124{,}1)^2 + \\dots + 3(161 - 124{,}1)^2\\right].$$\n\t\tĐộ lệch chuẩn: $s = \\sqrt{s^2} \\approx 23{,}8$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "d412fb9095",
      "id6": "2D3N2-1",
      "chapter": "2D3",
      "chapterName": "Chương III",
      "lesson": "2",
      "lessonName": "Bài 10. Phương sai và độ lệch chuẩn",
      "level": "N",
      "form": "1",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 9",
      "figures": [],
      "stem": "Một mẫu số liệu ghép nhóm có phương sai bằng $2{,}25$. Khi đó độ lệch chuẩn của mẫu số liệu bằng",
      "options": [
        {
          "label": "A",
          "text": "$5{,}06$.",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$2{,}25$.",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$1{,}5$.",
          "isTrue": true
        },
        {
          "label": "D",
          "text": "$1{,}25$.",
          "isTrue": false
        }
      ],
      "answer": "C",
      "solution": "Độ lệch chuẩn là căn bậc hai số học của phương sai: $s = \\sqrt{2{,}25} = 1{,}5$.",
      "rawLatex": "\\begin{ex}%[2D3N2-1][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 9]\n\tMột mẫu số liệu ghép nhóm có phương sai bằng $2{,}25$. Khi đó độ lệch chuẩn của mẫu số liệu bằng\n\t\\choice\n\t{$5{,}06$.}\n\t{$2{,}25$.}\n\t{\\True $1{,}5$.}\n\t{$1{,}25$.}\n\t\\loigiai{\n\t\tĐộ lệch chuẩn là căn bậc hai số học của phương sai: $s = \\sqrt{2{,}25} = 1{,}5$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "75f4f2dbdd",
      "id6": "2D3V2-2",
      "chapter": "2D3",
      "chapterName": "Chương III",
      "lesson": "2",
      "lessonName": "Bài 10. Phương sai và độ lệch chuẩn",
      "level": "V",
      "form": "2",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 9",
      "figures": [],
      "stem": "Tuổi của $40$ khách hàng đến mua sắm tại một cửa hàng nội thất trong một buổi sáng được thống kê như sau:\n\t\n\t\t\\renewcommand{\\arraystretch}{1.2}\n\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tTuổi & $[20; 30)$ & $[30; 40)$ & $[40; 50)$ & $[50; 60)$ & $[60; 70)$ \\\\\n\t\t\t\\hline\n\t\t\tSố khách hàng & $4$ & $10$ & $14$ & $8$ & $4$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\n\tGọi $\\Delta_Q$ là khoảng tứ phân vị và $s$ là độ lệch chuẩn của mẫu số liệu ghép nhóm trên. Giá trị của $\\Delta_Q - s$ (làm tròn đến hàng phần mười) là",
      "options": [
        {
          "label": "A",
          "text": "$16{,}5$.",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$11{,}2$.",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$4{,}0$.",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$5{,}3$.",
          "isTrue": true
        }
      ],
      "answer": "D",
      "solution": "Tần số tích luỹ: $4$; $14$; $28$; $36$; $40$.\\\\\n\t\t$\\dfrac{n}{4} = 10$ nên nhóm chứa $Q_1$ là $[30; 40)$: $Q_1 = 30 + \\dfrac{10 - 4}{10} \\cdot 10 = 36$.\\\\\n\t\t$\\dfrac{3n}{4} = 30$ nên nhóm chứa $Q_3$ là $[50; 60)$: $Q_3 = 50 + \\dfrac{30 - 28}{8} \\cdot 10 = 52{,}5$.\\\\\n\t\t$\\Delta_Q = 52{,}5 - 36 = 16{,}5$.\\\\\n\t\tGiá trị đại diện: $25$; $35$; $45$; $55$; $65$; $\\overline{x} = 44{,}5$; $s^2 = 124{,}75$; $s \\approx 11{,}1692$.\\\\\n\t\tVậy $\\Delta_Q - s \\approx 5{,}3$.",
      "rawLatex": "\\begin{ex}%[2D3V2-2][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 9]\n\tTuổi của $40$ khách hàng đến mua sắm tại một cửa hàng nội thất trong một buổi sáng được thống kê như sau:\n\t\\begin{center}\n\t\t\\renewcommand{\\arraystretch}{1.2}\n\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tTuổi & $[20; 30)$ & $[30; 40)$ & $[40; 50)$ & $[50; 60)$ & $[60; 70)$ \\\\\n\t\t\t\\hline\n\t\t\tSố khách hàng & $4$ & $10$ & $14$ & $8$ & $4$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\\end{center}\n\tGọi $\\Delta_Q$ là khoảng tứ phân vị và $s$ là độ lệch chuẩn của mẫu số liệu ghép nhóm trên. Giá trị của $\\Delta_Q - s$ (làm tròn đến hàng phần mười) là\n\t\\choice\n\t{$16{,}5$.}\n\t{$11{,}2$.}\n\t{$4{,}0$.}\n\t{\\True $5{,}3$.}\n\t\\loigiai{\n\t\tTần số tích luỹ: $4$; $14$; $28$; $36$; $40$.\\\\\n\t\t$\\dfrac{n}{4} = 10$ nên nhóm chứa $Q_1$ là $[30; 40)$: $Q_1 = 30 + \\dfrac{10 - 4}{10} \\cdot 10 = 36$.\\\\\n\t\t$\\dfrac{3n}{4} = 30$ nên nhóm chứa $Q_3$ là $[50; 60)$: $Q_3 = 50 + \\dfrac{30 - 28}{8} \\cdot 10 = 52{,}5$.\\\\\n\t\t$\\Delta_Q = 52{,}5 - 36 = 16{,}5$.\\\\\n\t\tGiá trị đại diện: $25$; $35$; $45$; $55$; $65$; $\\overline{x} = 44{,}5$; $s^2 = 124{,}75$; $s \\approx 11{,}1692$.\\\\\n\t\tVậy $\\Delta_Q - s \\approx 5{,}3$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "0764fbc518",
      "id6": "2D3V2-2",
      "chapter": "2D3",
      "chapterName": "Chương III",
      "lesson": "2",
      "lessonName": "Bài 10. Phương sai và độ lệch chuẩn",
      "level": "V",
      "form": "2",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 9",
      "figures": [],
      "stem": "Lớp trưởng lớp 12B thống kê quãng đường từ nhà đến trường (đơn vị: km) của $40$ học sinh trong lớp và lập được bảng sau:\n\t\n\t\t\\renewcommand{\\arraystretch}{1.2}\n\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tQuãng đường (km) & $[0; 2)$ & $[2; 4)$ & $[4; 6)$ & $[6; 8)$ & $[8; 10]$ \\\\\n\t\t\t\\hline\n\t\t\tSố học sinh & $8$ & $14$ & $10$ & $5$ & $3$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\n\tSau đó, lớp trưởng phát hiện đã ghi nhầm $2$ học sinh có quãng đường thuộc nhóm $[2; 4)$ vào nhóm $[6; 8)$. Phương sai của mẫu số liệu ghép nhóm sau khi đã sửa lại cho đúng (làm tròn đến hàng phần trăm) là",
      "options": [
        {
          "label": "A",
          "text": "$5{,}40$.",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$4{,}98$.",
          "isTrue": true
        },
        {
          "label": "C",
          "text": "$5{,}74$.",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$2{,}23$.",
          "isTrue": false
        }
      ],
      "answer": "B",
      "solution": "Sau khi sửa, tần số các nhóm lần lượt là $8$; $16$; $10$; $3$; $3$ (cỡ mẫu vẫn là $n = 40$).\\\\\n\t\tGiá trị đại diện của các nhóm lần lượt là $1$; $3$; $5$; $7$; $9$.\\\\\n\t\tSố trung bình\n\t\t$$\\overline{x} = \\dfrac{8 \\cdot 1 + 16 \\cdot 3 + 10 \\cdot 5 + 3 \\cdot 7 + 3 \\cdot 9}{40} = \\dfrac{154}{40} = 3{,}85.$$\n\t\tPhương sai\n\t\t\\begin{align*}\n\t\t\ts^2 &= \\dfrac{8 \\cdot 1^2 + 16 \\cdot 3^2 + 10 \\cdot 5^2 + 3 \\cdot 7^2 + 3 \\cdot 9^2}{40} - 3{,}85^2 \\\\\n\t\t\t&= \\dfrac{792}{40} - 14{,}8225 = 4{,}9775 \\approx 4{,}98.\n\t\t\\end{align*}",
      "rawLatex": "\\begin{ex}%[2D3V2-2][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 9]\n\tLớp trưởng lớp 12B thống kê quãng đường từ nhà đến trường (đơn vị: km) của $40$ học sinh trong lớp và lập được bảng sau:\n\t\\begin{center}\n\t\t\\renewcommand{\\arraystretch}{1.2}\n\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tQuãng đường (km) & $[0; 2)$ & $[2; 4)$ & $[4; 6)$ & $[6; 8)$ & $[8; 10]$ \\\\\n\t\t\t\\hline\n\t\t\tSố học sinh & $8$ & $14$ & $10$ & $5$ & $3$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\\end{center}\n\tSau đó, lớp trưởng phát hiện đã ghi nhầm $2$ học sinh có quãng đường thuộc nhóm $[2; 4)$ vào nhóm $[6; 8)$. Phương sai của mẫu số liệu ghép nhóm sau khi đã sửa lại cho đúng (làm tròn đến hàng phần trăm) là\n\t\\choice\n\t{$5{,}40$.}\n\t{\\True $4{,}98$.}\n\t{$5{,}74$.}\n\t{$2{,}23$.}\n\t\\loigiai{\n\t\tSau khi sửa, tần số các nhóm lần lượt là $8$; $16$; $10$; $3$; $3$ (cỡ mẫu vẫn là $n = 40$).\\\\\n\t\tGiá trị đại diện của các nhóm lần lượt là $1$; $3$; $5$; $7$; $9$.\\\\\n\t\tSố trung bình\n\t\t$$\\overline{x} = \\dfrac{8 \\cdot 1 + 16 \\cdot 3 + 10 \\cdot 5 + 3 \\cdot 7 + 3 \\cdot 9}{40} = \\dfrac{154}{40} = 3{,}85.$$\n\t\tPhương sai\n\t\t\\begin{align*}\n\t\t\ts^2 &= \\dfrac{8 \\cdot 1^2 + 16 \\cdot 3^2 + 10 \\cdot 5^2 + 3 \\cdot 7^2 + 3 \\cdot 9^2}{40} - 3{,}85^2 \\\\\n\t\t\t&= \\dfrac{792}{40} - 14{,}8225 = 4{,}9775 \\approx 4{,}98.\n\t\t\\end{align*}\n\t}\n\\end{ex}"
    },
    {
      "uid": "e496b9bf4f",
      "id6": "2D3H2-2",
      "chapter": "2D3",
      "chapterName": "Chương III",
      "lesson": "2",
      "lessonName": "Bài 10. Phương sai và độ lệch chuẩn",
      "level": "H",
      "form": "2",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 9",
      "figures": [],
      "stem": "Số sản phẩm bán được mỗi ngày của một cửa hàng trong $40$ ngày được thống kê như sau:\n\t\n\t\t\\renewcommand{\\arraystretch}{1.2}\n\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tSố sản phẩm & $[20; 30)$ & $[30; 40)$ & $[40; 50)$ & $[50; 60)$ & $[60; 70)$ \\\\\n\t\t\t\\hline\n\t\t\tSố ngày & $5$ & $8$ & $12$ & $9$ & $6$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\n\tGọi $\\overline{x}$ và $s$ lần lượt là số trung bình và độ lệch chuẩn của mẫu số liệu ghép nhóm trên. Giá trị của $\\overline{x} - s$ (làm tròn đến hàng phần trăm) là",
      "options": [
        {
          "label": "A",
          "text": "$58{,}08$.",
          "isTrue": false
        },
        {
          "label": "B",
          "text": "$33{,}42$.",
          "isTrue": true
        },
        {
          "label": "C",
          "text": "$33{,}27$.",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$30{,}56$.",
          "isTrue": false
        }
      ],
      "answer": "B",
      "solution": "Giá trị đại diện của các nhóm lần lượt là $25$; $35$; $45$; $55$; $65$.\\\\\n\t\tCỡ mẫu $n = 40$.\\\\\n\t\tSố trung bình $\\overline{x} = 45{,}75$.\\\\\n\t\tPhương sai $s^2 = \\dfrac{1}{n}\\left(n_1 c_1^2 + n_2 c_2^2 + \\dots + n_k c_k^2\\right) - \\overline{x}^2 = 151{,}9375$.\\\\\n\t\tĐộ lệch chuẩn $s = \\sqrt{s^2} \\approx 12{,}3263$.\\\\\n\t\tVậy $\\overline{x} - s \\approx 33{,}42$.",
      "rawLatex": "\\begin{ex}%[2D3H2-2][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 9]\n\tSố sản phẩm bán được mỗi ngày của một cửa hàng trong $40$ ngày được thống kê như sau:\n\t\\begin{center}\n\t\t\\renewcommand{\\arraystretch}{1.2}\n\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tSố sản phẩm & $[20; 30)$ & $[30; 40)$ & $[40; 50)$ & $[50; 60)$ & $[60; 70)$ \\\\\n\t\t\t\\hline\n\t\t\tSố ngày & $5$ & $8$ & $12$ & $9$ & $6$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\\end{center}\n\tGọi $\\overline{x}$ và $s$ lần lượt là số trung bình và độ lệch chuẩn của mẫu số liệu ghép nhóm trên. Giá trị của $\\overline{x} - s$ (làm tròn đến hàng phần trăm) là\n\t\\choice\n\t{$58{,}08$.}\n\t{\\True $33{,}42$.}\n\t{$33{,}27$.}\n\t{$30{,}56$.}\n\t\\loigiai{\n\t\tGiá trị đại diện của các nhóm lần lượt là $25$; $35$; $45$; $55$; $65$.\\\\\n\t\tCỡ mẫu $n = 40$.\\\\\n\t\tSố trung bình $\\overline{x} = 45{,}75$.\\\\\n\t\tPhương sai $s^2 = \\dfrac{1}{n}\\left(n_1 c_1^2 + n_2 c_2^2 + \\dots + n_k c_k^2\\right) - \\overline{x}^2 = 151{,}9375$.\\\\\n\t\tĐộ lệch chuẩn $s = \\sqrt{s^2} \\approx 12{,}3263$.\\\\\n\t\tVậy $\\overline{x} - s \\approx 33{,}42$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "83ceb4ff4a",
      "id6": "2D3H2-1",
      "chapter": "2D3",
      "chapterName": "Chương III",
      "lesson": "2",
      "lessonName": "Bài 10. Phương sai và độ lệch chuẩn",
      "level": "H",
      "form": "1",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 9",
      "figures": [],
      "stem": "Một mẫu số liệu ghép nhóm có cỡ mẫu $n = 50$, các giá trị đại diện của các nhóm là $c_1, c_2, \\dots, c_k$ với tần số tương ứng $n_1, n_2, \\dots, n_k$. Biết số trung bình của mẫu là $\\overline{x} = 12$ và độ lệch chuẩn là $s = 3$. Giá trị của tổng $T = n_1 c_1^2 + n_2 c_2^2 + \\dots + n_k c_k^2$ là",
      "options": [
        {
          "label": "A",
          "text": "$7\\,650$.",
          "isTrue": true
        },
        {
          "label": "B",
          "text": "$7\\,209$.",
          "isTrue": false
        },
        {
          "label": "C",
          "text": "$7\\,350$.",
          "isTrue": false
        },
        {
          "label": "D",
          "text": "$7\\,500$.",
          "isTrue": false
        }
      ],
      "answer": "A",
      "solution": "Ta có $s^2 = \\dfrac{1}{n}\\left(n_1 c_1^2 + \\dots + n_k c_k^2\\right) - \\overline{x}^2 = \\dfrac{T}{n} - \\overline{x}^2$.\\\\\n\t\tSuy ra $T = n\\left(s^2 + \\overline{x}^2\\right) = 50(9 + 144) = 7\\,650$.",
      "rawLatex": "\\begin{ex}%[2D3H2-1][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 9]\n\tMột mẫu số liệu ghép nhóm có cỡ mẫu $n = 50$, các giá trị đại diện của các nhóm là $c_1, c_2, \\dots, c_k$ với tần số tương ứng $n_1, n_2, \\dots, n_k$. Biết số trung bình của mẫu là $\\overline{x} = 12$ và độ lệch chuẩn là $s = 3$. Giá trị của tổng $T = n_1 c_1^2 + n_2 c_2^2 + \\dots + n_k c_k^2$ là\n\t\\choice\n\t{\\True $7\\,650$.}\n\t{$7\\,209$.}\n\t{$7\\,350$.}\n\t{$7\\,500$.}\n\t\\loigiai{\n\t\tTa có $s^2 = \\dfrac{1}{n}\\left(n_1 c_1^2 + \\dots + n_k c_k^2\\right) - \\overline{x}^2 = \\dfrac{T}{n} - \\overline{x}^2$.\\\\\n\t\tSuy ra $T = n\\left(s^2 + \\overline{x}^2\\right) = 50(9 + 144) = 7\\,650$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "0c5f8d7a21",
      "id6": "2D3H2-2",
      "chapter": "2D3",
      "chapterName": "Chương III",
      "lesson": "2",
      "lessonName": "Bài 10. Phương sai và độ lệch chuẩn",
      "level": "H",
      "form": "2",
      "qtype": "TF",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 9",
      "figures": [],
      "stem": "Thành tích môn nhảy cao của các vận động viên tại một giải điền kinh dành cho học sinh trung học phổ thông như sau\n\t\n\t\t\\renewcommand{\\arraystretch}{1.2}\n\t\t\\begin{tabular}{|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tMức xà & $[170; 172)$ & $[172; 174)$ & $[174; 176)$ & $[176; 178)$ \\\\\n\t\t\t\\hline\n\t\t\tSố vận động viên & $3$ & $10$ & $6$ & $1$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}",
      "options": [
        {
          "label": "a",
          "text": "Khoảng biến thiên của mẫu số liệu ghép nhóm này là $8$.",
          "isTrue": true
        },
        {
          "label": "b",
          "text": "Thành tích trung bình của môn nhảy cao là $\\overline{x} = 173{,}5$.",
          "isTrue": true
        },
        {
          "label": "c",
          "text": "Phương sai của mẫu số liệu ghép nhóm (làm tròn đến hàng phần chục) là $2{,}3$.",
          "isTrue": false
        },
        {
          "label": "d",
          "text": "Độ lệch chuẩn của mẫu số liệu ghép nhóm (làm tròn đến hàng phần chục) là $1{,}5$.",
          "isTrue": true
        }
      ],
      "answer": "ĐĐSĐ",
      "solution": "Ta có bảng tần số tích luỹ:\n\t\t\\begin{center}\n\t\t\t\\renewcommand{\\arraystretch}{1.2}\n\t\t\t\\begin{tabular}{|c|c|c|}\n\t\t\t\t\\hline\n\t\t\t\tNhóm & Tần số & Tần số tích luỹ \\\\\n\t\t\t\t\\hline\n\t\t\t\t$[170; 172)$ & $3$ & $3$ \\\\\n\t\t\t\t\\hline\n\t\t\t\t$[172; 174)$ & $10$ & $13$ \\\\\n\t\t\t\t\\hline\n\t\t\t\t$[174; 176)$ & $6$ & $19$ \\\\\n\t\t\t\t\\hline\n\t\t\t\t$[176; 178)$ & $1$ & $20$ \\\\\n\t\t\t\t\\hline\n\t\t\t\t& $n = 20$ & \\\\\n\t\t\t\t\\hline\n\t\t\t\\end{tabular}\n\t\t\\end{center}\n\t\t\\begin{itemchoice}\n\t\t\t\\itemch Đúng. Khoảng biến thiên của mẫu số liệu ghép nhóm này là $178 - 170 = 8$.\n\t\t\t\\itemch Đúng. Thành tích trung bình của môn nhảy cao là\n\t\t\t$$\\overline{x} = \\dfrac{171 \\cdot 3 + 173 \\cdot 10 + 175 \\cdot 6 + 177}{20} = 173{,}5.$$\n\t\t\t\\itemch Sai. Phương sai của mẫu số liệu ghép nhóm là\n\t\t\t\\begin{align*}\n\t\t\t\ts^2 &= \\dfrac{(171 - 173{,}5)^2 \\cdot 3 + (173 - 173{,}5)^2 \\cdot 10 + (175 - 173{,}5)^2 \\cdot 6 + (177 - 173{,}5)^2}{20} \\\\\n\t\t\t\t&\\approx 2{,}4.\n\t\t\t\\end{align*}\n\t\t\t\\itemch Đúng. Độ lệch chuẩn của mẫu số liệu ghép nhóm là $\\sqrt{2{,}4} \\approx 1{,}5$.\n\t\t\\end{itemchoice}",
      "rawLatex": "\\begin{ex}%[2D3H2-2][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 9]\n\tThành tích môn nhảy cao của các vận động viên tại một giải điền kinh dành cho học sinh trung học phổ thông như sau\n\t\\begin{center}\n\t\t\\renewcommand{\\arraystretch}{1.2}\n\t\t\\begin{tabular}{|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tMức xà & $[170; 172)$ & $[172; 174)$ & $[174; 176)$ & $[176; 178)$ \\\\\n\t\t\t\\hline\n\t\t\tSố vận động viên & $3$ & $10$ & $6$ & $1$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\\end{center}\n\t\\choiceTF\n\t{\\True Khoảng biến thiên của mẫu số liệu ghép nhóm này là $8$.}\n\t{\\True Thành tích trung bình của môn nhảy cao là $\\overline{x} = 173{,}5$.}\n\t{Phương sai của mẫu số liệu ghép nhóm (làm tròn đến hàng phần chục) là $2{,}3$.}\n\t{\\True Độ lệch chuẩn của mẫu số liệu ghép nhóm (làm tròn đến hàng phần chục) là $1{,}5$.}\n\t\\loigiai{\n\t\tTa có bảng tần số tích luỹ:\n\t\t\\begin{center}\n\t\t\t\\renewcommand{\\arraystretch}{1.2}\n\t\t\t\\begin{tabular}{|c|c|c|}\n\t\t\t\t\\hline\n\t\t\t\tNhóm & Tần số & Tần số tích luỹ \\\\\n\t\t\t\t\\hline\n\t\t\t\t$[170; 172)$ & $3$ & $3$ \\\\\n\t\t\t\t\\hline\n\t\t\t\t$[172; 174)$ & $10$ & $13$ \\\\\n\t\t\t\t\\hline\n\t\t\t\t$[174; 176)$ & $6$ & $19$ \\\\\n\t\t\t\t\\hline\n\t\t\t\t$[176; 178)$ & $1$ & $20$ \\\\\n\t\t\t\t\\hline\n\t\t\t\t& $n = 20$ & \\\\\n\t\t\t\t\\hline\n\t\t\t\\end{tabular}\n\t\t\\end{center}\n\t\t\\begin{itemchoice}\n\t\t\t\\itemch Đúng. Khoảng biến thiên của mẫu số liệu ghép nhóm này là $178 - 170 = 8$.\n\t\t\t\\itemch Đúng. Thành tích trung bình của môn nhảy cao là\n\t\t\t$$\\overline{x} = \\dfrac{171 \\cdot 3 + 173 \\cdot 10 + 175 \\cdot 6 + 177}{20} = 173{,}5.$$\n\t\t\t\\itemch Sai. Phương sai của mẫu số liệu ghép nhóm là\n\t\t\t\\begin{align*}\n\t\t\t\ts^2 &= \\dfrac{(171 - 173{,}5)^2 \\cdot 3 + (173 - 173{,}5)^2 \\cdot 10 + (175 - 173{,}5)^2 \\cdot 6 + (177 - 173{,}5)^2}{20} \\\\\n\t\t\t\t&\\approx 2{,}4.\n\t\t\t\\end{align*}\n\t\t\t\\itemch Đúng. Độ lệch chuẩn của mẫu số liệu ghép nhóm là $\\sqrt{2{,}4} \\approx 1{,}5$.\n\t\t\\end{itemchoice}\n\t}\n\\end{ex}"
    },
    {
      "uid": "b541c187c4",
      "id6": "2D3V2-2",
      "chapter": "2D3",
      "chapterName": "Chương III",
      "lesson": "2",
      "lessonName": "Bài 10. Phương sai và độ lệch chuẩn",
      "level": "V",
      "form": "2",
      "qtype": "TF",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 9",
      "figures": [],
      "stem": "Thời gian hoàn thành một bài viết chính tả của một số học sinh lớp $4$ hai trường X và Y được ghi lại ở bảng sau\n\t\n\t\t\\renewcommand{\\arraystretch}{1.2}\n\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tThời gian (phút) & $[6; 7)$ & $[7; 8)$ & $[8; 9)$ & $[9; 10)$ & $[10; 11)$ \\\\\n\t\t\t\\hline\n\t\t\tSố học sinh trường X & $8$ & $10$ & $13$ & $10$ & $9$ \\\\\n\t\t\t\\hline\n\t\t\tSố học sinh trường Y & $4$ & $12$ & $17$ & $14$ & $3$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}",
      "options": [
        {
          "label": "a",
          "text": "Nếu so sánh theo độ lệch chuẩn thì học sinh trường Y có tốc độ viết đồng đều hơn.",
          "isTrue": true
        },
        {
          "label": "b",
          "text": "Nếu so sánh theo khoảng tứ phân vị thì học sinh trường X có tốc độ viết đồng đều hơn.",
          "isTrue": false
        },
        {
          "label": "c",
          "text": "Phương sai của mẫu số liệu ghép nhóm của trường X là $1{,}08$ và phương sai của mẫu số liệu ghép nhóm của trường Y là $1{,}7584$.",
          "isTrue": false
        },
        {
          "label": "d",
          "text": "Nếu so sánh theo số trung bình thì học sinh trường Y viết nhanh hơn.",
          "isTrue": true
        }
      ],
      "answer": "ĐSSĐ",
      "solution": "\\begin{itemchoice}\n\t\t\t\\itemch Đúng. Để giải bài toán này, ta xác định giá trị đại diện $x_i$ (trung điểm các khoảng) và tần số $n_i$ của hai trường. Tổng số học sinh mỗi trường là $n = 50$.\\\\\n\t\t\tXét trường X:\\\\\n\t\t\tSố trung bình\n\t\t\t$$\\overline{x}_X = \\dfrac{6{,}5 \\cdot 8 + 7{,}5 \\cdot 10 + 8{,}5 \\cdot 13 + 9{,}5 \\cdot 10 + 10{,}5 \\cdot 9}{50} = 8{,}54.$$\n\t\t\tPhương sai\n\t\t\t\\begin{align*}\n\t\t\t\ts_X^2 &= \\dfrac{8 \\cdot 6{,}5^2 + 10 \\cdot 7{,}5^2 + 13 \\cdot 8{,}5^2 + 10 \\cdot 9{,}5^2 + 9 \\cdot 10{,}5^2}{50} - (8{,}54)^2 \\\\\n\t\t\t\t&= 1{,}7584.\n\t\t\t\\end{align*}\n\t\t\tĐộ lệch chuẩn $s_X = \\sqrt{1{,}7584} \\approx 1{,}326$.\\\\\n\t\t\tXét trường Y:\\\\\n\t\t\tSố trung bình\n\t\t\t$$\\overline{x}_Y = \\dfrac{6{,}5 \\cdot 4 + 7{,}5 \\cdot 12 + 8{,}5 \\cdot 17 + 9{,}5 \\cdot 14 + 10{,}5 \\cdot 3}{50} = 8{,}5.$$\n\t\t\tPhương sai\n\t\t\t$$s_Y^2 = \\dfrac{4 \\cdot 6{,}5^2 + 12 \\cdot 7{,}5^2 + 17 \\cdot 8{,}5^2 + 14 \\cdot 9{,}5^2 + 3 \\cdot 10{,}5^2}{50} - (8{,}5)^2 = 1{,}08.$$\n\t\t\tĐộ lệch chuẩn $s_Y = \\sqrt{1{,}08} \\approx 1{,}039$.\\\\\n\t\t\tVì $s_Y < s_X$ nên tốc độ viết của học sinh trường Y đồng đều hơn.\n\t\t\t\\itemch Sai. Xét trường X:\\\\\n\t\t\tTứ phân vị thứ nhất $Q_{1X}$ thuộc nhóm $[7; 8)$, $Q_{1X} = 7 + \\dfrac{12{,}5 - 8}{10} \\cdot 1 = 7{,}45$.\\\\\n\t\t\tTứ phân vị thứ ba $Q_{3X}$ thuộc nhóm $[9; 10)$, $Q_{3X} = 9 + \\dfrac{37{,}5 - 31}{10} \\cdot 1 = 9{,}65$.\\\\\n\t\t\tKhoảng tứ phân vị $\\Delta_{Q_X} = 9{,}65 - 7{,}45 = 2{,}2$.\\\\\n\t\t\tXét trường Y:\\\\\n\t\t\tTứ phân vị thứ nhất $Q_{1Y}$ thuộc nhóm $[7; 8)$, $Q_{1Y} = 7 + \\dfrac{12{,}5 - 4}{12} \\cdot 1 \\approx 7{,}71$.\\\\\n\t\t\tTứ phân vị thứ ba $Q_{3Y}$ thuộc nhóm $[9; 10)$, $Q_{3Y} = 9 + \\dfrac{37{,}5 - 33}{14} \\cdot 1 \\approx 9{,}32$.\\\\\n\t\t\tKhoảng tứ phân vị $\\Delta_{Q_Y} = 9{,}32 - 7{,}71 = 1{,}61$.\\\\\n\t\t\tVì $\\Delta_{Q_Y} < \\Delta_{Q_X}$ nên theo tiêu chí này, trường Y vẫn đồng đều hơn trường X.\n\t\t\t\\itemch Sai. Dựa vào kết quả tính toán trên ta có $s_X^2 = 1{,}7584$ và $s_Y^2 = 1{,}08$.\\\\\n\t\t\tDo đó, số liệu trong nhận định bị đảo ngược giá trị giữa hai trường.\n\t\t\t\\itemch Đúng. Vì thời gian trung bình để hoàn thành bài viết của trường Y ($\\overline{x}_Y = 8{,}5$) nhỏ hơn trường X ($\\overline{x}_X = 8{,}54$) nên tính trung bình học sinh trường Y viết nhanh hơn.\n\t\t\\end{itemchoice}",
      "rawLatex": "\\begin{ex}%[2D3V2-2][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 9]\n\tThời gian hoàn thành một bài viết chính tả của một số học sinh lớp $4$ hai trường X và Y được ghi lại ở bảng sau\n\t\\begin{center}\n\t\t\\renewcommand{\\arraystretch}{1.2}\n\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tThời gian (phút) & $[6; 7)$ & $[7; 8)$ & $[8; 9)$ & $[9; 10)$ & $[10; 11)$ \\\\\n\t\t\t\\hline\n\t\t\tSố học sinh trường X & $8$ & $10$ & $13$ & $10$ & $9$ \\\\\n\t\t\t\\hline\n\t\t\tSố học sinh trường Y & $4$ & $12$ & $17$ & $14$ & $3$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\\end{center}\n\t\\choiceTF\n\t{\\True Nếu so sánh theo độ lệch chuẩn thì học sinh trường Y có tốc độ viết đồng đều hơn.}\n\t{Nếu so sánh theo khoảng tứ phân vị thì học sinh trường X có tốc độ viết đồng đều hơn.}\n\t{Phương sai của mẫu số liệu ghép nhóm của trường X là $1{,}08$ và phương sai của mẫu số liệu ghép nhóm của trường Y là $1{,}7584$.}\n\t{\\True Nếu so sánh theo số trung bình thì học sinh trường Y viết nhanh hơn.}\n\t\\loigiai{\n\t\t\\begin{itemchoice}\n\t\t\t\\itemch Đúng. Để giải bài toán này, ta xác định giá trị đại diện $x_i$ (trung điểm các khoảng) và tần số $n_i$ của hai trường. Tổng số học sinh mỗi trường là $n = 50$.\\\\\n\t\t\tXét trường X:\\\\\n\t\t\tSố trung bình\n\t\t\t$$\\overline{x}_X = \\dfrac{6{,}5 \\cdot 8 + 7{,}5 \\cdot 10 + 8{,}5 \\cdot 13 + 9{,}5 \\cdot 10 + 10{,}5 \\cdot 9}{50} = 8{,}54.$$\n\t\t\tPhương sai\n\t\t\t\\begin{align*}\n\t\t\t\ts_X^2 &= \\dfrac{8 \\cdot 6{,}5^2 + 10 \\cdot 7{,}5^2 + 13 \\cdot 8{,}5^2 + 10 \\cdot 9{,}5^2 + 9 \\cdot 10{,}5^2}{50} - (8{,}54)^2 \\\\\n\t\t\t\t&= 1{,}7584.\n\t\t\t\\end{align*}\n\t\t\tĐộ lệch chuẩn $s_X = \\sqrt{1{,}7584} \\approx 1{,}326$.\\\\\n\t\t\tXét trường Y:\\\\\n\t\t\tSố trung bình\n\t\t\t$$\\overline{x}_Y = \\dfrac{6{,}5 \\cdot 4 + 7{,}5 \\cdot 12 + 8{,}5 \\cdot 17 + 9{,}5 \\cdot 14 + 10{,}5 \\cdot 3}{50} = 8{,}5.$$\n\t\t\tPhương sai\n\t\t\t$$s_Y^2 = \\dfrac{4 \\cdot 6{,}5^2 + 12 \\cdot 7{,}5^2 + 17 \\cdot 8{,}5^2 + 14 \\cdot 9{,}5^2 + 3 \\cdot 10{,}5^2}{50} - (8{,}5)^2 = 1{,}08.$$\n\t\t\tĐộ lệch chuẩn $s_Y = \\sqrt{1{,}08} \\approx 1{,}039$.\\\\\n\t\t\tVì $s_Y < s_X$ nên tốc độ viết của học sinh trường Y đồng đều hơn.\n\t\t\t\\itemch Sai. Xét trường X:\\\\\n\t\t\tTứ phân vị thứ nhất $Q_{1X}$ thuộc nhóm $[7; 8)$, $Q_{1X} = 7 + \\dfrac{12{,}5 - 8}{10} \\cdot 1 = 7{,}45$.\\\\\n\t\t\tTứ phân vị thứ ba $Q_{3X}$ thuộc nhóm $[9; 10)$, $Q_{3X} = 9 + \\dfrac{37{,}5 - 31}{10} \\cdot 1 = 9{,}65$.\\\\\n\t\t\tKhoảng tứ phân vị $\\Delta_{Q_X} = 9{,}65 - 7{,}45 = 2{,}2$.\\\\\n\t\t\tXét trường Y:\\\\\n\t\t\tTứ phân vị thứ nhất $Q_{1Y}$ thuộc nhóm $[7; 8)$, $Q_{1Y} = 7 + \\dfrac{12{,}5 - 4}{12} \\cdot 1 \\approx 7{,}71$.\\\\\n\t\t\tTứ phân vị thứ ba $Q_{3Y}$ thuộc nhóm $[9; 10)$, $Q_{3Y} = 9 + \\dfrac{37{,}5 - 33}{14} \\cdot 1 \\approx 9{,}32$.\\\\\n\t\t\tKhoảng tứ phân vị $\\Delta_{Q_Y} = 9{,}32 - 7{,}71 = 1{,}61$.\\\\\n\t\t\tVì $\\Delta_{Q_Y} < \\Delta_{Q_X}$ nên theo tiêu chí này, trường Y vẫn đồng đều hơn trường X.\n\t\t\t\\itemch Sai. Dựa vào kết quả tính toán trên ta có $s_X^2 = 1{,}7584$ và $s_Y^2 = 1{,}08$.\\\\\n\t\t\tDo đó, số liệu trong nhận định bị đảo ngược giá trị giữa hai trường.\n\t\t\t\\itemch Đúng. Vì thời gian trung bình để hoàn thành bài viết của trường Y ($\\overline{x}_Y = 8{,}5$) nhỏ hơn trường X ($\\overline{x}_X = 8{,}54$) nên tính trung bình học sinh trường Y viết nhanh hơn.\n\t\t\\end{itemchoice}\n\t}\n\\end{ex}"
    },
    {
      "uid": "5166c76909",
      "id6": "2D3N2-1",
      "chapter": "2D3",
      "chapterName": "Chương III",
      "lesson": "2",
      "lessonName": "Bài 10. Phương sai và độ lệch chuẩn",
      "level": "N",
      "form": "1",
      "qtype": "SA",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 9",
      "figures": [],
      "stem": "Một mẫu số liệu ghép nhóm có độ lệch chuẩn bằng $1{,}2$. Tính phương sai của mẫu số liệu đó.",
      "options": [],
      "answer": "1,44",
      "solution": "Phương sai bằng bình phương độ lệch chuẩn: $s^2 = 1{,}2^2 = 1{,}44$.",
      "rawLatex": "\\begin{ex}%[2D3N2-1][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 9]\n\tMột mẫu số liệu ghép nhóm có độ lệch chuẩn bằng $1{,}2$. Tính phương sai của mẫu số liệu đó.\n\t\\shortans{1,44}\n\t\\loigiai{\n\t\tPhương sai bằng bình phương độ lệch chuẩn: $s^2 = 1{,}2^2 = 1{,}44$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "d970da0eb0",
      "id6": "2D3H2-2",
      "chapter": "2D3",
      "chapterName": "Chương III",
      "lesson": "2",
      "lessonName": "Bài 10. Phương sai và độ lệch chuẩn",
      "level": "H",
      "form": "2",
      "qtype": "SA",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 9",
      "figures": [],
      "stem": "Bác Hải đo chiều cao của $50$ cây giống được lựa chọn ngẫu nhiên. Kết quả được ghi lại trong bảng số liệu ghép nhóm dưới đây.\n\t\n\t\t\\renewcommand{\\arraystretch}{1.2}\n\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tNhóm & $[15; 16)$ & $[16; 17)$ & $[17; 18)$ & $[18; 19)$ & $[19; 20)$ \\\\\n\t\t\t\\hline\n\t\t\tTần số & $6$ & $12$ & $18$ & $10$ & $4$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\n\tTính tỉ số giữa độ lệch chuẩn và số trung bình của mẫu số liệu ghép nhóm trên (làm tròn đến hàng phần trăm).",
      "options": [],
      "answer": "0,06",
      "solution": "Bảng tần số ghép nhóm:\n\t\t\\begin{center}\n\t\t\t\\renewcommand{\\arraystretch}{1.2}\n\t\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\t\\hline\n\t\t\t\tNhóm & $[15; 16)$ & $[16; 17)$ & $[17; 18)$ & $[18; 19)$ & $[19; 20)$ \\\\\n\t\t\t\t\\hline\n\t\t\t\tTần số & $6$ & $12$ & $18$ & $10$ & $4$ \\\\\n\t\t\t\t\\hline\n\t\t\t\\end{tabular}\n\t\t\\end{center}\n\t\tSố trung bình của mẫu số liệu ghép nhóm là\n\t\t$$\\overline{x} = \\dfrac{15{,}5 \\cdot 6 + 16{,}5 \\cdot 12 + 17{,}5 \\cdot 18 + 18{,}5 \\cdot 10 + 19{,}5 \\cdot 4}{50} = 17{,}38.$$\n\t\tPhương sai của mẫu số liệu ghép nhóm là\n\t\t\\begin{align*}\n\t\t\tS^2 &= \\dfrac{1}{50}\\left[6 \\cdot (15{,}5 - 17{,}38)^2 + 12 \\cdot (16{,}5 - 17{,}38)^2 + 18 \\cdot (17{,}5 - 17{,}38)^2\\right. \\\\\n\t\t\t&\\qquad \\left.+ 10 \\cdot (18{,}5 - 17{,}38)^2 + 4 \\cdot (19{,}5 - 17{,}38)^2\\right] = 1{,}2256.\n\t\t\\end{align*}\n\t\tĐộ lệch chuẩn của mẫu số liệu ghép nhóm là\n\t\t$$S = \\sqrt{\\dfrac{1}{50}\\left[6 \\cdot (15{,}5 - 17{,}38)^2 + \\dots + 4 \\cdot (19{,}5 - 17{,}38)^2\\right]} = \\sqrt{1{,}2256} \\approx 1{,}107068.$$\n\t\tTỉ số của độ lệch chuẩn và số trung bình của mẫu số liệu ghép nhóm trên là\n\t\t$$\\dfrac{S}{\\overline{x}} \\approx \\dfrac{1{,}107068}{17{,}38} \\approx 0{,}06.$$",
      "rawLatex": "\\begin{ex}%[2D3H2-2][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 9]\n\tBác Hải đo chiều cao của $50$ cây giống được lựa chọn ngẫu nhiên. Kết quả được ghi lại trong bảng số liệu ghép nhóm dưới đây.\n\t\\begin{center}\n\t\t\\renewcommand{\\arraystretch}{1.2}\n\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tNhóm & $[15; 16)$ & $[16; 17)$ & $[17; 18)$ & $[18; 19)$ & $[19; 20)$ \\\\\n\t\t\t\\hline\n\t\t\tTần số & $6$ & $12$ & $18$ & $10$ & $4$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\\end{center}\n\tTính tỉ số giữa độ lệch chuẩn và số trung bình của mẫu số liệu ghép nhóm trên (làm tròn đến hàng phần trăm).\n\t\\shortans{0,06}\n\t\\loigiai{\n\t\tBảng tần số ghép nhóm:\n\t\t\\begin{center}\n\t\t\t\\renewcommand{\\arraystretch}{1.2}\n\t\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\t\\hline\n\t\t\t\tNhóm & $[15; 16)$ & $[16; 17)$ & $[17; 18)$ & $[18; 19)$ & $[19; 20)$ \\\\\n\t\t\t\t\\hline\n\t\t\t\tTần số & $6$ & $12$ & $18$ & $10$ & $4$ \\\\\n\t\t\t\t\\hline\n\t\t\t\\end{tabular}\n\t\t\\end{center}\n\t\tSố trung bình của mẫu số liệu ghép nhóm là\n\t\t$$\\overline{x} = \\dfrac{15{,}5 \\cdot 6 + 16{,}5 \\cdot 12 + 17{,}5 \\cdot 18 + 18{,}5 \\cdot 10 + 19{,}5 \\cdot 4}{50} = 17{,}38.$$\n\t\tPhương sai của mẫu số liệu ghép nhóm là\n\t\t\\begin{align*}\n\t\t\tS^2 &= \\dfrac{1}{50}\\left[6 \\cdot (15{,}5 - 17{,}38)^2 + 12 \\cdot (16{,}5 - 17{,}38)^2 + 18 \\cdot (17{,}5 - 17{,}38)^2\\right. \\\\\n\t\t\t&\\qquad \\left.+ 10 \\cdot (18{,}5 - 17{,}38)^2 + 4 \\cdot (19{,}5 - 17{,}38)^2\\right] = 1{,}2256.\n\t\t\\end{align*}\n\t\tĐộ lệch chuẩn của mẫu số liệu ghép nhóm là\n\t\t$$S = \\sqrt{\\dfrac{1}{50}\\left[6 \\cdot (15{,}5 - 17{,}38)^2 + \\dots + 4 \\cdot (19{,}5 - 17{,}38)^2\\right]} = \\sqrt{1{,}2256} \\approx 1{,}107068.$$\n\t\tTỉ số của độ lệch chuẩn và số trung bình của mẫu số liệu ghép nhóm trên là\n\t\t$$\\dfrac{S}{\\overline{x}} \\approx \\dfrac{1{,}107068}{17{,}38} \\approx 0{,}06.$$\n\t}\n\\end{ex}"
    },
    {
      "uid": "c9da4c6126",
      "id6": "2D3H2-2",
      "chapter": "2D3",
      "chapterName": "Chương III",
      "lesson": "2",
      "lessonName": "Bài 10. Phương sai và độ lệch chuẩn",
      "level": "H",
      "form": "2",
      "qtype": "SA",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 9",
      "figures": [],
      "stem": "Bảng dưới đây thống kê cự li ném tạ của một vận động viên.\n\t\n\t\t\\renewcommand{\\arraystretch}{1.2}\n\t\t\\setlength{\\tabcolsep}{5pt}\n\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tCự li (m) & $[19; 19{,}5)$ & $[19{,}5; 20)$ & $[20; 20{,}5)$ & $[20{,}5; 21)$ & $[21; 21{,}5)$ \\\\\n\t\t\t\\hline\n\t\t\tTần số & $13$ & $45$ & $24$ & $12$ & $6$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\n\tPhương sai của mẫu số liệu ghép nhóm trên bằng bao nhiêu? (Kết quả làm tròn đến hàng phần trăm)",
      "options": [],
      "answer": "0,28",
      "solution": "Cỡ mẫu $n = 100$.\\\\\n\t\tSố trung bình:\n\t\t\\begin{align*}\n\t\t\t\\overline{x} &= \\dfrac{13 \\cdot 19{,}25 + 45 \\cdot 19{,}75 + 24 \\cdot 20{,}25 + 12 \\cdot 20{,}75 + 6 \\cdot 21{,}25}{100} \\\\\n\t\t\t&= 20{,}015.\n\t\t\\end{align*}\n\t\tPhương sai:\n\t\t\\begin{align*}\n\t\t\tS^2 &= \\dfrac{13 \\cdot 19{,}25^2 + 45 \\cdot 19{,}75^2 + 24 \\cdot 20{,}25^2 + 12 \\cdot 20{,}75^2 + 6 \\cdot 21{,}25^2}{100} - 20{,}015^2 \\\\\n\t\t\t&\\approx 0{,}28.\n\t\t\\end{align*}",
      "rawLatex": "\\begin{ex}%[2D3H2-2][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 9]\n\tBảng dưới đây thống kê cự li ném tạ của một vận động viên.\n\t\\begin{center}\n\t\t\\renewcommand{\\arraystretch}{1.2}\n\t\t\\setlength{\\tabcolsep}{5pt}\n\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tCự li (m) & $[19; 19{,}5)$ & $[19{,}5; 20)$ & $[20; 20{,}5)$ & $[20{,}5; 21)$ & $[21; 21{,}5)$ \\\\\n\t\t\t\\hline\n\t\t\tTần số & $13$ & $45$ & $24$ & $12$ & $6$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\\end{center}\n\tPhương sai của mẫu số liệu ghép nhóm trên bằng bao nhiêu? (Kết quả làm tròn đến hàng phần trăm)\n\t\\shortans{0,28}\n\t\\loigiai{\n\t\tCỡ mẫu $n = 100$.\\\\\n\t\tSố trung bình:\n\t\t\\begin{align*}\n\t\t\t\\overline{x} &= \\dfrac{13 \\cdot 19{,}25 + 45 \\cdot 19{,}75 + 24 \\cdot 20{,}25 + 12 \\cdot 20{,}75 + 6 \\cdot 21{,}25}{100} \\\\\n\t\t\t&= 20{,}015.\n\t\t\\end{align*}\n\t\tPhương sai:\n\t\t\\begin{align*}\n\t\t\tS^2 &= \\dfrac{13 \\cdot 19{,}25^2 + 45 \\cdot 19{,}75^2 + 24 \\cdot 20{,}25^2 + 12 \\cdot 20{,}75^2 + 6 \\cdot 21{,}25^2}{100} - 20{,}015^2 \\\\\n\t\t\t&\\approx 0{,}28.\n\t\t\\end{align*}\n\t}\n\\end{ex}"
    },
    {
      "uid": "c476933b55",
      "id6": "2D3V2-2",
      "chapter": "2D3",
      "chapterName": "Chương III",
      "lesson": "2",
      "lessonName": "Bài 10. Phương sai và độ lệch chuẩn",
      "level": "V",
      "form": "2",
      "qtype": "SA",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 9",
      "figures": [],
      "stem": "Số tiền (đơn vị: nghìn đồng) mà $60$ khách hàng mua sách ở mỗi cửa hàng A, B trong một ngày được cho trong bảng sau:\n\t\n\t\t\\renewcommand{\\arraystretch}{1.2}\n\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\t\\textbf{Số tiền (nghìn đồng)} & $[40; 50)$ & $[50; 60)$ & $[60; 70)$ & $[70; 80)$ & $[80; 90)$ \\\\\n\t\t\t\\hline\n\t\t\tSố khách hàng cửa hàng A & $3$ & $6$ & $19$ & $23$ & $9$ \\\\\n\t\t\t\\hline\n\t\t\tSố khách hàng cửa hàng B & $5$ & $9$ & $15$ & $20$ & $11$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\n\tGọi $s_A^2$, $s_B^2$ lần lượt là phương sai của mẫu số liệu ghép nhóm của cửa hàng A, B. Tính $s_B^2 - s_A^2$ (làm tròn kết quả đến hàng phần mười).",
      "options": [],
      "answer": "35,3",
      "solution": "Giá trị đại diện các nhóm: $45$; $55$; $65$; $75$; $85$.\\\\\n\t\tCửa hàng A:\n\t\t$$\\overline{x}_A = \\dfrac{3 \\cdot 45 + 6 \\cdot 55 + 19 \\cdot 65 + 23 \\cdot 75 + 9 \\cdot 85}{60} = \\dfrac{4190}{60} \\approx 69{,}83;$$\n\t\t$$s_A^2 = \\dfrac{3 \\cdot 45^2 + 6 \\cdot 55^2 + 19 \\cdot 65^2 + 23 \\cdot 75^2 + 9 \\cdot 85^2}{60} - \\overline{x}_A^2 \\approx 104{,}97.$$\n\t\tCửa hàng B:\n\t\t$$\\overline{x}_B = \\dfrac{5 \\cdot 45 + 9 \\cdot 55 + 15 \\cdot 65 + 20 \\cdot 75 + 11 \\cdot 85}{60} = \\dfrac{4130}{60} \\approx 68{,}83;$$\n\t\t$$s_B^2 = \\dfrac{5 \\cdot 45^2 + 9 \\cdot 55^2 + 15 \\cdot 65^2 + 20 \\cdot 75^2 + 11 \\cdot 85^2}{60} - \\overline{x}_B^2 \\approx 140{,}31.$$\n\t\tSuy ra $s_B^2 - s_A^2 \\approx 140{,}31 - 104{,}97 \\approx 35{,}3$.",
      "rawLatex": "\\begin{ex}%[2D3V2-2][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 9]\n\tSố tiền (đơn vị: nghìn đồng) mà $60$ khách hàng mua sách ở mỗi cửa hàng A, B trong một ngày được cho trong bảng sau:\n\t\\begin{center}\n\t\t\\renewcommand{\\arraystretch}{1.2}\n\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\t\\textbf{Số tiền (nghìn đồng)} & $[40; 50)$ & $[50; 60)$ & $[60; 70)$ & $[70; 80)$ & $[80; 90)$ \\\\\n\t\t\t\\hline\n\t\t\tSố khách hàng cửa hàng A & $3$ & $6$ & $19$ & $23$ & $9$ \\\\\n\t\t\t\\hline\n\t\t\tSố khách hàng cửa hàng B & $5$ & $9$ & $15$ & $20$ & $11$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\\end{center}\n\tGọi $s_A^2$, $s_B^2$ lần lượt là phương sai của mẫu số liệu ghép nhóm của cửa hàng A, B. Tính $s_B^2 - s_A^2$ (làm tròn kết quả đến hàng phần mười).\n\t\\shortans{35,3}\n\t\\loigiai{\n\t\tGiá trị đại diện các nhóm: $45$; $55$; $65$; $75$; $85$.\\\\\n\t\tCửa hàng A:\n\t\t$$\\overline{x}_A = \\dfrac{3 \\cdot 45 + 6 \\cdot 55 + 19 \\cdot 65 + 23 \\cdot 75 + 9 \\cdot 85}{60} = \\dfrac{4190}{60} \\approx 69{,}83;$$\n\t\t$$s_A^2 = \\dfrac{3 \\cdot 45^2 + 6 \\cdot 55^2 + 19 \\cdot 65^2 + 23 \\cdot 75^2 + 9 \\cdot 85^2}{60} - \\overline{x}_A^2 \\approx 104{,}97.$$\n\t\tCửa hàng B:\n\t\t$$\\overline{x}_B = \\dfrac{5 \\cdot 45 + 9 \\cdot 55 + 15 \\cdot 65 + 20 \\cdot 75 + 11 \\cdot 85}{60} = \\dfrac{4130}{60} \\approx 68{,}83;$$\n\t\t$$s_B^2 = \\dfrac{5 \\cdot 45^2 + 9 \\cdot 55^2 + 15 \\cdot 65^2 + 20 \\cdot 75^2 + 11 \\cdot 85^2}{60} - \\overline{x}_B^2 \\approx 140{,}31.$$\n\t\tSuy ra $s_B^2 - s_A^2 \\approx 140{,}31 - 104{,}97 \\approx 35{,}3$.\n\t}\n\\end{ex}"
    },
    {
      "uid": "b15bb86cd1",
      "id6": "2D3V2-2",
      "chapter": "2D3",
      "chapterName": "Chương III",
      "lesson": "2",
      "lessonName": "Bài 10. Phương sai và độ lệch chuẩn",
      "level": "V",
      "form": "2",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 9",
      "figures": [],
      "stem": "Số cuộc điện thoại một người thực hiện mỗi ngày trong $30$ ngày được chọn ngẫu nhiên được thống kê như sau.\n\t\n\t\t\\renewcommand{\\arraystretch}{1.2}\n\t\t\\setlength{\\tabcolsep}{5pt}\n\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tSố cuộc gọi & $[2{,}5; 5{,}5)$ & $[5{,}5; 8{,}5)$ & $[8{,}5; 11{,}5)$ & $[11{,}5; 14{,}5)$ & $[14{,}5; 17{,}5)$ \\\\\n\t\t\t\\hline\n\t\t\tSố ngày & $5$ & $13$ & $7$ & $3$ & $2$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\n\t\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\\item Tính số trung bình của mẫu số liệu.\n\t\t\\item Tính phương sai và độ lệch chuẩn (làm tròn đến hàng phần trăm).\n\t\t\\item Một ngày người đó thực hiện $17$ cuộc gọi. Số $17$ có phải là giá trị ngoại lệ của mẫu số liệu không?\n\t\\end{enumerate}",
      "options": [],
      "answer": "",
      "solution": "\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\t\\item Giá trị đại diện: $4$; $7$; $10$; $13$; $16$.\\\\\n\t\t\tSố trung bình: $\\overline{x} = \\dfrac{5 \\cdot 4 + 13 \\cdot 7 + 7 \\cdot 10 + 3 \\cdot 13 + 2 \\cdot 16}{30} = 8{,}4$.\n\t\t\t\\item Phương sai:\n\t\t\t\\begin{align*}\n\t\t\t\ts^2 &= \\dfrac{5 \\cdot 16 + 13 \\cdot 49 + 7 \\cdot 100 + 3 \\cdot 169 + 2 \\cdot 256}{30} - 8{,}4^2 \\\\\n\t\t\t\t&= \\dfrac{2\\,436}{30} - 70{,}56 = 10{,}64.\n\t\t\t\\end{align*}\n\t\t\tĐộ lệch chuẩn: $s = \\sqrt{10{,}64} \\approx 3{,}26$.\n\t\t\t\\item Ta có $Q_1 = 5{,}5 + \\dfrac{7{,}5 - 5}{13} \\cdot 3 = \\dfrac{79}{13}$, $Q_3 = 8{,}5 + \\dfrac{22{,}5 - 18}{7} \\cdot 3 = \\dfrac{73}{7}$, $\\Delta_Q = \\dfrac{396}{91}$.\\\\\n\t\t\tSuy ra $Q_3 + 1{,}5\\Delta_Q = \\dfrac{1\\,543}{91} \\approx 16{,}96 < 17$ nên $17$ là giá trị ngoại lệ.\n\t\t\\end{enumerate}",
      "rawLatex": "\\begin{ex}%[2D3V2-2][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 9]\n\tSố cuộc điện thoại một người thực hiện mỗi ngày trong $30$ ngày được chọn ngẫu nhiên được thống kê như sau.\n\t\\begin{center}\n\t\t\\renewcommand{\\arraystretch}{1.2}\n\t\t\\setlength{\\tabcolsep}{5pt}\n\t\t\\begin{tabular}{|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tSố cuộc gọi & $[2{,}5; 5{,}5)$ & $[5{,}5; 8{,}5)$ & $[8{,}5; 11{,}5)$ & $[11{,}5; 14{,}5)$ & $[14{,}5; 17{,}5)$ \\\\\n\t\t\t\\hline\n\t\t\tSố ngày & $5$ & $13$ & $7$ & $3$ & $2$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\\end{center}\n\t\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\\item Tính số trung bình của mẫu số liệu.\n\t\t\\item Tính phương sai và độ lệch chuẩn (làm tròn đến hàng phần trăm).\n\t\t\\item Một ngày người đó thực hiện $17$ cuộc gọi. Số $17$ có phải là giá trị ngoại lệ của mẫu số liệu không?\n\t\\end{enumerate}\n\t\\loigiai{\n\t\t\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\t\\item Giá trị đại diện: $4$; $7$; $10$; $13$; $16$.\\\\\n\t\t\tSố trung bình: $\\overline{x} = \\dfrac{5 \\cdot 4 + 13 \\cdot 7 + 7 \\cdot 10 + 3 \\cdot 13 + 2 \\cdot 16}{30} = 8{,}4$.\n\t\t\t\\item Phương sai:\n\t\t\t\\begin{align*}\n\t\t\t\ts^2 &= \\dfrac{5 \\cdot 16 + 13 \\cdot 49 + 7 \\cdot 100 + 3 \\cdot 169 + 2 \\cdot 256}{30} - 8{,}4^2 \\\\\n\t\t\t\t&= \\dfrac{2\\,436}{30} - 70{,}56 = 10{,}64.\n\t\t\t\\end{align*}\n\t\t\tĐộ lệch chuẩn: $s = \\sqrt{10{,}64} \\approx 3{,}26$.\n\t\t\t\\item Ta có $Q_1 = 5{,}5 + \\dfrac{7{,}5 - 5}{13} \\cdot 3 = \\dfrac{79}{13}$, $Q_3 = 8{,}5 + \\dfrac{22{,}5 - 18}{7} \\cdot 3 = \\dfrac{73}{7}$, $\\Delta_Q = \\dfrac{396}{91}$.\\\\\n\t\t\tSuy ra $Q_3 + 1{,}5\\Delta_Q = \\dfrac{1\\,543}{91} \\approx 16{,}96 < 17$ nên $17$ là giá trị ngoại lệ.\n\t\t\\end{enumerate}\n\t}\n\\end{ex}"
    },
    {
      "uid": "50fcd28daa",
      "id6": "2D3V2-2",
      "chapter": "2D3",
      "chapterName": "Chương III",
      "lesson": "2",
      "lessonName": "Bài 10. Phương sai và độ lệch chuẩn",
      "level": "V",
      "form": "2",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 9",
      "figures": [],
      "stem": "Kết quả nhảy xa (m) của hai vận động viên nữ trong $30$ lần nhảy được cho trong bảng sau.\n\t\n\t\t\\renewcommand{\\arraystretch}{1.2}\n\t\t\\setlength{\\tabcolsep}{4pt}\n\t\t\\begin{tabular}{|c|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tKết quả (m) & $[3; 3{,}5)$ & $[3{,}5; 4)$ & $[4; 4{,}5)$ & $[4{,}5; 5)$ & $[5; 5{,}5)$ & $[5{,}5; 6)$ \\\\\n\t\t\t\\hline\n\t\t\tVận động viên 1 & $2$ & $3$ & $5$ & $8$ & $7$ & $5$ \\\\\n\t\t\t\\hline\n\t\t\tVận động viên 2 & $1$ & $2$ & $6$ & $7$ & $10$ & $4$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\n\t\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\\item Tính số trung bình của mỗi mẫu số liệu ghép nhóm (làm tròn đến hàng phần trăm).\n\t\t\\item Tính độ lệch chuẩn của mỗi mẫu số liệu ghép nhóm (làm tròn đến hàng phần trăm).\n\t\t\\item Vận động viên nào có thành tích trung bình tốt hơn? Vận động viên nào có thành tích đồng đều hơn?\n\t\\end{enumerate}",
      "options": [],
      "answer": "",
      "solution": "\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\t\\item Mẫu 1:\n\t\t\t\\begin{align*}\n\t\t\t\t\\overline{x}_1 &= \\dfrac{2 \\cdot 3{,}25 + 3 \\cdot 3{,}75 + 5 \\cdot 4{,}25 + 8 \\cdot 4{,}75 + 7 \\cdot 5{,}25 + 5 \\cdot 5{,}75}{30} \\\\\n\t\t\t\t&= \\dfrac{142{,}5}{30} = 4{,}75.\n\t\t\t\\end{align*}\n\t\t\tMẫu 2:\n\t\t\t\\begin{align*}\n\t\t\t\t\\overline{x}_2 &= \\dfrac{1 \\cdot 3{,}25 + 2 \\cdot 3{,}75 + 6 \\cdot 4{,}25 + 7 \\cdot 4{,}75 + 10 \\cdot 5{,}25 + 4 \\cdot 5{,}75}{30} \\\\\n\t\t\t\t&= \\dfrac{145}{30} \\approx 4{,}83.\n\t\t\t\\end{align*}\n\t\t\t\\item Mẫu 1:\n\t\t\t$$s_1^2 = \\dfrac{1}{n}\\left(n_1 c_1^2 + n_2 c_2^2 + \\dots\\right) - \\overline{x}_1^2 = \\dfrac{692{,}375}{30} - (4{,}75)^2 \\approx 0{,}52,$$\n\t\t\tsuy ra $s_1 \\approx 0{,}72$.\\\\\n\t\t\tMẫu 2:\n\t\t\t$$s_2^2 = \\dfrac{1}{n}\\left(n_1 c_1^2 + n_2 c_2^2 + \\dots\\right) - \\overline{x}_2^2 = \\dfrac{712{,}875}{30} - \\left(\\dfrac{145}{30}\\right)^2 \\approx 0{,}40,$$\n\t\t\tsuy ra $s_2 \\approx 0{,}63$.\n\t\t\t\\item Vì $\\overline{x}_1 = 4{,}75$ và $\\overline{x}_2 \\approx 4{,}83$ nên xét theo thành tích trung bình, vận động viên $2$ có kết quả tốt hơn.\\\\\n\t\t\tVì $s_1 \\approx 0{,}72 > s_2 \\approx 0{,}63$ nên vận động viên $2$ có kết quả đồng đều (ổn định) hơn.\n\t\t\\end{enumerate}",
      "rawLatex": "\\begin{ex}%[2D3V2-2][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 9]\n\tKết quả nhảy xa (m) của hai vận động viên nữ trong $30$ lần nhảy được cho trong bảng sau.\n\t\\begin{center}\n\t\t\\renewcommand{\\arraystretch}{1.2}\n\t\t\\setlength{\\tabcolsep}{4pt}\n\t\t\\begin{tabular}{|c|c|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tKết quả (m) & $[3; 3{,}5)$ & $[3{,}5; 4)$ & $[4; 4{,}5)$ & $[4{,}5; 5)$ & $[5; 5{,}5)$ & $[5{,}5; 6)$ \\\\\n\t\t\t\\hline\n\t\t\tVận động viên 1 & $2$ & $3$ & $5$ & $8$ & $7$ & $5$ \\\\\n\t\t\t\\hline\n\t\t\tVận động viên 2 & $1$ & $2$ & $6$ & $7$ & $10$ & $4$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\\end{center}\n\t\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\\item Tính số trung bình của mỗi mẫu số liệu ghép nhóm (làm tròn đến hàng phần trăm).\n\t\t\\item Tính độ lệch chuẩn của mỗi mẫu số liệu ghép nhóm (làm tròn đến hàng phần trăm).\n\t\t\\item Vận động viên nào có thành tích trung bình tốt hơn? Vận động viên nào có thành tích đồng đều hơn?\n\t\\end{enumerate}\n\t\\loigiai{\n\t\t\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\t\\item Mẫu 1:\n\t\t\t\\begin{align*}\n\t\t\t\t\\overline{x}_1 &= \\dfrac{2 \\cdot 3{,}25 + 3 \\cdot 3{,}75 + 5 \\cdot 4{,}25 + 8 \\cdot 4{,}75 + 7 \\cdot 5{,}25 + 5 \\cdot 5{,}75}{30} \\\\\n\t\t\t\t&= \\dfrac{142{,}5}{30} = 4{,}75.\n\t\t\t\\end{align*}\n\t\t\tMẫu 2:\n\t\t\t\\begin{align*}\n\t\t\t\t\\overline{x}_2 &= \\dfrac{1 \\cdot 3{,}25 + 2 \\cdot 3{,}75 + 6 \\cdot 4{,}25 + 7 \\cdot 4{,}75 + 10 \\cdot 5{,}25 + 4 \\cdot 5{,}75}{30} \\\\\n\t\t\t\t&= \\dfrac{145}{30} \\approx 4{,}83.\n\t\t\t\\end{align*}\n\t\t\t\\item Mẫu 1:\n\t\t\t$$s_1^2 = \\dfrac{1}{n}\\left(n_1 c_1^2 + n_2 c_2^2 + \\dots\\right) - \\overline{x}_1^2 = \\dfrac{692{,}375}{30} - (4{,}75)^2 \\approx 0{,}52,$$\n\t\t\tsuy ra $s_1 \\approx 0{,}72$.\\\\\n\t\t\tMẫu 2:\n\t\t\t$$s_2^2 = \\dfrac{1}{n}\\left(n_1 c_1^2 + n_2 c_2^2 + \\dots\\right) - \\overline{x}_2^2 = \\dfrac{712{,}875}{30} - \\left(\\dfrac{145}{30}\\right)^2 \\approx 0{,}40,$$\n\t\t\tsuy ra $s_2 \\approx 0{,}63$.\n\t\t\t\\item Vì $\\overline{x}_1 = 4{,}75$ và $\\overline{x}_2 \\approx 4{,}83$ nên xét theo thành tích trung bình, vận động viên $2$ có kết quả tốt hơn.\\\\\n\t\t\tVì $s_1 \\approx 0{,}72 > s_2 \\approx 0{,}63$ nên vận động viên $2$ có kết quả đồng đều (ổn định) hơn.\n\t\t\\end{enumerate}\n\t}\n\\end{ex}"
    },
    {
      "uid": "51d926d1f9",
      "id6": "2D3V2-2",
      "chapter": "2D3",
      "chapterName": "Chương III",
      "lesson": "2",
      "lessonName": "Bài 10. Phương sai và độ lệch chuẩn",
      "level": "V",
      "form": "2",
      "qtype": "MC",
      "source": "Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 9",
      "figures": [],
      "stem": "Thời gian hoàn thành bài kiểm tra môn Toán (phút) của học sinh hai lớp 12A và 12B được ghi lại ở bảng sau.\n\t\n\t\t\\renewcommand{\\arraystretch}{1.2}\n\t\t\\begin{tabular}{|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tThời gian (phút) & $[25; 30)$ & $[30; 35)$ & $[35; 40)$ & $[40; 45)$ \\\\\n\t\t\t\\hline\n\t\t\tLớp 12A & $7$ & $16$ & $15$ & $4$ \\\\\n\t\t\t\\hline\n\t\t\tLớp 12B & $5$ & $14$ & $17$ & $6$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\n\t\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\\item Tính số trung bình của mỗi mẫu số liệu ghép nhóm (làm tròn đến hàng phần nghìn).\n\t\t\\item Tính độ lệch chuẩn của mỗi mẫu số liệu ghép nhóm (làm tròn đến hàng phần nghìn).\n\t\t\\item Học sinh lớp nào làm bài nhanh hơn (theo số trung bình)? Học sinh lớp nào có tốc độ làm bài đồng đều hơn (theo độ lệch chuẩn)?\n\t\\end{enumerate}",
      "options": [],
      "answer": "",
      "solution": "\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\t\\item Mẫu A:\n\t\t\t$$\\overline{x}_A = \\dfrac{7 \\cdot 27{,}5 + 16 \\cdot 32{,}5 + 15 \\cdot 37{,}5 + 4 \\cdot 42{,}5}{42} = \\dfrac{1445}{42} \\approx 34{,}405.$$\n\t\t\tMẫu B:\n\t\t\t$$\\overline{x}_B = \\dfrac{5 \\cdot 27{,}5 + 14 \\cdot 32{,}5 + 17 \\cdot 37{,}5 + 6 \\cdot 42{,}5}{42} = \\dfrac{1485}{42} \\approx 35{,}357.$$\n\t\t\t\\item Mẫu A:\n\t\t\t$$s_A^2 = \\dfrac{1}{n}\\left(n_1 c_1^2 + n_2 c_2^2 + \\dots\\right) - \\overline{x}_A^2 = \\dfrac{50\\,512{,}5}{42} - \\left(\\dfrac{1445}{42}\\right)^2 \\approx 18{,}991,$$\n\t\t\tsuy ra $s_A \\approx 4{,}358$.\\\\\n\t\t\tMẫu B:\n\t\t\t$$s_B^2 = \\dfrac{1}{n}\\left(n_1 c_1^2 + n_2 c_2^2 + \\dots\\right) - \\overline{x}_B^2 = \\dfrac{53\\,312{,}5}{42} - \\left(\\dfrac{1485}{42}\\right)^2 \\approx 19{,}218,$$\n\t\t\tsuy ra $s_B \\approx 4{,}384$.\n\t\t\t\\item Vì $\\overline{x}_A \\approx 34{,}405$ và $\\overline{x}_B \\approx 35{,}357$ nên xét theo số trung bình, lớp 12A có kết quả tốt hơn.\\\\\n\t\t\tVì $s_A \\approx 4{,}358 < s_B \\approx 4{,}384$ nên lớp 12A có kết quả đồng đều (ổn định) hơn. (Thời gian càng nhỏ càng tốt.)\n\t\t\\end{enumerate}",
      "rawLatex": "\\begin{ex}%[2D3V2-2][Nguồn: Đề cương HK1 Toán 12 2026-2027 - Iris Math - Chủ đề 9]\n\tThời gian hoàn thành bài kiểm tra môn Toán (phút) của học sinh hai lớp 12A và 12B được ghi lại ở bảng sau.\n\t\\begin{center}\n\t\t\\renewcommand{\\arraystretch}{1.2}\n\t\t\\begin{tabular}{|c|c|c|c|c|}\n\t\t\t\\hline\n\t\t\tThời gian (phút) & $[25; 30)$ & $[30; 35)$ & $[35; 40)$ & $[40; 45)$ \\\\\n\t\t\t\\hline\n\t\t\tLớp 12A & $7$ & $16$ & $15$ & $4$ \\\\\n\t\t\t\\hline\n\t\t\tLớp 12B & $5$ & $14$ & $17$ & $6$ \\\\\n\t\t\t\\hline\n\t\t\\end{tabular}\n\t\\end{center}\n\t\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\\item Tính số trung bình của mỗi mẫu số liệu ghép nhóm (làm tròn đến hàng phần nghìn).\n\t\t\\item Tính độ lệch chuẩn của mỗi mẫu số liệu ghép nhóm (làm tròn đến hàng phần nghìn).\n\t\t\\item Học sinh lớp nào làm bài nhanh hơn (theo số trung bình)? Học sinh lớp nào có tốc độ làm bài đồng đều hơn (theo độ lệch chuẩn)?\n\t\\end{enumerate}\n\t\\loigiai{\n\t\t\\begin{enumerate}[label=\\textbf{\\alph*)}, leftmargin=1.8em, itemsep=2pt, topsep=2pt]\n\t\t\t\\item Mẫu A:\n\t\t\t$$\\overline{x}_A = \\dfrac{7 \\cdot 27{,}5 + 16 \\cdot 32{,}5 + 15 \\cdot 37{,}5 + 4 \\cdot 42{,}5}{42} = \\dfrac{1445}{42} \\approx 34{,}405.$$\n\t\t\tMẫu B:\n\t\t\t$$\\overline{x}_B = \\dfrac{5 \\cdot 27{,}5 + 14 \\cdot 32{,}5 + 17 \\cdot 37{,}5 + 6 \\cdot 42{,}5}{42} = \\dfrac{1485}{42} \\approx 35{,}357.$$\n\t\t\t\\item Mẫu A:\n\t\t\t$$s_A^2 = \\dfrac{1}{n}\\left(n_1 c_1^2 + n_2 c_2^2 + \\dots\\right) - \\overline{x}_A^2 = \\dfrac{50\\,512{,}5}{42} - \\left(\\dfrac{1445}{42}\\right)^2 \\approx 18{,}991,$$\n\t\t\tsuy ra $s_A \\approx 4{,}358$.\\\\\n\t\t\tMẫu B:\n\t\t\t$$s_B^2 = \\dfrac{1}{n}\\left(n_1 c_1^2 + n_2 c_2^2 + \\dots\\right) - \\overline{x}_B^2 = \\dfrac{53\\,312{,}5}{42} - \\left(\\dfrac{1485}{42}\\right)^2 \\approx 19{,}218,$$\n\t\t\tsuy ra $s_B \\approx 4{,}384$.\n\t\t\t\\item Vì $\\overline{x}_A \\approx 34{,}405$ và $\\overline{x}_B \\approx 35{,}357$ nên xét theo số trung bình, lớp 12A có kết quả tốt hơn.\\\\\n\t\t\tVì $s_A \\approx 4{,}358 < s_B \\approx 4{,}384$ nên lớp 12A có kết quả đồng đều (ổn định) hơn. (Thời gian càng nhỏ càng tốt.)\n\t\t\\end{enumerate}\n\t}\n\\end{ex}"
    },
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
