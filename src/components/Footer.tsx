import { type PageRoute } from '../types';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const go = (page: PageRoute) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-navy-900 text-slate-200 mt-16 border-t border-navy-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <button
              type="button"
              onClick={() => go('home')}
              className="font-display text-2xl font-extrabold tracking-tight text-white"
            >
              Think<span className="text-blue-300">Smart</span>
            </button>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-300">
              Nền tảng học tập và thực hành tư duy phản biện dành cho học sinh THPT Việt Nam.
              ThinkSmart giúp rèn thói quen đọc chậm, kiểm chứng nguồn tin và sử dụng công cụ phân tích
              một cách có trách nhiệm.
            </p>
            <p className="mt-4 text-sm text-blue-200">
              Tác giả: <span className="font-semibold text-white">Nguyễn Huy Bảo</span>
              <span aria-hidden="true"> · </span>
              <span>Trường THPT Lưu Hữu Phước</span>
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold text-white">Công cụ & Thực hành</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              <li>
                <button type="button" onClick={() => go('factcheck')} className="hover:text-white transition-colors">
                  Kiểm tra tin thật, tin giả
                </button>
              </li>
              <li>
                <button type="button" onClick={() => go('analyze')} className="hover:text-white transition-colors">
                  Phân tích nội dung tin
                </button>
              </li>
              <li>
                <button type="button" onClick={() => go('scenarios')} className="hover:text-white transition-colors">
                  Kho tình huống thực tế
                </button>
              </li>
              <li>
                <button type="button" onClick={() => go('practice')} className="hover:text-white transition-colors">
                  Luyện tập (25 câu hỏi)
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-sm font-semibold text-white">Học tập & Nghiên cứu KHKT</h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              <li>
                <button type="button" onClick={() => go('guide')} className="hover:text-white transition-colors">
                  Hướng dẫn kiểm chứng nguồn tin
                </button>
              </li>
              <li>
                <button type="button" onClick={() => go('progress')} className="hover:text-white transition-colors">
                  Thống kê điểm số & tiến bộ
                </button>
              </li>
              <li>
                <button type="button" onClick={() => go('survey')} className="hover:text-white transition-colors">
                  Khảo sát nhận thức học sinh (KHKT)
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-navy-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-slate-400">
          <p>© 2026 ThinkSmart · Tác giả: Nguyễn Huy Bảo · Trường THPT Lưu Hữu Phước</p>
          <p>Lưu ý: Kết quả phân tích chỉ hỗ trợ rà soát lập luận, không thay thế kiểm chứng từ nguồn gốc.</p>
        </div>
      </div>
    </footer>
  );
}
