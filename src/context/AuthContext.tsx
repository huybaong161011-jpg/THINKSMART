import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut, type User } from 'firebase/auth';
import { auth, googleProvider, getUserProfile, saveUserProfile, testConnection } from '../lib/firebase';
import { ADMIN_EMAIL, type UserProfileData } from '../types';

interface AuthContextValue {
  user: User | null;
  profile: UserProfileData | null;
  authReady: boolean;
  authLoading: boolean;
  authError: string | null;
  isAdmin: boolean;
  loginWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
  updateProfile: (data: Pick<UserProfileData, 'displayName' | 'gradeLevel' | 'schoolName'>) => Promise<void>;
  clearAuthError: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfileData | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [authLoading, setAuthLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  useEffect(() => {
    void testConnection();
    const unsub = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      if (nextUser) {
        try {
          const existing = await getUserProfile(nextUser.uid);
          if (existing) {
            setProfile(existing);
          } else {
            const initial: UserProfileData = {
              userId: nextUser.uid,
              displayName: (nextUser.displayName || 'Học sinh THPT').slice(0, 80),
              gradeLevel: '10',
              schoolName: '',
            };
            await saveUserProfile(initial);
            setProfile(initial);
          }
        } catch (err) {
          console.error('Could not sync user profile:', err);
          setProfile({
            userId: nextUser.uid,
            displayName: (nextUser.displayName || 'Học sinh THPT').slice(0, 80),
            gradeLevel: '10',
            schoolName: '',
          });
        }
      } else {
        setProfile(null);
      }
      setAuthReady(true);
    });
    return () => unsub();
  }, []);

  const loginWithGoogle = async () => {
    setAuthLoading(true);
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      if (msg.includes('popup-closed-by-user')) {
        setAuthError('Bạn đã đóng cửa sổ đăng nhập trước khi hoàn tất.');
      } else if (msg.includes('popup-blocked')) {
        setAuthError('Trình duyệt đang chặn cửa sổ bật lên. Vui lòng cho phép popup để đăng nhập.');
      } else {
        setAuthError('Không thể đăng nhập Google lúc này. Vui lòng thử lại.');
      }
    } finally {
      setAuthLoading(false);
    }
  };

  const logout = async () => {
    setAuthLoading(true);
    try {
      await signOut(auth);
      setProfile(null);
    } finally {
      setAuthLoading(false);
    }
  };

  const updateProfile = async (data: Pick<UserProfileData, 'displayName' | 'gradeLevel' | 'schoolName'>) => {
    if (!user) return;
    const next: UserProfileData = {
      userId: user.uid,
      displayName: data.displayName.trim().slice(0, 80) || 'Học sinh THPT',
      gradeLevel: data.gradeLevel,
      schoolName: data.schoolName.trim().slice(0, 120),
    };
    await saveUserProfile(next);
    setProfile(next);
  };

  const isAdmin = Boolean(user && user.emailVerified && user.email === ADMIN_EMAIL);

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        authReady,
        authLoading,
        authError,
        isAdmin,
        loginWithGoogle,
        logout,
        updateProfile,
        clearAuthError: () => setAuthError(null),
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
