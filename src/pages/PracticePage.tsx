import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, RotateCcw, XCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { QUESTION_TOPICS, QUIZ_QUESTIONS } from '../data/questions';
import { createQuizAttempt } from '../lib/firebase';
import { saveLocalQuizAttempt } from '../lib/localStore';
import {
  type PageRoute,
  type QuestionTopic,
  type QuizQuestion,
  type SavedQuizAttempt,
  type TopicStat,
} from '../types';

interface PracticePageProps {
  initialTopic?: QuestionTopic | null;
  onClearInitialTopic: () => void;
  onNavigate: (page: PageRoute) => void;
}

type QuizMode = 'quick' | 'full' | 'topic';

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function PracticePage({ initialTopic, onClearInitialTopic, onNavigate }: PracticePageProps) {
  const { user } = useAuth();
  const [phase, setPhase] = useState<'setup' | 'playing' | 'result'>('setup');
  const [mode, setMode] = useState<QuizMode>('quick');
  const [selectedTopic, setSelectedTopic] = useState<QuestionTopic>(QUESTION_TOPICS[0]);
  const [instantFeedback, setInstantFeedback] = useState(true);

  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [startedAt, setStartedAt] = useState<number>(0);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState('');

  useEffect(() => {
    if (initialTopic) {
      setMode('topic');
      setSelectedTopic(initialTopic);
      onClearInitialTopic();
    }
  }, [initialTopic, onClearInitialTopic]);

  useEffect(() => {
    if (phase !== 'playing') return;
    const timer = window.setInterval(() => {
      setElapsedSec(Math.floor((Date.now() - startedAt) / 1000));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase, startedAt]);

  const startQuiz = (chosenMode: QuizMode, topicOverride?: QuestionTopic) => {
    let pool: QuizQuestion[] = [];
    if (chosenMode === 'full') {
      pool = shuffle(QUIZ_QUESTIONS);
    } else if (chosenMode === 'topic') {
      const targetTopic = topicOverride || selectedTopic;
      pool = shuffle(QUIZ_QUESTIONS.filter((q) => q.topic === targetTopic));
    } else {
      pool = shuffle(QUIZ_QUESTIONS).slice(0, 10);
    }
    setMode(chosenMode);
    setQuestions(pool);
    setCurrentIdx(0);
    setAnswers({});
    setStartedAt(Date.now());
    setElapsedSec(0);
    setSaveMessage('');
    setPhase('playing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentQuestion = questions[currentIdx];
  const answeredCount = Object.keys(answers).length;

  const summary = useMemo(() => {
    let score = 0;
    const breakdown: Record<string, TopicStat> = {};
    for (const q of questions) {
      if (!breakdown[q.topic]) breakdown[q.topic] = { correct: 0, total: 0 };
      breakdown[q.topic].total += 1;
      if (answers[q.id] === q.correctIndex) {
        score += 1;
        breakdown[q.topic].correct += 1;
      }
    }
    const total = questions.length || 1;
    const percentage = Math.round((score / total) * 100);
    return { score, total: questions.length, percentage, breakdown };
  }, [questions, answers]);

  const finishQuiz = async () => {
    const durationSeconds = Math.max(1, Math.floor((Date.now() - startedAt) / 1000));
    setElapsedSec(durationSeconds);
    setPhase('result');
    setSaving(true);
    setSaveMessage('');
    window.scrollTo({ top: 0, behavior: 'smooth' });

    const topicLabel =
      mode === 'full' ? 'Đề đầy đủ 25 câu' : mode === 'quick' ? 'Đề nhanh 10 câu' : selectedTopic;

    try {
      if (user) {
        await createQuizAttempt(user.uid, {
          mode,
          topic: topicLabel,
          score: summary.score,
          totalQuestions: summary.total,
          percentage: summary.percentage,
          durationSeconds,
          topicBreakdown: summary.breakdown,
        });
        setSaveMessage('Đã lưu kết quả luyện tập vào tài khoản của bạn.');
      } else {
        const localAttempt: SavedQuizAttempt = {
          id: `local_quiz_${Date.now()}`,
          ownerId: 'local',
          mode,
          topic: topicLabel,
          score: summary.score,
          totalQuestions: summary.total,
          percentage: summary.percentage,
          durationSeconds,
          topicBreakdown: summary.breakdown,
          createdAtMs: Date.now(),
          storage: 'local',
        };
        saveLocalQuizAttempt(localAttempt);
        setSaveMessage('Đã lưu tạm trên trình duyệt. Đăng nhập Google để đồng bộ sang trang Tiến bộ.');
      }
    } catch {
      setSaveMessage('Không thể lưu kết quả vào cơ sở dữ liệu lúc này.');
    } finally {
      setSaving(false);
    }
  };

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  if (phase === 'setup') {
    return (
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="border-b border-slate-200 pb-8">
          <p className="text-sm font-semibold text-brand-700">Ngân hàng 25 câu hỏi</p>
          <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-navy-900">
            Luyện tập tư duy phản biện
          </h1>
          <p className="mt-3 text-base text-slate-600 leading-relaxed max-w-2xl">
            Kiểm tra phản xạ nhận diện tin giả, nguồn uy tín, ngụy biện cảm xúc, bằng chứng thống kê
            và đạo đức số. Mỗi câu đều có giải thích chi tiết.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-xl border border-slate-200 bg-white p-6 flex flex-col">
            <p className="font-mono text-xs text-brand-700 tabular-nums">10 câu · ~5 phút</p>
            <h2 className="mt-2 text-lg font-bold text-navy-900">Luyện tập nhanh</h2>
            <p className="mt-2 text-sm text-slate-600 flex-1 leading-relaxed">
              Chọn ngẫu nhiên 10 câu hỏi từ toàn bộ ngân hàng để ôn tập nhẹ mỗi ngày.
            </p>
            <button
              type="button"
              onClick={() => startQuiz('quick')}
              className="mt-6 w-full rounded-lg bg-brand-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-800 transition-colors"
            >
              Bắt đầu đề nhanh
            </button>
          </div>

          <div className="rounded-xl border border-navy-900 bg-navy-900 text-white p-6 flex flex-col">
            <p className="font-mono text-xs text-blue-300 tabular-nums">25 câu · Đầy đủ</p>
            <h2 className="mt-2 text-lg font-bold text-white">Bài kiểm tra toàn diện</h2>
            <p className="mt-2 text-sm text-slate-300 flex-1 leading-relaxed">
              Làm trọn bộ 25 câu thuộc cả 5 chủ đề để đo chính xác năng lực phản biện hiện tại.
            </p>
            <button
              type="button"
              onClick={() => startQuiz('full')}
              className="mt-6 w-full rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-navy-900 hover:bg-blue-50 transition-colors"
            >
              Làm đủ 25 câu
            </button>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6 flex flex-col">
            <p className="font-mono text-xs text-brand-700 tabular-nums">4–6 câu / chủ đề</p>
            <h2 className="mt-2 text-lg font-bold text-navy-900">Luyện theo chủ đề</h2>
            <label htmlFor="topic-select" className="sr-only">
              Chọn chủ đề luyện tập
            </label>
            <select
              id="topic-select"
              value={selectedTopic}
              onChange={(e) => setSelectedTopic(e.target.value as QuestionTopic)}
              className="mt-3 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-brand-700 focus:outline-none focus:ring-2 focus:ring-blue-100"
            >
              {QUESTION_TOPICS.map((t) => (
                <option key={t} value={t}>
                  {t} ({QUIZ_QUESTIONS.filter((q) => q.topic === t).length} câu)
                </option>
              ))}
            </select>
            <div className="flex-1" />
            <button
              type="button"
              onClick={() => startQuiz('topic', selectedTopic)}
              className="mt-6 w-full rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-navy-900 hover:bg-slate-50 transition-colors"
            >
              Luyện chủ đề này
            </button>
          </div>
        </div>

        <div className="mt-8 flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-5 py-4">
          <input
            id="instant-feedback-toggle"
            type="checkbox"
            checked={instantFeedback}
            onChange={(e) => setInstantFeedback(e.target.checked)}
            className="h-4 w-4 rounded border-slate-300 text-brand-700 focus:ring-brand-700"
          />
          <label htmlFor="instant-feedback-toggle" className="text-sm text-slate-700 cursor-pointer">
            Hiển thị đáp án và lời giải ngay sau khi chọn mỗi câu
          </label>
        </div>
      </div>
    );
  }

  if (phase === 'playing' && currentQuestion) {
    const selectedOpt = answers[currentQuestion.id];
    const hasAnswered = selectedOpt !== undefined;
    const progressPct = Math.round(((currentIdx + 1) / questions.length) * 100);

    return (
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-10">
        {/* Header bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 text-sm">
          <button
            type="button"
            onClick={() => setPhase('setup')}
            className="inline-flex items-center gap-1.5 text-slate-600 hover:text-navy-900 font-medium"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Đổi chế độ
          </button>
          <div className="flex items-center gap-4 text-slate-700 font-mono text-xs tabular-nums">
            <span>
              Câu {currentIdx + 1}/{questions.length}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {formatTime(elapsedSec)}
            </span>
          </div>
        </div>

        <div className="mt-3 h-2 w-full rounded-full bg-slate-100 overflow-hidden">
          <div
            className="h-full bg-brand-700 transition-all duration-200"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {/* Question card */}
        <article className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <span className="font-semibold text-brand-700">{currentQuestion.topic}</span>
            <span aria-hidden="true">·</span>
            <span>Mức độ: {currentQuestion.difficulty}</span>
          </div>

          <h2 className="mt-3 text-xl font-bold text-navy-900 leading-snug">
            {currentQuestion.prompt}
          </h2>

          <div className="mt-6 space-y-3">
            {currentQuestion.options.map((opt, idx) => {
              const isSelected = selectedOpt === idx;
              const isRight = idx === currentQuestion.correctIndex;
              let btnClass = 'border-slate-200 bg-white text-slate-800 hover:border-brand-700';

              if (hasAnswered && instantFeedback) {
                if (isRight) btnClass = 'border-emerald-300 bg-emerald-50 text-emerald-950 font-semibold';
                else if (isSelected) btnClass = 'border-red-300 bg-red-50 text-red-950';
                else btnClass = 'border-slate-200 bg-slate-50 text-slate-500';
              } else if (isSelected) {
                btnClass = 'border-brand-700 bg-blue-50 text-navy-900 font-semibold';
              }

              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => {
                    if (hasAnswered && instantFeedback) return;
                    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: idx }));
                  }}
                  className={`flex w-full items-start gap-3 rounded-xl border p-4 text-left text-sm transition-colors ${btnClass}`}
                >
                  <span className="font-mono text-xs font-semibold mt-0.5 shrink-0">
                    {String.fromCharCode(65 + idx)}.
                  </span>
                  <span className="leading-relaxed">{opt}</span>
                </button>
              );
            })}
          </div>

          {hasAnswered && instantFeedback && (
            <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4 flex items-start gap-2.5">
              {selectedOpt === currentQuestion.correctIndex ? (
                <CheckCircle2 className="h-5 w-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
              ) : (
                <XCircle className="h-5 w-5 text-red-700 shrink-0 mt-0.5" aria-hidden="true" />
              )}
              <div>
                <p className="text-sm font-bold text-navy-900">
                  {selectedOpt === currentQuestion.correctIndex ? 'Chính xác' : 'Chưa đúng'}
                </p>
                <p className="mt-1 text-sm text-slate-700 leading-relaxed">
                  {currentQuestion.explanation}
                </p>
              </div>
            </div>
          )}

          {/* Navigation buttons */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5">
            <button
              type="button"
              disabled={currentIdx === 0}
              onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Câu trước
            </button>

            <div className="flex items-center gap-3">
              {currentIdx < questions.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setCurrentIdx((i) => Math.min(questions.length - 1, i + 1))}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-brand-700 px-5 py-2 text-sm font-semibold text-white hover:bg-brand-800"
                >
                  Câu tiếp theo
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => void finishQuiz()}
                  className="rounded-lg bg-navy-900 px-6 py-2 text-sm font-semibold text-white hover:bg-navy-800"
                >
                  Nộp bài ({answeredCount}/{questions.length})
                </button>
              )}
            </div>
          </div>
        </article>

        {/* Question number navigator */}
        <div className="mt-6 flex flex-wrap gap-2">
          {questions.map((q, idx) => {
            const done = answers[q.id] !== undefined;
            const current = idx === currentIdx;
            return (
              <button
                key={q.id}
                type="button"
                onClick={() => setCurrentIdx(idx)}
                className={`h-9 w-9 rounded-lg border font-mono text-xs font-semibold tabular-nums transition-colors ${
                  current
                    ? 'border-brand-700 bg-brand-700 text-white'
                    : done
                    ? 'border-blue-200 bg-blue-50 text-brand-800'
                    : 'border-slate-200 bg-white text-slate-600 hover:border-slate-400'
                }`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  // Result view
  return (
    <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-10">
        <p className="text-sm font-semibold text-brand-700">Kết quả luyện tập</p>
        <div className="mt-2 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 border-b border-slate-200 pb-6">
          <div>
            <h1 className="text-3xl font-extrabold text-navy-900 tabular-nums">
              {summary.score}/{summary.total} câu đúng ({summary.percentage}%)
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Thời gian hoàn thành: <span className="font-mono tabular-nums">{formatTime(elapsedSec)}</span>
              {saveMessage && (
                <>
                  <span aria-hidden="true"> · </span>
                  <span>{saving ? 'Đang lưu kết quả...' : saveMessage}</span>
                </>
              )}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setPhase('setup')}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-navy-900 hover:bg-slate-50"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              Làm bài mới
            </button>
            <button
              type="button"
              onClick={() => onNavigate('progress')}
              className="rounded-lg bg-brand-700 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-800"
            >
              Xem thống kê tiến bộ
            </button>
          </div>
        </div>

        {/* Breakdown by topic */}
        <h2 className="mt-6 text-base font-bold text-navy-900">Phân tích theo chủ đề</h2>
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {Object.entries(summary.breakdown).map(([topic, stat]) => {
            const pct = Math.round((stat.correct / stat.total) * 100);
            return (
              <div key={topic} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-semibold text-navy-900">{topic}</span>
                  <span className="font-mono text-xs text-slate-700 tabular-nums">
                    {stat.correct}/{stat.total} ({pct}%)
                  </span>
                </div>
                <div className="mt-2 h-2 rounded-full bg-slate-200 overflow-hidden">
                  <div
                    className={`h-full ${pct >= 80 ? 'bg-emerald-600' : pct >= 50 ? 'bg-brand-700' : 'bg-amber-600'}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Detailed review */}
        <h2 className="mt-8 text-base font-bold text-navy-900">Xem lại đáp án và giải thích</h2>
        <div className="mt-4 divide-y divide-slate-200">
          {questions.map((q, idx) => {
            const userAns = answers[q.id];
            const ok = userAns === q.correctIndex;
            return (
              <div key={q.id} className="py-4">
                <div className="flex items-start gap-2.5">
                  {ok ? (
                    <CheckCircle2 className="h-4 w-4 text-emerald-700 shrink-0 mt-1" aria-hidden="true" />
                  ) : (
                    <XCircle className="h-4 w-4 text-red-700 shrink-0 mt-1" aria-hidden="true" />
                  )}
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-navy-900">
                      Câu {idx + 1}. {q.prompt}
                    </p>
                    <p className="mt-1 text-xs text-slate-600">
                      Bạn chọn: <span className="font-medium">{userAns !== undefined ? q.options[userAns] : 'Chưa chọn'}</span>
                    </p>
                    {!ok && (
                      <p className="mt-0.5 text-xs text-emerald-800">
                        Đáp án đúng: <span className="font-semibold">{q.options[q.correctIndex]}</span>
                      </p>
                    )}
                    <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{q.explanation}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
