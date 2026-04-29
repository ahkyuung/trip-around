"use client";

import type { PlaceCategory, TravelerType } from "@/types";
import { TRAVELER_TYPES } from "@/lib/mock/travelerTypes";
import { useFilterStore } from "@/stores/filterStore";
import { useQuizStore } from "@/stores/quizStore";
import { useMemo } from "react";
import type { Place } from "@/types";

const CATEGORY_OPTIONS: { value: PlaceCategory | "all"; label: string }[] = [
  { value: "all", label: "전체" },
  { value: "spot", label: "명소" },
  { value: "food", label: "맛집" },
  { value: "experience", label: "체험" },
  { value: "history", label: "역사" },
  { value: "stay", label: "한옥스테이" },
];

const CATEGORY_CHIP_COLORS: Record<PlaceCategory, string> = {
  spot: "bg-andong-indigo text-white",
  food: "bg-andong-red text-white",
  experience: "bg-andong-gold text-white",
  history: "bg-andong-sage text-white",
  stay: "bg-[#7A5C3F] text-white",
};

interface MapFiltersProps {
  places: Place[];
}

const MapFilters = ({ places }: MapFiltersProps) => {
  const { selectedCategories, selectedTravelerType, toggleCategory, setTravelerType } = useFilterStore();
  const quizType = useQuizStore((s) => s.travelerType);

  // Count places per category
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: places.length };
    for (const p of places) {
      counts[p.cat] = (counts[p.cat] ?? 0) + 1;
    }
    return counts;
  }, [places]);

  // Auto-select quiz type on first render
  const activeType = selectedTravelerType ?? quizType;

  const handleTypeClick = (type: TravelerType) => {
    setTravelerType(activeType === type ? null : type);
  };

  const handleCategoryClick = (value: PlaceCategory | "all") => {
    if (value === "all") {
      // Clear all category filters
      for (const cat of selectedCategories) {
        toggleCategory(cat);
      }
    } else {
      toggleCategory(value);
    }
  };

  const isAllSelected = selectedCategories.length === 0;

  return (
    <div className="flex flex-col gap-2 px-4 py-2 bg-bg-elevated/80 backdrop-blur-sm">
      {/* Traveler type chips */}
      <div className="flex gap-2 overflow-x-auto scrollbar-none">
        {(Object.values(TRAVELER_TYPES) as { id: TravelerType; name: string; icon: string }[]).map(
          (t) => (
            <button
              key={t.id}
              onClick={() => handleTypeClick(t.id)}
              className={`shrink-0 flex items-center gap-1 px-3 py-1 rounded-pill text-xs font-medium transition-all duration-base ${
                activeType === t.id
                  ? "bg-andong-ink text-white shadow-sm"
                  : "bg-bg-subtle text-fg-muted"
              }`}
            >
              <span>{t.icon}</span>
              <span>{t.name}</span>
            </button>
          ),
        )}
      </div>

      {/* Category chips */}
      <div className="flex gap-2 overflow-x-auto scrollbar-none">
        {CATEGORY_OPTIONS.map(({ value, label }) => {
          const isActive = value === "all" ? isAllSelected : selectedCategories.includes(value);
          const activeColor = value !== "all" ? CATEGORY_CHIP_COLORS[value] : "bg-andong-ink text-white";

          return (
            <button
              key={value}
              onClick={() => handleCategoryClick(value)}
              className={`shrink-0 flex items-center gap-1 px-3 py-1 rounded-pill text-xs font-medium transition-all duration-base ${
                isActive ? activeColor + " shadow-sm" : "bg-bg-subtle text-fg-muted"
              }`}
            >
              <span>{label}</span>
              <span className={`text-2xs ${isActive ? "opacity-70" : "opacity-50"}`}>
                {categoryCounts[value] ?? 0}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default MapFilters;
