import React from 'react';
import { College } from '../data/database';
import { X, Printer, Trash2, ExternalLink, Bookmark, Building2, MapPin } from 'lucide-react';

interface ShortlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  bookmarkedColleges: College[];
  onRemoveBookmark: (collegeId: string) => void;
  onSelectCollege: (college: College) => void;
  onAddToCompare: (college: College) => void;
  comparedIds: string[];
}

export const ShortlistDrawer: React.FC<ShortlistDrawerProps> = ({
  isOpen,
  onClose,
  bookmarkedColleges,
  onRemoveBookmark,
  onSelectCollege,
  onAddToCompare,
  comparedIds
}) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-end bg-slate-900/50 backdrop-blur-xs">
      <div className="bg-white w-full max-w-md h-full shadow-2xl flex flex-col justify-between p-6 overflow-y-auto animate-in slide-in-from-right duration-200">
        {/* Header */}
        <div className="space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100">
            <div className="flex items-center gap-2">
              <Bookmark className="w-5 h-5 text-blue-600" />
              <h2 className="text-lg font-bold font-display text-slate-900">
                My College Shortlist ({bookmarkedColleges.length})
              </h2>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <p className="text-xs text-slate-500">
            Save colleges you are interested in applying to. You can print this shortlist for family discussions or counseling.
          </p>

          {/* List */}
          {bookmarkedColleges.length === 0 ? (
            <div className="py-16 text-center text-slate-400 space-y-2">
              <Building2 className="w-10 h-10 mx-auto opacity-40" />
              <p className="text-sm font-semibold">No colleges bookmarked yet</p>
              <p className="text-xs">Click the bookmark icon on any college card to add it here.</p>
            </div>
          ) : (
            <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-1">
              {bookmarkedColleges.map((col) => {
                const isCompared = comparedIds.includes(col.id);

                return (
                  <div
                    key={col.id}
                    className="p-4 rounded-xl border border-slate-200 bg-slate-50/60 hover:bg-slate-50 transition-colors space-y-2"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600">
                          {col.location} · {col.type}
                        </span>
                        <h3 className="text-sm font-bold text-slate-900 leading-snug mt-0.5">
                          {col.name}
                        </h3>
                      </div>
                      <button
                        onClick={() => onRemoveBookmark(col.id)}
                        className="text-slate-400 hover:text-rose-600 p-1 cursor-pointer shrink-0"
                        title="Remove from shortlist"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between text-xs text-slate-600">
                      <span>Tuition: {col.annualFeeRange.display.split('(')[0]}</span>
                      <span className="font-mono font-bold text-emerald-700">
                        Avg: ₹{col.placements.averagePackageLPA} LPA
                      </span>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-slate-200/70 text-xs">
                      <button
                        onClick={() => {
                          onSelectCollege(col);
                          onClose();
                        }}
                        className="font-semibold text-blue-600 hover:underline cursor-pointer"
                      >
                        View Full Details
                      </button>

                      <button
                        onClick={() => onAddToCompare(col)}
                        className={`px-2.5 py-1 rounded text-[11px] font-semibold cursor-pointer ${
                          isCompared
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-white border border-slate-300 text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        {isCompared ? 'In Compare' : '+ Compare'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Footer Actions */}
        {bookmarkedColleges.length > 0 && (
          <div className="pt-4 border-t border-slate-100 space-y-2 no-print">
            <button
              onClick={handlePrint}
              className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-xs transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Export My Shortlist</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
