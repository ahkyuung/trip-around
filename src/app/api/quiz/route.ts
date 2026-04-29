import { NextResponse } from "next/server";
import { QUIZ_QUESTIONS } from "@/lib/mock/quiz";

export const GET = async () => {
  return NextResponse.json(QUIZ_QUESTIONS);
};
