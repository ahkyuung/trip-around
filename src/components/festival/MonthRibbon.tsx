"use client";

import { useRef, useEffect } from "react";

const MONTH_LABELS = ["1월", "2월", "3월", "4월", "5월", "6월", "7월", "8월", "9월", "10월", "11월", "12월"];

interface MonthRibbonProps {
  currentMonth: number; // 0-11
  festivalMonths: Set<number>;
  selectedMonth: number;
  onSelectMonth: (month: number) => void;
}

const MonthRibbon = ({ currentMonth, festivalMonths, selectedMonth, onSelectMonth }: MonthRibbonProps) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const cellRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const el = cellRefs.current[selectedMonth];
    if (el && scrollRef.current) {
      const container = scrollRef.current;
      const scrollLeft = el.offsetLeft - container.offsetWidth / 2 + el.offsetWidth / 2;
      container.scrollTo({ left: scrollLeft, behavior: "smooth" });
    }
  }, [selectedMonth]);

  return (
    <div className="sticky top-0 z-30 bg-bg/95 backdrop-blur-sm pb-2 pt-3">
      <div ref={scrollRef} className="flex gap-2 overflow-x-auto px-4 scrollbar-hide">
        {MONTH_LABELS.map((label, i) => {
          const isCurrent = i === currentMonth;
          const isSelected = i === selectedMonth;
          const hasFestival = festivalMonths.has(i + 1);

          return (
            <button
              key={i}
              ref={(el) => { cellRefs.current[i] = el; }}
              onClick={() => onSelectMonth(i)}
              className={`relative flex shrink-0 flex-col items-center justify-center rounded-xl transition-all duration-base
                ${isSelected
                  ? isCurrent
                    ? "bg-andong-red text-white shadow-andong"
                    : "bg-andong-indigo text-white shadow-sm"
                  : isCurrent
                    ? "bg-andong-red/10 text-andong-red"
                    : "bg-bg-subtle text-fg-muted hover:bg-bg-muted"
                }`}
              style={{ width: 56, height: 56 }}
            >
              <span className={`text-xl font-bold leading-none ${isCurrent && isSelected ? "animate-pulse" : ""}`}>
                {i + 1}
              </span>
              <span className="text-3xs mt-0.5">{label}</span>
              {hasFestival && (
                <span
                  className={`absolute bottom-1 h-1.5 w-1.5 rounded-full ${
                    isSelected ? "bg-andong-gold" : "bg-andong-gold/60"
                  }`}
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default MonthRibbon;
