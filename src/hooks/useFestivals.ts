import { useQuery } from "@tanstack/react-query";
import { fetchFestivals } from "@/lib/api/festivals";
import type { Festival } from "@/types";

export const useFestivals = (initialData?: Festival[]) =>
  useQuery({
    queryKey: ["festivals"],
    queryFn: fetchFestivals,
    initialData,
    ...(initialData && { initialDataUpdatedAt: Date.now() }),
  });
