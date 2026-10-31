import React from 'react';
import { ExternalLink, Compass } from 'lucide-react';

interface FooterProps {
  onNavigate: (tab: 'home' | 'quiz' | 'careers' | 'roadmaps' | 'colleges' | 'matcher') => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-slate-900 text-slate-400 text-xs py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Info */}
          <div className="space-y-3 md:col-span-1">
            <div className="flex items-center gap-2 text-white">
              <div className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center font-bold text-sm">
                FP
              </div>
              <span className="font-bold font-display text-base tracking-tight">
                FuturePath
              </span>
            </div>
            <p className="text-slate-400 text-xs leading-relaxed">
              Find Your Future. Dedicated educational guidance, stream assessment, and verified
              Delhi NCR college intelligence for Indian students.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-2">
            <span className="text-white font-bold font-display uppercase tracking-wider text-[11px] block">
              Platform Features
            </span>
            <ul className="space-y-1.5">
              <li>
                <button
                  onClick={() => onNavigate('quiz')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Stream Selection Quiz
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('careers')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Career Explorer (30+ Fields)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('roadmaps')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Future Roadmaps (Class 10 to Career)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('colleges')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Delhi NCR College Finder
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('matcher')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Find My Best College
                </button>
              </li>
            </ul>
          </div>

          {/* Official Regulatory Portals */}
          <div className="space-y-2">
            <span className="text-white font-bold font-display uppercase tracking-wider text-[11px] block">
              Official Examination Portals
            </span>
            <ul className="space-y-1.5">
              <li>
                <a
                  href="https://nta.ac.in"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white flex items-center gap-1"
                >
                  <span>National Testing Agency (NTA)</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a
                  href="https://jeemain.nta.nic.in"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white flex items-center gap-1"
                >
                  <span>JEE Main Official Portal</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a
                  href="https://exams.nta.ac.in/NEET/"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white flex items-center gap-1"
                >
                  <span>NEET UG Official Portal</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a
                  href="https://cuetug.ntaonline.in"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white flex items-center gap-1"
                >
                  <span>CUET UG Central Portal</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a
                  href="https://consortiumofnlus.ac.in"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white flex items-center gap-1"
                >
                  <span>Consortium of NLUs (CLAT)</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
            </ul>
          </div>

          {/* Regional Coverage */}
          <div className="space-y-2">
            <span className="text-white font-bold font-display uppercase tracking-wider text-[11px] block">
              Delhi NCR Coverage
            </span>
            <p className="text-slate-400 text-xs leading-relaxed">
              Featuring 30+ premier institutions across:
            </p>
            <div className="flex flex-wrap gap-1.5 pt-1 text-[11px]">
              <span className="bg-slate-800 text-slate-300 px-2 py-0.5 rounded">Central Delhi</span>
              <span className="bg-slate-800 text-slate-300 px-2 py-0.5 rounded">North Campus DU</span>
              <span className="bg-slate-800 text-slate-300 px-2 py-0.5 rounded">South Delhi</span>
              <span className="bg-slate-800 text-slate-300 px-2 py-0.5 rounded">Dwarka</span>
              <span className="bg-slate-800 text-slate-300 px-2 py-0.5 rounded">Noida</span>
              <span className="bg-slate-800 text-slate-300 px-2 py-0.5 rounded">Greater Noida</span>
              <span className="bg-slate-800 text-slate-300 px-2 py-0.5 rounded">Gurugram</span>
            </div>
          </div>
        </div>

        {/* Legal Disclaimer */}
        <div className="pt-6 border-t border-slate-800 text-[11px] text-slate-500 leading-relaxed space-y-2">
          <p>
            <span className="font-semibold text-slate-400">Disclaimer:</span> FuturePath provides educational guidance and verified institutional data for student self-counseling. Information regarding college fees, cutoffs, accepted entrance examinations, and placement reports is aggregated from officially published institutional prospectuses, NIRF reports, and government portals. Admissions are strictly governed by respective university and counseling authorities.
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-2 text-slate-500">
            <span>© 2026 FuturePath – Find Your Future. All rights reserved.</span>
            <span>Tagline: “Choose Your Stream. Discover Your Future.”</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
