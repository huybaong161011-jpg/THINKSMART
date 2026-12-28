import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  HelpCircle,
  Loader2,
  Search,
  ShieldAlert,
  Trash2,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { createAiAnalysis, fetchAiAnalyses, removeAiAnalysis } from '../lib/firebase';
import { deleteLocalAiAnalysis, loadLocalAiAnalyses, saveLocalAiAnalysis } from '../lib/localStore';
import {
  type AiAnalysisResult,
  type AiVerdictCode,
  type AnalyzePrefill,
  type SavedAiAnalysis,
} from '../types';

interface AnalyzePageProps {
  prefill: AnalyzePrefill | null;
  onClearPrefill: () => void;
}

const SAMPLE_POSTS: Array<{ label: string; data: AnalyzePrefill }> = [
  {
    label: 'Tin đồn miễn thi THPT',
    data: {
      content:
        'Nghe nói Bộ GD&ĐT vừa họp khẩn tối qua quyết định miễn toàn bộ bài thi tốt nghiệp cho học sinh có điểm học bạ từ 7,0 trở lên. Ai thấy tin này thì chia sẻ ngay cho cả lớp đỡ áp lực nhé!',
      sourceUrl: 'Tin nhắn chuyển tiếp trên nhóm chat',
      authorInfo: 'Không rõ người viết',
      publishedDate: 'Không ghi ngày',
    },
  },
  {
    label: 'Mẹo tăng chiều cao 8 cm',
    data: {
      content:
        'Chỉ cần nhảy dây 200 cái mỗi tối kết hợp uống nước chanh ấm là cao thêm 8 cm sau 30 ngày, dù đã qua tuổi dậy thì! Nhấn ngay vào giỏ hàng để đặt gói khoáng chất độc quyền nhé.',
      sourceUrl: 'Video ngắn TikTok @suckhoetuoiteen_nhanh',
      authorInfo: 'Tài khoản cá nhân',
      publishedDate: 'Tháng 2/2026',
    },
  },
  {
    label: 'Dự án điện mặt trời học đường',
    data: {
      content:
        'Hôm trước đọc lướt qua bình luận thấy có khoảng 30 trường THPT công lập sắp được lắp đặt pin mặt trời miễn phí để giảm 50% chi phí điện. Chưa biết trường mình có nằm trong danh sách không.',
      sourceUrl: 'Diễn đàn cộng đồng',
      authorInfo: 'Minh Khôi',
      publishedDate: '09/05/2026',
    },
  },
  {
    label: 'Thông báo Bộ Y tế về cúm mùa',
    data: {
      content:
        'Bộ Y tế khuyến cáo học sinh và phụ huynh giữ vệ sinh cá nhân, đeo khẩu trang khi có triệu chứng ho sốt, giữ lớp học thông thoáng và tiêm vắc-xin cúm mùa tại cơ sở y tế đủ điều kiện theo tư vấn bác sĩ.',
      sourceUrl: 'moh.gov.vn',
      authorInfo: 'Cục Y tế dự phòng — Bộ Y tế',
      publishedDate: '14/03/2026',
    },
  },
];

const STATUS_LABEL: Record<'clear' | 'partial' | 'missing', { text: string; color: string }> = {
  clear: { text: 'Rõ ràng', color: 'text-emerald-700' },
  partial: { text: 'Còn thiếu một phần', color: 'text-amber-700' },
  missing: { text: 'Thiếu thông tin', color: 'text-red-700' },
};

const STRENGTH_LABEL: Record<'strong' | 'moderate' | 'weak' | 'none', { text: string; color: string }> = {
  strong: { text: 'Tương đối chặt chẽ', color: 'text-emerald-700' },
  moderate: { text: 'Mức trung bình', color: 'text-brand-700' },
  weak: { text: 'Yếu / chưa thuyết phục', color: 'text-amber-700' },
  none: { text: 'Không có bằng chứng kiểm chứng được', color: 'text-red-700' },
};

const VERDICT_STYLE: Record<AiVerdictCode, { box: string; icon: typeof HelpCircle; iconColor: string }> = {
  likely_reliable: {
    box: 'border-emerald-200 bg-emerald-50',
    icon: CheckCircle2,
    iconColor: 'text-emerald-700',
  },
  needs_verification: {
    box: 'border-amber-200 bg-amber-50',
    icon: HelpCircle,
    iconColor: 'text-amber-700',
  },
  high_risk_misleading: {
    box: 'border-red-200 bg-red-50',
    icon: ShieldAlert,
    iconColor: 'text-red-700',
  },
};

