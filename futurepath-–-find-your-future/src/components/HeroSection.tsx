import React, { useState } from 'react';
import { ArrowRight, Compass, Building2, Sparkles, ZoomIn, FlaskConical, TrendingUp, Palette, CheckCircle2 } from 'lucide-react';
import { STREAMS_DATA } from '../data/database';
import { Image4KModal } from './Image4KModal';

interface HeroSectionProps {
  onStartQuiz: () => void;
  onExploreCareers: () => void;
  onExploreColleges: () => void;
  onSelectStream: (streamId: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onStartQuiz,
  onExploreCareers,
  onExploreColleges,
  onSelectStream
}) => {
  const [is4KModalOpen, setIs4KModalOpen] = useState(false);

  return (
    <>
      <section className="relative overflow-hidden pt-8 pb-16 lg:pt-14 lg:pb-24 bg-gradient-to-b from-blue-50/70 via-indigo-50/30 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Main 2-Column Hero Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            {/* Left Column: Headline and Call-to-Actions */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-blue-700 bg-blue-100/90 px-3 py-1.5 rounded-lg border border-blue-200/60 shadow-2xs">
                <Compass className="w-3.5 h-3.5 text-blue-600" />
                <span>Dedicated Career & College Guidance for Indian Students</span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold font-display tracking-tight text-slate-900 leading-tight">
                Choose Your Stream.{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600">
                  Discover Your Future.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
                Confused after Class 10? Take our scientifically designed stream selection quiz,
                explore 30+ future career pathways, build step-by-step roadmaps, and compare 30+ verified
                colleges across Delhi, Noida, Greater Noida, and Gurugram.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  onClick={onStartQuiz}
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-md hover:shadow-lg transition-all cursor-pointer group"
                >
                  <span>Find My Stream</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </button>

                <button
                  onClick={onExploreColleges}
                  className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-slate-800 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl shadow-xs transition-all cursor-pointer"
                >
                  <Building2 className="w-4 h-4 text-purple-600" />
                  <span>Explore Delhi NCR Colleges</span>
                </button>

                <button
                  onClick={() => setIs4KModalOpen(true)}
                  className="inline-flex items-center gap-2 px-4 py-3.5 text-sm font-semibold text-blue-700 bg-blue-50/80 hover:bg-blue-100 border border-blue-200 rounded-xl shadow-xs transition-all cursor-pointer"
                  title="View full 4K stream infographic in high resolution"
                >
                  <ZoomIn className="w-4 h-4 text-blue-600" />
                  <span>View in 4K HD</span>
                </button>
              </div>

              {/* Unboxed Metadata & Proof Row */}
              <div className="flex flex-wrap items-center gap-y-2 gap-x-4 text-xs text-slate-500 pt-4 border-t border-slate-200/80">
                <span className="font-semibold text-slate-800">6 Core Streams</span>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-slate-800">30+ Verified Careers</span>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-slate-800">Delhi, Noida & Gurugram Hubs</span>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-slate-800">100% Free & Neutral</span>
              </div>
            </div>

            {/* Right Column: Hero Visual Asset in HD 4K Quality */}
            <div className="lg:col-span-5 relative">
              <div
                onClick={() => setIs4KModalOpen(true)}
                className="group relative rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl border border-slate-200/90 bg-white transition-all duration-300 cursor-pointer ring-1 ring-slate-900/5 hover:ring-blue-500/40"
              >
                {/* 4K Badge */}
                <div className="absolute top-3 right-3 z-10 flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[10px] font-bold tracking-wider uppercase bg-slate-900/85 text-white backdrop-blur-xs shadow-md border border-white/20">
                  <Sparkles className="w-3 h-3 text-amber-400" />
                  <span>Ultra-HD 4K</span>
                </div>

                <div className="relative aspect-[1671/941] w-full overflow-hidden bg-slate-900">
                  <img
                    src="/assets/aistudio/Choose_Your_Stream__Shape_Your_Future_5e337149.png"
                    alt="Choose Your Stream - Shape Your Future in HD 4K: Science, Commerce, and Arts & Humanities"
                    className="w-full h-full object-cover object-center group-hover:scale-102 transition-transform duration-500"
                    loading="eager"
                    decoding="async"
                    fetchPriority="high"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent opacity-80 group-hover:opacity-90 transition-opacity flex flex-col justify-end p-4 sm:p-5 text-white">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-[10px] font-semibold text-blue-300 tracking-wide uppercase">
                          Visual Roadmap
                        </span>
                        <p className="text-sm font-bold font-display text-white mt-0.5">
                          Your Interests. Your Future. Your Choice!
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-blue-200 bg-blue-900/60 px-2.5 py-1 rounded-md border border-blue-400/30 group-hover:bg-blue-600 group-hover:text-white transition">
                        <ZoomIn className="w-3 h-3" />
                        <span>Expand 4K</span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Flagship 4K Stream Showcase Centerpiece */}
          <div className="mt-14 pt-10 border-t border-slate-200/80">
            <div className="text-center max-w-3xl mx-auto mb-8">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-800 mb-2.5">
                <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                <span>Interactive Stream Roadmap · Ultra-HD 4K</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold font-display text-slate-900">
                Choose Your Stream · Shape Your Future
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mt-2">
                Every discipline unlocks world-class leadership and high-impact careers. Select a stream below or explore the high-resolution master guide.
              </p>
            </div>

            {/* 4K Master Banner Showcase Frame */}
            <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border border-slate-200 bg-white group">
              <div className="relative aspect-[1671/941] w-full bg-slate-950">
                <img
                  src="/assets/aistudio/Choose_Your_Stream__Shape_Your_Future_5e337149.png"
                  alt="FuturePath Stream Selection Guide in 4K HD"
                  className="w-full h-full object-contain sm:object-cover"
                  loading="eager"
                  decoding="async"
                />

                {/* Top Overlay Badges */}
                <div className="absolute top-3 left-3 sm:top-5 sm:left-5 flex items-center gap-2">
                  <span className="px-3 py-1 rounded-lg text-xs font-bold bg-slate-900/85 text-white backdrop-blur-md border border-white/20 shadow-md">
                    FuturePath™ Master Guide
                  </span>
                </div>

                <div className="absolute top-3 right-3 sm:top-5 sm:right-5 flex items-center gap-2">
                  <button
                    onClick={() => setIs4KModalOpen(true)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white/95 text-slate-900 hover:bg-white hover:text-blue-600 shadow-lg backdrop-blur-md border border-slate-200 transition cursor-pointer"
                  >
                    <ZoomIn className="w-3.5 h-3.5 text-blue-600" />
                    <span>View in 4K HD (Zoom)</span>
                  </button>
                </div>
              </div>

              {/* Stream Interactive Trigger Strip */}
              <div className="bg-slate-900 p-4 sm:p-6 text-white grid grid-cols-1 md:grid-cols-3 gap-4 border-t border-slate-800">
                {/* Science */}
                <div
                  onClick={() => onSelectStream('pcm')}
                  className="p-4 rounded-xl bg-blue-950/40 hover:bg-blue-900/60 border border-blue-500/30 hover:border-blue-400 transition-all cursor-pointer group/card flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2 text-blue-400 font-bold text-sm uppercase tracking-wide">
                        <FlaskConical className="w-4 h-4" />
                        <span>Science</span>
                      </div>
                      <span className="text-[10px] bg-blue-500/20 text-blue-300 px-2 py-0.5 rounded font-medium">
                        PCM · PCB · PCMB
                      </span>
                    </div>
                    <p className="text-xs font-bold text-slate-200">
                      Explore · Discover · Innovate
                    </p>
                    <p className="text-[11px] text-slate-400 mt-1 line-clamp-2">
                      Engineering, Medicine, Robotics, Biotechnology, Data Science & Research.
                    </p>
                  </div>
                  <div className="mt-3 pt-2 border-t border-blue-500/20 flex items-center justify-between text-xs font-semibold text-blue-400 group-hover/card:text-blue-300">
                    <span>Explore Science Stream</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover/card:translate-x-1 transition-transform" />
                  </div>
                </div>

                {/* Commerce */}
                <div
                  onClick={() => onSelectStream('commerce-math')}
                  className="p-4 rounded-xl bg-emerald-950/40 hover:bg-emerald-900/60 border border-emerald-500/30 hover:border-emerald-400 transition-all cursor-pointer group/card flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm uppercase tracking-wide">
                        <TrendingUp className="w-4 h-4" />
                        <span>Commerce</span>
                      </div>
                      <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded font-medium">
                        Maths · Non-Maths
                      </span>
                    </div>
                    <p className="text-xs font-bold text-slate-200">
                      Understand · Plan · Build
                    </p>
                    <p className="text-[11px] text-slate-400 mt-1 line-clamp-2">
                      Chartered Accountancy, Investment Banking, Fintech, Business Analytics & Actuarial Science.
                    </p>
                  </div>
                  <div className="mt-3 pt-2 border-t border-emerald-500/20 flex items-center justify-between text-xs font-semibold text-emerald-400 group-hover/card:text-emerald-300">
                    <span>Explore Commerce Stream</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover/card:translate-x-1 transition-transform" />
                  </div>
                </div>

                {/* Arts & Humanities */}
                <div
                  onClick={() => onSelectStream('humanities')}
                  className="p-4 rounded-xl bg-purple-950/40 hover:bg-purple-900/60 border border-purple-500/30 hover:border-purple-400 transition-all cursor-pointer group/card flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2 text-purple-400 font-bold text-sm uppercase tracking-wide">
                        <Palette className="w-4 h-4" />
                        <span>Arts & Humanities</span>
                      </div>
                      <span className="text-[10px] bg-purple-500/20 text-purple-300 px-2 py-0.5 rounded font-medium">
                        Creative · Analytical
                      </span>
                    </div>
                    <p className="text-xs font-bold text-slate-200">
                      Imagine · Understand · Create
                    </p>
                    <p className="text-[11px] text-slate-400 mt-1 line-clamp-2">
                      Corporate Law, Civil Services (IAS/IPS), UX/UI Design, Psychology & Journalism.
                    </p>
                  </div>
                  <div className="mt-3 pt-2 border-t border-purple-500/20 flex items-center justify-between text-xs font-semibold text-purple-400 group-hover/card:text-purple-300">
                    <span>Explore Arts & Humanities</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover/card:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Stream Explorer Cards Grid */}
          <div className="mt-16 pt-12 border-t border-slate-200/80">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
              <div>
                <h2 className="text-2xl font-bold font-display text-slate-900">
                  Comprehensive Stream Profiles & Subject Combinations
                </h2>
                <p className="text-sm text-slate-500 mt-1">
                  Understand core subjects, competitive entrance requirements (JEE, NEET, CUET, CA Foundation, CLAT), and top career routes.
                </p>
              </div>
              <button
                onClick={onStartQuiz}
                className="text-xs font-semibold text-blue-600 hover:text-blue-800 flex items-center gap-1 cursor-pointer whitespace-nowrap"
              >
                <span>Not sure which one fits you? Take 3-Min Quiz</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {STREAMS_DATA.map((stream) => (
                <div
                  key={stream.id}
                  onClick={() => onSelectStream(stream.id)}
                  className="bg-white rounded-xl p-6 border border-slate-200 hover:border-blue-400 hover:shadow-md transition-all cursor-pointer flex flex-col justify-between group"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
                      <span className="font-semibold text-blue-600">{stream.category}</span>
                      <span>{stream.coreSubjects.length} Core Subjects</span>
                    </div>
                    <h3 className="text-lg font-bold font-display text-slate-900 group-hover:text-blue-600 transition-colors">
                      {stream.name.split('–')[0]}
                    </h3>
                    <p className="text-xs text-slate-600 mt-2 line-clamp-2 leading-relaxed">
                      {stream.tagline}
                    </p>
                    <div className="mt-4 pt-3 border-t border-slate-100 space-y-2">
                      <div className="text-xs text-slate-500">
                        <span className="font-medium text-slate-700">Core Subjects:</span>{' '}
                        {stream.coreSubjects.slice(0, 4).join(', ')}
                      </div>
                      <div className="text-xs text-slate-500">
                        <span className="font-medium text-slate-700">Top Careers:</span>{' '}
                        {stream.topCareers.slice(0, 3).join(', ')}
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-blue-600">
                    <span>View Full Details & Careers</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4K Ultra-HD Lightbox Modal */}
      <Image4KModal
        isOpen={is4KModalOpen}
        onClose={() => setIs4KModalOpen(false)}
        onSelectStream={onSelectStream}
      />
    </>
  );
};
