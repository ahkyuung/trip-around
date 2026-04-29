"use client";

import { useState, useCallback } from "react";
import { usePlaces } from "@/hooks/usePlaces";
import { useItineraryStore } from "@/stores/itineraryStore";
import { useQuizStore } from "@/stores/quizStore";
import { ITINERARY_TEMPLATES } from "@/lib/mock/itineraryTemplates";
import { generateItinerary } from "@/lib/utils/itinerary";
import type { Place, TravelerType, ItineraryItem } from "@/types";
import { TRAVELER_TYPES } from "@/lib/mock/travelerTypes";
import DurationToggle from "@/components/itinerary/DurationToggle";
import ItineraryTimeline from "@/components/itinerary/ItineraryTimeline";
import PlaceSearch from "@/components/itinerary/PlaceSearch";
import Link from "next/link";

const DURATION_LABELS: Record<number, string> = { 1: "당일치기", 2: "1박 2일", 3: "2박 3일" };

const nextTimeSlot = (items: ItineraryItem[]): string => {
  if (items.length === 0) return "10:00";
  const last = items[items.length - 1];
  const [h, m] = last.time.split(":").map(Number);
  const nextH = h + 2;
  return `${String(nextH).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
};

const ItineraryPage = () => {
  const { data: places = [], isLoading } = usePlaces();
  const { currentItinerary, setItinerary, addItem, removeItem } = useItineraryStore();
  const { travelerType } = useQuizStore();
  const [duration, setDuration] = useState<1 | 2 | 3>(currentItinerary?.duration ?? 1);
  const [activeDay, setActiveDay] = useState(1);

  const effectiveType: TravelerType = travelerType ?? "MZ";
  const typeInfo = TRAVELER_TYPES[effectiveType];

  const handleUseTemplate = useCallback(() => {
    const key = `${effectiveType}_${duration}`;
    const templates = ITINERARY_TEMPLATES[key];
    if (!templates) return;
    const itinerary = generateItinerary(templates, effectiveType, `${typeInfo.label} ${DURATION_LABELS[duration]}`);
    setItinerary(itinerary);
  }, [effectiveType, duration, typeInfo, setItinerary]);

  const handleStartEmpty = useCallback(() => {
    const days = Array.from({ length: duration }, (_, i) => ({
      day: i + 1,
      label: `DAY ${i + 1}`,
      items: [] as ItineraryItem[],
    }));
    setItinerary({
      id: `itinerary-${Date.now()}`,
      title: `나만의 ${DURATION_LABELS[duration]} 일정`,
      travelerType: effectiveType,
      duration,
      days,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });
  }, [duration, effectiveType, setItinerary]);

  const handleDurationChange = useCallback(
    (newDuration: 1 | 2 | 3) => {
      setDuration(newDuration);
      // If no itinerary yet, just update duration
      if (currentItinerary) {
        // Re-generate with new duration
        const key = `${effectiveType}_${newDuration}`;
        const templates = ITINERARY_TEMPLATES[key];
        if (templates) {
          const itinerary = generateItinerary(templates, effectiveType, `${typeInfo.label} ${DURATION_LABELS[newDuration]}`);
          setItinerary(itinerary);
          setActiveDay(1);
        }
      }
    },
    [currentItinerary, effectiveType, typeInfo, setItinerary],
  );

  const handleAddPlace = useCallback(
    (place: Place) => {
      if (!currentItinerary) return;
      const dayData = currentItinerary.days.find((d) => d.day === activeDay);
      const time = nextTimeSlot(dayData?.items ?? []);
      const item: ItineraryItem = {
        id: `item-${activeDay}-${Date.now()}`,
        time,
        placeId: place.id,
        note: place.desc,
      };
      addItem(activeDay, item);
    },
    [currentItinerary, activeDay, addItem],
  );

  const handleRemoveItem = useCallback(
    (itemId: string) => {
      removeItem(activeDay, itemId);
    },
    [activeDay, removeItem],
  );

  if (isLoading) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center">
        <div className="h-8 w-8 rounded-full border-2 border-andong-gold border-t-transparent animate-spin" />
      </div>
    );
  }

  // No itinerary: recommendation view
  if (!currentItinerary) {
    return (
      <div className="min-h-screen bg-bg pb-24">
        <div className="px-5 pt-6 pb-4">
          <h1 className="font-serif text-3xl font-bold text-fg">일정 만들기</h1>
          <p className="mt-1 text-sm text-fg-muted">
            {typeInfo.icon} {typeInfo.label} 여행자를 위한 추천 코스
          </p>
        </div>

        <div className="dancheong-stripe mx-5 mb-6 rounded-full" />

        {/* Duration selector */}
        <div className="px-5 mb-6">
          <DurationToggle selected={duration} onChange={setDuration} />
        </div>

        {/* Recommendation preview */}
        {ITINERARY_TEMPLATES[`${effectiveType}_${duration}`] ? (
          <div className="px-5">
            <div className="rounded-2xl bg-bg-elevated p-5 shadow-sm border border-border">
              <span className="eyebrow">{typeInfo.name} PICK</span>
              <h2 className="font-serif text-xl font-bold text-fg mt-2">
                {typeInfo.label} {DURATION_LABELS[duration]}
              </h2>
              <p className="text-sm text-fg-muted mt-1 mb-4">{typeInfo.longDesc}</p>

              {/* Preview items */}
              <div className="space-y-2 mb-5">
                {ITINERARY_TEMPLATES[`${effectiveType}_${duration}`].map((day) => (
                  <div key={day.day}>
                    <span className="font-display text-2xs text-fg-subtle">DAY {day.day}</span>
                    <div className="flex flex-wrap gap-1.5 mt-1">
                      {day.items.map((item) => {
                        const place = places.find((p) => p.id === item.placeId);
                        return (
                          <span
                            key={item.placeId}
                            className="px-2 py-1 rounded-lg bg-bg-subtle text-xs text-fg-muted"
                          >
                            {place?.img ?? "📍"} {place?.name ?? item.placeId}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex gap-3">
                <button
                  onClick={handleUseTemplate}
                  className="flex-1 rounded-xl bg-accent px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
                >
                  이걸 그대로 쓸게요
                </button>
                <button
                  onClick={handleStartEmpty}
                  className="flex-1 rounded-xl bg-bg-subtle px-4 py-2.5 text-sm font-medium text-fg-muted transition-colors hover:bg-bg-muted"
                >
                  처음부터 만들기
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="px-5">
            <div className="rounded-2xl bg-bg-elevated p-6 text-center shadow-sm border border-border">
              <p className="text-sm text-fg-muted mb-4">
                이 조합의 템플릿이 아직 없어요.
              </p>
              <button
                onClick={handleStartEmpty}
                className="rounded-xl bg-accent px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
              >
                처음부터 만들기
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  // Has itinerary: timeline view
  const activeDayData = currentItinerary.days.find((d) => d.day === activeDay);

  return (
    <div className="min-h-screen bg-bg pb-24">
      {/* Header */}
      <div className="px-5 pt-6 pb-2 flex items-start justify-between">
        <div>
          <h1 className="font-serif text-2xl font-bold text-fg">{currentItinerary.title}</h1>
          <p className="mt-0.5 text-xs text-fg-subtle">
            {typeInfo.icon} {typeInfo.label} · {DURATION_LABELS[currentItinerary.duration]}
          </p>
        </div>
        <button
          onClick={() => useItineraryStore.getState().clearItinerary()}
          className="text-xs text-fg-subtle hover:text-danger transition-colors"
        >
          초기화
        </button>
      </div>

      {/* Duration toggle */}
      <div className="px-5 mt-3 mb-4">
        <DurationToggle selected={duration} onChange={handleDurationChange} />
      </div>

      <div className="dancheong-stripe mx-5 mb-4 rounded-full" />

      {/* Day tabs */}
      {currentItinerary.days.length > 1 && (
        <div className="flex gap-2 px-5 mb-4">
          {currentItinerary.days.map((d) => (
            <button
              key={d.day}
              onClick={() => setActiveDay(d.day)}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition-all duration-base ${
                activeDay === d.day
                  ? "bg-andong-indigo text-white shadow-xs"
                  : "bg-bg-subtle text-fg-muted hover:bg-bg-muted"
              }`}
            >
              <span className="font-display text-2xs">{d.label}</span>
            </button>
          ))}
        </div>
      )}

      {/* Timeline */}
      <div className="px-5">
        {activeDayData && activeDayData.items.length > 0 ? (
          <ItineraryTimeline
            day={activeDayData}
            places={places}
            onRemoveItem={handleRemoveItem}
          />
        ) : (
          <div className="rounded-2xl bg-bg-elevated p-8 text-center border border-border mb-4">
            <p className="font-serif text-lg font-bold text-fg mb-2">
              DAY {activeDay}을 시작해보세요
            </p>
            <p className="text-sm text-fg-muted mb-4">아래에서 장소를 추가하거나</p>
            <Link
              href="/home"
              className="inline-block rounded-xl bg-andong-indigo px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-andong-indigo/90"
            >
              지도에서 장소 고르기
            </Link>
          </div>
        )}

        {/* Place search */}
        <div className="mt-4">
          <PlaceSearch places={places} onAdd={handleAddPlace} />
        </div>
      </div>
    </div>
  );
};

export default ItineraryPage;
