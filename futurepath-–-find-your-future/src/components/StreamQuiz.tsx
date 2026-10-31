import React, { useState } from 'react';
import { QUIZ_QUESTIONS, STREAMS_DATA, StreamInfo } from '../data/database';
import { ArrowLeft, ArrowRight, RotateCcw, CheckCircle, AlertCircle, Sparkles, BookOpen } from 'lucide-react';

interface StreamQuizProps {
  onExploreCareersForStream: (streamId: string) => void;
  onExploreCollegesForStream: (streamId: string) => void;
  onBack?: () => void;
}

export const StreamQuiz: React.FC<StreamQuizProps> = ({
  onExploreCareersForStream,
  onExploreCollegesForStream,
  onBack
}) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([]);
  const [isCompleted, setIsCompleted] = useState(false);

  const currentQuestion = QUIZ_QUESTIONS[currentQuestionIndex];
  const selectedOptionIndex = selectedAnswers[currentQuestionIndex];

  const handleSelectOption = (optionIndex: number) => {
    const updated = [...selectedAnswers];
    updated[currentQuestionIndex] = optionIndex;
    setSelectedAnswers(updated);
  };

  const handleNext = () => {
    if (currentQuestionIndex < QUIZ_QUESTIONS.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setIsCompleted(true);
    }
  };

  const handlePrev = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleReset = () => {
    setCurrentQuestionIndex(0);
    setSelectedAnswers([]);
    setIsCompleted(false);
  };

  // Calculate results
  const calculateResult = () => {
    const scores: Record<string, number> = {
      pcm: 0,
      pcb: 0,
      pcmb: 0,
      'comm-math': 0,
      'comm-nonmath': 0,
      arts: 0
    };

    selectedAnswers.forEach((ansIndex, qIndex) => {
      if (ansIndex !== undefined && QUIZ_QUESTIONS[qIndex]) {
        const option = QUIZ_QUESTIONS[qIndex].options[ansIndex];
        if (option && option.scores) {
          scores.pcm += option.scores.pcm || 0;
          scores.pcb += option.scores.pcb || 0;
          scores.pcmb += option.scores.pcmb || 0;
          scores['comm-math'] += option.scores['comm-math'] || 0;
          scores['comm-nonmath'] += option.scores['comm-nonmath'] || 0;
          scores.arts += option.scores.arts || 0;
        }
      }
    });

    const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);
    const topStreamId = sorted[0][0];
    const secondStreamId = sorted[1][0];

    const topStream = STREAMS_DATA.find((s) => s.id === topStreamId) || STREAMS_DATA[0];
    const secondStream = STREAMS_DATA.find((s) => s.id === secondStreamId) || STREAMS_DATA[3];

    const maxScore = Math.max(...Object.values(scores), 1);
    const topScore = sorted[0][1];
    const matchPercentage = Math.min(98, Math.round((topScore / (QUIZ_QUESTIONS.length * 3)) * 100) + 20);

    return {
      topStream,
      secondStream,
      scores,
      matchPercentage
    };
  };

  if (isCompleted) {
    const { topStream, secondStream, matchPercentage, scores } = calculateResult();

    return (
      <div className="max-w-4xl mx-auto px-4 py-8 sm:py-12">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-10 space-y-8">
          {/* Header */}
          <div className="text-center space-y-3 pb-6 border-b border-slate-200">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-blue-50 text-blue-700 text-xs font-semibold">
              <Sparkles className="w-4 h-4" />
              <span>Your Stream Assessment Results</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-display text-slate-900">
              Recommended: {topStream.name}
            </h2>
            <p className="text-sm text-slate-600 max-w-xl mx-auto leading-relaxed">
              Based on your answers regarding analytical interests, work styles, and future goals,
              this stream provides your strongest natural fit.
            </p>
            <div className="inline-block bg-blue-600 text-white font-mono text-sm px-4 py-1.5 rounded-lg font-bold">
              {matchPercentage}% Alignment Match
            </div>
          </div>

          {/* Top Recommendation Deep Dive */}
          <div className="space-y-6">
            <div>
              <h3 className="text-base font-bold font-display text-slate-900 mb-2">
                Why this stream suits your profile:
              </h3>
              <ul className="space-y-2 text-sm text-slate-600">
                {topStream.suitableFor.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Core & Elective Subjects */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 p-5 rounded-xl border border-slate-200">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Compulsory Core Subjects
                </span>
                <p className="text-sm font-semibold text-slate-800 mt-1">
                  {topStream.coreSubjects.join(', ')}
                </p>
              </div>
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Recommended Electives
                </span>
                <p className="text-sm font-semibold text-slate-800 mt-1">
                  {topStream.electiveSubjects.join(', ')}
                </p>
              </div>
            </div>

            {/* Top Careers & Entrance Exams */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="border border-slate-200 p-5 rounded-xl">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  High-Impact Career Options
                </span>
                <div className="mt-2 flex flex-wrap gap-1.5 text-xs text-slate-700">
                  {topStream.topCareers.map((c, i) => (
                    <span key={i} className="bg-slate-100 px-2 py-1 rounded-md font-medium">
                      {c}
                    </span>
                  ))}
                </div>
              </div>

              <div className="border border-slate-200 p-5 rounded-xl">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Accepted Entrance Examinations
                </span>
                <div className="mt-2 flex flex-wrap gap-1.5 text-xs text-slate-700">
                  {topStream.entranceExams.map((e, i) => (
                    <span key={i} className="bg-slate-100 px-2 py-1 rounded-md font-medium">
                      {e}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* 2nd Best Fit Option */}
            <div className="p-4 bg-purple-50/60 rounded-xl border border-purple-200">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold text-purple-700 uppercase tracking-wide">
                    Alternative Strong Match:
                  </span>
                  <h4 className="text-base font-bold font-display text-slate-900 mt-0.5">
                    {secondStream.name}
                  </h4>
                  <p className="text-xs text-slate-600 mt-1">
                    {secondStream.tagline}
                  </p>
                </div>
              </div>
            </div>

            {/* Ethical Guidance Disclaimer */}
            <div className="flex items-start gap-3 p-4 bg-amber-50 rounded-xl border border-amber-200 text-xs text-amber-900 leading-relaxed">
              <AlertCircle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold">Important Guidance Note:</span> This assessment is meant
                for self-exploration and guidance, not as an absolute decision. Admission and career success
                depend on dedication and consistent practice across all streams. No stream is superior or inferior.
                We encourage you to discuss these results with your teachers, career counselors, and parents.
              </div>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-slate-200">
            <button
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Retake Quiz</span>
            </button>

            <div className="flex items-center gap-3">
              <button
                onClick={() => onExploreCareersForStream(topStream.id)}
                className="px-4 py-2.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-xs transition-colors cursor-pointer"
              >
                Explore Careers for this Stream
              </button>
              <button
                onClick={() => onExploreCollegesForStream(topStream.id)}
                className="px-4 py-2.5 text-xs font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
              >
                Find NCR Colleges
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 sm:py-12">
      {/* Quiz Container */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-10 space-y-6">
        {/* Progress Header */}
        <div className="space-y-3 pb-4 border-b border-slate-100">
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span className="font-semibold text-blue-600">
              Question {currentQuestionIndex + 1} of {QUIZ_QUESTIONS.length}
            </span>
            <span className="font-mono tabular-nums">
              {Math.round(((currentQuestionIndex + 1) / QUIZ_QUESTIONS.length) * 100)}% Completed
            </span>
          </div>

          {/* Progress Bar */}
          <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-600 transition-all duration-300 rounded-full"
              style={{
                width: `${((currentQuestionIndex + 1) / QUIZ_QUESTIONS.length) * 100}%`
              }}
            ></div>
          </div>
        </div>

        {/* Current Question */}
        <div className="space-y-2">
          <h2 className="text-xl sm:text-2xl font-bold font-display text-slate-900 leading-snug">
            {currentQuestion.question}
          </h2>
          <p className="text-xs sm:text-sm text-slate-500">
            {currentQuestion.subtitle}
          </p>
        </div>

        {/* Options */}
        <div className="space-y-3 pt-2">
          {currentQuestion.options.map((option, idx) => {
            const isSelected = selectedOptionIndex === idx;

            return (
              <button
                key={idx}
                type="button"
                onClick={() => handleSelectOption(idx)}
                className={`w-full text-left p-4 sm:p-5 rounded-xl border transition-all cursor-pointer ${
                  isSelected
                    ? 'border-blue-600 bg-blue-50/60 shadow-xs ring-1 ring-blue-600'
                    : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50/80 bg-white'
                }`}
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 mt-0.5 ${
                      isSelected
                        ? 'border-blue-600 bg-blue-600 text-white'
                        : 'border-slate-300 bg-white'
                    }`}
                  >
                    {isSelected && <div className="w-2 h-2 rounded-full bg-white"></div>}
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-semibold text-slate-900 leading-snug">
                      {option.text}
                    </p>
                    {isSelected && (
                      <p className="text-xs text-blue-700 pt-1 leading-relaxed">
                        {option.explanation}
                      </p>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Navigation Controls */}
        <div className="flex items-center justify-between pt-6 border-t border-slate-100">
          <button
            onClick={handlePrev}
            disabled={currentQuestionIndex === 0}
            className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
              currentQuestionIndex === 0
                ? 'text-slate-300 cursor-not-allowed'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Previous</span>
          </button>

          <button
            onClick={handleNext}
            disabled={selectedOptionIndex === undefined}
            className={`inline-flex items-center gap-1.5 px-6 py-2.5 text-xs font-semibold rounded-lg shadow-xs transition-all cursor-pointer ${
              selectedOptionIndex === undefined
                ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                : 'bg-blue-600 hover:bg-blue-700 text-white shadow-sm'
            }`}
          >
            <span>
              {currentQuestionIndex === QUIZ_QUESTIONS.length - 1 ? 'See Recommendations' : 'Next Question'}
            </span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
