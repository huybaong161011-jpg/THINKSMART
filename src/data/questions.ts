import { type QuestionTopic, type QuizQuestion } from '../types';

export const QUESTION_TOPICS: QuestionTopic[] = [
  'Nhận diện tin giả',
  'Kiểm chứng nguồn',
  'Ngụy biện & cảm xúc',
  'Bằng chứng & ngữ cảnh',
  'Đạo đức số',
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q01',
    topic: 'Nhận diện tin giả',
    difficulty: 'Cơ bản',
    prompt: 'Khi một bài đăng trên mạng xã hội có rất nhiều lượt thích và chia sẻ, điều đó cho thấy điều gì?',
    options: [
      'Chắc chắn thông tin đó đã được các chuyên gia kiểm chứng.',
      'Thông tin đó đang thu hút sự chú ý, chưa thể kết luận là đúng hay sai.',
      'Nội dung đó an toàn để chia sẻ lại ngay vào nhóm lớp.',
      'Tác giả bài viết là người có uy tín chuyên môn.',
    ],
    correctIndex: 1,
    explanation:
      'Lượt tương tác cao thường phản ánh mức độ gây tò mò hoặc kích thích cảm xúc, hoàn toàn không phải bằng chứng về độ chính xác của thông tin.',
  },
  {
    id: 'q02',
    topic: 'Nhận diện tin giả',
    difficulty: 'Cơ bản',
    prompt: 'Điểm khác biệt quan trọng nhất giữa "tin giả" và "thông tin chưa đủ căn cứ" là gì?',
    options: [
      'Hai khái niệm này hoàn toàn giống nhau.',
      'Tin giả luôn có chữ in hoa, còn thông tin chưa đủ căn cứ thì không.',
      'Tin giả có bằng chứng cho thấy nội dung bịa đặt/sai sự thật; thông tin chưa đủ căn cứ thì chưa đủ dữ liệu để xác nhận hay bác bỏ.',
      'Thông tin chưa đủ căn cứ chỉ xuất hiện trên báo in.',
    ],
    correctIndex: 2,
    explanation:
      'Tư duy phản biện đòi hỏi sự thận trọng: không vội gọi một thông tin là "giả" khi chưa có bằng chứng kiểm chứng ngược lại.',
  },
  {
    id: 'q03',
    topic: 'Nhận diện tin giả',
    difficulty: 'Trung bình',
    prompt: 'Loại thông tin nào sau đây có nguy cơ gây hiểu lầm cao nhất do sử dụng dữ liệu thật?',
    options: [
      'Bài viết trích dẫn đúng ngày tháng và nguyên văn công văn.',
      'Hình ảnh hoặc video thật nhưng bị đặt sai thời gian, địa điểm hoặc cắt ghép ngữ cảnh.',
      'Bản tin thời tiết từ Trung tâm Dự báo KTTV Quốc gia.',
      'Bài hướng dẫn ôn tập được đăng trên website trường THPT.',
    ],
    correctIndex: 1,
    explanation:
      'Tin sai ngữ cảnh (misleading context) dùng ảnh/video thật của sự kiện cũ để minh họa cho sự việc mới nên rất dễ đánh lừa người đọc.',
  },
  {
    id: 'q04',
    topic: 'Nhận diện tin giả',
    difficulty: 'Trung bình',
    prompt: 'Một bài viết có tiêu đề: "SỐC! Tất cả học sinh sẽ phải học thêm thứ 7 theo quy định mới!" nhưng nội dung bên trong chỉ ghi "một số trường tự nguyện đề xuất". Đây là dấu hiệu gì?',
    options: [
      'Báo cáo khoa học đầy đủ.',
      'Tiêu đề giật gân, phóng đại khác với nội dung thực tế (clickbait).',
      'Trích dẫn trực tiếp văn bản pháp luật.',
      'Bình luận văn học bình thường.',
    ],
    correctIndex: 1,
    explanation:
      'Clickbait dùng tiêu đề phóng đại ("SỐC!", "Tất cả...") để câu lượt nhấp, trong khi nội dung gốc lại hẹp và dè dặt hơn nhiều.',
  },
  {
    id: 'q05',
    topic: 'Nhận diện tin giả',
    difficulty: 'Cơ bản',
    prompt: 'Khi thấy tin nhắn cảnh báo "Gửi tin này cho 10 người nếu không tài khoản của bạn sẽ bị khóa", bạn nên làm gì?',
    options: [
      'Chuyển tiếp ngay cho 10 bạn thân để phòng ngừa.',
      'Đăng lên story hỏi mọi người có sợ không.',
      'Dừng lại, không chuyển tiếp và kiểm tra thông báo chính thức từ nền tảng.',
      'Bấm vào đường link đính kèm để nhập lại mật khẩu.',
    ],
    correctIndex: 2,
    explanation:
      'Tin nhắn dây chuyền lợi dụng nỗi sợ hãi để lan truyền rác hoặc dẫn dụ lừa đảo. Các nền tảng lớn không bao giờ yêu cầu chuyển tiếp tin nhắn để giữ tài khoản.',
  },
  {
    id: 'q06',
    topic: 'Nhận diện tin giả',
    difficulty: 'Vận dụng',
    prompt: 'Nội dung châm biếm/hài hước (satire) trên mạng xã hội có thể biến thành tin giả khi nào?',
    options: [
      'Khi có người cắt bỏ ngữ cảnh hài hước và chia sẻ lại như một sự thật nghiêm túc.',
      'Khi tác giả ghi rõ "đây là truyện vui hư cấu".',
      'Khi đăng vào ngày cuối tuần.',
      'Khi sử dụng hình vẽ minh họa đơn giản.',
    ],
    correctIndex: 0,
    explanation:
      'Nhiều bài châm biếm bị chụp màn hình cắt mất dòng ghi chú "hư cấu", khiến người đọc tin thật và lan truyền sai lệch.',
  },
  {
    id: 'q07',
    topic: 'Kiểm chứng nguồn',
    difficulty: 'Cơ bản',
    prompt: 'Tại Việt Nam, tên miền nào sau đây thuộc về cơ quan nhà nước chính thức?',
    options: ['.com.vn', '.gov.vn', '.info', '.xyz'],
    correctIndex: 1,
    explanation:
      'Tên miền ".gov.vn" được cấp riêng cho các cơ quan nhà nước (ví dụ: moet.gov.vn, moh.gov.vn, chinhphu.vn).',
  },
  {
    id: 'q08',
    topic: 'Kiểm chứng nguồn',
    difficulty: 'Trung bình',
    prompt: 'Trong kỹ thuật đọc ngang (lateral reading) của người kiểm chứng tin, bước đầu tiên bạn nên làm là gì?',
    options: [
      'Đọc đi đọc lại trang web đó từ đầu đến cuối thật kỹ.',
      'Mở thẻ trình duyệt mới để tìm xem các nguồn uy tín khác nói gì về trang web/nguồn tin đó.',
      'Kiểm tra xem giao diện trang web có màu xanh chuyên nghiệp không.',
      'Đếm số lượng bình luận ủng hộ bên dưới bài viết.',
    ],
    correctIndex: 1,
    explanation:
      'Kẻ mạo danh có thể thiết kế giao diện rất đẹp. Đọc ngang giúp bạn đánh giá uy tín nguồn từ bên ngoài thông qua các trang độc lập.',
  },
  {
    id: 'q09',
    topic: 'Kiểm chứng nguồn',
    difficulty: 'Trung bình',
    prompt: 'Bạn thấy một bài đăng chia sẻ quy định giáo dục nhưng tên miền là "moet-vn-news.com". Dấu hiệu đáng ngờ là gì?',
    options: [
      'Tên miền có dấu gạch ngang và không kết thúc bằng .gov.vn (có khả năng mạo danh).',
      'Bài viết dài hơn 300 chữ.',
      'Bài viết có ảnh minh họa học sinh.',
      'Trang web tải nhanh trên điện thoại.',
    ],
    correctIndex: 0,
    explanation:
      'Các trang mạo danh thường gắn thêm từ khóa giống cơ quan thật kèm đuôi .com, .net hoặc .info để đánh lừa người đọc vội vàng.',
  },
  {
    id: 'q10',
    topic: 'Kiểm chứng nguồn',
    difficulty: 'Cơ bản',
    prompt: 'Thông tin "Tác giả: Quản trị viên" trên một bài viết về sức khỏe có vấn đề gì?',
    options: [
      'Đảm bảo tính bảo mật cao nên rất đáng tin.',
      'Không xác định được người chịu trách nhiệm nội dung và chuyên môn y khoa của tác giả.',
      'Chứng tỏ bài viết được cả tập thể bác sĩ duyệt.',
      'Không ảnh hưởng gì đến độ tin cậy của thông tin.',
    ],
    correctIndex: 1,
    explanation:
      'Bài viết sức khỏe, khoa học hay chính sách cần minh bạch tác giả hoặc cơ quan phát ngôn để người đọc đánh giá năng lực chuyên môn.',
  },
  {
    id: 'q11',
    topic: 'Kiểm chứng nguồn',
    difficulty: 'Vận dụng',
    prompt: 'Khi một bài báo dẫn lại câu nói "theo một bài đăng nước ngoài", cách kiểm chứng tốt nhất là gì?',
    options: [
      'Tin tưởng vì thông tin đến từ nước ngoài.',
      'Truy ngược (Trace) về tài liệu gốc hoặc bài báo gốc để đọc đúng ngữ cảnh ban đầu.',
      'Hỏi bạn bè trong lớp xem có nghe qua chưa.',
      'Đọc phần tiêu đề và suy đoán ý nghĩa.',
    ],
    correctIndex: 1,
    explanation:
      'Qua nhiều lần dịch và tóm tắt lại, ý nghĩa gốc rất dễ bị bóp méo. Truy tìm nguồn gốc là bước cốt lõi trong quy trình SIFT.',
  },
  {
    id: 'q12',
    topic: 'Ngụy biện & cảm xúc',
    difficulty: 'Trung bình',
    prompt: 'Câu nói "Ai mà không đồng ý với cách làm này thì chứng tỏ người đó chẳng quan tâm gì đến lớp mình!" là dạng ngụy biện nào?',
    options: [
      'Đưa ra bằng chứng thống kê.',
      'Công kích cá nhân / thao túng cảm xúc.',
      'Lập luận quy nạp khoa học.',
      'Kiểm chứng đa chiều.',
    ],
    correctIndex: 1,
    explanation:
      'Người nói đánh vào cảm xúc tội lỗi và gán nhãn xấu cho người phản biện thay vì bảo vệ ý kiến của mình bằng lý lẽ.',
  },
  {
    id: 'q13',
    topic: 'Ngụy biện & cảm xúc',
    difficulty: 'Cơ bản',
    prompt: '"Thiên kiến xác nhận" (confirmation bias) khiến học sinh mắc sai lầm gì khi lướt mạng?',
    options: [
      'Chỉ tin và chia sẻ những thông tin trùng khớp với điều mình đã tin hoặc mong muốn sẵn.',
      'Luôn kiểm tra chéo từ ít nhất 3 nguồn khác nhau.',
      'Đọc kỹ ngày đăng của mọi bài viết.',
      'Không bao giờ sử dụng mạng xã hội.',
    ],
    correctIndex: 0,
    explanation:
      'Chúng ta thường dễ dãi với tin phù hợp quan điểm sẵn có và khắt khe với tin trái ý. Nhận diện thiên kiến này giúp đọc khách quan hơn.',
  },
  {
    id: 'q14',
    topic: 'Ngụy biện & cảm xúc',
    difficulty: 'Trung bình',
    prompt: 'Lập luận "Một ca sĩ nổi tiếng khuyên dùng trà thảo mộc này chữa mất ngủ nên chắc chắn nó hiệu quả" mắc lỗi gì?',
    options: [
      'Lỗi dựa vào người nổi tiếng thiếu chuyên môn (appeal to false authority).',
      'Lỗi thiếu ảnh minh họa.',
      'Lỗi trích dẫn văn bản pháp luật.',
      'Không mắc lỗi nào vì người nổi tiếng luôn đúng.',
    ],
    correctIndex: 0,
    explanation:
      'Nổi tiếng trong lĩnh vực giải trí không đồng nghĩa có chuyên môn y học. Bằng chứng sức khỏe cần đến từ nghiên cứu lâm sàng và chuyên gia.',
  },
  {
    id: 'q15',
    topic: 'Ngụy biện & cảm xúc',
    difficulty: 'Vận dụng',
    prompt: 'Hai câu chuyện: "Hôm nay trời mưa, ngay sau đó đội bóng lớp thua trận. Vậy trời mưa làm lớp thua!" minh họa sai lầm tư duy nào?',
    options: [
      'So sánh tương đương.',
      'Nhầm lẫn giữa sự việc xảy ra trước–sau (hoặc tương quan) với quan hệ nhân quả.',
      'Đọc ngang nhiều nguồn.',
      'Dùng nguồn thứ cấp chính thống.',
    ],
    correctIndex: 1,
    explanation:
      'Chỉ vì sự việc A xảy ra trước B không có nghĩa A là nguyên nhân trực tiếp gây ra B (ngụy biện Post hoc).',
  },
  {
    id: 'q16',
    topic: 'Ngụy biện & cảm xúc',
    difficulty: 'Vận dụng',
    prompt: 'Vì sao các bài tin giả thường chứa nhiều từ khóa như "KHẨN CẤP", "PHẪN NỘ", "CHIA SẺ NGAY TRƯỚC KHI BỊ XÓA"?',
    options: [
      'Để giúp bài viết đúng ngữ pháp tiếng Việt hơn.',
      'Để tạo cảm giác sợ hãi hoặc bức xúc mạnh, khiến người đọc phản ứng nhanh mà bỏ qua bước suy nghĩ kiểm chứng.',
      'Để tiết kiệm dung lượng đăng tải.',
      'Vì đó là quy định bắt buộc của các tòa soạn báo.',
    ],
    correctIndex: 1,
    explanation:
      'Cảm xúc mạnh làm giảm khả năng phân tích chậm. Khi thấy ngôn ngữ thúc ép khẩn cấp, quy tắc vàng là dừng lại ít nhất 30 giây.',
  },
  {
    id: 'q17',
    topic: 'Bằng chứng & ngữ cảnh',
    difficulty: 'Cơ bản',
    prompt: 'Công cụ nào giúp bạn kiểm tra xem một bức ảnh "chấn động" có phải là ảnh cũ từ nhiều năm trước không?',
    options: [
      'Tìm kiếm hình ảnh ngược (như Google Lens).',
      'Tăng độ sáng màn hình điện thoại.',
      'Đếm số lượt thả cảm xúc ở ảnh đó.',
      'Đọc lại chú thích của chính người đăng ảnh.',
    ],
    correctIndex: 0,
    explanation:
      'Tìm kiếm ngược giúp lần ra nơi bức ảnh xuất hiện sớm nhất trên Internet cùng thời điểm và ngữ cảnh ban đầu.',
  },
  {
    id: 'q18',
    topic: 'Bằng chứng & ngữ cảnh',
    difficulty: 'Trung bình',
    prompt: 'Một biểu đồ đăng trên mạng so sánh điểm số hai trường nhưng trục tung bắt đầu từ 8,0 thay vì 0, khiến cột này nhìn cao gấp 5 lần cột kia. Điều gì đang xảy ra?',
    options: [
      'Số liệu chứng minh trường đó giỏi gấp 5 lần thật.',
      'Kỹ thuật cắt trục biểu đồ gây hiểu lầm về tỷ lệ chênh lệch.',
      'Định dạng hình ảnh bị mờ.',
      'Biểu đồ đã được chuẩn hóa quốc tế.',
    ],
    correctIndex: 1,
    explanation:
      'Luôn kiểm tra nhãn trục, mốc bắt đầu và đơn vị đo trước khi tin vào ấn tượng thị giác từ một biểu đồ.',
  },
  {
    id: 'q19',
    topic: 'Bằng chứng & ngữ cảnh',
    difficulty: 'Trung bình',
    prompt: 'Khảo sát ghi "90% học sinh thích sản phẩm này", nhưng ở chữ nhỏ cuối trang ghi "(khảo sát trên 10 bạn thân của người bán)". Điểm yếu chí mạng là gì?',
    options: [
      'Cỡ mẫu quá nhỏ và cách chọn mẫu bị thiên lệch.',
      'Dùng dấu phần trăm thay vì số thập phân.',
      'Phông chữ tiêu đề quá rõ ràng.',
      'Khảo sát được thực hiện vào buổi chiều.',
    ],
    correctIndex: 0,
    explanation:
      'Thống kê chỉ có ý nghĩa đại diện khi cỡ mẫu đủ lớn và quy trình chọn mẫu khách quan, minh bạch.',
  },
  {
    id: 'q20',
    topic: 'Bằng chứng & ngữ cảnh',
    difficulty: 'Vận dụng',
    prompt: 'Ảnh chụp màn hình một "văn bản thông báo nghỉ học" không có số hiệu, không có chữ ký số rõ ràng và phông chữ bị lệch dòng nên được xử lý thế nào?',
    options: [
      'Nghỉ học ngay sáng hôm sau cho yên tâm.',
      'Xem là thông tin chưa đủ căn cứ và xác minh với giáo viên chủ nhiệm hoặc website nhà trường/Sở GD&ĐT.',
      'Tự thêm logo trường rồi gửi tiếp cho dễ nhìn.',
      'Khẳng định chắc chắn trường sẽ không bao giờ nghỉ học.',
    ],
    correctIndex: 1,
    explanation:
      'Ảnh chụp màn hình rất dễ chỉnh sửa. Thông báo nghỉ học chính thức luôn được truyền đạt qua kênh nhà trường, giáo viên chủ nhiệm hoặc cổng thông tin chính thức.',
  },
  {
    id: 'q21',
    topic: 'Bằng chứng & ngữ cảnh',
    difficulty: 'Vận dụng',
    prompt: 'Khi xem một đoạn video ngắn cắt 15 giây ghi cảnh một người nói câu gây tranh cãi, điều quan trọng cần kiểm tra là gì?',
    options: [
      'Kiểm tra xem câu nói trước và sau đoạn cắt là gì, video có bị cắt ghép hoặc tạo bởi AI không.',
      'Chỉ xem phần bình luận để quyết định ai đúng ai sai.',
      'Đánh giá dựa trên nhạc nền của video.',
      'Chia sẻ ngay để hỏi ý kiến cộng đồng.',
    ],
    correctIndex: 0,
    explanation:
      'Cắt một câu ra khỏi ngữ cảnh gốc có thể đảo ngược hoàn toàn ý định ban đầu của người nói.',
  },
  {
    id: 'q22',
    topic: 'Đạo đức số',
    difficulty: 'Cơ bản',
    prompt: 'Nếu bạn lỡ chia sẻ một thông tin lên mạng rồi sau đó phát hiện thông tin đó không chính xác, hành động có trách nhiệm nhất là gì?',
    options: [
      'Lặng lẽ để nguyên vì ai cũng có lúc nhầm.',
      'Xóa bài hoặc đính chính công khai, ngắn gọn và trung thực rằng thông tin trước đó chưa chính xác.',
      'Cãi lại những người góp ý để giữ thể diện.',
      'Khóa bình luận để không ai nhắc lại nữa.',
    ],
    correctIndex: 1,
    explanation:
      'Đính chính kịp thời thể hiện bản lĩnh tư duy phản biện, trách nhiệm công dân số và giúp bạn bè không tiếp tục bị nhầm lẫn.',
  },
  {
    id: 'q23',
    topic: 'Đạo đức số',
    difficulty: 'Trung bình',
    prompt: 'Vì sao không nên chụp ảnh hoặc quay video bạn học rồi đăng kèm suy đoán tiêu cực lên mạng xã hội?',
    options: [
      'Vì có thể xâm phạm quyền riêng tư, gây tổn thương tâm lý và phát tán thông tin sai lệch.',
      'Vì điện thoại sẽ nhanh hết pin.',
      'Vì video dọc khó xem hơn video ngang.',
      'Không sao cả nếu không ghi đầy đủ họ tên.',
    ],
    correctIndex: 0,
    explanation:
      'Suy đoán thiếu bằng chứng về người thật trên mạng có thể gây hậu quả bạo lực mạng nghiêm trọng và vi phạm quy định pháp luật.',
  },
  {
    id: 'q24',
    topic: 'Đạo đức số',
    difficulty: 'Trung bình',
    prompt: 'Khi muốn sử dụng công cụ phân tích trực tuyến để hỗ trợ kiểm tra một bài đăng đáng ngờ, cách dùng đúng đắn nhất là gì?',
    options: [
      'Coi kết luận của công cụ phân tích là sự thật tuyệt đối mà không cần kiểm tra lại.',
      'Dùng công cụ để gợi ý phân tích lập luận, phát hiện dấu hiệu giật gân và lập danh sách cần kiểm chứng từ nguồn chính thống.',
      'Chỉ đặt câu hỏi sao cho kết quả đồng tình với ý kiến sẵn có của mình.',
      'Gửi mật khẩu cá nhân để công cụ kiểm tra hộ.',
    ],
    correctIndex: 1,
    explanation:
      'Công cụ phân tích chỉ là phương tiện hỗ trợ tư duy phản biện, giúp chỉ ra điểm mạnh/yếu của lập luận, nhưng người đọc vẫn cần đối chiếu nguồn gốc.',
  },
  {
    id: 'q25',
    topic: 'Đạo đức số',
    difficulty: 'Vận dụng',
    prompt: 'Trong nhóm lớp xuất hiện tin đồn chưa được xác thực về một thầy cô. Cách phản hồi nào giúp ích nhất cho cả tập thể?',
    options: [
      'Nhắn bình tĩnh đề nghị mọi người chưa lan truyền khi chưa có thông tin chính thức, và chờ xác nhận từ nhà trường.',
      'Im lặng rời khỏi nhóm lớp.',
      'Chụp màn hình gửi sang nhóm lớp khác để hỏi thêm.',
      'Thả biểu tượng cười vào tin nhắn đó.',
    ],
    correctIndex: 0,
    explanation:
      'Một lời nhắc điềm tĩnh, lịch sự giúp giảm hiệu ứng đám đông và ngăn tin đồn vô căn cứ lan rộng trong trường học.',
  },
];
