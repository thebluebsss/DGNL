import { KnowledgeDomain } from '../types/knowledge';

export const languageDomain: KnowledgeDomain = {
  id: 'language',
  index: '02',
  title: 'Ngôn ngữ & Văn học',
  shortTitle: 'Ngôn ngữ & Văn',
  description:
    'Hệ thống hóa Tiếng Việt thực hành (chính tả, lỗi câu, chêm xen), Đọc hiểu văn bản thông tin – nghị luận, Văn học dân gian – Chèo cổ – Phi hư cấu và Tiếng Anh V-ACT 2026.',
  hsaShare: '50 câu Văn – Ngôn ngữ (33,3%) + tùy chọn Tiếng Anh',
  vactShare: '30 câu Tiếng Việt + 30 câu Tiếng Anh (50%)',
  accentTextClass: 'text-[#0F766E]',
  topics: [
    {
      id: 'lang-vietnamese-practice',
      domainId: 'language',
      index: '2.1',
      title: 'Tiếng Việt thực hành, Chính tả & Biện pháp tu từ',
      subtitle: 'Chính tả hay sai, từ Hán Việt cổ, lỗi lặp từ nối, thành phần chêm xen và 10 biện pháp tu từ',
      examTarget: 'HSA & V-ACT',
      weightNote: '8–12 câu trong phần Tiếng Việt V-ACT (Câu 13–20) & HSA',
      overview:
        'Phủ trọn các dạng thực hành Tiếng Việt xuất hiện trực tiếp trong Đề mẫu V-ACT 2026: kiểm tra chính tả dễ nhầm, giải nghĩa từ Hán Việt, sắc thái từ nhiều nghĩa, phát hiện lỗi thừa từ liên kết/thiếu chủ ngữ, tác dụng thành phần chêm xen và biện pháp tu từ.',
      sections: [
        {
          id: 'lang-spelling-errors',
          title: '1. Chính tả hay sai, Từ Hán Việt & Thành phần chêm xen',
          summary:
            'Ghi nhớ bảng từ dễ viết sai chính tả và các cặp từ Hán Việt thường xuyên xuất hiện trong đề trắc nghiệm.',
          keyPoints: [
            'Chính tả chuẩn cần nhớ (Câu 13–14 V-ACT 2026): "sỗ sàng" (không phải sổ sàng), "súc tích" (không phải xúc tích), "trau chuốt" (không phải trao chuốt), "khắt khe" (không phải khắc khe), "xào xạc" (đúng), "giành giật" (không phải dành giật), "chẩn đoán" (không phải chuẩn đoán).',
            'Từ Hán Việt quan trọng: "vô hình trung" (tuy không có chủ định, không cố tình nhưng lại thành ra như vậy), "hồng quân" (đấng tạo hóa) vs "hồng quần" (người con gái đẹp), "yếu điểm" (điểm quan trọng), "cứu cánh" (mục đích cuối cùng).',
            'Lỗi lặp từ liên kết (Câu 17 V-ACT): dùng liền hai quan hệ từ đồng nghĩa như "bởi vậy do đó", "tuy nhiên nhưng", "vì thế cho nên".',
            'Lỗi thiếu chủ ngữ do thừa quan hệ từ đầu câu (Câu 18 V-ACT): "Nhờ kinh nghiệm... của Minh đã gây ấn tượng..." $\\to$ bỏ chữ "của" để tách "Minh" làm chủ ngữ chính.',
            'Thành phần chêm xen (biệt lập đặt trong dấu ngoặc đơn hoặc gạch ngang, Câu 20 V-ACT): có tác dụng bổ sung thông tin giải thích/tình cảm và tạo giọng điệu tự nhiên, gần gũi.'
          ],
          table: {
            caption: 'Bảng phân biệt nhanh các cặp từ chính tả & Hán Việt hay ra bẫy',
            headers: ['Viết ĐÚNG', 'Lỗi SAI hay bẫy', 'Nghĩa chính xác / Lưu ý'],
            rows: [
              ['sỗ sàng, súc tích, trau chuốt', 'sổ sàng, xúc tích, trao chuốt', 'Bộ 3 từ chính tả tần suất cao trong V-ACT'],
              ['khắt khe, giành giật, chẩn đoán', 'khắc khe, dành giật, chuẩn đoán', '"Chẩn" trong y học là xem xét bệnh, không phải "chuẩn"'],
              ['vô hình trung', 'vô hình chung', 'Không cố ý nhưng lại thành ra như vậy'],
              ['hồng quân / hồng quần', 'nhầm là "quân lính"', '"Hồng quân" = tạo hóa; "Hồng quần" = người con gái đẹp'],
              ['yếu điểm / điểm yếu', 'đánh đồng hai nghĩa', '"Yếu điểm" = điểm cốt yếu quan trọng; "Điểm yếu" = nhược điểm']
            ]
          },
          solveTip:
            'Với câu hỏi chọn nghĩa của một từ nhiều nghĩa (như từ "mỗi" trong Câu 16 V-ACT): thay thử từ "chỉ có duy nhất" vào chỗ từ "mỗi" — câu nào giữ nguyên nghĩa ("chỉ nhìn thấy có mỗi một màu đen") thì đó chính là nghĩa nhấn mạnh số lượng ít!'
        },
        {
          id: 'lang-rhetoric',
          title: '2. Phân biệt chính xác các Biện pháp tu từ',
          summary:
            'Chú trọng cặp dễ nhầm nhất: Ẩn dụ (liên tưởng tương đồng) và Hoán dụ (liên tưởng tương cận / gần gũi).',
          keyPoints: [
            'Ẩn dụ: gọi tên sự vật A bằng tên sự vật B có nét GIỐNG NHAU (tương đồng), ví dụ: "con người một chiều kích" (ẩn dụ cho kiểu người phiến diện, thiếu chiều sâu), "mặt trời trong lăng" (Bác Hồ).',
            'Hoán dụ: gọi tên sự vật A bằng tên sự vật B có quan hệ GẦN GŨI (bộ phận – toàn thể, vật chứa – vật bị chứa, dấu hiệu – sự vật), ví dụ: "Áo chàm đưa buổi phân li" (áo chàm = người dân Việt Bắc).',
            'Điệp ngữ / Điệp cấu trúc, Liệt kê, Tương phản, Nhân hóa, Nói quá, Nói giảm nói tránh, Câu hỏi tu từ.'
          ],
          examTrap:
            'Mẹo 3 giây phân biệt Ẩn dụ vs Hoán dụ: Tự hỏi "A có thuộc về hoặc là dấu hiệu vật lí đi liền với B không?". Có (áo chàm, bàn tay, mái tóc bạc) $\\to$ Hoán dụ. Không, chỉ giống nhau về tính chất/ý niệm $\\to$ Ẩn dụ.'
        }
      ],
      examples: [
        {
          id: 'ex-lang-vn-1',
          topicId: 'lang-vietnamese-practice',
          domainId: 'language',
          code: 'TV-01',
          difficulty: 'Nhận biết',
          examTarget: 'V-ACT',
          question: 'Trường hợp nào sau đây viết ĐÚNG chính tả cả ba từ?',
          options: [
            { label: 'A', text: 'Sỗ sàng, súc tích, trau chuốt.' },
            { label: 'B', text: 'Sỗ sàng, xúc tích, trau chuốt.' },
            { label: 'C', text: 'Sỗ sàng, súc tích, trao chuốt.' },
            { label: 'D', text: 'Sổ sàng, súc tích, trau chuốt.' }
          ],
          correctAnswer: 'A',
          solutionSteps: [
            'Bước 1: "Sỗ sàng" (dấu ngã) chỉ thái độ suồng sã, thiếu tế nhị $\\implies$ loại D.',
            'Bước 2: "Súc tích" (âm "s", Hán Việt nghĩa là cô đọng, giàu ý nghĩa; khác "xúc" trong cảm xúc) $\\implies$ loại B.',
            'Bước 3: "Trau chuốt" (vần "au" nghĩa là gọt giũa cẩn thận; không phải "trao" gửi) $\\implies$ loại C. Chọn A.'
          ],
          keyTakeaway:
            'Ghi nhớ bộ từ chính tả dễ nhầm trong V-ACT: sỗ sàng, súc tích, trau chuốt, khắt khe, giành giật, chẩn đoán, xào xạc.'
        },
        {
          id: 'ex-lang-vn-2',
          topicId: 'lang-vietnamese-practice',
          domainId: 'language',
          code: 'TV-02',
          difficulty: 'Thông hiểu',
          examTarget: 'HSA & V-ACT',
          question:
            'Câu "Nhờ kinh nghiệm nghiên cứu khoa học từ thời còn là sinh viên của Minh đã gây ấn tượng tốt với hội đồng đánh giá." mắc lỗi thiếu chủ ngữ. Cách sửa nào sau đây ĐÚNG và sát nghĩa gốc nhất?',
          options: [
            { label: 'A', text: 'Nhờ kinh nghiệm nghiên cứu khoa học từ thời còn là sinh viên, Minh đã gây ấn tượng tốt với hội đồng đánh giá.' },
            { label: 'B', text: 'Từ thời còn là sinh viên, nhờ kinh nghiệm nghiên cứu khoa học của Minh đã gây ấn tượng tốt với hội đồng đánh giá.' },
            { label: 'C', text: 'Nhờ kinh nghiệm nghiên cứu khoa học từ thời còn là sinh viên, hội đồng đánh giá đã có ấn tượng tốt với Minh.' },
            { label: 'D', text: 'Từ lúc còn là sinh viên, hội đồng đánh giá đã có ấn tượng tốt về kinh nghiệm nghiên cứu khoa học của Minh.' }
          ],
          correctAnswer: 'A',
          solutionSteps: [
            'Bước 1: Câu gốc đặt chữ "Nhờ..." ở đầu biến toàn bộ cụm phía trước thành trạng ngữ chỉ nguyên nhân, làm mất chủ ngữ.',
            'Bước 2: Loại B (vẫn thừa chữ "nhờ... đã gây" nên vẫn thiếu chủ ngữ). Loại C và D vì sai quy chiếu logic (trạng ngữ "từ thời còn là sinh viên" bị gắn nhầm vào chủ ngữ "hội đồng đánh giá").',
            'Bước 3: Phương án A tách cụm "Nhờ..." làm trạng ngữ và đưa "Minh" làm chủ ngữ chính, vừa đúng ngữ pháp vừa khớp quy chiếu. Chọn A.'
          ],
          keyTakeaway:
            'Khi sửa câu mở đầu bằng trạng ngữ chỉ thời gian/nguyên nhân, chủ ngữ đứng ngay sau dấu phẩy phải là ĐỐI TƯỢNG thực hiện hành động trong trạng ngữ đó.'
        }
      ]
    },
    {
      id: 'lang-reading-comp',
      domainId: 'language',
      index: '2.2',
      title: 'Đọc hiểu Văn bản (Thông tin – Nghị luận – Văn học)',
      subtitle: 'Cách tổ chức thông tin văn bản, phong cách ngôn ngữ, luận điểm và mục đích dẫn chứng',
      examTarget: 'HSA & V-ACT',
      weightNote: '10–15 câu (2 bài đọc dài Câu 21–30 trong V-ACT 2026)',
      overview:
        'Đề V-ACT 2026 đặt trọng tâm vào 2 kiểu ngữ liệu đọc hiểu: Văn bản thông tin (văn hóa – lịch sử địa phương) và Văn bản nghị luận (vấn đề học thuật – xã hội), kiểm tra cấu trúc tổ chức thông tin, câu luận điểm, thái độ tác giả và vai trò dẫn chứng.',
      sections: [
        {
          id: 'lang-info-structure',
          title: '1. Cách tổ chức thông tin & Mục đích trích dẫn trong bài đọc',
          summary:
            'Phân biệt 4 kiểu tổ chức thông tin của văn bản thông tin và nhận diện nhanh câu luận điểm trong văn bản nghị luận.',
          keyPoints: [
            '4 kiểu tổ chức thông tin (Câu 21 V-ACT 2026): (1) Trật tự thời gian (xưa $\\to$ nay, các mốc năm); (2) Trật tự không gian (ngoài $\\to$ trong, trên $\\to$ dưới); (3) Quan hệ nhân quả (vì... nên..., dẫn đến...); (4) Liệt kê đối tượng / nhiều cách lý giải song song ("có khá nhiều lý giải... Một lý giải khác...").',
            'Nhận diện câu luận điểm (Câu 26 V-ACT): thường đứng đầu đoạn (diễn dịch) hoặc cuối đoạn (quy nạp), mang tính khái quát cao nhất; các câu còn lại giải thích ("Vì..."), lấy ví dụ hoặc mở rộng.',
            'Vai trò trích dẫn tên tuổi danh nhân, tác giả nổi tiếng (L. Tolstoi, Herbert Marcuse, Jean-Paul Sartre — Câu 28 V-ACT): nhằm CHỨNG MINH và tăng sức thuyết phục cho luận điểm.',
            'Nhận diện Phong cách ngôn ngữ sinh hoạt (Câu 19 V-ACT): có yếu tố khẩu ngữ, chủ quan cá nhân, cấu trúc nói tự nhiên ("Xem lại... đó, thì thấy cơ bản đến nay vẫn đúng").'
          ],
          table: {
            caption: 'Nhận diện 6 Phong cách ngôn ngữ cơ bản',
            headers: ['Phong cách ngôn ngữ', 'Đặc trưng cốt lõi', 'Dấu hiệu nhận diện nhanh'],
            rows: [
              ['Sinh hoạt', 'Cụ thể, cảm xúc, khẩu ngữ cá nhân', 'Từ ngữ giao tiếp hằng ngày, hư từ "thì, mà, đó, nhé"'],
              ['Nghệ thuật', 'Hình tượng, truyền cảm, tu từ', 'Thơ, truyện, kịch, kí văn học'],
              ['Báo chí', 'Thời sự, ngắn gọn, sinh động', 'Bản tin, phóng sự, dẫn số liệu thời sự'],
              ['Chính luận', 'Công khai quan điểm, chặt chẽ', 'Nghị luận xã hội, lời kêu gọi, xã luận'],
              ['Khoa học', 'Khái quát, logic, khách quan', 'Thuật ngữ chuyên ngành, định nghĩa, báo cáo khoa học'],
              ['Hành chính', 'Khuôn mẫu, minh xác, công vụ', 'Nghị định, thông tư, đơn từ, hợp đồng']
            ]
          }
        },
        {
          id: 'lang-reading-strategy',
          title: '2. Chiến lược đọc hiểu & Loại trừ phương án nhiễu',
          summary:
            'Kỹ năng xác định thái độ tác giả, chủ đề bao quát và xử lý câu hỏi phủ định ("không trình bày", "không được đề cập").',
          keyPoints: [
            'Với câu hỏi thái độ tác giả (Câu 23 V-ACT): tìm các từ ngữ biểu cảm/đánh giá đặt trong ngoặc kép hoặc mang sắc thái mỉa mai, xót xa (ví dụ: kiến trúc "phá bĩnh", "chẳng ăn nhập gì" $\\to$ thái độ tiếc nuối sự mai một).',
            'Với câu hỏi "KHÔNG được đề cập / KHÔNG đúng": dùng phương pháp đối chiếu từng phương án về đúng đoạn văn chứa từ khóa; đáp án đúng là ý bị đánh tráo bản chất hoặc suy diễn thêm không có trong bài.',
            'Cảnh giác từ cực đoan trong đáp án nhiễu: "duy nhất", "hoàn toàn", "luôn luôn", "bắt buộc".'
          ]
        }
      ],
      examples: [
        {
          id: 'ex-lang-read-1',
          topicId: 'lang-reading-comp',
          domainId: 'language',
          code: 'ĐỌC-01',
          difficulty: 'Thông hiểu',
          examTarget: 'HSA & V-ACT',
          context:
            '"Dựa theo những ghi chép thì tên gọi kênh Tàu Hủ có khá nhiều lý giải. Một giả thuyết dựa vào sách của Trương Vĩnh Ký cho rằng từ \'tàu khậu\' (nhà gạch) của người Triều Châu biến âm thành \'tàu hủ\'. Một lý giải khác bắt nguồn từ hình dáng dòng kênh có những đoạn thắt như cổ hũ, đọc trại thành \'tàu hũ\'."',
          question: 'Thông tin của đoạn trích trên được tổ chức theo kiểu nào?',
          options: [
            { label: 'A', text: 'Theo trật tự thời gian.' },
            { label: 'B', text: 'Theo trật tự không gian.' },
            { label: 'C', text: 'Theo kiểu quan hệ nhân quả.' },
            { label: 'D', text: 'Theo kiểu liệt kê đối tượng.' }
          ],
          correctAnswer: 'D',
          solutionSteps: [
            'Bước 1: Đọc câu mở đoạn: "tên gọi kênh Tàu Hủ có khá nhiều lý giải" — đây là dấu hiệu báo trước việc liệt kê các giả thuyết song song.',
            'Bước 2: Đoạn văn trình bày lần lượt giả thuyết 1 (từ ngữ âm "tàu khậu") và giả thuyết 2 ("Một lý giải khác" từ hình dáng "cổ hũ"), không theo trình tự trước–sau thời gian hay vị trí không gian.',
            'Bước 3: Do đó đoạn văn tổ chức thông tin theo kiểu liệt kê đối tượng (các cách lý giải). Chọn D.'
          ],
          keyTakeaway:
            'Cụm từ báo hiệu kiểu liệt kê: "có nhiều lý giải", "thứ nhất... thứ hai...", "một cách khác...", "bên cạnh đó...".'
        },
        {
          id: 'ex-lang-read-2',
          topicId: 'lang-reading-comp',
          domainId: 'language',
          code: 'ĐỌC-02',
          difficulty: 'Thông hiểu',
          examTarget: 'HSA & V-ACT',
          context:
            '"Trí tuệ nhân tạo có thể xử lý hàng triệu dữ liệu trong vài giây, nhưng nó không có trải nghiệm sống, không biết rung động trước nỗi đau mất mát. Bởi vậy, vai trò của nhà văn trong kỷ nguyên số không mất đi, mà chuyển dịch sang kiến tạo chiều sâu nhân văn."',
          question: 'Thao tác lập luận chủ đạo được tác giả sử dụng trong đoạn trích trên là gì?',
          options: [
            { label: 'A', text: 'So sánh và bình luận' },
            { label: 'B', text: 'Chứng minh bằng số liệu lịch sử' },
            { label: 'C', text: 'Giải thích từ nguyên' },
            { label: 'D', text: 'Tự sự kết hợp miêu tả' }
          ],
          correctAnswer: 'A',
          solutionSteps: [
            'Bước 1: Câu 1 đối chiếu khả năng xử lý dữ liệu của AI với trải nghiệm cảm xúc của con người $\\to$ So sánh.',
            'Bước 2: Câu 2 nêu quan điểm đánh giá sau cụm "Bởi vậy..." $\\to$ Bình luận.',
            'Bước 3: Loại D vì "tự sự, miêu tả" là phương thức biểu đạt, không phải thao tác lập luận. Chọn A.'
          ],
          keyTakeaway:
            'Phân biệt rõ Phương thức biểu đạt (Tự sự, Miêu tả, Biểu cảm, Thuyết minh, Nghị luận, Hành chính) với Thao tác lập luận (Giải thích, Phân tích, Chứng minh, So sánh, Bình luận, Bác bỏ).'
        }
      ]
    },
    {
      id: 'lang-literature',
      domainId: 'language',
      index: '2.3',
      title: 'Văn học Việt Nam, Chèo cổ & Lý luận thể loại',
      subtitle: 'Nhân vật Chèo cổ, mô típ dân gian, hư cấu vs phi hư cấu và thi pháp văn học viết – dân gian',
      examTarget: 'HSA & V-ACT',
      weightNote: '12 câu mở đầu phần Tiếng Việt V-ACT 2026 (Câu 1–12)',
      overview:
        'Bổ sung trực tiếp các kiến thức thể loại mới trong GDPT 2018 xuất hiện dày đặc ở 12 câu đầu đề V-ACT 2026: phân loại nhân vật Chèo cổ, mô típ Sử thi, đặc điểm truyện truyền kì, yếu tố phi hư cấu trong kí và đối chiếu thi pháp văn học dân gian với văn học viết.',
      sections: [
        {
          id: 'lang-lit-folk-cheo',
          title: '1. Văn học Dân gian, Sân khấu Chèo cổ & Yếu tố Phi hư cấu',
          summary:
            'Nắm chắc phân loại tuyến nhân vật Chèo cổ, mô típ từng thể loại dân gian và ranh giới Hư cấu / Phi hư cấu.',
          table: {
            caption: 'Hệ thống nhân vật cơ bản trong sân khấu Chèo cổ Việt Nam',
            headers: ['Loại vai nhân vật', 'Đặc điểm tính cách & vai trò', 'Nhân vật tiêu biểu'],
            rows: [
              ['Đào thương (Đào chính)', 'Người phụ nữ hiền thục, thủy chung, chịu nhiều oan khuất, hi sinh', 'Thị Kính (Quan Âm Thị Kính), Thị Phương (Trương Viên)'],
              ['Đào lẳng (Đào lệch)', 'Người phụ nữ sắc sảo, táo bạo, vượt khuôn phép phong kiến', 'Thị Mầu (Quan Âm Thị Kính), Xúy Vân (Kim Nham)'],
              ['Kép (Kép chính)', 'Chàng trai thư sinh hiền lành, trọng nghĩa khí', 'Trương Viên, Kim Nham, Lưu Bình'],
              ['Lão / Mụ', 'Nhân vật lớn tuổi đại diện cho tầng lớp cha mẹ, trưởng lão', 'Mẹ chồng Trương Viên, Mãng ông'],
              ['Hề chèo', 'Nhân vật hài hước, châm biếm thói hư tật xấu xã hội', 'Hề gậy, Hề mồi']
            ]
          },
          keyPoints: [
            'Mô típ tiêu biểu Văn học dân gian (Câu 2 V-ACT): Thần thoại (giải thích nguồn gốc vũ trụ, thần linh); Sử thi (người anh hùng bộ tộc, mô típ "bị cướp vợ và chiến đấu giành lại vợ" như Đăm Săn cứu Hơ Nhị); Truyện cổ tích (người mồ côi/em út vượt thử thách); Truyện thơ (tình yêu bị ngăn trở).',
            'Truyện truyền kì trung đại (Nguyễn Dữ, Câu 3 V-ACT): đan xen yếu tố kì ảo với hiện thực, lời nhân vật chuộng ngôn từ hoa mỹ, giàu điển tích – điển cố, ước lệ, KHÔNG gần lời ăn tiếng nói suồng sã hằng ngày.',
            'Hư cấu vs Phi hư cấu (Câu 10 V-ACT): Kí, phóng sự, hồi kí sử dụng yếu tố PHI HƯ CẤU — ghi chép người thật, việc thật, địa danh và thời gian xác thực (như nguyên mẫu cô Lê Thị Nhị xã Thạch Kim năm 1967–1975).',
            'Thi pháp Văn học viết vs Văn học dân gian (Câu 12 V-ACT): Văn học viết đề cao cá tính sáng tạo độc đáo ("cái riêng biệt, mới lạ"); Văn học dân gian mang tính tập thể, truyền miệng, chấp nhận "cái quen thuộc, cái lặp lại" (mô típ, công thức truyền thống).'
          ]
        },
        {
          id: 'lang-lit-periods',
          title: '2. Tiến trình Văn học Việt Nam & Phong cách Hồ Chí Minh',
          summary:
            'Đặc điểm lớn của 4 giai đoạn văn học sử và phong cách nghệ thuật thơ Hồ Chí Minh.',
          keyPoints: [
            'Văn học trung đại (thế kỉ X–XIX): yêu nước, nhân đạo, sử dụng điển cố (như "hồn Thục đế" trong thơ Nguyễn Khuyến biểu tượng cho nỗi đau mất nước, nhớ nước).',
            'Phong cách thơ Hồ Chí Minh (Nhật ký trong tù — Câu 11 V-ACT): kết hợp màu sắc cổ điển và tinh thần hiện đại, mượn hình ảnh thiên nhiên vận động ("hết mưa là nắng hửng lên thôi") để ẩn dụ cho tâm tư, niềm lạc quan cách mạng và quy luật "khổ tận cam lai".',
            'Giai đoạn 1945–1975: khuynh hướng sử thi và cảm hứng lãng mạn cách mạng.',
            'Giai đoạn sau 1975 (đặc biệt sau 1986): hướng về đời tư – thế sự, khám phá chiều sâu phức tạp của con người (Nguyễn Minh Châu, Lưu Quang Vũ).'
          ]
        }
      ],
      examples: [
        {
          id: 'ex-lang-lit-1',
          topicId: 'lang-literature',
          domainId: 'language',
          code: 'VĂN-01',
          difficulty: 'Nhận biết',
          examTarget: 'V-ACT',
          question:
            'Trong vở chèo cổ "Trương Viên", nhân vật Thị Phương thời bình động viên chồng học hành, thời chiến hết lòng chăm sóc bảo vệ mẹ chồng và lặn lội tìm chồng thuộc loại vai nhân vật nào của nghệ thuật Chèo?',
          options: [
            { label: 'A', text: 'Kép' },
            { label: 'B', text: 'Lão' },
            { label: 'C', text: 'Đào lẳng' },
            { label: 'D', text: 'Đào thương' }
          ],
          correctAnswer: 'D',
          solutionSteps: [
            'Bước 1: Xác định giới tính và độ tuổi nhân vật: Thị Phương là người phụ nữ trẻ $\\implies$ thuộc tuyến vai "Đào" (loại A – Kép là nam trẻ, loại B – Lão là người già).',
            'Bước 2: Phân biệt "Đào lẳng" (táo bạo, lẳng lơ như Thị Mầu) với "Đào thương" (hiền đức, thủy chung, chịu thương chịu khó như Thị Kính, Thị Phương).',
            'Bước 3: Thị Phương tiêu biểu cho phẩm chất hiếu thảo, thủy chung, chịu nhiều gian truân $\\implies$ Đào thương. Chọn D.'
          ],
          keyTakeaway:
            'Chèo cổ có hai vai nữ đối lập hay hỏi nhất: Đào thương (hiền thục, hi sinh: Thị Kính, Thị Phương) và Đào lẳng (táo bạo, phá cách: Thị Mầu).'
        },
        {
          id: 'ex-lang-lit-2',
          topicId: 'lang-literature',
          domainId: 'language',
          code: 'VĂN-02',
          difficulty: 'Thông hiểu',
          examTarget: 'V-ACT',
          question:
            'Chọn cặp cụm từ phù hợp điền vào hai chỗ trống: "Thi pháp ____ đề cao sự đổi mới, sáng tạo của cá tính nghệ sĩ, tôn vinh cái riêng biệt. Trong khi đó, thi pháp ____ chấp nhận cái quen thuộc, cái lặp lại trở thành sở hữu chung của cộng đồng."',
          options: [
            { label: 'A', text: 'văn học trung đại – văn học hiện đại' },
            { label: 'B', text: 'văn học dân gian – văn học viết' },
            { label: 'C', text: 'văn học viết – văn học dân gian' },
            { label: 'D', text: 'văn học hiện đại – văn học viết' }
          ],
          correctAnswer: 'C',
          solutionSteps: [
            'Bước 1: Chỗ trống 1 đi với "cá tính nghệ sĩ", "cái riêng biệt, mới lạ" $\\implies$ đặc trưng của văn học VIẾT (có tác giả cá nhân).',
            'Bước 2: Chỗ trống 2 đi với "cái quen thuộc, cái lặp lại", "sở hữu chung của cộng đồng" $\\implies$ đặc trưng tính tập thể, tính công thức của văn học DÂN GIAN.',
            'Bước 3: Do đó cặp đúng theo đúng thứ tự là "văn học viết – văn học dân gian". Chọn C.'
          ],
          keyTakeaway:
            'Chú ý thứ tự hai chỗ trống! Phương án B đảo ngược thứ tự là bẫy rất dễ chọn vội.'
        }
      ]
    },
    {
      id: 'lang-english',
      domainId: 'language',
      index: '2.4',
      title: 'Tiếng Anh ĐGNL cốt lõi (V-ACT 30 câu)',
      subtitle: '4 nhóm lỗi sai kinh điển, Phrasal verbs, Viết lại câu đồng nghĩa & Chiến lược 6 dạng Đọc hiểu',
      examTarget: 'HSA & V-ACT',
      weightNote: '30 câu bắt buộc (Câu 31–60 V-ACT 2026); 50 câu tùy chọn HSA',
      overview:
        'Bám sát cấu trúc 4 phần của Tiếng Anh V-ACT 2026: 5 câu Điền từ (thì, phrasal verb, lượng từ, so sánh, từ loại), 5 câu Tìm lỗi sai, 5 câu Viết lại câu đồng nghĩa và 15 câu Đọc hiểu 2 bài văn.',
      sections: [
        {
          id: 'lang-eng-grammar',
          title: '1. Ngữ pháp Điền từ & 4 Nhóm lỗi sai kinh điển (Câu 31–40)',
          summary:
            'Nhận diện trong 5 giây các bẫy ngữ pháp xuất hiện liên tục trong phần Error Identification của V-ACT.',
          keyPoints: [
            'Hòa hợp chủ – vị với danh từ kết thúc bằng "-s" (Câu 36 V-ACT): tên môn học (Mathematics, Physics, Economics), tin tức (News) LUÔN chia động từ SỐ ÍT (`Mathematics ... requires`, KHÔNG phải `require`).',
            'Mệnh đề quan hệ không xác định (Câu 37, 39 V-ACT): KHÔNG BAO GIỜ dùng `that` sau dấu phẩy (`Elephants, that are...` $\\to$ sai, phải sửa thành `which`); ngược lại trước `which` bổ nghĩa cho danh từ đã xác định rõ thường cần dấu phẩy hoặc dùng đúng đại từ.',
            'Sở hữu cách danh từ số nhiều tận cùng bằng "s" (Câu 38 V-ACT): chỉ thêm dấu nháy đơn phía sau (`students\'`, KHÔNG viết `students\'s`).',
            'Đại từ tân ngữ vs Đại từ sở hữu (Câu 40 V-ACT): sau ngoại động từ dùng tân ngữ (`wanted her to marry`, KHÔNG dùng `hers` vì `hers = her + N`).',
            'Cụm động từ & Lượng từ (Câu 31–33 V-ACT): `call off` = hủy bỏ (cancel), `call on` = ghé thăm/kêu gọi; `too much` + N không đếm được (`too much rain`), `too many / a large number of` + N đếm được số nhiều; `didn\'t + V until S + had V3`.'
          ],
          table: {
            caption: 'Bảng tóm tắt Viết lại câu đồng nghĩa (Câu 41–45 V-ACT)',
            headers: ['Dạng câu gốc', 'Cấu trúc đồng nghĩa chuẩn', 'Bẫy cần loại ngay'],
            rows: [
              ['`possibly / perhaps / maybe`', '`might / may / could + V`', 'Loại ngay từ chắc chắn: `definitely, certain, always`'],
              ['Quá khứ: `was delayed because arrived late`', 'Câu điều kiện loại 3: `would have V3 if S had (not) V3`', 'Loại trộn thì sai (loại 2 hoặc đảo ngược nghĩa)'],
              ['`X is interesting, the other two are much more...`', '`X is the least interesting of the three`', 'Loại `more boring` (vì X vẫn thú vị, không hề nhàm chán!)'],
              ['`"Don\'t forget to + V"`', '`reminded sb to + V`', 'Loại đổi vai người nói – người nghe hoặc sai nghĩa phủ định']
            ]
          }
        },
        {
          id: 'lang-eng-reading',
          title: '2. Chiến lược 6 dạng câu hỏi Đọc hiểu Tiếng Anh (Câu 46–60)',
          summary:
            'Quy trình xử lý nhanh hai bài đọc 15 câu mà không cần dịch từng chữ.',
          keyPoints: [
            'Main idea / Best title: đọc câu đầu mỗi đoạn + đoạn kết; chọn tiêu đề bao quát toàn bài, loại đáp án chỉ nhắc 1 đoạn nhỏ hoặc có chữ "Only".',
            'Reference (`There`, `those`, `it`): đọc ngược lại câu ngay phía trước; khớp số ít/số nhiều (`those` thay cho danh từ số nhiều gần hợp nghĩa nhất như `storms`).',
            'Vocabulary in context (`fixed`, `dump`): đọc câu chứa từ đó để đoán nghĩa theo ngữ cảnh (không chọn nghĩa phổ biến nhất ngoài ngữ cảnh, ví dụ `typhoons dump record amounts of water` $\\to$ `drop or release suddenly`, không phải `throw away as garbage`).',
            'NOT mentioned / NOT a characteristic: gạch 3 ý có trong đoạn, cẩn thận từ phóng đại (`entire mainland China` sai vì bài chỉ nói `Beijing and other parts of China`).',
            'Author\'s purpose (`mentions scientists in order to...`): trích dẫn nhà khoa học / số liệu luôn nhằm `validate / support his or her claim` (chứng thực luận điểm).'
          ]
        }
      ],
      examples: [
        {
          id: 'ex-lang-eng-1',
          topicId: 'lang-english',
          domainId: 'language',
          code: 'ANH-01',
          difficulty: 'Thông hiểu',
          examTarget: 'V-ACT',
          question:
            'Find the ONE underlined error in the sentence: "Mathematics, (A) which many students believe (B) is too difficult, actually (C) require logical thinking (D) rather than memorization."',
          options: [
            { label: 'A', text: 'which' },
            { label: 'B', text: 'is' },
            { label: 'C', text: 'require' },
            { label: 'D', text: 'rather than' }
          ],
          correctAnswer: 'C',
          solutionSteps: [
            'Bước 1: Xác định chủ ngữ chính của câu là danh từ "Mathematics" (tên môn học tận cùng bằng -s, luôn là danh từ SỐ ÍT).',
            'Bước 2: Phần ", which many students believe is too difficult," chỉ là mệnh đề quan hệ chen giữa, không làm thay đổi số của chủ ngữ chính.',
            'Bước 3: Động từ chính phải chia ở số ít là "requires" chứ không phải "require". Chọn C.'
          ],
          keyTakeaway:
            'Khi gặp câu tìm lỗi sai có mệnh đề quan hệ nằm giữa hai dấu phẩy, hãy tạm che cụm giữa hai dấu phẩy để nối thẳng Chủ ngữ chính với Động từ chính!'
        },
        {
          id: 'ex-lang-eng-2',
          topicId: 'lang-english',
          domainId: 'language',
          code: 'ANH-02',
          difficulty: 'Thông hiểu',
          examTarget: 'HSA & V-ACT',
          question:
            'Which sentence best restates: "The shop is currently crowded possibly because its new products are very popular."?',
          options: [
            { label: 'A', text: 'The shop\'s large number of customers is definitely the result of its new products.' },
            { label: 'B', text: 'It is certain that customers always love the shop\'s new and popular products.' },
            { label: 'C', text: 'The popularity of the shop\'s new products might be attracting many customers.' },
            { label: 'D', text: 'Customers visit the shop because it is always filled with popular products.' }
          ],
          correctAnswer: 'C',
          solutionSteps: [
            'Bước 1: Khoanh từ khóa mức độ chắc chắn trong câu gốc: "possibly" (có thể, phỏng đoán chưa chắc chắn).',
            'Bước 2: Loại ngay A ("definitely"), loại B ("certain", "always"), loại D ("always" — biến suy đoán thành sự thật hiển nhiên).',
            'Bước 3: Phương án C dùng "might be attracting" diễn đạt chính xác mức độ phỏng đoán tiếp diễn hiện tại. Chọn C.'
          ],
          keyTakeaway:
            'Trong câu viết lại câu Tiếng Anh, khớp MỨC ĐỘ CHẮC CHẮN (`possibly` $\\leftrightarrow$ `might/may`) là mẹo loại nhanh 3 đáp án chỉ trong 5 giây.'
        }
      ]
    }
  ]
};
