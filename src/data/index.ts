import { mathDomain } from './mathData';
import { languageDomain } from './languageData';
import { naturalScienceDomain } from './naturalScienceData';
import { socialScienceDomain } from './socialScienceData';
import { EXAM_STRATEGY_TIPS } from './tipsData';
import {
  DomainId,
  KnowledgeDomain,
  KnowledgeTopic,
  QuickReferenceEntry,
  WorkedExample
} from '../types/knowledge';

export { EXAM_STRATEGY_TIPS };

export const KNOWLEDGE_DOMAINS: KnowledgeDomain[] = [
  mathDomain,
  languageDomain,
  naturalScienceDomain,
  socialScienceDomain
];

export const ALL_TOPICS: KnowledgeTopic[] = KNOWLEDGE_DOMAINS.flatMap((d) => d.topics);

export const ALL_EXAMPLES: WorkedExample[] = ALL_TOPICS.flatMap((t) => t.examples);

export const DOMAIN_MAP: Record<DomainId, KnowledgeDomain> = {
  math: mathDomain,
  language: languageDomain,
  'natural-science': naturalScienceDomain,
  'social-science': socialScienceDomain
};

export interface ExamComparisonRow {
  criterion: string;
  hsa: string;
  vact: string;
}

export const EXAM_STRUCTURE_COMPARISON: ExamComparisonRow[] = [
  {
    criterion: 'Đơn vị tổ chức',
    hsa: 'Đại học Quốc gia Hà Nội (ĐHQGHN)',
    vact: 'Đại học Quốc gia TP. Hồ Chí Minh (ĐHQG-HCM)'
  },
  {
    criterion: 'Tổng số câu hỏi & Thời gian',
    hsa: '150 câu · 195 phút (thi trên máy tính)',
    vact: '120 câu · 150 phút (thi trên giấy · ~1,25 phút/câu)'
  },
  {
    criterion: 'Thang điểm chuẩn',
    hsa: '150 điểm (mỗi phần 50 điểm)',
    vact: '1.200 điểm (chấm theo lý thuyết ứng đáp câu hỏi IRT)'
  },
  {
    criterion: 'Phần 1: Sử dụng ngôn ngữ / Toán',
    hsa: 'Toán học & Xử lý số liệu: 50 câu (75 phút)',
    vact: 'Sử dụng ngôn ngữ: 60 câu (Câu 1–30 Tiếng Việt + Câu 31–60 Tiếng Anh)'
  },
  {
    criterion: 'Phần 2: Văn học / Toán học',
    hsa: 'Văn học – Ngôn ngữ: 50 câu (60 phút)',
    vact: 'Toán học: 30 câu (Câu 61–90: Đại số, Đồ thị, Quy hoạch, Giải tích, Hình học, Xác suất)'
  },
  {
    criterion: 'Phần 3: Khoa học / Tư duy khoa học',
    hsa: 'Tự chọn Khoa học (3/5 môn: Lí, Hóa, Sinh, Sử, Địa) hoặc Tiếng Anh: 50 câu (60 phút)',
    vact: 'Tư duy khoa học: 30 câu (Câu 91–102: 12 câu Logic & Phân tích số liệu + Câu 103–120: 18 câu Suy luận khoa học)'
  }
];

