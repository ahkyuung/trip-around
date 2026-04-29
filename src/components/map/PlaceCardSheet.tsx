"use client";

import type { Place, PlaceCategory } from "@/types";
import { TRAVELER_TYPES } from "@/lib/mock/travelerTypes";
import Link from "next/link";

const CATEGORY_LABELS: Record<PlaceCategory, string> = {
  spot: "명소",
  food: "맛집",
  experience: "체험",
  history: "역사",
  stay: "한옥스테이",
};

const CATEGORY_COLORS: Record<PlaceCategory, string> = {
  spot: "bg-andong-indigo",
  food: "bg-andong-red",
  experience: "bg-andong-gold",
  history: "bg-andong-sage",
  stay: "bg-[#7A5C3F]",
};

interface PlaceCardSheetProps {
  place: Place;
  onClose: () => void;
}

const PlaceCardSheet = ({ place, onClose }: PlaceCardSheetProps) => {
  const bestLabels = place.best
    .map((t) => TRAVELER_TYPES[t]?.name)
    .filter(Boolean)
    .join(" · ");

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-50 bg-andong-ink/30"
        onClick={onClose}
      />

      {/* Sheet */}
      <div className="fixed bottom-0 left-0 right-0 z-50 max-h-[60vh] rounded-t-2xl bg-bg-elevated shadow-xl slide-up overflow-y-auto">
        {/* Drag handle */}
        <div className="flex justify-center pt-3 pb-1">
          <div className="w-9 h-1 rounded-pill bg-fg-subtle/30" />
        </div>

        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 flex items-center justify-center w-8 h-8 rounded-full bg-bg-subtle text-fg-muted"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="px-5 pb-6 pt-1">
          {/* Header row */}
          <div className="flex gap-4 mb-4">
            {/* Image placeholder */}
            <div
              className={`shrink-0 w-[120px] h-[120px] rounded-xl ${CATEGORY_COLORS[place.cat]} flex items-center justify-center`}
            >
              <span className="text-5xl">{place.img}</span>
            </div>

            {/* Info */}
            <div className="flex flex-col justify-center gap-1 min-w-0">
              <span className="eyebrow">{CATEGORY_LABELS[place.cat]}</span>
              <h3 className="font-serif text-xl font-bold text-fg leading-tight truncate">
                {place.name}
              </h3>
              <div className="flex items-center gap-1 text-sm text-fg-muted">
                <svg className="w-4 h-4 text-andong-gold" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                <span className="font-medium">{place.rating}</span>
                <span className="text-fg-subtle">({place.reviews.toLocaleString()})</span>
              </div>
            </div>
          </div>

          {/* Description */}
          <p className="text-sm text-fg-muted leading-relaxed mb-3 line-clamp-3">
            {place.desc}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 mb-3">
            {place.tags.map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 rounded-pill bg-bg-subtle text-xs text-fg-muted"
              >
                #{tag}
              </span>
            ))}
          </div>

          {/* Recommended stamp */}
          {bestLabels && (
            <div className="flex items-center gap-1.5 mb-4">
              <span className="stamp-seal !w-6 !h-6 !text-[10px]">薦</span>
              <span className="text-xs text-fg-muted">{bestLabels} 추천</span>
            </div>
          )}

          {/* CTA buttons */}
          <div className="flex gap-3">
            {place.has3d && (
              <Link
                href={`/explore/${place.id}`}
                className="flex-1 flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-andong-ink text-white text-sm font-medium transition-colors hover:bg-andong-ink/90"
              >
                <span className="font-display text-2xs">3D</span>
                <span>둘러보기</span>
              </Link>
            )}
            <button className="flex-1 flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-accent text-white text-sm font-medium transition-colors hover:bg-accent-hover">
              일정에 추가
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default PlaceCardSheet;
