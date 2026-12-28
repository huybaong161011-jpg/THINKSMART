export const SIFT_STEPS = [
  {
    code: '01',
    letter: 'S',
    title: 'Dừng lại (Stop)',
    subtitle: 'Kiểm soát cảm xúc trước khi bấm thích hay chia sẻ',
    description:
      'Tin giả thường kích thích sự phẫn nộ, sợ hãi hoặc tò mò cực độ. Nếu một bài viết khiến bạn muốn chia sẻ ngay lập tức, hãy dừng lại 30 giây và tự hỏi: mình đã biết rõ nguồn gốc tin này chưa?',
    actions: [
      'Tạm ngừng tương tác khi thấy tiêu đề có chữ in hoa toàn bộ hoặc dấu chấm than dày đặc.',
      'Nhận diện phản ứng cảm xúc ban đầu của chính mình (giận dữ, hoang mang, phấn khích quá mức).',
    ],
  },
  {
    code: '02',
    letter: 'I',
    title: 'Điều tra nguồn (Investigate the source)',
    subtitle: 'Xem ai đứng sau thông tin trước khi đọc sâu',
    description:
      'Đừng chỉ đánh giá một trang web qua vẻ ngoài bắt mắt. Hãy mở một thẻ trình duyệt mới để tìm hiểu xem tổ chức, tác giả hay fanpage đó là ai và có chuyên môn trong lĩnh vực này không.',
    actions: [
      'Kiểm tra tên miền (.gov.vn, .edu.vn hay tên miền lạ .xyz, .info).',
      'Tìm tên tác giả, mục "Giới thiệu" và kiểm chứng xem nguồn đó có được báo chí chính thống nhắc đến không.',
    ],
  },
  {
    code: '03',
    letter: 'F',
    title: 'Tìm nguồn đối chiếu (Find better coverage)',
    subtitle: 'Đối chiếu ít nhất 2–3 nguồn uy tín độc lập',
    description:
      'Nếu một sự kiện thực sự quan trọng (ví dụ: đổi quy chế thi THPT, nghỉ học vì bão, cảnh báo sức khỏe), chắc chắn nhiều cơ quan báo chí lớn và cơ quan quản lý sẽ đồng loạt đưa tin.',
    actions: [
      'Sao chép ý chính của tin để tìm trên Google kèm tên nguồn chính thống.',
      'Kiểm tra xem nội dung có sự khác biệt nào giữa tiêu đề mạng xã hội và bài báo chính thức hay không.',
    ],
  },
  {
    code: '04',
    letter: 'T',
    title: 'Truy nguyên ngữ cảnh (Trace claims & media)',
    subtitle: 'Kiểm tra ảnh cũ, số liệu cắt xén và nguồn gốc đầu tiên',
    description:
      'Nhiều tin sai lệch sử dụng ảnh hoặc video thật nhưng chụp từ nhiều năm trước. Hãy tìm về phát biểu, văn bản hoặc hình ảnh gốc để xem đúng ngày tháng và ngữ cảnh.',
    actions: [
      'Dùng Google Lens tìm kiếm ngược hình ảnh gây sốc.',
      'Kiểm tra ngày đăng gốc và số hiệu văn bản/nghiên cứu được trích dẫn.',
    ],
  },
  {
    code: '05',
    letter: 'B',
    title: 'Tự kiểm tra định kiến (Check bias)',
    subtitle: 'Tránh rơi vào thiên kiến xác nhận của bản thân',
    description:
      'Chúng ta thường tin nhanh hơn vào thông tin phù hợp với suy nghĩ sẵn có. Đừng chỉ hỏi "tin này sai không?", hãy tự hỏi "mình có đang muốn tin điều này quá nhanh không?"',
    actions: [
      'Tách bạch rõ giữa "sự kiện có bằng chứng" và "ý kiến suy đoán cá nhân".',
      'Nếu chưa đủ bằng chứng, chấp nhận trạng thái "Chưa đủ căn cứ" thay vì vội kết luận.',
    ],
  },
];

