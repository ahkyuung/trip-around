import type { Festival } from "@/types";

interface FestivalCardProps {
  festival: Festival;
  dDay?: number | null;
}

const LiveCard = ({ festival }: { festival: Festival }) => (
  <div className="rounded-2xl bg-bg-elevated p-5 shadow-andong border border-andong-gold/20">
    <div className="flex items-center gap-2 mb-3">
      <span className="relative flex h-3 w-3">
        <span className="absolute inline-flex h-full w-full rounded-full bg-andong-gold opacity-75 pulse-gold" />
        <span className="relative inline-flex h-3 w-3 rounded-full bg-andong-gold" />
      </span>
      <span className="eyebrow text-andong-gold">LIVE</span>
    </div>

    <div className="flex items-start gap-4">
      <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-andong-gold/10 text-4xl">
        {festival.emoji}
      </div>
      <div className="flex-1 min-w-0">
        <h3 className="font-serif text-xl font-bold text-fg leading-tight mb-1">
          {festival.name}
        </h3>
        <p className="font-display text-xs text-fg-muted tracking-wide mb-1">
          {festival.days}
        </p>
        <p className="text-xs text-fg-subtle">{festival.where}</p>
      </div>
    </div>

    <p className="mt-3 text-sm text-fg-muted leading-relaxed">
      {festival.blurb}
    </p>

    <div className="mt-4 flex gap-3">
      {/* TODO: wire up navigation */}
      <button disabled className="flex-1 rounded-xl bg-andong-ink px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-andong-ink/90 disabled:cursor-not-allowed disabled:opacity-60">
        상세 보기
      </button>
      {/* TODO: wire up calendar integration */}
      <button disabled className="flex-1 rounded-xl bg-accent px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-60">
        일정에 추가
      </button>
    </div>
  </div>
);

const UpcomingCard = ({ festival, dDay }: { festival: Festival; dDay: number | null }) => (
  <div className="rounded-xl bg-bg-elevated p-4 shadow-xs border border-border">
    <div className="flex items-center gap-3">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-bg-subtle text-2xl">
        {festival.emoji}
      </div>
      <div className="flex-1 min-w-0">
        <h4 className="font-serif text-md font-bold text-fg leading-tight truncate">
          {festival.name}
        </h4>
        <p className="font-display text-2xs text-fg-subtle tracking-wide">
          {festival.days}
        </p>
      </div>
      {dDay !== null && dDay > 0 && (
        <div className="shrink-0 rounded-lg px-3 py-1.5 text-center" style={{ backgroundColor: festival.color, opacity: 0.9 }}>
          <span className="font-display text-xs text-white">D-{dDay}</span>
        </div>
      )}
    </div>
  </div>
);

const EndedCard = ({ festival }: { festival: Festival }) => (
  <div className="rounded-xl bg-bg-elevated p-4 opacity-60 border border-border/50">
    <div className="flex items-center gap-3">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-bg-subtle text-2xl grayscale">
        {festival.emoji}
      </div>
      <div className="flex-1 min-w-0">
        <h4 className="font-serif text-md font-bold text-fg leading-tight truncate">
          {festival.name}
        </h4>
        <p className="font-display text-2xs text-fg-subtle tracking-wide">
          {festival.days}
        </p>
      </div>
      <span className="eyebrow text-fg-subtle">ENDED</span>
    </div>
  </div>
);

const SignatureCard = ({ festival }: { festival: Festival }) => (
  <div className="rounded-xl bg-bg-elevated p-4 shadow-xs border-l-4" style={{ borderLeftColor: "var(--andong-indigo)" }}>
    <span className="eyebrow text-andong-indigo">SIGNATURE</span>
    <div className="mt-2 flex items-center gap-3">
      <span className="text-2xl">{festival.emoji}</span>
      <div className="min-w-0">
        <h4 className="font-serif text-md font-bold text-fg leading-tight truncate">
          {festival.name}
        </h4>
        <p className="text-xs text-fg-subtle mt-0.5">{festival.where}</p>
      </div>
    </div>
    <p className="mt-2 text-sm text-fg-muted leading-relaxed">{festival.blurb}</p>
  </div>
);

const FestivalCard = ({ festival, dDay = null }: FestivalCardProps) => {
  if (festival.status === "live") return <LiveCard festival={festival} />;
  if (festival.status === "signature") return <SignatureCard festival={festival} />;
  if (festival.status === "ended") return <EndedCard festival={festival} />;
  return <UpcomingCard festival={festival} dDay={dDay} />;
};

export default FestivalCard;
