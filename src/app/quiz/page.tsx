"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import QuizIntro from "@/components/quiz/QuizIntro";
import QuizQuestion from "@/components/quiz/QuizQuestion";
import QuizResult from "@/components/quiz/QuizResult";
import { QUIZ_QUESTIONS } from "@/lib/mock/quiz";
import { calculateTravelerType, accumulateScores, INITIAL_SCORES } from "@/lib/utils/quiz";
import { useQuizStore } from "@/stores/quizStore";
import type { TravelerType, QuizOption } from "@/types";

type Stage = "intro" | "questions" | "result";

const QuizPage = () => {
  const [stage, setStage] = useState<Stage>("intro");
  const [step, setStep] = useState(0);
  const [scores, setScores] = useState<Record<TravelerType, number>>(INITIAL_SCORES);
  const { travelerType, setTravelerType } = useQuizStore();
  const router = useRouter();

  const handleStart = () => setStage("questions");

  const handleSkip = () => {
    setTravelerType("MZ"); // default
    router.push("/home");
  };

  const handleSelect = (option: QuizOption) => {
    const newScores = accumulateScores(scores, option);
    setScores(newScores);

    // Auto-advance after 400ms
    setTimeout(() => {
      if (step < QUIZ_QUESTIONS.length - 1) {
        setStep(step + 1);
      } else {
        const result = calculateTravelerType(newScores);
        setTravelerType(result);
        setStage("result");
      }
    }, 400);
  };

  if (stage === "intro") {
    return <QuizIntro onStart={handleStart} onSkip={handleSkip} />;
  }

  if (stage === "result" && travelerType) {
    return <QuizResult travelerType={travelerType} />;
  }

  return (
    <QuizQuestion
      question={QUIZ_QUESTIONS[step]}
      currentStep={step + 1}
      totalSteps={QUIZ_QUESTIONS.length}
      onSelect={handleSelect}
    />
  );
};

export default QuizPage;
