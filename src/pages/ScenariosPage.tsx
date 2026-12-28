import { useMemo, useState } from 'react';
import { CheckCircle2, FileSearch, HelpCircle, RotateCcw, Search, ShieldAlert } from 'lucide-react';
import { MediaImage } from '../components/MediaImage';
import { STUDENT_SCENARIOS } from '../data/scenarios';
import { type AnalyzePrefill, type StudentScenario } from '../types';

const SCENARIO_IMG = '/src/assets/images/scenario_social_media_1798423118371.jpg';
const CATEGORIES = ['Tất cả', 'Học đường', 'An toàn mạng', 'Sức khỏe', 'Đời sống', 'Khoa học - CN'] as const;

interface ScenariosPageProps {
  onSendToAnalyze: (prefill: AnalyzePrefill) => void;
}

export function ScenariosPage({ onSendToAnalyze }: ScenariosPageProps) {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('Tất cả');
  const [queryText, setQueryText] = useState('');
  const [selectedId, setSelectedId] = useState<string>(STUDENT_SCENARIOS[0].id);
  const [chosenMap, setChosenMap] = useState<Record<string, string>>({});

  const filtered = useMemo(() => {
    const q = queryText.trim().toLowerCase();
    return STUDENT_SCENARIOS.filter((sc) => {
      const catOk = category === 'Tất cả' || sc.category === category;
      const textOk =
        !q ||
        sc.title.toLowerCase().includes(q) ||
        sc.situation.toLowerCase().includes(q) ||
        sc.quotedPost.toLowerCase().includes(q);
      return catOk && textOk;
    });
  }, [category, queryText]);

  const activeScenario: StudentScenario | undefined =
    filtered.find((sc) => sc.id === selectedId) || filtered[0];

  const chosenChoiceId = activeScenario ? chosenMap[activeScenario.id] : undefined;
  const chosenChoice = activeScenario?.choices.find((c) => c.id === chosenChoiceId);

  const solvedBestCount = useMemo(() => {
    let count = 0;
    for (const sc of STUDENT_SCENARIOS) {
      const cid = chosenMap[sc.id];
      const match = sc.choices.find((c) => c.id === cid);
      if (match?.outcomeType === 'best') count += 1;
    }
    return count;
  }, [chosenMap]);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch border-b border-slate-200 pb-10">
        <div className="lg:col-span-7 flex flex-col justify-center">
          <p className="text-sm font-semibold text-brand-700">Thực hành ra quyết định</p>
          <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-navy-900">
            Kho tình huống thực tế dành cho học sinh
          </h1>
          <p className="mt-3 text-base text-slate-600 leading-relaxed max-w-2xl">
            10 tình huống quen thuộc trên mạng xã hội và nhóm chat học đường. Chọn cách phản ứng của
            bạn để xem hệ quả và bài học tư duy phản biện tương ứng.
          </p>
          <p className="mt-4 text-sm text-slate-700 font-medium tabular-nums">
            Đã chọn phương án tối ưu: {solvedBestCount}/{STUDENT_SCENARIOS.length} tình huống
          </p>
        </div>
        <div className="lg:col-span-5">
          <div className="h-full min-h-[220px] overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
            <MediaImage
              src={SCENARIO_IMG}
              alt="Học sinh THPT Việt Nam suy nghĩ kỹ trước khi chia sẻ thông tin trên điện thoại"
              fallbackTitle="Kho tình huống thực tế học đường"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Search & Category filters */}
      <div className="mt-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div className="flex flex-wrap gap-1.5 rounded-lg bg-slate-100 p-1 w-fit max-w-full">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                category === cat
                  ? 'bg-white text-navy-900 shadow-sm'
                  : 'text-slate-600 hover:text-navy-900'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={queryText}
            onChange={(e) => setQueryText(e.target.value)}
            placeholder="Tìm tình huống..."
            className="w-full rounded-lg border border-slate-300 py-2 pl-9 pr-3 text-sm text-slate-900 focus:border-brand-700 focus:outline-none focus:ring-2 focus:ring-blue-100"
          />
        </div>
      </div>

      {/* Two-column list + interactive decision stage */}
      {filtered.length === 0 ? (
        <div className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-10 text-center">
          <p className="text-sm text-slate-600">Không tìm thấy tình huống phù hợp với từ khóa.</p>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Scenario selector list */}
          <div className="lg:col-span-5 space-y-2">
            {filtered.map((sc) => {
              const selected = activeScenario?.id === sc.id;
              const doneChoice = sc.choices.find((c) => c.id === chosenMap[sc.id]);
              return (
                <button
                  key={sc.id}
                  type="button"
                  onClick={() => setSelectedId(sc.id)}
                  className={`w-full text-left rounded-xl border p-4 transition-colors ${
                    selected
                      ? 'border-brand-700 bg-blue-50/50'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                    <span>{sc.category} · {sc.channel}</span>
                    {doneChoice && (
                      <span
                        className={`font-semibold ${
                          doneChoice.outcomeType === 'best'
                            ? 'text-emerald-700'
                            : doneChoice.outcomeType === 'partial'
                            ? 'text-amber-700'
                            : 'text-red-700'
                        }`}
                      >
                        {doneChoice.outcomeType === 'best'
                          ? 'Đã xử lý tốt'
                          : doneChoice.outcomeType === 'partial'
                          ? 'Cần cân nhắc'
                          : 'Rủi ro cao'}
                      </span>
                    )}
                  </div>
                  <h2 className="mt-1.5 text-sm font-bold text-navy-900 leading-snug">{sc.title}</h2>
                </button>
              );
            })}
          </div>

          {/* Interactive simulator stage */}
          {activeScenario && (
            <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <span className="font-semibold text-brand-700">{activeScenario.category}</span>
                <span aria-hidden="true">·</span>
                <span>{activeScenario.channel}</span>
              </div>

              <h2 className="mt-2 text-2xl font-bold text-navy-900 leading-snug">
                {activeScenario.title}
              </h2>

              <p className="mt-4 text-sm sm:text-base text-slate-700 leading-relaxed">
                {activeScenario.situation}
              </p>

              <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-xs font-semibold text-slate-500 mb-1">Nội dung lan truyền</p>
                <p className="text-sm italic text-navy-900 leading-relaxed">
                  “{activeScenario.quotedPost}”
                </p>
              </div>

              <div className="mt-6">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <p className="text-sm font-bold text-navy-900">Bạn sẽ xử lý thế nào?</p>
                  {chosenChoice && (
                    <button
                      type="button"
                      onClick={() =>
                        setChosenMap((prev) => {
                          const next = { ...prev };
                          delete next[activeScenario.id];
                          return next;
                        })
                      }
                      className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-navy-900"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      Chọn lại
                    </button>
                  )}
                </div>

                <div className="space-y-3">
                  {activeScenario.choices.map((choice) => {
                    const isSelected = chosenChoiceId === choice.id;
                    return (
                      <button
                        key={choice.id}
                        type="button"
                        onClick={() =>
                          setChosenMap((prev) => ({ ...prev, [activeScenario.id]: choice.id }))
                        }
                        className={`w-full rounded-xl border p-4 text-left text-sm transition-colors ${
                          isSelected
                            ? choice.outcomeType === 'best'
                              ? 'border-emerald-300 bg-emerald-50 text-emerald-950 font-semibold'
                              : choice.outcomeType === 'partial'
                              ? 'border-amber-300 bg-amber-50 text-amber-950 font-semibold'
                              : 'border-red-300 bg-red-50 text-red-950 font-semibold'
                            : 'border-slate-200 bg-white text-slate-800 hover:border-brand-700'
                        }`}
                      >
                        {choice.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {chosenChoice && (
                <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-5 space-y-4">
                  <div className="flex items-start gap-2.5">
                    {chosenChoice.outcomeType === 'best' ? (
                      <CheckCircle2 className="h-5 w-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                    ) : chosenChoice.outcomeType === 'partial' ? (
                      <HelpCircle className="h-5 w-5 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
                    ) : (
                      <ShieldAlert className="h-5 w-5 text-red-700 shrink-0 mt-0.5" aria-hidden="true" />
                    )}
                    <div>
                      <h3 className="text-sm font-bold text-navy-900">{chosenChoice.outcomeTitle}</h3>
                      <p className="mt-1 text-sm text-slate-700 leading-relaxed">{chosenChoice.feedback}</p>
                    </div>
                  </div>

                  <div className="border-t border-slate-200 pt-4">
                    <p className="text-xs font-semibold text-navy-900">Bài học tư duy phản biện</p>
                    <p className="mt-1 text-sm text-slate-700">{activeScenario.keyTakeaway}</p>
                  </div>

                  <div className="border-t border-slate-200 pt-4">
                    <p className="text-xs font-semibold text-navy-900">Các bước kiểm chứng gợi ý</p>
                    <ul className="mt-1.5 list-disc pl-5 space-y-1 text-sm text-slate-600">
                      {activeScenario.verifySteps.map((st) => (
                        <li key={st}>{st}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              <div className="mt-6 pt-4 border-t border-slate-100 flex justify-end">
                <button
                  type="button"
                  onClick={() =>
                    onSendToAnalyze({
                      content: `${activeScenario.situation}\n\nTrích dẫn: "${activeScenario.quotedPost}"`,
                      sourceUrl: activeScenario.channel,
                    })
                  }
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-700 hover:text-brand-800"
                >
                  <FileSearch className="h-3.5 w-3.5" aria-hidden="true" />
                  Phân tích sâu tình huống này
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
