import { create } from "zustand";
import type { PlaceCategory, TravelerType } from "@/types";

interface FilterState {
  selectedCategories: PlaceCategory[];
  selectedTravelerType: TravelerType | null;
  toggleCategory: (category: PlaceCategory) => void;
  setTravelerType: (type: TravelerType | null) => void;
  resetFilters: () => void;
}

export const useFilterStore = create<FilterState>((set) => ({
  selectedCategories: [],
  selectedTravelerType: null,
  toggleCategory: (category) =>
    set((state) => ({
      selectedCategories: state.selectedCategories.includes(category)
        ? state.selectedCategories.filter((c) => c !== category)
        : [...state.selectedCategories, category],
    })),
  setTravelerType: (type) => set({ selectedTravelerType: type }),
  resetFilters: () => set({ selectedCategories: [], selectedTravelerType: null }),
}));
