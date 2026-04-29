"use client";

import InfoPoint from "../InfoPoint";
import type { InfoPoint3D } from "@/types";

const INFO_POINTS: InfoPoint3D[] = [
  {
    id: "hahoe-1",
    position: [3, 1.5, -2],
    label: "하회마을 입구",
    desc: "600년 역사를 간직한 안동 하회마을. 유네스코 세계문화유산에 등재된 전통 마을입니다.",
  },
  {
    id: "hahoe-2",
    position: [-4, 1.5, 3],
    label: "하회별신굿탈놀이 공연장",
    desc: "국가무형문화재 하회별신굿탈놀이를 감상할 수 있는 공연장입니다.",
  },
  {
    id: "hahoe-3",
    position: [0, 1.5, -6],
    label: "부용대 전망",
    desc: "하회마을을 한눈에 내려다볼 수 있는 절벽 위 전망대. 낙동강이 마을을 감싸 흐릅니다.",
  },
];

/** Simple hanok-style building */
const Hanok = ({ position }: { position: [number, number, number] }) => (
  <group position={position}>
    {/* Walls */}
    <mesh position={[0, 0.75, 0]}>
      <boxGeometry args={[2.5, 1.5, 2]} />
      <meshStandardMaterial color="#E9DFC8" />
    </mesh>
    {/* Roof */}
    <mesh position={[0, 1.7, 0]}>
      <boxGeometry args={[3, 0.3, 2.6]} />
      <meshStandardMaterial color="#3D2B1F" />
    </mesh>
    {/* Roof ridge */}
    <mesh position={[0, 1.95, 0]}>
      <boxGeometry args={[2.8, 0.15, 0.3]} />
      <meshStandardMaterial color="#2A2118" />
    </mesh>
  </group>
);

/** Simple tree */
const Tree = ({ position }: { position: [number, number, number] }) => (
  <group position={position}>
    <mesh position={[0, 0.6, 0]}>
      <cylinderGeometry args={[0.15, 0.2, 1.2, 8]} />
      <meshStandardMaterial color="#6B4F3A" />
    </mesh>
    <mesh position={[0, 1.6, 0]}>
      <sphereGeometry args={[0.8, 12, 12]} />
      <meshStandardMaterial color="#4A6B3A" />
    </mesh>
  </group>
);

const HahoeScene = () => (
  <>
    {/* Ground */}
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
      <planeGeometry args={[40, 40]} />
      <meshStandardMaterial color="#A0845C" />
    </mesh>

    {/* Hanok buildings */}
    <Hanok position={[3, 0, -2]} />
    <Hanok position={[-3, 0, -4]} />
    <Hanok position={[0, 0, 2]} />
    <Hanok position={[-5, 0, 1]} />
    <Hanok position={[5, 0, 3]} />

    {/* Trees */}
    <Tree position={[7, 0, -1]} />
    <Tree position={[-7, 0, -3]} />
    <Tree position={[1, 0, 6]} />
    <Tree position={[-2, 0, -7]} />
    <Tree position={[6, 0, 6]} />

    {/* Info points */}
    {INFO_POINTS.map((pt) => (
      <InfoPoint key={pt.id} point={pt} />
    ))}
  </>
);

export default HahoeScene;
