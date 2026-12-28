import { useEffect, useMemo, useState } from 'react';
import { AlertCircle, CheckCircle2, FileSearch, HelpCircle, RotateCcw, ShieldAlert } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { NEWS_CASES } from '../data/newsCases';
import { createNewsCheckAttempt, fetchNewsCheckAttempts } from '../lib/firebase';
import { loadLocalNewsAttempts, saveLocalNewsAttempt } from '../lib/localStore';
import { type AnalyzePrefill, type NewsCase, type NewsVerdict, type SavedNewsCheckAttempt } from '../types';

interface FactCheckPageProps {
  onSendToAnalyze: (prefill: AnalyzePrefill) => void;
}

const FILTERS = ['Tất cả', 'Chưa làm', 'Học đường', 'Sức khỏe & Đời sống', 'An toàn mạng', 'Khoa học'] as const;

const VERDICT_META: Record<
  NewsVerdict,
  { label: string; buttonClass: string; badgeClass: string; icon: typeof CheckCircle2 }
> = {
  true: {
    label: 'Tin thật / Có căn cứ',
    buttonClass: 'border-emerald-200 bg-emerald-50 text-emerald-900 hover:bg-emerald-100',
    badgeClass: 'text-emerald-800 bg-emerald-50 border border-emerald-200',
    icon: CheckCircle2,
  },
  fake: {
    label: 'Tin giả / Sai lệch',
    buttonClass: 'border-red-200 bg-red-50 text-red-900 hover:bg-red-100',
    badgeClass: 'text-red-800 bg-red-50 border border-red-200',
    icon: ShieldAlert,
  },
  unverified: {
    label: 'Chưa đủ căn cứ',
    buttonClass: 'border-amber-200 bg-amber-50 text-amber-900 hover:bg-amber-100',
    badgeClass: 'text-amber-900 bg-amber-50 border border-amber-200',
    icon: HelpCircle,
  },
};

