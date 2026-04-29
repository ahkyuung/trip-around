import type { Festival } from "@/types";
import { ANDONG_FESTIVALS } from "@/lib/mock/festivals";

// Server-side: direct import (no network call needed within same process)
export const fetchFestivalsServer = (): Festival[] => {
  return ANDONG_FESTIVALS;
};

// Client-side: fetch from API route
export const fetchFestivals = async (): Promise<Festival[]> => {
  const res = await fetch("/api/festivals");
  if (!res.ok) throw new Error("Failed to fetch festivals");
  return res.json();
};
