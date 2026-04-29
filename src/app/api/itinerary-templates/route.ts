import { NextResponse } from "next/server";
import { ITINERARY_TEMPLATES, TRAVEL_DURATIONS } from "@/lib/mock/itineraryTemplates";

export const GET = async () => {
  return NextResponse.json({ templates: ITINERARY_TEMPLATES, durations: TRAVEL_DURATIONS });
};
