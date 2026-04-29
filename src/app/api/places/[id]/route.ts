import { NextResponse } from "next/server";
import { ANDONG_PLACES } from "@/lib/mock/places";

export const GET = async (
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) => {
  const { id } = await params;
  const place = ANDONG_PLACES.find((p) => p.id === id);
  if (!place) {
    return NextResponse.json({ error: "Place not found" }, { status: 404 });
  }
  return NextResponse.json(place);
};
