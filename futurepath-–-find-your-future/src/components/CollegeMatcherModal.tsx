import React, { useState } from 'react';
import { recommendColleges, StudentProfile, RecommendationResult } from '../services/collegeMatcher';
import { College } from '../data/database';
import { Sparkles, MapPin, IndianRupee, Building, Award, AlertCircle, ArrowRight, RotateCcw } from 'lucide-react';

interface CollegeMatcherModalProps {
  onSelectCollege: (college: College) => void;
  onAddToCompare: (college: College) => void;
  comparedIds: string[];
  onBack?: () => void;
}

export const CollegeMatcherModal: React.FC<CollegeMatcherModalProps> = ({
  onSelectCollege,
  onAddToCompare,
  comparedIds,
  onBack
}) => {
  const [profile, setProfile] = useState<StudentProfile>({
    targetCourse: 'B.Tech',
    preferredLocation: 'All',
    institutionType: 'All',
    maxAnnualFee: 0,
    class12Stream: 'pcm',
    class12Percentage: 80,
    entranceExam: 'JEE Main',
    entranceScoreOrRank: '',
    needsHostel: false,
    needsScholarship: false
  });

  const [results, setResults] = useState<RecommendationResult | null>(null);
  const [hasEvaluated, setHasEvaluated] = useState(false);
  const [activeCategoryTab, setActiveCategoryTab] = useState<'match' | 'ambitious' | 'alternative'>('match');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const evaluated = recommendColleges(profile);
    setResults(evaluated);
    setHasEvaluated(true);
  };

  const handleReset = () => {
    setHasEvaluated(false);
    setResults(null);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      {/* Title */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-purple-50 text-purple-700 text-xs font-semibold">
          <Sparkles className="w-4 h-4" />
          <span>Personalized College Discovery Engine</span>
        </div>
        <h1 className="text-3xl font-extrabold font-display text-slate-900">
          Find My Best College in Delhi NCR
        </h1>
        <p className="text-sm text-slate-600 max-w-2xl leading-relaxed">
          Provide your preferred degree, budget, Class 12 marks, and entrance exam credentials.
          We categorize colleges into Ambitious, Match, and Alternative institutions.
        </p>
      </div>

      {!hasEvaluated ? (
        /* Form Section */
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-10">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Target Course */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                  1. Target Course or Degree:
                </label>
                <select
                  value={profile.targetCourse}
                  onChange={(e) => setProfile({ ...profile, targetCourse: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-900 focus:outline-none focus:border-purple-600"
                >
                  <option value="B.Tech">B.Tech (Engineering & Tech)</option>
                  <option value="MBBS">MBBS / Healthcare</option>
                  <option value="B.Com">B.Com / Accounting</option>
                  <option value="BA">BA (Hons) / Humanities / Pol Sci</option>
                  <option value="Law">Law (BA LLB / BBA LLB)</option>
                  <option value="BBA">BBA (Business Administration)</option>
                  <option value="BCA">BCA (Computer Applications)</option>
                  <option value="Design">B.Des (Design / Fashion)</option>
                  <option value="B.Arch">B.Arch (Architecture)</option>
                  <option value="Any">Open to Any Course</option>
                </select>
              </div>

              {/* Location Preference */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                  2. Preferred NCR Location:
                </label>
                <select
                  value={profile.preferredLocation}
                  onChange={(e) =>
                    setProfile({
                      ...profile,
                      preferredLocation: e.target.value as StudentProfile['preferredLocation']
                    })
                  }
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-900 focus:outline-none focus:border-purple-600"
                >
                  <option value="All">All Delhi NCR (Delhi, Noida, GN, Gurugram)</option>
                  <option value="Delhi">Delhi Only</option>
                  <option value="Noida">Noida Only</option>
                  <option value="Greater Noida">Greater Noida Only</option>
                  <option value="Gurugram">Gurugram Only</option>
                </select>
              </div>

              {/* Institution Type */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                  3. Institution Type:
                </label>
                <select
                  value={profile.institutionType}
                  onChange={(e) =>
                    setProfile({
                      ...profile,
                      institutionType: e.target.value as StudentProfile['institutionType']
                    })
                  }
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-900 focus:outline-none focus:border-purple-600"
                >
                  <option value="All">Open to Government & Private</option>
                  <option value="Government">Government / Public Only</option>
                  <option value="Private">Private Universities Only</option>
                </select>
              </div>

              {/* Annual Tuition Budget */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                  4. Maximum Annual Budget:
                </label>
                <select
                  value={profile.maxAnnualFee}
                  onChange={(e) =>
                    setProfile({ ...profile, maxAnnualFee: Number(e.target.value) })
                  }
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-900 focus:outline-none focus:border-purple-600"
                >
                  <option value={0}>Any Budget / No Limit</option>
                  <option value={50000}>Under ₹50,000 / year (Govt Colleges)</option>
                  <option value={150000}>Under ₹1.5 Lakh / year</option>
                  <option value={300000}>Under ₹3.0 Lakh / year</option>
                  <option value={500000}>Under ₹5.0 Lakh / year</option>
                </select>
              </div>

              {/* Class 12 Stream */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                  5. Class 12 Stream:
                </label>
                <select
                  value={profile.class12Stream}
                  onChange={(e) => setProfile({ ...profile, class12Stream: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-900 focus:outline-none focus:border-purple-600"
                >
                  <option value="pcm">Science (PCM)</option>
                  <option value="pcb">Science (PCB)</option>
                  <option value="pcmb">Science (PCMB)</option>
                  <option value="comm-math">Commerce with Math</option>
                  <option value="comm-nonmath">Commerce without Math</option>
                  <option value="arts">Arts / Humanities</option>
                </select>
              </div>

              {/* Class 12 Marks */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                  6. Expected / Actual Class 12 Score:
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="range"
                    min="50"
                    max="99"
                    value={profile.class12Percentage}
                    onChange={(e) =>
                      setProfile({ ...profile, class12Percentage: Number(e.target.value) })
                    }
                    className="flex-1 accent-purple-600 cursor-pointer"
                  />
                  <span className="font-mono font-bold text-sm text-slate-900 w-12 text-right">
                    {profile.class12Percentage}%
                  </span>
                </div>
              </div>

              {/* Entrance Examination */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                  7. Entrance Exam Taken / Planned:
                </label>
                <select
                  value={profile.entranceExam}
                  onChange={(e) => setProfile({ ...profile, entranceExam: e.target.value })}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-900 focus:outline-none focus:border-purple-600"
                >
                  <option value="JEE Main">JEE Main (Engineering)</option>
                  <option value="NEET UG">NEET UG (Medical)</option>
                  <option value="CUET UG">CUET UG (DU / Central Universities)</option>
                  <option value="CLAT">CLAT / AILET (Law)</option>
                  <option value="NATA">NATA / JEE Paper 2 (Architecture)</option>
                  <option value="UCEED">UCEED / NIFT (Design)</option>
                  <option value="None">None / Direct 12th Board Merit</option>
                </select>
              </div>

              {/* Score / Rank */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                  8. Score / Percentile / Rank (Optional):
                </label>
                <input
                  type="text"
                  value={profile.entranceScoreOrRank || ''}
                  onChange={(e) => setProfile({ ...profile, entranceScoreOrRank: e.target.value })}
                  placeholder="E.g., 94 percentile or Rank 25,000"
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:outline-none focus:border-purple-600"
                />
              </div>

              {/* Checkbox Options */}
              <div className="flex flex-col justify-center space-y-2 pt-2">
                <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={profile.needsHostel}
                    onChange={(e) => setProfile({ ...profile, needsHostel: e.target.checked })}
                    className="w-4 h-4 rounded text-purple-600 accent-purple-600 cursor-pointer"
                  />
                  <span>I need on-campus hostel accommodation</span>
                </label>

                <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={profile.needsScholarship}
                    onChange={(e) => setProfile({ ...profile, needsScholarship: e.target.checked })}
                    className="w-4 h-4 rounded text-purple-600 accent-purple-600 cursor-pointer"
                  />
                  <span>I need scholarship / financial aid support</span>
                </label>
              </div>
            </div>

            {/* Submit CTA */}
            <div className="pt-6 border-t border-slate-100 flex items-center justify-end">
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-purple-600 hover:bg-purple-700 rounded-xl shadow-md transition-all cursor-pointer"
              >
                <span>Generate Recommendations</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        </div>
      ) : (
        /* Recommendation Results View */
        <div className="space-y-6">
          {/* Controls Strip */}
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
                Target Profile:
              </span>
              <p className="text-sm font-bold text-slate-900">
                {profile.targetCourse} · {profile.preferredLocation} · {profile.class12Percentage}% Class 12 · {profile.entranceExam}
              </p>
            </div>

            <button
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer self-start sm:self-auto"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Modify Preferences</span>
            </button>
          </div>

          {/* 3 Categories Tab Navigation */}
          <div className="flex items-center gap-2 border-b border-slate-200 pb-2 overflow-x-auto">
            <button
              onClick={() => setActiveCategoryTab('match')}
              className={`px-4 py-2 text-xs font-bold rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                activeCategoryTab === 'match'
                  ? 'bg-emerald-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              2. Match Options ({results?.match.length || 0})
            </button>

            <button
              onClick={() => setActiveCategoryTab('ambitious')}
              className={`px-4 py-2 text-xs font-bold rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                activeCategoryTab === 'ambitious'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              1. Ambitious Options ({results?.ambitious.length || 0})
            </button>

            <button
              onClick={() => setActiveCategoryTab('alternative')}
              className={`px-4 py-2 text-xs font-bold rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                activeCategoryTab === 'alternative'
                  ? 'bg-purple-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              3. Alternative Options ({results?.alternative.length || 0})
            </button>
          </div>

          {/* Category Description Banner */}
          <div className="p-4 rounded-xl text-xs leading-relaxed border bg-white">
            {activeCategoryTab === 'ambitious' && (
              <div className="text-blue-900 border-blue-200">
                <span className="font-bold">Ambitious Options:</span> Premier institutions with
                intense national competition and highest cutoffs. Worth keeping as your top aspirational targets.
              </div>
            )}
            {activeCategoryTab === 'match' && (
              <div className="text-emerald-900 border-emerald-200">
                <span className="font-bold">Match Options:</span> Institutions where your expected
                percentage, entrance exam profile, and budget align realistically with past admissions trends.
              </div>
            )}
            {activeCategoryTab === 'alternative' && (
              <div className="text-purple-900 border-purple-200">
                <span className="font-bold">Alternative Options:</span> Dependable backup options
                offering great infrastructure, modern specialized curricula, and high return on investment.
              </div>
            )}
          </div>

          {/* College Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {(results ? results[activeCategoryTab] : []).map((college) => {
              const isCompared = comparedIds.includes(college.id);

              return (
                <div
                  key={college.id}
                  className="bg-white rounded-xl border border-slate-200 hover:border-purple-400 hover:shadow-md transition-all p-6 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-xs font-semibold text-purple-700 bg-purple-50 px-2.5 py-0.5 rounded-md">
                        {college.location} · {college.type}
                      </span>
                      <span className="text-xs font-mono font-bold text-slate-700">
                        NIRF {college.nirfRank.rank}
                      </span>
                    </div>

                    <h3 className="text-base font-bold font-display text-slate-900 leading-snug">
                      {college.name}
                    </h3>

                    <div className="text-xs text-slate-500 space-y-1">
                      <div className="flex justify-between">
                        <span>Tuition:</span>
                        <span className="font-mono font-bold text-slate-800">
                          {college.annualFeeRange.display.split('(')[0]}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Avg Placement:</span>
                        <span className="font-mono font-bold text-emerald-700">
                          ₹{college.placements.averagePackageLPA} LPA
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span>Hostel:</span>
                        <span>{college.hostel.available ? `₹${college.hostel.annualFee.toLocaleString()}/yr` : 'Day Scholar'}</span>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-slate-100">
                      <span className="text-[11px] font-semibold text-slate-600 block mb-1">
                        Courses:
                      </span>
                      <p className="text-xs text-slate-700 line-clamp-1">
                        {college.courses.map((c) => c.degree).join(', ')}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                    <button
                      onClick={() => onSelectCollege(college)}
                      className="text-xs font-semibold text-purple-700 hover:text-purple-900 cursor-pointer"
                    >
                      View Details
                    </button>

                    <button
                      onClick={() => onAddToCompare(college)}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                        isCompared
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-300'
                          : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                      }`}
                    >
                      {isCompared ? 'In Compare' : '+ Compare'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Admission Disclaimer */}
          <div className="flex items-start gap-3 p-4 bg-amber-50 rounded-xl border border-amber-200 text-xs text-amber-900 leading-relaxed">
            <AlertCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold">No Admission Guarantee:</span> Final admission strictly depends
              on official university eligibility guidelines, entrance test rank cutoffs, category reservation rules,
              and seat matrices published during official counseling rounds (JoSAA, JAC Delhi, DU CSAS, MCC, IPU).
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
