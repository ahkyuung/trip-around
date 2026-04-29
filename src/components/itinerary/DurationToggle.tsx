"use client";

import { TRAVEL_DURATIONS } from "@/lib/mock/itineraryTemplates";

interface DurationToggleProps {
  selected: 1 | 2 | 3;
  onChange: (duration: 1 | 2 | 3) => void;
}

const DurationToggle = ({ selected, onChange }: DurationToggleProps) => (
  <div className="flex rounded-xl bg-bg-subtle p-1">
    {TRAVEL_DURATIONS.map((d) => {
      const dur = parseInt(d.id, 10) as 1 | 2 | 3;
      const isActive = dur === selected;
      return (
        <button
          key={d.id}
          onClick={() => onChange(dur)}
          className={`flex-1 rounded-lg px-3 py-2 text-center transition-all duration-base ${
            isActive
              ? "bg-bg-elevated text-fg font-semibold shadow-xs"
              : "text-fg-muted hover:text-fg"
          }`}
        >
          <span className="block text-sm">{d.label}</span>
          <span className="block font-display text-3xs text-fg-subtle">{d.sub}</span>
        </button>
      );
    })}
  </div>
);

export default DurationToggle;
