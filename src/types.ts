export type PageRoute =
  | 'home'
  | 'factcheck'
  | 'analyze'
  | 'guide'
  | 'scenarios'
  | 'practice'
  | 'progress'
  | 'survey';

export type NewsVerdict = 'true' | 'fake' | 'unverified';

export interface NewsCase {
  id: string;
  category: 'Học đường' | 'Sức khỏe & Đời sống' | 'An toàn mạng' | 'Khoa học';
  platform: string;
  sourceLabel: string;
  authorLabel: string;
  publishedDate: string;
  headline: string;
  content: string;
  verdict: NewsVerdict;
  verdictLabel: string;
  explanation: string;
  evidencePoints: string[];
  redFlags: string[];
  verifyAction: string;
}

export interface QuizQuestion {
  id: string;
  topic: QuestionTopic;
  difficulty: 'Cơ bản' | 'Trung bình' | 'Vận dụng';
  prompt: string;
  context?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export type QuestionTopic =
  | 'Nhận diện tin giả'
  | 'Kiểm chứng nguồn'
  | 'Ngụy biện & cảm xúc'
  | 'Bằng chứng & ngữ cảnh'
  | 'Đạo đức số';

export interface ScenarioChoice {
  id: string;
  label: string;
  outcomeType: 'best' | 'partial' | 'risky';
  outcomeTitle: string;
  feedback: string;
}

export interface StudentScenario {
  id: string;
  category: 'Học đường' | 'An toàn mạng' | 'Sức khỏe' | 'Đời sống' | 'Khoa học - CN';
  title: string;
  channel: string;
  situation: string;
  quotedPost: string;
  choices: ScenarioChoice[];
  keyTakeaway: string;
  verifySteps: string[];
}

export type AiVerdictCode = 'likely_reliable' | 'needs_verification' | 'high_risk_misleading';

export interface AiAnalysisResult {
  verdictCode: AiVerdictCode;
  verdictLabel: string;
  verdictExplanation: string;
  summary: string;
  confidenceNote: string;
  sourceAnalysis: {
    status: 'clear' | 'partial' | 'missing';
    assessment: string;
    tips: string[];
  };
  authorAndTime: {
    status: 'clear' | 'partial' | 'missing';
    assessment: string;
    tips: string[];
  };
  evidenceReview: {
    strength: 'strong' | 'moderate' | 'weak' | 'none';
    assessment: string;
    citedClaims: string[];
  };
  misleadingSigns: Array<{
    sign: string;
    severity: 'high' | 'medium' | 'low';
    excerpt: string;
    explanation: string;
  }>;
  claimsToVerify: Array<{
    claim: string;
    howToVerify: string;
    suggestedSource: string;
  }>;
  recommendedActions: string[];
  criticalQuestions: string[];
}

export interface SavedAiAnalysis {
  id: string;
  ownerId: string;
  contentPreview: string;
  sourceInput: string;
  verdictCode: AiVerdictCode;
  verdictLabel: string;
  summary: string;
  analysisPayload: AiAnalysisResult;
  createdAtMs: number;
  storage: 'cloud' | 'local';
}

export interface TopicStat {
  correct: number;
  total: number;
}

export interface SavedQuizAttempt {
  id: string;
  ownerId: string;
  mode: 'quick' | 'full' | 'topic';
  topic: string;
  score: number;
  totalQuestions: number;
  percentage: number;
  durationSeconds: number;
  topicBreakdown: Record<string, TopicStat>;
  createdAtMs: number;
  storage: 'cloud' | 'local';
}

export interface SavedNewsCheckAttempt {
  id: string;
  ownerId: string;
  caseId: string;
  selectedVerdict: NewsVerdict;
  correctVerdict: NewsVerdict;
  isCorrect: boolean;
  createdAtMs: number;
  storage: 'cloud' | 'local';
}

export interface SurveyFormData {
  gradeLevel: '10' | '11' | '12';
  dailySocialHours: 'under_1h' | '1_to_3h' | '3_to_5h' | 'over_5h';
  checkFrequency: 'always' | 'often' | 'sometimes' | 'rarely' | 'never';
  confidenceLevel: number;
  encounteredFakeNews: 'yes' | 'unsure' | 'no';
  sharedBeforeChecking: 'never' | 'once_twice' | 'sometimes' | 'frequently';
  platforms: string[];
  habits: string[];
  biggestChallenge: string;
  suggestions: string;
}

export interface SavedSurveyResponse extends SurveyFormData {
  id: string;
  ownerId: string;
  createdAtMs: number;
  updatedAtMs: number;
  storage: 'cloud' | 'local';
}

export interface UserProfileData {
  userId: string;
  displayName: string;
  gradeLevel: '10' | '11' | '12' | 'khac';
  schoolName: string;
}

export interface AnalyzePrefill {
  content: string;
  sourceUrl?: string;
  authorInfo?: string;
  publishedDate?: string;
}

export const BLUEPRINT_LIMITS = {
  DISPLAY_NAME_MAX: 80,
  SCHOOL_NAME_MAX: 120,
  TOPIC_MAX: 80,
  CASE_ID_MAX: 64,
  CONTENT_PREVIEW_MAX: 240,
  SOURCE_INPUT_MAX: 300,
  VERDICT_LABEL_MAX: 120,
  SUMMARY_MAX: 1200,
  CHALLENGE_MAX: 200,
  SUGGESTIONS_MAX: 600,
  PLATFORMS_MAX: 8,
  HABITS_MAX: 10,
} as const;

export const ADMIN_EMAIL = 'huybaong161011@gmail.com';