export const QUICK_REFERENCE_ITEMS: QuickReferenceEntry[] = [
  // Math
  {
    id: 'qr-1',
    domainId: 'math',
    topicId: 'math-functions',
    category: 'Hàm số',
    title: 'Đơn điệu hàm bậc ba trên ℝ',
    formulaOrFact: '$$y = ax^3 + bx^2 + cx + d \\text{ đơn điệu trên } \\mathbb{R} \\iff b^2 - 3ac \\le 0$$',
    explanation: 'Đồng biến khi $a > 0$; nghịch biến khi $a < 0$. Với $a > 0$ cố định không bao giờ nghịch biến trên $\\mathbb{R}$.'
  },
  {
    id: 'qr-2',
    domainId: 'math',
    topicId: 'math-oxy-annuity',
    category: 'Lãi suất kép',
    title: 'Phân biệt gửi 1 lần và gửi góp hằng tháng',
    formulaOrFact: '$$\\text{Gửi 1 lần: } T_n = A(1+r)^n \\quad | \\quad \\text{Gửi góp cuối kỳ: } T_n = \\frac{A}{r}\\big[(1+r)^n - 1\\big]$$',
    explanation: 'Nếu gửi góp ĐẦU mỗi kỳ nhân thêm $(1+r)$ ở tử số. Luôn đổi năm sang tháng cho khớp kỳ lãi.'
  },
  {
    id: 'qr-3',
    domainId: 'math',
    topicId: 'math-log-integral',
    category: 'Lôgarit & Tích phân',
    title: 'Đổi cơ số lôgarit & Thể tích khối tròn xoay',
    formulaOrFact: '$$\\log_a b \\cdot \\log_b c = \\log_a c, \\qquad V = \\pi \\int_a^b [f(x)]^2\\,dx$$',
    explanation: 'Khi đảo cận tích phân $\\int_b^a f(x)\\,dx = -\\int_a^b f(x)\\,dx$ nhớ đổi dấu.'
  },
  {
    id: 'qr-4',
    domainId: 'math',
    topicId: 'math-graph-lp',
    category: 'Đồ thị & Tối ưu',
    title: 'Đếm cạnh Ma trận kề & Cây khung nhỏ nhất',
    formulaOrFact: '$$|E| = \\frac{1}{2}\\sum_{i,j}\\mathbf{1}_{(a_{ij}>0)}, \\qquad |E_{\\text{Kruskal}}| = n - 1$$',
    explanation: 'Thuật toán Kruskal: xếp cạnh tăng dần, chọn đủ $n-1$ cạnh không tạo chu trình.'
  },
  {
    id: 'qr-5',
    domainId: 'math',
    topicId: 'math-trig-seq-limit',
    category: 'Lượng giác & Tam giác',
    title: 'Định lí Cosin & Công thức nhân đôi',
    formulaOrFact: '$$\\cos A = \\frac{b^2 + c^2 - a^2}{2bc}, \\qquad \\cos 2x = 1 - 2\\sin^2 x = 2\\cos^2 x - 1$$',
    explanation: 'Áp dụng nhanh cho các đẳng thức cạnh tam giác và phương trình lượng giác bậc hai.'
  },
  {
    id: 'qr-6',
    domainId: 'math',
    topicId: 'math-prob-stat',
    category: 'Xác suất Bayes',
    title: 'Công thức Bayes (2 lô hàng xác suất bằng nhau)',
    formulaOrFact: '$$P(A \\mid B) = \\frac{P(A)P(B \\mid A)}{P(A)P(B \\mid A) + P(\\bar{A})P(B \\mid \\bar{A})} \\xrightarrow{P(A)=P(\\bar{A})} \\frac{p_A}{p_A + p_{\\bar{A}}}$$',
    explanation: 'Rút gọn siêu nhanh khi hai lô hàng được chọn ngẫu nhiên với xác suất $1/2$ như nhau.'
  },
  {
    id: 'qr-7',
    domainId: 'math',
    topicId: 'math-prob-stat',
    category: 'Thống kê ghép nhóm',
    title: 'Trung vị mẫu số liệu ghép nhóm',
    formulaOrFact: '$$M_e = u_m + \\frac{\\frac{n}{2} - C}{n_m}\\cdot(u_{m+1} - u_m)$$',
    explanation: '$C$ là tần số tích lũy các nhóm trước nhóm chứa trung vị; kiểm tra kỹ độ rộng $u_{m+1} - u_m$ nếu khoảng không đều.'
  },
  {
    id: 'qr-8',
    domainId: 'math',
    topicId: 'math-geometry-oxyz',
    category: 'Hình học Không gian & Oxyz',
    title: 'Khoảng cách điểm – mặt phẳng (Oxyz & Thể tích)',
    formulaOrFact: '$$d\\big(M_0,(P)\\big) = \\frac{|Ax_0+By_0+Cz_0+D|}{\\sqrt{A^2+B^2+C^2}}, \\qquad d\\big(H,(SBD)\\big) = \\frac{3V_{S.BHD}}{S_{\\triangle SBD}}$$',
    explanation: 'Trong Oxyz, góc đường thẳng – mặt phẳng dùng $\\sin\\varphi = \\frac{|\\vec{u}\\cdot\\vec{n}|}{|\\vec{u}|\\,|\\vec{n}|}$.'
  },
  {
    id: 'qr-9',
    domainId: 'math',
    topicId: 'math-logic-data',
    category: 'Phân tích số liệu',
    title: 'Tốc độ tăng trưởng kép CAGR & Tính ngược thị phần',
    formulaOrFact: '$$\\text{CAGR} = \\left(\\frac{V_{\\text{cuối}}}{V_{\\text{đầu}}}\\right)^{\\frac{1}{n}} - 1, \\qquad p_{\\text{trước}} = p_{\\text{sau}}\\cdot\\frac{1 + r_{\\text{thị trường}}}{1 + r_{\\text{công ty}}}$$',
    explanation: 'Giai đoạn 2015–2025 có số năm $n = 2025 - 2015 = 10$.'
  },
  {
    id: 'qr-10',
    domainId: 'math',
    topicId: 'math-logic-data',
    category: 'Logic mệnh đề',
    title: 'Mệnh đề phản đảo & Ký hiệu Logic chọn nhóm',
    formulaOrFact: '$$(P \\Rightarrow Q) \\iff (\\neg Q \\Rightarrow \\neg P), \\qquad J \\Leftrightarrow M \\text{ (cùng chọn/cùng bỏ)}$$',
    explanation: 'Luôn viết sẵn mệnh đề phản đảo bên cạnh giả thiết gốc để loại trừ nhanh đáp án.'
  },

  // Language
  {
    id: 'qr-11',
    domainId: 'language',
    topicId: 'lang-vietnamese-practice',
    category: 'Chính tả & Hán Việt',
    title: 'Bộ từ chính tả & Hán Việt hay bẫy V-ACT',
    formulaOrFact: 'sỗ sàng · súc tích · trau chuốt · khắt khe · giành giật · chẩn đoán · vô hình trung',
    explanation: 'Nhớ cặp từ cổ Truyện Kiều: "hồng quân" = đấng tạo hóa; "hồng quần" = người con gái đẹp.'
  },
  {
    id: 'qr-12',
    domainId: 'language',
    topicId: 'lang-vietnamese-practice',
    category: 'Tu từ Tiếng Việt',
    title: 'Phân biệt Ẩn dụ và Hoán dụ',
    formulaOrFact: 'Ẩn dụ = Tương đồng (giống tính chất)  |  Hoán dụ = Tương cận (dấu hiệu đi liền)',
    explanation: 'Trang phục (áo chàm), bộ phận cơ thể (bàn tay) chỉ con người luôn là Hoán dụ.'
  },
  {
    id: 'qr-13',
    domainId: 'language',
    topicId: 'lang-literature',
    category: 'Thể loại Văn học',
    title: 'Nhân vật Chèo cổ & Hư cấu vs Phi hư cấu',
    formulaOrFact: 'Đào thương (Thị Phương, Thị Kính) vs Đào lẳng (Thị Mầu)  |  Kí/Phóng sự = Phi hư cấu',
    explanation: 'Văn học viết đề cao cá tính mới lạ; Văn học dân gian mang tính tập thể, mô típ lặp lại.'
  },
  {
    id: 'qr-14',
    domainId: 'language',
    topicId: 'lang-english',
    category: 'Tiếng Anh — Lỗi sai',
    title: '4 bẫy ngữ pháp tìm lỗi sai V-ACT',
    formulaOrFact: 'Mathematics + V(số ít) · students\' (không students\'s) · KHÔNG dùng ", that" · wanted her (không hers)',
    explanation: 'Che mệnh đề quan hệ giữa hai dấu phẩy để kiểm tra hòa hợp chủ ngữ chính và động từ chính.'
  },
  {
    id: 'qr-15',
    domainId: 'language',
    topicId: 'lang-english',
    category: 'Tiếng Anh — Viết lại câu',
    title: 'Khớp sắc thái & Liên từ',
    formulaOrFact: 'possibly ↔ might/may · Don\'t forget to V ↔ reminded sb to V · Despite + N (không Despite of)',
    explanation: 'Loại ngay đáp án chứa `definitely`, `certain`, `always` khi câu gốc chỉ là phỏng đoán.'
  },

  // Natural Sciences
  {
    id: 'qr-16',
    domainId: 'natural-science',
    topicId: 'ns-physics',
    category: 'Vật lí — Quang học',
    title: 'Năng lượng photon & Quy đổi đơn vị ánh sáng',
    formulaOrFact: '$$\\varepsilon = hf = \\frac{hc}{\\lambda}, \\qquad \\varepsilon\\,(\\text{eV}) \\approx \\frac{1242}{\\lambda\\,(\\text{nm})}, \\qquad f_{\\min} = \\frac{c}{\\lambda_{\\max}}$$',
    explanation: 'Nhớ $1\\,\\mu\\text{m} = 10^{-6}\\text{ m}$; $1\\,\\text{nm} = 10^{-9}\\text{ m}$; $1\\,\\text{eV} = 1{,}6\\times 10^{-19}\\text{ J}$.'
  },
  {
    id: 'qr-17',
    domainId: 'natural-science',
    topicId: 'ns-physics',
    category: 'Vật lí — Nhiệt & Hạt nhân',
    title: 'Khí lí tưởng & Định luật phóng xạ',
    formulaOrFact: '$$\\frac{p_1 V_1}{T_1} = \\frac{p_2 V_2}{T_2}\\; (T = t^\\circ\\text{C}+273), \\qquad m = m_0\\cdot 2^{-t/T}$$',
    explanation: 'Bắt buộc đổi nhiệt độ sang Kelvin; phân biệt khối lượng còn lại ($2^{-t/T}$) với đã phân rã.'
  },
  {
    id: 'qr-18',
    domainId: 'natural-science',
    topicId: 'ns-scientific-reasoning',
    category: 'Hóa học — Dung dịch',
    title: 'Định luật Raoult (Áp suất hơi bão hòa)',
    formulaOrFact: '$$P_A = P_A^0 \\cdot \\frac{n_A}{n_A + n_B} \\implies M_B \\uparrow \\;\\Rightarrow\\; n_B \\downarrow \\;\\Rightarrow\\; P_A \\uparrow$$',
    explanation: 'Cùng dung môi: hai dung dịch có cùng áp suất hơi bão hòa khi và chỉ khi có cùng số mol chất tan $n_B$.'
  },
  {
    id: 'qr-19',
    domainId: 'natural-science',
    topicId: 'ns-chemistry',
    category: 'Hóa học — Điện hóa',
    title: 'Pin Galvani & Định luật Faraday điện phân',
    formulaOrFact: '$$E^\\circ_{\\text{pin}} = E^\\circ_{\\text{cathode}(+)} - E^\\circ_{\\text{anode}(-)} > 0, \\qquad n_e = \\frac{I\\cdot t}{96500}$$',
    explanation: 'Anode là kim loại có $E^\\circ$ nhỏ hơn (bị oxi hóa). Thời gian $t$ tính bằng giây.'
  },
  {
    id: 'qr-20',
    domainId: 'natural-science',
    topicId: 'ns-biology',
    category: 'Sinh học',
    title: 'Cấu trúc DNA & Cân bằng Hardy–Weinberg',
    formulaOrFact: '$$H = 2A + 3G = N + G, \\qquad p^2(AA) + 2pq(Aa) + q^2(aa) = 1$$',
    explanation: 'Trong bảng thí nghiệm `mean ± SD`, sai số $\\pm\\text{SD}$ nhỏ hơn mới là phép đo đáng tin cậy hơn.'
  },

  // Social Sciences
  {
    id: 'qr-21',
    domainId: 'social-science',
    topicId: 'ss-history',
    category: 'Lịch sử',
    title: 'Phục hưng Tây Âu & 4 mốc lịch sử Việt Nam',
    formulaOrFact: 'Phục hưng (Ý, TK XIV–XVI, giai cấp tư sản) · Giơnevơ (1954) · Paris (1973) · Đổi mới (1986) · ASEAN (1995)',
    explanation: 'Phục hưng kế thừa TINH HOA văn hóa Hy Lạp – Rôma cổ đại (không phải khôi phục toàn bộ).'
  },
  {
    id: 'qr-22',
    domainId: 'social-science',
    topicId: 'ss-geography',
    category: 'Địa lí',
    title: 'Tuổi trung vị & Chọn nhanh Biểu đồ',
    formulaOrFact: 'Tuổi trung vị chia dân số thành 2 nửa bằng nhau (50%/50%) · Tròn (≤3 năm) · Miền (≥4 năm) · Đường (tốc độ tăng)',
    explanation: 'Già hóa dân số làm giảm lao động và tăng chi phí an sinh, không gây mất cân bằng giới tính khi sinh.'
  },
  {
    id: 'qr-23',
    domainId: 'social-science',
    topicId: 'ss-econ-law',
    category: 'Kinh tế & Pháp luật',
    title: '4 Trách nhiệm xã hội doanh nghiệp & GDP vs GNI',
    formulaOrFact: 'Kinh tế · Pháp lý · Đạo đức (bao bì xanh, ống hút tre) · Nhân văn (từ thiện)  |  GDP (lãnh thổ) vs GNI (quốc tịch)',
    explanation: 'Ngân hàng xét cấp tín dụng khởi nghiệp dựa vào kế hoạch kinh doanh chi tiết, khả thi.'
  }
];
