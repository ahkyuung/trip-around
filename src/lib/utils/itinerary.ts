import type { Itinerary, ItineraryDay, ItineraryTemplate, TravelerType } from "@/types";

export const generateItinerary = (
  templates: ItineraryTemplate[],
  travelerType: TravelerType,
  title: string,
): Itinerary => {
  const now = new Date().toISOString();
  const days: ItineraryDay[] = templates.map((t) => ({
    day: t.day,
    label: `DAY ${t.day}`,
    items: t.items.map((item, i) => ({
      id: `item-${t.day}-${i}`,
      time: item.time,
      placeId: item.placeId,
      note: item.note,
    })),
  }));

  return {
    id: `itinerary-${Date.now()}`,
    title,
    travelerType,
    duration: templates.length as 1 | 2 | 3,
    days,
    createdAt: now,
    updatedAt: now,
  };
};
