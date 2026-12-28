import { useState } from 'react';
import { X } from 'lucide-react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { ProfileModal } from './components/ProfileModal';
import { AuthProvider, useAuth } from './context/AuthContext';
import { AnalyzePage } from './pages/AnalyzePage';
import { FactCheckPage } from './pages/FactCheckPage';
import { GuidePage } from './pages/GuidePage';
import { HomePage } from './pages/HomePage';
import { PracticePage } from './pages/PracticePage';
import { ProgressPage } from './pages/ProgressPage';
import { ScenariosPage } from './pages/ScenariosPage';
import { SurveyPage } from './pages/SurveyPage';
import { type AnalyzePrefill, type PageRoute, type QuestionTopic } from './types';

function ThinkSmartShell() {
  const { authError, clearAuthError } = useAuth();
  const [activePage, setActivePage] = useState<PageRoute>('home');
  const [analyzePrefill, setAnalyzePrefill] = useState<AnalyzePrefill | null>(null);
  const [practiceTopic, setPracticeTopic] = useState<QuestionTopic | null>(null);
  const [profileOpen, setProfileOpen] = useState(false);

  const handleSendToAnalyze = (prefill: AnalyzePrefill) => {
    setAnalyzePrefill(prefill);
    setActivePage('analyze');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePracticeTopic = (topic: QuestionTopic) => {
    setPracticeTopic(topic);
    setActivePage('practice');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Header
        activePage={activePage}
        onNavigate={setActivePage}
        onOpenAccount={() => setProfileOpen(true)}
      />

      {authError && (
        <div className="bg-amber-50 border-b border-amber-200 px-4 py-2.5">
          <div className="mx-auto max-w-7xl flex items-center justify-between gap-4 text-xs sm:text-sm text-amber-900">
            <span>{authError}</span>
            <button
              type="button"
              onClick={clearAuthError}
              aria-label="Đóng thông báo"
              className="p-1 text-amber-800 hover:text-amber-950"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      <main className="flex-1">
        <ErrorBoundary>
          {activePage === 'home' && <HomePage onNavigate={setActivePage} />}
          {activePage === 'factcheck' && (
            <FactCheckPage onSendToAnalyze={handleSendToAnalyze} />
          )}
          {activePage === 'analyze' && (
            <AnalyzePage
              prefill={analyzePrefill}
              onClearPrefill={() => setAnalyzePrefill(null)}
            />
          )}
          {activePage === 'guide' && <GuidePage />}
          {activePage === 'scenarios' && (
            <ScenariosPage onSendToAnalyze={handleSendToAnalyze} />
          )}
          {activePage === 'practice' && (
            <PracticePage
              initialTopic={practiceTopic}
              onClearInitialTopic={() => setPracticeTopic(null)}
              onNavigate={setActivePage}
            />
          )}
          {activePage === 'progress' && (
            <ProgressPage
              onNavigate={setActivePage}
              onPracticeTopic={handlePracticeTopic}
            />
          )}
          {activePage === 'survey' && <SurveyPage />}
        </ErrorBoundary>
      </main>

      <Footer onNavigate={setActivePage} />
      <ProfileModal open={profileOpen} onClose={() => setProfileOpen(false)} />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <ThinkSmartShell />
    </AuthProvider>
  );
}
