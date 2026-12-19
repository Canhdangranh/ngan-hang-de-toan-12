// Tự động sinh bởi scripts/bank_manager.py sync
window.BANK_DATA = {
  "total": 44,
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
    }
  ]
};
