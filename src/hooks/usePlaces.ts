import { useQuery } from "@tanstack/react-query";
import { fetchPlaces, fetchPlaceById } from "@/lib/api/places";
import type { Place } from "@/types";

export const usePlaces = (initialData?: Place[]) =>
  useQuery({
    queryKey: ["places"],
    queryFn: fetchPlaces,
    initialData,
    ...(initialData && { initialDataUpdatedAt: Date.now() }),
  });

export const usePlace = (id: string, initialData?: Place | null) =>
  useQuery({
    queryKey: ["places", id],
    queryFn: () => fetchPlaceById(id),
    enabled: !!id,
    initialData: initialData ?? undefined,
    ...(initialData && { initialDataUpdatedAt: Date.now() }),
  });
