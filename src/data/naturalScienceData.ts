import { KnowledgeDomain } from '../types/knowledge';

export const naturalScienceDomain: KnowledgeDomain = {
  id: 'natural-science',
  index: '03',
  title: 'Khoa học Tự nhiên',
  shortTitle: 'Khoa học Tự nhiên',
  description:
    'Hệ thống kiến thức chuẩn GDPT 2018 cho Vật lí, Hóa học, Sinh học và chuyên đề Kỹ năng Suy luận Khoa học – Phân tích Thí nghiệm (Phần 3.2 V-ACT 2026).',
  hsaShare: 'Phần Khoa học tự chọn (17 câu/môn)',
  vactShare: 'Trọng tâm trong 18 câu Suy luận khoa học (Câu 103–111)',
  accentTextClass: 'text-[#B45309]',
  topics: [
    {
      id: 'ns-physics',
      domainId: 'natural-science',
      index: '3.1',
      title: 'Vật lí trọng tâm ĐGNL',
      subtitle: 'Vật lí nhiệt – Khí lí tưởng, Dao động – Sóng, Ánh sáng – Photon và Vật lí hạt nhân',
      examTarget: 'HSA & V-ACT',
      weightNote: '17 câu (HSA chọn Lí) hoặc chùm câu Suy luận Quang – Sóng (V-ACT)',
      overview:
        'Bao quát các mảng trọng tâm GDPT 2018: Vật lí nhiệt & Khí lí tưởng, Dao động – Sóng điện từ, Lưỡng tính sóng–hạt của ánh sáng – Năng lượng photon (xuất hiện trực tiếp ở Câu 106–108 V-ACT 2026) và Vật lí hạt nhân.',
      sections: [
        {
          id: 'phys-thermo-gas',
          title: '1. Vật lí nhiệt & Phương trình trạng thái Khí lí tưởng',
          summary:
            'Định luật I nhiệt động lực học, nhiệt chuyển thể và 3 đẳng quá trình của khí lí tưởng.',
          keyPoints: [
            'Định luật I Nhiệt động lực học: $\\Delta U = A + Q$ ($Q > 0$ nhận nhiệt, $Q < 0$ truyền nhiệt; $A > 0$ nhận công, $A < 0$ thực hiện công).',
            'Nhiệt độ tuyệt đối Kelvin: $T\\,(\\text{K}) = t\\,(^\\circ\\text{C}) + 273$. BẮT BUỘC đổi sang Kelvin trước khi tính.',
            'Ba đẳng quá trình: Đẳng nhiệt ($pV = \\text{const}$), Đẳng áp ($\\frac{V}{T} = \\text{const}$), Đẳng tích ($\\frac{p}{T} = \\text{const}$).'
          ],
          formulas: [
            {
              label: 'Phương trình Clapeyron – Trạng thái Khí lí tưởng',
              expression: '$$pV = nRT, \\qquad \\frac{p_1 V_1}{T_1} = \\frac{p_2 V_2}{T_2}$$',
              note: 'Với $R = 8{,}31\\;\\text{J/(mol}\\cdot\\text{K)}$ hoặc $0{,}082\\;\\text{atm}\\cdot\\text{lít/(mol}\\cdot\\text{K)}$.'
            },
            {
              label: 'Nhiệt lượng & Nhiệt chuyển thể',
              expression: '$$Q = m\\,c\\,\\Delta t, \\qquad Q_{\\text{nc}} = \\lambda\\,m, \\qquad Q_{\\text{hh}} = L\\,m$$',
              note: 'Trong quá trình nóng chảy hay sôi của chất kết tinh, nhiệt độ không đổi.'
            }
          ],
          examTrap:
            'Quên đổi nhiệt độ từ $^\\circ\\text{C}$ sang $\\text{K}$ (ví dụ từ $27^\\circ\\text{C}$ lên $127^\\circ\\text{C}$ là từ $300\\text{ K}$ lên $400\\text{ K}$).'
        },
        {
          id: 'phys-osc-photon-nuclear',
          title: '2. Dao động – Ánh sáng (Photon) & Vật lí hạt nhân',
          summary:
            'Hệ thức dao động điều hòa, năng lượng photon, đổi đơn vị bước sóng và định luật phóng xạ.',
          keyPoints: [
            'Dao động điều hòa $x = A\\cos(\\omega t + \\varphi)$: $v_{\\max} = \\omega A$, $a_{\\max} = \\omega^2 A$, hệ thức độc lập $A^2 = x^2 + \\left(\\frac{v}{\\omega}\\right)^2$.',
            'Lưỡng tính sóng – hạt của ánh sáng (Câu 106–108 V-ACT 2026): ánh sáng là sóng điện từ truyền trong chân không với $c = 3\\times 10^8\\text{ m/s}$ (thí nghiệm Michelson–Morley bác bỏ môi trường ê-te) và có tính hạt (photon trong hiện tượng quang điện).',
            'Thang bước sóng: tia cực tím ($\\lambda < 380\\text{ nm}$, gây bỏng da $< 320\\text{ nm}$), khả kiến ($380\\text{–}760\\text{ nm}$), hồng ngoại ($> 760\\text{ nm}$). Bước sóng càng lớn thì tần số và năng lượng photon càng nhỏ!',
            'Quy đổi đơn vị bắt buộc nhớ: $1\\,\\mu\\text{m} = 10^{-6}\\text{ m}$, $1\\,\\text{nm} = 10^{-9}\\text{ m}$, $1\\,\\text{eV} = 1{,}6\\times 10^{-19}\\text{ J}$.'
          ],
          formulas: [
            {
              label: 'Năng lượng photon & Tần số ánh sáng',
              expression: '$$\\varepsilon = hf = \\frac{hc}{\\lambda}, \\qquad f = \\frac{c}{\\lambda}$$',
              note: 'Hằng số Planck $h = 6{,}625\\times 10^{-34}\\text{ J}\\cdot\\text{s}$. Tính nhanh ra eV: $\\varepsilon\\,(\\text{eV}) \\approx \\frac{1{,}242}{\\lambda\\,(\\mu\\text{m})}$.'
            },
            {
              label: 'Cơ năng con lắc lò xo & Định luật phóng xạ',
              expression: '$$W = \\frac{1}{2}kA^2 = \\frac{1}{2}m\\omega^2 A^2, \\qquad m = m_0\\cdot 2^{-t/T}$$',
              note: 'Đổi $A$ sang mét (m) khi tính $W$ ra Joule; phân biệt khối lượng còn lại ($2^{-t/T}$) với đã phân rã ($1 - 2^{-t/T}$).'
            }
          ],
          solveTip:
            'Công thức tính siêu tốc năng lượng photon theo eV không cần bấm nhiều số mũ: $\\varepsilon\\,(\\text{eV}) \\approx \\frac{1242}{\\lambda\\,(\\text{nm})}$. Ví dụ $\\lambda = 320\\text{ nm} \\implies \\varepsilon \\approx \\frac{1242}{320} \\approx 3{,}88\\text{ eV}$ (khớp ngay Câu 108 V-ACT 2026!).'
        }
      ],
      examples: [
        {
          id: 'ex-ns-phys-1',
          topicId: 'ns-physics',
          domainId: 'natural-science',
          code: 'LÍ-01',
          difficulty: 'Thông hiểu',
          examTarget: 'HSA & V-ACT',
          question:
            'Một lượng khí lí tưởng có thể tích $6\\text{ lít}$ ở áp suất $2\\text{ atm}$ và nhiệt độ $27^\\circ\\text{C}$. Đun nóng đẳng áp khối khí đến $127^\\circ\\text{C}$ thì thể tích mới bằng bao nhiêu?',
          options: [
            { label: 'A', text: '$8\\text{ lít}$' },
            { label: 'B', text: '$4{,}5\\text{ lít}$' },
            { label: 'C', text: '$12\\text{ lít}$' },
            { label: 'D', text: '$28{,}2\\text{ lít}$' }
          ],
          correctAnswer: 'A',
          solutionSteps: [
            'Bước 1: Đổi sang thang Kelvin: $T_1 = 27 + 273 = 300\\text{ K}$; $T_2 = 127 + 273 = 400\\text{ K}$.',
            'Bước 2: Quá trình đẳng áp (định luật Charles): $\\frac{V_1}{T_1} = \\frac{V_2}{T_2}$.',
            'Bước 3: Thay số: $V_2 = 6 \\times \\frac{400}{300} = 8\\text{ lít}$. Chọn A.'
          ],
          keyTakeaway:
            'Luôn cộng $273$ để đổi $^\\circ\\text{C}$ sang $\\text{K}$ trước khi lập tỉ số.'
        },
        {
          id: 'ex-ns-phys-2',
          topicId: 'ns-physics',
          domainId: 'natural-science',
          code: 'LÍ-02',
          difficulty: 'Thông hiểu',
          examTarget: 'V-ACT',
          context:
            'Kính thiên văn James Webb thu nhận bức xạ điện từ có bước sóng trong chân không từ $0{,}60\\,\\mu\\text{m}$ đến $28{,}5\\,\\mu\\text{m}$. Biết $c = 3\\times 10^8\\text{ m/s}$.',
          question:
            'Tần số ánh sáng nhỏ nhất mà kính thiên văn James Webb có thể thu được gần đúng bằng bao nhiêu?',
          options: [
            { label: 'A', text: '$1{,}1\\times 10^{13}\\text{ Hz}$' },
            { label: 'B', text: '$5{,}0\\times 10^{14}\\text{ Hz}$' },
            { label: 'C', text: '$9{,}4\\times 10^{14}\\text{ Hz}$' },
            { label: 'D', text: '$3{,}9\\times 10^{14}\\text{ Hz}$' }
          ],
          correctAnswer: 'A',
          solutionSteps: [
            'Bước 1: Vì $f = \\frac{c}{\\lambda}$ tỉ lệ nghịch với bước sóng, tần số NHỎ NHẤT ứng với bước sóng LỚN NHẤT: $\\lambda_{\\max} = 28{,}5\\,\\mu\\text{m} = 28{,}5\\times 10^{-6}\\text{ m}$.',
            'Bước 2: Thay vào công thức: $f_{\\min} = \\frac{3\\times 10^8}{28{,}5\\times 10^{-6}} \\approx 1{,}053\\times 10^{13}\\text{ Hz} \\approx 1{,}1\\times 10^{13}\\text{ Hz}$. Chọn A.'
          ],
          keyTakeaway:
            'Ghi nhớ cặp nghịch đảo: $f_{\\min} \\iff \\lambda_{\\max}$ và $\\varepsilon_{\\max} \\iff \\lambda_{\\min}$. Phương án B ($5{,}0\\times 10^{14}\\text{ Hz}$) chính là $f_{\\max}$ (bẫy dùng nhầm $\\lambda_{\\min}$).'
        },
        {
          id: 'ex-ns-phys-3',
          topicId: 'ns-physics',
          domainId: 'natural-science',
          code: 'LÍ-03',
          difficulty: 'Nhận biết',
          examTarget: 'HSA & V-ACT',
          question:
            'Đồng vị phóng xạ $^{131}_{53}\\text{I}$ có chu kì bán rã $T = 8\\text{ ngày}$. Sau $24\\text{ ngày}$, tỉ lệ phần trăm khối lượng chất phóng xạ còn lại chưa phân rã là bao nhiêu?',
          options: [
            { label: 'A', text: '$25{,}0\\%$' },
            { label: 'B', text: '$12{,}5\\%$' },
            { label: 'C', text: '$87{,}5\\%$' },
            { label: 'D', text: '$6{,}25\\%$' }
          ],
          correctAnswer: 'B',
          solutionSteps: [
            'Bước 1: Số chu kì bán rã: $n = \\frac{t}{T} = \\frac{24}{8} = 3$.',
            'Bước 2: Tỉ lệ khối lượng còn lại: $\\frac{m}{m_0} = 2^{-3} = \\frac{1}{8} = 12{,}5\\%$. Chọn B.'
          ],
          keyTakeaway:
            'Phân biệt câu hỏi "còn lại" ($2^{-n}$) với "đã phân rã" ($1 - 2^{-n} = 87{,}5\\%$).'
        }
      ]
    },
    {
      id: 'ns-chemistry',
      domainId: 'natural-science',
      index: '3.2',
      title: 'Hóa học trọng tâm ĐGNL',
      subtitle: 'Hóa hữu cơ IUPAC, Pin điện – Điện phân và Hóa lí dung dịch',
      examTarget: 'HSA & V-ACT',
      weightNote: '17 câu (HSA chọn Hóa) hoặc câu hỏi ứng dụng – dung dịch (V-ACT)',
      overview:
        'Chuẩn danh pháp IUPAC GDPT 2018: Ester – Carbohydrate – Amine/Peptide – Polymer, Điện hóa (Pin Galvani & Điện phân) cùng tư duy tính số mol chất tan trong các bài dung dịch thực tế.',
      sections: [
        {
          id: 'chem-organic',
          title: '1. Hóa học Hữu cơ trọng tâm (Danh pháp IUPAC)',
          summary:
            'Phản ứng đặc trưng và bảng thuốc thử nhận biết Ester, Carbohydrate, Amine – Peptide.',
          keyPoints: [
            'Ester $\\text{RCOOR\'}$: thủy phân trong acid thuận nghịch; xà phòng hóa trong kiềm một chiều. Ester của phenol ($\\text{RCOOC}_6\\text{H}_5$) phản ứng $\\text{NaOH}$ tỉ lệ $1:2$ tạo $2$ muối và nước.',
            'Carbohydrate: Glucose và Fructose đều tráng bạc ($\\text{AgNO}_3/\\text{NH}_3$) và hòa tan $\\text{Cu(OH)}_2$ xanh lam; riêng Glucose làm mất màu nước $\\text{Br}_2$. Saccharose không tráng bạc. Tinh bột làm xanh dung dịch $\\text{I}_2$.',
            'Tripeptide trở lên ($\\ge 2$ liên kết peptide) cho phản ứng màu biuret (tím) với $\\text{Cu(OH)}_2/\\text{OH}^-$.',
            'Khối lượng mol hay dùng trong bài dung dịch (Câu 104–105 V-ACT 2026): $\\text{H}_2\\text{O} = 18$, Urea $(\\text{NH}_2)_2\\text{CO} = 60$, Glycerol $\\text{C}_3\\text{H}_8\\text{O}_3 = 92$, Glucose $\\text{C}_6\\text{H}_{12}\\text{O}_6 = 180$, Sorbitol $\\text{C}_6\\text{H}_{14}\\text{O}_6 = 182$, Saccharose/Maltose $\\text{C}_{12}\\text{H}_{22}\\text{O}_{11} = 342$.'
          ],
          table: {
            caption: 'Bảng nhận biết nhanh các hợp chất hữu cơ thường gặp',
            headers: ['Chất', 'Thuốc thử đặc trưng', 'Hiện tượng nhận biết'],
            rows: [
              ['Glucose / Fructose', 'Thuốc thử Tollens ($\\text{AgNO}_3/\\text{NH}_3$), $t^\\circ$', 'Kết tủa bạc trắng bám thành ống nghiệm'],
              ['Glucose (phân biệt Fructose)', 'Nước Bromine ($\\text{Br}_2$)', 'Glucose làm mất màu nước $\\text{Br}_2$; Fructose không'],
              ['Aniline ($\\text{C}_6\\text{H}_5\\text{NH}_2$)', 'Nước Bromine ($\\text{Br}_2$)', 'Kết tủa trắng 2,4,6-tribromoaniline'],
              ['Tripeptide / Protein', '$\\text{Cu(OH)}_2$ trong môi trường kiềm', 'Xuất hiện hợp chất màu tím (phản ứng biuret)']
            ]
          }
        },
        {
          id: 'chem-electro-inorg',
          title: '2. Pin điện hóa & Điện phân',
          summary:
            'Tính sức điện động chuẩn pin Galvani và định luật Faraday về điện phân.',
          keyPoints: [
            'Trong pin Galvani: Anode ($-$) là kim loại có thế điện cực chuẩn $E^\\circ$ NHỎ HƠN (bị oxi hóa); Cathode ($+$) có $E^\\circ$ LỚN HƠN (xảy ra sự khử).',
            'Điện phân dung dịch: Cathode ($-$) khử cation có tính oxi hóa mạnh trước ($\\text{Ag}^+ > \\text{Fe}^{3+} > \\text{Cu}^{2+} > \\text{H}^+ > \\text{H}_2\\text{O}$).'
          ],
          formulas: [
            {
              label: 'Sức điện động chuẩn Pin điện hóa & Định luật Faraday',
              expression: '$$E^\\circ_{\\text{pin}} = E^\\circ_{\\text{cathode}(+)} - E^\\circ_{\\text{anode}(-)} > 0, \\qquad n_e = \\frac{I \\cdot t}{96500}$$',
              note: 'Khối lượng chất thoát ra tại điện cực: $m = \\frac{A \\cdot I \\cdot t}{n \\cdot 96500}$ với $I\\,(\\text{A}),\\; t\\,(\\text{s})$.'
            }
          ],
          examTrap:
            'Khi cô cạn dung dịch sau phản ứng xà phòng hóa ester bằng $\\text{NaOH}$ dư, chất rắn khan thu được GỒM CẢ MUỐI VÀ $\\text{NaOH}$ DƯ.'
        }
      ],
      examples: [
        {
          id: 'ex-ns-chem-1',
          topicId: 'ns-chemistry',
          domainId: 'natural-science',
          code: 'HÓA-01',
          difficulty: 'Thông hiểu',
          examTarget: 'HSA & V-ACT',
          question:
            'Đun nóng hoàn toàn $8{,}8\\text{ gam}$ ethyl acetate ($\\text{CH}_3\\text{COOC}_2\\text{H}_5$, $M = 88$) với $150\\text{ ml}$ dung dịch $\\text{NaOH}\\;1\\text{M}$. Cô cạn dung dịch sau phản ứng thu được bao nhiêu gam chất rắn khan?',
          options: [
            { label: 'A', text: '$8{,}2\\text{ gam}$' },
            { label: 'B', text: '$10{,}2\\text{ gam}$' },
            { label: 'C', text: '$14{,}8\\text{ gam}$' },
            { label: 'D', text: '$12{,}3\\text{ gam}$' }
          ],
          correctAnswer: 'B',
          solutionSteps: [
            'Bước 1: $n_{\\text{ester}} = \\frac{8{,}8}{88} = 0{,}1\\text{ mol}$; $n_{\\text{NaOH}} = 0{,}15 \\times 1 = 0{,}15\\text{ mol}$.',
            'Bước 2: Phản ứng $\\text{CH}_3\\text{COOC}_2\\text{H}_5 + \\text{NaOH} \\to \\text{CH}_3\\text{COONa} + \\text{C}_2\\text{H}_5\\text{OH}$ tạo $0{,}1\\text{ mol}$ muối ($M = 82$) và dư $0{,}05\\text{ mol NaOH}$ ($M = 40$).',
            'Bước 3: Khối lượng chất rắn khan: $m = 0{,}1 \\times 82 + 0{,}05 \\times 40 = 8{,}2 + 2{,}0 = 10{,}2\\text{ gam}$. Chọn B.'
          ],
          keyTakeaway:
            'Luôn kiểm tra chất dư khi đề hỏi "khối lượng chất rắn khan" sau khi cô cạn.'
        },
        {
          id: 'ex-ns-chem-2',
          topicId: 'ns-chemistry',
          domainId: 'natural-science',
          code: 'HÓA-02',
          difficulty: 'Nhận biết',
          examTarget: 'HSA & V-ACT',
          question:
            'Cho thế điện cực chuẩn $E^\\circ(\\text{Zn}^{2+}/\\text{Zn}) = -0{,}763\\text{ V}$ và $E^\\circ(\\text{Cu}^{2+}/\\text{Cu}) = +0{,}340\\text{ V}$. Sức điện động chuẩn của pin Galvani $\\text{Zn–Cu}$ là:',
          options: [
            { label: 'A', text: '$0{,}423\\text{ V}$' },
            { label: 'B', text: '$1{,}103\\text{ V}$' },
            { label: 'C', text: '$-1{,}103\\text{ V}$' },
            { label: 'D', text: '$0{,}763\\text{ V}$' }
          ],
          correctAnswer: 'B',
          solutionSteps: [
            'Bước 1: Vì $-0{,}763 < +0{,}340$ nên $\\text{Zn}$ là anode ($-$) và $\\text{Cu}$ là cathode ($+$).',
            'Bước 2: $E^\\circ_{\\text{pin}} = +0{,}340 - (-0{,}763) = 1{,}103\\text{ V}$. Chọn B.'
          ],
          keyTakeaway:
            'Sức điện động chuẩn của pin luôn dương; cẩn thận dấu trừ hai lần: $a - (-b) = a + b$.'
        }
      ]
    },
    {
      id: 'ns-biology',
      domainId: 'natural-science',
      index: '3.3',
      title: 'Sinh học trọng tâm ĐGNL',
      subtitle: 'Di truyền phân tử, Operon Lac, Quần thể Hardy–Weinberg, Màng tế bào và Sinh thái học',
      examTarget: 'HSA & V-ACT',
      weightNote: '17 câu (HSA chọn Sinh) hoặc thí nghiệm Sinh học tế bào (V-ACT)',
      overview:
        'Gồm Di truyền phân tử, Điều hòa Operon Lac, Di truyền quần thể Hardy–Weinberg, và kiến thức Sinh học tế bào (tính thấm chọn lọc của màng sinh chất dưới tác động của hóa chất và nhiệt độ — xuất hiện trong Câu 109–111 V-ACT 2026).',
      sections: [
        {
          id: 'bio-molecular',
          title: '1. Cơ chế Di truyền phân tử, Operon Lac & Màng sinh chất',
          summary:
            'Nguyên tắc bổ sung DNA, cơ chế đóng/mở Operon Lac và tính thấm chọn lọc của màng tế bào.',
          keyPoints: [
            'DNA mạch kép: $A = T$ ($2$ liên kết hydrogen), $G = C$ ($3$ liên kết hydrogen), $\\%A + \\%G = 50\\%$.',
            'Operon Lac (E. coli): không có lactose $\\to$ protein ức chế bám vùng vận hành O $\\to$ ngừng phiên mã; có lactose $\\to$ bất hoạt protein ức chế $\\to$ phiên mã Z, Y, A diễn ra.',
            'Tính thấm màng sinh chất (ứng dụng Câu 109–111 V-ACT 2026): màng cấu tạo từ lớp kép phospholipid có tính khảm động; chất tẩy rửa hoặc nước thải làm phá vỡ lớp lipid $\\to$ TĂNG tính thấm màng $\\to$ sắc tố nội bào (betacyanin) thoát ra ngoài nhiều hơn. Nhiệt độ thấp ($4^\\circ\\text{C}$) làm giảm độ linh động lớp lipid và giảm tốc độ khuếch tán $\\to$ làm thay đổi độ hấp thụ quang.'
          ],
          formulas: [
            {
              label: 'Cấu trúc DNA mạch kép & Tái bản $k$ lần',
              expression: '$$N = 2A + 2G, \\qquad H = 2A + 3G = N + G, \\qquad L = \\frac{N}{2} \\cdot 3{,}4\\;\\text{\\AA}$$',
              note: 'Sau $k$ lần nhân đôi từ $1$ DNA tạo $2^k$ DNA con; số nucleotide môi trường cung cấp: $N_{\\text{mt}} = N(2^k - 1)$.'
            }
          ]
        },
        {
          id: 'bio-genetics-eco',
          title: '2. Di truyền Quần thể (Hardy–Weinberg) & Sinh thái học',
          summary:
            'Cấu trúc di truyền quần thể cân bằng và dòng năng lượng trong hệ sinh thái.',
          keyPoints: [
            'Quần thể tự thụ phấn qua $n$ thế hệ: tỉ lệ dị hợp giảm còn $\\left(\\frac{1}{2}\\right)^n y_0$.',
            'Hệ sinh thái: hiệu suất truyền năng lượng giữa hai bậc dinh dưỡng kế tiếp chỉ đạt khoảng $10\\%$.'
          ],
          formulas: [
            {
              label: 'Cân bằng Hardy–Weinberg (1 gen 2 alen)',
              expression: '$$p^2\\,(AA) + 2pq\\,(Aa) + q^2\\,(aa) = 1 \\qquad (p + q = 1)$$',
              note: 'Nhận biết cân bằng: $\\sqrt{\\text{tỉ lệ } AA} + \\sqrt{\\text{tỉ lệ } aa} = 1$.'
            }
          ]
        }
      ],
      examples: [
        {
          id: 'ex-ns-bio-1',
          topicId: 'ns-biology',
          domainId: 'natural-science',
          code: 'SINH-01',
          difficulty: 'Thông hiểu',
          examTarget: 'HSA & V-ACT',
          question:
            'Một gen ở sinh vật nhân sơ có tổng số $2400$ nucleotide, trong đó Adenine ($A$) chiếm $20\\%$. Tổng số liên kết hydrogen của gen này là:',
          options: [
            { label: 'A', text: '$2880$' },
            { label: 'B', text: '$3120$' },
            { label: 'C', text: '$3000$' },
            { label: 'D', text: '$2640$' }
          ],
          correctAnswer: 'B',
          solutionSteps: [
            'Bước 1: $A = T = 20\\% \\times 2400 = 480$; $\\%G = 50\\% - 20\\% = 30\\% \\implies G = C = 720$.',
            'Bước 2: $H = 2A + 3G = 2(480) + 3(720) = 3120$ (hoặc tính nhanh $H = N + G = 2400 + 720 = 3120$). Chọn B.'
          ],
          keyTakeaway:
            'Dùng công thức rút gọn $H = N + G$ giúp tiết kiệm một nửa phép nhân.'
        },
        {
          id: 'ex-ns-bio-2',
          topicId: 'ns-biology',
          domainId: 'natural-science',
          code: 'SINH-02',
          difficulty: 'Thông hiểu',
          examTarget: 'HSA & V-ACT',
          question:
            'Một quần thể giao phấn ngẫu nhiên đang cân bằng di truyền có tỉ lệ kiểu hình lặn ($aa$) chiếm $4\\%$. Tỉ lệ kiểu gen dị hợp ($Aa$) trong quần thể là bao nhiêu?',
          options: [
            { label: 'A', text: '$16\\%$' },
            { label: 'B', text: '$32\\%$' },
            { label: 'C', text: '$64\\%$' },
            { label: 'D', text: '$48\\%$' }
          ],
          correctAnswer: 'B',
          solutionSteps: [
            'Bước 1: $q^2 = 4\\% = 0{,}04 \\implies q(a) = \\sqrt{0{,}04} = 0{,}2 \\implies p(A) = 1 - 0{,}2 = 0{,}8$.',
            'Bước 2: Tỉ lệ dị hợp $Aa$ là $2pq = 2 \\times 0{,}8 \\times 0{,}2 = 0{,}32 = 32\\%$. Chọn B.'
          ],
          keyTakeaway:
            'Luôn đổi $4\\% = 0{,}04$ trước khi khai căn bậc hai để tránh nhầm $\\sqrt{4\\%} = 2\\%$.'
        }
      ]
    },
    {
      id: 'ns-scientific-reasoning',
      domainId: 'natural-science',
      index: '3.4',
      title: 'Kỹ năng Suy luận Khoa học & Phân tích Thí nghiệm',
      subtitle: 'Xử lý công thức mới cho sẵn (Định luật Raoult) và đọc bảng sai số chuẩn (mean ± SD)',
      examTarget: 'V-ACT',
      weightNote: 'Dạng bài đặc trưng của Phần 3.2 V-ACT 2026 (Câu 103–111)',
      overview:
        'Trong V-ACT 2026, đề thi cung cấp các kiến thức hoặc công thức mới chưa từng học trực tiếp ở phổ thông (như định luật Raoult về áp suất hơi bão hòa, bảng độ hấp thụ quang kèm sai số $\\pm\\text{SD}$). Thí sinh không cần học thuộc trước mà cần thành thạo kỹ năng phân tích tương quan biến số và đọc bảng thí nghiệm.',
      sections: [
        {
          id: 'sr-new-formula',
          title: '1. Kỹ thuật xử lý Công thức mới cho sẵn trong đề (Ví dụ: Định luật Raoult)',
          summary:
            'Đọc nhanh quan hệ đồng biến / nghịch biến giữa các đại lượng mà không cần bấm máy tính rườm rà.',
          keyPoints: [
            'Ví dụ từ Câu 103–105 V-ACT 2026: $P_A = P_A^0 \\cdot \\frac{n_A}{n_A + n_B}$ ($n_A$ là mol dung môi, $n_B$ là mol chất tan không bay hơi).',
            'Phân tích chiều biến thiên ngay trên công thức: Vì $n_B > 0$ nên $\\frac{n_A}{n_A + n_B} < 1 \\implies P_A < P_A^0$ luôn đúng. Khi TĂNG nồng độ chất tan ($n_B$ tăng) $\\implies$ mẫu số tăng $\\implies$ phân số GIẢM $\\implies P_A$ GIẢM!',
            'So sánh cùng khối lượng $m$ các chất tan khác nhau: $n_B = \\frac{m}{M}$. Chất nào có khối lượng mol $M$ CÀNG LỚN thì $n_B$ CÀNG NHỎ $\\implies P_A$ CÀNG LỚN!',
            'Tìm khối lượng chất tan khác để đạt cùng $P_A$ trong cùng lượng dung môi $n_A$: chỉ cần cho $n_{B_2} = n_{B_1} \\implies m_2 = n_{B_1} \\cdot M_2$ (bỏ qua hoàn toàn $P_A^0$ và $n_A$!).'
          ],
          formulas: [
            {
              label: 'Định luật Raoult (Áp suất hơi bão hòa dung dịch)',
              expression: '$$P_A = P_A^0 \\cdot \\frac{n_A}{n_A + n_B} \\implies M_B \\uparrow \\;\\Rightarrow\\; n_B \\downarrow \\;\\Rightarrow\\; P_A \\uparrow$$',
              note: 'Áp dụng quy tắc dây chuyền mũi tên ($\\uparrow / \\downarrow$) để giải câu so sánh trong 10 giây.'
            }
          ],
          solveTip:
            'Gặp công thức lạ trong đề Suy luận khoa học, khoanh tròn ngay đại lượng đề bài cho THAY ĐỔI và đại lượng đề bài HỎI, đặt mũi tên tăng ($\\uparrow$) hoặc giảm ($\\downarrow$) ở tử số và mẫu số để chốt chiều biến thiên.'
        },
        {
          id: 'sr-experiment-table',
          title: '2. Đọc bảng số liệu Thí nghiệm & Ý nghĩa sai số (Trung bình ± SD)',
          summary:
            'Phân biệt đối chứng âm – đối chứng dương, hiểu đúng độ tin cậy dựa trên độ lệch chuẩn $\\pm\\text{SD}$.',
          keyPoints: [
            'Nhận diện đối chứng: Nghiệm thức dùng nước sạch (NT1: $0{,}090 \\pm 0{,}006$) là ĐỐI CHỨNG ÂM (mức tổn thương nền thấp nhất); Nghiệm thức dùng chất tẩy rửa (NT5: $0{,}520 \\pm 0{,}040$) là ĐỐI CHỨNG DƯƠNG (gây phá vỡ màng mạnh nhất).',
            'Ý nghĩa giá trị trung bình (mean): trong thí nghiệm đo sắc tố betacyanin, độ hấp thụ $A_{460}$ càng cao $\\implies$ nồng độ sắc tố thoát ra càng cao $\\implies$ màng tế bào bị tổn thương (tăng tính thấm) càng nặng.',
            'Ý nghĩa sai số $\\pm\\text{SD}$ (Bẫy cực lớn ở Câu 111 V-ACT 2026!): Độ tin cậy/độ lặp lại của phép đo phụ thuộc vào MỨC ĐỘ PHÂN TÁN (sai số $\\pm$ càng nhỏ càng đáng tin cậy), KHÔNG phải giá trị trung bình càng lớn thì càng đáng tin cậy! (Ví dụ NT3 có $\\pm 0{,}105$ phân tán rộng hơn nhiều so với NT2 $\\pm 0{,}020$, nên NT3 KÉM tin cậy hơn NT2).'
          ],
          examTrap:
            'Đừng nhầm "độ hấp thụ ánh sáng cao" với "giảm tính thấm"! Sắc tố nằm BÊN TRONG tế bào, muốn đo được độ hấp thụ cao ở dung dịch bên ngoài thì màng phải TĂNG tính thấm (bị hỏng) để sắc tố khuếch tán ra ngoài.'
        }
      ],
      examples: [
        {
          id: 'ex-sr-raoult-1',
          topicId: 'ns-scientific-reasoning',
          domainId: 'natural-science',
          code: 'SLKH-01',
          difficulty: 'Thông hiểu',
          examTarget: 'V-ACT',
          context:
            'Áp suất hơi bão hòa dung dịch tuân theo $P_A = P_A^0 \\cdot \\frac{n_A}{n_A + n_B}$. Dung dịch X gồm $24\\text{ g}$ urea ($M = 60\\text{ g/mol}$) hòa tan trong $200\\text{ g}$ nước.',
          question:
            'Cần hòa tan bao nhiêu gam glucose ($\\text{C}_6\\text{H}_{12}\\text{O}_6$, $M = 180\\text{ g/mol}$, không bay hơi) vào $200\\text{ g}$ nước để tạo thành dung dịch có áp suất hơi bão hòa BẰNG dung dịch X?',
          options: [
            { label: 'A', text: '$8\\text{ gam}$' },
            { label: 'B', text: '$24\\text{ gam}$' },
            { label: 'C', text: '$36\\text{ gam}$' },
            { label: 'D', text: '$72\\text{ gam}$' }
          ],
          correctAnswer: 'D',
          solutionSteps: [
            'Bước 1: Hai dung dịch có cùng dung môi ($200\\text{ g}$ nước $\\implies$ cùng $P_A^0$ và cùng $n_A$).',
            'Bước 2: Để hai dung dịch có cùng $P_A$, chỉ cần số mol chất tan bằng nhau: $n_{\\text{glucose}} = n_{\\text{urea}} = \\frac{24}{60} = 0{,}4\\text{ mol}$.',
            'Bước 3: Khối lượng glucose cần dùng: $m = 0{,}4 \\times 180 = 72\\text{ gam}$. Chọn D.'
          ],
          keyTakeaway:
            'Không cần mất thời gian tính $n_{\\text{H}_2\\text{O}} = 200/18$ hay giá trị $P_A$ cụ thể! Khi dung môi giống nhau, $P_A$ bằng nhau $\\iff$ số mol chất tan bằng nhau.'
        },
        {
          id: 'ex-sr-raoult-2',
          topicId: 'ns-scientific-reasoning',
          domainId: 'natural-science',
          code: 'SLKH-02',
          difficulty: 'Thông hiểu',
          examTarget: 'V-ACT',
          context:
            'Hòa tan cùng một khối lượng $m$ các chất tan không bay hơi: (1) saccharose ($\\text{C}_{12}\\text{H}_{22}\\text{O}_{11}$, $M=342$), (2) maltose ($\\text{C}_{12}\\text{H}_{22}\\text{O}_{11}$, $M=342$), (3) glycerol ($\\text{C}_3\\text{H}_8\\text{O}_3$, $M=92$), (4) sorbitol ($\\text{C}_6\\text{H}_{14}\\text{O}_6$, $M=182$) vào cùng một lượng nước thu được áp suất hơi bão hòa $P_1, P_2, P_3, P_4$.',
          question: 'Mối quan hệ đúng giữa $P_1, P_2, P_3$ và $P_4$ là:',
          options: [
            { label: 'A', text: '$P_1 = P_2 < P_3 < P_4$' },
            { label: 'B', text: '$P_1 > P_2 > P_3 = P_4$' },
            { label: 'C', text: '$P_1 = P_2 = P_3 = P_4$' },
            { label: 'D', text: '$P_1 = P_2 > P_4 > P_3$' }
          ],
          correctAnswer: 'D',
          solutionSteps: [
            'Bước 1: So sánh phân tử khối: $M_1 = M_2 = 342 > M_4 = 182 > M_3 = 92$.',
            'Bước 2: Hòa tan cùng khối lượng $m$ nên số mol $n_B = \\frac{m}{M}$ xếp theo chiều ngược lại: $n_1 = n_2 < n_4 < n_3$.',
            'Bước 3: Vì $P_A = P_A^0 \\cdot \\frac{n_A}{n_A + n_B}$ nghịch biến với $n_B$, suy ra $P_1 = P_2 > P_4 > P_3$. Chọn D.'
          ],
          keyTakeaway:
            'Cùng khối lượng chất tan: $M$ càng lớn $\\implies$ số mol chất tan càng nhỏ $\\implies$ áp suất hơi dung dịch $P_A$ càng lớn.'
        },
        {
          id: 'ex-sr-exp-3',
          topicId: 'ns-scientific-reasoning',
          domainId: 'natural-science',
          code: 'SLKH-03',
          difficulty: 'Vận dụng',
          examTarget: 'V-ACT',
          context:
            'Thí nghiệm đo độ hấp thụ ánh sáng $A_{460}$ (phản ánh lượng sắc tố betacyanin thoát ra khỏi tế bào rễ củ cải đường sau 15 phút ủ ở $25^\\circ\\text{C}$, lặp 5 lần): NT1 (Nước máy): $0{,}090 \\pm 0{,}006$; NT2 (Nước thải pha loãng 25%): $0{,}150 \\pm 0{,}020$; NT3 (Nước thải không pha loãng): $0{,}400 \\pm 0{,}105$; NT4 (Nước thải pha loãng 50% + than hoạt tính): $0{,}130 \\pm 0{,}012$.',
          question: 'Nhận định nào sau đây là ĐÚNG dựa vào kết quả thí nghiệm trên?',
          options: [
            { label: 'A', text: 'Nước thải không pha loãng làm giảm tính thấm màng tế bào.' },
            { label: 'B', text: 'Kết quả NT3 đáng tin cậy hơn NT2 vì giá trị trung bình lớn hơn.' },
            { label: 'C', text: 'Lọc qua than hoạt tính kết hợp pha loãng 50% giảm tổn thương màng tế bào hiệu quả hơn so với chỉ pha loãng 25%.' },
            { label: 'D', text: 'Nhiệt độ môi trường không ảnh hưởng đến giá trị hấp thụ $A_{460}$.' }
          ],
          correctAnswer: 'C',
          solutionSteps: [
            'Bước 1: Loại A vì NT3 có $A_{460} = 0{,}400$ rất cao (so với đối chứng $0{,}090$) chứng tỏ sắc tố thoát ra nhiều $\\implies$ TĂNG tính thấm (tổn thương màng).',
            'Bước 2: Loại B vì NT3 có sai số $\\pm 0{,}105$ lớn gấp hơn 5 lần NT2 ($\\pm 0{,}020$) $\\implies$ NT3 kém ổn định/kém tin cậy hơn.',
            'Bước 3: Loại D vì nhiệt độ ảnh hưởng trực tiếp tốc độ khuếch tán và độ linh động màng lipid.',
            'Bước 4: NT4 có $A_{460} = 0{,}130 < 0{,}150$ (NT2) và gần đối chứng NT1 nhất $\\implies$ ít gây tổn thương màng hơn. Chọn C.'
          ],
          keyTakeaway:
            'Độ tin cậy trong bảng thí nghiệm gắn với sai số $\\pm\\text{SD}$ nhỏ, còn hiệu quả bảo vệ tế bào gắn với chỉ số tổn thương gần đối chứng âm nhất.'
        }
      ]
    }
  ]
};
