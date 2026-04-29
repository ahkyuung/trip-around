"use client";

import InfoPoint from "../InfoPoint";
import type { InfoPoint3D } from "@/types";

const INFO_POINTS: InfoPoint3D[] = [
  {
    id: "wolyeong-1",
    position: [-5, 1.5, 0],
    label: "월영교 입구",
    desc: "국내 최장 목책 인도교 (387m). 밤이면 조명이 켜져 환상적인 야경을 선사합니다.",
  },
  {
    id: "wolyeong-2",
    position: [0, 1.5, 1],
    label: "월영정",
    desc: "다리 중앙에 자리한 팔각정자. 달빛 아래 고즈넉한 풍경을 즐길 수 있습니다.",
  },
  {
    id: "wolyeong-3",
    position: [6, 1.5, -1],
    label: "안동호 전망",
    desc: "월영교 위에서 바라보는 안동호의 야경. 잔잔한 수면에 비친 빛이 아름답습니다.",
  },
];

/** Golden lantern along the bridge */
const Lantern = ({ position }: { position: [number, number, number] }) => (
  <group position={position}>
    {/* Post */}
    <mesh position={[0, 1, 0]}>
      <cylinderGeometry args={[0.05, 0.05, 2, 8]} />
      <meshStandardMaterial color="#5C4A32" />
    </mesh>
    {/* Light housing */}
    <mesh position={[0, 2.1, 0]}>
      <boxGeometry args={[0.3, 0.4, 0.3]} />
      <meshStandardMaterial color="#D9A441" emissive="#D9A441" emissiveIntensity={0.6} />
    </mesh>
    <pointLight position={[0, 2.1, 0]} color="#D9A441" intensity={3} distance={6} />
  </group>
);

const WolyeongScene = () => (
  <>
    {/* Low ambient for night mood */}
    <ambientLight intensity={0.15} />

    {/* Dark ground (riverbanks) */}
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
      <planeGeometry args={[40, 40]} />
      <meshStandardMaterial color="#1A2535" />
    </mesh>

    {/* Water plane */}
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
      <planeGeometry args={[40, 12]} />
      <meshStandardMaterial color="#0D2847" transparent opacity={0.85} />
    </mesh>

    {/* Bridge deck */}
    <mesh position={[0, 0.5, 0]}>
      <boxGeometry args={[20, 0.3, 2.5]} />
      <meshStandardMaterial color="#6B4F3A" />
    </mesh>

    {/* Bridge railings */}
    <mesh position={[0, 1, 1.2]}>
      <boxGeometry args={[20, 0.8, 0.1]} />
      <meshStandardMaterial color="#5C4A32" />
    </mesh>
    <mesh position={[0, 1, -1.2]}>
      <boxGeometry args={[20, 0.8, 0.1]} />
      <meshStandardMaterial color="#5C4A32" />
    </mesh>

    {/* Lanterns along both sides */}
    {Array.from({ length: 8 }, (_, i) => {
      const x = -7 + i * 2;
      return (
        <group key={`lantern-${i}`}>
          <Lantern position={[x, 0.5, 1.4]} />
          <Lantern position={[x, 0.5, -1.4]} />
        </group>
      );
    })}

    {/* Moon glow */}
    <pointLight position={[10, 20, 10]} color="#C8D8FF" intensity={0.5} />

    {/* Info points */}
    {INFO_POINTS.map((pt) => (
      <InfoPoint key={pt.id} point={pt} />
    ))}
  </>
);

export default WolyeongScene;
