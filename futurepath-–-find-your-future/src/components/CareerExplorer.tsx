import React, { useState, useMemo } from 'react';
import { CAREERS_DATA, Career } from '../data/database';
import { Search, ExternalLink, ArrowRight, X, Briefcase, GraduationCap, Award, Compass, Sparkles } from 'lucide-react';

interface CareerExplorerProps {
  initialStreamFilter?: string;
  onGenerateRoadmap: (careerId: string) => void;
  onFindColleges: (careerTitle: string) => void;
  onBack?: () => void;
}

export const CareerExplorer: React.FC<CareerExplorerProps> = ({
  initialStreamFilter,
  onGenerateRoadmap,
  onFindColleges,
  onBack
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStream, setSelectedStream] = useState<string>(initialStreamFilter || 'all');
  const [selectedCluster, setSelectedCluster] = useState<string>('all');
  const [activeCareerModal, setActiveCareerModal] = useState<Career | null>(null);

  // Extract unique clusters
  const clusters = useMemo(() => {
    const list = Array.from(new Set(CAREERS_DATA.map((c) => c.cluster)));
    return ['all', ...list];
  }, []);

  // Filtered careers
  const filteredCareers = useMemo(() => {
    return CAREERS_DATA.filter((career) => {
      const matchesSearch =
        searchTerm === '' ||
        career.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        career.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        career.keySkills.some((s) => s.toLowerCase().includes(searchTerm.toLowerCase())) ||
        career.entranceExams.some((e) => e.name.toLowerCase().includes(searchTerm.toLowerCase()));

      const matchesStream =
        selectedStream === 'all' || career.relevantStreams.includes(selectedStream);

      const matchesCluster =
        selectedCluster === 'all' || career.cluster === selectedCluster;

      return matchesSearch && matchesStream && matchesCluster;
    });
  }, [searchTerm, selectedStream, selectedCluster]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      {/* Header */}
      <div className="space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-blue-50 text-blue-700 text-xs font-semibold">
          <Compass className="w-4 h-4" />
          <span>Interactive Career Directory</span>
        </div>
        <h1 className="text-3xl font-extrabold font-display text-slate-900">
          Explore 30+ High-Impact Careers
        </h1>
        <p className="text-base text-slate-600 max-w-2xl leading-relaxed">
          Discover which Class 11–12 subjects, degrees, and national entrance exams lead to each profession.
          Click any career to see its full pathway, alternative routes, and official regulatory links.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
        {/* Search input */}
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by career, required skill, entrance exam (JEE, NEET, CUET, CLAT), or degree..."
            className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-600 focus:bg-white transition-colors"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Stream Filter Buttons */}
        <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-slate-100">
          <span className="text-xs font-semibold text-slate-500 mr-1">Filter Stream:</span>
          {[
            { id: 'all', label: 'All Streams' },
            { id: 'pcm', label: 'Science (PCM)' },
            { id: 'pcb', label: 'Science (PCB)' },
            { id: 'pcmb', label: 'Science (PCMB)' },
            { id: 'comm-math', label: 'Commerce (Math)' },
            { id: 'comm-nonmath', label: 'Commerce (Non-Math)' },
            { id: 'arts', label: 'Arts & Humanities' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedStream(tab.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                selectedStream === tab.id
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Career Cluster Tabs */}
        <div className="flex items-center overflow-x-auto gap-2 pt-1">
          <span className="text-xs font-semibold text-slate-500 mr-1 shrink-0">Field:</span>
          {clusters.map((cluster) => (
            <button
              key={cluster}
              onClick={() => setSelectedCluster(cluster)}
              className={`px-2.5 py-1 text-xs rounded-md whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                selectedCluster === cluster
                  ? 'bg-slate-900 text-white font-medium'
                  : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
              }`}
            >
              {cluster === 'all' ? 'All Fields' : cluster}
            </button>
          ))}
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between text-xs text-slate-500">
        <span>Showing {filteredCareers.length} career options</span>
        {(searchTerm || selectedStream !== 'all' || selectedCluster !== 'all') && (
          <button
            onClick={() => {
              setSearchTerm('');
              setSelectedStream('all');
              setSelectedCluster('all');
            }}
            className="text-blue-600 hover:underline font-semibold cursor-pointer"
          >
            Clear all filters
          </button>
        )}
      </div>

      {/* Career Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCareers.map((career) => (
          <div
            key={career.id}
            className="bg-white rounded-xl border border-slate-200 hover:border-blue-400 hover:shadow-md transition-all p-6 flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-xs font-semibold text-blue-600 tracking-wide uppercase">
                    {career.cluster}
                  </span>
                  <h3 className="text-lg font-bold font-display text-slate-900 mt-1 leading-snug">
                    {career.title}
                  </h3>
                </div>
              </div>

              <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">
                {career.description}
              </p>

              {/* Class 11-12 Subjects Preview */}
              <div className="space-y-1.5 pt-2 border-t border-slate-100 text-xs">
                <div className="text-slate-500">
                  <span className="font-semibold text-slate-700">Class 11–12 Subjects:</span>{' '}
                  {career.class11_12Subjects.slice(0, 3).join(', ')}
                </div>
                <div className="text-slate-500">
                  <span className="font-semibold text-slate-700">Starting Salary:</span>{' '}
                  <span className="font-mono text-slate-800 font-medium">{career.averageStartingSalary.split('(')[0]}</span>
                </div>
              </div>

              {/* Key Skills */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {career.keySkills.slice(0, 3).map((skill, idx) => (
                  <span
                    key={idx}
                    className="text-[11px] bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Card Footer Actions */}
            <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
              <button
                onClick={() => setActiveCareerModal(career)}
                className="text-xs font-semibold text-blue-600 hover:text-blue-800 flex items-center gap-1 cursor-pointer"
              >
                <span>Full Details</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={() => onGenerateRoadmap(career.id)}
                className="px-3 py-1.5 text-xs font-semibold text-slate-700 hover:text-white bg-slate-100 hover:bg-slate-900 rounded-lg transition-colors cursor-pointer"
              >
                View Roadmap
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Career Detail Modal */}
      {activeCareerModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 p-6 sm:p-8 space-y-6 animate-in fade-in zoom-in-95 duration-150">
            {/* Modal Header */}
            <div className="flex items-start justify-between pb-4 border-b border-slate-100">
              <div>
                <span className="text-xs font-bold text-blue-600 uppercase tracking-wide">
                  {activeCareerModal.cluster}
                </span>
                <h2 className="text-2xl font-extrabold font-display text-slate-900 mt-1">
                  {activeCareerModal.title}
                </h2>
                <div className="flex items-center gap-2 text-xs text-slate-500 mt-1">
                  <span>Starting: {activeCareerModal.averageStartingSalary}</span>
                  <span aria-hidden="true">·</span>
                  <span>Environment: {activeCareerModal.workEnvironment}</span>
                </div>
              </div>
              <button
                onClick={() => setActiveCareerModal(null)}
                className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Description */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                Overview & Industry Scope
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                {activeCareerModal.description}
              </p>
            </div>

            {/* Subjects & Degrees Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 p-5 rounded-xl border border-slate-200">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Required Class 11–12 Subjects
                </span>
                <ul className="mt-2 space-y-1 text-sm text-slate-800">
                  {activeCareerModal.class11_12Subjects.map((sub, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-600"></span>
                      <span>{sub}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Degrees & Qualifications
                </span>
                <ul className="mt-2 space-y-1 text-sm text-slate-800">
                  {activeCareerModal.qualificationsAndDegrees.map((deg, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-purple-600"></span>
                      <span>{deg}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Entrance Examinations */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                Accepted National Entrance Examinations
              </h3>
              <div className="space-y-2">
                {activeCareerModal.entranceExams.map((exam, i) => (
                  <div
                    key={i}
                    className="p-3 bg-white rounded-lg border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-slate-900">{exam.name}</span>
                        <span className="text-xs text-slate-500">({exam.conductingBody})</span>
                      </div>
                      <p className="text-xs text-slate-600 mt-0.5">{exam.description}</p>
                    </div>
                    {exam.link && (
                      <a
                        href={exam.link}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-800 whitespace-nowrap shrink-0"
                      >
                        <span>Official Portal</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Step-by-Step Educational Pathway */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                Typical Education Pathway
              </h3>
              <div className="space-y-2">
                {activeCareerModal.educationPathway.map((step, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-slate-700">
                    <span className="font-mono font-bold text-blue-600 shrink-0">0{idx + 1}.</span>
                    <span>{step}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Alternative Routes & NCR Colleges */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="border border-slate-200 p-4 rounded-xl">
                <span className="text-xs font-bold uppercase tracking-wide text-slate-500">
                  Alternative Pivot Routes
                </span>
                <ul className="mt-2 space-y-1 text-xs text-slate-600">
                  {activeCareerModal.alternativeRoutes.map((route, i) => (
                    <li key={i}>• {route}</li>
                  ))}
                </ul>
              </div>

              <div className="border border-slate-200 p-4 rounded-xl">
                <span className="text-xs font-bold uppercase tracking-wide text-slate-500">
                  Top Colleges in Delhi NCR
                </span>
                <div className="mt-2 flex flex-wrap gap-1 text-xs text-slate-700">
                  {activeCareerModal.popularCollegesInNCR.map((col, i) => (
                    <span key={i} className="bg-slate-100 px-2 py-0.5 rounded-md font-medium">
                      {col}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Official Authority Links */}
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
              <span className="text-xs font-bold uppercase tracking-wide text-slate-500 block mb-2">
                Official Links for Checking Current Eligibility
              </span>
              <div className="flex flex-wrap gap-4 text-xs font-semibold text-blue-600">
                {activeCareerModal.officialLinks.map((link, i) => (
                  <a
                    key={i}
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:underline"
                  >
                    <span>{link.title}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                ))}
              </div>
            </div>

            {/* Modal Bottom Actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-100">
              <button
                onClick={() => {
                  const careerTitle = activeCareerModal.title;
                  setActiveCareerModal(null);
                  onFindColleges(careerTitle);
                }}
                className="px-4 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
              >
                Find NCR Colleges for this Career
              </button>

              <button
                onClick={() => {
                  const careerId = activeCareerModal.id;
                  setActiveCareerModal(null);
                  onGenerateRoadmap(careerId);
                }}
                className="px-5 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-xs transition-colors cursor-pointer"
              >
                Generate Step-by-Step Roadmap
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
