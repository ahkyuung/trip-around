import { useQuery } from "@tanstack/react-query";
import { fetchPlaces, fetchPlaceById } from "@/lib/api/places";

export const usePlaces = () =>
  useQuery({ queryKey: ["places"], queryFn: fetchPlaces });

export const usePlace = (id: string) =>
  useQuery({ queryKey: ["places", id], queryFn: () => fetchPlaceById(id), enabled: !!id });
