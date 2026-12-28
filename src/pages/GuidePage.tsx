import { useState } from 'react';
import { CheckSquare, ExternalLink, RotateCcw, Square } from 'lucide-react';
import { MediaImage } from '../components/MediaImage';
import {
  RED_FLAG_PATTERNS,
  SIFT_STEPS,
  TRUSTED_VN_SOURCES,
  VERIFICATION_CHECKLIST,
} from '../data/guideData';

const GUIDE_IMG = '/src/assets/images/guide_fact_checking_1798423117577.jpg';

export function GuidePage() {
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  const toggle = (id: string) => {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const checkedCount = Object.values(checked).filter(Boolean).length;
  const totalCount = VERIFICATION_CHECKLIST.length;

  const readinessMessage =
    checkedCount === 0
      ? 'Hãy đánh dấu từng tiêu chí khi bạn đang đọc một bài viết đáng ngờ.'
      : checkedCount <= 3
      ? 'Chưa đủ căn cứ để tin tưởng hoặc chia sẻ. Bạn nên kiểm tra thêm nguồn gốc và đối chiếu báo chí chính thống.'
      : checkedCount <= 5
      ? 'Mức độ kiểm chứng khá tốt. Hãy kiểm tra nốt các tiêu chí còn thiếu trước khi quyết định chia sẻ.'
      : 'Bạn đã rà soát hầu hết các tiêu chí quan trọng để đưa ra nhận định khách quan.';

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      {/* Header split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch border-b border-slate-200 pb-12">
        <div className="lg:col-span-7 flex flex-col justify-center">
          <p className="text-sm font-semibold text-brand-700">Cẩm nang kỹ năng số</p>
          <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-navy-900">
            Hướng dẫn kiểm chứng nguồn tin theo 5 bước
          </h1>
          <p className="mt-4 text-base text-slate-600 leading-relaxed max-w-2xl">
            Khi lướt mạng xã hội, tốc độ dễ khiến chúng ta tin nhầm. Quy trình SIFT+ giúp bạn
            nhanh chóng phân biệt thông tin có căn cứ, thông tin còn bỏ ngỏ và nội dung thao túng.
          </p>
        </div>
        <div className="lg:col-span-5">
          <div className="h-full min-h-[220px] overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
            <MediaImage
              src={GUIDE_IMG}
              alt="Bàn học kiểm chứng thông tin với sổ tay, kính lúp và máy tính bảng"
              fallbackTitle="Cẩm nang kiểm chứng nguồn tin"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* 5-step SIFT+ */}
      <section className="py-12">
        <h2 className="text-2xl font-bold text-navy-900">Quy trình SIFT+ cho học sinh THPT</h2>
        <div className="mt-8 space-y-6">
          {SIFT_STEPS.map((step) => (
            <div
              key={step.code}
              className="grid grid-cols-1 md:grid-cols-12 gap-6 rounded-xl border border-slate-200 bg-white p-6"
            >
              <div className="md:col-span-4">
                <span className="font-mono text-xs font-semibold text-brand-700 tabular-nums">
                  Bước {step.code}
                </span>
                <h3 className="mt-1 text-lg font-bold text-navy-900">{step.title}</h3>
                <p className="mt-1 text-sm text-slate-500">{step.subtitle}</p>
              </div>
              <div className="md:col-span-8">
                <p className="text-sm leading-relaxed text-slate-700">{step.description}</p>
                <ul className="mt-3 list-disc pl-5 space-y-1.5 text-sm text-slate-600">
                  {step.actions.map((act) => (
                    <li key={act}>{act}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Checklist */}
      <section className="rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8 my-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-200 pb-5">
          <div>
            <h2 className="text-xl font-bold text-navy-900">Checklist tự kiểm tra một bài đăng</h2>
            <p className="mt-1 text-sm text-slate-600">
              Áp dụng ngay khi bạn đang đọc một tin tức trên điện thoại hoặc máy tính.
            </p>
          </div>
          <div className="flex items-center gap-4 shrink-0">
            <span className="font-mono text-sm font-semibold text-navy-900 tabular-nums">
              Đã kiểm tra {checkedCount}/{totalCount} tiêu chí
            </span>
            {checkedCount > 0 && (
              <button
                type="button"
                onClick={() => setChecked({})}
                className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-navy-900"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Làm lại
              </button>
            )}
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-3">
          {VERIFICATION_CHECKLIST.map((item) => {
            const active = Boolean(checked[item.id]);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => toggle(item.id)}
                className={`flex items-start gap-3 rounded-lg border p-4 text-left transition-colors ${
                  active
                    ? 'border-brand-700 bg-white text-navy-900'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                }`}
              >
                {active ? (
                  <CheckSquare className="h-5 w-5 text-brand-700 shrink-0 mt-0.5" aria-hidden="true" />
                ) : (
                  <Square className="h-5 w-5 text-slate-400 shrink-0 mt-0.5" aria-hidden="true" />
                )}
                <span className="text-sm leading-relaxed">{item.label}</span>
              </button>
            );
          })}
        </div>

        <p className="mt-5 text-sm font-medium text-navy-900">{readinessMessage}</p>
      </section>

      {/* Red flags */}
      <section className="py-12">
        <h2 className="text-2xl font-bold text-navy-900">Các dấu hiệu tin giả thường gặp</h2>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {RED_FLAG_PATTERNS.map((item) => (
            <div key={item.title} className="border-t-2 border-navy-900 pt-4">
              <h3 className="text-base font-bold text-navy-900">{item.title}</h3>
              <p className="mt-1.5 text-xs text-slate-500 italic">Ví dụ: {item.example}</p>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">{item.advice}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Trusted VN Sources */}
      <section className="border-t border-slate-200 pt-12">
        <h2 className="text-2xl font-bold text-navy-900">Nguồn thông tin chính thống gợi ý tại Việt Nam</h2>
        <p className="mt-2 text-sm text-slate-600">
          Ưu tiên đối chiếu thông tin giáo dục, sức khỏe, thời tiết và an toàn mạng từ các địa chỉ đáng tin cậy.
        </p>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {TRUSTED_VN_SOURCES.map((group) => (
            <div key={group.group} className="rounded-xl border border-slate-200 bg-white p-6">
              <h3 className="text-base font-bold text-navy-900 border-b border-slate-100 pb-3">
                {group.group}
              </h3>
              <ul className="mt-4 space-y-4">
                {group.items.map((src) => (
                  <li key={src.name}>
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-semibold text-navy-900">{src.name}</p>
                      <ExternalLink className="h-3.5 w-3.5 text-slate-400 shrink-0" aria-hidden="true" />
                    </div>
                    <p className="font-mono text-xs text-brand-700 mt-0.5">{src.url}</p>
                    <p className="mt-1 text-xs text-slate-600 leading-relaxed">{src.note}</p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
