import { describe, it, expect } from "vitest";
import { calculateDistance, estimateTravelTime } from "../distance";

describe("calculateDistance", () => {
  it("returns 0 for same coordinates", () => {
    expect(calculateDistance(128.7, 36.57, 128.7, 36.57)).toBe(0);
  });

  it("calculates distance between Hahoe Village and Andong Station", () => {
    // Hahoe Village: 128.5183, 36.5396
    // Andong Station: 128.7297, 36.5684
    const dist = calculateDistance(128.5183, 36.5396, 128.7297, 36.5684);
    // Roughly ~19 km
    expect(dist).toBeGreaterThan(15);
    expect(dist).toBeLessThan(25);
  });

  it("calculates distance between Wollyeong Bridge and Dosan Seowon", () => {
    // Wollyeong Bridge: 128.7259, 36.5586
    // Dosan Seowon: 128.8218, 36.7276
    const dist = calculateDistance(128.7259, 36.5586, 128.8218, 36.7276);
    // Roughly ~20 km
    expect(dist).toBeGreaterThan(15);
    expect(dist).toBeLessThan(30);
  });
});

describe("estimateTravelTime", () => {
  it("estimates travel time based on 40km/h average", () => {
    // 40 km at 40 km/h = 60 min
    expect(estimateTravelTime(40)).toBe(60);
  });

  it("returns 0 for 0 distance", () => {
    expect(estimateTravelTime(0)).toBe(0);
  });

  it("rounds to nearest minute", () => {
    // 10 km at 40 km/h = 15 min
    expect(estimateTravelTime(10)).toBe(15);
  });
});
