import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { TravelerType } from "@/types";

interface QuizState {
  travelerType: TravelerType | null;
  hasCompletedQuiz: boolean;
  setTravelerType: (type: TravelerType) => void;
  resetQuiz: () => void;
}

export const useQuizStore = create<QuizState>()(
  persist(
    (set) => ({
      travelerType: null,
      hasCompletedQuiz: false,
      setTravelerType: (type) => set({ travelerType: type, hasCompletedQuiz: true }),
      resetQuiz: () => set({ travelerType: null, hasCompletedQuiz: false }),
    }),
    { name: "trip-around-quiz" },
  ),
);
