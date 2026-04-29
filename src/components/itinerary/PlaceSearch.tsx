"use client";

import { useState, useMemo } from "react";
import type { Place, PlaceCategory } from "@/types";

const CATEGORY_LABELS: Record<PlaceCategory, string> = {
  spot: "명소",
  food: "맛집",
  experience: "체험",
  history: "역사",
  stay: "한옥스테이",
};

interface PlaceSearchProps {
  places: Place[];
  onAdd: (place: Place) => void;
}

const PlaceSearch = ({ places, onAdd }: PlaceSearchProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    if (!query.trim()) return places.slice(0, 8);
    const q = query.toLowerCase();
    return places.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.tags.some((t) => t.includes(q)) ||
        p.type.includes(q),
    );
  }, [places, query]);

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="w-full rounded-xl border-2 border-dashed border-border py-3 text-sm text-fg-muted transition-colors hover:border-accent hover:text-accent"
      >
        + 장소 추가
      </button>
    );
  }

  return (
    <div className="rounded-xl bg-bg-elevated border border-border shadow-sm overflow-hidden">
      {/* Search input */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-border">
        <svg className="h-4 w-4 text-fg-subtle shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="장소 검색..."
          className="flex-1 bg-transparent text-sm text-fg outline-none placeholder:text-fg-subtle"
        />
        <button
          onClick={() => { setIsOpen(false); setQuery(""); }}
          className="text-xs text-fg-muted hover:text-fg"
        >
          닫기
        </button>
      </div>

      {/* Results */}
      <div className="max-h-64 overflow-y-auto">
        {filtered.length === 0 ? (
          <p className="px-4 py-6 text-center text-sm text-fg-subtle">결과 없음</p>
        ) : (
          filtered.map((place) => (
            <button
              key={place.id}
              onClick={() => { onAdd(place); setIsOpen(false); setQuery(""); }}
              className="flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-bg-subtle border-b border-border/50 last:border-b-0"
            >
              <span className="text-xl">{place.img}</span>
              <div className="flex-1 min-w-0">
                <span className="block text-sm font-medium text-fg truncate">{place.name}</span>
                <span className="block text-3xs text-fg-subtle">{CATEGORY_LABELS[place.cat]}</span>
              </div>
              <span className="text-andong-gold text-xs">+</span>
            </button>
          ))
        )}
      </div>
    </div>
  );
};

export default PlaceSearch;
