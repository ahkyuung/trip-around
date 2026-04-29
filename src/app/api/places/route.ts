import { NextResponse } from "next/server";
import { ANDONG_PLACES } from "@/lib/mock/places";

export const GET = async () => {
  return NextResponse.json(ANDONG_PLACES);
};
