"use client";

import { useState, useRef } from "react";
import { Html } from "@react-three/drei";
import type { Mesh } from "three";
import type { InfoPoint3D } from "@/types";

interface InfoPointProps {
  point: InfoPoint3D;
}

const InfoPoint = ({ point }: InfoPointProps) => {
  const [open, setOpen] = useState(false);
  const meshRef = useRef<Mesh>(null);

  return (
    <group position={point.position}>
      {/* Glowing sphere */}
      <mesh ref={meshRef} onClick={() => setOpen(true)}>
        <sphereGeometry args={[0.3, 16, 16]} />
        <meshStandardMaterial
          color="#D9A441"
          emissive="#D9A441"
          emissiveIntensity={0.8}
          toneMapped={false}
        />
      </mesh>

      {/* Glow halo */}
      <pointLight color="#D9A441" intensity={2} distance={4} />

      {/* Info overlay */}
      {open && (
        <Html center distanceFactor={8} style={{ pointerEvents: "auto" }}>
          <div
            className="w-56 rounded-lg bg-andong-paper p-4 shadow-andong"
            style={{ fontFamily: "var(--font-sans)" }}
          >
            <h3 className="mb-1 font-serif text-sm font-bold text-andong-ink">
              {point.label}
            </h3>
            <p className="mb-3 text-xs leading-relaxed text-fg-muted">
              {point.desc}
            </p>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setOpen(false);
              }}
              className="rounded-md bg-andong-red px-3 py-1 text-xs font-medium text-white"
            >
              닫기
            </button>
          </div>
        </Html>
      )}
    </group>
  );
};

export default InfoPoint;
