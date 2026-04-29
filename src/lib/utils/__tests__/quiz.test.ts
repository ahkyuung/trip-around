import { describe, it, expect } from "vitest";
import { calculateTravelerType, accumulateScores, INITIAL_SCORES } from "../quiz";

describe("calculateTravelerType", () => {
  it("returns MZ when MZ has highest score", () => {
    expect(calculateTravelerType({ MZ: 10, FAMILY: 5, HISTORY: 3 })).toBe("MZ");
  });

  it("returns FAMILY when FAMILY has highest score", () => {
    expect(calculateTravelerType({ MZ: 2, FAMILY: 8, HISTORY: 4 })).toBe("FAMILY");
  });

  it("returns HISTORY when HISTORY has highest score", () => {
    expect(calculateTravelerType({ MZ: 1, FAMILY: 3, HISTORY: 9 })).toBe("HISTORY");
  });

  it("returns first highest on tie (MZ wins MZ vs FAMILY tie)", () => {
    // reduce picks the first max it encounters, so MZ stays if tied
    expect(calculateTravelerType({ MZ: 5, FAMILY: 5, HISTORY: 3 })).toBe("MZ");
  });
});

describe("accumulateScores", () => {
  it("adds option scores to current scores", () => {
    const result = accumulateScores(INITIAL_SCORES, {
      txt: "test",
      score: { MZ: 3, FAMILY: 1 },
    });
    expect(result).toEqual({ MZ: 3, FAMILY: 1, HISTORY: 0 });
  });

  it("accumulates on top of existing scores", () => {
    const current = { MZ: 5, FAMILY: 2, HISTORY: 3 };
    const result = accumulateScores(current, {
      txt: "test",
      score: { HISTORY: 4 },
    });
    expect(result).toEqual({ MZ: 5, FAMILY: 2, HISTORY: 7 });
  });

  it("does not mutate the original scores", () => {
    const current = { MZ: 1, FAMILY: 1, HISTORY: 1 };
    accumulateScores(current, { txt: "test", score: { MZ: 10 } });
    expect(current).toEqual({ MZ: 1, FAMILY: 1, HISTORY: 1 });
  });
});
