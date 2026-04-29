"use client";

import Link from "next/link";

const MapTopBar = () => (
  <header className="sticky top-0 z-40 flex items-center gap-3 px-4 py-2 bg-bg-elevated/90 backdrop-blur-sm border-b border-border">
    {/* Left: branding */}
    <div className="flex flex-col leading-tight shrink-0">
      <span className="font-serif text-lg font-bold text-fg">安東</span>
      <span className="eyebrow text-[9px]">TRIP AROUND</span>
    </div>

    {/* Center: search placeholder */}
    <div className="flex-1 mx-2">
      <div className="flex items-center gap-2 rounded-pill bg-bg-subtle px-3 py-1.5">
        <svg className="w-4 h-4 text-fg-subtle shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <span className="text-sm text-fg-subtle truncate">안동 어디로 갈까요?</span>
      </div>
    </div>

    {/* Right: user icon */}
    <Link href="/mypage" className="shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-bg-subtle text-fg-muted">
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
    </Link>
  </header>
);

export default MapTopBar;
