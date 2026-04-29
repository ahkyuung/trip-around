"use client";

import type { ItineraryDay, Place, PlaceCategory } from "@/types";

const CATEGORY_COLORS: Record<PlaceCategory, string> = {
  spot: "bg-andong-indigo",
  food: "bg-andong-red",
  experience: "bg-andong-gold",
  history: "bg-andong-sage",
  stay: "bg-[#7A5C3F]",
};

const DOT_COLORS: Record<PlaceCategory, string> = {
  spot: "border-andong-indigo bg-andong-indigo",
  food: "border-andong-red bg-andong-red",
  experience: "border-andong-gold bg-andong-gold",
  history: "border-andong-sage bg-andong-sage",
  stay: "border-[#7A5C3F] bg-[#7A5C3F]",
};

interface ItineraryTimelineProps {
  day: ItineraryDay;
  places: Place[];
  onRemoveItem: (itemId: string) => void;
}

const ItineraryTimeline = ({ day, places, onRemoveItem }: ItineraryTimelineProps) => {
  const getPlace = (placeId: string) => places.find((p) => p.id === placeId);

  return (
    <div className="relative">
      {day.items.map((item, idx) => {
        const place = getPlace(item.placeId);
        const cat = place?.cat ?? "spot";
        const isLast = idx === day.items.length - 1;

        return (
          <div key={item.id}>
            <div className="flex gap-4">
              {/* Left: time label */}
              <div className="w-14 shrink-0 pt-1 text-right">
                <span className="font-display text-xs text-fg-muted tracking-wide">
                  {item.time}
                </span>
              </div>

              {/* Center: vertical line + dot */}
              <div className="relative flex flex-col items-center">
                <div className={`h-3.5 w-3.5 rounded-full border-2 ${DOT_COLORS[cat]} shrink-0 z-10`} />
                {!isLast && <div className="w-0.5 flex-1 bg-border" />}
              </div>

              {/* Right: place card */}
              <div className="flex-1 pb-6 min-w-0">
                <div className="rounded-xl bg-bg-elevated p-3 shadow-xs border border-border group relative">
                  <div className="flex items-start gap-3">
                    <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-xl ${CATEGORY_COLORS[cat]}/10`}>
                      {place?.img ?? "📍"}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-serif text-sm font-bold text-fg truncate">
                        {place?.name ?? item.placeId}
                      </h4>
                      {item.note && (
                        <p className="mt-0.5 text-xs text-fg-muted line-clamp-2">{item.note}</p>
                      )}
                    </div>
                    <button
                      onClick={() => onRemoveItem(item.id)}
                      className="shrink-0 opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded-full hover:bg-bg-subtle text-fg-subtle"
                      aria-label="삭제"
                    >
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                </div>

                {/* Travel time hint */}
                {!isLast && item.travelTimeFromPrev !== undefined && (
                  <div className="mt-2 ml-2 flex items-center gap-1 text-3xs text-fg-subtle">
                    <span>🚗</span>
                    <span>차량 {item.travelTimeFromPrev}분</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ItineraryTimeline;
