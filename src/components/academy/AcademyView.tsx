import React, { useState } from 'react';
import { 
  GraduationCap, 
  BookOpen, 
  Award, 
  CheckCircle2, 
  HelpCircle, 
  FileCheck, 
  ShieldCheck, 
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const AcademyView: React.FC = () => {
  const { showToast } = useApp();
  const [activeQuizStep, setActiveQuizStep] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([]);
  const [quizFinished, setQuizFinished] = useState(false);

  const quizQuestions = [
    {
      question: "What does RERA Carpet Area strictly include by law?",
      options: [
        "The net usable floor area of an apartment, excluding external walls and balconies.",
        "The entire super built-up area including lift shafts and clubhouses.",
        "Only the bedroom and living room dimensions.",
        "Car parking allotment and open terrace area.",
      ],
      correct: 0,
      explanation: "Under RERA section 2(k), carpet area means the net usable floor area of an apartment, excluding the area covered by the external walls and service shafts.",
    },
    {
      question: "In Dholera SIR, what is an 'NA Order'?",
      options: [
        "National Assessment Certificate for buildings.",
        "Non-Agricultural permission issued under Section 65 of Gujarat Land Revenue Code.",
        "Non-Approval notice by municipal authorities.",
        "Notice of Acquisition by industrial bodies.",
      ],
      correct: 1,
      explanation: "NA (Non-Agricultural) order converts agricultural land for residential, commercial, or industrial utilization legally.",
    },
    {
      question: "How many years of title search is standard practice in MP real estate?",
      options: [
        "3 years",
        "10 years",
        "30 years (Chain of Title search)",
        "5 years",
      ],
      correct: 2,
      explanation: "A 30-year search report in the Sub-Registrar records ensures that there are no adverse encumbrances or prior mortgaged claims.",
    },
  ];

  const handleSelectOption = (idx: number) => {
    const nextAnswers = [...selectedAnswers];
    nextAnswers[activeQuizStep] = idx;
    setSelectedAnswers(nextAnswers);
  };

  const handleNextQuestion = () => {
    if (activeQuizStep < quizQuestions.length - 1) {
      setActiveQuizStep(prev => prev + 1);
    } else {
      setQuizFinished(true);
      showToast('Congratulations on completing the Real Estate Due Diligence Assessment!');
    }
  };

  const score = selectedAnswers.reduce((acc, ans, i) => {
    return ans === quizQuestions[i].correct ? acc + 1 : acc;
  }, 0);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10 text-slate-100">
      {/* Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-semibold">
          <GraduationCap className="w-4 h-4 text-amber-400" />
          <span>SHRINATHA REALTY ACADEMY • EMPOWERING BUYERS</span>
        </div>

        <h1 className="font-serif text-3xl sm:text-4xl font-bold text-white">
          Real Estate Literacy & Buyer Academy
        </h1>

        <p className="text-sm text-slate-300 max-w-2xl mx-auto">
          Founded under the academic guidance of <strong>Prof. Prashant Sharma</strong>, we believe an educated buyer makes fearless, sound investments.
        </p>
      </div>

      {/* Core Knowledge Pillars Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
            <BookOpen className="w-5 h-5" />
          </div>
          <h3 className="font-serif font-bold text-base text-white">
            1. Carpet Area vs Super Built-up
          </h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Understand how loading factors (typically 25% - 35%) inflate quoted square footage, and why you must calculate price per carpet square foot.
          </p>
        </div>

        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h3 className="font-serif font-bold text-base text-white">
            2. MP RERA Escrow Norms
          </h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            How RERA 70% escrow accounts safeguard your advance installments, preventing developers from diverting funds to alternate projects.
          </p>
        </div>

        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center">
            <FileCheck className="w-5 h-5" />
          </div>
          <h3 className="font-serif font-bold text-base text-white">
            3. Dholera Land Zoning & DSIRDA
          </h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Learn to read Town Planning (TP) scheme maps, Green belt restrictions, and industrial buffer zones before investing in Dholera plots.
          </p>
        </div>
      </div>

      {/* Interactive Certification Quiz */}
      <div className="p-8 rounded-3xl bg-slate-900/90 border border-amber-500/30 shadow-2xl max-w-3xl mx-auto space-y-6">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-amber-400" />
            <h2 className="font-serif text-lg font-bold text-white">
              Verified Buyer Knowledge Assessment
            </h2>
          </div>
          {!quizFinished && (
            <span className="text-xs font-mono text-amber-300">
              Question {activeQuizStep + 1} of {quizQuestions.length}
            </span>
          )}
        </div>

        {!quizFinished ? (
          <div className="space-y-5">
            <h3 className="font-serif font-bold text-base text-slate-100">
              {quizQuestions[activeQuizStep].question}
            </h3>

            <div className="space-y-2.5">
              {quizQuestions[activeQuizStep].options.map((opt, idx) => {
                const isSelected = selectedAnswers[activeQuizStep] === idx;
                return (
                  <button
                    key={idx}
                    onClick={() => handleSelectOption(idx)}
                    className={`w-full text-left p-3.5 rounded-xl border text-xs transition cursor-pointer flex items-center justify-between ${
                      isSelected
                        ? 'bg-amber-500/20 border-amber-400 text-amber-200 font-semibold'
                        : 'bg-slate-950/80 hover:bg-slate-800 border-slate-800 text-slate-300'
                    }`}
                  >
                    <span>{opt}</span>
                    {isSelected && <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />}
                  </button>
                );
              })}
            </div>

            <div className="pt-3 flex justify-end">
              <button
                disabled={selectedAnswers[activeQuizStep] === undefined}
                onClick={handleNextQuestion}
                className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-40 text-slate-950 font-bold text-xs transition flex items-center gap-1.5"
              >
                <span>{activeQuizStep === quizQuestions.length - 1 ? 'Finish Assessment' : 'Next Question'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          <div className="text-center space-y-4 py-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-400 flex items-center justify-center text-emerald-400 mx-auto">
              <Award className="w-8 h-8" />
            </div>
            <h3 className="font-serif text-2xl font-bold text-white">
              Assessment Completed! Score: {score}/{quizQuestions.length}
            </h3>
            <p className="text-xs text-slate-300 max-w-md mx-auto">
              You are certified as a <strong>Savvy Real Estate Decision Maker</strong> under the Shrinatha Realty Literacy Program.
            </p>
            <div className="pt-2">
              <button
                onClick={() => {
                  setQuizFinished(false);
                  setActiveQuizStep(0);
                  setSelectedAnswers([]);
                }}
                className="px-5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold"
              >
                Retake Assessment
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
