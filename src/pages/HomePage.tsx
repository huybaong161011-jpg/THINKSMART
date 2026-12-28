import {
  ArrowRight,
  BarChart3,
  BookOpenCheck,
  CheckSquare,
  ClipboardList,
  Compass,
  FileSearch,
  ShieldCheck,
} from 'lucide-react';
import { MediaImage } from '../components/MediaImage';
import { type PageRoute } from '../types';

const HERO_IMG = '/src/assets/images/hero_thinksmart_students_1798423118098.jpg';

interface HomePageProps {
  onNavigate: (page: PageRoute) => void;
}

const MODULES: Array<{
  route: PageRoute;
  index: string;
  title: string;
  description: string;
  icon: typeof FileSearch;
  action: string;
}> = [
  {
    route: 'factcheck',
    index: '01',
    title: 'Kiểm tra tin thật, tin giả',
    description: 'Thực hành phân loại 12 bản tin và bài đăng phổ biến thành tin có căn cứ, tin giả hoặc chưa đủ căn cứ.',
    icon: ShieldCheck,
    action: 'Thực hành phân loại',
  },
  {
    route: 'analyze',
    index: '02',
    title: 'Phân tích nội dung tin',
    description: 'Dán nội dung bài đăng để hệ thống bóc tách nguồn tin, tác giả, bằng chứng, dấu hiệu giật gân và điểm cần kiểm chứng.',
    icon: FileSearch,
    action: 'Mở công cụ phân tích',
  },
  {
    route: 'guide',
    index: '03',
    title: 'Hướng dẫn kiểm chứng nguồn',
    description: 'Nắm vững quy trình 5 bước SIFT+, checklist tự kiểm tra và danh sách nguồn thông tin chính thống tại Việt Nam.',
    icon: BookOpenCheck,
    action: 'Xem hướng dẫn',
  },
  {
    route: 'scenarios',
    index: '04',
    title: 'Kho tình huống thực tế',
    description: 'Đóng vai xử lý 10 tình huống sát đời sống học đường: tin lộ đề, học bổng ảo, video cắt ghép, mẹo chữa bệnh.',
    icon: Compass,
    action: 'Khám phá tình huống',
  },
  {
    route: 'practice',
    index: '05',
    title: 'Luyện tập tư duy phản biện',
    description: 'Bộ 25 câu hỏi trắc nghiệm theo 5 chủ đề kèm giải thích chi tiết và chế độ làm đề nhanh hoặc đầy đủ.',
    icon: CheckSquare,
    action: 'Bắt đầu làm bài',
  },
  {
    route: 'progress',
    index: '06',
    title: 'Thống kê điểm & tiến bộ',
    description: 'Theo dõi biểu đồ điểm qua từng lần luyện, phát hiện kỹ năng còn yếu và đồng bộ kết quả trên đám mây.',
    icon: BarChart3,
    action: 'Xem tiến bộ',
  },
  {
    route: 'survey',
    index: '07',
    title: 'Khảo sát nghiên cứu KHKT',
    description: 'Thu thập phiếu khảo sát nhận thức học sinh THPT, xem biểu đồ tổng hợp và xuất file CSV phục vụ báo cáo.',
    icon: ClipboardList,
    action: 'Tham gia khảo sát',
  },
];

