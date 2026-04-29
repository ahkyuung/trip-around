import { NextResponse } from "next/server";
import { ANDONG_FESTIVALS } from "@/lib/mock/festivals";

export const GET = async () => {
  return NextResponse.json(ANDONG_FESTIVALS);
};
