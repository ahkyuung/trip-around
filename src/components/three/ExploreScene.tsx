"use client";

import { Suspense, lazy } from "react";
import { Canvas } from "@react-three/fiber";
import { Sky } from "@react-three/drei";
import PlayerController from "./PlayerController";

const HahoeScene = lazy(() => import("./scenes/HahoeScene"));
const WolyeongScene = lazy(() => import("./scenes/WolyeongScene"));
const JjimdakScene = lazy(() => import("./scenes/JjimdakScene"));

interface ExploreSceneProps {
  placeId: string;
}

const SCENE_MAP: Record<string, React.LazyExoticComponent<React.ComponentType>> = {
  hahoe: HahoeScene,
  wolyeong: WolyeongScene,
  jjimdak: JjimdakScene,
};

const ExploreScene = ({ placeId }: ExploreSceneProps) => {
  const SceneComponent = SCENE_MAP[placeId];
  const isNight = placeId === "wolyeong";

  return (
    <Canvas
      camera={{ position: [0, 2, 8], fov: 60, near: 0.1, far: 100 }}
      style={{ width: "100%", height: "100%" }}
    >
      {/* Lighting */}
      {!isNight && (
        <>
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 15, 10]} intensity={1} castShadow />
          <Sky sunPosition={[50, 30, 20]} />
        </>
      )}

      <Suspense fallback={null}>
        {SceneComponent ? <SceneComponent /> : null}
      </Suspense>

      <PlayerController />
    </Canvas>
  );
};

export default ExploreScene;