export function AnalyzePage({ prefill, onClearPrefill }: AnalyzePageProps) {
  const { user, authReady } = useAuth();
  const [content, setContent] = useState('');
  const [sourceUrl, setSourceUrl] = useState('');
  const [authorInfo, setAuthorInfo] = useState('');
  const [publishedDate, setPublishedDate] = useState('');
  const [mode, setMode] = useState<'quick' | 'deep'>('quick');

  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [result, setResult] = useState<AiAnalysisResult | null>(null);
  const [history, setHistory] = useState<SavedAiAnalysis[]>([]);
  const [saveNote, setSaveNote] = useState('');

  useEffect(() => {
    if (prefill) {
      setContent(prefill.content || '');
      setSourceUrl(prefill.sourceUrl || '');
      setAuthorInfo(prefill.authorInfo || '');
      setPublishedDate(prefill.publishedDate || '');
      setResult(null);
      setErrorMsg('');
      onClearPrefill();
    }
  }, [prefill, onClearPrefill]);

  useEffect(() => {
    if (!authReady) return;
    if (user) {
      fetchAiAnalyses(user.uid)
        .then(setHistory)
        .catch(() => {
          setSaveNote('Không tải được lịch sử phân tích trên đám mây.');
        });
    } else {
      setHistory(loadLocalAiAnalyses());
    }
  }, [user, authReady]);

  const applySample = (data: AnalyzePrefill) => {
    setContent(data.content);
    setSourceUrl(data.sourceUrl || '');
    setAuthorInfo(data.authorInfo || '');
    setPublishedDate(data.publishedDate || '');
    setErrorMsg('');
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const trimmed = content.trim();
    if (trimmed.length < 20) {
      setErrorMsg('Hãy nhập ít nhất 20 ký tự nội dung cần phân tích.');
      return;
    }

    setLoading(true);
    setErrorMsg('');
    setSaveNote('');

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          content: trimmed,
          sourceUrl: sourceUrl.trim(),
          authorInfo: authorInfo.trim(),
          publishedDate: publishedDate.trim(),
          mode,
        }),
      });

      const payload = (await response.json()) as { analysis?: AiAnalysisResult; error?: string };

      if (!response.ok || !payload.analysis) {
        setErrorMsg(payload.error || 'Không thể phân tích nội dung lúc này. Vui lòng thử lại.');
        return;
      }

      setResult(payload.analysis);

      try {
        if (user) {
          const saved = await createAiAnalysis(user.uid, trimmed, sourceUrl.trim(), payload.analysis);
          setHistory((prev) => [saved, ...prev]);
          setSaveNote('Đã lưu kết quả phân tích vào tài khoản của bạn.');
        } else {
          const localItem: SavedAiAnalysis = {
            id: `local_ai_${Date.now()}`,
            ownerId: 'local',
            contentPreview: trimmed.slice(0, 240),
            sourceInput: sourceUrl.trim().slice(0, 300),
            verdictCode: payload.analysis.verdictCode,
            verdictLabel: payload.analysis.verdictLabel.slice(0, 120),
            summary: payload.analysis.summary.slice(0, 1200),
            analysisPayload: payload.analysis,
            createdAtMs: Date.now(),
            storage: 'local',
          };
          setHistory(saveLocalAiAnalysis(localItem));
          setSaveNote('Đã lưu tạm trên trình duyệt. Đăng nhập Google để lưu lâu dài.');
        }
      } catch {
        setSaveNote('Phân tích hoàn tất nhưng chưa lưu được vào lịch sử.');
      }
    } catch {
      setErrorMsg('Mất kết nối tới máy chủ phân tích. Vui lòng kiểm tra mạng và thử lại.');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteHistory = async (item: SavedAiAnalysis) => {
    try {
      if (user && item.storage === 'cloud') {
        await removeAiAnalysis(item.id);
        setHistory((prev) => prev.filter((x) => x.id !== item.id));
      } else {
        setHistory(deleteLocalAiAnalysis(item.id));
      }
    } catch {
      setSaveNote('Không thể xóa bản ghi lúc này.');
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <div className="max-w-3xl border-b border-slate-200 pb-8">
        <p className="text-sm font-semibold text-brand-700">Công cụ phân tích lập luận</p>
        <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-navy-900">
          Phân tích thông tin và dấu hiệu gây hiểu lầm
        </h1>
        <p className="mt-3 text-base text-slate-600 leading-relaxed">
          Dán một bài đăng mạng xã hội, tin nhắn hoặc đoạn báo chí. Hệ thống sẽ rà soát nguồn tin, tác giả,
          thời gian, bằng chứng và gợi ý điểm cần kiểm chứng — không tự kết luận là tin giả khi chưa đủ căn cứ.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Input Form */}
        <section className="lg:col-span-5 rounded-xl border border-slate-200 bg-white p-6">
          <div className="mb-5">
            <p className="text-xs font-semibold text-slate-600 mb-2">Dùng thử nhanh với mẫu có sẵn</p>
            <div className="flex flex-wrap gap-2">
              {SAMPLE_POSTS.map((s) => (
                <button
                  key={s.label}
                  type="button"
                  onClick={() => applySample(s.data)}
                  className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:border-brand-700 hover:text-brand-700 transition-colors"
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="analyze-content" className="block text-sm font-semibold text-navy-900">
                Nội dung bài đăng hoặc đoạn tin
              </label>
              <textarea
                id="analyze-content"
                rows={7}
                maxLength={6000}
                placeholder="Dán nguyên văn nội dung cần phân tích tại đây..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-3 text-sm text-slate-900 leading-relaxed focus:border-brand-700 focus:outline-none focus:ring-2 focus:ring-blue-100"
              />
              <p className="mt-1 text-right font-mono text-xs text-slate-500 tabular-nums">
                {content.length}/6000 ký tự
              </p>
            </div>

            <div>
              <label htmlFor="analyze-source" className="block text-sm font-medium text-slate-700">
                Nguồn hoặc đường dẫn (nếu có)
              </label>
              <input
                id="analyze-source"
                type="text"
                maxLength={300}
                placeholder="Ví dụ: moet.gov.vn hoặc tên nhóm Facebook"
                value={sourceUrl}
                onChange={(e) => setSourceUrl(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-brand-700 focus:outline-none focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="analyze-author" className="block text-sm font-medium text-slate-700">
                  Tác giả / tài khoản
                </label>
                <input
                  id="analyze-author"
                  type="text"
                  maxLength={200}
                  placeholder="Ví dụ: Ẩn danh"
                  value={authorInfo}
                  onChange={(e) => setAuthorInfo(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-brand-700 focus:outline-none focus:ring-2 focus:ring-blue-100"
                />
              </div>
              <div>
                <label htmlFor="analyze-date" className="block text-sm font-medium text-slate-700">
                  Thời gian đăng
                </label>
                <input
                  id="analyze-date"
                  type="text"
                  maxLength={80}
                  placeholder="Ví dụ: 12/04/2026"
                  value={publishedDate}
                  onChange={(e) => setPublishedDate(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-brand-700 focus:outline-none focus:ring-2 focus:ring-blue-100"
                />
              </div>
            </div>

            <div>
              <p className="text-sm font-medium text-slate-700 mb-2">Mức độ phân tích</p>
              <div className="grid grid-cols-2 gap-1.5 rounded-lg bg-slate-100 p-1">
                <button
                  type="button"
                  onClick={() => setMode('quick')}
                  className={`rounded-md py-2 text-xs font-semibold transition-colors ${
                    mode === 'quick' ? 'bg-white text-navy-900 shadow-sm' : 'text-slate-600 hover:text-navy-900'
                  }`}
                >
                  Tiêu chuẩn
                </button>
                <button
                  type="button"
                  onClick={() => setMode('deep')}
                  className={`rounded-md py-2 text-xs font-semibold transition-colors ${
                    mode === 'deep' ? 'bg-white text-navy-900 shadow-sm' : 'text-slate-600 hover:text-navy-900'
                  }`}
                >
                  Chuyên sâu
                </button>
              </div>
            </div>

            {errorMsg && (
              <div className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800">
                <AlertTriangle className="h-4 w-4 mt-0.5 shrink-0" aria-hidden="true" />
                <span>{errorMsg}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-brand-700 px-5 py-3 text-sm font-semibold text-white hover:bg-brand-800 transition-colors disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  Đang phân tích nội dung...
                </>
              ) : (
                <>
                  <Search className="h-4 w-4" aria-hidden="true" />
                  Phân tích nội dung
                </>
              )}
            </button>

            <p className="text-xs text-slate-500 leading-relaxed">
              Yêu cầu được xử lý an toàn qua máy chủ phía sau. Hệ thống chỉ phân tích lập luận và hỗ trợ
              bạn tự đối chiếu thông tin.
            </p>
          </form>
        </section>

        {/* Right: Structured Output */}
        <section className="lg:col-span-7 space-y-6">
          {!result && !loading && (
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-8 sm:p-10">
              <h2 className="text-lg font-bold text-navy-900">Báo cáo sẽ bao gồm những gì?</h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Khi bạn nhấn Phân tích nội dung, ThinkSmart sẽ trả về bản đánh giá có cấu trúc gồm:
              </p>
              <ol className="mt-5 space-y-3 text-sm text-slate-700">
                <li className="border-b border-slate-200 pb-3">
                  <span className="font-mono text-xs text-brand-700 mr-2">01</span>
                  Đánh giá độ rõ ràng của nguồn thông tin.
                </li>
                <li className="border-b border-slate-200 pb-3">
                  <span className="font-mono text-xs text-brand-700 mr-2">02</span>
                  Kiểm tra thông tin tác giả và thời gian đăng tải.
                </li>
                <li className="border-b border-slate-200 pb-3">
                  <span className="font-mono text-xs text-brand-700 mr-2">03</span>
                  Rà soát bằng chứng, số liệu và trích dẫn được cung cấp.
                </li>
                <li className="border-b border-slate-200 pb-3">
                  <span className="font-mono text-xs text-brand-700 mr-2">04</span>
                  Nhận diện dấu hiệu giật gân, thúc ép cảm xúc hoặc gây hiểu lầm.
                </li>
                <li>
                  <span className="font-mono text-xs text-brand-700 mr-2">05</span>
                  Liệt kê chi tiết các ý cần kiểm chứng thêm và nguồn chính thống để đối chiếu.
                </li>
              </ol>
            </div>
          )}

          {loading && (
            <div className="rounded-xl border border-slate-200 bg-white p-10 text-center">
              <Loader2 className="mx-auto h-7 w-7 animate-spin text-brand-700" aria-hidden="true" />
              <p className="mt-3 text-sm font-semibold text-navy-900">
                Đang đọc và kiểm tra cấu trúc lập luận...
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Quá trình thường mất khoảng 3–8 giây tùy độ dài nội dung.
              </p>
            </div>
          )}

          {result && !loading && (
            <div className="space-y-5">
              {/* Verdict Banner */}
              {(() => {
                const style = VERDICT_STYLE[result.verdictCode] || VERDICT_STYLE.needs_verification;
                const Icon = style.icon;
                return (
                  <div className={`rounded-xl border p-6 ${style.box}`}>
                    <div className="flex items-start gap-3">
                      <Icon className={`h-5 w-5 mt-0.5 shrink-0 ${style.iconColor}`} aria-hidden="true" />
                      <div>
                        <p className="text-xs font-medium text-slate-600">Nhận định ban đầu</p>
                        <h2 className="mt-0.5 text-xl font-bold text-navy-900">{result.verdictLabel}</h2>
                        <p className="mt-2 text-sm leading-relaxed text-slate-700">
                          {result.verdictExplanation}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })()}

              {saveNote && <p className="text-xs text-slate-500">{saveNote}</p>}

              {/* Summary */}
              <div className="rounded-xl border border-slate-200 bg-white p-6">
                <h3 className="text-base font-bold text-navy-900">Tóm tắt nội dung</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-700">{result.summary}</p>
              </div>

              {/* 3 pillars: Source, Author/Date, Evidence */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-xl border border-slate-200 bg-white p-5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-bold text-navy-900">Nguồn thông tin</h3>
                    <span className={`text-xs font-semibold ${STATUS_LABEL[result.sourceAnalysis.status].color}`}>
                      {STATUS_LABEL[result.sourceAnalysis.status].text}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {result.sourceAnalysis.assessment}
                  </p>
                  {result.sourceAnalysis.tips.length > 0 && (
                    <ul className="mt-3 list-disc pl-4 space-y-1 text-xs text-slate-600">
                      {result.sourceAnalysis.tips.map((tip) => (
                        <li key={tip}>{tip}</li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="rounded-xl border border-slate-200 bg-white p-5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-bold text-navy-900">Tác giả & thời gian</h3>
                    <span className={`text-xs font-semibold ${STATUS_LABEL[result.authorAndTime.status].color}`}>
                      {STATUS_LABEL[result.authorAndTime.status].text}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {result.authorAndTime.assessment}
                  </p>
                  {result.authorAndTime.tips.length > 0 && (
                    <ul className="mt-3 list-disc pl-4 space-y-1 text-xs text-slate-600">
                      {result.authorAndTime.tips.map((tip) => (
                        <li key={tip}>{tip}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-base font-bold text-navy-900">Bằng chứng được cung cấp</h3>
                  <span className={`text-xs font-semibold ${STRENGTH_LABEL[result.evidenceReview.strength].color}`}>
                    {STRENGTH_LABEL[result.evidenceReview.strength].text}
                  </span>
                </div>
                <p className="mt-2 text-sm text-slate-700 leading-relaxed">
                  {result.evidenceReview.assessment}
                </p>
                {result.evidenceReview.citedClaims.length > 0 && (
                  <ul className="mt-3 list-disc pl-5 space-y-1 text-sm text-slate-600">
                    {result.evidenceReview.citedClaims.map((claim) => (
                      <li key={claim}>{claim}</li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Misleading Signs */}
              <div className="rounded-xl border border-slate-200 bg-white p-6">
                <h3 className="text-base font-bold text-navy-900">Dấu hiệu giật gân, gây hiểu lầm</h3>
                {result.misleadingSigns.length === 0 ? (
                  <p className="mt-2 text-sm text-slate-600">
                    Chưa phát hiện dấu hiệu giật gân hoặc thao túng cảm xúc rõ rệt trong đoạn văn bản này.
                  </p>
                ) : (
                  <div className="mt-4 divide-y divide-slate-100">
                    {result.misleadingSigns.map((item, idx) => (
                      <div key={`${item.sign}-${idx}`} className="py-3 first:pt-0 last:pb-0">
                        <div className="flex flex-wrap items-center gap-2 text-sm">
                          <span className="font-semibold text-navy-900">{item.sign}</span>
                          <span aria-hidden="true" className="text-slate-300">·</span>
                          <span
                            className={`text-xs font-medium ${
                              item.severity === 'high'
                                ? 'text-red-700'
                                : item.severity === 'medium'
                                ? 'text-amber-700'
                                : 'text-slate-600'
                            }`}
                          >
                            Mức độ {item.severity === 'high' ? 'cao' : item.severity === 'medium' ? 'trung bình' : 'thấp'}
                          </span>
                        </div>
                        {item.excerpt && (
                          <p className="mt-1 text-xs italic text-slate-500">“{item.excerpt}”</p>
                        )}
                        <p className="mt-1 text-sm text-slate-600 leading-relaxed">{item.explanation}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Claims to verify */}
              <div className="rounded-xl border border-slate-200 bg-white p-6">
                <h3 className="text-base font-bold text-navy-900">Những thông tin cần kiểm chứng thêm</h3>
                <div className="mt-4 space-y-4">
                  {result.claimsToVerify.map((c, idx) => (
                    <div key={`${c.claim}-${idx}`} className="border-t border-slate-100 pt-3 first:border-t-0 first:pt-0">
                      <p className="text-sm font-semibold text-navy-900">{c.claim}</p>
                      <p className="mt-1 text-sm text-slate-600">{c.howToVerify}</p>
                      <p className="mt-1 text-xs text-brand-700">Nguồn gợi ý: {c.suggestedSource}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Next Steps & Critical Questions */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                  <h3 className="text-sm font-bold text-navy-900">Câu hỏi phản biện gợi ý</h3>
                  <ul className="mt-3 list-disc pl-4 space-y-1.5 text-sm text-slate-700">
                    {result.criticalQuestions.map((q) => (
                      <li key={q}>{q}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                  <h3 className="text-sm font-bold text-navy-900">Hành động khuyến nghị</h3>
                  <ul className="mt-3 list-disc pl-4 space-y-1.5 text-sm text-slate-700">
                    {result.recommendedActions.map((a) => (
                      <li key={a}>{a}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <p className="text-xs text-slate-500 leading-relaxed border-t border-slate-200 pt-4">
                {result.confidenceNote}
              </p>
            </div>
          )}

          {/* History list */}
          {history.length > 0 && (
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <div className="flex items-center justify-between gap-2 mb-4">
                <h3 className="text-base font-bold text-navy-900">Lịch sử phân tích gần đây</h3>
                <span className="text-xs text-slate-500 tabular-nums">{history.length} bản ghi</span>
              </div>
              <div className="divide-y divide-slate-100">
                {history.slice(0, 6).map((item) => (
                  <div key={item.id} className="py-3 flex items-start justify-between gap-4">
                    <button
                      type="button"
                      onClick={() => setResult(item.analysisPayload)}
                      className="text-left flex-1 min-w-0 group"
                    >
                      <p className="text-sm font-medium text-navy-900 truncate group-hover:text-brand-700">
                        {item.contentPreview}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500 flex items-center gap-1.5">
                        <Clock className="h-3 w-3 shrink-0" aria-hidden="true" />
                        <span>{new Date(item.createdAtMs).toLocaleDateString('vi-VN')}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.verdictLabel}</span>
                      </p>
                    </button>
                    <button
                      type="button"
                      onClick={() => void handleDeleteHistory(item)}
                      aria-label="Xóa bản ghi"
                      className="p-1.5 text-slate-400 hover:text-red-700 transition-colors shrink-0"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
