"use client";

import InfoPoint from "../InfoPoint";
import type { InfoPoint3D } from "@/types";

const INFO_POINTS: InfoPoint3D[] = [
  {
    id: "jjimdak-1",
    position: [0, 1.5, -3],
    label: "안동찜닭골목 입구",
    desc: "안동 중앙시장 안에 자리한 찜닭골목. 30년 넘는 전통의 원조 맛집들이 즐비합니다.",
  },
  {
    id: "jjimdak-2",
    position: [0, 1.5, 2],
    label: "원조 안동찜닭",
    desc: "간장 양념에 감자·당면·닭을 넣고 졸인 안동 대표 음식. 매콤달콤한 맛이 일품입니다.",
  },
  {
    id: "jjimdak-3",
    position: [0, 1.5, 7],
    label: "중앙시장 먹거리",
    desc: "헛제사밥, 안동국시, 간고등어 등 안동의 다양한 전통 먹거리를 만날 수 있습니다.",
  },
];

const BUILDING_COLORS_LEFT = ["#D4956A", "#C87850", "#B8926E", "#D4A574", "#C4785A"];
const BUILDING_COLORS_RIGHT = ["#C89070", "#D4A070", "#B87856", "#CC9468", "#D4886A"];

/** Shop building with red sign */
const Shop = ({
  position,
  color,
  side,
}: {
  position: [number, number, number];
  color: string;
  side: "left" | "right";
}) => {
  const signX = side === "left" ? 0.76 : -0.76;
  return (
    <group position={position}>
      {/* Building body */}
      <mesh position={[0, 1.25, 0]}>
        <boxGeometry args={[1.5, 2.5, 2]} />
        <meshStandardMaterial color={color} />
      </mesh>
      {/* Red shop sign */}
      <mesh position={[signX, 1.8, 0]}>
        <boxGeometry args={[0.05, 0.8, 1.2]} />
        <meshStandardMaterial color="#C8403C" />
      </mesh>
    </group>
  );
};

const JjimdakScene = () => (
  <>
    {/* Ground (road) */}
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
      <planeGeometry args={[40, 40]} />
      <meshStandardMaterial color="#808080" />
    </mesh>

    {/* Alley road */}
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
      <planeGeometry args={[3, 30]} />
      <meshStandardMaterial color="#999999" />
    </mesh>

    {/* Left-side shops */}
    {BUILDING_COLORS_LEFT.map((color, i) => (
      <Shop
        key={`left-${i}`}
        position={[-2.5, 0, -6 + i * 3]}
        color={color}
        side="left"
      />
    ))}

    {/* Right-side shops */}
    {BUILDING_COLORS_RIGHT.map((color, i) => (
      <Shop
        key={`right-${i}`}
        position={[2.5, 0, -6 + i * 3]}
        color={color}
        side="right"
      />
    ))}

    {/* Info points */}
    {INFO_POINTS.map((pt) => (
      <InfoPoint key={pt.id} point={pt} />
    ))}
  </>
);

export default JjimdakScene;
