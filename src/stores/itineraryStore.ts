import { create } from "zustand";
import type { Itinerary, ItineraryItem } from "@/types";

interface ItineraryState {
  currentItinerary: Itinerary | null;
  setItinerary: (itinerary: Itinerary) => void;
  addItem: (day: number, item: ItineraryItem) => void;
  removeItem: (day: number, itemId: string) => void;
  reorderItems: (day: number, items: ItineraryItem[]) => void;
  clearItinerary: () => void;
}

export const useItineraryStore = create<ItineraryState>((set) => ({
  currentItinerary: null,
  setItinerary: (itinerary) => set({ currentItinerary: itinerary }),
  addItem: (day, item) =>
    set((state) => {
      if (!state.currentItinerary) return state;
      return {
        currentItinerary: {
          ...state.currentItinerary,
          days: state.currentItinerary.days.map((d) =>
            d.day === day ? { ...d, items: [...d.items, item] } : d,
          ),
          updatedAt: new Date().toISOString(),
        },
      };
    }),
  removeItem: (day, itemId) =>
    set((state) => {
      if (!state.currentItinerary) return state;
      return {
        currentItinerary: {
          ...state.currentItinerary,
          days: state.currentItinerary.days.map((d) =>
            d.day === day ? { ...d, items: d.items.filter((i) => i.id !== itemId) } : d,
          ),
          updatedAt: new Date().toISOString(),
        },
      };
    }),
  reorderItems: (day, items) =>
    set((state) => {
      if (!state.currentItinerary) return state;
      return {
        currentItinerary: {
          ...state.currentItinerary,
          days: state.currentItinerary.days.map((d) =>
            d.day === day ? { ...d, items } : d,
          ),
          updatedAt: new Date().toISOString(),
        },
      };
    }),
  clearItinerary: () => set({ currentItinerary: null }),
}));
