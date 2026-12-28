import { useEffect, useMemo, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { ArrowRight, LogIn, Trash2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { fetchNewsCheckAttempts, fetchQuizAttempts, removeQuizAttempt } from '../lib/firebase';
import { deleteLocalQuizAttempt, loadLocalNewsAttempts, loadLocalQuizAttempts } from '../lib/localStore';
import {
  type PageRoute,
  type QuestionTopic,
  type SavedNewsCheckAttempt,
  type SavedQuizAttempt,
} from '../types';

interface ProgressPageProps {
  onNavigate: (page: PageRoute) => void;
  onPracticeTopic: (topic: QuestionTopic) => void;
}

export function ProgressPage({ onNavigate, onPracticeTopic }: ProgressPageProps) {
  const { user, authReady, loginWithGoogle } = useAuth();
  const [quizAttempts, setQuizAttempts] = useState<SavedQuizAttempt[]>([]);
  const [newsAttempts, setNewsAttempts] = useState<SavedNewsCheckAttempt[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (!authReady) return;
    setLoading(true);
    setErrorMsg('');

    if (user) {
      Promise.all([fetchQuizAttempts(user.uid), fetchNewsCheckAttempts(user.uid)])
        .then(([qList, nList]) => {
          setQuizAttempts(qList);
          setNewsAttempts(nList);
        })
        .catch(() => {
          setErrorMsg('Không thể tải dữ liệu tiến bộ từ cơ sở dữ liệu lúc này.');
        })
        .finally(() => setLoading(false));
    } else {
      setQuizAttempts(loadLocalQuizAttempts());
      setNewsAttempts(loadLocalNewsAttempts());
      setLoading(false);
    }
  }, [user, authReady]);

  const metrics = useMemo(() => {
    const totalQuizzes = quizAttempts.length;
    const avgScore =
      totalQuizzes > 0
        ? Math.round(quizAttempts.reduce((acc, a) => acc + a.percentage, 0) / totalQuizzes)
        : 0;
    const bestScore =
      totalQuizzes > 0 ? Math.max(...quizAttempts.map((a) => a.percentage)) : 0;
    const newsCorrect = newsAttempts.filter((a) => a.isCorrect).length;
    const newsRate =
      newsAttempts.length > 0 ? Math.round((newsCorrect / newsAttempts.length) * 100) : 0;

    return { totalQuizzes, avgScore, bestScore, newsTotal: newsAttempts.length, newsRate };
  }, [quizAttempts, newsAttempts]);

  const trendData = useMemo(() => {
    return [...quizAttempts]
      .reverse()
      .slice(-10)
      .map((a, idx) => ({
        name: `Lần ${idx + 1}`,
        score: a.percentage,
        date: new Date(a.createdAtMs).toLocaleDateString('vi-VN'),
      }));
  }, [quizAttempts]);

  const topicChartData = useMemo(() => {
    const totals: Record<string, { correct: number; total: number }> = {};
    for (const attempt of quizAttempts) {
      for (const [topic, stat] of Object.entries(attempt.topicBreakdown || {})) {
        if (!totals[topic]) totals[topic] = { correct: 0, total: 0 };
        totals[topic].correct += Number(stat.correct) || 0;
        totals[topic].total += Number(stat.total) || 0;
      }
    }
    return Object.entries(totals).map(([topic, stat]) => ({
      topic,
      accuracy: stat.total > 0 ? Math.round((stat.correct / stat.total) * 100) : 0,
      count: stat.total,
    }));
  }, [quizAttempts]);

  const weakestTopic = useMemo(() => {
    if (topicChartData.length === 0) return null;
    return [...topicChartData].sort((a, b) => a.accuracy - b.accuracy)[0];
  }, [topicChartData]);

  const handleDelete = async (attempt: SavedQuizAttempt) => {
    try {
      if (user && attempt.storage === 'cloud') {
        await removeQuizAttempt(attempt.id);
        setQuizAttempts((prev) => prev.filter((x) => x.id !== attempt.id));
      } else {
        setQuizAttempts(deleteLocalQuizAttempt(attempt.id));
      }
    } catch {
      setErrorMsg('Không thể xóa bài luyện này lúc này.');
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 border-b border-slate-200 pb-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-brand-700">Theo dõi học tập cá nhân</p>
          <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-navy-900">
            Thống kê điểm số và tiến bộ
          </h1>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            {user
              ? 'Dữ liệu được đồng bộ an toàn từ tài khoản Google của bạn trên cơ sở dữ liệu Firestore.'
              : 'Đang hiển thị kết quả lưu tạm trên trình duyệt này. Đăng nhập Google để lưu lâu dài trên mọi thiết bị.'}
          </p>
        </div>

        {!user && (
          <button
            type="button"
            onClick={() => void loginWithGoogle()}
            className="inline-flex items-center gap-2 rounded-lg bg-brand-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-800 shrink-0"
          >
            <LogIn className="h-4 w-4" aria-hidden="true" />
            Đăng nhập đồng bộ dữ liệu
          </button>
        )}
      </div>

      {errorMsg && (
        <p className="mt-6 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
          {errorMsg}
        </p>
      )}

      {/* 4 KPI Summary */}
      <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">Số bài luyện đã làm</p>
          <p className="mt-2 font-mono text-3xl font-semibold text-navy-900 tabular-nums">
            {metrics.totalQuizzes}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">Điểm trung bình</p>
          <p className="mt-2 font-mono text-3xl font-semibold text-brand-700 tabular-nums">
            {metrics.avgScore}%
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">Điểm cao nhất</p>
          <p className="mt-2 font-mono text-3xl font-semibold text-emerald-700 tabular-nums">
            {metrics.bestScore}%
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-medium text-slate-500">Phân loại tin chính xác</p>
          <p className="mt-2 font-mono text-3xl font-semibold text-navy-900 tabular-nums">
            {metrics.newsRate}%
          </p>
          <p className="mt-0.5 text-xs text-slate-500 tabular-nums">
            Trên {metrics.newsTotal} lượt kiểm tra
          </p>
        </div>
      </div>

      {loading ? (
        <div className="mt-10 rounded-xl border border-slate-200 bg-slate-50 p-10 text-center text-sm text-slate-600">
          Đang tải thống kê học tập...
        </div>
      ) : quizAttempts.length === 0 ? (
        <div className="mt-10 rounded-2xl border border-slate-200 bg-slate-50 p-10 text-center">
          <h2 className="text-lg font-bold text-navy-900">Chưa có bài luyện tập nào được lưu</h2>
          <p className="mt-2 text-sm text-slate-600 max-w-md mx-auto">
            Hãy hoàn thành bài luyện đầu tiên ở mục Luyện tập (25 câu hỏi) để biểu đồ điểm số và phân tích kỹ năng xuất hiện tại đây.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('practice')}
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-brand-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-800"
          >
            Làm bài luyện tập ngay
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      ) : (
        <>
          {/* Charts */}
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <h2 className="text-base font-bold text-navy-900">Tiến bộ điểm số theo thời gian</h2>
              <p className="text-xs text-slate-500 mt-1">Tỷ lệ trả lời đúng (%) của tối đa 10 lần làm gần nhất</p>
              <div className="mt-5 h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={trendData} margin={{ top: 10, right: 16, left: -12, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#475569' }} />
                    <YAxis domain={[0, 100]} tick={{ fontSize: 12, fill: '#475569' }} />
                    <Tooltip
                      formatter={(val: unknown) => [`${String(val)}%`, 'Điểm số']}
                      labelFormatter={(label) => String(label)}
                    />
                    <Line
                      type="monotone"
                      dataKey="score"
                      stroke="#1d4ed8"
                      strokeWidth={2.5}
                      dot={{ r: 4, fill: '#0b1f3a' }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <h2 className="text-base font-bold text-navy-900">Độ chính xác theo chủ đề</h2>
              <p className="text-xs text-slate-500 mt-1">Tổng hợp từ tất cả các bài luyện tập đã lưu</p>
              <div className="mt-5 h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={topicChartData} layout="vertical" margin={{ top: 5, right: 18, left: 10, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 12, fill: '#475569' }} />
                    <YAxis type="category" dataKey="topic" width={130} tick={{ fontSize: 11, fill: '#334155' }} />
                    <Tooltip formatter={(val: unknown) => [`${String(val)}%`, 'Chính xác']} />
                    <Bar dataKey="accuracy" fill="#0b1f3a" radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Personalized Recommendation */}
          {weakestTopic && (
            <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-brand-700">Gợi ý ôn tập tiếp theo</p>
                <p className="mt-1 text-base font-bold text-navy-900">
                  Nên củng cố thêm chủ đề “{weakestTopic.topic}” ({weakestTopic.accuracy}% chính xác)
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  Luyện tập lại riêng chủ đề này giúp cải thiện nhanh khả năng nhận diện tin sai lệch.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onPracticeTopic(weakestTopic.topic as QuestionTopic)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-brand-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-800 shrink-0"
              >
                Luyện chủ đề này
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          )}

          {/* History Table */}
          <div className="mt-8 rounded-xl border border-slate-200 bg-white overflow-hidden">
            <div className="px-6 py-4 border-b border-slate-200">
              <h2 className="text-base font-bold text-navy-900">Lịch sử bài luyện tập</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-slate-50 text-xs font-semibold text-slate-600">
                  <tr>
                    <th className="px-6 py-3">Ngày làm</th>
                    <th className="px-6 py-3">Chế độ / Chủ đề</th>
                    <th className="px-6 py-3">Kết quả</th>
                    <th className="px-6 py-3">Thời gian</th>
                    <th className="px-6 py-3">Lưu trữ</th>
                    <th className="px-6 py-3 text-right">Thao tác</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {quizAttempts.map((a) => (
                    <tr key={a.id} className="hover:bg-slate-50/70">
                      <td className="px-6 py-3.5 text-slate-600 tabular-nums whitespace-nowrap">
                        {new Date(a.createdAtMs).toLocaleDateString('vi-VN')}
                      </td>
                      <td className="px-6 py-3.5 font-medium text-navy-900">{a.topic}</td>
                      <td className="px-6 py-3.5 font-mono tabular-nums text-navy-900">
                        {a.score}/{a.totalQuestions} ({a.percentage}%)
                      </td>
                      <td className="px-6 py-3.5 font-mono tabular-nums text-slate-600">
                        {Math.floor(a.durationSeconds / 60)}p {a.durationSeconds % 60}s
                      </td>
                      <td className="px-6 py-3.5 text-xs text-slate-500">
                        {a.storage === 'cloud' ? 'Đám mây' : 'Trình duyệt'}
                      </td>
                      <td className="px-6 py-3.5 text-right">
                        <button
                          type="button"
                          onClick={() => void handleDelete(a)}
                          aria-label="Xóa kết quả"
                          className="p-1.5 text-slate-400 hover:text-red-700 transition-colors"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
