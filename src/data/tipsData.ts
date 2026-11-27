import { ExamStrategyTip } from '../types/knowledge';

export const EXAM_STRATEGY_TIPS: ExamStrategyTip[] = [
  // PHẦN 1.1: TIẾNG VIỆT
  {
    id: 'tip-vn-spelling',
    domainId: 'language',
    topicId: 'lang-vietnamese-practice',
    category: 'Tiếng Việt thực hành',
    examRef: 'V-ACT Câu 13–18',
    title: 'Mẹo giải nhanh câu tìm lỗi chính tả & lỗi câu thiếu chủ ngữ',
    recognition:
      'Đề yêu cầu "Trường hợp nào viết đúng chính tả?", "Câu nào mắc lỗi?" hoặc "Sửa câu sai bắt đầu bằng Nhờ / Qua / Từ / Với...".',
    steps: [
      'Với chính tả 3 từ ghép: quét tìm ngay các từ bẫy kinh điển (`súc tích` vs `xúc tích`, `trau chuốt` vs `trao chuốt`, `chẩn đoán` vs `chuẩn đoán`, `giành giật` vs `dành giật`, `khắt khe` vs `khắc khe`) để loại nhanh 2–3 phương án.',
      'Với câu mở đầu bằng `Nhờ...`, `Qua...`, `Từ...`, `Với...`: đặt ngón tay che cụm trạng ngữ đến dấu phẩy (hoặc chữ `đã / sẽ`), kiểm tra xem phía sau còn danh từ làm CHỦ NGỮ độc lập hay không.',
      'Kiểm tra quy chiếu logic: chủ ngữ ngay sau dấu phẩy phải khớp với chủ thể ngầm trong cụm trạng ngữ đầu câu (tránh kiểu "Từ lúc còn là sinh viên, hội đồng đánh giá...").'
    ],
    commonTrap:
      'Bỏ sót lỗi lặp 2 từ nối đồng nghĩa cạnh nhau như "bởi vậy do đó", "tuy nhiên nhưng" trong câu văn dài.'
  },
  {
    id: 'tip-vn-reading-structure',
    domainId: 'language',
    topicId: 'lang-reading-comp',
    category: 'Đọc hiểu Tiếng Việt',
    examRef: 'V-ACT Câu 21–30',
    title: 'Chiến lược xử lý câu Tổ chức thông tin, Luận điểm & Thái độ tác giả',
    recognition:
      'Bài đọc văn bản thông tin hoặc nghị luận dài 4–5 đoạn kèm chùm 5 câu hỏi liên tiếp.',
    steps: [
      'Đọc câu hỏi trước để khoanh số đoạn `(1)`, `(2)`, `(5)` — không đọc dàn trải cả bài trước khi biết cần tìm gì.',
      'Hỏi cách tổ chức thông tin: có mốc năm nối tiếp $\\to$ Trật tự thời gian; có cụm "nhiều lý giải... Một lý giải khác..." $\\to$ Liệt kê đối tượng; có "vì... nên..." $\\to$ Nhân quả.',
      'Hỏi câu chứa luận điểm: ưu tiên xét câu đầu đoạn và câu cuối đoạn (câu bao quát nhất, không bắt đầu bằng "Vì...", "Ví dụ...").',
      'Hỏi thái độ tác giả: soi các từ đặt trong ngoặc kép mỉa mai hoặc tính từ cảm xúc (như kiến trúc "phá bĩnh", "chẳng ăn nhập gì" $\\to$ tiếc nuối).'
    ],
    commonTrap:
      'Chọn đáp án đúng một chi tiết nhỏ trong đoạn thay vì ý bao quát chủ đề cả văn bản.'
  },
  {
    id: 'tip-vn-literature-genre',
    domainId: 'language',
    topicId: 'lang-literature',
    category: 'Văn học & Thể loại',
    examRef: 'V-ACT Câu 1–12',
    title: 'Mẹo phân biệt nhanh Chèo cổ, Truyền kì và Yếu tố Phi hư cấu',
    recognition:
      'Ngữ liệu trích đoạn chèo, truyện truyền kì, thơ trung đại hoặc bài kí/phóng sự hiện đại.',
    steps: [
      'Chèo cổ: thấy phụ nữ hiền thục, hi sinh, thủy chung (Thị Phương, Thị Kính) $\\to$ Đào thương; phụ nữ táo bạo, phá cách (Thị Mầu) $\\to$ Đào lẳng.',
      'Truyện truyền kì (Nguyễn Dữ): luôn mang ngôn từ hoa mỹ, điển tích, ẩn dụ $\\to$ nếu đề hỏi "không đúng", chọn ngay phương án "gần với lời ăn tiếng nói hằng ngày".',
      'Kí / Phóng sự nêu tên người thật, quê quán thật, năm lịch sử xác thực (1967, 1975, xã Thạch Kim) $\\to$ chắc chắn chứa yếu tố Phi hư cấu.'
    ],
    commonTrap:
      'Nhầm lẫn giữa "Tự truyện" (tác giả kể đời mình ở ngôi thứ nhất) với "Phi hư cấu" (nhà báo/nhà văn ghi chép về nhân vật nguyên mẫu có thật ở ngôi thứ ba).'
  },

  // PHẦN 1.2: TIẾNG ANH
  {
    id: 'tip-eng-error-id',
    domainId: 'language',
    topicId: 'lang-english',
    category: 'Tiếng Anh — Tìm lỗi sai',
    examRef: 'V-ACT Câu 36–40',
    title: 'Bộ lọc 4 bước quét lỗi sai Tiếng Anh trong 15 giây',
    recognition:
      'Câu có 4 vị trí gạch chân A, B, C, D yêu cầu tìm 1 lỗi ngữ pháp sai.',
    steps: [
      'Kiểm tra Hòa hợp Chủ – Vị: che phần mệnh đề quan hệ giữa hai dấu phẩy để nối thẳng Chủ ngữ chính với Động từ; nhớ môn học tận cùng `-s` (`Mathematics`, `Physics`) chia SỐ ÍT.',
      'Kiểm tra Đại từ quan hệ: thấy dấu phẩy đứng ngay trước `that` (`, that`) $\\to$ CHỌN NGAY LÀM ĐÁP ÁN SAI (không dùng `that` sau dấu phẩy!).',
      'Kiểm tra Sở hữu cách: danh từ số nhiều tận cùng bằng `s` chỉ viết `students\'`, thấy `students\'s` $\\to$ SAI NGAY.',
      'Kiểm tra Đại từ: sau động từ (`wanted`, `told`) phải là đại từ tân ngữ (`her`, `him`), thấy đại từ sở hữu (`hers`, `his`) đứng một mình trước `to V` $\\to$ SAI NGAY.'
    ],
    commonTrap:
      'Đọc lướt bỏ qua chi tiết siêu nhỏ như chữ `s` dư trong `students\'s` hoặc chữ `s` thừa trong `hers`.'
  },
  {
    id: 'tip-eng-restate',
    domainId: 'language',
    topicId: 'lang-english',
    category: 'Tiếng Anh — Viết lại câu',
    examRef: 'V-ACT Câu 41–45',
    title: 'Mẹo khớp sắc thái & mức độ chắc chắn khi viết lại câu đồng nghĩa',
    recognition:
      'Dạng "Which of the following best restates each of the given sentences?".',
    steps: [
      'Khớp mức độ chắc chắn: câu gốc có `possibly / maybe` $\\to$ gạch bỏ hết đáp án có `definitely / certain / always`, tìm ngay `might / may / could`.',
      'Khớp cực tính tính từ: câu gốc "A is interesting, B and C are much more interesting" $\\to$ A là `the least interesting` (tuyệt đối loại `more boring` vì A vẫn thú vị!).',
      'Khớp thì câu điều kiện: câu gốc ở quá khứ (`was delayed because... arrived late`) $\\to$ bắt buộc dùng Điều kiện loại 3 (`would have V3 ... if ... had V3`).',
      'Khớp vai trò câu tường thuật: kiểm tra xem ai nhắc ai (`Jane said to her husband` $\\to$ `Jane reminded her husband`, loại ngay câu đảo thành `Jane\'s husband asked her`).'
    ],
    commonTrap:
      'Chọn nhầm câu dùng từ trái nghĩa (`boring` thay cho `least interesting`) làm sai lệch bản chất đánh giá của câu gốc.'
  },
  {
    id: 'tip-eng-reading',
    domainId: 'language',
    topicId: 'lang-english',
    category: 'Tiếng Anh — Đọc hiểu',
    examRef: 'V-ACT Câu 46–60',
    title: 'Kỹ thuật xử lý câu Reference, Vocab in context & NOT mentioned',
    recognition:
      'Hai bài đọc hiểu 15 câu với các dạng lặp lại cố định: Main idea, Reference, Closest meaning, NOT mentioned, Inference.',
    steps: [
      'Làm trước các câu định vị nhanh (`refers to`, `closest in meaning`, câu ghi rõ `In paragraph 2...`), để câu `Main idea / Best title` làm CUỐI CÙNG sau khi đã nắm trọn ý toàn bài.',
      'Câu `closest in meaning`: thay lần lượt 4 đáp án vào câu gốc trong bài đọc để xem nghĩa ngữ cảnh khớp nhất (ví dụ `storms dump record amounts of water` $\\to$ `drop or release suddenly`).',
      'Câu `NOT mentioned`: cảnh giác các từ mở rộng thái quá so với bài (bài ghi `Beijing and other parts of China`, đáp án nhiễu đổi thành `the entire mainland China`).'
    ],
    commonTrap:
      'Dịch từ vựng theo nghĩa quen thuộc nhất ngoài đời sống thay vì nghĩa đặt trong ngữ cảnh câu văn của bài đọc.'
  },

  // PHẦN 2: TOÁN HỌC
  {
    id: 'tip-math-graph-mst',
    domainId: 'math',
    topicId: 'math-graph-lp',
    category: 'Toán học — Đồ thị',
    examRef: 'V-ACT Câu 65–66',
    title: 'Mẹo 15 giây cho bài Ma trận kề & Cây khung nhỏ nhất (Kruskal)',
    recognition:
      'Bảng ma trận vuông $6\\times 6$ khoảng cách các thị trấn hoặc sơ đồ mạng lưới có ghi chi phí trên từng cạnh.',
    steps: [
      'Đếm số tuyến đường từ bảng đối xứng: gạch một đường chéo từ góc trên trái xuống góc dưới phải, chỉ đếm các số KHÁC $0$ nằm ở nửa trên đường chéo.',
      'Tìm chi phí kéo cáp tối thiểu nối $n$ thị trấn: chốt mục tiêu chọn đúng $n - 1$ cạnh.',
      'Xếp các cạnh theo trọng số tăng dần, chọn từ nhỏ nhất trở lên; vẽ nháp nhanh cạnh vừa chọn — hễ cạnh nào làm khép kín thành tam giác/vòng tròn thì GẠCH BỎ ngay.',
      'Đủ $n - 1$ cạnh thì dừng ngay lập tức và cộng tổng chi phí.'
    ],
    commonTrap:
      'Quên chia đôi khi đếm toàn bộ bảng ma trận kề (đếm $16$ thay vì $8$), hoặc chọn nhầm cạnh rẻ nhưng tạo chu trình khép kín.'
  },
  {
    id: 'tip-math-lp-opt',
    domainId: 'math',
    topicId: 'math-graph-lp',
    category: 'Toán học — Tối ưu hóa',
    examRef: 'V-ACT Câu 73–74',
    title: 'Quy trình 3 bước giải bài Quy hoạch tuyến tính tối ưu lợi nhuận',
    recognition:
      'Bài toán sản xuất $x$ sản phẩm loại A, $y$ sản phẩm loại B với 2 nguồn nguyên liệu giới hạn và yêu cầu tìm lợi nhuận lớn nhất.',
    steps: [
      'Đổi đơn vị đồng nhất ngay dòng đầu ($\\text{kg} \\to \\text{g}$). Nhớ mỗi NGUYÊN LIỆU là một bất phương trình (dòng bột riêng, dòng thịt riêng).',
      'Tìm 3 đỉnh quan trọng của miền nghiệm: đỉnh trên $Ox$ lấy $x_{\\max} = \\min\\left(\\frac{c_1}{a_1}, \\frac{c_2}{a_2}\\right)$; đỉnh trên $Oy$ lấy $y_{\\max} = \\min\\left(\\frac{c_1}{b_1}, \\frac{c_2}{b_2}\\right)$; đỉnh giao điểm giải hệ $2$ phương trình tuyến tính bằng máy tính.',
      'Thay tọa độ $3$ đỉnh vào hàm lợi nhuận $F(x, y) = p_A x + p_B y$ và chọn giá trị lớn nhất.'
    ],
    commonTrap:
      'Gộp nhầm bột của bánh A với thịt của bánh A vào chung một phương trình (như phương án nhiễu C, D của Câu 73 V-ACT).'
  },
  {
    id: 'tip-math-bayes-shortcut',
    domainId: 'math',
    topicId: 'math-prob-stat',
    category: 'Toán học — Xác suất Bayes',
    examRef: 'V-ACT Câu 82–84',
    title: 'Mẹo rút gọn công thức Bayes khi chọn ngẫu nhiên 1 trong 2 lô hàng',
    recognition:
      'Chùm bài 2 lô hàng A, B có tỉ lệ sản phẩm tốt/lỗi khác nhau; biết sản phẩm rút ra bị lỗi, hỏi xác suất thuộc lô B.',
    steps: [
      'Tính nhanh tỉ lệ lỗi riêng của từng lô: $p_A = \\frac{\\text{lỗi A}}{\\text{tổng A}}$ và $p_B = \\frac{\\text{lỗi B}}{\\text{tổng B}}$.',
      'Nếu hai lô được chọn ngẫu nhiên với xác suất bằng nhau ($\\frac{1}{2}$ mỗi lô), bỏ qua hệ số $\\frac{1}{2}$ và áp dụng ngay công thức rút gọn: $P(B \\mid \\text{lỗi}) = \\frac{p_B}{p_A + p_B}$.',
      'Nếu đề cho tỉ lệ sản lượng hai phân xưởng khác nhau (như $60\\%$ và $40\\%$), nhân thêm trọng số: $\\frac{0{,}4\\,p_B}{0{,}6\\,p_A + 0{,}4\\,p_B}$.'
    ],
    commonTrap:
      'Lấy nhầm tổng số sản phẩm lỗi gộp chung $\\frac{5}{3+5} = \\frac{5}{8}$ — sai hoàn toàn vì hai lô có tổng quy mô khác nhau ($10$ và $15$) nên xác suất rút 1 sản phẩm ở hai lô khác nhau!'
  },
  {
    id: 'tip-math-solid-dist',
    domainId: 'math',
    topicId: 'math-geometry-oxyz',
    category: 'Toán học — Hình không gian',
    examRef: 'V-ACT Câu 88–90',
    title: 'Mẹo tính khoảng cách $d\\big(H, (SBD)\\big)$ bằng thể tích trong câu chùm',
    recognition:
      'Câu chùm 3 câu hình chóp: câu 1 hỏi thể tích $V_{S.BHD}$, câu 2 hỏi chu vi $\\triangle SBD$, câu 3 hỏi khoảng cách từ $H$ đến $(SBD)$.',
    steps: [
      'Tận dụng ngay kết quả hai câu trước! Không cần mất thời gian kẻ đường vuông góc hình học cổ điển.',
      'Từ 3 cạnh $SB, SD, BD$ đã tính ở câu chu vi, bấm nhanh công thức Heron: $S_{\\triangle SBD} = \\sqrt{p(p-SB)(p-SD)(p-BD)}$.',
      'Áp dụng công thức thể tích: $d\\big(H, (SBD)\\big) = \\frac{3\\,V_{S.BHD}}{S_{\\triangle SBD}}$ là ra đáp án xấp xỉ chính xác đến $0{,}01a$.'
    ],
    commonTrap:
      'Quên hệ số $3$ trên tử số trong công thức $V = \\frac{1}{3} S \\cdot d \\implies d = \\frac{3V}{S}$.'
  },

  // PHẦN 3: TƯ DUY KHOA HỌC
  {
    id: 'tip-logic-grouping',
    domainId: 'math',
    topicId: 'math-logic-data',
    category: 'Tư duy Logic',
    examRef: 'V-ACT Câu 91–96',
    title: 'Kỹ thuật ký hiệu hóa & Loại trừ nhanh cho bài Logic sắp xếp và chọn nhóm',
    recognition:
      'Đề cho 5–9 đối tượng với 4–6 ràng buộc dạng "trước – sau", "liền kề", "nếu... thì...", "không cùng chọn".',
    steps: [
      'Chuyển toàn bộ câu chữ sang sơ đồ ký hiệu ngắn trên giấy nháp: $F \\Rightarrow Q$ (kèm phản đảo $\\neg Q \\Rightarrow \\neg F$), $J \\Leftrightarrow M$, $M \\not\\leftrightarrow P$, khối liền kề $[A-B]$.',
      'Với câu hỏi "Tổ hợp nào hợp lệ?": dùng từng ràng buộc đơn giản nhất quét dọc 4 phương án A, B, C, D để gạch bỏ ngay 3 phương án vi phạm.',
      'Với câu hỏi "Điều nào CÓ THỂ đúng / PHẢI đúng?": gắn giả thiết phụ của câu hỏi vào sơ đồ trước (ví dụ "lớp trưởng là nữ" $\\implies$ nhóm nữ có đúng $2$ người, nhóm nam có $3$ người), rồi suy chuỗi dây chuyền.'
    ],
    commonTrap:
      'Nhầm câu hỏi "KHÔNG đúng" với "CÓ THỂ đúng", hoặc suy ngược sai chiều từ $F \\Rightarrow Q$ sang $Q \\Rightarrow F$.'
  },
  {
    id: 'tip-data-cagr-market',
    domainId: 'math',
    topicId: 'math-logic-data',
    category: 'Phân tích số liệu',
    examRef: 'V-ACT Câu 97–102',
    title: 'Mẹo tính nhanh CAGR, Tính ngược thị phần & Bấm máy bảng ghép nhóm',
    recognition:
      'Hai biểu đồ tròn khác tổng quy mô kèm câu hỏi tăng trưởng CAGR / thị phần năm trước, hoặc bảng tần số 6–8 dòng.',
    steps: [
      'Gặp 2 biểu đồ tròn có tổng khác nhau ($50$ triệu và $95$ triệu): LUÔN nhân ra số lượng tuyệt đối ($50 \\times 38\\% = 19$; $95 \\times 66\\% = 62{,}7$) trước khi tính $\\% $ tăng trưởng hoặc CAGR.',
      'Gặp câu tính ngược thị phần năm trước khi biết thị trường tăng $r_T$ và công ty tăng $r_Y$: bấm trực tiếp $p_{\\text{trước}} = p_{\\text{sau}} \\times \\frac{1 + r_T}{1 + r_Y}$.',
      'Gặp bảng tần số ghép nhóm hỏi $\\bar{x}$ và $s$ (Câu 102): bật chế độ Thống kê có cột tần số (`FREQ ON`) trên máy tính cầm tay, nhập trung điểm từng khoảng (cẩn thận khoảng rộng $1{,}0$ vs $0{,}5$) và tần số để đọc ngay $\\bar{x}$ và $s$ chỉ trong 25 giây.'
    ],
    commonTrap:
      'Đếm nhầm số năm $n$ trong công thức CAGR (2015 đến 2025 là $n = 2025 - 2015 = 10$ năm, không phải $11$ năm).'
  },
  {
    id: 'tip-sr-unknown-formula',
    domainId: 'natural-science',
    topicId: 'ns-scientific-reasoning',
    category: 'Suy luận Khoa học Tự nhiên',
    examRef: 'V-ACT Câu 103–108',
    title: 'Mẹo giải bài Công thức lạ (Raoult, Photon) không cần học thuộc trước',
    recognition:
      'Đoạn văn khoa học cung cấp sẵn một công thức như $P_A = P_A^0 \\frac{n_A}{n_A + n_B}$ hoặc $\\varepsilon = hf = \\frac{hc}{\\lambda}$ kèm 3 câu hỏi.',
    steps: [
      'Không bị choáng bởi tên định luật lạ: mọi dữ kiện để tính đều nằm ngay trong đoạn văn! Khoanh tròn ngay công thức, đơn vị đo và hằng số đề cho.',
      'Với câu so sánh định tính: dùng mũi tên tăng/giảm ($\\uparrow / \\downarrow$) trực tiếp lên tử số và mẫu số thay vì thay số tính dài dòng.',
      'Với câu hỏi tính toán có bước sóng $\\mu\\text{m},\\;\\text{nm}$: luôn đổi về mét ($\\times 10^{-6}$, $\\times 10^{-9}$) và dùng công thức nhanh $\\varepsilon\\,(\\text{eV}) \\approx \\frac{1242}{\\lambda\\,(\\text{nm})}$.'
    ],
    commonTrap:
      'Quên đổi đơn vị $\\mu\\text{m} \\to \\text{m}$ hoặc $\\text{J} \\to \\text{eV}$, và nhầm chiều tỉ lệ nghịch giữa bước sóng $\\lambda$ với tần số $f$.'
  },
  {
    id: 'tip-sr-exp-social',
    domainId: 'social-science',
    topicId: 'ss-econ-law',
    category: 'Thí nghiệm & Suy luận Xã hội',
    examRef: 'V-ACT Câu 109–120',
    title: 'Mẹo đọc bảng Thí nghiệm (mean ± SD) & Ngữ liệu Xã hội – Kinh tế',
    recognition:
      'Bảng kết quả thí nghiệm có cột `trung bình ± sai số`, hoặc đoạn tin tức dân số / lịch sử văn minh / tình huống khởi nghiệp.',
    steps: [
      'Trong bảng thí nghiệm: xác định ngay dòng ĐỐI CHỨNG (nước sạch) làm mốc chuẩn; nhớ rằng sai số $\\pm$ càng nhỏ thì phép đo càng đáng tin cậy.',
      'Trong ngữ liệu Lịch sử – Địa lí dân cư: bám sát từng câu chữ trong đoạn văn được cung cấp; gạch ngay các đáp án có từ phóng đại ("toàn bộ", "duy nhất") hoặc đưa khái niệm không liên quan đến đoạn văn (như "giới tính khi sinh" trong bài về tuổi trung vị).',
      'Trong tình huống GDKT&PL khởi nghiệp: phân tách rõ 4 tầng CSR (Kinh tế = lợi nhuận; Pháp lý = bắt buộc theo luật; Đạo đức = tự nguyện bảo vệ môi trường/trung thực; Nhân văn = từ thiện cộng đồng).'
    ],
    commonTrap:
      'Dùng suy diễn ngoài văn bản thay vì kiểm chứng trực tiếp bằng dẫn chứng nằm ngay trong đoạn ngữ liệu.'
  }
];
