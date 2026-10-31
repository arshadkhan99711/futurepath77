import React from 'react';
import { College } from '../data/database';
import { X, ExternalLink, MapPin, Building, Award, GraduationCap, CheckCircle, IndianRupee, ShieldCheck } from 'lucide-react';

interface CollegeDetailModalProps {
  college: College | null;
  onClose: () => void;
  onAddToCompare: (college: College) => void;
  isCompared: boolean;
  isBookmarked: boolean;
  onToggleBookmark: (collegeId: string) => void;
}

export const CollegeDetailModal: React.FC<CollegeDetailModalProps> = ({
  college,
  onClose,
  onAddToCompare,
  isCompared,
  isBookmarked,
  onToggleBookmark
}) => {
  if (!college) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-slate-200 p-6 sm:p-8 space-y-6 animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="flex items-start justify-between pb-4 border-b border-slate-100">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="font-semibold text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-md">
                {college.location}
              </span>
              <span className="font-semibold text-slate-700 bg-slate-100 px-2.5 py-0.5 rounded-md">
                {college.type}
              </span>
              <span className="text-slate-500">Est. {college.established}</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-slate-900 mt-1">
              {college.name}
            </h2>
            <div className="flex items-center gap-1.5 text-xs text-slate-500">
              <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span>{college.address}</span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick KPI Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200 text-center">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
              NIRF Ranking
            </span>
            <span className="text-base font-extrabold font-mono text-slate-900">
              {college.nirfRank.rank}
            </span>
            <span className="text-[10px] text-slate-500 block">
              {college.nirfRank.category} ({college.nirfRank.year})
            </span>
          </div>

          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
              Average Package
            </span>
            <span className="text-base font-extrabold font-mono text-emerald-700">
              ₹{college.placements.averagePackageLPA} LPA
            </span>
            <span className="text-[10px] text-slate-500 block">
              Highest: ₹{college.placements.highestPackageLPA} LPA
            </span>
          </div>

          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
              Annual Tuition
            </span>
            <span className="text-base font-extrabold font-mono text-slate-900">
              {college.annualFeeRange.display.split('(')[0]}
            </span>
            <span className="text-[10px] text-slate-500 block">Tuition fee approx</span>
          </div>

          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
              Hostel Facility
            </span>
            <span className="text-base font-extrabold text-slate-900">
              {college.hostel.available ? 'Available' : 'Day Scholar'}
            </span>
            <span className="text-[10px] text-slate-500 block font-mono">
              {college.hostel.available ? `₹${college.hostel.annualFee.toLocaleString()}/yr` : 'PG tie-ups'}
            </span>
          </div>
        </div>

        {/* Accreditation & Highlights */}
        <div className="space-y-2">
          <div className="text-xs text-slate-600">
            <span className="font-semibold text-slate-900">Accreditation:</span> {college.accreditation}
          </div>
          <div className="flex flex-wrap gap-2">
            {college.highlights.map((h, i) => (
              <span key={i} className="text-xs bg-slate-100 text-slate-700 px-2.5 py-1 rounded-md">
                • {h}
              </span>
            ))}
          </div>
        </div>

        {/* Courses and Degrees Table */}
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-3">
            Offered Degrees & Eligibility Criteria
          </h3>
          <div className="overflow-x-auto border border-slate-200 rounded-xl">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-700 font-semibold border-b border-slate-200">
                <tr>
                  <th className="p-3">Degree & Specialization</th>
                  <th className="p-3">Duration</th>
                  <th className="p-3">Eligibility Criteria</th>
                  <th className="p-3">Accepted Entrance Exam(s)</th>
                  <th className="p-3 text-right">Approx Tuition</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {college.courses.map((course, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/60">
                    <td className="p-3 font-semibold text-slate-900">
                      {course.degree} - {course.specialization}
                    </td>
                    <td className="p-3 whitespace-nowrap">{course.duration}</td>
                    <td className="p-3 max-w-xs">{course.eligibility}</td>
                    <td className="p-3">
                      <div className="flex flex-wrap gap-1">
                        {course.acceptedExams.map((ex, i) => (
                          <span key={i} className="bg-blue-50 text-blue-700 px-1.5 py-0.5 rounded text-[11px] font-medium">
                            {ex}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="p-3 text-right font-mono font-bold text-slate-900 whitespace-nowrap">
                      ₹{course.annualTuition.toLocaleString()}/yr
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Placements & Top Recruiters */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="border border-slate-200 p-5 rounded-xl space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Officially Published Placements ({college.placements.sourceYear})
            </h4>
            <div className="space-y-1.5 text-xs text-slate-600">
              <div className="flex justify-between">
                <span>Highest CTC Offered:</span>
                <span className="font-mono font-bold text-slate-900">₹{college.placements.highestPackageLPA} LPA</span>
              </div>
              <div className="flex justify-between">
                <span>Average CTC:</span>
                <span className="font-mono font-bold text-emerald-700">₹{college.placements.averagePackageLPA} LPA</span>
              </div>
              <div className="flex justify-between">
                <span>Median CTC:</span>
                <span className="font-mono font-bold text-slate-900">₹{college.placements.medianPackageLPA} LPA</span>
              </div>
              <div className="flex justify-between">
                <span>Placement Rate:</span>
                <span className="font-mono font-bold text-slate-900">{college.placements.placementPercentage}</span>
              </div>
            </div>
            <div className="pt-2 border-t border-slate-100">
              <span className="text-[11px] text-slate-500 block mb-1 font-semibold">Key Recruiters:</span>
              <p className="text-xs text-slate-700">
                {college.placements.topRecruiters.join(', ')}
              </p>
            </div>
          </div>

          {/* Scholarships & Financial Aid */}
          <div className="border border-slate-200 p-5 rounded-xl space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Scholarships & Financial Aid
            </h4>
            <div className="space-y-2.5">
              {college.scholarships.map((sch, i) => (
                <div key={i} className="text-xs">
                  <span className="font-bold text-slate-800">{sch.name}</span>
                  <p className="text-slate-600 mt-0.5">{sch.criteria} · <span className="text-emerald-700 font-semibold">{sch.coverage}</span></p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Hostel and Accommodation Details */}
        <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
          <span className="text-xs font-bold uppercase tracking-wide text-slate-500">
            Hostel & Residential Accommodation
          </span>
          <p className="text-xs text-slate-700 leading-relaxed">
            {college.hostel.details}
          </p>
          {college.hostel.available && (
            <div className="text-xs font-medium text-slate-600 pt-1">
              Estimated Annual Fee: <span className="font-mono font-bold text-slate-900">₹{college.hostel.annualFee.toLocaleString()}</span> (Includes room rent and mess options).
            </div>
          )}
        </div>

        {/* Application Deadlines & Official Links */}
        <div className="p-4 bg-blue-50/60 rounded-xl border border-blue-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="text-xs font-bold text-blue-800 block">
              Application Schedule & Deadlines:
            </span>
            <span className="text-xs text-slate-700 mt-0.5 block">
              {college.applicationDeadlines}
            </span>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href={college.websiteUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-slate-700 hover:text-slate-900 bg-white border border-slate-200 px-3 py-1.5 rounded-lg"
            >
              <span>Main Site</span>
              <ExternalLink className="w-3 h-3" />
            </a>

            <a
              href={college.admissionsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 px-3 py-1.5 rounded-lg shadow-xs"
            >
              <span>Admissions Portal</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-100">
          <button
            onClick={() => onToggleBookmark(college.id)}
            className="text-xs font-semibold text-slate-600 hover:text-blue-600 cursor-pointer"
          >
            {isBookmarked ? '★ Saved in Shortlist' : '☆ Save to My Shortlist'}
          </button>

          <button
            onClick={() => onAddToCompare(college)}
            className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
              isCompared
                ? 'bg-emerald-50 text-emerald-700 border border-emerald-300'
                : 'bg-slate-900 text-white hover:bg-slate-800'
            }`}
          >
            {isCompared ? '✓ Added to Compare' : '+ Add to Compare (Up to 4)'}
          </button>
        </div>
      </div>
    </div>
  );
};
