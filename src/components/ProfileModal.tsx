import { useState, type FormEvent } from 'react';
import { X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { type UserProfileData } from '../types';

interface ProfileModalProps {
  open: boolean;
  onClose: () => void;
}

export function ProfileModal({ open, onClose }: ProfileModalProps) {
  const { user, profile, updateProfile } = useAuth();
  const [displayName, setDisplayName] = useState(profile?.displayName || user?.displayName || '');
  const [gradeLevel, setGradeLevel] = useState<UserProfileData['gradeLevel']>(profile?.gradeLevel || '10');
  const [schoolName, setSchoolName] = useState(profile?.schoolName || '');
  const [saving, setSaving] = useState(false);
  const [savedMsg, setSavedMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  if (!open || !user) return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setErrorMsg('');
    setSavedMsg('');
    try {
      await updateProfile({ displayName, gradeLevel, schoolName });
      setSavedMsg('Đã cập nhật hồ sơ thành công.');
    } catch {
      setErrorMsg('Không thể lưu hồ sơ lúc này. Vui lòng thử lại.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/50 px-4">
      <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-6 shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <h2 className="text-lg font-bold text-navy-900">Hồ sơ học sinh</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng"
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label htmlFor="profile-name" className="block text-sm font-medium text-slate-700">
              Họ và tên hiển thị
            </label>
            <input
              id="profile-name"
              type="text"
              maxLength={80}
              required
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-brand-700 focus:outline-none focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div>
            <label htmlFor="profile-grade" className="block text-sm font-medium text-slate-700">
              Khối lớp
            </label>
            <select
              id="profile-grade"
              value={gradeLevel}
              onChange={(e) => setGradeLevel(e.target.value as UserProfileData['gradeLevel'])}
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-brand-700 focus:outline-none focus:ring-2 focus:ring-blue-100"
            >
              <option value="10">Khối 10</option>
              <option value="11">Khối 11</option>
              <option value="12">Khối 12</option>
              <option value="khac">Giáo viên / Khác</option>
            </select>
          </div>

          <div>
            <label htmlFor="profile-school" className="block text-sm font-medium text-slate-700">
              Trường THPT (tùy chọn)
            </label>
            <input
              id="profile-school"
              type="text"
              maxLength={120}
              placeholder="Ví dụ: THPT Chu Văn An"
              value={schoolName}
              onChange={(e) => setSchoolName(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-brand-700 focus:outline-none focus:ring-2 focus:ring-blue-100"
            />
          </div>

          {errorMsg && <p className="text-sm text-red-700">{errorMsg}</p>}
          {savedMsg && <p className="text-sm text-emerald-700">{savedMsg}</p>}

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Đóng
            </button>
            <button
              type="submit"
              disabled={saving}
              className="rounded-lg bg-brand-700 px-5 py-2 text-sm font-semibold text-white hover:bg-brand-800 disabled:opacity-60"
            >
              {saving ? 'Đang lưu...' : 'Lưu thay đổi'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
