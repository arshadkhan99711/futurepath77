import React, { useState, useEffect } from 'react';
import { X, ZoomIn, ZoomOut, Maximize2, Sparkles, FlaskConical, TrendingUp, Palette, ArrowRight } from 'lucide-react';

interface Image4KModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectStream: (streamId: string) => void;
}

export const Image4KModal: React.FC<Image4KModalProps> = ({
  isOpen,
  onClose,
  onSelectStream
}) => {
  const [zoomLevel, setZoomLevel] = useState<number>(1);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
      setZoomLevel(1);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleZoomToggle = () => {
    setZoomLevel((prev) => (prev === 1 ? 1.5 : prev === 1.5 ? 2 : 1));
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 backdrop-blur-md p-2 sm:p-4 md:p-6 animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl max-w-6xl w-full max-h-[95vh] flex flex-col overflow-hidden text-white"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="flex items-center justify-between px-5 py-3.5 bg-slate-900/90 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-bold tracking-wide uppercase bg-blue-500/20 text-blue-400 border border-blue-500/30">
              <Sparkles className="w-3 h-3" />
              4K Ultra-HD Master Visual
            </span>
            <h3 className="text-sm sm:text-base font-semibold text-slate-100 hidden sm:block">
              Choose Your Stream · Shape Your Future
            </h3>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleZoomToggle}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition cursor-pointer"
              title="Toggle Zoom level"
            >
              {zoomLevel === 1 ? (
                <>
                  <ZoomIn className="w-3.5 h-3.5 text-blue-400" />
                  <span>Zoom (1.5x)</span>
                </>
              ) : zoomLevel === 1.5 ? (
                <>
                  <ZoomIn className="w-3.5 h-3.5 text-blue-400" />
                  <span>Zoom (2.0x)</span>
                </>
              ) : (
                <>
                  <ZoomOut className="w-3.5 h-3.5 text-blue-400" />
                  <span>Reset (1.0x)</span>
                </>
              )}
            </button>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Image Display Area with Pan & Smooth Zoom */}
        <div className="relative flex-1 overflow-auto bg-slate-950 flex items-center justify-center p-3 sm:p-6 min-h-[300px] max-h-[72vh] select-none">
          <div
            className="transition-transform duration-300 ease-out origin-center"
            style={{ transform: `scale(${zoomLevel})` }}
          >
            <img
              src="/assets/aistudio/Choose_Your_Stream__Shape_Your_Future_5e337149.png"
              alt="Choose Your Stream - Shape Your Future in 4K HD: Science, Commerce, and Arts & Humanities"
              className="max-w-full max-h-[65vh] w-auto h-auto rounded-lg shadow-2xl object-contain mx-auto"
              style={{
                imageRendering: 'auto',
                filter: 'drop-shadow(0 20px 30px rgba(0,0,0,0.5))'
              }}
              loading="eager"
              decoding="async"
            />
          </div>
        </div>

        {/* Interactive Action Footer Bar */}
        <div className="px-5 py-4 bg-slate-900 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-slate-400 flex items-center gap-2">
            <span className="font-semibold text-slate-200">Interactive Streams:</span>
            <span>Click any stream below to view subjects, careers & colleges</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => {
                onClose();
                onSelectStream('pcm');
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-blue-600/20 hover:bg-blue-600/30 text-blue-300 border border-blue-500/30 hover:border-blue-500 transition cursor-pointer"
            >
              <FlaskConical className="w-3.5 h-3.5 text-blue-400" />
              <span>Science (PCM/PCB)</span>
              <ArrowRight className="w-3 h-3" />
            </button>

            <button
              onClick={() => {
                onClose();
                onSelectStream('commerce-math');
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/30 hover:border-emerald-500 transition cursor-pointer"
            >
              <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
              <span>Commerce</span>
              <ArrowRight className="w-3 h-3" />
            </button>

            <button
              onClick={() => {
                onClose();
                onSelectStream('humanities');
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-purple-600/20 hover:bg-purple-600/30 text-purple-300 border border-purple-500/30 hover:border-purple-500 transition cursor-pointer"
            >
              <Palette className="w-3.5 h-3.5 text-purple-400" />
              <span>Arts & Humanities</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
