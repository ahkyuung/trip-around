import { useQuery } from "@tanstack/react-query";
import { fetchFestivals } from "@/lib/api/festivals";

export const useFestivals = () =>
  useQuery({ queryKey: ["festivals"], queryFn: fetchFestivals });
