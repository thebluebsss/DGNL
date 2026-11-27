import { KnowledgeDomain } from '../types/knowledge';

export const mathDomain: KnowledgeDomain = {
  id: 'math',
  index: '01',
  title: 'Toán học & Xử lý số liệu',
  shortTitle: 'Toán & Số liệu',
  description:
    'Hệ thống đầy đủ Giải tích, Mũ – Lôgarit, Xác suất – Thống kê, Hình học Oxy/Oxyz, Lý thuyết Đồ thị – Quy hoạch tuyến tính, Lượng giác – Giới hạn và Tư duy Logic – Phân tích số liệu theo cấu trúc V-ACT 2026 & HSA.',
  hsaShare: '50 câu (33,3%)',
  vactShare: '30 câu Toán + 12 câu Logic & Phân tích số liệu',
  accentTextClass: 'text-[#1D4ED8]',
  topics: [
    {
      id: 'math-functions',
      domainId: 'math',
      index: '1.1',
      title: 'Hàm số, Đạo hàm & Khảo sát hàm số',
      subtitle: 'Đơn điệu, cực trị, GTLN–GTNN, tiệm cận và tương giao đồ thị',
      examTarget: 'HSA & V-ACT',
      weightNote: 'Xuất hiện thường xuyên 6–9 câu mỗi đề (câu chùm 3 câu V-ACT)',
      overview:
        'Chuyên đề nền tảng của phần Toán học trong cả HSA và V-ACT. Đề thi kiểm tra bản chất dấu đạo hàm, bài toán tham số $m$ trên hàm bậc ba, tìm GTLN–GTNN trên đoạn $[a; b]$, tương giao đồ thị và bất phương trình chứa đạo hàm cấp 1, cấp 2.',
      sections: [
        {
          id: 'math-func-monotonicity',
          title: '1. Tính đơn điệu, Cực trị và Đạo hàm cấp cao',
          summary:
            'Xác định khoảng đồng biến, nghịch biến, điểm cực trị và điều kiện đơn điệu trên $\\mathbb{R}$ dựa vào dấu của $f\'(x)$ và $f\'\'(x)$.',
          keyPoints: [
            'Hàm số $y = f(x)$ đồng biến trên $K$ khi $f\'(x) \\ge 0\\;\\forall x \\in K$ (và $f\'(x)=0$ tại hữu hạn điểm); nghịch biến khi $f\'(x) \\le 0\\;\\forall x \\in K$.',
            'Điểm $x_0$ là điểm cực trị khi $f\'(x)$ đổi dấu qua $x_0$. Quy tắc cấp hai: nếu $f\'(x_0) = 0$ và $f\'\'(x_0) < 0$ thì $x_0$ là cực đại; nếu $f\'\'(x_0) > 0$ thì $x_0$ là cực tiểu.',
            'Hàm bậc ba $y = ax^3 + bx^2 + cx + d$ ($a > 0$) KHÔNG BAO GIỜ nghịch biến trên toàn tập $\\mathbb{R}$ vì $\\lim_{x\\to +\\infty} y = +\\infty$ (bẫy hay gặp ở câu hỏi tham số $m$).',
            'Đạo hàm tích hàm mũ hay ra: $(x\\,e^x)\' = (x + 1)e^x$ và $(x\\,e^x)\'\' = (x + 2)e^x$.'
          ],
          formulas: [
            {
              label: 'Hàm bậc ba đơn điệu trên ℝ',
              expression: '$$y = ax^3 + bx^2 + cx + d \\; (a \\neq 0) \\text{ đơn điệu trên } \\mathbb{R} \\iff \\Delta_{y\'} = b^2 - 3ac \\le 0$$',
              note: 'Đồng biến khi $a > 0$, nghịch biến khi $a < 0$. Có 2 cực trị khi $b^2 - 3ac > 0$.'
            },
            {
              label: 'Hàm phân thức nhất biến',
              expression: '$$y = \\frac{ax + b}{cx + d} \\implies y\' = \\frac{ad - bc}{(cx + d)^2}$$',
              note: 'Đồng biến trên từng khoảng xác định $\\iff ad - bc > 0$ (tuyệt đối không có dấu bằng).'
            }
          ],
          solveTip:
            'Với chùm câu hỏi tương giao hàm bậc ba $-x^3 + 3x = m$ có 3 nghiệm phân biệt: tìm nhanh cực tiểu $y_{\\text{CT}}$ và cực đại $y_{\\text{CĐ}}$ của vế trái, sau đó kẹp ngay $y_{\\text{CT}} < m < y_{\\text{CĐ}}$.',
          examTrap:
            'Phân biệt rõ "điểm cực đại của hàm số" ($x_0$), "giá trị cực đại" ($y_0$) và "điểm cực đại của đồ thị" $(x_0; y_0)$. Khi hỏi nghịch biến trên $\\mathbb{R}$ với hệ số $a > 0$ cố định thì tập tham số là rỗng ($m \\in \\varnothing$).'
        },
        {
          id: 'math-func-extrema-asymptote',
          title: '2. Giá trị lớn nhất – nhỏ nhất và Đường tiệm cận',
          summary:
            'Tìm GTLN–GTNN trên đoạn $[a; b]$ bằng cách so sánh giá trị đầu mút và nhận diện 3 loại đường tiệm cận (đứng, ngang, xiên).',
          keyPoints: [
            'Tìm GTLN, GTNN của hàm liên tục trên $[a; b]$: giải $f\'(x) = 0$ lấy các nghiệm $x_i \\in (a; b)$, tính $f(a), f(b), f(x_i)$ rồi so sánh.',
            'Tiệm cận ngang $y = y_0$ khi $\\lim_{x \\to +\\infty} f(x) = y_0$ hoặc $\\lim_{x \\to -\\infty} f(x) = y_0$.',
            'Tiệm cận đứng $x = x_0$ khi một trong các giới hạn một phía $\\lim_{x \\to x_0^+} f(x)$ hoặc $\\lim_{x \\to x_0^-} f(x)$ bằng $\\pm\\infty$.',
            'Tiệm cận xiên $y = ax + b$ ($a \\neq 0$) xuất hiện ở hàm phân thức có bậc tử lớn hơn bậc mẫu đúng $1$ đơn vị.'
          ],
          table: {
            caption: 'Bảng nhận diện nhanh tiệm cận các dạng hàm thường gặp',
            headers: ['Dạng hàm số', 'Tiệm cận đứng', 'Tiệm cận ngang / xiên', 'Điều kiện'],
            rows: [
              ['$y = \\frac{ax + b}{cx + d}$', '$x = -\\frac{d}{c}$', 'TCN: $y = \\frac{a}{c}$', '$c \\neq 0,\\; ad - bc \\neq 0$'],
              ['$y = \\frac{ax^2 + bx + c}{mx + n}$', '$x = -\\frac{n}{m}$', 'TCX: chia đa thức lấy thương $y = px + q$', 'Nghiệm mẫu không là nghiệm tử'],
              ['$y = \\frac{P(x)}{Q(x)}$ (bậc $P <$ bậc $Q$)', 'Nghiệm $Q(x)=0$ không bị triệt tiêu', 'TCN: $y = 0$', 'Tồn tại $x \\to \\pm\\infty$']
            ]
          }
        }
      ],
      examples: [
        {
          id: 'ex-math-func-1',
          topicId: 'math-functions',
          domainId: 'math',
          code: 'TOÁN-01',
          difficulty: 'Thông hiểu',
          examTarget: 'HSA & V-ACT',
          question:
            'Gọi $M$ và $m$ lần lượt là giá trị lớn nhất và giá trị nhỏ nhất của hàm số $f(x) = x^3 - 3x^2 - 9x + 5$ trên đoạn $[-2; 2]$. Tính giá trị biểu thức $T = M + m$.',
          options: [
            { label: 'A', text: '$T = -7$' },
            { label: 'B', text: '$T = 13$' },
            { label: 'C', text: '$T = -14$' },
            { label: 'D', text: '$T = 7$' }
          ],
          correctAnswer: 'A',
          solutionSteps: [
            'Bước 1: Hàm số $f(x)$ liên tục trên $[-2; 2]$. Tính đạo hàm: $f\'(x) = 3x^2 - 6x - 9 = 3(x^2 - 2x - 3)$.',
            'Bước 2: Giải $f\'(x) = 0 \\iff x = -1 \\in [-2; 2]$ (nhận) hoặc $x = 3 \\notin [-2; 2]$ (loại).',
            'Bước 3: Tính giá trị tại các điểm cần xét: $f(-2) = 3$, $f(-1) = 10$, $f(2) = -17$.',
            'Bước 4: Suy ra $M = 10$ và $m = -17$. Vậy $T = M + m = 10 + (-17) = -7$. Chọn A.'
          ],
          keyTakeaway:
            'Luôn loại ngay nghiệm đạo hàm nằm ngoài đoạn $[a; b]$ trước khi tính giá trị để tránh chọn nhầm cực trị ngoài miền xét.'
        },
        {
          id: 'ex-math-func-2',
          topicId: 'math-functions',
          domainId: 'math',
          code: 'TOÁN-02',
          difficulty: 'Vận dụng',
          examTarget: 'HSA & V-ACT',
          question:
            'Tìm tất cả các giá trị thực của tham số $m$ để hàm số $y = \\frac{1}{3}x^3 - mx^2 + (m^2 - 4)x + 3$ đạt cực đại tại $x = 3$.',
          options: [
            { label: 'A', text: '$m = 1$ hoặc $m = 5$' },
            { label: 'B', text: '$m = 1$' },
            { label: 'C', text: '$m = 5$' },
            { label: 'D', text: '$m = -1$' }
          ],
          correctAnswer: 'C',
          solutionSteps: [
            'Bước 1: Tính đạo hàm cấp một và cấp hai: $y\' = x^2 - 2mx + m^2 - 4$ và $y\'\' = 2x - 2m$.',
            'Bước 2: Điều kiện cần để đạt cực trị tại $x = 3$: $y\'(3) = 0 \\iff m^2 - 6m + 5 = 0 \\iff m = 1$ hoặc $m = 5$.',
            'Bước 3: Kiểm tra điều kiện đủ để đạt cực đại ($y\'\'(3) < 0$): với $m = 1$ thì $y\'\'(3) = 4 > 0$ (cực tiểu, loại); với $m = 5$ thì $y\'\'(3) = -4 < 0$ (cực đại, nhận). Chọn C.'
          ],
          keyTakeaway:
            '$y\'(x_0) = 0$ chỉ là điều kiện cần. Với câu hỏi cực đại/cực tiểu của hàm đa thức, bắt buộc thử lại bằng dấu $y\'\'(x_0)$.'
        }
      ]
    },
    {
      id: 'math-log-integral',
      domainId: 'math',
      index: '1.2',
      title: 'Mũ – Lôgarit & Nguyên hàm – Tích phân',
      subtitle: 'Biểu diễn lôgarit theo tham số, lãi kép, tích phân đổi cận và diện tích – thể tích',
      examTarget: 'HSA & V-ACT',
      weightNote: 'Chiếm 6–8 câu, gồm bài biểu diễn lôgarit & tính diện tích từ f\'(x)',
      overview:
        'Kết hợp Mũ – Lôgarit (quy tắc đổi cơ số, biểu diễn $\\log_c d$ theo $a, b$, bài toán lãi suất thực tế) và Nguyên hàm – Tích phân (tính chất đổi cận, khôi phục hàm $f(x)$ từ $f\'(x)$ để tính diện tích hình phẳng).',
      sections: [
        {
          id: 'math-log-rules',
          title: '1. Quy tắc Lũy thừa – Lôgarit & Biểu diễn theo tham số',
          summary:
            'Nắm vững kỹ thuật đưa mọi lôgarit về cùng một cơ số chung để rút gọn biểu thức dạng $\\log_{24} 15$ theo $a = \\log_2 5,\\; b = \\log_5 3$.',
          keyPoints: [
            'Điều kiện xác định của $\\log_a b$: $a > 0,\\; a \\neq 1$ và $b > 0$.',
            'Bất phương trình mũ/lôgarit: cơ số $a > 1$ giữ nguyên chiều; cơ số $0 < a < 1$ ĐỔI CHIỀU bất đẳng thức.',
            'Kỹ thuật biểu diễn $\\log_M N$ theo $a, b$: phân tích $M, N$ ra thừa số nguyên tố (2, 3, 5, 7...) rồi đổi tất cả về cùng một cơ số cầu nối (thường là cơ số chung xuất hiện nhiều nhất).'
          ],
          formulas: [
            {
              label: 'Quy tắc lôgarit & Đổi cơ số',
              expression: '$$\\log_a(xy) = \\log_a x + \\log_a y, \\quad \\log_a\\left(\\frac{x}{y}\\right) = \\log_a x - \\log_a y, \\quad \\log_a b = \\frac{\\ln b}{\\ln a}$$',
              note: 'Hệ quả bắc cầu cực nhanh: $\\log_2 5 \\cdot \\log_5 3 = \\log_2 3$.'
            },
            {
              label: 'Hạ số mũ cơ số và biểu thức',
              expression: '$$\\log_{a^k}(b^m) = \\frac{m}{k}\\log_a b \\qquad (k \\neq 0)$$',
              note: 'Rút gọn siêu nhanh khi gặp cơ số dạng $4 = 2^2,\\; 8 = 2^3,\\; 9 = 3^2$.'
            }
          ],
          solveTip:
            'Với dạng bài tìm $m, n$ nguyên trong $\\log_{24} 15 = \\frac{ma + ab}{n + ab}$ (Câu 64 V-ACT 2026): đổi tất cả về cơ số $2$ nhờ $\\log_2 3 = \\log_2 5 \\cdot \\log_5 3 = ab$, khi đó $\\log_{24} 15 = \\frac{\\log_2(3\\cdot 5)}{\\log_2(2^3\\cdot 3)} = \\frac{a + ab}{3 + ab} \\implies m = 1,\\; n = 3$.',
          examTrap:
            'Khi giải bất phương trình $\\log_a f(x) < b$ với $0 < a < 1$, học sinh hay quên đổi chiều thành $f(x) > a^b$ hoặc quên kẹp thêm điều kiện $f(x) > 0$.'
        },
        {
          id: 'math-integral-apps',
          title: '2. Tính chất Tích phân & Ứng dụng Diện tích – Thể tích',
          summary:
            'Tách tích phân, đổi cận dấu trừ và tìm diện tích hình phẳng khi đề chỉ cho đạo hàm $f\'(x)$ và một điểm đi qua.',
          keyPoints: [
            'Đổi cận sẽ đổi dấu tích phân: $\\int_b^a f(x)\\,dx = -\\int_a^b f(x)\\,dx$ (rất hay bẫy ở đề V-ACT, ví dụ cho $\\int_0^2 f(x)\\,dx = 7$ nhưng hỏi $\\int_2^0 (f(x) - x)\\,dx$).',
            'Nếu đề cho $f\'(x)$ và đồ thị $(C)$ đi qua điểm $(x_0; y_0)$, ta nguyên hàm tìm $f(x) = F(x) + C$, thay $(x_0; y_0)$ tìm $C$, rồi giải $f(x) = 0$ để tìm hai cận tính diện tích.',
            'Quãng đường đi được từ $t_1$ đến $t_2$ với $v(t) \\ge 0$ là $S = \\int_{t_1}^{t_2} v(t)\\,dt$.'
          ],
          formulas: [
            {
              label: 'Diện tích hình phẳng',
              expression: '$$S = \\int_a^b \\left|f(x) - g(x)\\right| dx$$',
              note: 'Diện tích hình phẳng LUÔN DƯƠNG — loại ngay mọi đáp án âm hoặc bằng $0$!'
            },
            {
              label: 'Thể tích khối tròn xoay quanh Ox',
              expression: '$$V = \\pi \\int_a^b \\left[f(x)\\right]^2 dx$$',
              note: 'Cẩn thận hệ số $\\pi$ phía trước; nếu tính theo thiết diện $S(x)$ thì $V = \\int_a^b S(x)\\,dx$ (không có $\\pi$).'
            }
          ]
        }
      ],
      examples: [
        {
          id: 'ex-math-log-1',
          topicId: 'math-log-integral',
          domainId: 'math',
          code: 'TOÁN-03',
          difficulty: 'Thông hiểu',
          examTarget: 'V-ACT',
          question:
            'Cho $a = \\log_2 5$ và $b = \\log_5 3$. Biết $\\log_{24} 15 = \\frac{ma + ab}{n + ab}$ với $m, n$ là các số nguyên. Giá trị của $S = m^2 + n^2$ bằng bao nhiêu?',
          options: [
            { label: 'A', text: '$2$' },
            { label: 'B', text: '$5$' },
            { label: 'C', text: '$13$' },
            { label: 'D', text: '$10$' }
          ],
          correctAnswer: 'D',
          solutionSteps: [
            'Bước 1: Dùng quy tắc bắc cầu đổi về cơ số $2$: $\\log_2 3 = \\log_2 5 \\cdot \\log_5 3 = ab$.',
            'Bước 2: Áp dụng công thức đổi cơ số $2$ cho $\\log_{24} 15$: $\\log_{24} 15 = \\frac{\\log_2 15}{\\log_2 24} = \\frac{\\log_2(3 \\cdot 5)}{\\log_2(2^3 \\cdot 3)}$.',
            'Bước 3: Tách lôgarit: $\\frac{\\log_2 3 + \\log_2 5}{3\\log_2 2 + \\log_2 3} = \\frac{ab + a}{3 + ab} = \\frac{1\\cdot a + ab}{3 + ab}$.',
            'Bước 4: Đồng nhất hệ số được $m = 1,\\; n = 3 \\implies S = 1^2 + 3^2 = 10$. Chọn D.'
          ],
          keyTakeaway:
            'Luôn tìm nhân tử cầu nối ($5$ ở đây) để nhân hai lôgarit $\\log_2 5 \\cdot \\log_5 3 = \\log_2 3$, đưa toàn bộ bài toán về một cơ số nguyên tố duy nhất.'
        },
        {
          id: 'ex-math-int-2',
          topicId: 'math-log-integral',
          domainId: 'math',
          code: 'TOÁN-04',
          difficulty: 'Thông hiểu',
          examTarget: 'HSA & V-ACT',
          question:
            'Cho hàm số $f(x)$ liên tục trên $[0; 2]$ thỏa mãn $\\int_0^2 f(x)\\,dx = 7$. Tính giá trị $I = \\int_2^0 \\big(f(x) - x\\big)\\,dx$.',
          options: [
            { label: 'A', text: '$5$' },
            { label: 'B', text: '$-5$' },
            { label: 'C', text: '$-3$' },
            { label: 'D', text: '$3$' }
          ],
          correctAnswer: 'B',
          solutionSteps: [
            'Bước 1: Đổi cận tích phân từ $[2; 0]$ sang $[0; 2]$ nhớ đổi dấu: $I = -\\int_0^2 \\big(f(x) - x\\big)\\,dx$.',
            'Bước 2: Tách tổng hiệu: $\\int_0^2 f(x)\\,dx - \\int_0^2 x\\,dx = 7 - \\left.\\frac{x^2}{2}\\right|_0^2 = 7 - 2 = 5$.',
            'Bước 3: Gắn dấu trừ phía trước: $I = -5$. Chọn B.'
          ],
          keyTakeaway:
            'Nhìn kỹ thứ tự cận trên và cận dưới của tích phân! Đề V-ACT cố tình đảo cận từ $2$ đến $0$ để bẫy thí sinh ra đáp án $5$.'
        }
      ]
    },
    {
      id: 'math-prob-stat',
      domainId: 'math',
      index: '1.3',
      title: 'Tổ hợp, Xác suất & Thống kê ghép nhóm',
      subtitle: 'Xác suất toàn phần, công thức Bayes, trung vị nhóm không đều và độ lệch chuẩn',
      examTarget: 'HSA & V-ACT',
      weightNote: 'Chiếm 6 câu (câu chùm 3 câu Xác suất + 3 câu Thống kê V-ACT 2026)',
      overview:
        'Trọng tâm cực lớn của đề V-ACT 2026 và HSA: bài toán chùm 2 lô hàng (xác suất cổ điển → xác suất toàn phần → công thức Bayes) và bảng tần số ghép nhóm có độ rộng khoảng KHÔNG ĐỀU.',
      sections: [
        {
          id: 'math-comb-prob',
          title: '1. Xác suất cổ điển, Xác suất toàn phần & Công thức Bayes',
          summary:
            'Giải trọn bộ 3 tầng câu hỏi xác suất từ chọn trong 1 lô, chọn ngẫu nhiên lô rồi chọn sản phẩm, đến suy ngược nguồn gốc theo Bayes.',
          keyPoints: [
            'Hoán vị $P_n = n!$, Chỉnh hợp $A_n^k = \\frac{n!}{(n-k)!}$ (có thứ tự), Tổ hợp $C_n^k = \\frac{n!}{k!(n-k)!}$ (không thứ tự).',
            'Chọn đồng thời $k$ sản phẩm trong $N$ sản phẩm luôn dùng tổ hợp $C_N^k$.',
            'Xác suất có điều kiện $P(A \\mid B)$ là xác suất xảy ra $A$ khi biết $B$ đã xảy ra.'
          ],
          formulas: [
            {
              label: 'Công thức Xác suất toàn phần',
              expression: '$$P(B) = P(A_1)P(B \\mid A_1) + P(A_2)P(B \\mid A_2)$$',
              note: 'Nếu chọn ngẫu nhiên 1 trong 2 lô hàng thì $P(A_1) = P(A_2) = \\frac{1}{2}$.'
            },
            {
              label: 'Công thức Bayes (Suy ngược nguyên nhân)',
              expression: '$$P(A_2 \\mid B) = \\frac{P(A_2)\\,P(B \\mid A_2)}{P(A_1)\\,P(B \\mid A_1) + P(A_2)\\,P(B \\mid A_2)}$$',
              note: 'Khi $P(A_1)=P(A_2)=\\frac{1}{2}$, có thể rút gọn $\\frac{1}{2}$ ở cả tử và mẫu để tính cực nhanh!'
            }
          ],
          solveTip:
            'Với chùm câu chọn ngẫu nhiên 1 trong 2 lô rồi lấy 1 sản phẩm lỗi (Câu 84 V-ACT 2026): vì $P(\\text{lô A}) = P(\\text{lô B}) = \\frac{1}{2}$ bằng nhau nên $P(B \\mid \\text{lỗi}) = \\frac{p_B}{p_A + p_B}$ — chỉ cần lấy tỉ lệ lỗi của lô B chia tổng hai tỉ lệ lỗi!'
        },
        {
          id: 'math-stat-grouped',
          title: '2. Thống kê mẫu số liệu ghép nhóm (kể cả khoảng không đều)',
          summary:
            'Xác định đúng nhóm chứa trung vị, tính $M_e$, trung bình mẫu $\\bar{x}$ và độ lệch chuẩn mẫu $s$.',
          keyPoints: [
            'Giá trị đại diện mỗi nhóm $[u_i; u_{i+1})$ là trung điểm $c_i = \\frac{u_i + u_{i+1}}{2}$. Lưu ý độ rộng $h_i = u_{i+1} - u_i$ có thể KHÁC NHAU giữa các nhóm (như bảng cân nặng trẻ sơ sinh Câu 100–102 V-ACT 2026).',
            'Tìm nhóm chứa trung vị: cộng dồn tần số tích lũy $F_k = \\sum_{i=1}^k n_i$ và chọn nhóm ĐẦU TIÊN có $F_k \\ge \\frac{n}{2}$.',
            'Bấm nhanh máy tính bỏ túi (chế độ Statistics 1-Var có bật Frequency ON): nhập cột $X = c_i$ và cột $\\text{FREQ} = n_i$ để đọc ngay cả $\\bar{x}$ lẫn độ lệch chuẩn $s$ trong 20 giây!'
          ],
          formulas: [
            {
              label: 'Trung vị và Tứ phân vị ghép nhóm',
              expression: '$$M_e = u_m + \\frac{\\frac{n}{2} - C}{n_m} \\cdot (u_{m+1} - u_m)$$',
              note: '$C$ là tần số tích lũy các nhóm ĐỨNG TRƯỚC nhóm chứa trung vị; $n_m$ là tần số của chính nhóm đó.'
            },
            {
              label: 'Trung bình mẫu & Độ lệch chuẩn mẫu',
              expression: '$$\\bar{x} = \\frac{1}{n}\\sum_{i=1}^k n_i c_i, \\qquad s = \\sqrt{\\frac{1}{n}\\sum_{i=1}^k n_i(c_i - \\bar{x})^2}$$',
              note: 'Với cỡ mẫu lớn ($n = 1500$), sai khác giữa chia $n$ và chia $n-1$ là không đáng kể.'
            }
          ],
          examTrap:
            'Cẩn thận với bảng ghép nhóm có độ rộng không đều (ví dụ $[1{,}0; 2{,}0)$ rộng $1{,}0$ nhưng $[3{,}0; 3{,}5)$ chỉ rộng $0{,}5$): phải tính đúng trung điểm $c_i$ và đúng độ rộng $h_m = u_{m+1} - u_m$ của từng dòng!'
        }
      ],
      examples: [
        {
          id: 'ex-math-bayes-1',
          topicId: 'math-prob-stat',
          domainId: 'math',
          code: 'TOÁN-05',
          difficulty: 'Vận dụng',
          examTarget: 'HSA & V-ACT',
          context:
            'Một nhà máy có hai lô hàng: Lô A có $10$ sản phẩm ($7$ tốt, $3$ lỗi); Lô B có $15$ sản phẩm ($10$ tốt, $5$ lỗi).',
          question:
            'Chọn ngẫu nhiên một lô hàng, rồi từ lô đó chọn ra $1$ sản phẩm. Biết sản phẩm được chọn là sản phẩm lỗi, xác suất để lô được chọn là lô B bằng bao nhiêu?',
          options: [
            { label: 'A', text: '$\\dfrac{9}{19}$' },
            { label: 'B', text: '$\\dfrac{10}{19}$' },
            { label: 'C', text: '$\\dfrac{1}{2}$' },
            { label: 'D', text: '$\\dfrac{3}{5}$' }
          ],
          correctAnswer: 'B',
          solutionSteps: [
            'Bước 1: Xác suất chọn mỗi lô đều bằng nhau: $P(A) = P(B) = \\frac{1}{2}$.',
            'Bước 2: Tỉ lệ sản phẩm lỗi ở từng lô: $P(\\text{lỗi} \\mid A) = \\frac{3}{10}$ và $P(\\text{lỗi} \\mid B) = \\frac{5}{15} = \\frac{1}{3}$.',
            'Bước 3: Áp dụng công thức Bayes (rút gọn $\\frac{1}{2}$): $P(B \\mid \\text{lỗi}) = \\frac{\\frac{1}{3}}{\\frac{3}{10} + \\frac{1}{3}} = \\frac{\\frac{1}{3}}{\\frac{19}{30}} = \\frac{10}{19}$. Chọn B.'
          ],
          keyTakeaway:
            'Khi hai lô có xác suất được chọn bằng nhau ($1/2$), công thức Bayes rút gọn chỉ còn tỉ lệ lỗi của lô cần tìm chia tổng tỉ lệ lỗi các lô.'
        },
        {
          id: 'ex-math-stat-2',
          topicId: 'math-prob-stat',
          domainId: 'math',
          code: 'TOÁN-06',
          difficulty: 'Thông hiểu',
          examTarget: 'HSA & V-ACT',
          context:
            'Bảng phân bố điểm kiểm tra của $40$ học sinh: $[4; 6)$ có $8$ HS; $[6; 8)$ có $16$ HS; $[8; 10)$ có $16$ HS.',
          question: 'Tính trung vị $M_e$ của mẫu số liệu ghép nhóm đã cho.',
          options: [
            { label: 'A', text: '$7,0$' },
            { label: 'B', text: '$7,25$' },
            { label: 'C', text: '$7,5$' },
            { label: 'D', text: '$7,75$' }
          ],
          correctAnswer: 'C',
          solutionSteps: [
            'Bước 1: Tổng cỡ mẫu $n = 40 \\implies \\frac{n}{2} = 20$.',
            'Bước 2: Tần số tích lũy: nhóm $[4;6)$ là $8 < 20$; nhóm $[6;8)$ là $8 + 16 = 24 \\ge 20 \\implies$ nhóm chứa trung vị là $[6;8)$.',
            'Bước 3: Thay $u_m = 6$, $h = 2$, $C = 8$, $n_m = 16$: $M_e = 6 + \\frac{20 - 8}{16} \\cdot 2 = 6 + 1{,}5 = 7{,}5$. Chọn C.'
          ],
          keyTakeaway:
            'Luôn cộng dồn tần số tích lũy từ đầu bảng; $C$ là tổng tần số các nhóm đứng TRƯỚC nhóm chứa trung vị.'
        }
      ]
    },
    {
      id: 'math-geometry-oxyz',
      domainId: 'math',
      index: '1.4',
      title: 'Hình học Không gian & Tọa độ Oxyz',
      subtitle: 'Khoảng cách bằng thể tích, mặt phẳng vuông góc 2 mặt phẳng và góc trong Oxyz',
      examTarget: 'HSA & V-ACT',
      weightNote: 'Chiếm 5–7 câu (câu chùm Oxyz + câu chùm Hình chóp không gian)',
      overview:
        'Kết hợp Hình học không gian cổ điển (hình chóp có mặt bên vuông góc đáy, tính khoảng cách gián tiếp qua thể tích $d = \\frac{3V}{S}$) với Oxyz (khoảng cách điểm – mặt phẳng, tích có hướng viết phương trình mặt phẳng vuông góc hai mặt phẳng cho trước).',
      sections: [
        {
          id: 'math-geo-solid',
          title: '1. Thể tích, Thiết diện & Tính khoảng cách bằng công thức Thể tích',
          summary:
            'Chiến lược xử lý chùm bài hình chóp $S.ABCD$ có chân đường cao $H$ là trung điểm cạnh đáy.',
          keyPoints: [
            'Thể tích khối chóp $V = \\frac{1}{3} S_{\\text{đáy}} \\cdot h$; khối lăng trụ $V = S_{\\text{đáy}} \\cdot h$.',
            'Khi cần tính khoảng cách từ chân đường cao $H$ đến mặt xiên $(SBD)$ mà dựng hình chiếu phức tạp: dùng ngay công thức thể tích $d\\big(H, (SBD)\\big) = \\frac{3\\,V_{S.BHD}}{S_{\\triangle SBD}}$ (siêu nhanh cho Câu 88–90 V-ACT 2026!).',
            'Tính diện tích tam giác khi biết 3 cạnh $a, b, c$: dùng công thức Heron $S = \\sqrt{p(p-a)(p-b)(p-c)}$ với $p = \\frac{a+b+c}{2}$.'
          ],
          formulas: [
            {
              label: 'Khoảng cách từ điểm đến mặt phẳng qua thể tích',
              expression: '$$d\\big(H, (SBD)\\big) = \\frac{3\\,V_{S.BHD}}{S_{\\triangle SBD}}$$',
              note: 'Nếu đề câu trước đã yêu cầu tính $V_{S.BHD}$ và chu vi/các cạnh $\\triangle SBD$ thì đây chính là lối đi ngắn nhất!'
            },
            {
              label: 'Tỉ số thể tích chóp tam giác (Simson)',
              expression: '$$\\frac{V_{S.A\'B\'C\'}}{V_{S.ABC}} = \\frac{SA\'}{SA} \\cdot \\frac{SB\'}{SB} \\cdot \\frac{SC\'}{SC}$$',
              note: 'Áp dụng trực tiếp cho đáy tam giác.'
            }
          ]
        },
        {
          id: 'math-geo-oxyz',
          title: '2. Tọa độ không gian Oxyz & Tích có hướng',
          summary:
            'Công thức khoảng cách, góc và lập phương trình mặt phẳng vuông góc đồng thời với hai mặt phẳng $(P)$ và $(Q)$.',
          keyPoints: [
            'Mặt phẳng $(R)$ vuông góc với cả $(P)$ và $(Q)$ nhận tích có hướng $\\vec{n}_R = [\\vec{n}_P, \\vec{n}_Q]$ làm vector pháp tuyến.',
            'Tọa độ tích có hướng của $\\vec{u} = (a_1; b_1; c_1)$ và $\\vec{v} = (a_2; b_2; c_2)$: $[\\vec{u}, \\vec{v}] = \\left(b_1c_2 - b_2c_1;\\; c_1a_2 - c_2a_1;\\; a_1b_2 - a_2b_1\\right)$.',
            'Mặt cầu tâm $I(a; b; c)$, bán kính $R$: $(x - a)^2 + (y - b)^2 + (z - c)^2 = R^2$.'
          ],
          formulas: [
            {
              label: 'Khoảng cách từ $M_0(x_0; y_0; z_0)$ đến $(P): Ax + By + Cz + D = 0$',
              expression: '$$d\\big(M_0, (P)\\big) = \\frac{|Ax_0 + By_0 + Cz_0 + D|}{\\sqrt{A^2 + B^2 + C^2}}$$',
              note: 'Chú ý dấu tọa độ âm khi thay vào tử số.'
            },
            {
              label: 'Góc giữa đường thẳng ($\\vec{u}$) và mặt phẳng ($\\vec{n}$)',
              expression: '$$\\sin \\varphi = \\frac{|\\vec{u} \\cdot \\vec{n}|}{|\\vec{u}| \\cdot |\\vec{n}|}$$',
              note: 'Dùng hàm $\\sin$ (khác với hai đường thẳng hoặc hai mặt phẳng dùng $\\cos$).'
            }
          ],
          solveTip:
            'Khi viết phương trình mặt phẳng $(R)$ đi qua $A$ và vuông góc $(P), (Q)$: sau khi tính $\\vec{n}_R = [\\vec{n}_P, \\vec{n}_Q]$, kiểm tra nhanh bằng cách thử $\\vec{n}_R \\cdot \\vec{n}_P = 0$, $\\vec{n}_R \\cdot \\vec{n}_Q = 0$ và thay tọa độ điểm $A$ vào đáp án!'
        }
      ],
      examples: [
        {
          id: 'ex-math-oxyz-1',
          topicId: 'math-geometry-oxyz',
          domainId: 'math',
          code: 'TOÁN-07',
          difficulty: 'Thông hiểu',
          examTarget: 'HSA & V-ACT',
          question:
            'Trong không gian $Oxyz$, cho điểm $A(2; 2; -3)$ và hai mặt phẳng $(P): 2x + y - 2z = 0$, $(Q): 2x - y + z = 0$. Phương trình mặt phẳng đi qua $A$ và vuông góc với cả $(P)$ và $(Q)$ là:',
          options: [
            { label: 'A', text: '$x + 6y + 4z - 2 = 0$' },
            { label: 'B', text: '$x - 6y - 4z - 2 = 0$' },
            { label: 'C', text: '$x - 6y + 4z + 22 = 0$' },
            { label: 'D', text: '$x + 6y - 4z - 26 = 0$' }
          ],
          correctAnswer: 'A',
          solutionSteps: [
            'Bước 1: Vector pháp tuyến của hai mặt phẳng là $\\vec{n}_P = (2; 1; -2)$ và $\\vec{n}_Q = (2; -1; 1)$.',
            'Bước 2: Mặt phẳng $(R) \\perp (P)$ và $(R) \\perp (Q)$ có pháp tuyến $\\vec{n}_R = [\\vec{n}_P, \\vec{n}_Q] = \\big(1\\cdot 1 - (-1)(-2);\\; (-2)\\cdot 2 - 1\\cdot 2;\\; 2(-1) - 2\\cdot 1\\big) = (-1; -6; -4)$.',
            'Bước 3: Chọn vector pháp tuyến cùng phương gọn hơn là $(1; 6; 4)$.',
            'Bước 4: Phương trình mặt phẳng đi qua $A(2; 2; -3)$: $1(x - 2) + 6(y - 2) + 4(z + 3) = 0 \\iff x + 6y + 4z - 2 = 0$. Chọn A.'
          ],
          keyTakeaway:
            'Mẹo kiểm tra trong 3 giây: thay $A(2; 2; -3)$ vào đáp án A được $2 + 12 - 12 - 2 = 0$, và tích vô hướng $(1;6;4)\\cdot(2;1;-2) = 2 + 6 - 8 = 0$ (đúng tuyệt đối!).'
        },
        {
          id: 'ex-math-geo-2',
          topicId: 'math-geometry-oxyz',
          domainId: 'math',
          code: 'TOÁN-08',
          difficulty: 'Thông hiểu',
          examTarget: 'HSA & V-ACT',
          question:
            'Cho hình chóp $S.ABCD$ có đáy $ABCD$ là hình vuông cạnh $a$, cạnh bên $SA \\perp (ABCD)$ và $SA = a\\sqrt{6}$. Tính góc giữa đường thẳng $SC$ và mặt phẳng $(ABCD)$.',
          options: [
            { label: 'A', text: '$30^\\circ$' },
            { label: 'B', text: '$45^\\circ$' },
            { label: 'C', text: '$60^\\circ$' },
            { label: 'D', text: '$75^\\circ$' }
          ],
          correctAnswer: 'C',
          solutionSteps: [
            'Bước 1: Vì $SA \\perp (ABCD)$ nên $AC$ là hình chiếu vuông góc của $SC$ lên $(ABCD) \\implies \\widehat{\\big(SC, (ABCD)\\big)} = \\widehat{SCA}$.',
            'Bước 2: Đáy hình vuông cạnh $a$ nên đường chéo $AC = a\\sqrt{2}$.',
            'Bước 3: Trong tam giác vuông $SAC$: $\\tan\\widehat{SCA} = \\frac{SA}{AC} = \\frac{a\\sqrt{6}}{a\\sqrt{2}} = \\sqrt{3} \\implies \\widehat{SCA} = 60^\\circ$. Chọn C.'
          ],
          keyTakeaway:
            'Góc giữa cạnh bên và mặt đáy tạo bởi cạnh bên, chân đường cao và giao điểm của cạnh bên với mặt đáy.'
        }
      ]
    },
    {
      id: 'math-logic-data',
      domainId: 'math',
      index: '1.5',
      title: 'Tư duy Logic & Phân tích số liệu biểu đồ',
      subtitle: 'Logic sắp xếp, Logic chọn nhóm (Grouping), Công thức CAGR và tính ngược thị phần',
      examTarget: 'HSA & V-ACT',
      weightNote: '12 câu riêng biệt trong Phần 3.1 V-ACT (Câu 91–102)',
      overview:
        'Bao quát trọn vẹn 4 dạng chủ lực của Phần 3.1 V-ACT 2026: (1) Logic sắp xếp thứ tự 1 chiều; (2) Logic chọn nhóm có điều kiện kéo theo – xung khắc; (3) Biểu đồ tròn – tăng trưởng kép CAGR – tính ngược thị phần năm trước; (4) Thống kê bảng tần số.',
      sections: [
        {
          id: 'math-logic-propositions',
          title: '1. Logic Sắp xếp thứ tự & Logic Chọn nhóm (Grouping)',
          summary:
            'Biểu diễn nhanh điều kiện kéo theo, phản đảo, song điều kiện và xung khắc bằng kí hiệu mũi tên để không bao giờ rối đề.',
          keyPoints: [
            'Ký hiệu hóa 4 loại ràng buộc trong bài Logic chọn nhóm (Câu 94–96 V-ACT): Kéo theo $F \\Rightarrow Q$ (suy ra phản đảo $\\neg Q \\Rightarrow \\neg F$); Song điều kiện $J \\Leftrightarrow M$ (cùng chọn hoặc cùng bỏ); Xung khắc $M \\not\\leftrightarrow P$ (tối đa 1 trong 2 người được chọn).',
            'Ký hiệu hóa trong bài Sắp xếp thứ tự (Câu 91–93 V-ACT): $A < B$ ($A$ trước $B$); $[C - D]$ ($C$ và $D$ đứng liền kề, có thể đổi chỗ $CD$ hoặc $DC$).',
            'Đếm số phần tử có thể đứng ở vị trí $k$: dùng phương pháp loại trừ các phần tử BỊ KHÓA (ví dụ phần tử đứng sau ít nhất 2 người khác không thể đứng vị trí 1 hoặc 2).'
          ],
          formulas: [
            {
              label: 'Quy tắc phản đảo & Định luật De Morgan',
              expression: '$$(P \\Rightarrow Q) \\iff (\\neg Q \\Rightarrow \\neg P), \\qquad \\neg(P \\land Q) \\iff \\neg P \\lor \\neg Q$$',
              note: 'Luôn viết ngay mệnh đề phản đảo bên cạnh điều kiện gốc ngay khi đọc đề!'
            }
          ],
          solveTip:
            'Với câu hỏi "Tổ hợp nào hợp lệ?" (Câu 94): KHÔNG tự liệt kê toàn bộ tổ hợp! Hãy dùng từng điều kiện đơn giản nhất (như "M và P không cùng chọn", "J và M đi cùng nhau") để gạch thẳng các phương án A, B, C, D trong 15 giây.',
          examTrap:
            'Trong bài có 2 nhóm Nam/Nữ với điều kiện "Mỗi nhóm ít nhất 2 người" và tổng chọn 5 người, lập tức chốt tỷ lệ chỉ có thể là (3 Nam – 2 Nữ) hoặc (2 Nam – 3 Nữ), và "Lớp trưởng thuộc nhóm đúng 2 người" sẽ khóa chặt số lượng hai nhóm!'
        },
        {
          id: 'math-data-analysis',
          title: '2. Biểu đồ tròn, Tốc độ tăng trưởng kép (CAGR) & Tính ngược thị phần',
          summary:
            'Xử lý chính xác bài toán 2 biểu đồ tròn khác tổng quy mô và tính ngược thị phần năm trước trong 1 phép nhân.',
          keyPoints: [
            'Tỉ lệ tăng phần trăm: $\\Delta\\% = \\frac{V_{\\text{mới}} - V_{\\text{cũ}}}{V_{\\text{cũ}}} \\times 100\\%$ (chú ý quy đổi về giá trị tuyệt đối khi tổng 2 biểu đồ tròn khác nhau).',
            'Tốc độ tăng trưởng kép hằng năm (CAGR) đo nhịp tăng bình quân mỗi năm trong giai đoạn $n$ năm ($n = \\text{năm cuối} - \\text{năm đầu}$, ví dụ 2015 đến 2025 là $n = 10$ năm, KHÔNG phải 11 năm!).',
            'Tính ngược thị phần năm trước: nếu tổng thị trường tăng $r_T$ và công ty Y tăng $r_Y$ thì $p_{\\text{sau}} = p_{\\text{trước}} \\cdot \\frac{1 + r_Y}{1 + r_T} \\implies p_{\\text{trước}} = p_{\\text{sau}} \\cdot \\frac{1 + r_T}{1 + r_Y}$.'
          ],
          formulas: [
            {
              label: 'Tốc độ tăng trưởng kép hằng năm (CAGR)',
              expression: '$$\\text{CAGR} = \\left(\\frac{\\text{Giá trị cuối kỳ}}{\\text{Giá trị đầu kỳ}}\\right)^{\\frac{1}{n}} - 1$$',
              note: 'Với $n = t_{\\text{cuối}} - t_{\\text{đầu}}$ (giai đoạn 2015–2025 có $n = 10$).'
            },
            {
              label: 'Công thức tính ngược thị phần năm trước',
              expression: '$$p_{\\text{trước}} = p_{\\text{sau}} \\cdot \\frac{1 + r_{\\text{thị trường}}}{1 + r_{\\text{công ty}}}$$',
              note: 'Không cần tính ra triệu sản phẩm vẫn ra đáp án chính xác tuyệt đối!'
            }
          ]
        }
      ],
      examples: [
        {
          id: 'ex-math-logic-1',
          topicId: 'math-logic-data',
          domainId: 'math',
          code: 'LOGIC-01',
          difficulty: 'Vận dụng',
          examTarget: 'V-ACT',
          context:
            'Ban cán sự gồm 5 người chọn từ nhóm Nam ($F, G, J, K, M$) và nhóm Nữ ($P, Q, R, S$) sao cho: mỗi nhóm ít nhất 2 người; $F \\Rightarrow Q$; $G \\Rightarrow K$; $J \\Leftrightarrow M$; $M$ và $P$ không cùng được chọn.',
          question: 'Tổ hợp nào sau đây là một lựa chọn HỢP LỆ cho ban cán sự lớp?',
          options: [
            { label: 'A', text: '$F, G, Q, R, S$' },
            { label: 'B', text: '$F, P, Q, R, S$' },
            { label: 'C', text: '$J, K, M, Q, S$' },
            { label: 'D', text: '$J, M, P, Q, S$' }
          ],
          correctAnswer: 'C',
          solutionSteps: [
            'Bước 1: Dùng điều kiện số lượng (mỗi nhóm $\\ge 2$): Loại B vì chỉ có $1$ nam ($F$) và $4$ nữ.',
            'Bước 2: Dùng điều kiện $G \\Rightarrow K$: Loại A vì có $G$ nhưng thiếu $K$.',
            'Bước 3: Dùng điều kiện $M$ và $P$ không cùng chọn: Loại D vì chứa cả $M$ và $P$.',
            'Bước 4: Kiểm tra C ($J, K, M$ là 3 nam; $Q, S$ là 2 nữ): thỏa đủ số lượng, $J$ đi cùng $M$, không có $P$, không vi phạm $F \\Rightarrow Q$ hay $G \\Rightarrow K$. Chọn C.'
          ],
          keyTakeaway:
            'Với câu hỏi nhận diện tổ hợp hợp lệ, quét lần lượt từng ràng buộc để loại 3 đáp án sai — tốc độ gấp 4 lần việc tự giải hệ.'
        },
        {
          id: 'ex-math-data-2',
          topicId: 'math-logic-data',
          domainId: 'math',
          code: 'SỐLIỆU-02',
          difficulty: 'Vận dụng',
          examTarget: 'V-ACT',
          context:
            'Năm 2025, công ty Y chiếm $28\\%$ thị phần điện thoại. Giả sử từ năm 2024 đến năm 2025, tổng số điện thoại bán ra trên thị trường tăng $11\\%$ và số lượng điện thoại công ty Y bán ra tăng $5\\%$.',
          question: 'Thị phần của công ty Y trong năm 2024 xấp xỉ bằng bao nhiêu phần trăm?',
          options: [
            { label: 'A', text: '$26,4\\%$' },
            { label: 'B', text: '$29,6\\%$' },
            { label: 'C', text: '$31,1\\%$' },
            { label: 'D', text: '$36,4\\%$' }
          ],
          correctAnswer: 'B',
          solutionSteps: [
            'Bước 1: Gọi tổng thị trường và doanh số công ty Y năm 2024 là $T_{2024}$ và $Y_{2024}$. Khi đó thị phần năm 2024 là $p_{2024} = \\frac{Y_{2024}}{T_{2024}}$.',
            'Bước 2: Năm 2025: $T_{2025} = 1{,}11\\,T_{2024}$ và $Y_{2025} = 1{,}05\\,Y_{2024}$.',
            'Bước 3: Do $p_{2025} = \\frac{1{,}05\\,Y_{2024}}{1{,}11\\,T_{2024}} = p_{2024} \\cdot \\frac{1{,}05}{1{,}11} = 28\\%$.',
            'Bước 4: Suy ra $p_{2024} = 28\\% \\times \\frac{1{,}11}{1{,}05} = 29{,}6\\%$. Chọn B.'
          ],
          keyTakeaway:
            'Công ty tăng chậm hơn thị trường ($5\\% < 11\\%$) nên thị phần bị giảm từ 2024 sang 2025 $\\implies$ thị phần 2024 phải LỚN HƠN $28\\%$ (loại ngay A).'
        }
      ]
    },
    {
      id: 'math-graph-lp',
      domainId: 'math',
      index: '1.6',
      title: 'Lý thuyết Đồ thị & Quy hoạch tuyến tính',
      subtitle: 'Ma trận kề, Cây khung nhỏ nhất (Kruskal) và Tối ưu lợi nhuận hệ bất phương trình 2 ẩn',
      examTarget: 'V-ACT',
      weightNote: 'Nội dung mới GDPT 2018 xuất hiện rõ nét (Câu 65, 66, 73, 74 V-ACT 2026)',
      overview:
        'Hai chuyên đề ứng dụng mới trong chương trình GDPT 2018 đã chính thức đi vào đề V-ACT 2026: đọc ma trận kề đếm số tuyến đường, tìm mạng lưới nối chi phí nhỏ nhất (thuật toán Kruskal) và bài toán tối ưu lợi nhuận sản xuất.',
      sections: [
        {
          id: 'math-graph-theory',
          title: '1. Ma trận kề & Thuật toán Kruskal tìm Cây khung nhỏ nhất',
          summary:
            'Đếm nhanh tổng số cạnh của đồ thị vô hướng từ bảng khoảng cách và chọn $n - 1$ cạnh ngắn nhất nối tất cả $n$ đỉnh không tạo chu trình.',
          keyPoints: [
            'Trong bảng khoảng cách (ma trận kề) của đồ thị vô hướng không có khuyên: đường chéo chính bằng $0$, bảng đối xứng qua đường chéo chính. Mỗi tuyến đường nối $A$ và $B$ được ghi $2$ lần (ở ô $(A, B)$ và ô $(B, A)$).',
            'Do đó: Tổng số tuyến đường $= \\frac{1}{2} \\times$ (số ô có giá trị $> 0$ trong bảng) $=$ số ô khác $0$ nằm phía trên đường chéo chính!',
            'Cây khung nhỏ nhất (Minimum Spanning Tree) của đồ thị liên thông gồm $n$ đỉnh luôn có đúng $n - 1$ cạnh, nối thông tất cả $n$ đỉnh và KHÔNG chứa chu trình khép kín nào.',
            'Thuật toán Kruskal (3 bước): (1) Liệt kê các cạnh theo chi phí tăng dần; (2) Chọn lần lượt từng cạnh nhỏ nhất, BỎ QUA cạnh nào tạo thành vòng khép kín (chu trình) với các cạnh đã chọn; (3) Dừng ngay khi đủ $n - 1$ cạnh và cộng tổng.'
          ],
          formulas: [
            {
              label: 'Số cạnh đồ thị vô hướng & Số cạnh cây khung',
              expression: '$$|E| = \\frac{1}{2}\\sum_{i,j} \\mathbf{1}_{(a_{ij} > 0)}, \\qquad |E_{\\text{cây khung}}| = n - 1$$',
              note: 'Với $n = 6$ thị trấn, mạng cáp tối ưu luôn gồm đúng $5$ đoạn cáp.'
            }
          ],
          solveTip:
            'Khi đếm số tuyến đường từ bảng (Câu 65), chỉ cần gạch đường chéo chính rồi đếm các số khác $0$ ở NỬA TRÊN tam giác trên đường chéo — mất đúng 5 giây và không bao giờ đếm trùng!',
          examTrap:
            'Trong thuật toán Kruskal, lỗi phổ biến nhất là cộng nhầm cạnh ngắn nhưng tạo thành tam giác/vòng khép kín (chu trình) khiến số cạnh vượt quá $n-1$ hoặc bỏ sót 1 đỉnh cô lập.'
        },
        {
          id: 'math-linear-programming',
          title: '2. Hệ bất phương trình bậc nhất 2 ẩn & Bài toán tối ưu lợi nhuận',
          summary:
            'Thiết lập đúng hệ ràng buộc nguyên liệu (cùng đơn vị!) và tìm giá trị lớn nhất của hàm mục tiêu $F(x, y) = ax + by$ tại các đỉnh miền nghiệm.',
          keyPoints: [
            'Bước 1 — Đồng nhất đơn vị: đổi tất cả nguyên liệu về cùng một đơn vị (ví dụ $5\\text{ kg} = 5000\\text{ g}$, $1\\text{ kg} = 1000\\text{ g}$).',
            'Bước 2 — Lập bảng theo từng loại nguyên liệu: mỗi loại nguyên liệu tạo ra $1$ bất phương trình (KHÔNG gộp bột và thịt vào chung một dòng!). Thêm điều kiện $x \\ge 0,\\; y \\ge 0$.',
            'Bước 3 — Tìm các đỉnh của miền đa giác nghiệm: gốc $O(0;0)$, giao điểm của các đường biên với trục $Ox, Oy$ (lấy giá trị nhỏ hơn trên mỗi trục để thỏa mãn tất cả bất phương trình) và giao điểm của hai đường thẳng biên.',
            'Bước 4 — Thay tọa độ từng đỉnh vào hàm lợi nhuận $F(x, y) = ax + by$ để chọn giá trị lớn nhất.'
          ],
          formulas: [
            {
              label: 'Nguyên lý đạt cực trị Quy hoạch tuyến tính',
              expression: '$$\\max_{(x,y)\\in \\Omega} F(x, y) = \\max_{P \\in \\text{Đỉnh}(\\Omega)} (ax_P + by_P)$$',
              note: 'Giá trị lớn nhất/nhỏ nhất của hàm bậc nhất trên miền đa giác lồi luôn đạt tại một trong các ĐỈNH của miền nghiệm.'
            }
          ]
        }
      ],
      examples: [
        {
          id: 'ex-math-mst-1',
          topicId: 'math-graph-lp',
          domainId: 'math',
          code: 'TOÁN-09',
          difficulty: 'Vận dụng',
          examTarget: 'V-ACT',
          context:
            'Cần kéo cáp ngầm kết nối $6$ thị trấn $A, B, C, D, E, F$. Chi phí (nghìn USD) các tuyến có thể xây dựng là: $BD = 100$, $BE = 120$, $AC = 140$, $DF = 160$, $DE = 180$, $EF = 220$, $CD = 260$, $AB = 300$.',
          question:
            'Chi phí tối thiểu (nghìn USD) để xây dựng hệ thống cáp nối thông tất cả $6$ thị trấn là bao nhiêu?',
          options: [
            { label: 'A', text: '$780$' },
            { label: 'B', text: '$820$' },
            { label: 'C', text: '$760$' },
            { label: 'D', text: '$800$' }
          ],
          correctAnswer: 'A',
          solutionSteps: [
            'Bước 1: Đồ thị có $n = 6$ đỉnh nên cây khung nhỏ nhất cần chọn đúng $6 - 1 = 5$ cạnh không tạo chu trình.',
            'Bước 2: Sắp xếp cạnh tăng dần và chọn theo thuật toán Kruskal:',
            '• Chọn $BD = 100$ (1 cạnh), chọn $BE = 120$ (2 cạnh), chọn $AC = 140$ (3 cạnh), chọn $DF = 160$ (4 cạnh).',
            '• Xét $DE = 180$: tạo chu trình $B-D-E-B \\implies$ BỎ. Xét $EF = 220$: tạo chu trình $B-E-F-D-B \\implies$ BỎ.',
            '• Chọn $CD = 260$ (5 cạnh — nối cụm $\\{A, C\\}$ với cụm $\\{B, D, E, F\\}$). Tổng chi phí $= 100 + 120 + 140 + 160 + 260 = 780$. Chọn A.'
          ],
          keyTakeaway:
            'Thuật toán Kruskal cực kỳ dễ làm tay: xếp các cạnh từ nhỏ đến lớn, gặp cạnh nào khép kín vòng thì gạch bỏ, đủ $n-1$ cạnh thì cộng lại.'
        },
        {
          id: 'ex-math-lp-2',
          topicId: 'math-graph-lp',
          domainId: 'math',
          code: 'TOÁN-10',
          difficulty: 'Thông hiểu',
          examTarget: 'V-ACT',
          context:
            'Mỗi bánh loại A cần $200\\text{ g}$ bột, $25\\text{ g}$ thịt (lãi $10$ nghìn đồng); mỗi bánh loại B cần $100\\text{ g}$ bột, $50\\text{ g}$ thịt (lãi $15$ nghìn đồng). Có sẵn $5\\text{ kg}$ bột và $1\\text{ kg}$ thịt.',
          question: 'Lợi nhuận tối đa (nghìn đồng) có thể thu được là bao nhiêu?',
          options: [
            { label: 'A', text: '$250$' },
            { label: 'B', text: '$300$' },
            { label: 'C', text: '$350$' },
            { label: 'D', text: '$400$' }
          ],
          correctAnswer: 'C',
          solutionSteps: [
            'Bước 1: Đổi $5\\text{ kg} = 5000\\text{ g}$, $1\\text{ kg} = 1000\\text{ g}$. Gọi $x, y \\ge 0$ là số bánh loại A, B. Hệ ràng buộc: $\\begin{cases} 200x + 100y \\le 5000 \\\\ 25x + 50y \\le 1000 \\end{cases} \\iff \\begin{cases} 2x + y \\le 50 \\\\ x + 2y \\le 40 \\end{cases}$.',
            'Bước 2: Tìm các đỉnh miền nghiệm: $O(0; 0)$, cắt $Ox$ tại $A(25; 0)$, cắt $Oy$ tại $B(0; 20)$, và giao điểm $C$ của $2x+y=50$ với $x+2y=40$ là $C(20; 10)$.',
            'Bước 3: Tính hàm lợi nhuận $F(x, y) = 10x + 15y$ tại các đỉnh: $F(25;0) = 250$, $F(0;20) = 300$, $F(20;10) = 10(20) + 15(10) = 350$.',
            'Bước 4: Lợi nhuận lớn nhất là $350$ nghìn đồng (khi làm $20$ bánh A và $10$ bánh B). Chọn C.'
          ],
          keyTakeaway:
            'Trong bài toán tối ưu sản xuất 2 loại sản phẩm với 2 nguyên liệu, đỉnh tối ưu thường rơi vào giao điểm dùng hết cả hai loại nguyên liệu (nhớ kiểm tra thêm 2 đỉnh trên hai trục để chắc chắn).'
        }
      ]
    },
    {
      id: 'math-trig-seq-limit',
      domainId: 'math',
      index: '1.7',
      title: 'Lượng giác, Dãy số – Giới hạn & Phương trình vô tỉ',
      subtitle: 'Định lí Cosin, phương trình lượng giác, cấp số cộng – giới hạn, tính liên tục và căn bậc hai',
      examTarget: 'HSA & V-ACT',
      weightNote: 'Xuất hiện rải rác 5–6 câu điểm nền (Câu 62, 67, 68, 69, 75, 76 V-ACT 2026)',
      overview:
        'Tổng hợp nhóm kiến thức Đại số – Giải tích lớp 10 và 11 xuất hiện đều đặn trong phần Toán V-ACT 2026: phương trình chứa căn thức, lượng giác – hệ thức lượng tam giác, cấp số cộng, giới hạn dãy số và điều kiện hàm liên tục tại một điểm.',
      sections: [
        {
          id: 'math-trig-triangle',
          title: '1. Phương trình Lượng giác & Hệ thức lượng Tam giác',
          summary:
            'Công thức nhân đôi hạ bậc và định lí Cosin – Sin xử lý nhanh các đẳng thức cạnh tam giác.',
          keyPoints: [
            'Công thức nhân đôi hay dùng nhất: $\\cos 2x = 1 - 2\\sin^2 x = 2\\cos^2 x - 1$ (đưa phương trình bậc 1 theo $\\cos 2x$ và $\\sin x$ về phương trình bậc hai theo $\\sin x$).',
            'Nghiệm đặc biệt: $\\sin x = 1 \\iff x = \\frac{\\pi}{2} + k2\\pi$; $\\sin x = \\frac{1}{2} \\iff x = \\frac{\\pi}{6} + k2\\pi$ hoặc $x = \\frac{5\\pi}{6} + k2\\pi$.',
            'Biến đổi đẳng thức bậc ba về Định lí Cosin: gặp $b^3 + c^3 = a^2(b+c)$, phân tích hằng đẳng thức $(b+c)(b^2 - bc + c^2)$ rồi triệt tiêu $b+c > 0$.'
          ],
          formulas: [
            {
              label: 'Định lí Cosin & Định lí Sin trong tam giác ABC',
              expression: '$$\\cos A = \\frac{b^2 + c^2 - a^2}{2bc}, \\qquad \\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C} = 2R$$',
              note: 'Các giá trị đẹp hay ra: $\\cos 60^\\circ = \\frac{1}{2}$, $\\cos 120^\\circ = -\\frac{1}{2}$, $\\cos 45^\\circ = \\frac{\\sqrt{2}}{2}$.'
            }
          ]
        },
        {
          id: 'math-seq-limit-sqrt',
          title: '2. Cấp số cộng, Giới hạn – Liên tục & Phương trình vô tỉ',
          summary:
            'Công thức số hạng tổng quát $u_n$, khử dạng vô định $0/0$ để xét liên tục và điều kiện tương đương khi bình phương căn thức.',
          keyPoints: [
            'Cấp số cộng: $u_n = u_1 + (n - 1)d$; tính chất $u_p - u_q = (p - q)d$ giúp tìm công sai $d$ trong một bước trừ.',
            'Hàm số $f(x)$ liên tục tại $x_0$ khi và chỉ khi $\\lim_{x \\to x_0} f(x) = f(x_0)$ (khử dạng $0/0$ bằng cách phân tích nhân tử $(x - x_0)$ ở tử và mẫu).',
            'Phương trình vô tỉ $\\sqrt{A(x)} = B(x) \\iff \\begin{cases} B(x) \\ge 0 \\\\ A(x) = [B(x)]^2 \\end{cases}$. Khi có tham số $m$, cô lập $m = g(x)$ trên miền $B(x) \\ge 0$ rồi dùng bảng biến thiên.'
          ],
          formulas: [
            {
              label: 'Giới hạn hữu tỉ bậc nhất & Điều kiện liên tục',
              expression: '$$\\lim_{n \\to \\infty} \\frac{an + b}{cn + d} = \\frac{a}{c}, \\qquad f(x) \\text{ liên tục tại } x_0 \\iff \\lim_{x \\to x_0} f(x) = f(x_0)$$',
              note: 'Với $u_n = dn + c$ là cấp số cộng, chỉ cần lấy hệ số của $n$ trên tử chia hệ số của $n$ dưới mẫu!'
            }
          ],
          examTrap:
            'Khi bình phương phương trình $\\sqrt{-x^2 + mx} = 2x - 1$, học sinh rất hay quên điều kiện $2x - 1 \\ge 0 \\iff x \\ge \\frac{1}{2}$, dẫn tới nhận nhầm nghiệm ngoại lai.'
        }
      ],
      examples: [
        {
          id: 'ex-math-trig-1',
          topicId: 'math-trig-seq-limit',
          domainId: 'math',
          code: 'TOÁN-11',
          difficulty: 'Thông hiểu',
          examTarget: 'V-ACT',
          question:
            'Cho tam giác $ABC$ có độ dài các cạnh đối diện các đỉnh $A, B, C$ lần lượt là $a, b, c$. Biết $b(b^2 - a^2) = c(a^2 - c^2)$, số đo của góc $A$ bằng bao nhiêu?',
          options: [
            { label: 'A', text: '$30^\\circ$' },
            { label: 'B', text: '$45^\\circ$' },
            { label: 'C', text: '$60^\\circ$' },
            { label: 'D', text: '$120^\\circ$' }
          ],
          correctAnswer: 'C',
          solutionSteps: [
            'Bước 1: Khai triển và gom hạng tử: $b^3 - a^2b = a^2c - c^3 \\iff b^3 + c^3 = a^2(b + c)$.',
            'Bước 2: Áp dụng hằng đẳng thức $b^3 + c^3 = (b + c)(b^2 - bc + c^2)$ và rút gọn $b + c > 0$ hai vế: $b^2 - bc + c^2 = a^2 \\iff b^2 + c^2 - a^2 = bc$.',
            'Bước 3: Áp dụng Định lí Cosin: $\\cos A = \\frac{b^2 + c^2 - a^2}{2bc} = \\frac{bc}{2bc} = \\frac{1}{2} \\implies \\widehat{A} = 60^\\circ$. Chọn C.'
          ],
          keyTakeaway:
            'Mẹo thử nhanh trắc nghiệm: chọn tam giác cân $b = c = 1$ thay vào đẳng thức $1(1 - a^2) = 1(a^2 - 1) \\implies a = 1$ (tam giác đều) $\\implies \\widehat{A} = 60^\\circ$ trong 5 giây!'
        },
        {
          id: 'ex-math-seq-2',
          topicId: 'math-trig-seq-limit',
          domainId: 'math',
          code: 'TOÁN-12',
          difficulty: 'Thông hiểu',
          examTarget: 'HSA & V-ACT',
          context:
            'Cho cấp số cộng $(u_n)$ xác định bởi hệ $\\begin{cases} u_1 + u_5 = 12 \\\\ u_2 + u_6 = 16 \\end{cases}$.',
          question: 'Tính giá trị giới hạn $L = \\lim_{n \\to \\infty} \\frac{5u_n - 3}{n + 2}$.',
          options: [
            { label: 'A', text: '$0$' },
            { label: 'B', text: '$5$' },
            { label: 'C', text: '$10$' },
            { label: 'D', text: '$+\\infty$' }
          ],
          correctAnswer: 'C',
          solutionSteps: [
            'Bước 1: Trừ vế theo vế hai phương trình: $(u_2 - u_1) + (u_6 - u_5) = 16 - 12 \\iff d + d = 4 \\implies d = 2$.',
            'Bước 2: Thay vào $u_1 + (u_1 + 4d) = 12 \\implies 2u_1 + 8 = 12 \\implies u_1 = 2$.',
            'Bước 3: Số hạng tổng quát $u_n = u_1 + (n - 1)d = 2 + 2(n - 1) = 2n$.',
            'Bước 4: Tính giới hạn $L = \\lim_{n \\to \\infty} \\frac{5(2n) - 3}{n + 2} = \\lim_{n \\to \\infty} \\frac{10n - 3}{n + 2} = 10$. Chọn C.'
          ],
          keyTakeaway:
            'Không cần tìm $u_1$ nếu chỉ hỏi giới hạn $\\lim \\frac{5u_n - 3}{n + 2}$: vì $u_n = dn + c$ nên hệ số bậc cao nhất trên tử là $5d = 5 \\cdot 2 = 10$!'
        }
      ]
    },
    {
      id: 'math-oxy-annuity',
      domainId: 'math',
      index: '1.8',
      title: 'Hình học phẳng Oxy & Gửi góp Lãi kép',
      subtitle: 'Trọng tâm, hình bình hành, đường tròn tiếp xúc trục tọa độ và bài toán gửi tiết kiệm hằng tháng',
      examTarget: 'HSA & V-ACT',
      weightNote: 'Xuất hiện ổn định 4 câu trong đề V-ACT 2026 (Câu 63, 85–87)',
      overview:
        'Bổ sung hai chuyên đề dễ mất điểm vì nhầm công thức: Hình học giải tích phẳng $Oxy$ (tọa độ trọng tâm, hình bình hành, điều kiện tiếp xúc trục tọa độ) và phân biệt rạch ròi 3 mô hình lãi kép (gửi 1 lần, gửi góp cuối kỳ và gửi góp đầu kỳ).',
      sections: [
        {
          id: 'math-oxy-flat',
          title: '1. Hình học tọa độ phẳng Oxy',
          summary:
            'Nắm công thức trọng tâm, quy tắc tìm đỉnh thứ tư hình bình hành và điều kiện đường tròn tiếp xúc trục $Ox$ hoặc $Oy$.',
          keyPoints: [
            'Trọng tâm tam giác $ABC$: $G\\left(\\frac{x_A + x_B + x_C}{3};\\; \\frac{y_A + y_B + y_C}{3}\\right)$. Khoảng cách $OG = \\sqrt{x_G^2 + y_G^2}$.',
            'Tứ giác $BMCN$ là hình bình hành (đọc đúng vòng thứ tự đỉnh!) $\\iff \\overrightarrow{BM} = \\overrightarrow{NC} \\iff x_B + x_C = x_M + x_N$ và $y_B + y_C = y_M + y_N$ (tổng hai đỉnh đối diện bằng nhau).',
            'Đường tròn đường kính $DB$ có tâm $I$ là trung điểm $DB$ và bán kính $R = \\frac{DB}{2}$. Tiếp xúc trục tung $Oy \\iff R = |x_I| \\iff DB = |x_D + x_B|$.'
          ],
          formulas: [
            {
              label: 'Đường tròn đường kính DB tiếp xúc trục tung Oy',
              expression: '$$R = |x_I| \\iff \\frac{DB}{2} = \\left|\\frac{x_D + x_B}{2}\\right| \\iff DB = |x_D + x_B|$$',
              note: 'Nếu tiếp xúc trục hoành $Ox$ thì đổi thành $DB = |y_D + y_B|$.'
            }
          ],
          examTrap:
            'Với câu hỏi "$BMCN$ là hình bình hành", phải nhìn kỹ đường chéo là $BC$ và $MN$ (chứ không phải $BM$ và $CN$!), do đó $N = B + C - M$.'
        },
        {
          id: 'math-annuity-savings',
          title: '2. Phân biệt 3 bài toán Lãi suất kép thực tế',
          summary:
            'Phân biệt gửi 1 lần duy nhất với gửi góp đều đặn hằng tháng (cuối tháng vs đầu tháng).',
          table: {
            caption: 'Bảng 3 công thức Lãi suất kép thường gặp trong ĐGNL',
            headers: ['Mô hình gửi tiền', 'Công thức tổng số tiền $T_n$ sau $n$ kỳ', 'Ghi chú áp dụng'],
            rows: [
              ['Gửi $1$ lần duy nhất số tiền $A$', '$T_n = A(1 + r)^n$', 'Không nạp thêm tiền trong suốt $n$ kỳ'],
              ['Gửi góp đều $A$ vào CUỐI mỗi kỳ', '$T_n = \\dfrac{A}{r}\\Big[(1 + r)^n - 1\\Big]$', 'Khoản gửi cuối cùng chưa kịp sinh lãi (dạng chuẩn Câu 63 V-ACT)'],
              ['Gửi góp đều $A$ vào ĐẦU mỗi kỳ', '$T_n = \\dfrac{A(1 + r)}{r}\\Big[(1 + r)^n - 1\\Big]$', 'Mọi khoản gửi đều được sinh lãi ít nhất $1$ kỳ']
            ]
          },
          solveTip:
            'Đề cho lãi suất hàng tháng $r = 0{,}6\\%$ trong $3$ năm: nhớ đổi ngay $n = 3 \\times 12 = 36$ tháng và $r = 0{,}006$. Nếu đề không nói rõ "gửi vào đầu tháng", hãy kiểm tra cả hai công thức cuối kỳ và đầu kỳ so với 4 phương án A, B, C, D.'
        }
      ],
      examples: [
        {
          id: 'ex-math-annuity-1',
          topicId: 'math-oxy-annuity',
          domainId: 'math',
          code: 'TOÁN-13',
          difficulty: 'Vận dụng',
          examTarget: 'V-ACT',
          question:
            'Một người muốn gửi tiết kiệm đều đặn vào cuối mỗi tháng cùng một số tiền $A$ với lãi suất $0{,}6\\%$/tháng (lãi nhập vốn hằng tháng) để sau đúng $3$ năm có $800$ triệu đồng. Số tiền $A$ gần nhất với giá trị nào sau đây?',
          options: [
            { label: 'A', text: '$19.785.000$ đồng' },
            { label: 'B', text: '$19.895.000$ đồng' },
            { label: 'C', text: '$19.975.000$ đồng' },
            { label: 'D', text: '$19.665.000$ đồng' }
          ],
          correctAnswer: 'C',
          solutionSteps: [
            'Bước 1: Đổi kỳ hạn: $3$ năm $= 36$ tháng; lãi suất $r = 0{,}6\\% = 0{,}006$; mục tiêu $T_{36} = 800$ triệu đồng.',
            'Bước 2: Áp dụng công thức gửi góp cuối mỗi kỳ: $T_n = \\frac{A}{r}\\big[(1 + r)^n - 1\\big] \\implies A = \\frac{T_n \\cdot r}{(1 + r)^n - 1}$.',
            'Bước 3: Thay số: $(1{,}006)^{36} \\approx 1{,}2403016 \\implies A = \\frac{800 \\times 0{,}006}{0{,}2403016} = \\frac{4{,}8}{0{,}2403016} \\approx 19{,}9749$ triệu đồng.',
            'Bước 4: Quy đổi sang đồng: $A \\approx 19.975.000$ đồng. Chọn C.'
          ],
          keyTakeaway:
            'Đừng nhầm bài gửi góp hằng tháng với công thức gửi 1 lần $A(1+r)^n$! Luôn quy đổi năm sang số tháng cho khớp kỳ tính lãi.'
        },
        {
          id: 'ex-math-oxy-2',
          topicId: 'math-oxy-annuity',
          domainId: 'math',
          code: 'TOÁN-14',
          difficulty: 'Nhận biết',
          examTarget: 'HSA & V-ACT',
          question:
            'Trong mặt phẳng $Oxy$, cho tam giác $ABC$ có $A(-5; 1)$, $B(1; 5)$, $C(7; -3)$. Gọi $M$ là trung điểm $AC$ và $N$ là điểm sao cho $BMCN$ là hình bình hành. Tổng hoành độ và tung độ của $N$ bằng bao nhiêu?',
          options: [
            { label: 'A', text: '$7$' },
            { label: 'B', text: '$8$' },
            { label: 'C', text: '$9$' },
            { label: 'D', text: '$10$' }
          ],
          correctAnswer: 'D',
          solutionSteps: [
            'Bước 1: Tìm trung điểm $M$ của $AC$: $M = \\left(\\frac{-5 + 7}{2};\\; \\frac{1 - 3}{2}\\right) = (1; -1)$.',
            'Bước 2: Vì $BMCN$ là hình bình hành nên hai đường chéo $BC$ và $MN$ cắt nhau tại trung điểm mỗi đường: $x_N = x_B + x_C - x_M = 1 + 7 - 1 = 7$ và $y_N = y_B + y_C - y_M = 5 + (-3) - (-1) = 3$.',
            'Bước 3: Suy ra $N(7; 3)$, do đó tổng hoành độ và tung độ bằng $x_N + y_N = 7 + 3 = 10$. Chọn D.'
          ],
          keyTakeaway:
            'Kiểm tra thứ tự đỉnh hình bình hành $B - M - C - N$: hai đỉnh đối là $(B, C)$ và $(M, N)$, nên tọa độ $N = B + C - M$.'
        }
      ]
    }
  ]
};
