import React, { useState, useMemo } from 'react';
import { COLLEGES_DATA, College } from '../data/database';
import { Search, MapPin, Building2, Scale, Bookmark, ExternalLink, ArrowRight, X, Filter, Check, Award, SlidersHorizontal } from 'lucide-react';

interface CollegeFinderProps {
  initialSearch?: string;
  onSelectCollege: (college: College) => void;
  onAddToCompare: (college: College) => void;
  comparedIds: string[];
  bookmarkedIds: string[];
  onToggleBookmark: (collegeId: string) => void;
  onOpenCompare: () => void;
  onBack?: () => void;
}

export const CollegeFinder: React.FC<CollegeFinderProps> = ({
  initialSearch,
  onSelectCollege,
  onAddToCompare,
  comparedIds,
  bookmarkedIds,
  onToggleBookmark,
  onOpenCompare,
  onBack
}) => {
  const [searchTerm, setSearchTerm] = useState(initialSearch || '');
  const [selectedLocation, setSelectedLocation] = useState<string>('all');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [selectedCourse, setSelectedCourse] = useState<string>('all');
  const [selectedFeeRange, setSelectedFeeRange] = useState<string>('all');
  const [selectedExam, setSelectedExam] = useState<string>('all');
  const [onlyHostel, setOnlyHostel] = useState<boolean>(false);
  const [onlyScholarship, setOnlyScholarship] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<'nirf' | 'placement' | 'fee-asc' | 'name'>('nirf');

  // Filter logic
  const filteredColleges = useMemo(() => {
    return COLLEGES_DATA.filter((col) => {
      // Search
      const matchesSearch =
        searchTerm === '' ||
        col.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        col.shortName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        col.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
        col.courses.some((c) =>
          c.degree.toLowerCase().includes(searchTerm.toLowerCase()) ||
          c.specialization.toLowerCase().includes(searchTerm.toLowerCase())
        );

      // Location
      const matchesLocation =
        selectedLocation === 'all' || col.location.toLowerCase() === selectedLocation.toLowerCase();

      // Type
      const matchesType =
        selectedType === 'all' ||
        (selectedType === 'govt' ? col.isGovt : !col.isGovt);

      // Course
      const matchesCourse =
        selectedCourse === 'all' ||
        col.courses.some(
          (c) =>
            c.degree.toLowerCase().includes(selectedCourse.toLowerCase()) ||
            c.specialization.toLowerCase().includes(selectedCourse.toLowerCase())
        );

      // Fee Range
      const minFee = col.annualFeeRange.min;
      let matchesFee = true;
      if (selectedFeeRange === 'under-50k') matchesFee = minFee <= 50000;
      else if (selectedFeeRange === 'under-150k') matchesFee = minFee <= 150000;
      else if (selectedFeeRange === 'under-300k') matchesFee = minFee <= 300000;
      else if (selectedFeeRange === 'under-500k') matchesFee = minFee <= 500000;
      else if (selectedFeeRange === 'above-500k') matchesFee = minFee > 500000;

      // Exam
      const matchesExam =
        selectedExam === 'all' ||
        col.courses.some((c) =>
          c.acceptedExams.some((exam) =>
            exam.toLowerCase().includes(selectedExam.toLowerCase())
          )
        );

      // Hostel
      const matchesHostel = !onlyHostel || col.hostel.available;

      // Scholarship
      const matchesScholarship = !onlyScholarship || col.scholarships.length > 0;

      return (
        matchesSearch &&
        matchesLocation &&
        matchesType &&
        matchesCourse &&
        matchesFee &&
        matchesExam &&
        matchesHostel &&
        matchesScholarship
      );
    }).sort((a, b) => {
      if (sortBy === 'nirf') {
        const rankA = parseInt(a.nirfRank.rank.replace(/[^0-9]/g, '')) || 999;
        const rankB = parseInt(b.nirfRank.rank.replace(/[^0-9]/g, '')) || 999;
        return rankA - rankB;
      }
      if (sortBy === 'placement') {
        return b.placements.averagePackageLPA - a.placements.averagePackageLPA;
      }
      if (sortBy === 'fee-asc') {
        return a.annualFeeRange.min - b.annualFeeRange.min;
      }
      if (sortBy === 'name') {
        return a.name.localeCompare(b.name);
      }
      return 0;
    });
  }, [
    searchTerm,
    selectedLocation,
    selectedType,
    selectedCourse,
    selectedFeeRange,
    selectedExam,
    onlyHostel,
    onlyScholarship,
    sortBy
  ]);

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedLocation('all');
    setSelectedType('all');
    setSelectedCourse('all');
    setSelectedFeeRange('all');
    setSelectedExam('all');
    setOnlyHostel(false);
    setOnlyScholarship(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      {/* Header */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-blue-50 text-blue-700 text-xs font-semibold">
          <Building2 className="w-4 h-4" />
          <span>Delhi NCR Verified College Directory</span>
        </div>
        <h1 className="text-3xl font-extrabold font-display text-slate-900">
          Best Colleges in Delhi, Noida & Gurugram
        </h1>
        <p className="text-sm text-slate-600 max-w-2xl leading-relaxed">
          Search and compare 30+ officially verified premier colleges. Filter by location, courses,
          tuition fees, accepted entrance exams, hostel amenities, and NIRF rankings.
        </p>
      </div>

      {/* Filter and Search Console */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
        {/* Search Bar */}
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by college name, course (e.g. B.Tech, MBBS, B.Com), or location..."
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

        {/* Location Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-slate-100">
          <span className="text-xs font-semibold text-slate-500 mr-1">Region:</span>
          {[
            { id: 'all', label: 'All Delhi NCR' },
            { id: 'Delhi', label: 'Delhi' },
            { id: 'Noida', label: 'Noida' },
            { id: 'Greater Noida', label: 'Greater Noida' },
            { id: 'Gurugram', label: 'Gurugram' }
          ].map((loc) => (
            <button
              key={loc.id}
              onClick={() => setSelectedLocation(loc.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                selectedLocation === loc.id
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {loc.label}
            </button>
          ))}
        </div>

        {/* Multi-faceted Dropdowns Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1 border-t border-slate-100">
          {/* Course */}
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
              Course / Degree:
            </label>
            <select
              value={selectedCourse}
              onChange={(e) => setSelectedCourse(e.target.value)}
              className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-medium text-slate-800 focus:outline-none focus:border-blue-600"
            >
              <option value="all">All Courses</option>
              <option value="B.Tech">B.Tech (Engineering)</option>
              <option value="MBBS">MBBS / Healthcare</option>
              <option value="B.Com">B.Com (Commerce)</option>
              <option value="BA">BA (Humanities / Arts)</option>
              <option value="Law">Law (BA LLB / BBA LLB)</option>
              <option value="BBA">BBA (Management)</option>
              <option value="B.Des">B.Des (Design)</option>
              <option value="B.Arch">B.Arch (Architecture)</option>
              <option value="BCA">BCA (Computer Applications)</option>
              <option value="B.Pharm">B.Pharm (Pharmacy)</option>
            </select>
          </div>

          {/* Type */}
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
              Institution Type:
            </label>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-medium text-slate-800 focus:outline-none focus:border-blue-600"
            >
              <option value="all">All Types</option>
              <option value="govt">Government Only</option>
              <option value="private">Private Only</option>
            </select>
          </div>

          {/* Fee Range */}
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
              Annual Fees:
            </label>
            <select
              value={selectedFeeRange}
              onChange={(e) => setSelectedFeeRange(e.target.value)}
              className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-medium text-slate-800 focus:outline-none focus:border-blue-600"
            >
              <option value="all">Any Fee Range</option>
              <option value="under-50k">Under ₹50k / yr (Affordable)</option>
              <option value="under-150k">Under ₹1.5 Lakh / yr</option>
              <option value="under-300k">Under ₹3.0 Lakh / yr</option>
              <option value="under-500k">Under ₹5.0 Lakh / yr</option>
              <option value="above-500k">Above ₹5.0 Lakh / yr</option>
            </select>
          </div>

          {/* Entrance Exam */}
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
              Accepted Exam:
            </label>
            <select
              value={selectedExam}
              onChange={(e) => setSelectedExam(e.target.value)}
              className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-medium text-slate-800 focus:outline-none focus:border-blue-600"
            >
              <option value="all">All Exams</option>
              <option value="JEE Main">JEE Main / Adv</option>
              <option value="NEET">NEET UG</option>
              <option value="CUET">CUET UG</option>
              <option value="CLAT">CLAT / AILET</option>
              <option value="NATA">NATA / UCEED</option>
              <option value="Merit">12th Board Merit</option>
            </select>
          </div>
        </div>

        {/* Checkbox Toggles & Sorting Strip */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-slate-100 text-xs">
          <div className="flex items-center gap-4">
            <label className="inline-flex items-center gap-1.5 font-medium text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={onlyHostel}
                onChange={(e) => setOnlyHostel(e.target.checked)}
                className="rounded text-blue-600 accent-blue-600 cursor-pointer"
              />
              <span>Hostel Available</span>
            </label>

            <label className="inline-flex items-center gap-1.5 font-medium text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={onlyScholarship}
                onChange={(e) => setOnlyScholarship(e.target.checked)}
                className="rounded text-blue-600 accent-blue-600 cursor-pointer"
              />
              <span>Scholarships Available</span>
            </label>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-slate-500 font-semibold">Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="p-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-slate-800 focus:outline-none cursor-pointer"
            >
              <option value="nirf">NIRF Ranking</option>
              <option value="placement">Average Placement (High to Low)</option>
              <option value="fee-asc">Tuition Fees (Low to High)</option>
              <option value="name">Alphabetical</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between text-xs text-slate-500">
        <span>Showing {filteredColleges.length} verified Delhi NCR colleges</span>
        {(searchTerm ||
          selectedLocation !== 'all' ||
          selectedType !== 'all' ||
          selectedCourse !== 'all' ||
          selectedFeeRange !== 'all' ||
          selectedExam !== 'all' ||
          onlyHostel ||
          onlyScholarship) && (
          <button
            onClick={clearFilters}
            className="text-blue-600 hover:underline font-semibold cursor-pointer"
          >
            Reset Filters
          </button>
        )}
      </div>

      {/* College Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredColleges.map((college) => {
          const isCompared = comparedIds.includes(college.id);
          const isBookmarked = bookmarkedIds.includes(college.id);

          return (
            <div
              key={college.id}
              className="bg-white rounded-xl border border-slate-200 hover:border-blue-400 hover:shadow-md transition-all p-6 flex flex-col justify-between"
            >
              <div className="space-y-3.5">
                {/* Badge Row */}
                <div className="flex items-start justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                    <span className="font-semibold text-blue-700 bg-blue-50 px-2 py-0.5 rounded">
                      {college.location}
                    </span>
                    <span className="font-medium text-slate-700 bg-slate-100 px-2 py-0.5 rounded">
                      {college.type}
                    </span>
                  </div>

                  <button
                    onClick={() => onToggleBookmark(college.id)}
                    title={isBookmarked ? 'Remove bookmark' : 'Bookmark college'}
                    className={`p-1 rounded cursor-pointer transition-colors ${
                      isBookmarked
                        ? 'text-blue-600 bg-blue-50'
                        : 'text-slate-400 hover:text-slate-600'
                    }`}
                  >
                    <Bookmark className="w-4 h-4 fill-current" />
                  </button>
                </div>

                {/* College Title */}
                <div>
                  <h3 className="text-base font-bold font-display text-slate-900 leading-snug">
                    {college.name}
                  </h3>
                  <div className="flex items-center gap-2 text-xs text-slate-500 mt-1 font-mono">
                    <span className="font-bold text-slate-800">NIRF {college.nirfRank.rank}</span>
                    <span>·</span>
                    <span className="text-slate-600 font-sans">{college.accreditation.split(',')[0]}</span>
                  </div>
                </div>

                {/* Key Metrics */}
                <div className="bg-slate-50/80 p-3 rounded-lg border border-slate-100 grid grid-cols-2 gap-2 text-xs">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 block">
                      Annual Tuition
                    </span>
                    <span className="font-mono font-bold text-slate-900">
                      {college.annualFeeRange.display.split('(')[0]}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-slate-400 block">
                      Avg Placement
                    </span>
                    <span className="font-mono font-bold text-emerald-700">
                      ₹{college.placements.averagePackageLPA} LPA
                    </span>
                  </div>
                </div>

                {/* Courses Offered Preview */}
                <div className="space-y-1">
                  <span className="text-[11px] font-semibold text-slate-600 block">
                    Degrees Offered:
                  </span>
                  <div className="flex flex-wrap gap-1 text-[11px] text-slate-700">
                    {college.courses.slice(0, 3).map((c, i) => (
                      <span key={i} className="bg-slate-100 px-2 py-0.5 rounded-md font-medium">
                        {c.degree}
                      </span>
                    ))}
                    {college.courses.length > 3 && (
                      <span className="text-slate-400 text-[10px] self-center">
                        +{college.courses.length - 3} more
                      </span>
                    )}
                  </div>
                </div>

                {/* Accepted Entrance Exams */}
                <div className="text-xs text-slate-500 pt-1">
                  <span className="font-medium text-slate-700">Exams:</span>{' '}
                  {Array.from(new Set(college.courses.flatMap((c) => c.acceptedExams)))
                    .slice(0, 3)
                    .join(', ')}
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                <button
                  onClick={() => onSelectCollege(college)}
                  className="text-xs font-semibold text-blue-600 hover:text-blue-800 flex items-center gap-1 cursor-pointer"
                >
                  <span>View Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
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

      {/* Floating Comparison Action Dock */}
      {comparedIds.length > 0 && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 bg-slate-900 text-white px-5 py-3 rounded-2xl shadow-xl flex items-center gap-4 border border-slate-700 animate-in slide-in-from-bottom duration-200">
          <div className="flex items-center gap-2 text-xs font-medium">
            <Scale className="w-4 h-4 text-blue-400" />
            <span>{comparedIds.length} of 4 colleges selected</span>
          </div>

          <button
            onClick={onOpenCompare}
            className="px-4 py-2 text-xs font-bold text-slate-900 bg-white hover:bg-slate-100 rounded-xl transition-colors cursor-pointer whitespace-nowrap"
          >
            Compare Side-by-Side Now
          </button>
        </div>
      )}
    </div>
  );
};
