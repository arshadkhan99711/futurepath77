import React, { useState } from 'react';
import { authService, StudentUserData } from '../services/auth';
import {
  Lock,
  User,
  Eye,
  EyeOff,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  Compass,
  GraduationCap,
  BookOpen,
  Building2,
  Sparkles,
  Check,
  UserPlus,
  LogIn
} from 'lucide-react';

interface AuthPageProps {
  onLoginSuccess: (user: StudentUserData) => void;
}

export const AuthPage: React.FC<AuthPageProps> = ({ onLoginSuccess }) => {
  const [view, setView] = useState<'login' | 'register'>('login');

  // Login form state
  const [loginUsername, setLoginUsername] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showLoginPassword, setShowLoginPassword] = useState(false);

  // Register form state
  const [regFullName, setRegFullName] = useState('');
  const [regUsername, setRegUsername] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regConfirmPassword, setRegConfirmPassword] = useState('');
  const [regClass, setRegClass] = useState('Class 10');
  const [showRegPassword, setShowRegPassword] = useState(false);
  const [showRegConfirmPassword, setShowRegConfirmPassword] = useState(false);

  // Status & feedback
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Switch to Register form
  const handleGoToRegister = () => {
    setView('register');
    setErrorMsg(null);
    setSuccessMsg(null);
  };

  // Switch to Login form
  const handleGoToLogin = () => {
    setView('login');
    setErrorMsg(null);
    setSuccessMsg(null);
  };

  // Handle Login submission
  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setIsLoading(true);

    try {
      const res = await authService.login(loginUsername, loginPassword);
      if (res.success && res.user) {
        onLoginSuccess(res.user);
      } else {
        setErrorMsg(res.error || 'Invalid username or password. Please try again.');
      }
    } catch {
      setErrorMsg('An unexpected error occurred during sign in. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  // Handle Registration submission
  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    // Validation
    if (!regFullName.trim()) {
      setErrorMsg('Please enter your full name.');
      return;
    }

    if (!regUsername.trim()) {
      setErrorMsg('Please enter a unique username.');
      return;
    }

    if (regPassword.length < 6) {
      setErrorMsg('Password must be at least 6 characters long.');
      return;
    }

    if (regPassword !== regConfirmPassword) {
      setErrorMsg('Passwords do not match. Please ensure both passwords match.');
      return;
    }

    setIsLoading(true);

    try {
      // Register with autoLogin = false so we redirect back to login page
      const res = await authService.register(
        regUsername,
        regPassword,
        regFullName,
        regClass,
        false
      );

      if (res.success && res.user) {
        // Redirect back to login page as explicitly requested
        setView('login');
        setLoginUsername(res.user.username);
        setLoginPassword('');
        setSuccessMsg(
          `Account created successfully for @${res.user.username}! Please enter your password to sign in.`
        );

        // Reset registration fields
        setRegFullName('');
        setRegUsername('');
        setRegPassword('');
        setRegConfirmPassword('');
      } else {
        setErrorMsg(res.error || 'Registration failed. Please try a different username.');
      }
    } catch {
      setErrorMsg('An unexpected error occurred during registration. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  // Quick fill demo student helper
  const handleQuickDemo = async () => {
    setIsLoading(true);
    setErrorMsg(null);
    // Check if demo user exists, if not create one
    const demoUser = 'student_delhi';
    const demoPass = 'future123';
    const loginAttempt = await authService.login(demoUser, demoPass);
    if (loginAttempt.success && loginAttempt.user) {
      onLoginSuccess(loginAttempt.user);
    } else {
      // Register demo user
      await authService.register(demoUser, demoPass, 'Aarav Sharma', 'Class 10', true);
      const secondAttempt = await authService.login(demoUser, demoPass);
      if (secondAttempt.success && secondAttempt.user) {
        onLoginSuccess(secondAttempt.user);
      }
    }
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between selection:bg-blue-600 selection:text-white">
      {/* Brand Header */}
      <header className="bg-white border-b border-slate-200 py-3.5 px-4 sm:px-6 lg:px-8 shadow-2xs">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold text-lg shadow-sm">
              FP
            </div>
            <div>
              <span className="text-xl font-bold font-display tracking-tight text-slate-900 block leading-none">
                FuturePath
              </span>
              <span className="text-[10px] text-slate-500 font-medium tracking-wide">
                Find Your Future
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs font-semibold text-slate-600 bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200">
            <ShieldCheck className="w-4 h-4 text-blue-600" />
            <span className="hidden sm:inline">Protected Portal · Username & Password Only</span>
            <span className="sm:hidden">Protected Portal</span>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <div className="flex-1 flex items-center justify-center p-4 sm:p-6 lg:p-8">
        <div className="max-w-5xl w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Educational Value Showcase (Hidden on small screens, visible on large) */}
          <div className="hidden lg:flex lg:col-span-6 flex-col justify-center space-y-6 pr-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-blue-100/70 border border-blue-200 text-blue-800 text-xs font-bold w-fit">
              <Sparkles className="w-3.5 h-3.5 text-blue-600" />
              <span>India's Leading Student Career & Stream Navigator</span>
            </div>

            <div className="space-y-3">
              <h1 className="text-4xl font-extrabold font-display text-slate-900 tracking-tight leading-tight">
                Choose Your Stream. <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600">
                  Discover Your Future.
                </span>
              </h1>
              <p className="text-sm text-slate-600 leading-relaxed">
                Log in to access comprehensive post-Class 10 stream guidance, 30+ interactive career roadmaps, and verified admissions data for 30+ colleges across Delhi, Noida, Greater Noida, and Gurugram.
              </p>
            </div>

            {/* Feature Highlights Grid */}
            <div className="space-y-3 pt-2">
              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white border border-slate-200/80 shadow-2xs">
                <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 mt-0.5">
                  <Compass className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900">Unbiased Stream Selection Quiz</h4>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    Evaluate your strengths for Science (PCM/PCB/PCMB), Commerce (with/without Math), and Arts.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white border border-slate-200/80 shadow-2xs">
                <div className="w-8 h-8 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center shrink-0 mt-0.5">
                  <BookOpen className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900">30+ Verified Career Roadmaps</h4>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    Step-by-step milestones from Class 10 to graduation with exams, skills, and salaries.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white border border-slate-200/80 shadow-2xs">
                <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                  <Building2 className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900">Delhi NCR College Finder & 4-Way Comparison</h4>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    Real NIRF rankings, cutoff exams, verified fees, hostel costs, and placement statistics.
                  </p>
                </div>
              </div>
            </div>

            {/* Security Guarantee */}
            <div className="flex items-center gap-2 text-xs text-slate-500 pt-2">
              <Check className="w-4 h-4 text-emerald-600" />
              <span>No email or phone number required · Passwords salted & hashed with PBKDF2/SHA-256</span>
            </div>
          </div>

          {/* Right Column: Authentication Card (Login or Register) */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xl p-6 sm:p-8 w-full max-w-md space-y-6">
              
              {/* Form Mode Header */}
              {view === 'login' ? (
                <div className="space-y-1.5">
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-blue-700 bg-blue-50 px-2.5 py-1 rounded-md">
                    <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
                    <span>Username & Password Only</span>
                  </div>
                  <h2 className="text-2xl font-extrabold font-display text-slate-900">
                    Student Sign In
                  </h2>
                  <p className="text-xs text-slate-500">
                    Enter your username and password to access the FuturePath portal. No email needed.
                  </p>
                </div>
              ) : (
                <div className="space-y-1.5">
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-purple-700 bg-purple-50 px-2.5 py-1 rounded-md">
                    <UserPlus className="w-3.5 h-3.5 text-purple-600" />
                    <span>New Student Registration</span>
                  </div>
                  <h2 className="text-2xl font-extrabold font-display text-slate-900">
                    Create Student Account
                  </h2>
                  <p className="text-xs text-slate-500">
                    Sign up with your full name, unique username, and password. No email or phone number required.
                  </p>
                </div>
              )}

              {/* Feedback Notifications */}
              {successMsg && (
                <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 animate-in fade-in">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold block">Registration Successful!</span>
                    <span>{successMsg}</span>
                  </div>
                </div>
              )}

              {errorMsg && (
                <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800 animate-in fade-in">
                  <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {/* ===================== VIEW 1: LOGIN FORM ===================== */}
              {view === 'login' && (
                <form onSubmit={handleLoginSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                      Username:
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        required
                        value={loginUsername}
                        onChange={(e) => setLoginUsername(e.target.value)}
                        placeholder="Enter your username (e.g. aarav_delhi)"
                        autoCapitalize="none"
                        autoCorrect="off"
                        autoComplete="username"
                        className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-600 focus:bg-white transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                      Password:
                    </label>
                    <div className="relative">
                      <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type={showLoginPassword ? 'text' : 'password'}
                        required
                        value={loginPassword}
                        onChange={(e) => setLoginPassword(e.target.value)}
                        placeholder="Enter your password"
                        autoComplete="current-password"
                        className="w-full pl-10 pr-10 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-600 focus:bg-white transition-colors"
                      />
                      <button
                        type="button"
                        onClick={() => setShowLoginPassword(!showLoginPassword)}
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                        title={showLoginPassword ? 'Hide password' : 'Show password'}
                      >
                        {showLoginPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  {/* Sign In Primary Button */}
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full inline-flex items-center justify-center gap-2 py-3 text-xs font-bold uppercase tracking-wider text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-xs hover:shadow-sm transition-all cursor-pointer disabled:opacity-50"
                  >
                    <LogIn className="w-4 h-4" />
                    <span>{isLoading ? 'Signing In...' : 'Sign In to FuturePath'}</span>
                  </button>

                  {/* Divider */}
                  <div className="relative py-2 flex items-center justify-center">
                    <div className="border-t border-slate-200 w-full"></div>
                    <span className="bg-white px-3 text-[11px] font-semibold text-slate-400 absolute uppercase tracking-wider">
                      Don't have an account?
                    </span>
                  </div>

                  {/* Create Account Button */}
                  <button
                    type="button"
                    onClick={handleGoToRegister}
                    className="w-full inline-flex items-center justify-center gap-2 py-2.5 text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-xl transition-all cursor-pointer"
                  >
                    <UserPlus className="w-4 h-4 text-blue-600" />
                    <span>Create Account</span>
                  </button>

                  {/* Quick Demo Student Option */}
                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={handleQuickDemo}
                      disabled={isLoading}
                      className="w-full text-center text-[11px] font-semibold text-slate-500 hover:text-blue-600 transition-colors cursor-pointer py-1"
                    >
                      Instant Demo: Click to Sign In as Guest Student (@student_delhi)
                    </button>
                  </div>
                </form>
              )}

              {/* ===================== VIEW 2: REGISTER FORM ===================== */}
              {view === 'register' && (
                <form onSubmit={handleRegisterSubmit} className="space-y-3.5">
                  {/* Full Name */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                      Full Name:
                    </label>
                    <input
                      type="text"
                      required
                      value={regFullName}
                      onChange={(e) => setRegFullName(e.target.value)}
                      placeholder="e.g. Aarav Sharma"
                      className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-600 focus:bg-white transition-colors"
                    />
                  </div>

                  {/* Unique Username */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                      Unique Username:
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        required
                        value={regUsername}
                        onChange={(e) => setRegUsername(e.target.value)}
                        placeholder="Choose a username (e.g. aarav_delhi)"
                        autoCapitalize="none"
                        autoCorrect="off"
                        autoComplete="username"
                        className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-600 focus:bg-white transition-colors"
                      />
                    </div>
                    <span className="text-[10px] text-slate-400 mt-1 block">
                      Letters, numbers, underscores, and dots (min 3 chars). No email needed.
                    </span>
                  </div>

                  {/* Academic Stage */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                      Current Academic Stage:
                    </label>
                    <select
                      value={regClass}
                      onChange={(e) => setRegClass(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-xs font-semibold bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-600 cursor-pointer"
                    >
                      <option value="Class 10">Class 10 (Deciding Stream)</option>
                      <option value="Class 11">Class 11 (Foundations)</option>
                      <option value="Class 12">Class 12 (Targeting College & Entrance)</option>
                      <option value="College">College Undergraduate</option>
                    </select>
                  </div>

                  {/* Password */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                      Password:
                    </label>
                    <div className="relative">
                      <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type={showRegPassword ? 'text' : 'password'}
                        required
                        value={regPassword}
                        onChange={(e) => setRegPassword(e.target.value)}
                        placeholder="Set a password (min 6 characters)"
                        autoComplete="new-password"
                        className="w-full pl-10 pr-10 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-600 focus:bg-white transition-colors"
                      />
                      <button
                        type="button"
                        onClick={() => setShowRegPassword(!showRegPassword)}
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                        title={showRegPassword ? 'Hide password' : 'Show password'}
                      >
                        {showRegPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  {/* Confirm Password */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1">
                      Confirm Password:
                    </label>
                    <div className="relative">
                      <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type={showRegConfirmPassword ? 'text' : 'password'}
                        required
                        value={regConfirmPassword}
                        onChange={(e) => setRegConfirmPassword(e.target.value)}
                        placeholder="Re-type your password"
                        autoComplete="new-password"
                        className="w-full pl-10 pr-10 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-600 focus:bg-white transition-colors"
                      />
                      <button
                        type="button"
                        onClick={() => setShowRegConfirmPassword(!showRegConfirmPassword)}
                        className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                        title={showRegConfirmPassword ? 'Hide password' : 'Show password'}
                      >
                        {showRegConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  {/* Register Submit Button */}
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full inline-flex items-center justify-center gap-2 py-3 text-xs font-bold uppercase tracking-wider text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-xs hover:shadow-sm transition-all cursor-pointer disabled:opacity-50 mt-2"
                  >
                    <span>{isLoading ? 'Creating Account...' : 'Complete Registration'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  {/* Back to Login link */}
                  <div className="text-center pt-2">
                    <button
                      type="button"
                      onClick={handleGoToLogin}
                      className="text-xs font-semibold text-slate-600 hover:text-blue-600 transition-colors cursor-pointer"
                    >
                      Already have an account? <span className="text-blue-600 underline">Sign In</span>
                    </button>
                  </div>
                </form>
              )}

              {/* Zero-Email Privacy Guarantee Notice */}
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-[11px] text-slate-500 flex items-start gap-2.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>
                  <strong>100% Privacy:</strong> No email address or mobile phone number collected. Passwords are securely salted and hashed with PBKDF2/SHA-256.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-4 px-4 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>FuturePath – Find Your Future · Educational Guidance for Indian Students</span>
          <span className="text-slate-400">Delhi · Noida · Greater Noida · Gurugram</span>
        </div>
      </footer>
    </div>
  );
};
