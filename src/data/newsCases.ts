import { type NewsCase } from '../types';

export const NEWS_CASES: NewsCase[] = [
  {
    id: 'case-01-lich-thi-thpt',
    category: 'Học đường',
    platform: 'Nhóm chat học sinh',
    sourceLabel: 'Tin nhắn chuyển tiếp (không rõ nguồn)',
    authorLabel: 'Ẩn danh',
    publishedDate: '12/04/2026',
    headline: 'Bộ GD&ĐT bất ngờ cho học sinh lớp 12 được miễn toàn bộ bài thi tốt nghiệp nếu điểm học bạ trên 7,0!',
    content:
      'Vừa nghe anh họ làm ở sở kể lại là năm nay Bộ GD&ĐT chính thức bỏ kỳ thi tốt nghiệp THPT cho bạn nào học bạ 3 năm từ 7,0 trở lên. Chia sẻ gấp về nhóm lớp để mọi người đỡ phải ôn thi mệt mỏi nhé! Chiều nay ra thông báo chính thức rồi.',
    verdict: 'fake',
    verdictLabel: 'Tin giả / Sai lệch',
    explanation:
      'Thông tin này sử dụng nguồn tin truyền miệng ("anh họ làm ở sở"), không đính kèm văn bản hay quyết định chính thức nào của Bộ GD&ĐT, đồng thời hối thúc chia sẻ gấp để đánh vào tâm lý lo âu thi cử của học sinh lớp 12.',
    evidencePoints: [
      'Không có số hiệu công văn, không có liên kết đến cổng thông tin moet.gov.vn.',
      'Quy chế thi tốt nghiệp THPT quốc gia được công bố công khai trên báo chí chính thống trước nhiều tháng, không thông báo qua tin nhắn chuyển tiếp.',
    ],
    redFlags: [
      'Nguồn tin mập mờ ("nghe người quen kể lại").',
      'Kêu gọi chia sẻ gấp trước khi xác minh.',
      'Đánh mạnh vào mong muốn chủ quan của học sinh.',
    ],
    verifyAction: 'Truy cập Cổng thông tin điện tử Bộ GD&ĐT (moet.gov.vn) hoặc báo chí chính thống để kiểm tra quy chế thi hiện hành.',
  },
  {
    id: 'case-02-hoc-bong-mien-phi',
    category: 'An toàn mạng',
    platform: 'Trang Facebook mới lập',
    sourceLabel: 'Fanpage "Học Bổng Quốc Tế 2026"',
    authorLabel: 'Quản trị viên trang (không tên thật)',
    publishedDate: '18/05/2026',
    headline: 'Cơ hội vàng: Học bổng toàn phần Nhật Bản 100%, không cần IELTS, chỉ cần đóng phí giữ chỗ 1,5 triệu đồng trước 22h!',
    content:
      'Chương trình giao lưu và học bổng toàn phần dành cho tất cả học sinh THPT Việt Nam. Chỉ còn đúng 4 suất cuối cùng. Phụ huynh và học sinh chuyển khoản phí giữ chỗ 1.500.000đ qua tài khoản cá nhân để nhận thư mời phỏng vấn ngay trong đêm.',
    verdict: 'fake',
    verdictLabel: 'Tin giả / Lừa đảo',
    explanation:
      'Đây là kịch bản lừa đảo học bổng điển hình nhắm vào học sinh THPT: hứa hẹn quyền lợi phi thực tế, tạo áp lực thời gian ("trước 22h", "4 suất cuối") và yêu cầu chuyển tiền vào tài khoản cá nhân.',
    evidencePoints: [
      'Học bổng chính thức của chính phủ hoặc trường đại học không bao giờ thu phí giữ chỗ qua tài khoản cá nhân.',
      'Trang Facebook mới lập, không có trang web tên miền giáo dục (.edu / .ac.jp) hay thông tin đại sứ quán xác nhận.',
    ],
    redFlags: [
      'Áp lực thời gian khẩn cấp giả tạo.',
      'Yêu cầu chuyển tiền vào tài khoản cá nhân.',
      'Điều kiện quá dễ so với thực tế (không yêu cầu hồ sơ học thuật hay ngoại ngữ).',
    ],
    verifyAction: 'Đối chiếu danh sách học bổng trực tiếp trên website Đại sứ quán, nhà trường hoặc Cục Hợp tác quốc tế (icd.edu.vn).',
  },
  {
    id: 'case-03-luong-tam-thay-doi',
    category: 'Học đường',
    platform: 'Báo điện tử chính thống',
    sourceLabel: 'Bộ Giáo dục và Đào tạo (moet.gov.vn)',
    authorLabel: 'Ban biên tập Cổng TTĐT',
    publishedDate: '03/03/2026',
    headline: 'Công bố cấu trúc định dạng đề thi minh họa theo chương trình GDPT 2018 cho học sinh THPT',
    content:
      'Bộ GD&ĐT đăng tải tài liệu hướng dẫn và bộ đề tham khảo các môn thi theo chương trình Giáo dục phổ thông 2018, bao gồm dạng câu hỏi trắc nghiệm nhiều phương án lựa chọn, câu hỏi đúng/sai và câu hỏi trả lời ngắn. Các trường THPT có thể tải trực tiếp tài liệu gốc trên cổng thông tin chính thức.',
    verdict: 'true',
    verdictLabel: 'Tin thật / Có căn cứ',
    explanation:
      'Bài viết xuất phát từ cơ quan quản lý nhà nước có thẩm quyền (moet.gov.vn), nêu rõ thời điểm công bố, đối tượng áp dụng và cung cấp tài liệu gốc để giáo viên và học sinh kiểm chứng trực tiếp.',
    evidencePoints: [
      'Tên miền chính thức thuộc cơ quan nhà nước (.gov.vn).',
      'Nội dung cụ thể, trung lập, không dùng ngôn ngữ giật gân hay kích động.',
      'Được nhiều cơ quan báo chí lớn trích dẫn và đăng lại đồng nhất.',
    ],
    redFlags: ['Không có dấu hiệu giật gân hay mâu thuẫn bằng chứng.'],
    verifyAction: 'Vẫn nên kiểm tra ngày ban hành và xem đúng file đính kèm gốc để tránh nhầm với đề minh họa của năm cũ.',
  },
  {
    id: 'case-04-nhay-day-cao-them',
    category: 'Sức khỏe & Đời sống',
    platform: 'Video ngắn TikTok',
    sourceLabel: 'Kênh @suckhoetuoiteen_nhanh',
    authorLabel: 'Tài khoản cá nhân (không rõ chuyên môn)',
    publishedDate: '20/02/2026',
    headline: 'Bí quyết nhảy dây 200 cái mỗi tối kết hợp uống nước chanh ấm giúp cao thêm 8 cm chỉ trong 30 ngày!',
    content:
      'Mình đã thử và rất nhiều bạn trong bình luận cũng xác nhận! Chỉ cần làm đúng công thức này mỗi ngày trước khi ngủ, dù qua tuổi dậy thì vẫn cao thêm 8 cm một tháng. Nhấn vào giỏ hàng để mua thêm gói khoáng chất hỗ trợ tăng chiều cao độc quyền.',
    verdict: 'fake',
    verdictLabel: 'Tin giả / Thổi phồng',
    explanation:
      'Tăng chiều cao phụ thuộc vào yếu tố di truyền, dinh dưỡng, giấc ngủ và giai đoạn sụn tăng trưởng. Chưa có bằng chứng y học nào chứng minh nhảy dây và nước chanh giúp tăng 8 cm trong 30 ngày, đặc biệt là sau tuổi dậy thì. Ngoài ra bài đăng gắn mục đích bán hàng.',
    evidencePoints: [
      'Mục đích thương mại rõ ràng ("nhấn vào giỏ hàng").',
      'Dựa trên trải nghiệm cá nhân và bình luận chưa kiểm chứng thay vì nghiên cứu khoa học.',
    ],
    redFlags: [
      'Cam kết kết quả phi thực tế ("8 cm trong 30 ngày").',
      'Bán sản phẩm đi kèm lời khuyên sức khỏe.',
      'Thiếu tên chuyên gia y tế hoặc tài liệu nghiên cứu.',
    ],
    verifyAction: 'Tham khảo khuyến nghị tăng trưởng tuổi vị thành niên từ Bộ Y tế, Viện Dinh dưỡng Quốc gia hoặc bác sĩ chuyên khoa.',
  },
  {
    id: 'case-05-pin-mat-troi-truong-hoc',
    category: 'Khoa học',
    platform: 'Diễn đàn cộng đồng',
    sourceLabel: 'Bài đăng của thành viên diễn đàn',
    authorLabel: 'Minh Khôi (không ghi rõ nơi công tác)',
    publishedDate: '09/05/2026',
    headline: 'Nghe nói nhiều trường THPT ở TP.HCM sắp lắp hệ thống điện mặt trời miễn phí để giảm 50% tiền điện mùa nóng',
    content:
      'Hôm trước đọc lướt qua bình luận thấy có dự án hợp tác lắp pin năng lượng mặt trời cho khoảng 30 trường công lập ngay trong học kỳ tới, giúp giảm gần một nửa hóa đơn điện. Có bạn nào biết trường mình có nằm trong danh sách không?',
    verdict: 'unverified',
    verdictLabel: 'Chưa đủ căn cứ',
    explanation:
      'Thông tin này đề cập tới một khả năng hợp lý (nhiều địa phương thực tế có khuyến khích điện mặt trời áp mái), nhưng người đăng chỉ "nghe nói / đọc lướt" và không có tên dự án, danh sách trường, nguồn ngân sách hay thông báo từ Sở GD&ĐT.',
    evidencePoints: [
      'Chưa đủ bằng chứng để khẳng định là tin thật.',
      'Cũng chưa có cơ sở để kết luận là hoàn toàn bịa đặt — cần kiểm chứng thêm từ nguồn chính thức.',
    ],
    redFlags: [
      'Thông tin dựa trên trí nhớ ("nghe nói", "đọc lướt").',
      'Con số cụ thể ("30 trường", "50%") nhưng không dẫn nguồn.',
    ],
    verifyAction: 'Tìm thông cáo báo chí từ Sở GD&ĐT địa phương hoặc các tờ báo uy tín về dự án điện mặt trời học đường.',
  },
  {
    id: 'case-06-mua-dong-bang-tuyet',
    category: 'Khoa học',
    platform: 'Cổng thông tin khí tượng',
    sourceLabel: 'Trung tâm Dự báo KTTV Quốc gia',
    authorLabel: 'Bản tin dự báo thời tiết',
    publishedDate: '15/01/2026',
    headline: 'Cảnh báo rét đậm, rét hại ở vùng núi phía Bắc và khả năng xuất hiện băng giá ở đỉnh núi cao',
    content:
      'Do ảnh hưởng của không khí lạnh tăng cường mạnh, nhiệt độ thấp nhất ở khu vực vùng núi cao có thể xuống dưới 3 độ C. Trung tâm Dự báo KTTV Quốc gia khuyến cáo người dân và học sinh vùng cao chủ động giữ ấm và theo dõi các bản tin cập nhật tiếp theo.',
    verdict: 'true',
    verdictLabel: 'Tin thật / Có căn cứ',
    explanation:
      'Bản tin nêu rõ cơ quan chuyên môn dự báo, phạm vi địa lý, khoảng nhiệt độ dự kiến và dùng ngôn ngữ khoa học thận trọng ("có thể xuống dưới 3 độ C").',
    evidencePoints: [
      'Xuất phát từ cơ quan khí tượng chính thức của Việt Nam.',
      'Không giật tít quá đà, ghi rõ thời gian và khu vực áp dụng.',
    ],
    redFlags: ['Không có dấu hiệu bất thường; lưu ý kiểm tra ngày giờ phát bản tin để tránh đọc lại tin cũ.'],
    verifyAction: 'Kiểm tra trực tiếp bản tin mới nhất tại nchmf.gov.vn để cập nhật diễn biến từng giờ.',
  },
  {
    id: 'case-07-quan-an-nghi-ngo',
    category: 'Sức khỏe & Đời sống',
    platform: 'Bài đăng hội nhóm địa phương',
    sourceLabel: 'Tài khoản Facebook cá nhân',
    authorLabel: 'Người dùng ẩn tên',
    publishedDate: '27/04/2026',
    headline: 'Đừng uống trà sữa ở quán X trước cổng trường nữa! Hôm qua bạn mình uống xong bị đau bụng phải nghỉ học',
    content:
      'Mọi người cẩn thận nhé, bạn mình mua trà sữa ở quán X buổi chiều xong tối về đau bụng suốt. Chắc chắn quán này dùng nguyên liệu hết hạn rồi. Share mạnh để tẩy chay đi mọi người!',
    verdict: 'unverified',
    verdictLabel: 'Chưa đủ căn cứ',
    explanation:
      'Một trường hợp đau bụng đơn lẻ chưa đủ để chứng minh nguyên nhân chắc chắn đến từ quán trà sữa (có thể do nhiều món ăn khác hoặc vấn đề sức khỏe cá nhân). Việc vội vàng kết luận "chắc chắn dùng nguyên liệu hết hạn" và kêu gọi tẩy chay có thể gây thiệt hại oan cho người khác.',
    evidencePoints: [
      'Chưa có kết luận từ cơ quan y tế hoặc kiểm tra an toàn thực phẩm.',
      'Chỉ là một lời kể thứ cấp ("bạn mình kể"), thiếu thông tin thời điểm, hóa đơn, kết quả khám bệnh.',
    ],
    redFlags: [
      'Suy diễn nguyên nhân vội vàng ("chắc chắn do nguyên liệu hết hạn").',
      'Kêu gọi tẩy chay khi chưa có kiểm chứng.',
    ],
    verifyAction: 'Nếu nghi ngờ mất an toàn thực phẩm, cần báo nhà trường hoặc cơ quan chức năng địa phương kiểm tra khách quan.',
  },
  {
    id: 'case-08-deepfake-canh-bao',
    category: 'An toàn mạng',
    platform: 'Báo chính thống',
    sourceLabel: 'Cổng Thông tin điện tử Chính phủ / VTV',
    authorLabel: 'Phóng viên công nghệ',
    publishedDate: '06/02/2026',
    headline: 'Cơ quan chức năng khuyến cáo cảnh giác thủ đoạn giả giọng nói, cuộc gọi video bằng AI để mượn tiền',
    content:
      'Cục An toàn thông tin khuyến cáo người dân và học sinh cần kiểm tra lại bằng cách gọi điện trực tiếp qua số điện thoại đã lưu hoặc đặt câu hỏi riêng tư khi nhận cuộc gọi video bất thường nhờ chuyển tiền gấp, bởi kẻ xấu có thể cắt ghép hình ảnh từ mạng xã hội.',
    verdict: 'true',
    verdictLabel: 'Tin thật / Có căn cứ',
    explanation:
      'Đây là cảnh báo chính thống đã được các cơ quan an ninh mạng và báo đài lớn công bố rộng rãi nhằm nâng cao kỹ năng an toàn số, với hướng dẫn phòng tránh cụ thể và không kích động hoang mang.',
    evidencePoints: [
      'Trích dẫn rõ cơ quan chuyên trách (Cục An toàn thông tin).',
      'Hướng dẫn kiểm chứng thiết thực, không kêu gọi chia sẻ để kiếm tương tác.',
    ],
    redFlags: ['Không có dấu hiệu giật gân hay thao túng.'],
    verifyAction: 'Có thể tra cứu thêm chuyên mục cảnh báo lừa đảo trên khonggianmang.vn.',
  },
  {
    id: 'case-09-khong-can-hoc-toan',
    category: 'Học đường',
    platform: 'Trang tổng hợp tin nhanh',
    sourceLabel: 'Website "TinNong24h.xyz"',
    authorLabel: 'Admin',
    publishedDate: '30/03/2026',
    headline: 'Một nghiên cứu nước ngoài vừa khẳng định: Học sinh chỉ cần đọc sách 10 phút/ngày sẽ giỏi Toán mà không cần làm bài tập!',
    content:
      'Các chuyên gia hàng đầu tại châu Âu mới công bố phát hiện chấn động làm ngành giáo dục thế giới phải sững sờ: việc giải bài tập Toán thực chất không còn cần thiết trong kỷ nguyên AI, thay vào đó chỉ cần đọc truyện hư cấu 10 phút mỗi tối.',
    verdict: 'fake',
    verdictLabel: 'Tin giả / Bóp méo',
    explanation:
      'Bài viết sử dụng cụm từ mơ hồ ("một nghiên cứu nước ngoài", "chuyên gia hàng đầu tại châu Âu") nhưng không nêu tên trường đại học, năm công bố hay tạp chí khoa học. Cách giật tít cường điệu ("chấn động", "sững sờ") cho thấy dấu hiệu bịa đặt hoặc bóp méo hoàn toàn kết quả nghiên cứu.',
    evidencePoints: [
      'Tên miền lạ (.xyz), không phải báo chí hay tạp chí khoa học uy tín.',
      'Không có tên tác giả nghiên cứu, cỡ mẫu hay liên kết bài báo gốc.',
    ],
    redFlags: [
      'Tuyên bố giật gân phi lý ("chấn động", "sững sờ").',
      'Dẫn chứng mơ hồ ("chuyên gia hàng đầu").',
    ],
    verifyAction: 'Tìm kiếm từ khóa gốc trên Google Scholar hoặc các tạp chí khoa học/giáo dục chính thống để kiểm tra.',
  },
  {
    id: 'case-10-diem-san-dai-hoc',
    category: 'Học đường',
    platform: 'Trang mạng xã hội tư vấn tuyển sinh',
    sourceLabel: 'Group "Review Đại Học"',
    authorLabel: 'Sinh viên năm nhất (tự giới thiệu)',
    publishedDate: '11/06/2026',
    headline: 'Dự báo điểm chuẩn khối A00 năm nay có thể tăng từ 0,5 đến 1 điểm ở một số trường top đầu',
    content:
      'Dựa trên phổ điểm các đợt thi thử gần đây và việc tăng chỉ tiêu xét tuyển bằng phương thức khác, nhiều anh chị dự đoán điểm chuẩn một số ngành kỹ thuật có khả năng nhích nhẹ 0,5–1 điểm. Các em nên chuẩn bị thêm phương án dự phòng.',
    verdict: 'unverified',
    verdictLabel: 'Chưa đủ căn cứ',
    explanation:
      'Đây là nhận định dự báo mang tính tham khảo cá nhân trước khi có dữ liệu thi chính thức. Nó không sai một cách rõ rệt như tin bịa đặt, nhưng học sinh không nên coi đây là kết quả chắc chắn.',
    evidencePoints: [
      'Dựa trên suy đoán trước khi công bố phổ điểm thi tốt nghiệp chính thức.',
      'Không có số liệu thống kê đầy đủ từ hội đồng tuyển sinh.',
    ],
    redFlags: [
      'Dễ gây lo lắng nếu đọc nhầm thành "thông báo chính thức".',
      'Cần phân biệt rõ giữa "ý kiến dự đoán" và "số liệu chính thức".',
    ],
    verifyAction: 'Chỉ sử dụng dữ liệu phổ điểm chính thức do Bộ GD&ĐT và đề án tuyển sinh từng trường công bố để quyết định nguyện vọng.',
  },
  {
    id: 'case-11-tu-thien-anh-cu',
    category: 'An toàn mạng',
    platform: 'Bài đăng kêu gọi ủng hộ',
    sourceLabel: 'Tài khoản mạng xã hội mới tạo',
    authorLabel: 'Nguyen Van A (ảnh đại diện mặc định)',
    publishedDate: '02/06/2026',
    headline: 'KHẨN CẤP! Em bé đang nguy kịch tại bệnh viện cần 50 triệu mổ ngay trong hôm nay, thương quá mọi người ơi!',
    content:
      'Mọi người chia sẻ và ủng hộ tùy tâm vào số tài khoản cá nhân bên dưới nhé, gia đình đang kiệt quệ lắm rồi. Ảnh chụp biên lai bệnh viện đính kèm bị cắt mất phần ngày tháng và tên bệnh viện.',
    verdict: 'unverified',
    verdictLabel: 'Chưa đủ căn cứ',
    explanation:
      'Các bài kêu gọi từ thiện đánh rất mạnh vào lòng trắc ẩn. Vì ảnh chụp bị cắt mất ngày tháng, tên bệnh viện và tài khoản kêu gọi là tài khoản cá nhân mới tạo, chúng ta chưa đủ bằng chứng xác thực đây là hoàn cảnh thật hay lợi dụng ảnh cũ để trục lợi. Không nên vội chuyển tiền cũng như chia sẻ trước khi xác minh.',
    evidencePoints: [
      'Thiếu xác nhận của phòng Công tác xã hội bệnh viện hoặc tổ chức từ thiện uy tín.',
      'Chứng từ bị cắt mất thông tin quan trọng (ngày, tên bệnh viện).',
    ],
    redFlags: [
      'Từ ngữ tạo cảm xúc gấp gáp ("KHẨN CẤP", "nguy kịch hôm nay").',
      'Che/cắt ngày tháng trên giấy tờ đính kèm.',
      'Tài khoản mới tạo, không minh bạch sao kê.',
    ],
    verifyAction: 'Kiểm tra ngược hình ảnh trên Google Lens và gọi trực tiếp Phòng Công tác xã hội của bệnh viện liên quan để xác nhận.',
  },
  {
    id: 'case-12-vaccine-tiem-chung',
    category: 'Sức khỏe & Đời sống',
    platform: 'Cổng thông tin Bộ Y tế',
    sourceLabel: 'Bộ Y tế (moh.gov.vn)',
    authorLabel: 'Cục Y tế dự phòng',
    publishedDate: '14/03/2026',
    headline: 'Khuyến cáo phòng chống cúm mùa và các bệnh đường hô hấp trong giai đoạn giao mùa',
    content:
      'Bộ Y tế khuyến cáo học sinh và phụ huynh giữ vệ sinh cá nhân, đeo khẩu trang khi có triệu chứng ho sốt, thông thoáng lớp học và theo dõi lịch tiêm chủng vắc-xin cúm mùa tại cơ sở y tế đủ điều kiện theo tư vấn của bác sĩ.',
    verdict: 'true',
    verdictLabel: 'Tin thật / Có căn cứ',
    explanation:
      'Nguồn tin từ cơ quan y tế cấp quốc gia (moh.gov.vn), ngôn ngữ khoa học, lời khuyên trung lập và khuyến nghị tham khảo ý kiến bác sĩ thay vì áp đặt một phương pháp chưa kiểm chứng.',
    evidencePoints: [
      'Tên miền chính thức moh.gov.vn.',
      'Nội dung đồng nhất với hướng dẫn y học dự phòng hiện hành.',
    ],
    redFlags: ['Không có dấu hiệu sai lệch hay giật gân.'],
    verifyAction: 'Luôn kiểm tra các khuyến cáo y tế mới nhất tại moh.gov.vn hoặc trạm y tế địa phương.',
  },
];
