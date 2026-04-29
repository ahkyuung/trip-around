import { describe, it, expect } from "vitest";
import { generateItinerary } from "../itinerary";
import type { ItineraryTemplate } from "@/types";

describe("generateItinerary", () => {
  const mockTemplates: ItineraryTemplate[] = [
    {
      day: 1,
      items: [
        { time: "10:00", placeId: "hahoe", note: "하회마을 산책" },
        { time: "14:00", placeId: "dosan", note: "도산서원 관람" },
      ],
    },
  ];

  it("generates an itinerary from templates", () => {
    const result = generateItinerary(mockTemplates, "HISTORY", "역사 탐방 코스");

    expect(result.title).toBe("역사 탐방 코스");
    expect(result.travelerType).toBe("HISTORY");
    expect(result.duration).toBe(1);
    expect(result.days).toHaveLength(1);
    expect(result.days[0].label).toBe("DAY 1");
    expect(result.days[0].items).toHaveLength(2);
    expect(result.days[0].items[0].placeId).toBe("hahoe");
    expect(result.days[0].items[1].placeId).toBe("dosan");
  });

  it("assigns unique item ids", () => {
    const result = generateItinerary(mockTemplates, "MZ", "테스트");
    const ids = result.days[0].items.map((i) => i.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("sets createdAt and updatedAt to the same value", () => {
    const result = generateItinerary(mockTemplates, "FAMILY", "가족 여행");
    expect(result.createdAt).toBe(result.updatedAt);
  });
});
