"use client";

import type { QuizQuestion as QuizQuestionType, QuizOption } from "@/types";

interface QuizQuestionProps {
  question: QuizQuestionType;
  currentStep: number;
  totalSteps: number;
  onSelect: (option: QuizOption) => void;
}

const QuizQuestion = ({ question, currentStep, totalSteps, onSelect }: QuizQuestionProps) => (
  <div className="flex min-h-screen flex-col bg-hanji px-6 pt-safe">
    {/* Progress */}
    <div className="flex items-center justify-between py-4">
      <span className="eyebrow">quiz · 안동 여행자 유형</span>
      <span className="text-sm text-fg-muted">{currentStep}/{totalSteps}</span>
    </div>
    {/* Progress bar */}
    <div className="mb-8 h-1 w-full rounded-full bg-bg-muted">
      <div
        className="h-full rounded-full bg-accent transition-all duration-slow"
        style={{ width: `${(currentStep / totalSteps) * 100}%` }}
      />
    </div>
    {/* Question */}
    <h2 className="mb-8 font-serif text-2xl font-bold leading-tight tracking-tighter text-fg">
      {question.q}
    </h2>
    {/* Options */}
    <div className="flex flex-col gap-3">
      {question.options.map((option, i) => (
        <button
          key={i}
          onClick={() => onSelect(option)}
          className="rounded-xl border-2 border-border bg-bg-elevated px-5 py-4 text-left text-fg transition-all duration-base hover:border-accent hover:shadow-sm active:scale-[0.98]"
        >
          {option.txt}
        </button>
      ))}
    </div>
  </div>
);

export default QuizQuestion;
