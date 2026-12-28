import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { CheckCircle2, Download, LogIn } from 'lucide-react';
import { MediaImage } from '../components/MediaImage';
import { useAuth } from '../context/AuthContext';
import {
  KHKT_REFERENCE_SAMPLE,
  SURVEY_CHALLENGE_OPTIONS,
  SURVEY_HABIT_OPTIONS,
  SURVEY_PLATFORM_OPTIONS,
} from '../data/guideData';
import {
  fetchAllSurveyResponsesForAdmin,
  fetchOwnSurveyResponse,
  saveSurveyResponse,
} from '../lib/firebase';
import { loadLocalSurvey, saveLocalSurvey } from '../lib/localStore';
import { BLUEPRINT_LIMITS, type SavedSurveyResponse, type SurveyFormData } from '../types';

const KHKT_IMG = '/src/assets/images/khkt_research_lab_1798423118198.jpg';

const DEFAULT_FORM: SurveyFormData = {
  gradeLevel: '10',
  dailySocialHours: '1_to_3h',
  checkFrequency: 'sometimes',
  confidenceLevel: 3,
  encounteredFakeNews: 'yes',
  sharedBeforeChecking: 'once_twice',
  platforms: ['TikTok', 'Facebook'],
  habits: ['Kiểm tra nguồn/tác giả bài viết'],
  biggestChallenge: SURVEY_CHALLENGE_OPTIONS[0],
  suggestions: '',
};

const BAR_COLORS = ['#0b1f3a', '#1d4ed8', '#0284c7', '#475569', '#64748b'];

