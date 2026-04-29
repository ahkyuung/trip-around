"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useQuizStore } from "@/stores/quizStore";

const RootPage = () => {
  const router = useRouter();
  const hasCompletedQuiz = useQuizStore((s) => s.hasCompletedQuiz);

  useEffect(() => {
    router.replace(hasCompletedQuiz ? "/home" : "/quiz");
  }, [hasCompletedQuiz, router]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-bg">
      <div className="dancheong-stripe w-32" />
    </div>
  );
};

export default RootPage;
