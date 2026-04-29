"use client";

import { useRouter } from "next/navigation";
import { TRAVELER_TYPES } from "@/lib/mock/travelerTypes";
import type { TravelerType } from "@/types";

interface QuizResultProps {
  travelerType: TravelerType;
}

const STAMP_CHARS: Record<TravelerType, string> = {
  MZ: "MZ",
  FAMILY: "家",
  HISTORY: "史",
};

const QuizResult = ({ travelerType }: QuizResultProps) => {
  const router = useRouter();
  const info = TRAVELER_TYPES[travelerType];

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-hanji px-6">
      {/* Stamp */}
      <div className="stamp-seal mb-6 h-20 w-20 text-2xl">
        {STAMP_CHARS[travelerType]}
      </div>

      {/* Type info */}
      <p className="eyebrow mb-2">안동 인증</p>
      <h1 className="font-serif text-3xl font-black tracking-tighter text-fg">
        {info.label}
      </h1>
      <p className="mt-2 text-center text-sm text-fg-muted">{info.longDesc}</p>

      {/* Keywords */}
      <div className="mt-4 flex flex-wrap justify-center gap-2">
        {info.keywords.map((kw) => (
          <span
            key={kw}
            className="rounded-pill bg-accent-soft px-3 py-1 text-2xs text-accent"
          >
            #{kw}
          </span>
        ))}
      </div>

      {/* CTA */}
      <button
        onClick={() => router.push("/home")}
        className="mt-8 w-full max-w-xs rounded-xl bg-accent py-3 font-semibold text-fg-on-accent transition-all duration-base hover:bg-accent-hover"
      >
        지도로 시작하기
      </button>
    </div>
  );
};

export default QuizResult;
