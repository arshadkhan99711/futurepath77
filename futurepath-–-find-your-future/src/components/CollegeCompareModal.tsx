import React from 'react';
import { College } from '../data/database';
import { X, Printer, ExternalLink, Trash2, CheckCircle, XCircle } from 'lucide-react';

interface CollegeCompareModalProps {
  colleges: College[];
  onClose: () => void;
  onRemoveCollege: (collegeId: string) => void;
  onClearAll: () => void;
}

export const CollegeCompareModal: React.FC<CollegeCompareModalProps> = ({
  colleges,
  onClose,
  onRemoveCollege,
  onClearAll
}) => {
  if (colleges.length === 0) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto">
      <div className="bg-white rounded-2xl max-w-6xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-slate-200 p-6 sm:p-8 space-y-6 animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-200">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold font-display text-slate-900">
              Side-by-Side College Comparison
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Comparing {colleges.length} of up to 4 colleges across fees, courses, placements, and eligibility.
            </p>
          </div>

          <div className="flex items-center gap-3 no-print">
            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print Table</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Comparison Matrix Table */}
        <div className="overflow-x-auto border border-slate-200 rounded-xl">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 divide-x divide-slate-200">
                <th className="p-4 w-44 font-bold text-slate-600 uppercase tracking-wider text-[11px] shrink-0">
                  Feature / College
                </th>
                {colleges.map((col) => (
                  <th key={col.id} className="p-4 min-w-[220px] max-w-[280px] align-top">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600">
                          {col.location} · {col.type}
                        </span>
                        <h3 className="text-sm font-extrabold text-slate-900 leading-snug mt-0.5">
                          {col.shortName || col.name}
                        </h3>
                      </div>
                      <button
                        onClick={() => onRemoveCollege(col.id)}
                        title="Remove from comparison"
                        className="text-slate-400 hover:text-rose-600 p-1 rounded no-print cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-200 divide-x divide-slate-200 text-slate-700">
              {/* Row: Campus Location & Address */}
              <tr className="hover:bg-slate-50/50">
                <td className="p-3.5 font-bold text-slate-800 bg-slate-50/70">Campus Location</td>
                {colleges.map((c) => (
                  <td key={c.id} className="p-3.5 leading-relaxed">
                    <span className="font-semibold text-slate-900">{c.location}</span>
                    <p className="text-[11px] text-slate-500 mt-0.5">{c.address}</p>
                  </td>
                ))}
              </tr>

              {/* Row: NIRF Ranking & NAAC */}
              <tr className="hover:bg-slate-50/50">
                <td className="p-3.5 font-bold text-slate-800 bg-slate-50/70">NIRF & Accreditation</td>
                {colleges.map((c) => (
                  <td key={c.id} className="p-3.5">
                    <span className="font-mono font-extrabold text-slate-900 text-sm">
                      {c.nirfRank.rank}
                    </span>{' '}
                    <span className="text-[11px] text-slate-500">
                      in {c.nirfRank.category} ({c.nirfRank.year})
                    </span>
                    <p className="text-[11px] text-slate-600 mt-1 font-medium">{c.accreditation}</p>
                  </td>
                ))}
              </tr>

              {/* Row: Annual Tuition Fees */}
              <tr className="hover:bg-slate-50/50">
                <td className="p-3.5 font-bold text-slate-800 bg-slate-50/70">Annual Tuition Fees</td>
                {colleges.map((c) => (
                  <td key={c.id} className="p-3.5">
                    <span className="font-mono font-bold text-slate-900 text-sm">
                      {c.annualFeeRange.display}
                    </span>
                    <p className="text-[11px] text-slate-500 mt-0.5">Approx academic cost</p>
                  </td>
                ))}
              </tr>

              {/* Row: Hostel Accommodation */}
              <tr className="hover:bg-slate-50/50">
                <td className="p-3.5 font-bold text-slate-800 bg-slate-50/70">Hostel & Housing</td>
                {colleges.map((c) => (
                  <td key={c.id} className="p-3.5">
                    <div className="flex items-center gap-1 font-semibold text-slate-900">
                      {c.hostel.available ? (
                        <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
                      ) : (
                        <XCircle className="w-3.5 h-3.5 text-amber-600" />
                      )}
                      <span>{c.hostel.available ? 'Hostel Available' : 'Day Scholar Only'}</span>
                    </div>
                    {c.hostel.available && (
                      <p className="text-[11px] font-mono text-slate-600 mt-0.5">
                        ~₹{c.hostel.annualFee.toLocaleString()} / year (with mess)
                      </p>
                    )}
                  </td>
                ))}
              </tr>

              {/* Row: Degrees Offered */}
              <tr className="hover:bg-slate-50/50">
                <td className="p-3.5 font-bold text-slate-800 bg-slate-50/70">Popular Courses</td>
                {colleges.map((c) => (
                  <td key={c.id} className="p-3.5 space-y-1">
                    {c.courses.map((course, i) => (
                      <div key={i} className="text-[11px]">
                        <span className="font-semibold text-slate-900">• {course.degree}</span>{' '}
                        <span className="text-slate-500">({course.specialization})</span>
                      </div>
                    ))}
                  </td>
                ))}
              </tr>

              {/* Row: Entrance Exams Accepted */}
              <tr className="hover:bg-slate-50/50">
                <td className="p-3.5 font-bold text-slate-800 bg-slate-50/70">Accepted Exams</td>
                {colleges.map((c) => {
                  const uniqueExams = Array.from(
                    new Set(c.courses.flatMap((course) => course.acceptedExams))
                  );
                  return (
                    <td key={c.id} className="p-3.5">
                      <div className="flex flex-wrap gap-1">
                        {uniqueExams.map((ex, i) => (
                          <span
                            key={i}
                            className="bg-blue-50 text-blue-700 px-1.5 py-0.5 rounded text-[10px] font-semibold"
                          >
                            {ex}
                          </span>
                        ))}
                      </div>
                    </td>
                  );
                })}
              </tr>

              {/* Row: Placements */}
              <tr className="hover:bg-slate-50/50">
                <td className="p-3.5 font-bold text-slate-800 bg-slate-50/70">Placements (Official)</td>
                {colleges.map((c) => (
                  <td key={c.id} className="p-3.5 space-y-1">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Average:</span>
                      <span className="font-mono font-bold text-emerald-700">
                        ₹{c.placements.averagePackageLPA} LPA
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Highest:</span>
                      <span className="font-mono font-bold text-slate-900">
                        ₹{c.placements.highestPackageLPA} LPA
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Rate:</span>
                      <span className="font-mono text-slate-800">{c.placements.placementPercentage}</span>
                    </div>
                  </td>
                ))}
              </tr>

              {/* Row: Top Recruiters */}
              <tr className="hover:bg-slate-50/50">
                <td className="p-3.5 font-bold text-slate-800 bg-slate-50/70">Top Recruiters</td>
                {colleges.map((c) => (
                  <td key={c.id} className="p-3.5 text-[11px] text-slate-600">
                    {c.placements.topRecruiters.slice(0, 5).join(', ')}
                  </td>
                ))}
              </tr>

              {/* Row: Scholarships */}
              <tr className="hover:bg-slate-50/50">
                <td className="p-3.5 font-bold text-slate-800 bg-slate-50/70">Scholarships</td>
                {colleges.map((c) => (
                  <td key={c.id} className="p-3.5 space-y-1">
                    {c.scholarships.slice(0, 2).map((sch, i) => (
                      <div key={i} className="text-[11px]">
                        <span className="font-semibold text-slate-800">{sch.name}:</span>{' '}
                        <span className="text-slate-600">{sch.coverage}</span>
                      </div>
                    ))}
                  </td>
                ))}
              </tr>

              {/* Row: Official Admissions Link */}
              <tr className="hover:bg-slate-50/50 no-print">
                <td className="p-3.5 font-bold text-slate-800 bg-slate-50/70">Admissions Portal</td>
                {colleges.map((c) => (
                  <td key={c.id} className="p-3.5">
                    <a
                      href={c.admissionsUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-800"
                    >
                      <span>Apply Online</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between pt-2 border-t border-slate-100 no-print">
          <button
            onClick={onClearAll}
            className="text-xs font-semibold text-rose-600 hover:text-rose-800 cursor-pointer"
          >
            Clear All Colleges
          </button>

          <button
            onClick={onClose}
            className="px-5 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg cursor-pointer"
          >
            Close Comparison
          </button>
        </div>
      </div>
    </div>
  );
};
