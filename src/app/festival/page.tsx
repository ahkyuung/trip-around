"use client";

import { useState, useMemo, useRef } from "react";
import { useFestivals } from "@/hooks/useFestivals";
import type { Festival } from "@/types";
import MonthRibbon from "@/components/festival/MonthRibbon";
import FestivalCard from "@/components/festival/FestivalCard";

const CURRENT_MONTH = new Date().getMonth(); // 0-11

const computeDDay = (festival: Festival): number | null => {
  const now = new Date();
  const year = now.getFullYear();
  // Parse first date from days string (e.g. "5.16 — 5.18" → month 5 day 16)
  const match = festival.days.match(/(\d{1,2})\.(\d{1,2})/);
  if (!match) return null;
  const startMonth = parseInt(match[1], 10) - 1;
  const startDay = parseInt(match[2], 10);
  let target = new Date(year, startMonth, startDay);
  // If the target has passed this year, assume next year
  if (target < now) target = new Date(year + 1, startMonth, startDay);
  const diff = Math.ceil((target.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
  return diff > 0 ? diff : null;
};

const categorize = (festivals: Festival[]) => {
  const currentMonthNum = CURRENT_MONTH + 1;
  const thisMonth: Festival[] = [];
  const comingUp: Festival[] = [];
  const previous: Festival[] = [];

  for (const f of festivals) {
    if (f.status === "live" || f.month === currentMonthNum || (f.endMonth && f.endMonth >= currentMonthNum && f.month <= currentMonthNum)) {
      thisMonth.push(f);
    } else if (f.status === "ended") {
      previous.push(f);
    } else {
      comingUp.push(f);
    }
  }

  // Sort coming up by month proximity from current
  comingUp.sort((a, b) => {
    const aDist = a.month > currentMonthNum ? a.month - currentMonthNum : a.month + 12 - currentMonthNum;
    const bDist = b.month > currentMonthNum ? b.month - currentMonthNum : b.month + 12 - currentMonthNum;
    return aDist - bDist;
  });

  return { thisMonth, comingUp, previous };
};

const FestivalPage = () => {
  const { data: festivals = [], isLoading } = useFestivals();
  const [selectedMonth, setSelectedMonth] = useState(CURRENT_MONTH);

  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});

  const festivalMonths = useMemo(
    () => new Set(festivals.map((f) => f.month)),
    [festivals],
  );

  const { thisMonth, comingUp, previous } = useMemo(
    () => categorize(festivals),
    [festivals],
  );

  // Signature festivals (shown in a special grid)
  const signatureFestivals = useMemo(
    () => festivals.filter((f) => f.signature),
    [festivals],
  );

  // Filter by selected month for scroll-to behavior
  const handleMonthSelect = (month: number) => {
    setSelectedMonth(month);
    const monthNum = month + 1;
    // Find first festival matching that month and scroll to its section
    const matchInThis = thisMonth.find((f) => f.month === monthNum);
    const matchInComing = comingUp.find((f) => f.month === monthNum);
    const matchInPrev = previous.find((f) => f.month === monthNum);

    if (matchInThis) sectionRefs.current["thisMonth"]?.scrollIntoView({ behavior: "smooth", block: "start" });
    else if (matchInComing) sectionRefs.current["comingUp"]?.scrollIntoView({ behavior: "smooth", block: "start" });
    else if (matchInPrev) sectionRefs.current["previous"]?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center">
        <div className="h-8 w-8 rounded-full border-2 border-andong-gold border-t-transparent animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg pb-24">
      {/* Header */}
      <div className="px-5 pt-6 pb-2">
        <h1 className="font-serif text-3xl font-bold text-fg">12개월의 안동</h1>
        <p className="mt-1 text-sm text-fg-muted">지금부터 1년치 추천</p>
      </div>

      {/* Month Ribbon */}
      <MonthRibbon
        currentMonth={CURRENT_MONTH}
        festivalMonths={festivalMonths}
        selectedMonth={selectedMonth}
        onSelectMonth={handleMonthSelect}
      />

      {/* Dancheong stripe */}
      <div className="dancheong-stripe mx-5 my-3 rounded-full" />

      {/* THIS MONTH */}
      {thisMonth.length > 0 && (
        <section ref={(el) => { sectionRefs.current["thisMonth"] = el; }} className="px-5 mt-4">
          <span className="eyebrow">THIS MONTH</span>
          <div className="mt-3 flex flex-col gap-4">
            {thisMonth.map((f) => (
              <FestivalCard key={f.id} festival={f} dDay={computeDDay(f)} />
            ))}
          </div>
        </section>
      )}

      {/* SIGNATURE (grid) */}
      {signatureFestivals.length > 0 && (
        <section className="px-5 mt-8">
          <span className="eyebrow text-andong-indigo">SIGNATURE</span>
          <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {signatureFestivals.map((f) => (
              <FestivalCard key={`sig-${f.id}`} festival={{ ...f, status: "signature" }} />
            ))}
          </div>
        </section>
      )}

      {/* COMING UP */}
      {comingUp.length > 0 && (
        <section ref={(el) => { sectionRefs.current["comingUp"] = el; }} className="px-5 mt-8">
          <span className="eyebrow">COMING UP</span>
          <div className="mt-3 flex flex-col gap-3">
            {comingUp.map((f) => (
              <FestivalCard key={f.id} festival={f} dDay={computeDDay(f)} />
            ))}
          </div>
        </section>
      )}

      {/* PREVIOUS */}
      {previous.length > 0 && (
        <section ref={(el) => { sectionRefs.current["previous"] = el; }} className="px-5 mt-8">
          <span className="eyebrow text-fg-subtle">PREVIOUS</span>
          <div className="mt-3 flex flex-col gap-3">
            {previous.map((f) => (
              <FestivalCard key={f.id} festival={f} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default FestivalPage;
