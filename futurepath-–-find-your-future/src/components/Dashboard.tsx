import React, { useState } from 'react';
import { StudentUserData, authService } from '../services/auth';
import { COLLEGES_DATA, CAREERS_DATA, STREAMS_DATA } from '../data/database';
import {
  User,
  GraduationCap,
  MapPin,
  Bookmark,
  Compass,
  CheckCircle2,
  Lock,
  LogOut,
  Edit3,
  Calendar,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  Printer,
  Save,
  Clock
} from 'lucide-react';

interface DashboardProps {
  user: StudentUserData;
  onLogout: () => void;
  onNavigate: (tab: 'home' | 'quiz' | 'careers' | 'roadmaps' | 'colleges' | 'matcher') => void;
  onViewCollege: (collegeId: string) => void;
  onUserUpdate: (updatedUser: StudentUserData) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  user,
  onLogout,
  onNavigate,
  onViewCollege,
  onUserUpdate
}) => {
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [fullName, setFullName] = useState(user.fullName || user.username);
  const [currentClass, setCurrentClass] = useState(user.currentClass || 'Class 10');
  const [targetCareer, setTargetCareer] = useState(user.targetCareer || CAREERS_DATA[0].title);
  const [targetCity, setTargetCity] = useState(user.targetCity || 'Delhi');
  const [preferredStream, setPreferredStream] = useState(user.preferredStream || 'pcm');
  const [personalNotes, setPersonalNotes] = useState(user.notes || '');

  // Password change state
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [oldPassword, setOldPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [passwordMsg, setPasswordMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Colleges bookmarked by this user
  const bookmarkedColleges = COLLEGES_DATA.filter((c) =>
    user.bookmarkedCollegeIds.includes(c.id)
  );

  // Preferred stream data
  const streamInfo = STREAMS_DATA.find((s) => s.id === preferredStream) || STREAMS_DATA[0];

  // Save profile updates
  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    const updated = authService.updateProfile({
      fullName,
      currentClass,
      targetCareer,
      targetCity,
      preferredStream,
      notes: personalNotes
    });
    if (updated) {
      onUserUpdate(updated);
      setIsEditingProfile(false);
    }
  };

  // Change password
  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordMsg(null);
    const res = await authService.changePassword(oldPassword, newPassword);
    if (res.success) {
      setPasswordMsg({ type: 'success', text: 'Password updated securely.' });
      setOldPassword('');
      setNewPassword('');
      setTimeout(() => {
        setIsChangingPassword(false);
        setPasswordMsg(null);
      }, 2000);
    } else {
      setPasswordMsg({ type: 'error', text: res.error || 'Failed to update password.' });
    }
  };

  const handlePrintDashboard = () => {
    window.print();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      {/* Top Welcome Card */}
      <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white rounded-2xl p-6 sm:p-8 shadow-md">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-start sm:items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-blue-600/60 border border-blue-400/40 flex items-center justify-center text-white font-extrabold text-xl shadow-xs shrink-0">
              {user.username.slice(0, 2).toUpperCase()}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl sm:text-3xl font-extrabold font-display">
                  {user.fullName || user.username}
                </h1>
                <span className="text-xs bg-blue-500/30 border border-blue-400/40 px-2 py-0.5 rounded-md font-mono">
                  @{user.username}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-y-1 gap-x-3 text-xs text-blue-200 mt-1">
                <span>{user.currentClass}</span>
                <span>·</span>
                <span>Target: {user.targetCareer}</span>
                <span>·</span>
                <span>Location: {user.targetCity} NCR</span>
              </div>
            </div>
          </div>

          {/* Top Quick Actions */}
          <div className="flex flex-wrap items-center gap-3 no-print">
            <button
              onClick={() => setIsEditingProfile(!isEditingProfile)}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors cursor-pointer"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>{isEditingProfile ? 'Cancel Edit' : 'Edit Profile'}</span>
            </button>

            <button
              onClick={handlePrintDashboard}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print Profile</span>
            </button>

            <button
              onClick={onLogout}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold bg-rose-500/80 hover:bg-rose-600 text-white rounded-lg transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </div>

      {/* Edit Profile Form (Toggled) */}
      {isEditingProfile && (
        <div className="bg-white p-6 rounded-2xl border border-blue-200 shadow-sm animate-in fade-in space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800">
              Update Student Academic Profile
            </h3>
            <span className="text-xs text-slate-400">Username cannot be changed</span>
          </div>

          <form onSubmit={handleSaveProfile} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Full Name:</label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full p-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Current Class:</label>
              <select
                value={currentClass}
                onChange={(e) => setCurrentClass(e.target.value)}
                className="w-full p-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600"
              >
                <option value="Class 10">Class 10 (Deciding Stream)</option>
                <option value="Class 11">Class 11 (Foundations)</option>
                <option value="Class 12">Class 12 (Targeting Entrance & College)</option>
                <option value="College">College Student</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Target NCR City:</label>
              <select
                value={targetCity}
                onChange={(e) => setTargetCity(e.target.value)}
                className="w-full p-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600"
              >
                <option value="Delhi">Delhi</option>
                <option value="Noida">Noida</option>
                <option value="Greater Noida">Greater Noida</option>
                <option value="Gurugram">Gurugram</option>
                <option value="Any NCR">Any NCR</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Preferred Stream:</label>
              <select
                value={preferredStream}
                onChange={(e) => setPreferredStream(e.target.value)}
                className="w-full p-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600"
              >
                {STREAMS_DATA.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name.split('–')[0]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Target Career:</label>
              <select
                value={targetCareer}
                onChange={(e) => setTargetCareer(e.target.value)}
                className="w-full p-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600"
              >
                {CAREERS_DATA.map((c) => (
                  <option key={c.id} value={c.title}>
                    {c.title}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2 lg:col-span-3">
              <label className="block text-xs font-semibold text-slate-600 mb-1">My Personal Notes & Targets:</label>
              <textarea
                rows={2}
                value={personalNotes}
                onChange={(e) => setPersonalNotes(e.target.value)}
                placeholder="Target colleges, exam dates, personal goals..."
                className="w-full p-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600"
              />
            </div>

            <div className="sm:col-span-2 lg:col-span-3 flex justify-end gap-2 pt-2">
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-xs cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" />
                <span>Save Profile Changes</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* 4 Dashboard Metric Tiles */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-1">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
            Preferred Stream
          </span>
          <span className="text-base font-extrabold text-blue-700 block truncate">
            {streamInfo.category}
          </span>
          <span className="text-xs text-slate-500 block truncate">
            {streamInfo.name.split('–')[0]}
          </span>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-1">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
            Target Career
          </span>
          <span className="text-base font-extrabold text-purple-700 block truncate">
            {user.targetCareer || 'Engineering / IT'}
          </span>
          <span className="text-xs text-slate-500 block">High growth avenue</span>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-1">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
            Shortlisted Colleges
          </span>
          <span className="text-base font-extrabold font-mono text-slate-900 block">
            {user.bookmarkedCollegeIds.length} Colleges
          </span>
          <span className="text-xs text-slate-500 block">In Delhi, Noida & Gurugram</span>
        </div>

        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-xs space-y-1">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
            Account Security
          </span>
          <span className="text-base font-extrabold text-emerald-700 block flex items-center gap-1">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Encrypted</span>
          </span>
          <span className="text-xs text-slate-500 block font-mono">PBKDF2/SHA-256</span>
        </div>
      </div>

      {/* Main 2-Column Dashboard Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Column (8 cols): Stream Assessment & Shortlisted Colleges */}
        <div className="lg:col-span-8 space-y-6">
          {/* Stream Assessment Card */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-blue-600 uppercase tracking-wide">
                  Stream Guidance Status
                </span>
                <h3 className="text-lg font-bold font-display text-slate-900 mt-0.5">
                  Your Stream Focus: {streamInfo.name}
                </h3>
              </div>
              <button
                onClick={() => onNavigate('quiz')}
                className="text-xs font-semibold text-blue-600 hover:text-blue-800 cursor-pointer"
              >
                Retake Assessment →
              </button>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              {streamInfo.tagline}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs">
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                <span className="font-bold text-slate-800 block mb-1">Key Subjects:</span>
                <p className="text-slate-600">{streamInfo.coreSubjects.join(', ')}</p>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                <span className="font-bold text-slate-800 block mb-1">Top Career Options:</span>
                <p className="text-slate-600">{streamInfo.topCareers.slice(0, 4).join(', ')}</p>
              </div>
            </div>
          </div>

          {/* Shortlisted Colleges Section */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wide">
                  My Shortlist ({bookmarkedColleges.length})
                </span>
                <h3 className="text-lg font-bold font-display text-slate-900 mt-0.5">
                  Saved Colleges in Delhi NCR
                </h3>
              </div>

              <button
                onClick={() => onNavigate('colleges')}
                className="text-xs font-semibold text-blue-600 hover:text-blue-800 cursor-pointer"
              >
                Browse All Colleges →
              </button>
            </div>

            {bookmarkedColleges.length === 0 ? (
              <div className="py-8 text-center text-slate-400 space-y-2">
                <Bookmark className="w-8 h-8 mx-auto opacity-40" />
                <p className="text-xs">No colleges shortlisted yet.</p>
                <button
                  onClick={() => onNavigate('colleges')}
                  className="text-xs text-blue-600 font-semibold hover:underline"
                >
                  Explore and bookmark colleges
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {bookmarkedColleges.map((col) => (
                  <div
                    key={col.id}
                    className="p-4 rounded-xl border border-slate-200 hover:border-blue-300 transition-all bg-slate-50/50 flex flex-col justify-between"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-[10px] text-slate-500">
                        <span className="font-semibold text-blue-600">{col.location}</span>
                        <span className="font-mono font-bold">NIRF {col.nirfRank.rank}</span>
                      </div>
                      <h4 className="text-sm font-bold text-slate-900 leading-snug">
                        {col.shortName || col.name}
                      </h4>
                      <div className="text-xs text-slate-600 flex justify-between pt-1">
                        <span>Tuition:</span>
                        <span className="font-mono font-semibold">{col.annualFeeRange.display.split('(')[0]}</span>
                      </div>
                      <div className="text-xs text-slate-600 flex justify-between">
                        <span>Avg Placement:</span>
                        <span className="font-mono font-bold text-emerald-700">₹{col.placements.averagePackageLPA} LPA</span>
                      </div>
                    </div>

                    <button
                      onClick={() => onViewCollege(col.id)}
                      className="mt-3 pt-2 border-t border-slate-200 text-xs font-semibold text-blue-600 hover:text-blue-800 text-left cursor-pointer"
                    >
                      View Details & Admissions →
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Column (4 cols): Quick Roadmap, Notes & Account Security */}
        <div className="lg:col-span-4 space-y-6">
          {/* Quick Roadmap Milestone Launcher */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
            <span className="text-xs font-bold text-purple-600 uppercase tracking-wide">
              Career Roadmap
            </span>
            <h3 className="text-base font-bold font-display text-slate-900">
              {user.targetCareer || 'Career Roadmap'}
            </h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Step-by-step milestones from Class 10 foundations to undergraduate internships and campus placements.
            </p>

            <button
              onClick={() => onNavigate('roadmaps')}
              className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 text-xs font-semibold text-white bg-purple-600 hover:bg-purple-700 rounded-xl shadow-xs transition-colors cursor-pointer"
            >
              <span>Open Roadmap Tracker</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Student Personal Notes */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-3">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wide block">
              Personal Study & College Notes
            </span>
            <p className="text-xs text-slate-600 italic bg-slate-50 p-3 rounded-xl border border-slate-100 min-h-[70px]">
              {user.notes ? `"${user.notes}"` : 'No personal notes added yet. Click "Edit Profile" above to save your goals.'}
            </p>
          </div>

          {/* Account & Password Security */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Lock className="w-4 h-4 text-slate-500" />
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800">
                  Security Settings
                </h4>
              </div>
              <button
                onClick={() => setIsChangingPassword(!isChangingPassword)}
                className="text-xs text-blue-600 font-semibold hover:underline cursor-pointer"
              >
                {isChangingPassword ? 'Cancel' : 'Change Password'}
              </button>
            </div>

            {isChangingPassword ? (
              <form onSubmit={handleChangePassword} className="space-y-3 pt-2">
                {passwordMsg && (
                  <div
                    className={`p-2 rounded text-xs ${
                      passwordMsg.type === 'success'
                        ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                        : 'bg-rose-50 text-rose-800 border border-rose-200'
                    }`}
                  >
                    {passwordMsg.text}
                  </div>
                )}
                <div>
                  <label className="block text-[11px] text-slate-600 font-semibold mb-1">
                    Current Password:
                  </label>
                  <input
                    type="password"
                    required
                    value={oldPassword}
                    onChange={(e) => setOldPassword(e.target.value)}
                    className="w-full p-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-slate-600 font-semibold mb-1">
                    New Password:
                  </label>
                  <input
                    type="password"
                    required
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Min 6 characters"
                    className="w-full p-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-600"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
                >
                  Update Password
                </button>
              </form>
            ) : (
              <div className="text-xs text-slate-500 space-y-1">
                <div>Account: <span className="font-mono font-bold text-slate-700">@{user.username}</span></div>
                <div>Created: <span className="text-slate-700">{new Date(user.createdAt).toLocaleDateString()}</span></div>
                <div className="text-[11px] text-emerald-700 pt-1">
                  ✓ Protected with PBKDF2 salting and SHA-256
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
