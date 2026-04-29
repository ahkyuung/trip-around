"use client";

import { use } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";

const ExploreScene = dynamic(() => import("@/components/three/ExploreScene"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center bg-black text-white">
      <p className="font-serif text-lg">로딩 중...</p>
    </div>
  ),
});

const PLACE_NAMES: Record<string, string> = {
  hahoe: "하회마을",
  wolyeong: "월영교",
  jjimdak: "안동찜닭골목",
};

const ExplorePage = ({ params }: { params: Promise<{ placeId: string }> }) => {
  const { placeId } = use(params);
  const placeName = PLACE_NAMES[placeId] ?? placeId;

  return (
    <div className="relative h-full w-full">
      {/* 3D Scene */}
      <ExploreScene placeId={placeId} />

      {/* Back button overlay */}
      <Link
        href="/home"
        className="absolute left-4 top-4 z-10 flex items-center gap-1.5 rounded-lg bg-black/50 px-3 py-2 text-sm text-white backdrop-blur-sm transition-colors hover:bg-black/70"
      >
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
        돌아가기
      </Link>

      {/* Place name + controls hint overlay */}
      <div className="absolute bottom-0 left-0 right-0 z-10 bg-gradient-to-t from-black/70 to-transparent px-4 pb-6 pt-12">
        <h1 className="font-serif text-2xl font-bold text-white">{placeName}</h1>
        <p className="mt-1 text-xs text-white/70">
          클릭하여 둘러보기 &middot; WASD로 이동 &middot; ESC로 마우스 해제
        </p>
      </div>
    </div>
  );
};

export default ExplorePage;