export const VERIFICATION_CHECKLIST = [
  {
    id: 'chk-source',
    label: 'Tôi đã kiểm tra rõ tên nguồn/website đăng bài (không phải tin nhắn ẩn danh).',
  },
  {
    id: 'chk-author',
    label: 'Tôi xác định được tác giả hoặc cơ quan chịu trách nhiệm nội dung.',
  },
  {
    id: 'chk-date',
    label: 'Tôi đã kiểm tra ngày đăng gốc để đảm bảo không phải tin cũ xào lại.',
  },
  {
    id: 'chk-evidence',
    label: 'Bài viết có bằng chứng rõ ràng (văn bản gốc, số liệu có nguồn, trích dẫn kiểm chứng được).',
  },
  {
    id: 'chk-cross',
    label: 'Tôi đã đối chiếu chéo thông tin trên ít nhất 1–2 nguồn chính thống khác.',
  },
  {
    id: 'chk-tone',
    label: 'Ngôn ngữ bài viết khách quan, không giật gân hay thúc ép chia sẻ gấp.',
  },
  {
    id: 'chk-media',
    label: 'Hình ảnh/video minh họa không có dấu hiệu cắt ghép hoặc sai ngữ cảnh.',
  },
];

export const RED_FLAG_PATTERNS = [
  {
    title: 'Tiêu đề giật gân, câu view',
    example: '"SỐC!", "CHẤN ĐỘNG!", "KHÔNG THỂ TIN NỔI!"',
    advice: 'Đọc toàn bộ nội dung gốc và đối chiếu xem tiêu đề có đang phóng đại quá mức so với sự thật.',
  },
  {
    title: 'Thúc ép hành động gấp',
    example: '"Chia sẻ ngay trước khi bị xóa", "Hạn chót trong 2 giờ"',
    advice: 'Kẻ phát tán tin giả muốn bạn hành động vội để không kịp dừng lại suy nghĩ và kiểm chứng.',
  },
  {
    title: 'Nguồn tin mập mờ, truyền miệng',
    example: '"Nghe người quen kể lại", "Một nghiên cứu nước ngoài"',
    advice: 'Tin cậy cần tên người/cơ quan cụ thể và liên kết gốc kiểm tra được.',
  },
  {
    title: 'Tên miền mạo danh',
    example: 'moet-tin-nhanh.xyz, hocbong-quoc-te.info',
    advice: 'Luôn kiểm tra kỹ phần đuôi tên miền chính thức (.gov.vn, .edu.vn) trước khi tin hoặc điền thông tin.',
  },
  {
    title: 'Đánh vào lòng trắc ẩn hoặc nỗi sợ',
    example: 'Ảnh cắt mất ngày tháng kêu gọi chuyển tiền gấp vào tài khoản cá nhân',
    advice: 'Kiểm tra ngược hình ảnh và xác minh qua phòng công tác xã hội của bệnh viện/tổ chức uy tín.',
  },
  {
    title: 'Số liệu hoặc biểu đồ không rõ nguồn',
    example: '"99% chuyên gia đồng ý", biểu đồ cắt trục gây hiểu lầm',
    advice: 'Kiểm tra cỡ mẫu, đơn vị đo, năm khảo sát và đơn vị thực hiện nghiên cứu.',
  },
];

