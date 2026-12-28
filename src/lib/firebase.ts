import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import {
  getFirestore,
  doc,
  getDoc,
  getDocFromServer,
  getDocs,
  setDoc,
  deleteDoc,
  collection,
  query,
  where,
  orderBy,
  limit,
  serverTimestamp,
  Timestamp,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';
import {
  BLUEPRINT_LIMITS,
  type AiAnalysisResult,
  type NewsVerdict,
  type SavedAiAnalysis,
  type SavedNewsCheckAttempt,
  type SavedQuizAttempt,
  type SavedSurveyResponse,
  type SurveyFormData,
  type TopicStat,
  type UserProfileData,
} from '../types';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

export const OperationType = {
  CREATE: 'create',
  UPDATE: 'update',
  DELETE: 'delete',
  LIST: 'list',
  GET: 'get',
  WRITE: 'write',
} as const;

export type OperationTypeValue = (typeof OperationType)[keyof typeof OperationType];

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationTypeValue;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationTypeValue,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

let connectionTested = false;
export async function testConnection(): Promise<void> {
  if (connectionTested) return;
  connectionTested = true;
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}

function makeDocId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 10);
  return `${prefix}_${Date.now()}_${rand}`.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 100);
}

function toMs(value: unknown): number {
  if (value instanceof Timestamp) return value.toMillis();
  if (typeof value === 'number') return value;
  return Date.now();
}

function clip(value: string, max: number): string {
  return value.trim().slice(0, max);
}

