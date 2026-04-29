"use client";

import dynamic from "next/dynamic";

const ExploreScene = dynamic(() => import("@/components/three/ExploreScene"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center bg-black text-white">
      <p className="font-serif text-lg">로딩 중...</p>
    </div>
  ),
});

const ExploreSceneLoader = ({ placeId }: { placeId: string }) => (
  <ExploreScene placeId={placeId} />
);

export default ExploreSceneLoader;
