import {
  type SavedAiAnalysis,
  type SavedNewsCheckAttempt,
  type SavedQuizAttempt,
  type SavedSurveyResponse,
} from '../types';

const KEYS = {
  quizAttempts: 'thinksmart_local_quiz_attempts_v1',
  newsAttempts: 'thinksmart_local_news_attempts_v1',
  aiAnalyses: 'thinksmart_local_ai_analyses_v1',
  surveyResponse: 'thinksmart_local_survey_v1',
} as const;

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors in restricted browsers
  }
}

export function loadLocalQuizAttempts(): SavedQuizAttempt[] {
  return readJson<SavedQuizAttempt[]>(KEYS.quizAttempts, []);
}

export function saveLocalQuizAttempt(attempt: SavedQuizAttempt): SavedQuizAttempt[] {
  const next = [attempt, ...loadLocalQuizAttempts()].slice(0, 50);
  writeJson(KEYS.quizAttempts, next);
  return next;
}

export function deleteLocalQuizAttempt(id: string): SavedQuizAttempt[] {
  const next = loadLocalQuizAttempts().filter((item) => item.id !== id);
  writeJson(KEYS.quizAttempts, next);
  return next;
}

export function loadLocalNewsAttempts(): SavedNewsCheckAttempt[] {
  return readJson<SavedNewsCheckAttempt[]>(KEYS.newsAttempts, []);
}

export function saveLocalNewsAttempt(attempt: SavedNewsCheckAttempt): SavedNewsCheckAttempt[] {
  const next = [attempt, ...loadLocalNewsAttempts()].slice(0, 100);
  writeJson(KEYS.newsAttempts, next);
  return next;
}

export function loadLocalAiAnalyses(): SavedAiAnalysis[] {
  return readJson<SavedAiAnalysis[]>(KEYS.aiAnalyses, []);
}

export function saveLocalAiAnalysis(item: SavedAiAnalysis): SavedAiAnalysis[] {
  const next = [item, ...loadLocalAiAnalyses()].slice(0, 20);
  writeJson(KEYS.aiAnalyses, next);
  return next;
}

export function deleteLocalAiAnalysis(id: string): SavedAiAnalysis[] {
  const next = loadLocalAiAnalyses().filter((item) => item.id !== id);
  writeJson(KEYS.aiAnalyses, next);
  return next;
}

export function loadLocalSurvey(): SavedSurveyResponse | null {
  return readJson<SavedSurveyResponse | null>(KEYS.surveyResponse, null);
}

export function saveLocalSurvey(item: SavedSurveyResponse): void {
  writeJson(KEYS.surveyResponse, item);
}