export async function getUserProfile(uid: string): Promise<UserProfileData | null> {
  const path = `users/${uid}`;
  try {
    const snap = await getDoc(doc(db, 'users', uid));
    if (!snap.exists()) return null;
    const d = snap.data();
    return {
      userId: uid,
      displayName: String(d.displayName ?? ''),
      gradeLevel: (['10', '11', '12', 'khac'].includes(d.gradeLevel) ? d.gradeLevel : '10') as UserProfileData['gradeLevel'],
      schoolName: String(d.schoolName ?? ''),
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function saveUserProfile(profile: UserProfileData): Promise<void> {
  const path = `users/${profile.userId}`;
  try {
    const ref = doc(db, 'users', profile.userId);
    const existing = await getDoc(ref);
    const displayName = clip(profile.displayName || 'Học sinh THPT', BLUEPRINT_LIMITS.DISPLAY_NAME_MAX);
    const schoolName = clip(profile.schoolName || '', BLUEPRINT_LIMITS.SCHOOL_NAME_MAX);

    if (existing.exists()) {
      await setDoc(
        ref,
        {
          userId: profile.userId,
          displayName,
          gradeLevel: profile.gradeLevel,
          schoolName,
          createdAt: existing.data().createdAt,
          updatedAt: serverTimestamp(),
        },
        { merge: false }
      );
    } else {
      await setDoc(ref, {
        userId: profile.userId,
        displayName,
        gradeLevel: profile.gradeLevel,
        schoolName,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function fetchQuizAttempts(uid: string): Promise<SavedQuizAttempt[]> {
  const path = 'quizAttempts';
  try {
    const q = query(
      collection(db, path),
      where('ownerId', '==', uid),
      orderBy('createdAt', 'desc'),
      limit(50)
    );
    const snap = await getDocs(q);
    return snap.docs.map((docSnap) => {
      const d = docSnap.data();
      return {
        id: docSnap.id,
        ownerId: String(d.ownerId),
        mode: d.mode,
        topic: String(d.topic),
        score: Number(d.score),
        totalQuestions: Number(d.totalQuestions),
        percentage: Number(d.percentage),
        durationSeconds: Number(d.durationSeconds),
        topicBreakdown: (d.topicBreakdown ?? {}) as Record<string, TopicStat>,
        createdAtMs: toMs(d.createdAt),
        storage: 'cloud',
      };
    });
  } catch (error) {
    // Fallback if composite index is still building: unordered scoped query sorted in memory
    if (error instanceof Error && error.message.toLowerCase().includes('index')) {
      try {
        const q = query(collection(db, path), where('ownerId', '==', uid), limit(50));
        const snap = await getDocs(q);
        return snap.docs
          .map((docSnap) => {
            const d = docSnap.data();
            return {
              id: docSnap.id,
              ownerId: String(d.ownerId),
              mode: d.mode,
              topic: String(d.topic),
              score: Number(d.score),
              totalQuestions: Number(d.totalQuestions),
              percentage: Number(d.percentage),
              durationSeconds: Number(d.durationSeconds),
              topicBreakdown: (d.topicBreakdown ?? {}) as Record<string, TopicStat>,
              createdAtMs: toMs(d.createdAt),
              storage: 'cloud' as const,
            };
          })
          .sort((a, b) => b.createdAtMs - a.createdAtMs);
      } catch (innerErr) {
        handleFirestoreError(innerErr, OperationType.LIST, path);
      }
    }
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function createQuizAttempt(
  uid: string,
  payload: Omit<SavedQuizAttempt, 'id' | 'ownerId' | 'createdAtMs' | 'storage'>
): Promise<SavedQuizAttempt> {
  const id = makeDocId('quiz');
  const path = `quizAttempts/${id}`;
  const totalQuestions = Math.max(1, Math.min(50, Math.round(payload.totalQuestions)));
  const score = Math.max(0, Math.min(totalQuestions, Math.round(payload.score)));
  const percentage = Math.max(0, Math.min(100, Math.round((score / totalQuestions) * 100)));
  const durationSeconds = Math.max(0, Math.min(14400, Math.round(payload.durationSeconds)));
  const topic = clip(payload.topic || 'Tổng hợp', BLUEPRINT_LIMITS.TOPIC_MAX);

  try {
    await setDoc(doc(db, 'quizAttempts', id), {
      ownerId: uid,
      mode: payload.mode,
      topic,
      score,
      totalQuestions,
      percentage,
      durationSeconds,
      topicBreakdown: payload.topicBreakdown,
      createdAt: serverTimestamp(),
    });
    return {
      id,
      ownerId: uid,
      mode: payload.mode,
      topic,
      score,
      totalQuestions,
      percentage,
      durationSeconds,
      topicBreakdown: payload.topicBreakdown,
      createdAtMs: Date.now(),
      storage: 'cloud',
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function removeQuizAttempt(id: string): Promise<void> {
  const path = `quizAttempts/${id}`;
  try {
    await deleteDoc(doc(db, 'quizAttempts', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function fetchNewsCheckAttempts(uid: string): Promise<SavedNewsCheckAttempt[]> {
  const path = 'newsCheckAttempts';
  try {
    const q = query(collection(db, path), where('ownerId', '==', uid), limit(100));
    const snap = await getDocs(q);
    return snap.docs
      .map((docSnap) => {
        const d = docSnap.data();
        return {
          id: docSnap.id,
          ownerId: String(d.ownerId),
          caseId: String(d.caseId),
          selectedVerdict: d.selectedVerdict as NewsVerdict,
          correctVerdict: d.correctVerdict as NewsVerdict,
          isCorrect: Boolean(d.isCorrect),
          createdAtMs: toMs(d.createdAt),
          storage: 'cloud' as const,
        };
      })
      .sort((a, b) => b.createdAtMs - a.createdAtMs);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function createNewsCheckAttempt(
  uid: string,
  caseId: string,
  selectedVerdict: NewsVerdict,
  correctVerdict: NewsVerdict
): Promise<SavedNewsCheckAttempt> {
  const id = makeDocId('nc');
  const path = `newsCheckAttempts/${id}`;
  const cleanCaseId = caseId.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, BLUEPRINT_LIMITS.CASE_ID_MAX);
  const isCorrect = selectedVerdict === correctVerdict;
  try {
    await setDoc(doc(db, 'newsCheckAttempts', id), {
      ownerId: uid,
      caseId: cleanCaseId,
      selectedVerdict,
      correctVerdict,
      isCorrect,
      createdAt: serverTimestamp(),
    });
    return {
      id,
      ownerId: uid,
      caseId: cleanCaseId,
      selectedVerdict,
      correctVerdict,
      isCorrect,
      createdAtMs: Date.now(),
      storage: 'cloud',
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function fetchAiAnalyses(uid: string): Promise<SavedAiAnalysis[]> {
  const path = 'aiAnalyses';
  try {
    const q = query(collection(db, path), where('ownerId', '==', uid), limit(30));
    const snap = await getDocs(q);
    return snap.docs
      .map((docSnap) => {
        const d = docSnap.data();
        return {
          id: docSnap.id,
          ownerId: String(d.ownerId),
          contentPreview: String(d.contentPreview ?? ''),
          sourceInput: String(d.sourceInput ?? ''),
          verdictCode: d.verdictCode,
          verdictLabel: String(d.verdictLabel ?? ''),
          summary: String(d.summary ?? ''),
          analysisPayload: d.analysisPayload as AiAnalysisResult,
          createdAtMs: toMs(d.createdAt),
          storage: 'cloud' as const,
        };
      })
      .sort((a, b) => b.createdAtMs - a.createdAtMs);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function createAiAnalysis(
  uid: string,
  content: string,
  sourceInput: string,
  analysis: AiAnalysisResult
): Promise<SavedAiAnalysis> {
  const id = makeDocId('ai');
  const path = `aiAnalyses/${id}`;
  const contentPreview = clip(content, BLUEPRINT_LIMITS.CONTENT_PREVIEW_MAX);
  const cleanSource = clip(sourceInput, BLUEPRINT_LIMITS.SOURCE_INPUT_MAX);
  const verdictLabel = clip(analysis.verdictLabel, BLUEPRINT_LIMITS.VERDICT_LABEL_MAX);
  const summary = clip(analysis.summary, BLUEPRINT_LIMITS.SUMMARY_MAX);

  try {
    await setDoc(doc(db, 'aiAnalyses', id), {
      ownerId: uid,
      contentPreview,
      sourceInput: cleanSource,
      verdictCode: analysis.verdictCode,
      verdictLabel,
      summary,
      analysisPayload: analysis,
      createdAt: serverTimestamp(),
    });
    return {
      id,
      ownerId: uid,
      contentPreview,
      sourceInput: cleanSource,
      verdictCode: analysis.verdictCode,
      verdictLabel,
      summary,
      analysisPayload: analysis,
      createdAtMs: Date.now(),
      storage: 'cloud',
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function removeAiAnalysis(id: string): Promise<void> {
  const path = `aiAnalyses/${id}`;
  try {
    await deleteDoc(doc(db, 'aiAnalyses', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

export async function fetchOwnSurveyResponse(uid: string): Promise<SavedSurveyResponse | null> {
  const path = `surveyResponses/${uid}`;
  try {
    const snap = await getDoc(doc(db, 'surveyResponses', uid));
    if (!snap.exists()) return null;
    const d = snap.data();
    return {
      id: snap.id,
      ownerId: String(d.ownerId),
      gradeLevel: d.gradeLevel,
      dailySocialHours: d.dailySocialHours,
      checkFrequency: d.checkFrequency,
      confidenceLevel: Number(d.confidenceLevel),
      encounteredFakeNews: d.encounteredFakeNews,
      sharedBeforeChecking: d.sharedBeforeChecking,
      platforms: Array.isArray(d.platforms) ? d.platforms.map(String) : [],
      habits: Array.isArray(d.habits) ? d.habits.map(String) : [],
      biggestChallenge: String(d.biggestChallenge ?? ''),
      suggestions: String(d.suggestions ?? ''),
      createdAtMs: toMs(d.createdAt),
      updatedAtMs: toMs(d.updatedAt),
      storage: 'cloud',
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, path);
  }
}

export async function fetchAllSurveyResponsesForAdmin(): Promise<SavedSurveyResponse[]> {
  const path = 'surveyResponses';
  try {
    const q = query(collection(db, path), limit(500));
    const snap = await getDocs(q);
    return snap.docs
      .map((docSnap) => {
        const d = docSnap.data();
        return {
          id: docSnap.id,
          ownerId: String(d.ownerId),
          gradeLevel: d.gradeLevel,
          dailySocialHours: d.dailySocialHours,
          checkFrequency: d.checkFrequency,
          confidenceLevel: Number(d.confidenceLevel),
          encounteredFakeNews: d.encounteredFakeNews,
          sharedBeforeChecking: d.sharedBeforeChecking,
          platforms: Array.isArray(d.platforms) ? d.platforms.map(String) : [],
          habits: Array.isArray(d.habits) ? d.habits.map(String) : [],
          biggestChallenge: String(d.biggestChallenge ?? ''),
          suggestions: String(d.suggestions ?? ''),
          createdAtMs: toMs(d.createdAt),
          updatedAtMs: toMs(d.updatedAt),
          storage: 'cloud' as const,
        };
      })
      .sort((a, b) => b.createdAtMs - a.createdAtMs);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function saveSurveyResponse(
  uid: string,
  data: SurveyFormData
): Promise<SavedSurveyResponse> {
  const path = `surveyResponses/${uid}`;
  const cleanPlatforms = data.platforms.slice(0, BLUEPRINT_LIMITS.PLATFORMS_MAX).map(String);
  const cleanHabits = data.habits.slice(0, BLUEPRINT_LIMITS.HABITS_MAX).map(String);
  const biggestChallenge = clip(data.biggestChallenge, BLUEPRINT_LIMITS.CHALLENGE_MAX);
  const suggestions = clip(data.suggestions, BLUEPRINT_LIMITS.SUGGESTIONS_MAX);
  const confidenceLevel = Math.max(1, Math.min(5, Math.round(data.confidenceLevel)));

  try {
    const ref = doc(db, 'surveyResponses', uid);
    const existing = await getDoc(ref);
    if (existing.exists()) {
      await setDoc(ref, {
        ownerId: uid,
        gradeLevel: data.gradeLevel,
        dailySocialHours: data.dailySocialHours,
        checkFrequency: data.checkFrequency,
        confidenceLevel,
        encounteredFakeNews: data.encounteredFakeNews,
        sharedBeforeChecking: data.sharedBeforeChecking,
        platforms: cleanPlatforms,
        habits: cleanHabits,
        biggestChallenge,
        suggestions,
        createdAt: existing.data().createdAt,
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(ref, {
        ownerId: uid,
        gradeLevel: data.gradeLevel,
        dailySocialHours: data.dailySocialHours,
        checkFrequency: data.checkFrequency,
        confidenceLevel,
        encounteredFakeNews: data.encounteredFakeNews,
        sharedBeforeChecking: data.sharedBeforeChecking,
        platforms: cleanPlatforms,
        habits: cleanHabits,
        biggestChallenge,
        suggestions,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    return {
      id: uid,
      ownerId: uid,
      gradeLevel: data.gradeLevel,
      dailySocialHours: data.dailySocialHours,
      checkFrequency: data.checkFrequency,
      confidenceLevel,
      encounteredFakeNews: data.encounteredFakeNews,
      sharedBeforeChecking: data.sharedBeforeChecking,
      platforms: cleanPlatforms,
      habits: cleanHabits,
      biggestChallenge,
      suggestions,
      createdAtMs: existing.exists() ? toMs(existing.data().createdAt) : Date.now(),
      updatedAtMs: Date.now(),
      storage: 'cloud',
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}