export function FactCheckPage({ onSendToAnalyze }: FactCheckPageProps) {
  const { user, authReady } = useAuth();
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('Tất cả');
  const [attempts, setAttempts] = useState<SavedNewsCheckAttempt[]>([]);
  const [answers, setAnswers] = useState<Record<string, NewsVerdict>>({});
  const [savingCaseId, setSavingCaseId] = useState<string | null>(null);
  const [notice, setNotice] = useState('');

  useEffect(() => {
    if (!authReady) return;
    if (user) {
      fetchNewsCheckAttempts(user.uid)
        .then((list) => {
          setAttempts(list);
          const latestMap: Record<string, NewsVerdict> = {};
          for (const item of list) {
            if (!latestMap[item.caseId]) latestMap[item.caseId] = item.selectedVerdict;
          }
          setAnswers(latestMap);
        })
        .catch(() => {
          setNotice('Không thể tải lịch sử kiểm tra tin từ đám mây lúc này.');
        });
    } else {
      const local = loadLocalNewsAttempts();
      setAttempts(local);
      const latestMap: Record<string, NewsVerdict> = {};
      for (const item of local) {
        if (!latestMap[item.caseId]) latestMap[item.caseId] = item.selectedVerdict;
      }
      setAnswers(latestMap);
    }
  }, [user, authReady]);

  const filteredCases = useMemo(() => {
    return NEWS_CASES.filter((item) => {
      if (filter === 'Tất cả') return true;
      if (filter === 'Chưa làm') return !answers[item.id];
      return item.category === filter;
    });
  }, [filter, answers]);

  const stats = useMemo(() => {
    const doneIds = Object.keys(answers);
    let correct = 0;
    for (const c of NEWS_CASES) {
      if (answers[c.id] && answers[c.id] === c.verdict) correct += 1;
    }
    return { done: doneIds.length, total: NEWS_CASES.length, correct };
  }, [answers]);

  const handleSelect = async (newsCase: NewsCase, selected: NewsVerdict) => {
    setAnswers((prev) => ({ ...prev, [newsCase.id]: selected }));
    setSavingCaseId(newsCase.id);
    setNotice('');
    try {
      if (user) {
        const saved = await createNewsCheckAttempt(user.uid, newsCase.id, selected, newsCase.verdict);
        setAttempts((prev) => [saved, ...prev]);
      } else {
        const localAttempt: SavedNewsCheckAttempt = {
          id: `local_${Date.now()}_${newsCase.id}`,
          ownerId: 'local',
          caseId: newsCase.id,
          selectedVerdict: selected,
          correctVerdict: newsCase.verdict,
          isCorrect: selected === newsCase.verdict,
          createdAtMs: Date.now(),
          storage: 'local',
        };
        const updated = saveLocalNewsAttempt(localAttempt);
        setAttempts(updated);
      }
    } catch {
      setNotice('Đã chấm điểm trên màn hình nhưng chưa lưu được vào cơ sở dữ liệu.');
    } finally {
      setSavingCaseId(null);
    }
  };

  const resetCase = (caseId: string) => {
    setAnswers((prev) => {
      const next = { ...prev };
      delete next[caseId];
      return next;
    });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 border-b border-slate-200 pb-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-brand-700">Thực hành phân loại thông tin</p>
          <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-navy-900">
            Kiểm tra tin thật, tin giả và thông tin chưa đủ căn cứ
          </h1>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Đọc kỹ nguồn đăng, tác giả, thời gian và bằng chứng của từng mẫu tin. Đừng vội kết luận
            một thông tin là giả nếu bạn nhận thấy nó chỉ đang thiếu dữ liệu xác thực.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-6 rounded-xl border border-slate-200 bg-slate-50 px-6 py-4 shrink-0">
          <div>
            <p className="font-mono text-2xl font-semibold text-navy-900 tabular-nums">
              {stats.done}/{stats.total}
            </p>
            <p className="text-xs text-slate-600 mt-0.5">Đã kiểm tra</p>
          </div>
          <div>
            <p className="font-mono text-2xl font-semibold text-emerald-700 tabular-nums">
              {stats.correct}
            </p>
            <p className="text-xs text-slate-600 mt-0.5">Đánh giá đúng</p>
          </div>
          <div>
            <p className="font-mono text-2xl font-semibold text-brand-700 tabular-nums">
              {stats.done > 0 ? Math.round((stats.correct / stats.done) * 100) : 0}%
            </p>
            <p className="text-xs text-slate-600 mt-0.5">Tỷ lệ chính xác</p>
          </div>
        </div>
      </div>

      {/* Sync note */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
        <span>
          {user
            ? `Đang đồng bộ kết quả lên cơ sở dữ liệu (${attempts.length} lượt đã lưu).`
            : 'Bạn chưa đăng nhập — kết quả được lưu tạm trên trình duyệt này.'}
        </span>
        {notice && (
          <span className="inline-flex items-center gap-1.5 text-amber-800">
            <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
            {notice}
          </span>
        )}
      </div>

      {/* Filter Tabs */}
      <div className="mt-6 flex flex-wrap items-center gap-1.5 rounded-lg bg-slate-100 p-1.5 w-fit max-w-full">
        {FILTERS.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setFilter(item)}
            className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              filter === item
                ? 'bg-white text-navy-900 shadow-sm'
                : 'text-slate-600 hover:text-navy-900'
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      {/* Cases */}
      {filteredCases.length === 0 ? (
        <div className="mt-10 rounded-xl border border-slate-200 bg-slate-50 p-10 text-center">
          <p className="text-base font-semibold text-navy-900">Không còn mẫu tin nào trong bộ lọc này</p>
          <p className="mt-1 text-sm text-slate-600">
            Bạn đã hoàn thành các bản tin thuộc mục này. Hãy chuyển sang "Tất cả" để xem lại giải thích.
          </p>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredCases.map((newsCase) => {
            const chosen = answers[newsCase.id];
            const isCorrect = chosen === newsCase.verdict;
            const correctMeta = VERDICT_META[newsCase.verdict];
            const CorrectIcon = correctMeta.icon;

            return (
              <article
                key={newsCase.id}
                className="flex flex-col rounded-xl border border-slate-200 bg-white p-6"
              >
                {/* Unboxed metadata row */}
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <span className="font-medium text-brand-700">{newsCase.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{newsCase.platform}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{newsCase.publishedDate}</span>
                </div>

                <h2 className="mt-3 text-lg font-bold text-navy-900 leading-snug">
                  {newsCase.headline}
                </h2>

                <div className="mt-3 rounded-lg bg-slate-50 p-4 border border-slate-100">
                  <p className="text-sm leading-relaxed text-slate-700">{newsCase.content}</p>
                  <p className="mt-3 text-xs text-slate-500">
                    Nguồn: <span className="font-medium text-slate-700">{newsCase.sourceLabel}</span>
                    <span aria-hidden="true"> · </span>
                    Tác giả: <span className="font-medium text-slate-700">{newsCase.authorLabel}</span>
                  </p>
                </div>

                {!chosen ? (
                  <div className="mt-5">
                    <p className="text-xs font-semibold text-slate-600 mb-2.5">
                      Đánh giá của bạn là gì?
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      {(['true', 'fake', 'unverified'] as NewsVerdict[]).map((v) => {
                        const meta = VERDICT_META[v];
                        const Icon = meta.icon;
                        return (
                          <button
                            key={v}
                            type="button"
                            disabled={savingCaseId === newsCase.id}
                            onClick={() => void handleSelect(newsCase, v)}
                            className={`flex items-center justify-center gap-1.5 rounded-lg border px-3 py-2.5 text-xs font-semibold transition-colors ${meta.buttonClass}`}
                          >
                            <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>{meta.label.split(' / ')[0]}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-sm font-semibold">
                        <CorrectIcon
                          className={`h-4 w-4 ${
                            newsCase.verdict === 'true'
                              ? 'text-emerald-700'
                              : newsCase.verdict === 'fake'
                              ? 'text-red-700'
                              : 'text-amber-700'
                          }`}
                          aria-hidden="true"
                        />
                        <span className="text-navy-900">
                          {isCorrect ? 'Chính xác' : 'Cần cân nhắc lại'} · Đáp án: {newsCase.verdictLabel}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => resetCase(newsCase.id)}
                        className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-navy-900"
                      >
                        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                        Chọn lại
                      </button>
                    </div>

                    <p className="text-sm text-slate-700 leading-relaxed">{newsCase.explanation}</p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-200 text-xs">
                      <div>
                        <p className="font-semibold text-navy-900 mb-1">Căn cứ phân tích</p>
                        <ul className="space-y-1 text-slate-600 list-disc pl-4">
                          {newsCase.evidencePoints.map((pt) => (
                            <li key={pt}>{pt}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="font-semibold text-navy-900 mb-1">Cách kiểm chứng thêm</p>
                        <p className="text-slate-600 leading-relaxed">{newsCase.verifyAction}</p>
                      </div>
                    </div>
                  </div>
                )}

                <div className="mt-auto pt-4 flex items-center justify-end">
                  <button
                    type="button"
                    onClick={() =>
                      onSendToAnalyze({
                        content: `${newsCase.headline}\n\n${newsCase.content}`,
                        sourceUrl: newsCase.sourceLabel,
                        authorInfo: newsCase.authorLabel,
                        publishedDate: newsCase.publishedDate,
                      })
                    }
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-700 hover:text-brand-800"
                  >
                    <FileSearch className="h-3.5 w-3.5" aria-hidden="true" />
                    Phân tích sâu nội dung này
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