export function HomePage({ onNavigate }: HomePageProps) {
  const go = (page: PageRoute) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-slate-50 to-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-sm font-semibold text-brand-700">
                Dành cho học sinh THPT Việt Nam
              </p>
              <h1 className="mt-3 text-4xl sm:text-5xl font-extrabold tracking-tight text-navy-900 leading-[1.12]">
                Rèn luyện tư duy phản biện trước làn sóng tin giả
              </h1>
              <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-slate-600">
                ThinkSmart giúp bạn học cách đọc chậm, phân biệt tin thật – tin giả – thông tin
                chưa đủ căn cứ, kiểm chứng nguồn gốc với công cụ phân tích thông minh và theo dõi sự
                tiến bộ qua từng bài thực hành.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => go('analyze')}
                  className="inline-flex items-center gap-2 rounded-lg bg-brand-700 px-6 py-3 text-sm font-semibold text-white hover:bg-brand-800 transition-colors"
                >
                  Phân tích nội dung tin
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => go('practice')}
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-navy-900 hover:bg-slate-50 transition-colors"
                >
                  Làm bài luyện tập 25 câu
                </button>
              </div>
              <p className="mt-6 text-xs text-slate-500">
                Tác giả: <span className="font-semibold text-navy-900">Nguyễn Huy Bảo</span>
                <span aria-hidden="true"> · </span>
                <span>Trường THPT Lưu Hữu Phước</span>
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[280px] sm:min-h-[360px] overflow-hidden rounded-2xl border border-slate-200 bg-navy-900">
                <MediaImage
                  src={HERO_IMG}
                  alt="Học sinh THPT Việt Nam thảo luận và kiểm chứng thông tin trong thư viện"
                  fallbackTitle="ThinkSmart · Không gian học tập tư duy phản biện"
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4-column metric strip directly below hero */}
      <section className="bg-navy-900 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <p className="font-mono text-2xl sm:text-3xl font-semibold tabular-nums text-white">25</p>
              <p className="mt-1 text-sm text-blue-200">Câu hỏi luyện tập phản biện</p>
            </div>
            <div>
              <p className="font-mono text-2xl sm:text-3xl font-semibold tabular-nums text-white">12</p>
              <p className="mt-1 text-sm text-blue-200">Bản tin thực hành phân loại</p>
            </div>
            <div>
              <p className="font-mono text-2xl sm:text-3xl font-semibold tabular-nums text-white">10</p>
              <p className="mt-1 text-sm text-blue-200">Tình huống thực tế học đường</p>
            </div>
            <div>
              <p className="font-mono text-2xl sm:text-3xl font-semibold tabular-nums text-white">5</p>
              <p className="mt-1 text-sm text-blue-200">Tiêu chí phân tích thông tin</p>
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="max-w-2xl">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-navy-900">
            Ba bước hình thành thói quen kiểm chứng thông tin
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Thay vì học thuộc khái niệm khô khan, ThinkSmart rèn phản xạ đặt câu hỏi trước mỗi bài
            đăng bạn gặp trên mạng xã hội.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              num: '01.',
              title: 'Dừng lại và đọc kỹ',
              body: 'Nhận diện dấu hiệu giật gân, cảm xúc gấp gáp và phân biệt rõ giữa dữ kiện có bằng chứng với suy đoán cá nhân.',
            },
            {
              num: '02.',
              title: 'Phân tích nội dung chi tiết',
              body: 'Dán đoạn tin đáng ngờ để hệ thống bóc tách nguồn, tác giả, thời gian, bằng chứng và gợi ý các điểm cần kiểm chứng thêm.',
            },
            {
              num: '03.',
              title: 'Thực hành và đo lường',
              body: 'Xử lý tình huống thực tế, làm bài tập 25 câu và theo dõi điểm mạnh – điểm yếu theo từng chủ đề trong biểu đồ.',
            },
          ].map((step) => (
            <div key={step.num} className="border-t-2 border-navy-900 pt-5">
              <p className="font-mono text-sm font-semibold text-brand-700 tabular-nums">{step.num}</p>
              <h3 className="mt-2 text-lg font-bold text-navy-900">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Modules Directory */}
      <section className="bg-slate-50 border-y border-slate-200 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div className="max-w-2xl">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-navy-900">
                Toàn bộ chức năng của ThinkSmart
              </h2>
              <p className="mt-2 text-base text-slate-600">
                Chọn một khu vực để bắt đầu học tập, thực hành hoặc tham gia khảo sát nghiên cứu KHKT.
              </p>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {MODULES.map((mod) => {
              const Icon = mod.icon;
              return (
                <button
                  key={mod.route}
                  type="button"
                  onClick={() => go(mod.route)}
                  className="group flex flex-col text-left rounded-xl border border-slate-200 bg-white p-6 transition-colors hover:border-brand-700"
                >
                  <div className="flex items-center justify-between w-full">
                    <span className="font-mono text-xs font-medium text-slate-500 tabular-nums">
                      {mod.index}
                    </span>
                    <Icon className="h-5 w-5 text-brand-700" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-navy-900 group-hover:text-brand-700 transition-colors">
                    {mod.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 flex-1">
                    {mod.description}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700">
                    {mod.action}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quick Start Guide */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 lg:pt-20">
        <div className="rounded-2xl border border-slate-200 bg-white p-8 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4">
              <h2 className="text-2xl font-bold text-navy-900">Hướng dẫn sử dụng nhanh</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Bạn có thể trải nghiệm ngay toàn bộ bài tập và công cụ phân tích. Đăng nhập bằng tài khoản
                Google khi muốn lưu đồng bộ kết quả học tập và gửi phiếu khảo sát KHKT lên cơ sở dữ liệu.
              </p>
              <button
                type="button"
                onClick={() => go('guide')}
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:text-brand-800"
              >
                Xem cẩm nang kiểm chứng đầy đủ
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm text-slate-700">
              <div className="border-t border-slate-200 pt-4">
                <p className="font-semibold text-navy-900">Với học sinh tự luyện</p>
                <p className="mt-1.5 leading-relaxed text-slate-600">
                  Bắt đầu ở trang Kiểm tra tin, đọc giải thích chi tiết rồi làm bài 25 câu để xem
                  biểu đồ tiến bộ theo từng kỹ năng.
                </p>
              </div>
              <div className="border-t border-slate-200 pt-4">
                <p className="font-semibold text-navy-900">Khi gặp bài đăng nghi ngờ</p>
                <p className="mt-1.5 leading-relaxed text-slate-600">
                  Dán nội dung vào trang Phân tích tin kèm nguồn hoặc ngày đăng (nếu có) để
                  nhận danh sách điểm cần kiểm chứng lại.
                </p>
              </div>
              <div className="border-t border-slate-200 pt-4">
                <p className="font-semibold text-navy-900">Với giáo viên & nhóm KHKT</p>
                <p className="mt-1.5 leading-relaxed text-slate-600">
                  Sử dụng Kho tình huống để thảo luận trên lớp và dùng trang Khảo sát nhận thức để
                  thu thập số liệu, xem biểu đồ tổng hợp.
                </p>
              </div>
              <div className="border-t border-slate-200 pt-4">
                <p className="font-semibold text-navy-900">Nguyên tắc khách quan của hệ thống</p>
                <p className="mt-1.5 leading-relaxed text-slate-600">
                  ThinkSmart luôn giải thích rõ căn cứ và tránh kết luận tin là giả khi chưa
                  có đủ bằng chứng xác thực.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
