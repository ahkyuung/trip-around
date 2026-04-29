"use client";

import type { Place, PlaceCategory } from "@/types";

const CATEGORY_COLORS: Record<PlaceCategory, string> = {
  spot: "bg-andong-indigo",
  food: "bg-andong-red",
  experience: "bg-andong-gold",
  history: "bg-andong-sage",
  stay: "bg-[#7A5C3F]",
};

interface AndongMapProps {
  places: Place[];
  dimmedIds: Set<string>;
  onPinClick: (place: Place) => void;
}

const AndongMap = ({ places, dimmedIds, onPinClick }: AndongMapProps) => (
  <div className="relative w-full h-full overflow-auto bg-hanji">
    {/* SVG illustrated map layer */}
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="xMidYMid slice"
      className="absolute inset-0 w-full h-full"
    >
      <defs>
        <pattern id="hanji-texture" x="0" y="0" width="3" height="3" patternUnits="userSpaceOnUse">
          <rect width="3" height="3" fill="var(--andong-paper)" />
          <circle cx="0.5" cy="0.5" r="0.18" fill="rgba(120,90,50,0.04)" />
          <circle cx="2" cy="2" r="0.14" fill="rgba(160,120,70,0.03)" />
        </pattern>
      </defs>

      {/* Paper background */}
      <rect width="100" height="100" fill="url(#hanji-texture)" />

      {/* Land mass */}
      <path
        d="M-2,30 Q15,20 30,28 T55,22 Q75,18 90,30 L100,40 L100,90 Q80,95 60,88 T30,92 Q10,96 -2,85 Z"
        fill="var(--andong-paper-deep)"
        opacity="0.7"
      />

      {/* River (Nakdonggang) */}
      <path
        d="M5,40 Q20,55 35,52 Q48,50 55,58 Q65,68 80,62 Q92,58 100,68"
        fill="none"
        stroke="var(--andong-indigo)"
        strokeWidth="6"
        strokeLinecap="round"
        opacity="0.25"
      />
      <path
        d="M5,40 Q20,55 35,52 Q48,50 55,58 Q65,68 80,62 Q92,58 100,68"
        fill="none"
        stroke="rgba(255,255,255,0.5)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />

      {/* Lake (Andong-ho) */}
      <ellipse cx="82" cy="20" rx="14" ry="6" fill="var(--andong-indigo)" opacity="0.15" />

      {/* Mountains - triangle clusters */}
      <g fill="var(--andong-sage)" opacity="0.2" stroke="rgba(70,90,60,0.55)" strokeWidth="0.4" strokeLinejoin="round">
        {/* Top-left cluster */}
        <path d="M8,28 l3,-5 l3,5 Z" />
        <path d="M11,28 l3,-7 l3,7 Z" />
        {/* Top-right cluster */}
        <path d="M68,12 l3,-5 l3,5 Z" />
        <path d="M71,12 l3,-7 l3,7 Z" />
        <path d="M74,12 l3,-6 l3,6 Z" />
        {/* Bottom-left cluster */}
        <path d="M40,82 l3,-5 l3,5 Z" />
        <path d="M43,82 l3,-7 l3,7 Z" />
        {/* Bottom-right */}
        <path d="M88,82 l2.5,-4 l2.5,4 Z" />
        {/* Left edge */}
        <path d="M2,72 l3,-5 l3,5 Z" />
        <path d="M5,72 l3,-6.5 l3,6.5 Z" />
      </g>

      {/* Pine clusters */}
      <g fill="rgba(74,107,58,0.35)">
        <circle cx="38" cy="18" r="0.7" />
        <circle cx="40" cy="19" r="0.8" />
        <circle cx="42" cy="18.5" r="0.6" />
        <circle cx="55" cy="78" r="0.7" />
        <circle cx="57" cy="77" r="0.8" />
        <circle cx="22" cy="42" r="0.6" />
        <circle cx="24" cy="43" r="0.7" />
      </g>

      {/* Hanok cluster at Hahoe */}
      <g transform="translate(20, 56)">
        <path d="M0,2 l1.5,-2 l3,0 l1.5,2 l-6,0 Z" fill="rgba(140,80,50,0.6)" stroke="rgba(60,40,20,0.5)" strokeWidth="0.15" />
        <rect x="0.8" y="2" width="3.4" height="2" fill="rgba(244,236,220,0.9)" stroke="rgba(60,40,20,0.5)" strokeWidth="0.15" />
      </g>

      {/* Compass rose - top right */}
      <g transform="translate(91, 8)">
        <circle cx="0" cy="0" r="3.5" fill="rgba(255,253,245,0.85)" stroke="rgba(200,64,60,0.6)" strokeWidth="0.3" />
        <path d="M0,-2.6 L0.6,0 L0,2.6 L-0.6,0 Z" fill="rgba(200,64,60,0.85)" />
        <path d="M-2.6,0 L0,0.5 L2.6,0 L0,-0.5 Z" fill="rgba(27,58,87,0.6)" />
        <text x="0" y="-3.7" textAnchor="middle" fontSize="1.4" fill="rgba(200,64,60,0.9)" fontFamily="Silkscreen, monospace">N</text>
      </g>

      {/* Decorative dotted route */}
      <path
        d="M22,58 Q40,52 50,56 Q56,55 56,48"
        fill="none"
        stroke="rgba(200,64,60,0.4)"
        strokeWidth="0.3"
        strokeDasharray="0.6 0.6"
      />
    </svg>

    {/* Place pins - absolutely positioned over SVG */}
    {places.map((place) => {
      const isDimmed = dimmedIds.has(place.id);
      return (
        <button
          key={place.id}
          onClick={() => onPinClick(place)}
          className={`absolute -translate-x-1/2 -translate-y-1/2 transition-all duration-base ease-spring ${
            isDimmed ? "opacity-30" : "opacity-100"
          }`}
          style={{ left: `${place.x}%`, top: `${place.y}%` }}
        >
          <div
            className={`relative flex items-center justify-center rounded-lg ${CATEGORY_COLORS[place.cat]} text-white shadow-md ${
              place.hot ? "w-11 h-11 scale-110" : "w-10 h-10"
            }`}
          >
            <span className="text-lg leading-none">{place.img}</span>
            {place.hot && (
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-andong-red border-2 border-white" />
            )}
            {place.has3d && (
              <span className="absolute -top-1.5 -left-1.5 w-4 h-4 rounded-full bg-andong-ink text-andong-gold flex items-center justify-center text-[7px] font-bold font-display border border-white">
                3D
              </span>
            )}
          </div>
        </button>
      );
    })}

    {/* Dancheong stripe at bottom */}
    <div className="absolute bottom-0 left-0 right-0 dancheong-stripe" />
  </div>
);

export default AndongMap;
