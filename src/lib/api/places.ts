import type { Place } from "@/types";
import { ANDONG_PLACES } from "@/lib/mock/places";

export const fetchPlaces = async (): Promise<Place[]> => {
  // TODO: integrate with Tour API when key is available
  return ANDONG_PLACES;
};

export const fetchPlaceById = async (id: string): Promise<Place | null> => {
  const places = await fetchPlaces();
  return places.find((p) => p.id === id) ?? null;
};
