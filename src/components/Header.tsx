import { useEffect, useRef, useState } from 'react';
import { ChevronDown, LogIn, LogOut, Menu, User, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { type PageRoute } from '../types';

interface HeaderProps {
  activePage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  onOpenAccount: () => void;
}

export function Header({ activePage, onNavigate, onOpenAccount }: HeaderProps) {
  const { user, profile, authLoading, loginWithGoogle, logout } = useAuth();
  const [openMenu, setOpenMenu] = useState<'learn' | 'stats' | 'account' | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const navigate = (page: PageRoute) => {
    onNavigate(page);
    setOpenMenu(null);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isLearnActive = activePage === 'guide' || activePage === 'scenarios' || activePage === 'practice';
  const isStatsActive = activePage === 'progress' || activePage === 'survey';
  const shortName = (profile?.displayName || user?.displayName || 'Tài khoản').split(' ').slice(-2).join(' ');

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div
        ref={menuRef}
        className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8"
      >
        {/* Zone 1: Single wordmark */}
        <button
          type="button"
          onClick={() => navigate('home')}
          className="font-display text-xl font-extrabold tracking-tight text-navy-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-700"
        >
          Think<span className="text-brand-700">Smart</span>
        </button>

        {/* Zone 2: 5 concise single-line nav items */}
        <nav aria-label="Điều hướng chính" className="hidden lg:flex items-center gap-6">
          <button
            type="button"
            onClick={() => navigate('home')}
            className={`text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
              activePage === 'home'
                ? 'border-brand-700 text-navy-900'
                : 'border-transparent text-slate-600 hover:text-navy-900'
            }`}
          >
            Trang chủ
          </button>

          <button
            type="button"
            onClick={() => navigate('factcheck')}
            className={`text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
              activePage === 'factcheck'
                ? 'border-brand-700 text-navy-900'
                : 'border-transparent text-slate-600 hover:text-navy-900'
            }`}
          >
            Kiểm tra tin
          </button>

          <button
            type="button"
            onClick={() => navigate('analyze')}
            className={`text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
              activePage === 'analyze'
                ? 'border-brand-700 text-navy-900'
                : 'border-transparent text-slate-600 hover:text-navy-900'
            }`}
          >
            Phân tích tin
          </button>

          <div className="relative">
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === 'learn' ? null : 'learn')}
              aria-expanded={openMenu === 'learn'}
              className={`inline-flex items-center gap-1 text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                isLearnActive
                  ? 'border-brand-700 text-navy-900'
                  : 'border-transparent text-slate-600 hover:text-navy-900'
              }`}
            >
              Học & Luyện
              <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            {openMenu === 'learn' && (
              <div className="absolute left-0 top-full mt-2 w-60 rounded-xl border border-slate-200 bg-white py-2 shadow-lg">
                <button
                  type="button"
                  onClick={() => navigate('guide')}
                  className={`w-full px-4 py-2.5 text-left text-sm transition-colors hover:bg-slate-50 ${
                    activePage === 'guide' ? 'font-semibold text-brand-700' : 'text-slate-700'
                  }`}
                >
                  Hướng dẫn kiểm chứng
                </button>
                <button
                  type="button"
                  onClick={() => navigate('scenarios')}
                  className={`w-full px-4 py-2.5 text-left text-sm transition-colors hover:bg-slate-50 ${
                    activePage === 'scenarios' ? 'font-semibold text-brand-700' : 'text-slate-700'
                  }`}
                >
                  Kho tình huống thực tế
                </button>
                <button
                  type="button"
                  onClick={() => navigate('practice')}
                  className={`w-full px-4 py-2.5 text-left text-sm transition-colors hover:bg-slate-50 ${
                    activePage === 'practice' ? 'font-semibold text-brand-700' : 'text-slate-700'
                  }`}
                >
                  Luyện tập (25 câu hỏi)
                </button>
              </div>
            )}
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={() => setOpenMenu(openMenu === 'stats' ? null : 'stats')}
              aria-expanded={openMenu === 'stats'}
              className={`inline-flex items-center gap-1 text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                isStatsActive
                  ? 'border-brand-700 text-navy-900'
                  : 'border-transparent text-slate-600 hover:text-navy-900'
              }`}
            >
              Tiến bộ & KHKT
              <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            {openMenu === 'stats' && (
              <div className="absolute left-0 top-full mt-2 w-60 rounded-xl border border-slate-200 bg-white py-2 shadow-lg">
                <button
                  type="button"
                  onClick={() => navigate('progress')}
                  className={`w-full px-4 py-2.5 text-left text-sm transition-colors hover:bg-slate-50 ${
                    activePage === 'progress' ? 'font-semibold text-brand-700' : 'text-slate-700'
                  }`}
                >
                  Thống kê điểm & tiến bộ
                </button>
                <button
                  type="button"
                  onClick={() => navigate('survey')}
                  className={`w-full px-4 py-2.5 text-left text-sm transition-colors hover:bg-slate-50 ${
                    activePage === 'survey' ? 'font-semibold text-brand-700' : 'text-slate-700'
                  }`}
                >
                  Khảo sát nghiên cứu KHKT
                </button>
              </div>
            )}
          </div>
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden lg:block relative">
            {user ? (
              <>
                <button
                  type="button"
                  onClick={() => setOpenMenu(openMenu === 'account' ? null : 'account')}
                  className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-4 py-2 text-sm font-semibold text-white hover:bg-navy-800 transition-colors whitespace-nowrap shrink-0"
                >
                  <User className="h-4 w-4" aria-hidden="true" />
                  <span className="max-w-[120px] truncate">{shortName}</span>
                </button>
                {openMenu === 'account' && (
                  <div className="absolute right-0 top-full mt-2 w-56 rounded-xl border border-slate-200 bg-white py-2 shadow-lg">
                    <div className="px-4 py-2 border-b border-slate-100">
                      <p className="text-sm font-semibold text-slate-900 truncate">
                        {profile?.displayName || user.displayName}
                      </p>
                      <p className="text-xs text-slate-500 truncate">{user.email}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setOpenMenu(null);
                        onOpenAccount();
                      }}
                      className="w-full px-4 py-2.5 text-left text-sm text-slate-700 hover:bg-slate-50 transition-colors"
                    >
                      Hồ sơ học sinh
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setOpenMenu(null);
                        void logout();
                      }}
                      className="flex w-full items-center gap-2 px-4 py-2.5 text-left text-sm text-red-700 hover:bg-red-50 transition-colors"
                    >
                      <LogOut className="h-4 w-4" aria-hidden="true" />
                      Đăng xuất
                    </button>
                  </div>
                )}
              </>
            ) : (
              <button
                type="button"
                disabled={authLoading}
                onClick={() => void loginWithGoogle()}
                className="inline-flex items-center gap-2 rounded-lg bg-brand-700 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-800 transition-colors disabled:opacity-60 whitespace-nowrap shrink-0"
              >
                <LogIn className="h-4 w-4" aria-hidden="true" />
                Đăng nhập
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Đóng menu' : 'Mở menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-navy-900 hover:bg-slate-50"
          >
            {mobileOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer listing all 8 pages */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white">
          <nav className="mx-auto max-w-7xl px-4 py-4 space-y-1" aria-label="Menu di động">
            {(
              [
                ['home', 'Trang chủ'],
                ['factcheck', 'Kiểm tra tin thật / giả'],
                ['analyze', 'Phân tích nội dung tin'],
                ['guide', 'Hướng dẫn kiểm chứng nguồn'],
                ['scenarios', 'Kho tình huống thực tế'],
                ['practice', 'Luyện tập tư duy phản biện (25 câu)'],
                ['progress', 'Thống kê điểm & tiến bộ'],
                ['survey', 'Khảo sát nghiên cứu KHKT'],
              ] as Array<[PageRoute, string]>
            ).map(([route, label]) => (
              <button
                key={route}
                type="button"
                onClick={() => navigate(route)}
                className={`block w-full rounded-lg px-4 py-3 text-left text-sm font-medium transition-colors ${
                  activePage === route
                    ? 'bg-blue-50 text-brand-700 font-semibold'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                {label}
              </button>
            ))}

            <div className="pt-3 mt-3 border-t border-slate-200">
              {user ? (
                <div className="space-y-1">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onOpenAccount();
                    }}
                    className="block w-full rounded-lg px-4 py-3 text-left text-sm font-medium text-navy-900 hover:bg-slate-50"
                  >
                    Hồ sơ: {profile?.displayName || user.displayName}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      void logout();
                    }}
                    className="block w-full rounded-lg px-4 py-3 text-left text-sm font-medium text-red-700 hover:bg-red-50"
                  >
                    Đăng xuất
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  disabled={authLoading}
                  onClick={() => {
                    setMobileOpen(false);
                    void loginWithGoogle();
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-brand-700 px-4 py-3 text-sm font-semibold text-white hover:bg-brand-800 disabled:opacity-60"
                >
                  <LogIn className="h-4 w-4" aria-hidden="true" />
                  Đăng nhập với Google để lưu tiến bộ
                </button>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
