"use client";

import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";
import { useQuizStore } from "@/stores/quizStore";
import { TRAVELER_TYPES } from "@/lib/mock/travelerTypes";

const STAMP_CHARS: Record<string, string> = {
  MZ: "MZ",
  FAMILY: "家",
  HISTORY: "史",
};

const MY_ITEMS = [
  {
    label: "내 일정",
    href: "/itinerary",
    icon: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z",
  },
  {
    label: "저장한 장소",
    href: "/mypage/saved",
    icon: "M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z",
  },
  {
    label: "다녀온 곳",
    href: "/mypage/visited",
    icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z",
  },
];

const SETTINGS_ITEMS = [
  {
    label: "알림 설정",
    href: "/mypage/notifications",
    icon: "M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9",
  },
  {
    label: "언어",
    href: "/mypage/language",
    icon: "M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129",
  },
  {
    label: "이용약관",
    href: "/mypage/terms",
    icon: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z",
  },
];

const ChevronRight = () => (
  <svg className="h-4 w-4 text-fg-subtle" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
  </svg>
);

const MenuItem = ({ item }: { item: { label: string; href: string; icon: string } }) => (
  <Link
    href={item.href}
    className="flex items-center gap-3 px-4 py-3.5 transition-colors hover:bg-bg-subtle"
  >
    <svg className="h-5 w-5 text-fg-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d={item.icon} />
    </svg>
    <span className="flex-1 text-sm text-fg">{item.label}</span>
    <ChevronRight />
  </Link>
);

const MyPage = () => {
  const { user, loading, signInWithKakao, signOut } = useAuth();
  const { travelerType, hasCompletedQuiz } = useQuizStore();
  const typeInfo = travelerType ? TRAVELER_TYPES[travelerType] : null;
  const stampChar = travelerType ? STAMP_CHARS[travelerType] : "?";

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="px-4 pb-2 pt-12">
        <h1 className="font-serif text-2xl font-bold text-fg">마이페이지</h1>
      </header>

      {/* Profile card */}
      <section className="mx-4 mt-2 overflow-hidden rounded-card bg-hanji">
        {user ? (
          <div
            className="flex items-center gap-4 p-5"
            style={typeInfo ? { background: `${typeInfo.color}08` } : undefined}
          >
            {/* Stamp */}
            <div className="stamp-seal shrink-0">{stampChar}</div>
            {/* Info */}
            <div className="min-w-0 flex-1">
              <p className="truncate font-serif text-lg font-bold text-fg">
                안녕하세요, {user.user_metadata?.name ?? user.email?.split("@")[0] ?? "여행자"}님
              </p>
              {typeInfo && (
                <p className="mt-0.5 text-xs text-fg-muted">
                  {typeInfo.icon} {typeInfo.label} &middot; {typeInfo.desc}
                </p>
              )}
              {hasCompletedQuiz && (
                <Link
                  href="/quiz"
                  className="mt-1 inline-block text-xs font-medium text-accent underline-offset-2 hover:underline"
                >
                  유형 다시 진단
                </Link>
              )}
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-4 p-6">
            <p className="text-sm text-fg-muted">로그인하면 여행 기록이 저장돼요</p>
            <button
              onClick={signInWithKakao}
              disabled={loading}
              className="flex w-full max-w-xs items-center justify-center gap-2 rounded-lg py-3 text-sm font-bold transition-opacity hover:opacity-90 disabled:opacity-50"
              style={{ background: "#FEE500", color: "#191919" }}
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="#191919">
                <path d="M12 3C6.48 3 2 6.36 2 10.44c0 2.62 1.74 4.93 4.38 6.28l-1.12 4.13a.3.3 0 00.45.33l4.84-3.2c.47.05.95.08 1.45.08 5.52 0 10-3.36 10-7.62C22 6.36 17.52 3 12 3z" />
              </svg>
              카카오로 로그인
            </button>
          </div>
        )}
      </section>

      {/* Stats row */}
      {user && (
        <section className="mx-4 mt-3 flex gap-2">
          {[
            { label: "저장", count: 0 },
            { label: "일정", count: 0 },
            { label: "방문", count: 0 },
          ].map(({ label, count }) => (
            <div
              key={label}
              className="flex flex-1 flex-col items-center rounded-lg bg-bg-elevated py-3"
            >
              <span className="text-lg font-bold text-fg">{count}</span>
              <span className="text-3xs text-fg-muted">{label}</span>
            </div>
          ))}
        </section>
      )}

      {/* MY section */}
      <section className="mt-6">
        <p className="eyebrow px-4 pb-2">MY</p>
        <div className="mx-4 overflow-hidden rounded-card bg-bg-elevated">
          {MY_ITEMS.map((item) => (
            <MenuItem key={item.label} item={item} />
          ))}
        </div>
      </section>

      {/* SETTINGS section */}
      <section className="mt-6 pb-24">
        <p className="eyebrow px-4 pb-2">SETTINGS</p>
        <div className="mx-4 overflow-hidden rounded-card bg-bg-elevated">
          {SETTINGS_ITEMS.map((item) => (
            <MenuItem key={item.label} item={item} />
          ))}
          {user && (
            <button
              onClick={signOut}
              className="flex w-full items-center gap-3 px-4 py-3.5 text-left transition-colors hover:bg-bg-subtle"
            >
              <svg className="h-5 w-5 text-danger" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              <span className="flex-1 text-sm text-danger">로그아웃</span>
            </button>
          )}
        </div>
      </section>
    </div>
  );
};

export default MyPage;
