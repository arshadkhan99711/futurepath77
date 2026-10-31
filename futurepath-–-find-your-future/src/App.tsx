import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { StreamQuiz } from './components/StreamQuiz';
import { CareerExplorer } from './components/CareerExplorer';
import { RoadmapGenerator } from './components/RoadmapGenerator';
import { CollegeFinder } from './components/CollegeFinder';
import { CollegeMatcherModal } from './components/CollegeMatcherModal';
import { CollegeDetailModal } from './components/CollegeDetailModal';
import { CollegeCompareModal } from './components/CollegeCompareModal';
import { ShortlistDrawer } from './components/ShortlistDrawer';
import { AuthModal } from './components/AuthModal';
import { Dashboard } from './components/Dashboard';
import { Footer } from './components/Footer';
import { COLLEGES_DATA, STREAMS_DATA, CAREERS_DATA, College, StreamInfo } from './data/database';
import { authService, StudentUserData } from './services/auth';
import { X, CheckCircle2, AlertCircle, ArrowLeft, LogIn } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'quiz' | 'careers' | 'roadmaps' | 'colleges' | 'matcher' | 'dashboard'>('home');
  const [tabHistory, setTabHistory] = useState<Array<'home' | 'quiz' | 'careers' | 'roadmaps' | 'colleges' | 'matcher' | 'dashboard'>>(['home']);
  const [streamFilterForCareers, setStreamFilterForCareers] = useState<string>('all');
  const [selectedRoadmapCareerId, setSelectedRoadmapCareerId] = useState<string>('software-engineering');
  const [collegeSearchQuery, setCollegeSearchQuery] = useState<string>('');

  // Authentication State (Username & Password only - persistent on refresh)
  const [currentUser, setCurrentUser] = useState<StudentUserData | null>(() => authService.getCurrentUser());

  // Pop-up Login Form State (Triggered when user clicks a topic)
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalTopicTitle, setAuthModalTopicTitle] = useState<string | undefined>(undefined);
  const [pendingAction, setPendingAction] = useState<(() => void) | null>(null);

  // Selected college for deep-dive modal
  const [activeCollegeModal, setActiveCollegeModal] = useState<College | null>(null);

  // Stream detail modal for homepage stream clicks
  const [activeStreamModal, setActiveStreamModal] = useState<StreamInfo | null>(null);

  // Comparison state (up to 4 colleges)
  const [comparedColleges, setComparedColleges] = useState<College[]>([]);
  const [isCompareModalOpen, setIsCompareModalOpen] = useState(false);

  // Bookmarking state
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('futurepath_bookmarks');
      return saved ? JSON.parse(saved) : ['iit-delhi', 'srcc-delhi'];
    } catch {
      return ['iit-delhi', 'srcc-delhi'];
    }
  });
  const [isShortlistDrawerOpen, setIsShortlistDrawerOpen] = useState(false);

  // Toast notifications
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3200);
  };

  // Sync bookmarks to localStorage and user profile if logged in
  useEffect(() => {
    try {
      localStorage.setItem('futurepath_bookmarks', JSON.stringify(bookmarkedIds));
      if (currentUser) {
        authService.updateProfile({ bookmarkedCollegeIds: bookmarkedIds });
      }
    } catch {}
  }, [bookmarkedIds, currentUser]);

  const toggleBookmark = (collegeId: string) => {
    if (bookmarkedIds.includes(collegeId)) {
      const updated = bookmarkedIds.filter((id) => id !== collegeId);
      setBookmarkedIds(updated);
      showToast('Removed from your Shortlist');
    } else {
      const updated = [...bookmarkedIds, collegeId];
      setBookmarkedIds(updated);
      showToast('Saved to your Shortlist');
    }
  };

  const handleAddToCompare = (college: College) => {
    const isAlready = comparedColleges.some((c) => c.id === college.id);

    if (isAlready) {
      setComparedColleges(comparedColleges.filter((c) => c.id !== college.id));
      showToast(`Removed ${college.shortName || college.name} from comparison`);
    } else {
      if (comparedColleges.length >= 4) {
        showToast('You can compare a maximum of 4 colleges at a time.');
        return;
      }
      setComparedColleges([...comparedColleges, college]);
      showToast(`Added ${college.shortName || college.name} to comparison (${comparedColleges.length + 1}/4)`);
    }
  };

  const handleRemoveCompare = (collegeId: string) => {
    setComparedColleges(comparedColleges.filter((c) => c.id !== collegeId));
  };

  const handleClearAllCompare = () => {
    setComparedColleges([]);
    setIsCompareModalOpen(false);
    showToast('Comparison cleared');
  };

  const bookmarkedColleges = COLLEGES_DATA.filter((c) => bookmarkedIds.includes(c.id));

  // Navigation handlers with history tracking
  const navigateTo = (newTab: 'home' | 'quiz' | 'careers' | 'roadmaps' | 'colleges' | 'matcher' | 'dashboard') => {
    if (newTab === activeTab) return;
    setTabHistory((prev) => [...prev, activeTab]);
    setActiveTab(newTab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGoBack = () => {
    if (tabHistory.length > 1) {
      const updated = [...tabHistory];
      updated.pop(); // Remove current
      const prev = updated[updated.length - 1];
      setTabHistory(updated);
      setActiveTab(prev || 'home');
    } else {
      setTabHistory(['home']);
      setActiveTab('home');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Protected action executor: If not logged in, prompt pop-up login form first; on correct login, show topic content!
  const executeWithAuth = (topicTitle: string, action: () => void) => {
    if (currentUser) {
      action();
    } else {
      setPendingAction(() => action);
      setAuthModalTopicTitle(topicTitle);
      setIsAuthModalOpen(true);
    }
  };

  const handleStartQuiz = () => {
    executeWithAuth('Stream Selection Quiz', () => {
      navigateTo('quiz');
    });
  };

  const handleExploreCareers = () => {
    executeWithAuth('Career Explorer', () => {
      setStreamFilterForCareers('all');
      navigateTo('careers');
    });
  };

  const handleExploreColleges = (keyword?: string) => {
    executeWithAuth('Delhi NCR Colleges', () => {
      if (keyword) {
        setCollegeSearchQuery(keyword);
      }
      navigateTo('colleges');
    });
  };

  const handleGenerateRoadmap = (careerId: string) => {
    const cr = CAREERS_DATA.find((c) => c.id === careerId);
    const title = cr ? `${cr.title} Roadmap` : 'Career Roadmap';
    executeWithAuth(title, () => {
      setSelectedRoadmapCareerId(careerId);
      navigateTo('roadmaps');
    });
  };

  const handleSelectStreamFromHome = (streamId: string) => {
    const st = STREAMS_DATA.find((s) => s.id === streamId);
    if (st) {
      executeWithAuth(st.name.split('–')[0].trim(), () => {
        setActiveStreamModal(st);
      });
    }
  };

  const handleSelectCollege = (col: College) => {
    executeWithAuth(col.shortName || col.name, () => {
      setActiveCollegeModal(col);
    });
  };

  const handleOpenCompare = () => {
    executeWithAuth('College Comparison Matrix', () => {
      setIsCompareModalOpen(true);
    });
  };

  const handleAuthSuccess = (user: StudentUserData) => {
    setCurrentUser(user);
    if (user.bookmarkedCollegeIds?.length) {
      setBookmarkedIds(Array.from(new Set([...bookmarkedIds, ...user.bookmarkedCollegeIds])));
    }
    showToast(`Welcome back, ${user.fullName || user.username}!`);
    setIsAuthModalOpen(false);

    // After correct login, show the topic content!
    if (pendingAction) {
      const actionToRun = pendingAction;
      setPendingAction(null);
      actionToRun();
    }
  };

  const handleLogout = () => {
    authService.logout();
    setCurrentUser(null);
    setTabHistory(['home']);
    setActiveTab('home');
    showToast('Signed out successfully.');
  };

  const handleUserUpdate = (updated: StudentUserData) => {
    setCurrentUser(updated);
    showToast('Student profile updated.');
  };

  const getTabLabel = (tab: typeof activeTab) => {
    switch (tab) {
      case 'quiz':
        return 'Stream Selection Quiz';
      case 'careers':
        return 'Career Explorer';
      case 'roadmaps':
        return 'Career Roadmaps';
      case 'colleges':
        return 'NCR Colleges';
      case 'matcher':
        return 'Best College Finder';
      case 'dashboard':
        return 'Student Dashboard';
      default:
        return 'Home';
    }
  };

  // Header and Navigation clicks: If clicking a topic tab, show pop-up login form if not logged in
  const handleNavTab = (tab: typeof activeTab) => {
    if (tab === 'home') {
      navigateTo('home');
      return;
    }
    const label = getTabLabel(tab);
    executeWithAuth(label, () => {
      navigateTo(tab);
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      {/* Top Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={handleNavTab}
        compareCount={comparedColleges.length}
        openCompare={handleOpenCompare}
        bookmarkCount={bookmarkedIds.length}
        openBookmarks={() => setIsShortlistDrawerOpen(true)}
        currentUser={currentUser}
        onLogout={handleLogout}
        onOpenAuthModal={() => {
          setAuthModalTopicTitle(undefined);
          setIsAuthModalOpen(true);
        }}
      />

      {/* Contextual Back Navigation Bar when not on Home */}
      {activeTab !== 'home' && (
        <div className="bg-white/90 backdrop-blur-xs border-b border-slate-200/80 sticky top-16 z-30 py-2.5 px-4 sm:px-6 lg:px-8 shadow-2xs no-print">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <button
              onClick={handleGoBack}
              className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 hover:text-blue-600 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg border border-slate-200 shadow-2xs transition-all cursor-pointer group"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-slate-500 group-hover:text-blue-600 group-hover:-translate-x-0.5 transition-all" />
              <span>Back</span>
            </button>

            <div className="text-[11px] text-slate-500 flex items-center gap-1.5 font-medium">
              <button
                onClick={() => {
                  setTabHistory(['home']);
                  setActiveTab('home');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="hover:text-slate-900 cursor-pointer text-slate-500"
              >
                Home
              </button>
              <span className="text-slate-300">/</span>
              <span className="font-semibold text-slate-800">{getTabLabel(activeTab)}</span>
            </div>
          </div>
        </div>
      )}

      {/* Main Tab Views */}
      <main className="flex-1">
        {activeTab === 'home' && (
          <div>
            <HeroSection
              onStartQuiz={handleStartQuiz}
              onExploreCareers={handleExploreCareers}
              onExploreColleges={() => handleExploreColleges()}
              onSelectStream={handleSelectStreamFromHome}
            />

            {/* Quick Feature Discovery Cards */}
            <section className="py-12 bg-white border-t border-slate-200">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {/* Card 1: Quiz */}
                  <div className="p-6 rounded-2xl bg-blue-50/60 border border-blue-100 flex flex-col justify-between">
                    <div className="space-y-2">
                      <span className="text-xs font-bold text-blue-700 uppercase tracking-wider">
                        Step 1 · Self Assessment
                      </span>
                      <h3 className="text-xl font-bold font-display text-slate-900">
                        Class 10 Stream Selection Quiz
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        10 scientifically designed questions on problem styles, math aptitude, and future ambitions.
                        Covers Science (PCM, PCB, PCMB), Commerce, and Arts without bias.
                      </p>
                    </div>
                    <button
                      onClick={handleStartQuiz}
                      className="mt-6 text-xs font-bold text-blue-600 hover:text-blue-800 text-left cursor-pointer"
                    >
                      Start Free 3-Minute Quiz →
                    </button>
                  </div>

                  {/* Card 2: Careers & Roadmaps */}
                  <div className="p-6 rounded-2xl bg-purple-50/60 border border-purple-100 flex flex-col justify-between">
                    <div className="space-y-2">
                      <span className="text-xs font-bold text-purple-700 uppercase tracking-wider">
                        Step 2 · Career Strategy
                      </span>
                      <h3 className="text-xl font-bold font-display text-slate-900">
                        30+ Careers & Roadmaps
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        Explore engineering, medicine, civil services, law, chartered accountancy, design, and AI.
                        Generate a milestone roadmap from Class 10 to graduation.
                      </p>
                    </div>
                    <button
                      onClick={handleExploreCareers}
                      className="mt-6 text-xs font-bold text-purple-600 hover:text-purple-800 text-left cursor-pointer"
                    >
                      Explore Career Directory →
                    </button>
                  </div>

                  {/* Card 3: Delhi NCR Colleges */}
                  <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between">
                    <div className="space-y-2">
                      <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                        Step 3 · Verified Institutions
                      </span>
                      <h3 className="text-xl font-bold font-display text-slate-900">
                        Delhi NCR College Finder
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        30+ real colleges in Delhi, Noida, Greater Noida, and Gurugram. Filter by fees, NIRF rank,
                        accepted entrance tests, and compare up to 4 side-by-side.
                      </p>
                    </div>
                    <button
                      onClick={() => handleExploreColleges()}
                      className="mt-6 text-xs font-bold text-slate-800 hover:text-blue-600 text-left cursor-pointer"
                    >
                      Find Verified Colleges →
                    </button>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {activeTab === 'quiz' && (
          <StreamQuiz
            onExploreCareersForStream={(streamId) => {
              setStreamFilterForCareers(streamId);
              navigateTo('careers');
            }}
            onExploreCollegesForStream={() => {
              navigateTo('colleges');
            }}
            onBack={handleGoBack}
          />
        )}

        {activeTab === 'careers' && (
          <CareerExplorer
            initialStreamFilter={streamFilterForCareers}
            onGenerateRoadmap={handleGenerateRoadmap}
            onFindColleges={handleExploreColleges}
            onBack={handleGoBack}
          />
        )}

        {activeTab === 'roadmaps' && (
          <RoadmapGenerator
            initialCareerId={selectedRoadmapCareerId}
            onExploreColleges={handleExploreColleges}
            onBack={handleGoBack}
          />
        )}

        {activeTab === 'colleges' && (
          <CollegeFinder
            initialSearch={collegeSearchQuery}
            onSelectCollege={handleSelectCollege}
            onAddToCompare={handleAddToCompare}
            comparedIds={comparedColleges.map((c) => c.id)}
            bookmarkedIds={bookmarkedIds}
            onToggleBookmark={toggleBookmark}
            onOpenCompare={handleOpenCompare}
            onBack={handleGoBack}
          />
        )}

        {activeTab === 'matcher' && (
          <CollegeMatcherModal
            onSelectCollege={handleSelectCollege}
            onAddToCompare={handleAddToCompare}
            comparedIds={comparedColleges.map((c) => c.id)}
            onBack={handleGoBack}
          />
        )}

        {activeTab === 'dashboard' && (
          currentUser ? (
            <Dashboard
              user={currentUser}
              onLogout={handleLogout}
              onNavigate={handleNavTab}
              onViewCollege={(id) => {
                const found = COLLEGES_DATA.find((c) => c.id === id);
                if (found) handleSelectCollege(found);
              }}
              onUserUpdate={handleUserUpdate}
            />
          ) : (
            <div className="py-20 text-center space-y-4">
              <h3 className="text-xl font-bold font-display text-slate-800">Sign In to View Dashboard</h3>
              <p className="text-xs text-slate-500">Log in with your username and password to track saved colleges and goals.</p>
              <button
                onClick={() => executeWithAuth('Student Dashboard', () => navigateTo('dashboard'))}
                className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold cursor-pointer"
              >
                Sign In
              </button>
            </div>
          )
        )}
      </main>

      {/* College Detailed Modal */}
      {activeCollegeModal && (
        <CollegeDetailModal
          college={activeCollegeModal}
          onClose={() => setActiveCollegeModal(null)}
          onAddToCompare={handleAddToCompare}
          isCompared={comparedColleges.some((c) => c.id === activeCollegeModal.id)}
          isBookmarked={bookmarkedIds.includes(activeCollegeModal.id)}
          onToggleBookmark={toggleBookmark}
        />
      )}

      {/* Stream Quick Info Modal (from Homepage clicks) */}
      {activeStreamModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 p-6 sm:p-8 space-y-6 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-start justify-between pb-4 border-b border-slate-100">
              <div>
                <span className="text-xs font-bold text-blue-600 uppercase tracking-wide">
                  {activeStreamModal.category}
                </span>
                <h2 className="text-xl sm:text-2xl font-bold font-display text-slate-900 mt-0.5">
                  {activeStreamModal.name}
                </h2>
                <p className="text-xs text-slate-500 mt-1">{activeStreamModal.tagline}</p>
              </div>
              <button
                onClick={() => setActiveStreamModal(null)}
                className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 text-xs text-slate-700">
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <span className="font-bold text-slate-900 block mb-1">Compulsory Core Subjects:</span>
                <p>{activeStreamModal.coreSubjects.join(', ')}</p>
                <span className="font-bold text-slate-900 block mt-2 mb-1">Recommended Electives:</span>
                <p>{activeStreamModal.electiveSubjects.join(', ')}</p>
              </div>

              <div>
                <span className="font-bold text-slate-900 block mb-1">Who is this stream ideal for?</span>
                <ul className="space-y-1 list-disc list-inside text-slate-600">
                  {activeStreamModal.suitableFor.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>

              <div>
                <span className="font-bold text-slate-900 block mb-1">Debunking Common Myths:</span>
                <ul className="space-y-1 text-slate-600">
                  {activeStreamModal.misconceptions.map((item, i) => (
                    <li key={i} className="p-2 bg-amber-50/70 rounded-lg border border-amber-100">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-slate-100">
              <button
                onClick={() => {
                  const sId = activeStreamModal.id;
                  setActiveStreamModal(null);
                  setStreamFilterForCareers(sId);
                  navigateTo('careers');
                }}
                className="px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors cursor-pointer"
              >
                Explore Careers for this Stream
              </button>

              <button
                onClick={() => setActiveStreamModal(null)}
                className="px-4 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Side-by-Side College Comparison Modal */}
      {isCompareModalOpen && (
        <CollegeCompareModal
          colleges={comparedColleges}
          onClose={() => setIsCompareModalOpen(false)}
          onRemoveCollege={handleRemoveCompare}
          onClearAll={handleClearAllCompare}
        />
      )}

      {/* Shortlist Drawer */}
      <ShortlistDrawer
        isOpen={isShortlistDrawerOpen}
        onClose={() => setIsShortlistDrawerOpen(false)}
        bookmarkedColleges={bookmarkedColleges}
        onRemoveBookmark={toggleBookmark}
        onSelectCollege={handleSelectCollege}
        onAddToCompare={handleAddToCompare}
        comparedIds={comparedColleges.map((c) => c.id)}
      />

      {/* Pop-up Login Form (Only username and password, no email - triggered on topic click) */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => {
          setIsAuthModalOpen(false);
          setPendingAction(null);
          setAuthModalTopicTitle(undefined);
        }}
        onAuthSuccess={handleAuthSuccess}
        topicTitle={authModalTopicTitle}
      />

      {/* Notification Toast */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white text-xs font-semibold px-4 py-2.5 rounded-xl shadow-lg border border-slate-800 animate-in fade-in slide-in-from-bottom duration-200 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Footer */}
      <Footer onNavigate={handleNavTab} />
    </div>
  );
}
