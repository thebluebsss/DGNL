import { KnowledgeDomain } from '../types/knowledge';

export const socialScienceDomain: KnowledgeDomain = {
  id: 'social-science',
  index: '04',
  title: 'Khoa học Xã hội',
  shortTitle: 'Khoa học Xã hội',
  description:
    'Hệ thống Lịch sử Việt Nam & Văn minh thế giới (Phục hưng Tây Âu), Địa lí tự nhiên – dân cư (Tuổi trung vị) và GDKT&PL (Trách nhiệm xã hội doanh nghiệp & Khởi nghiệp) bám sát V-ACT 2026 & HSA.',
  hsaShare: 'Phần Khoa học tự chọn (17 câu/môn)',
  vactShare: '9 câu trong Phần 3.2 Suy luận khoa học (Câu 112–120)',
  accentTextClass: 'text-[#7C3AED]',
  topics: [
    {
      id: 'ss-history',
      domainId: 'social-science',
      index: '4.1',
      title: 'Lịch sử Việt Nam & Văn minh Thế giới',
      subtitle: 'Văn hóa Phục hưng Tây Âu, Trật tự thế giới sau 1945, Kháng chiến 1945–1975 và Đổi mới 1986',
      examTarget: 'HSA & V-ACT',
      weightNote: '17 câu (HSA chọn Sử) và cụm ngữ liệu Lịch sử văn minh (Câu 115–117 V-ACT)',
      overview:
        'Bổ sung chuyên sâu mảng Lịch sử văn minh thế giới (Phong trào Văn hóa Phục hưng Tây Âu thế kỉ XIV–XVI xuất hiện ở Câu 115–117 V-ACT 2026) bên cạnh toàn bộ trục sự kiện lịch sử hiện đại Việt Nam & thế giới.',
      sections: [
        {
          id: 'hist-renaissance-world',
          title: '1. Văn hóa Phục hưng Tây Âu & Trật tự thế giới sau 1945',
          summary:
            'Hiểu rõ bối cảnh kinh tế – xã hội sản sinh phong trào Phục hưng và các tổ chức quốc tế lớn (LHQ, ASEAN).',
          keyPoints: [
            'Phong trào Văn hóa Phục hưng Tây Âu (thế kỉ XIV–XVI, Câu 115–117 V-ACT 2026): ra đời đầu tiên ở Ý trong bối cảnh kinh tế công thương thành thị phát triển, quan hệ sản xuất tư bản chủ nghĩa dần hình thành; do GIAI CẤP TƯ SẢN đang lên lãnh đạo chống lại giáo lí phong kiến – nhà thờ lỗi thời.',
            'Bản chất vừa "kế thừa" vừa "cách mạng" của Văn hóa Phục hưng: KẾ THỪA tinh hoa văn hóa Hy Lạp – Rôma cổ đại (lưu ý: chọn lọc tinh hoa, KHÔNG phải khôi phục toàn bộ văn hóa thế giới cổ đại!) và phát triển lên tầm cao mới mang tư tưởng nhân văn tư sản.',
            'Hội nghị Ianta ($2/1945$) thiết lập Trật tự hai cực ($1945\\text{–}1991$); Liên hợp quốc thành lập ngày $24/10/1945$.',
            'ASEAN thành lập ngày $8/8/1967$ tại Bangkok; Việt Nam gia nhập ngày $28/7/1995$; Cộng đồng ASEAN hình thành ngày $31/12/2015$ trên 3 trụ cột (Chính trị – An ninh, Kinh tế, Văn hóa – Xã hội).'
          ],
          examTrap:
            'Trong câu hỏi bản chất phong trào Văn hóa Phục hưng (Câu 117 V-ACT), chú ý bẫy ngôn từ giữa "kế thừa tinh hoa văn hóa Hy Lạp – Rôma cổ đại" (ĐÚNG) với "khôi phục toàn bộ" hoặc "văn hóa thế giới cổ đại" (SAI vì quá rộng và không chọn lọc).'
        },
        {
          id: 'hist-vn-modern',
          title: '2. Các mốc quyết định của Cách mạng Việt Nam (1945–nay)',
          summary:
            'Bảng đối chiếu nhanh các chiến dịch quân sự bước ngoặt, hiệp định ngoại giao và đường lối Đổi mới.',
          table: {
            caption: 'Các chiến dịch & hiệp định bước ngoặt 1945–1986',
            headers: ['Sự kiện', 'Thời gian', 'Ý nghĩa bước ngoặt cốt lõi'],
            rows: [
              ['Cách mạng tháng Tám', '8/1945', 'Giành chính quyền cả nước; 2/9/1945 khai sinh nước VNDCCH'],
              ['Chiến dịch Việt Bắc', 'Thu – Đông 1947', 'Đánh bại hoàn toàn chiến lược "đánh nhanh thắng nhanh" của Pháp'],
              ['Chiến dịch Biên giới', 'Thu – Đông 1950', 'Mở thông biên giới Việt – Trung; giành quyền chủ động chiến trường Bắc Bộ'],
              ['Chiến dịch Điện Biên Phủ', '13/3 – 7/5/1954', 'Đập tan kế hoạch Nava, quyết định thắng lợi Hội nghị Giơnevơ (21/7/1954)'],
              ['Phong trào Đồng khởi', '1959–1960', 'Chuyển cách mạng miền Nam từ giữ gìn lực lượng sang thế tiến công'],
              ['Điện Biên Phủ trên không', '18–29/12/1972', 'Đánh bại tập kích B-52, buộc Mỹ kí Hiệp định Paris (27/1/1973)'],
              ['Chiến dịch Hồ Chí Minh', '26–30/4/1975', 'Giải phóng hoàn toàn miền Nam, thống nhất đất nước'],
              ['Đại hội VI của Đảng', '12/1986', 'Khởi xướng công cuộc Đổi mới toàn diện, trọng tâm là đổi mới kinh tế']
            ]
          }
        }
      ],
      examples: [
        {
          id: 'ex-ss-hist-1',
          topicId: 'ss-history',
          domainId: 'social-science',
          code: 'SỬ-01',
          difficulty: 'Thông hiểu',
          examTarget: 'V-ACT',
          question:
            'Vì sao phong trào Văn hóa Phục hưng ở Tây Âu (thế kỉ XIV–XVI) vừa mang tính "kế thừa" vừa mang tính "cách mạng"?',
          options: [
            { label: 'A', text: 'Vì nó khôi phục toàn bộ văn hóa Hy Lạp – Rôma cổ đại, phát triển lên tầm cao mới.' },
            { label: 'B', text: 'Vì nó kế thừa tinh hoa văn hóa Hy Lạp – Rôma cổ đại, phát triển lên một tầm cao mới.' },
            { label: 'C', text: 'Vì nó khôi phục toàn bộ văn hóa thế giới cổ đại, phát triển lên tầm cao mới.' },
            { label: 'D', text: 'Vì nó kế thừa tinh hoa văn hóa thế giới cổ đại, phát triển lên một tầm cao mới.' }
          ],
          correctAnswer: 'B',
          solutionSteps: [
            'Bước 1: Phạm vi địa lí – văn hóa: Văn hóa Phục hưng xuất phát từ Ý, dựa trực tiếp vào di sản Hy Lạp – Rôma cổ đại (không phải toàn bộ văn hóa thế giới cổ đại như Ai Cập, Trung Hoa, Ấn Độ) $\\implies$ loại C và D.',
            'Bước 2: Phương thức tiếp thu: Giai cấp tư sản chỉ chọn lọc "kế thừa tinh hoa" những yếu tố tiến bộ phù hợp để đấu tranh chống giáo lí phong kiến, không "khôi phục toàn bộ" xã hội chiếm hữu nô lệ cổ đại $\\implies$ loại A. Chọn B.'
          ],
          keyTakeaway:
            'Trong các câu hỏi trắc nghiệm Lịch sử – Suy luận, luôn loại các cụm từ tuyệt đối hóa như "khôi phục toàn bộ" khi đối sánh với "kế thừa tinh hoa".'
        },
        {
          id: 'ex-ss-hist-2',
          topicId: 'ss-history',
          domainId: 'social-science',
          code: 'SỬ-02',
          difficulty: 'Thông hiểu',
          examTarget: 'HSA & V-ACT',
          question:
            'Điểm giống nhau cơ bản giữa thắng lợi của Chiến dịch Điện Biên Phủ (1954) và trận "Điện Biên Phủ trên không" (12/1972) là gì?',
          options: [
            { label: 'A', text: 'Đều diễn ra chủ yếu tại vùng rừng núi Tây Bắc.' },
            { label: 'B', text: 'Đều là thắng lợi quân sự quyết định buộc đối phương kí hiệp định chấm dứt chiến tranh.' },
            { label: 'C', text: 'Đều trực tiếp giải phóng hoàn toàn miền Nam và thống nhất đất nước.' },
            { label: 'D', text: 'Đều đánh bại hoàn toàn chiến lược "đánh nhanh thắng nhanh" của đối phương.' }
          ],
          correctAnswer: 'B',
          solutionSteps: [
            'Bước 1: Loại A (12/1972 diễn ra trên bầu trời Hà Nội – Hải Phòng); loại C (thống nhất đất nước là 30/4/1975); loại D ("đánh nhanh thắng nhanh" bị phá sản ở Việt Bắc 1947).',
            'Bước 2: Cả hai đều là đỉnh cao quân sự trực tiếp buộc Pháp kí Hiệp định Giơnevơ (1954) và Mỹ kí Hiệp định Paris (1973). Chọn B.'
          ],
          keyTakeaway:
            'Gặp câu hỏi "điểm giống nhau", loại ngay chi tiết chỉ đúng với một trong hai sự kiện.'
        }
      ]
    },
    {
      id: 'ss-geography',
      domainId: 'social-science',
      index: '4.2',
      title: 'Địa lí Tự nhiên – Dân cư & Kỹ năng Biểu đồ',
      subtitle: 'Gió mùa Việt Nam, Tuổi trung vị & Già hóa dân số và Quy tắc chọn biểu đồ chuẩn',
      examTarget: 'HSA & V-ACT',
      weightNote: '17 câu (HSA chọn Địa) và chùm đọc hiểu Dân số học (Câu 112–114 V-ACT)',
      overview:
        'Kết hợp Địa lí tự nhiên Việt Nam, Địa lí dân cư hiện đại (chỉ số tuổi trung vị, nguyên nhân và thách thức già hóa dân số — Câu 112–114 V-ACT 2026) cùng bảng quy tắc vàng chọn biểu đồ.',
      sections: [
        {
          id: 'geo-population-nature',
          title: '1. Địa lí Dân cư (Tuổi trung vị & Già hóa) và Tự nhiên Việt Nam',
          summary:
            'Hiểu chính xác bản chất chỉ số tuổi trung vị (median age) cùng đặc trưng khí hậu gió mùa Việt Nam.',
          keyPoints: [
            'Tuổi trung vị (Median Age — Câu 112–114 V-ACT 2026): là mốc tuổi chia dân số một lãnh thổ thành HAI NHÓM CÓ SỐ LƯỢNG BẰNG NHAU ($50\\%$ lớn hơn và $50\\%$ nhỏ hơn mốc tuổi đó). Tuổi trung vị tăng cao (như Hoa Kỳ đạt $38{,}9$ tuổi năm 2022) phản ánh cơ cấu dân số đang GIÀ HÓA nhanh.',
            'Nguyên nhân chủ yếu làm tăng tuổi trung vị: tỉ lệ sinh giảm (kết hôn muộn, sinh ít con), tuổi thọ trung bình tăng, và giảm lượng người nhập cư trẻ trong độ tuổi lao động.',
            'Thách thức của già hóa dân số: suy giảm lực lượng lao động, gia tăng gánh nặng chi phí an sinh xã hội – y tế – lương hưu, chậm tăng trưởng kinh tế (LƯU Ý: già hóa dân số KHÔNG trực tiếp gây mất cân bằng giới tính khi sinh!).',
            'Khí hậu Việt Nam: gió mùa Đông Bắc tạo mùa đông lạnh ở miền Bắc (phía Bắc Bạch Mã); gió mùa Tây Nam đầu hạ gặp dãy Trường Sơn Bắc gây hiệu ứng phơn (gió Lào khô nóng) cho đồng bằng ven biển Bắc Trung Bộ.'
          ]
        },
        {
          id: 'geo-charts',
          title: '2. Quy tắc vàng chọn Biểu đồ Địa lí',
          summary:
            'Nhận diện đúng loại biểu đồ chỉ qua từ khóa và số mốc năm trong bảng số liệu.',
          table: {
            caption: 'Bảng chọn loại biểu đồ chuẩn theo yêu cầu đề bài',
            headers: ['Từ khóa trong câu hỏi', 'Loại biểu đồ thích hợp nhất', 'Điều kiện áp dụng'],
            rows: [
              ['Cơ cấu / tỉ trọng ($1\\text{–}3$ năm)', 'Biểu đồ Tròn', 'Tổng thành phần $= 100\\%$, số mốc năm ít ($\\le 3$ năm)'],
              ['Chuyển dịch cơ cấu qua nhiều năm', 'Biểu đồ Miền', 'Tổng $= 100\\%$, chuỗi thời gian dài ($\\ge 4$ mốc năm)'],
              ['Tốc độ tăng trưởng (năm gốc $= 100\\%$)', 'Biểu đồ Đường', 'So sánh nhịp độ tăng nhiều đối tượng khác đơn vị'],
              ['So sánh quy mô / sản lượng', 'Biểu đồ Cột (đơn, ghép, chồng)', 'Thể hiện rõ giá trị tuyệt đối từng đối tượng'],
              ['Đồng thời 2 đối tượng khác đơn vị', 'Biểu đồ Kết hợp (Cột + Đường)', 'Ví dụ: Sản lượng (tấn) và Giá trị (triệu USD)']
            ]
          },
          examTrap:
            'Phân biệt câu hỏi "tuổi trung vị phản ánh cơ cấu dân số già" vs "tuổi trung vị chia dân số thành hai nhóm bằng nhau": đọc kỹ xem đề hỏi định nghĩa hay số liệu cụ thể của năm được nêu.'
        }
      ],
      examples: [
        {
          id: 'ex-ss-geo-1',
          topicId: 'ss-geography',
          domainId: 'social-science',
          code: 'ĐỊA-01',
          difficulty: 'Thông hiểu',
          examTarget: 'V-ACT',
          context:
            'Năm 2022, tuổi trung vị dân số Hoa Kỳ đạt kỷ lục $38{,}9$ tuổi (tăng mạnh từ $30$ tuổi năm 1980 và $35$ tuổi năm 2000) chủ yếu do tỉ lệ sinh thấp và giảm nhập cư.',
          question:
            'Nhận định nào sau đây KHÔNG phải là thách thức trực tiếp đối với Hoa Kỳ khi tuổi trung vị dân số ngày càng tăng cao?',
          options: [
            { label: 'A', text: 'Sự suy giảm số người trong độ tuổi lao động.' },
            { label: 'B', text: 'Sự già hóa dân số diễn ra nhanh chóng.' },
            { label: 'C', text: 'Sự gia tăng chi phí an sinh xã hội và y tế.' },
            { label: 'D', text: 'Sự mất cân bằng về giới tính khi sinh.' }
          ],
          correctAnswer: 'D',
          solutionSteps: [
            'Bước 1: Tuổi trung vị tăng cao đồng nghĩa tỉ trọng người cao tuổi tăng và lớp trẻ giảm $\\implies$ trực tiếp gây ra già hóa dân số (B), thiếu hụt lực lượng lao động (A) và tăng áp lực chi trả an sinh – y tế (C).',
            'Bước 2: Mất cân bằng giới tính khi sinh (D) xuất phát từ tâm lí trọng nam khinh nữ / lựa chọn giới tính thai nhi, không phải hệ quả của việc tăng tuổi trung vị dân số. Chọn D.'
          ],
          keyTakeaway:
            'Với câu hỏi loại trừ "KHÔNG phải thách thức", tách rõ nhóm hệ quả nhân khẩu học về TUỔI (lao động, hưu trí, an sinh) với vấn đề GIỚI TÍNH.'
        },
        {
          id: 'ex-ss-geo-2',
          topicId: 'ss-geography',
          domainId: 'social-science',
          code: 'ĐỊA-02',
          difficulty: 'Nhận biết',
          examTarget: 'HSA & V-ACT',
          question:
            'Để thể hiện sự chuyển dịch cơ cấu giá trị xuất khẩu theo nhóm hàng của Việt Nam giai đoạn $2015\\text{–}2024$ (gồm $6$ mốc năm, tổng bằng $100\\%$), loại biểu đồ nào thích hợp nhất?',
          options: [
            { label: 'A', text: 'Biểu đồ đường' },
            { label: 'B', text: 'Biểu đồ miền' },
            { label: 'C', text: 'Biểu đồ tròn' },
            { label: 'D', text: 'Biểu đồ cột đơn' }
          ],
          correctAnswer: 'B',
          solutionSteps: [
            'Bước 1: Từ khóa "chuyển dịch cơ cấu" (tỉ trọng tổng $100\\%$) kết hợp chuỗi thời gian dài $6$ mốc năm ($\\ge 4$ năm).',
            'Bước 2: Biểu đồ Miền thể hiện rõ nhất sự chuyển dịch cơ cấu theo thời gian dài. Chọn B.'
          ],
          keyTakeaway:
            'Nhớ cặp công thức: Cơ cấu $\\le 3$ năm $\\to$ Tròn; Chuyển dịch cơ cấu $\\ge 4$ năm $\\to$ Miền.'
        }
      ]
    },
    {
      id: 'ss-econ-law',
      domainId: 'social-science',
      index: '4.3',
      title: 'Giáo dục Kinh tế & Pháp luật',
      subtitle: 'Trách nhiệm xã hội doanh nghiệp, Lập kế hoạch kinh doanh – Tín dụng, GDP/GNI và Trách nhiệm pháp lí',
      examTarget: 'HSA & V-ACT',
      weightNote: '3 câu tình huống kinh tế khởi nghiệp (Câu 118–120 V-ACT 2026) & HSA',
      overview:
        'Bổ sung trọn vẹn mảng Kinh tế khởi nghiệp GDPT 2018 xuất hiện ở 3 câu cuối đề V-ACT 2026: 4 cấp độ trách nhiệm xã hội của doanh nghiệp, quy trình lập kế hoạch kinh doanh, điều kiện cấp tín dụng ngân hàng cùng các khái niệm kinh tế vĩ mô và pháp luật.',
      sections: [
        {
          id: 'econ-csr-startup',
          title: '1. Trách nhiệm xã hội của doanh nghiệp, Khởi nghiệp & Tín dụng',
          summary:
            'Phân biệt chính xác 4 hình thức trách nhiệm xã hội doanh nghiệp và 6 bước lập kế hoạch kinh doanh.',
          table: {
            caption: '4 cấp độ Trách nhiệm xã hội của doanh nghiệp (CSR — Câu 118 V-ACT 2026)',
            headers: ['Hình thức trách nhiệm', 'Nội dung cốt lõi', 'Ví dụ điển hình'],
            rows: [
              ['Trách nhiệm kinh tế', 'Sản xuất hàng hóa đáp ứng thị trường, tạo lợi nhuận, việc làm và tăng trưởng', 'Tạo doanh thu bền vững, trả lương công bằng'],
              ['Trách nhiệm pháp lý', 'Tuân thủ bắt buộc các quy định của pháp luật nhà nước', 'Đăng ký kinh doanh, nộp thuế đủ, đảm bảo an toàn lao động'],
              ['Trách nhiệm đạo đức', 'Tự nguyện thực hiện chuẩn mực đạo đức, không gây hại xã hội – môi trường dù luật chưa bắt buộc', 'Dùng túi giấy, ống hút tre bảo vệ môi trường; kinh doanh trung thực'],
              ['Trách nhiệm nhân văn (từ thiện)', 'Đóng góp tự nguyện cho cộng đồng, nâng cao phúc lợi xã hội', 'Tài trợ học bổng, xây nhà tình thương, ủng hộ vùng thiên tai']
            ]
          },
          keyPoints: [
            'Các bước lập kế hoạch kinh doanh (Câu 120 V-ACT 2026): (1) Xác định định hướng, ý tưởng kinh doanh $\\to$ (2) Xác định mục tiêu kinh doanh $\\to$ (3) Phân tích các điều kiện thực hiện ý tưởng (sản phẩm/thực đơn, khách hàng mục tiêu, giá cả, phân công nhân sự, tài chính – nguồn nguyên liệu) $\\to$ (4) Xác định chiến lược kinh doanh $\\to$ (5) Xác định kế hoạch tổ chức thực hiện $\\to$ (6) Đánh giá rủi ro và biện pháp xử lý.',
            'Điều kiện quan trọng nhất để ngân hàng cấp tín dụng cho dự án khởi nghiệp (Câu 119 V-ACT 2026): có KẾ HOẠCH KINH DOANH CHI TIẾT, KHẢ THI (chứng minh được dòng tiền và khả năng hoàn trả nợ gốc + lãi), chứ không chỉ dựa vào niềm tin hay ý tưởng độc đáo.',
            'Phân biệt GDP (sản xuất trong phạm vi LÃNH THỔ quốc gia) và GNI (thu nhập thuộc QUYỀN SỞ HỮU công dân/doanh nghiệp quốc gia đó).'
          ],
          examTrap:
            'Rất dễ nhầm giữa "Trách nhiệm đạo đức" (dùng bao bì xanh, ống hút tre, không gian dối trong hoạt động kinh doanh hằng ngày) với "Trách nhiệm nhân văn" (làm từ thiện, tài trợ cộng đồng).'
        },
        {
          id: 'law-basics',
          title: '2. 4 loại Vi phạm pháp luật & Quy luật Cung – Cầu',
          summary:
            'Phân biệt trách nhiệm hình sự, hành chính, dân sự, kỉ luật và quan hệ giá – cung – cầu.',
          table: {
            caption: 'Phân biệt 4 loại vi phạm pháp luật',
            headers: ['Loại vi phạm', 'Bản chất hành vi', 'Chế tài tương ứng'],
            rows: [
              ['Hình sự', 'Hành vi nguy hiểm cho xã hội bị coi là tội phạm (Bộ luật Hình sự)', 'Phạt tù, cải tạo không giam giữ...'],
              ['Hành chính', 'Xâm phạm quy tắc quản lí nhà nước (giao thông, thuế...) chưa tới mức tội phạm', 'Cảnh cáo, phạt tiền, tước giấy phép'],
              ['Dân sự', 'Xâm phạm quan hệ tài sản và nhân thân (hợp đồng, bồi thường thiệt hại)', 'Bồi thường thiệt hại, xin lỗi công khai'],
              ['Kỉ luật', 'Vi phạm nội quy cơ quan, trường học, đơn vị lao động', 'Khiển trách, cảnh cáo, buộc thôi việc']
            ]
          }
        }
      ],
      examples: [
        {
          id: 'ex-ss-csr-1',
          topicId: 'ss-econ-law',
          domainId: 'social-science',
          code: 'KTPL-01',
          difficulty: 'Thông hiểu',
          examTarget: 'V-ACT',
          context:
            'An và Khang khởi nghiệp mở tiệm bánh ngọt kết hợp quán cà phê. Họ tự nguyện dùng túi giấy và ống hút tre thay cho đồ nhựa dùng một lần để bảo vệ môi trường.',
          question:
            'Việc sử dụng túi giấy và ống hút tre là biểu hiện của hình thức trách nhiệm xã hội nào của doanh nghiệp?',
          options: [
            { label: 'A', text: 'Trách nhiệm pháp lý' },
            { label: 'B', text: 'Trách nhiệm đạo đức' },
            { label: 'C', text: 'Trách nhiệm kinh tế' },
            { label: 'D', text: 'Trách nhiệm nhân văn' }
          ],
          correctAnswer: 'B',
          solutionSteps: [
            'Bước 1: Việc dùng túi giấy, ống hút tre chưa phải nghĩa vụ luật định bắt buộc xử phạt $\\implies$ loại A (pháp lý); không nhằm tối đa hóa lợi nhuận trực tiếp $\\implies$ loại C (kinh tế).',
            'Bước 2: Đây không phải hoạt động từ thiện hay quyên góp cộng đồng (nhân văn), mà là ứng xử tự nguyện tuân theo chuẩn mực bảo vệ môi trường ngay trong quy trình kinh doanh $\\implies$ Trách nhiệm đạo đức. Chọn B.'
          ],
          keyTakeaway:
            'Phân biệt nhanh: Đạo đức = làm đúng đắn, thân thiện môi trường trong vận hành kinh doanh; Nhân văn = đóng góp thiện nguyện cho cộng đồng.'
        },
        {
          id: 'ex-ss-econ-2',
          topicId: 'ss-econ-law',
          domainId: 'social-science',
          code: 'KTPL-02',
          difficulty: 'Thông hiểu',
          examTarget: 'HSA & V-ACT',
          question:
            'Một doanh nghiệp Nhật Bản mở nhà máy tại Bắc Ninh (Việt Nam) và tạo ra giá trị gia tăng $50$ triệu USD trong năm $2025$. Khoản giá trị này được tính vào chỉ tiêu nào?',
          options: [
            { label: 'A', text: 'Tính vào GDP của Việt Nam và GNI của Nhật Bản' },
            { label: 'B', text: 'Tính vào GNI của Việt Nam và GDP của Nhật Bản' },
            { label: 'C', text: 'Chỉ tính vào GDP của Nhật Bản' },
            { label: 'D', text: 'Tính vào cả GDP và GNI của Việt Nam' }
          ],
          correctAnswer: 'A',
          solutionSteps: [
            'Bước 1: GDP tính theo LÃNH THỔ sản xuất $\\to$ nhà máy ở Bắc Ninh nên tính vào GDP của Việt Nam.',
            'Bước 2: GNI tính theo QUỐC TỊCH chủ sở hữu $\\to$ doanh nghiệp Nhật Bản nên thu nhập tính vào GNI của Nhật Bản. Chọn A.'
          ],
          keyTakeaway:
            'GDP theo "ĐẤT" (lãnh thổ); GNI theo "NGƯỜI" (quốc tịch chủ sở hữu).'
        },
        {
          id: 'ex-ss-law-3',
          topicId: 'ss-econ-law',
          domainId: 'social-science',
          code: 'KTPL-03',
          difficulty: 'Thông hiểu',
          examTarget: 'HSA & V-ACT',
          question:
            'Anh K điều khiển xe máy vượt đèn đỏ và va quẹt làm hỏng đuôi xe ô tô của chị M (không gây thương tích về người). Anh K phải chịu những loại trách nhiệm pháp lí nào?',
          options: [
            { label: 'A', text: 'Trách nhiệm hình sự và trách nhiệm kỉ luật' },
            { label: 'B', text: 'Trách nhiệm hành chính và trách nhiệm dân sự' },
            { label: 'C', text: 'Chỉ chịu trách nhiệm hành chính' },
            { label: 'D', text: 'Trách nhiệm hình sự và trách nhiệm dân sự' }
          ],
          correctAnswer: 'B',
          solutionSteps: [
            'Bước 1: Vượt đèn đỏ vi phạm quy tắc giao thông đường bộ $\\to$ Trách nhiệm hành chính.',
            'Bước 2: Làm hư hỏng tài sản của người khác phải bồi thường sửa chữa $\\to$ Trách nhiệm dân sự. Chọn B.'
          ],
          keyTakeaway:
            'Một hành vi có thể đồng thời phát sinh cả trách nhiệm hành chính (với Nhà nước) và dân sự (bồi thường cho cá nhân bị thiệt hại).'
        }
      ]
    }
  ]
};
