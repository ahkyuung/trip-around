import { NextResponse } from "next/server";
import { TRAVELER_TYPES } from "@/lib/mock/travelerTypes";

export const GET = async () => {
  return NextResponse.json(TRAVELER_TYPES);
};
