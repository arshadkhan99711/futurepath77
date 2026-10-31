import React from 'react';
import { Compass, BookOpen, MapPin, Sparkles, Scale, Bookmark, User, LogIn, LogOut, LayoutDashboard } from 'lucide-react';
import { StudentUserData } from '../services/auth';

interface NavbarProps {
  activeTab: 'home' | 'quiz' | 'careers' | 'roadmaps' | 'colleges' | 'matcher' | 'dashboard';
  setActiveTab: (tab: 'home' | 'quiz' | 'careers' | 'roadmaps' | 'colleges' | 'matcher' | 'dashboard') => void;
  compareCount: number;
  openCompare: () => void;
  bookmarkCount: number;
  openBookmarks: () => void;
  currentUser: StudentUserData | null;
  onLogout: () => void;
  onOpenAuthModal?: (mode: 'login' | 'register') => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  compareCount,
  openCompare,
  bookmarkCount,
  openBookmarks,
  currentUser,
  onLogout,
  onOpenAuthModal
}) => {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-8 h-16">
          {/* Zone 1: Single Brand Wordmark */}
          <button
            onClick={() => setActiveTab('home')}
            className="flex items-center gap-2.5 text-left text-blue-900 group cursor-pointer whitespace-nowrap shrink-0"
          >
            <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold text-lg shadow-sm group-hover:bg-blue-700 transition-colors">
              FP
            </div>
            <span className="text-xl font-bold font-display tracking-tight text-slate-900">
              FuturePath
            </span>
          </button>

          {/* Zone 2: 4-5 Clean single-line text navigation links */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-600">
            <button
              onClick={() => setActiveTab('quiz')}
              className={`hover:text-blue-600 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'quiz' ? 'text-blue-600 font-semibold' : ''
              }`}
            >
              Stream Quiz
            </button>
            <button
              onClick={() => setActiveTab('careers')}
              className={`hover:text-blue-600 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'careers' ? 'text-blue-600 font-semibold' : ''
              }`}
            >
              Career Explorer
            </button>
            <button
              onClick={() => setActiveTab('roadmaps')}
              className={`hover:text-blue-600 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'roadmaps' ? 'text-blue-600 font-semibold' : ''
              }`}
            >
              Roadmaps
            </button>
            <button
              onClick={() => setActiveTab('colleges')}
              className={`hover:text-blue-600 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'colleges' ? 'text-blue-600 font-semibold' : ''
              }`}
            >
              NCR Colleges
            </button>
            <button
              onClick={() => setActiveTab('matcher')}
              className={`hover:text-purple-600 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeTab === 'matcher' ? 'text-purple-600 font-semibold' : ''
              }`}
            >
              Best College Finder
            </button>
            {currentUser && (
              <button
                onClick={() => setActiveTab('dashboard')}
                className={`hover:text-blue-600 transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5 ${
                  activeTab === 'dashboard' ? 'text-blue-600 font-semibold' : ''
                }`}
              >
                <LayoutDashboard className="w-3.5 h-3.5" />
                <span>Dashboard</span>
              </button>
            )}
          </nav>

          {/* Zone 3: 1 Primary Action Area */}
          <div className="flex items-center gap-2.5 shrink-0">
            {compareCount > 0 && (
              <button
                onClick={openCompare}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Scale className="w-3.5 h-3.5 text-blue-600" />
                <span>Compare</span>
                <span className="w-4 h-4 rounded-full bg-blue-600 text-white text-[10px] flex items-center justify-center font-bold">
                  {compareCount}
                </span>
              </button>
            )}

            <button
              onClick={openBookmarks}
              title="Saved Colleges"
              className="relative p-2 text-slate-600 hover:text-blue-600 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
            >
              <Bookmark className="w-4 h-4" />
              {bookmarkCount > 0 && (
                <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-blue-600"></span>
              )}
            </button>

            {currentUser ? (
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  onClick={() => setActiveTab('dashboard')}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  title="Open Student Dashboard"
                >
                  <User className="w-3.5 h-3.5 text-blue-600" />
                  <span className="max-w-[100px] truncate">@{currentUser.username}</span>
                </button>

                <button
                  onClick={onLogout}
                  title="Sign Out of FuturePath"
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <LogOut className="w-3.5 h-3.5 text-rose-600" />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <button
                onClick={() => onOpenAuthModal && onOpenAuthModal('login')}
                className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:text-blue-600 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <LogIn className="w-3.5 h-3.5 text-slate-500" />
                <span>Sign In</span>
              </button>
            )}

            <button
              onClick={() => setActiveTab('quiz')}
              className="px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-xs hover:shadow-sm transition-all cursor-pointer whitespace-nowrap shrink-0"
            >
              Find My Stream
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Sub-Navigation Bar */}
      <div className="lg:hidden flex items-center overflow-x-auto gap-3.5 px-4 py-2 border-t border-slate-100 bg-slate-50/70 text-xs text-slate-600 font-medium">
        <button
          onClick={() => setActiveTab('quiz')}
          className={`whitespace-nowrap shrink-0 ${activeTab === 'quiz' ? 'text-blue-600 font-bold' : ''}`}
        >
          Stream Quiz
        </button>
        <span className="text-slate-300">·</span>
        <button
          onClick={() => setActiveTab('careers')}
          className={`whitespace-nowrap shrink-0 ${activeTab === 'careers' ? 'text-blue-600 font-bold' : ''}`}
        >
          Careers
        </button>
        <span className="text-slate-300">·</span>
        <button
          onClick={() => setActiveTab('roadmaps')}
          className={`whitespace-nowrap shrink-0 ${activeTab === 'roadmaps' ? 'text-blue-600 font-bold' : ''}`}
        >
          Roadmaps
        </button>
        <span className="text-slate-300">·</span>
        <button
          onClick={() => setActiveTab('colleges')}
          className={`whitespace-nowrap shrink-0 ${activeTab === 'colleges' ? 'text-blue-600 font-bold' : ''}`}
        >
          Colleges
        </button>
        <span className="text-slate-300">·</span>
        <button
          onClick={() => setActiveTab('matcher')}
          className={`whitespace-nowrap shrink-0 ${activeTab === 'matcher' ? 'text-purple-600 font-bold' : ''}`}
        >
          Matcher
        </button>
        <span className="text-slate-300">·</span>
        {currentUser ? (
          <>
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`whitespace-nowrap shrink-0 ${activeTab === 'dashboard' ? 'text-blue-600 font-bold' : ''}`}
            >
              Dashboard
            </button>
            <span className="text-slate-300">·</span>
            <button
              onClick={onLogout}
              className="whitespace-nowrap shrink-0 text-rose-600 font-bold flex items-center gap-1 cursor-pointer"
            >
              <LogOut className="w-3 h-3" />
              <span>Logout</span>
            </button>
          </>
        ) : (
          <button
            onClick={() => onOpenAuthModal && onOpenAuthModal('login')}
            className="whitespace-nowrap shrink-0 text-blue-600 font-semibold"
          >
            Sign In
          </button>
        )}
      </div>
    </header>
  );
};