export const TRUSTED_VN_SOURCES = [
  {
    group: 'Cơ quan nhà nước & Giáo dục',
    items: [
      { name: 'Cổng TTĐT Chính phủ', url: 'chinhphu.vn', note: 'Thông báo, nghị định và chính sách quốc gia chính thức.' },
      { name: 'Bộ Giáo dục và Đào tạo', url: 'moet.gov.vn', note: 'Quy chế thi tốt nghiệp THPT, đề minh họa, chương trình GDPT.' },
      { name: 'Bộ Y tế', url: 'moh.gov.vn', note: 'Khuyến cáo phòng bệnh, tiêm chủng và an toàn thực phẩm.' },
      { name: 'Cổng cảnh báo an toàn thông tin', url: 'khonggianmang.vn', note: 'Cảnh báo chiêu trò lừa đảo mạng và cách bảo vệ tài khoản.' },
    ],
  },
  {
    group: 'Cơ quan thông tấn & Báo chí chính thống',
    items: [
      { name: 'Thông tấn xã Việt Nam (TTXVN)', url: 'vietnamplus.vn', note: 'Hãng thông tấn quốc gia, kiểm chứng tin đa lĩnh vực.' },
      { name: 'Đài Truyền hình Việt Nam (VTV)', url: 'vtv.vn', note: 'Bản tin thời sự, chuyên mục giáo dục và đối chiếu thông tin.' },
      { name: 'Báo Nhân Dân', url: 'nhandan.vn', note: 'Thông tin chính sách, đời sống và văn bản hướng dẫn.' },
      { name: 'Báo Tuổi Trẻ / Thanh Niên / VnExpress', url: 'tuoitre.vn · thanhnien.vn · vnexpress.net', note: 'Các tờ báo uy tín có quy trình biên tập, phản hồi và đính chính rõ ràng.' },
    ],
  },
  {
    group: 'Kiểm chứng hình ảnh & Khoa học',
    items: [
      { name: 'Google Lens / Tìm kiếm ngược hình ảnh', url: 'lens.google.com', note: 'Truy vết thời điểm và ngữ cảnh gốc của ảnh lan truyền.' },
      { name: 'Google Scholar', url: 'scholar.google.com', note: 'Tìm bài báo và nghiên cứu khoa học gốc thay vì tin tóm tắt trôi nổi.' },
      { name: 'Trung tâm Dự báo KTTV Quốc gia', url: 'nchmf.gov.vn', note: 'Kiểm tra bản tin bão, rét đậm, thời tiết chính thức.' },
    ],
  },
];

// Dữ liệu mẫu tham khảo phục vụ trình bày biểu đồ nghiên cứu KHKT trước khi quản trị viên tổng hợp dữ liệu thật từ Firestore
export const KHKT_REFERENCE_SAMPLE = {
  totalResponses: 120,
  byGrade: [
    { label: 'Khối 10', count: 42 },
    { label: 'Khối 11', count: 40 },
    { label: 'Khối 12', count: 38 },
  ],
  byFrequency: [
    { label: 'Luôn luôn', count: 14 },
    { label: 'Thường xuyên', count: 29 },
    { label: 'Thỉnh thoảng', count: 46 },
    { label: 'Hiếm khi', count: 23 },
    { label: 'Chưa bao giờ', count: 8 },
  ],
  byEncounter: [
    { label: 'Đã từng gặp', count: 94 },
    { label: 'Không chắc chắn', count: 19 },
    { label: 'Chưa từng gặp', count: 7 },
  ],
  byChallenge: [
    { label: 'Khó phân biệt ảnh/video cắt ghép hoặc AI', count: 41 },
    { label: 'Thiếu thời gian kiểm tra khi lướt nhanh', count: 33 },
    { label: 'Không biết nguồn chính thống để đối chiếu', count: 28 },
    { label: 'Tin do bạn bè/người thân chia sẻ nên dễ tin', count: 18 },
  ],
  avgConfidence: 3.1,
};

export const SURVEY_PLATFORM_OPTIONS = [
  'TikTok',
  'Facebook',
  'Nhóm Zalo / Messenger',
  'YouTube Shorts',
  'Threads / Instagram',
  'Website tin nhanh',
];

export const SURVEY_HABIT_OPTIONS = [
  'Kiểm tra nguồn/tác giả bài viết',
  'Tìm đối chiếu trên báo chí chính thống',
  'Xem ngày đăng gốc của tin',
  'Tìm kiếm ngược hình ảnh',
  'Hỏi thầy cô hoặc phụ huynh',
  'Dùng công cụ phân tích hỗ trợ kiểm tra lập luận',
  'Chưa có thói quen kiểm chứng rõ ràng',
];

export const SURVEY_CHALLENGE_OPTIONS = [
  'Khó phân biệt ảnh/video cắt ghép hoặc AI',
  'Thiếu thời gian kiểm tra khi lướt nhanh',
  'Không biết nguồn chính thống để đối chiếu',
  'Tin do bạn bè/người thân chia sẻ nên dễ tin',
  'Khó nhận biết tiêu đề giật gân và số liệu sai lệch',
];
