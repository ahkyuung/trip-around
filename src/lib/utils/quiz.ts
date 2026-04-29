import type { TravelerType, QuizOption } from "@/types";

export const INITIAL_SCORES: Record<TravelerType, number> = { MZ: 0, FAMILY: 0, HISTORY: 0 };

export const calculateTravelerType = (scores: Record<TravelerType, number>): TravelerType => {
  const types: TravelerType[] = ["MZ", "FAMILY", "HISTORY"];
  return types.reduce((max, type) => (scores[type] > scores[max] ? type : max));
};

export const accumulateScores = (
  current: Record<TravelerType, number>,
  option: QuizOption,
): Record<TravelerType, number> => {
  const next = { ...current };
  (Object.keys(option.score) as TravelerType[]).forEach((type) => {
    next[type] += option.score[type] ?? 0;
  });
  return next;
};
