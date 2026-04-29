import type { Place } from "@/types";
import { ANDONG_PLACES } from "@/lib/mock/places";

// Server-side: direct import (no network call needed within same process)
export const fetchPlacesServer = (): Place[] => {
  return ANDONG_PLACES;
};

export const fetchPlaceByIdServer = (id: string): Place | null => {
  return ANDONG_PLACES.find((p) => p.id === id) ?? null;
};

// Client-side: fetch from API route
export const fetchPlaces = async (): Promise<Place[]> => {
  const res = await fetch("/api/places");
  if (!res.ok) throw new Error("Failed to fetch places");
  return res.json();
};

export const fetchPlaceById = async (id: string): Promise<Place | null> => {
  const res = await fetch(`/api/places/${id}`);
  if (!res.ok) return null;
  return res.json();
};