export function SurveyPage() {
  const { user, authReady, isAdmin, loginWithGoogle } = useAuth();
  const [form, setForm] = useState<SurveyFormData>(DEFAULT_FORM);
  const [existingId, setExistingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [savedNotice, setSavedNotice] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const [adminResponses, setAdminResponses] = useState<SavedSurveyResponse[]>([]);
  const [dataSourceMode, setDataSourceMode] = useState<'sample' | 'live'>('sample');

  useEffect(() => {
    if (!authReady) return;
    if (user) {
      fetchOwnSurveyResponse(user.uid)
        .then((own) => {
          if (own) {
            setExistingId(own.id);
            setForm({
              gradeLevel: own.gradeLevel,
              dailySocialHours: own.dailySocialHours,
              checkFrequency: own.checkFrequency,
              confidenceLevel: own.confidenceLevel,
              encounteredFakeNews: own.encounteredFakeNews,
              sharedBeforeChecking: own.sharedBeforeChecking,
              platforms: own.platforms,
              habits: own.habits,
              biggestChallenge: own.biggestChallenge,
              suggestions: own.suggestions,
            });
          }
        })
        .catch(() => {
          // Non-fatal
        });

      if (isAdmin) {
        fetchAllSurveyResponsesForAdmin()
          .then((all) => {
            setAdminResponses(all);
            if (all.length > 0) setDataSourceMode('live');
          })
          .catch(() => {
            // Keep sample view if permission check fails
          });
      }
    } else {
      const local = loadLocalSurvey();
      if (local) {
        setExistingId(local.id);
        setForm({
          gradeLevel: local.gradeLevel,
          dailySocialHours: local.dailySocialHours,
          checkFrequency: local.checkFrequency,
          confidenceLevel: local.confidenceLevel,
          encounteredFakeNews: local.encounteredFakeNews,
          sharedBeforeChecking: local.sharedBeforeChecking,
          platforms: local.platforms,
          habits: local.habits,
          biggestChallenge: local.biggestChallenge,
          suggestions: local.suggestions,
        });
      }
    }
  }, [user, authReady, isAdmin]);

  const toggleMulti = (field: 'platforms' | 'habits', value: string, max: number) => {
    setForm((prev) => {
      const current = prev[field];
      if (current.includes(value)) {
        return { ...prev, [field]: current.filter((v) => v !== value) };
      }
      if (current.length >= max) return prev;
      return { ...prev, [field]: [...current, value] };
    });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSavedNotice('');

    if (form.platforms.length === 0) {
      setErrorMsg('Vui lòng chọn ít nhất 1 nền tảng bạn thường gặp tin đáng ngờ.');
      return;
    }
    if (form.habits.length === 0) {
      setErrorMsg('Vui lòng chọn ít nhất 1 thói quen kiểm chứng hiện tại.');
      return;
    }

    setSaving(true);
    try {
      if (user) {
        const saved = await saveSurveyResponse(user.uid, form);
        setExistingId(saved.id);
        setSavedNotice('Đã lưu phiếu khảo sát vào cơ sở dữ liệu KHKT. Cảm ơn bạn đã tham gia!');
        if (isAdmin) {
          const all = await fetchAllSurveyResponsesForAdmin();
          setAdminResponses(all);
        }
      } else {
        const localItem: SavedSurveyResponse = {
          ...form,
          id: 'local_survey',
          ownerId: 'local',
          createdAtMs: Date.now(),
          updatedAtMs: Date.now(),
          storage: 'local',
        };
        saveLocalSurvey(localItem);
        setExistingId(localItem.id);
        setSavedNotice('Đã lưu tạm phiếu khảo sát trên trình duyệt. Hãy đăng nhập Google để gửi vào bộ dữ liệu nghiên cứu chính thức.');
      }
    } catch {
      setErrorMsg('Không thể gửi phiếu khảo sát lúc này. Vui lòng thử lại.');
    } finally {
      setSaving(false);
    }
  };

  const liveAggregate = useMemo(() => {
    const n = adminResponses.length;
    if (n === 0) return null;

    const gradeMap = { '10': 0, '11': 0, '12': 0 };
    const freqMap = { always: 0, often: 0, sometimes: 0, rarely: 0, never: 0 };
    const encMap = { yes: 0, unsure: 0, no: 0 };
    const chalMap: Record<string, number> = {};
    let confSum = 0;

    for (const r of adminResponses) {
      gradeMap[r.gradeLevel] += 1;
      freqMap[r.checkFrequency] += 1;
      encMap[r.encounteredFakeNews] += 1;
      chalMap[r.biggestChallenge] = (chalMap[r.biggestChallenge] || 0) + 1;
      confSum += r.confidenceLevel;
    }

    return {
      totalResponses: n,
      byGrade: [
        { label: 'Khối 10', count: gradeMap['10'] },
        { label: 'Khối 11', count: gradeMap['11'] },
        { label: 'Khối 12', count: gradeMap['12'] },
      ],
      byFrequency: [
        { label: 'Luôn luôn', count: freqMap.always },
        { label: 'Thường xuyên', count: freqMap.often },
        { label: 'Thỉnh thoảng', count: freqMap.sometimes },
        { label: 'Hiếm khi', count: freqMap.rarely },
        { label: 'Chưa bao giờ', count: freqMap.never },
      ],
      byEncounter: [
        { label: 'Đã từng gặp', count: encMap.yes },
        { label: 'Không chắc chắn', count: encMap.unsure },
        { label: 'Chưa từng gặp', count: encMap.no },
      ],
      byChallenge: Object.entries(chalMap)
        .map(([label, count]) => ({ label, count }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 5),
      avgConfidence: Number((confSum / n).toFixed(1)),
    };
  }, [adminResponses]);

  const activeStats =
    dataSourceMode === 'live' && liveAggregate ? liveAggregate : KHKT_REFERENCE_SAMPLE;

  const exportCsv = () => {
    const rows =
      dataSourceMode === 'live' && adminResponses.length > 0
        ? [
            [
              'Khối lớp',
              'Thời gian MXH/ngày',
              'Tần suất kiểm chứng',
              'Mức tự tin (1-5)',
              'Từng gặp tin giả',
              'Chia sẻ trước kiểm chứng',
              'Nền tảng',
              'Thói quen',
              'Khó khăn lớn nhất',
              'Đề xuất',
            ],
            ...adminResponses.map((r) => [
              r.gradeLevel,
              r.dailySocialHours,
              r.checkFrequency,
              String(r.confidenceLevel),
              r.encounteredFakeNews,
              r.sharedBeforeChecking,
              r.platforms.join('; '),
              r.habits.join('; '),
              r.biggestChallenge,
              r.suggestions.replace(/\n/g, ' '),
            ]),
          ]
        : [
            ['Nhóm thống kê', 'Số phiếu (mẫu tham khảo n=120)'],
            ...KHKT_REFERENCE_SAMPLE.byGrade.map((x) => [x.label, String(x.count)]),
            ...KHKT_REFERENCE_SAMPLE.byFrequency.map((x) => [`Tần suất - ${x.label}`, String(x.count)]),
            ...KHKT_REFERENCE_SAMPLE.byChallenge.map((x) => [`Khó khăn - ${x.label}`, String(x.count)]),
          ];

    const csvContent =
      '\uFEFF' +
      rows.map((cols) => cols.map((c) => `"${c.replace(/"/g, '""')}"`).join(',')).join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download =
      dataSourceMode === 'live' && adminResponses.length > 0
        ? 'thinksmart_khkt_thuc_te.csv'
        : 'thinksmart_khkt_mau_tham_khao.csv';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      {/* Header split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch border-b border-slate-200 pb-10">
        <div className="lg:col-span-7 flex flex-col justify-center">
          <p className="text-sm font-semibold text-brand-700">Phục vụ nghiên cứu Khoa học Kỹ thuật</p>
          <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-navy-900">
            Khảo sát nhận thức học sinh THPT về tin giả
          </h1>
          <p className="mt-3 text-base text-slate-600 leading-relaxed max-w-2xl">
            Phiếu khảo sát ẩn danh giúp thu thập số liệu về thói quen tiếp nhận, kiểm chứng thông tin
            và khó khăn thực tế của học sinh THPT khi sử dụng mạng xã hội.
          </p>
        </div>
        <div className="lg:col-span-5">
          <div className="h-full min-h-[220px] overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
            <MediaImage
              src={KHKT_IMG}
              alt="Bàn nghiên cứu khoa học kỹ thuật học sinh THPT với phiếu khảo sát và biểu đồ"
              fallbackTitle="Khảo sát nghiên cứu KHKT"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* Form + Summary */}
      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Survey Form */}
        <section className="lg:col-span-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
            <div>
              <h2 className="text-xl font-bold text-navy-900">
                {existingId ? 'Cập nhật phiếu khảo sát của bạn' : 'Điền phiếu khảo sát'}
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                {user
                  ? 'Không lưu họ tên hay email trong bảng tổng hợp nghiên cứu.'
                  : 'Đăng nhập Google để gửi phiếu chính thức vào cơ sở dữ liệu.'}
              </p>
            </div>
            {!user && (
              <button
                type="button"
                onClick={() => void loginWithGoogle()}
                className="inline-flex items-center gap-1.5 rounded-lg border border-brand-700 px-3 py-1.5 text-xs font-semibold text-brand-700 hover:bg-blue-50 shrink-0"
              >
                <LogIn className="h-3.5 w-3.5" aria-hidden="true" />
                Đăng nhập
              </button>
            )}
          </div>

          <form onSubmit={handleSubmit} className="mt-6 space-y-5 text-sm">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="s-grade" className="block font-medium text-slate-700">
                  1. Bạn đang học khối nào?
                </label>
                <select
                  id="s-grade"
                  value={form.gradeLevel}
                  onChange={(e) => setForm({ ...form, gradeLevel: e.target.value as SurveyFormData['gradeLevel'] })}
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 focus:border-brand-700 focus:outline-none"
                >
                  <option value="10">Khối 10</option>
                  <option value="11">Khối 11</option>
                  <option value="12">Khối 12</option>
                </select>
              </div>
              <div>
                <label htmlFor="s-hours" className="block font-medium text-slate-700">
                  2. Thời gian dùng MXH / ngày
                </label>
                <select
                  id="s-hours"
                  value={form.dailySocialHours}
                  onChange={(e) =>
                    setForm({ ...form, dailySocialHours: e.target.value as SurveyFormData['dailySocialHours'] })
                  }
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 focus:border-brand-700 focus:outline-none"
                >
                  <option value="under_1h">Dưới 1 giờ</option>
                  <option value="1_to_3h">Từ 1 đến 3 giờ</option>
                  <option value="3_to_5h">Từ 3 đến 5 giờ</option>
                  <option value="over_5h">Trên 5 giờ</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="s-freq" className="block font-medium text-slate-700">
                3. Bạn kiểm chứng nguồn tin trước khi tin hoặc chia sẻ thường xuyên đến mức nào?
              </label>
              <select
                id="s-freq"
                value={form.checkFrequency}
                onChange={(e) =>
                  setForm({ ...form, checkFrequency: e.target.value as SurveyFormData['checkFrequency'] })
                }
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 focus:border-brand-700 focus:outline-none"
              >
                <option value="always">Luôn luôn</option>
                <option value="often">Thường xuyên</option>
                <option value="sometimes">Thỉnh thoảng</option>
                <option value="rarely">Hiếm khi</option>
                <option value="never">Chưa bao giờ</option>
              </select>
            </div>

            <div>
              <label htmlFor="s-conf" className="block font-medium text-slate-700">
                4. Mức độ tự tin phân biệt tin thật và tin giả: <span className="font-mono text-brand-700">{form.confidenceLevel}/5</span>
              </label>
              <input
                id="s-conf"
                type="range"
                min={1}
                max={5}
                step={1}
                value={form.confidenceLevel}
                onChange={(e) => setForm({ ...form, confidenceLevel: Number(e.target.value) })}
                className="mt-2 w-full accent-brand-700"
              />
              <div className="flex justify-between text-xs text-slate-500">
                <span>1 (Rất thiếu tự tin)</span>
                <span>5 (Rất tự tin)</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="s-enc" className="block font-medium text-slate-700">
                  5. Từng gặp tin giả chưa?
                </label>
                <select
                  id="s-enc"
                  value={form.encounteredFakeNews}
                  onChange={(e) =>
                    setForm({ ...form, encounteredFakeNews: e.target.value as SurveyFormData['encounteredFakeNews'] })
                  }
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 focus:border-brand-700 focus:outline-none"
                >
                  <option value="yes">Đã từng gặp</option>
                  <option value="unsure">Không chắc chắn</option>
                  <option value="no">Chưa từng gặp</option>
                </select>
              </div>
              <div>
                <label htmlFor="s-shared" className="block font-medium text-slate-700">
                  6. Từng chia sẻ nhầm trước khi kiểm tra?
                </label>
                <select
                  id="s-shared"
                  value={form.sharedBeforeChecking}
                  onChange={(e) =>
                    setForm({ ...form, sharedBeforeChecking: e.target.value as SurveyFormData['sharedBeforeChecking'] })
                  }
                  className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 focus:border-brand-700 focus:outline-none"
                >
                  <option value="never">Chưa bao giờ</option>
                  <option value="once_twice">1–2 lần</option>
                  <option value="sometimes">Thỉnh thoảng</option>
                  <option value="frequently">Khá nhiều lần</option>
                </select>
              </div>
            </div>

            <div>
              <p className="font-medium text-slate-700 mb-2">7. Nền tảng bạn hay gặp tin đáng ngờ (chọn nhiều)</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {SURVEY_PLATFORM_OPTIONS.map((p) => {
                  const active = form.platforms.includes(p);
                  return (
                    <button
                      key={p}
                      type="button"
                      onClick={() => toggleMulti('platforms', p, BLUEPRINT_LIMITS.PLATFORMS_MAX)}
                      className={`rounded-lg border px-3 py-2 text-left text-xs font-medium transition-colors ${
                        active
                          ? 'border-brand-700 bg-blue-50 text-brand-900'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      {p}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="font-medium text-slate-700 mb-2">8. Thói quen kiểm chứng hiện tại (chọn nhiều)</p>
              <div className="space-y-2">
                {SURVEY_HABIT_OPTIONS.map((h) => {
                  const active = form.habits.includes(h);
                  return (
                    <button
                      key={h}
                      type="button"
                      onClick={() => toggleMulti('habits', h, BLUEPRINT_LIMITS.HABITS_MAX)}
                      className={`w-full rounded-lg border px-3 py-2 text-left text-xs font-medium transition-colors ${
                        active
                          ? 'border-brand-700 bg-blue-50 text-brand-900'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      {h}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label htmlFor="s-chal" className="block font-medium text-slate-700">
                9. Khó khăn lớn nhất của bạn khi kiểm chứng thông tin
              </label>
              <select
                id="s-chal"
                value={form.biggestChallenge}
                onChange={(e) => setForm({ ...form, biggestChallenge: e.target.value })}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 focus:border-brand-700 focus:outline-none"
              >
                {SURVEY_CHALLENGE_OPTIONS.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="s-sug" className="block font-medium text-slate-700">
                10. Đề xuất thêm cho ThinkSmart hoặc nhà trường (tùy chọn)
              </label>
              <textarea
                id="s-sug"
                rows={3}
                maxLength={BLUEPRINT_LIMITS.SUGGESTIONS_MAX}
                value={form.suggestions}
                onChange={(e) => setForm({ ...form, suggestions: e.target.value })}
                placeholder="Ý kiến đóng góp của bạn..."
                className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2.5 focus:border-brand-700 focus:outline-none"
              />
            </div>

            {errorMsg && <p className="text-sm text-red-700">{errorMsg}</p>}
            {savedNotice && (
              <div className="flex items-start gap-2 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-900">
                <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-emerald-700" aria-hidden="true" />
                <span>{savedNotice}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={saving}
              className="w-full rounded-lg bg-brand-700 px-5 py-3 text-sm font-semibold text-white hover:bg-brand-800 transition-colors disabled:opacity-60"
            >
              {saving ? 'Đang gửi phiếu...' : existingId ? 'Cập nhật phiếu khảo sát' : 'Gửi phiếu khảo sát'}
            </button>
          </form>
        </section>

        {/* Research Summary Charts */}
        <section className="lg:col-span-6 space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-4">
              <div>
                <h2 className="text-lg font-bold text-navy-900">Tổng hợp kết quả khảo sát</h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  {dataSourceMode === 'live' && liveAggregate
                    ? `Dữ liệu thực tế từ Firestore (n = ${liveAggregate.totalResponses} phiếu)`
                    : 'Dữ liệu mẫu tham khảo phục vụ trình bày báo cáo KHKT (n = 120 phiếu)'}
                </p>
              </div>
              <button
                type="button"
                onClick={exportCsv}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-navy-900 hover:bg-slate-50"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                Xuất CSV
              </button>
            </div>

            {isAdmin && liveAggregate && (
              <div className="mt-4 flex items-center gap-1 rounded-lg bg-slate-100 p-1 w-fit">
                <button
                  type="button"
                  onClick={() => setDataSourceMode('live')}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold ${
                    dataSourceMode === 'live' ? 'bg-white text-navy-900 shadow-sm' : 'text-slate-600'
                  }`}
                >
                  Dữ liệu thật ({liveAggregate.totalResponses})
                </button>
                <button
                  type="button"
                  onClick={() => setDataSourceMode('sample')}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold ${
                    dataSourceMode === 'sample' ? 'bg-white text-navy-900 shadow-sm' : 'text-slate-600'
                  }`}
                >
                  Mẫu tham khảo (120)
                </button>
              </div>
            )}

            <div className="mt-5 grid grid-cols-2 gap-4">
              <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
                <p className="text-xs text-slate-500">Tổng số phiếu</p>
                <p className="mt-1 font-mono text-2xl font-semibold text-navy-900 tabular-nums">
                  {activeStats.totalResponses}
                </p>
              </div>
              <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
                <p className="text-xs text-slate-500">Điểm tự tin trung bình</p>
                <p className="mt-1 font-mono text-2xl font-semibold text-brand-700 tabular-nums">
                  {activeStats.avgConfidence}/5
                </p>
              </div>
            </div>

            <div className="mt-6">
              <h3 className="text-sm font-bold text-navy-900">Tần suất kiểm chứng nguồn tin trước khi chia sẻ</h3>
              <div className="mt-3 h-56 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={activeStats.byFrequency} margin={{ top: 10, right: 12, left: -16, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="label" tick={{ fontSize: 11, fill: '#475569' }} />
                    <YAxis tick={{ fontSize: 11, fill: '#475569' }} />
                    <Tooltip formatter={(v: unknown) => [`${String(v)} phiếu`, 'Số học sinh']} />
                    <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                      {activeStats.byFrequency.map((entry, idx) => (
                        <Cell key={entry.label} fill={BAR_COLORS[idx % BAR_COLORS.length]} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="mt-6 pt-5 border-t border-slate-100">
              <h3 className="text-sm font-bold text-navy-900">Khó khăn lớn nhất học sinh gặp phải</h3>
              <div className="mt-3 space-y-3">
                {activeStats.byChallenge.map((c) => {
                  const pct =
                    activeStats.totalResponses > 0
                      ? Math.round((c.count / activeStats.totalResponses) * 100)
                      : 0;
                  return (
                    <div key={c.label}>
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="text-slate-700">{c.label}</span>
                        <span className="font-mono text-navy-900 tabular-nums shrink-0">
                          {c.count} ({pct}%)
                        </span>
                      </div>
                      <div className="mt-1 h-2 rounded-full bg-slate-100 overflow-hidden">
                        <div className="h-full bg-brand-700" style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 text-xs text-slate-600 leading-relaxed">
            Ghi chú nghiên cứu: Quản trị viên đề tài KHKT khi đăng nhập đúng tài khoản chủ dự án sẽ
            xem được toàn bộ phiếu thực tế thu thập trên Firestore và xuất trực tiếp file CSV chuẩn
            UTF-8 (mở trực tiếp bằng Microsoft Excel không lỗi font tiếng Việt).
          </div>
        </section>
      </div>
    </div>
  );
}
