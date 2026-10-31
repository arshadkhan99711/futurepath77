import React, { useState, useEffect } from 'react';
import { CAREERS_DATA, CAREER_ROADMAPS, Career, RoadmapStage } from '../data/database';
import { Printer, CheckSquare, Square, Compass, Sparkles, BookCheck, AlertCircle, Share2, Check } from 'lucide-react';

interface RoadmapGeneratorProps {
  initialCareerId?: string;
  onExploreColleges: (keyword: string) => void;
  onBack?: () => void;
}

export const RoadmapGenerator: React.FC<RoadmapGeneratorProps> = ({
  initialCareerId,
  onExploreColleges,
  onBack
}) => {
  const [selectedCareerId, setSelectedCareerId] = useState<string>(
    initialCareerId || CAREERS_DATA[0].id
  );
  const [completedMilestones, setCompletedMilestones] = useState<Record<string, boolean>>({});
  const [studentNotes, setStudentNotes] = useState<string>('');
  const [copiedLink, setCopiedLink] = useState(false);

  // Load completed milestones from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem(`roadmap_milestones_${selectedCareerId}`);
      if (saved) {
        setCompletedMilestones(JSON.parse(saved));
      } else {
        setCompletedMilestones({});
      }
      const savedNotes = localStorage.getItem(`roadmap_notes_${selectedCareerId}`);
      if (savedNotes) {
        setStudentNotes(savedNotes);
      } else {
        setStudentNotes('');
      }
    } catch (e) {
      // ignore
    }
  }, [selectedCareerId]);

  const activeCareer = CAREERS_DATA.find((c) => c.id === selectedCareerId) || CAREERS_DATA[0];

  // Build career-customized 5 stages
  const stages: RoadmapStage[] = [
    {
      stage: 'Stage 1: Class 10 Exploration',
      timeline: 'Class 10 (Age 15–16)',
      goal: `Discover your authentic interest in ${activeCareer.title} and select the required stream.`,
      milestones: [
        {
          id: `${selectedCareerId}_s1_m1`,
          title: 'Assess Stream Eligibility',
          details: `Confirm eligibility for streams supporting ${activeCareer.title} (Recommended: ${activeCareer.relevantStreams.join(', ').toUpperCase()}).`,
          actionItem: 'Discuss stream prerequisites with school counselor.'
        },
        {
          id: `${selectedCareerId}_s1_m2`,
          title: 'Foundational Subject Strengths',
          details: `Build conceptual mastery in ${activeCareer.class11_12Subjects.slice(0, 2).join(' & ')} before starting Class 11.`,
          actionItem: 'Achieve 75%+ in foundational board subjects.'
        },
        {
          id: `${selectedCareerId}_s1_m3`,
          title: 'Career Role Exploration',
          details: `Read interviews and day-in-the-life articles of practicing ${activeCareer.title} professionals.`,
          actionItem: 'Watch 2-3 verified career orientation webinars.'
        }
      ]
    },
    {
      stage: 'Stage 2: Class 11 Foundation Building',
      timeline: 'Class 11 (Age 16–17)',
      goal: `Master core ${activeCareer.class11_12Subjects.join(', ')} syllabus and build practical domain skills.`,
      milestones: [
        {
          id: `${selectedCareerId}_s2_m1`,
          title: 'Complete Class 11 NCERT In-Depth',
          details: 'Class 11 fundamentals represent 50% of national entrance examinations.',
          actionItem: 'Solve chapter-end exercises and past question banks.'
        },
        {
          id: `${selectedCareerId}_s2_m2`,
          title: `Build Foundational Skills: ${activeCareer.keySkills.slice(0, 2).join(', ')}`,
          details: 'Start self-paced projects, coding, debate, or case studies during vacations.',
          actionItem: 'Complete 1 personal project or certified course.'
        },
        {
          id: `${selectedCareerId}_s2_m3`,
          title: 'Entrance Exam Syllabus Mapping',
          details: `Review official syllabus for ${activeCareer.entranceExams.map((e) => e.name).join(', ') || 'university entrance exams'}.`,
          actionItem: 'Create a weekly revision timetable.'
        }
      ]
    },
    {
      stage: 'Stage 3: Class 12 Boards & Entrance Exams',
      timeline: 'Class 12 (Age 17–18)',
      goal: `Balance board exam marks with competitive entrance registrations and college cutoffs.`,
      milestones: [
        {
          id: `${selectedCareerId}_s3_m1`,
          title: 'Syllabus Wrap-Up & Timed Mock Tests',
          details: 'Conclude Class 12 topics by November to leave 3 months for mock test series.',
          actionItem: 'Take full-length timed mock tests every weekend.'
        },
        {
          id: `${selectedCareerId}_s3_m2`,
          title: 'National Entrance Exam Applications',
          details: `Register on official portals for ${activeCareer.entranceExams.map((e) => e.name).join(', ')}.`,
          actionItem: 'Track application deadlines and admit card dates.'
        },
        {
          id: `${selectedCareerId}_s3_m3`,
          title: 'Secure Board Eligibility',
          details: 'Ensure meeting the 10+2 percentage criteria required by top institutions.',
          actionItem: 'Aim for 75%+ (for JEE) or university specific merit cutoffs.'
        }
      ]
    },
    {
      stage: 'Stage 4: Undergraduate College & Specialization',
      timeline: 'Years 1 to 4 in College (Age 18–22)',
      goal: `Earn your degree (${activeCareer.qualificationsAndDegrees[0]}), build practical internships, and master industry tools.`,
      milestones: [
        {
          id: `${selectedCareerId}_s4_m1`,
          title: 'Maintain Stellar Academic GPA',
          details: 'A strong CGPA (8.0+) ensures placement eligibility and global master’s admissions.',
          actionItem: 'Excel in department core labs and theory.'
        },
        {
          id: `${selectedCareerId}_s4_m2`,
          title: 'Complete 2 Industry Internships',
          details: `Gain hands-on work experience in ${activeCareer.workEnvironment}.`,
          actionItem: 'Apply to verified internships via campus placement cell or LinkedIn.'
        },
        {
          id: `${selectedCareerId}_s4_m3`,
          title: 'Capstone Project & Portfolio',
          details: `Develop a comprehensive portfolio demonstrating ${activeCareer.keySkills.join(', ')}.`,
          actionItem: 'Showcase work on GitHub, Behance, or research publications.'
        }
      ]
    },
    {
      stage: 'Stage 5: Professional Career & Higher Qualifications',
      timeline: 'Post-College (Age 22+)',
      goal: `Join the industry as ${activeCareer.title}, pursue advanced certifications, or launch independent ventures.`,
      milestones: [
        {
          id: `${selectedCareerId}_s5_m1`,
          title: 'Campus Placements / Industry Induction',
          details: `Secure an entry role (Average starting package: ${activeCareer.averageStartingSalary}).`,
          actionItem: 'Clear aptitude tests, technical rounds, and behavioral interviews.'
        },
        {
          id: `${selectedCareerId}_s5_m2`,
          title: 'Specialized Master’s / Advanced Certifications',
          details: 'Pursue optional Master’s (M.Tech, MBA via CAT, MD/MS, or LLM) to accelerate leadership.',
          actionItem: 'Target tier-1 postgraduate institutions.'
        },
        {
          id: `${selectedCareerId}_s5_m3`,
          title: 'Long-term Professional Growth',
          details: activeCareer.growthPotential,
          actionItem: 'Seek senior mentorship and expand domain expertise.'
        }
      ]
    }
  ];

  const toggleMilestone = (id: string) => {
    const updated = { ...completedMilestones, [id]: !completedMilestones[id] };
    setCompletedMilestones(updated);
    try {
      localStorage.setItem(`roadmap_milestones_${selectedCareerId}`, JSON.stringify(updated));
    } catch (e) {}
  };

  const handleNotesChange = (text: string) => {
    setStudentNotes(text);
    try {
      localStorage.setItem(`roadmap_notes_${selectedCareerId}`, text);
    } catch (e) {}
  };

  const handlePrint = () => {
    window.print();
  };

  const handleCopyLink = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const completedCount = Object.values(completedMilestones).filter(Boolean).length;
  const totalMilestones = stages.reduce((acc, stage) => acc + stage.milestones.length, 0);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-blue-50 text-blue-700 text-xs font-semibold">
            <Compass className="w-4 h-4" />
            <span>Personalized Career Roadmap Generator</span>
          </div>
          <h1 className="text-3xl font-extrabold font-display text-slate-900">
            Step-by-Step Educational Pathway
          </h1>
          <p className="text-sm text-slate-600 max-w-2xl leading-relaxed">
            Understand exactly what milestones you need to achieve from Class 10 to graduation
            and into your professional career. Track your progress and save your personal notes.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3 no-print">
          <button
            onClick={handleCopyLink}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer"
          >
            {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Share2 className="w-3.5 h-3.5 text-slate-500" />}
            <span>{copiedLink ? 'Link Copied' : 'Share'}</span>
          </button>

          <button
            onClick={handlePrint}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-xs transition-colors cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print / Save PDF</span>
          </button>
        </div>
      </div>

      {/* Career Selector & Progress Strip */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4 no-print">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          <div className="md:col-span-8">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1">
              Select Career to Generate Roadmap:
            </label>
            <select
              value={selectedCareerId}
              onChange={(e) => setSelectedCareerId(e.target.value)}
              className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm font-semibold text-slate-900 focus:outline-none focus:border-blue-600 cursor-pointer"
            >
              {CAREERS_DATA.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.title} ({c.cluster})
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-4 bg-blue-50/70 p-3 rounded-xl border border-blue-100 flex items-center justify-between">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wide text-blue-700 block">
                Your Progress
              </span>
              <span className="text-sm font-extrabold font-mono text-slate-900">
                {completedCount} / {totalMilestones} Milestones Checked
              </span>
            </div>
            <div className="text-right">
              <span className="text-lg font-bold font-mono text-blue-700">
                {Math.round((completedCount / totalMilestones) * 100)}%
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Selected Career Overview Banner */}
      <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white rounded-2xl p-6 sm:p-8 shadow-md">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8 space-y-2">
            <span className="text-xs font-semibold text-blue-300 uppercase tracking-wide">
              {activeCareer.cluster}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-display">
              {activeCareer.title} Roadmap
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed">
              {activeCareer.description}
            </p>
            <div className="flex flex-wrap items-center gap-y-1 gap-x-3 text-xs text-blue-200 pt-2">
              <span>Required: {activeCareer.class11_12Subjects.slice(0, 3).join(', ')}</span>
              <span>·</span>
              <span>Degree: {activeCareer.qualificationsAndDegrees[0]}</span>
              <span>·</span>
              <span>Average Entry: {activeCareer.averageStartingSalary.split('(')[0]}</span>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col items-start lg:items-end gap-3 no-print">
            <button
              onClick={() => onExploreColleges(activeCareer.title)}
              className="px-4 py-2.5 text-xs font-semibold text-slate-900 bg-white hover:bg-slate-100 rounded-xl transition-all shadow-xs cursor-pointer"
            >
              Find NCR Colleges for {activeCareer.title}
            </button>
            <div className="text-[11px] text-slate-300 text-right">
              Top NCR Colleges: {activeCareer.popularCollegesInNCR.slice(0, 3).join(', ')}
            </div>
          </div>
        </div>
      </div>

      {/* 5-Stage Interactive Roadmap Timeline */}
      <div className="space-y-6">
        {stages.map((stage, stageIdx) => (
          <div
            key={stageIdx}
            className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden"
          >
            {/* Stage Header */}
            <div className="bg-slate-50/80 px-6 py-4 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center gap-3">
                <span className="w-7 h-7 rounded-lg bg-blue-600 text-white font-mono font-bold text-xs flex items-center justify-center">
                  0{stageIdx + 1}
                </span>
                <div>
                  <h3 className="text-base font-bold font-display text-slate-900">
                    {stage.stage}
                  </h3>
                  <span className="text-xs text-slate-500 font-medium">{stage.timeline}</span>
                </div>
              </div>

              <div className="text-xs text-slate-600 font-medium sm:text-right max-w-md">
                <span className="font-semibold text-slate-800">Primary Goal:</span> {stage.goal}
              </div>
            </div>

            {/* Milestones Checklist */}
            <div className="p-6 divide-y divide-slate-100 space-y-4">
              {stage.milestones.map((m) => {
                const isChecked = !!completedMilestones[m.id];

                return (
                  <div
                    key={m.id}
                    className={`pt-4 first:pt-0 flex items-start gap-4 transition-all ${
                      isChecked ? 'opacity-70' : ''
                    }`}
                  >
                    <button
                      onClick={() => toggleMilestone(m.id)}
                      className="mt-0.5 text-blue-600 hover:text-blue-700 cursor-pointer shrink-0"
                      title={isChecked ? 'Mark incomplete' : 'Mark complete'}
                    >
                      {isChecked ? (
                        <CheckSquare className="w-5 h-5 text-emerald-600" />
                      ) : (
                        <Square className="w-5 h-5 text-slate-300 hover:text-slate-400" />
                      )}
                    </button>

                    <div className="space-y-1 flex-1">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                        <h4
                          className={`text-sm font-bold text-slate-900 ${
                            isChecked ? 'line-through text-slate-500' : ''
                          }`}
                        >
                          {m.title}
                        </h4>
                        <span className="text-xs font-semibold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-md self-start sm:self-auto">
                          Action: {m.actionItem}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed">{m.details}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Student Notes & Goals Section */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-3 no-print">
        <div className="flex items-center justify-between">
          <label className="text-sm font-bold font-display text-slate-900">
            My Personal Action Notes & College Targets:
          </label>
          <span className="text-xs text-slate-400">Automatically saved to your device</span>
        </div>
        <textarea
          rows={3}
          value={studentNotes}
          onChange={(e) => handleNotesChange(e.target.value)}
          placeholder="E.g., Target score: 98 percentile in JEE Main. Preferred colleges: DTU & NSUT. Next task: finish Class 11 calculus by next month..."
          className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-800 focus:outline-none focus:border-blue-600 focus:bg-white transition-colors"
        />
      </div>

      {/* Disclaimer */}
      <div className="flex items-start gap-3 p-4 bg-slate-100 rounded-xl text-xs text-slate-600 leading-relaxed border border-slate-200">
        <AlertCircle className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
        <div>
          <span className="font-semibold text-slate-800">Dynamic Regulatory Notice:</span> Specific
          academic cutoffs, syllabus weightages, and admission counselling rules (JAC Delhi, JoSAA,
          MCC, CSAS DU) are determined by regulatory authorities annually. Always cross-check current
          official circulars on agency portals before finalizing applications.
        </div>
      </div>
    </div>
  );
};
