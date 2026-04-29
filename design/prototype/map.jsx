// Trip Around — Illustrated treasure map of 안동
// SVG-based stylized map with rivers, mountains, hanok cluster icons.

const AndongMap = ({ style = 'illustrated', activeFilter, places, onPin, activeType, festivalPulse }) => {
  // style: 'illustrated' | 'minimal' | 'topo'
  const mapBg =
    style === 'minimal' ? '#F8F4EA' :
    style === 'topo'    ? '#F4ECDC' :
    '#F1E6CD';

  const landFill =
    style === 'minimal' ? '#EAE2CE' :
    style === 'topo'    ? '#E9DEC4' :
    '#E5D5AB';

  const riverFill =
    style === 'minimal' ? '#DDE7E0' :
    style === 'topo'    ? '#C9D9D2' :
    '#B7CEC4';

  const showDeco = style !== 'minimal';

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden', background: mapBg }}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
        <defs>
          <pattern id="hanji" x="0" y="0" width="3" height="3" patternUnits="userSpaceOnUse">
            <rect width="3" height="3" fill={mapBg}/>
            <circle cx="0.5" cy="0.5" r="0.18" fill="rgba(120,90,50,0.04)"/>
            <circle cx="2" cy="2" r="0.14" fill="rgba(160,120,70,0.03)"/>
          </pattern>
          <filter id="paper" x="0" y="0" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="2"/>
            <feColorMatrix values="0 0 0 0 0.55  0 0 0 0 0.40  0 0 0 0 0.20  0 0 0 0.05 0"/>
            <feComposite in2="SourceGraphic" operator="in"/>
          </filter>
        </defs>

        {/* paper bg */}
        <rect width="100" height="100" fill="url(#hanji)"/>

        {/* Land masses — abstract shape of 안동 */}
        <path d="M-2,30 Q15,20 30,28 T55,22 Q75,18 90,30 L100,40 L100,90 Q80,95 60,88 T30,92 Q10,96 -2,85 Z"
          fill={landFill} opacity="0.7"/>

        {/* 낙동강 river — flows diagonally */}
        <path d="M5,40 Q20,55 35,52 Q48,50 55,58 Q65,68 80,62 Q92,58 100,68"
          fill="none" stroke={riverFill} strokeWidth="6" strokeLinecap="round" opacity="0.9"/>
        <path d="M5,40 Q20,55 35,52 Q48,50 55,58 Q65,68 80,62 Q92,58 100,68"
          fill="none" stroke="rgba(255,255,255,0.5)" strokeWidth="1.5" strokeLinecap="round"/>

        {/* 호수 (안동호) */}
        <ellipse cx="82" cy="20" rx="14" ry="6" fill={riverFill} opacity="0.85"/>

        {showDeco && (
          <>
            {/* 산 — mountain glyphs (stylized triangles) */}
            <g fill="none" stroke="rgba(70,90,60,0.55)" strokeWidth="0.4" strokeLinejoin="round">
              <path d="M8,28 l3,-5 l3,5 Z M11,28 l3,-7 l3,7 Z" fill="rgba(74,107,58,0.18)"/>
              <path d="M68,12 l3,-5 l3,5 Z M71,12 l3,-7 l3,7 Z M74,12 l3,-6 l3,6 Z" fill="rgba(74,107,58,0.18)"/>
              <path d="M40,82 l3,-5 l3,5 Z M43,82 l3,-7 l3,7 Z" fill="rgba(74,107,58,0.18)"/>
              <path d="M88,82 l2.5,-4 l2.5,4 Z" fill="rgba(74,107,58,0.18)"/>
              <path d="M2,72 l3,-5 l3,5 Z M5,72 l3,-6.5 l3,6.5 Z" fill="rgba(74,107,58,0.18)"/>
            </g>

            {/* 송림 — tiny pine clusters */}
            <g fill="rgba(74,107,58,0.35)">
              <circle cx="38" cy="18" r="0.7"/>
              <circle cx="40" cy="19" r="0.8"/>
              <circle cx="42" cy="18.5" r="0.6"/>
              <circle cx="55" cy="78" r="0.7"/>
              <circle cx="57" cy="77" r="0.8"/>
              <circle cx="22" cy="42" r="0.6"/>
              <circle cx="24" cy="43" r="0.7"/>
            </g>

            {/* 하회마을 — small hanok cluster icon at hahoe spot */}
            <g transform="translate(20, 56)">
              <path d="M0,2 l1.5,-2 l3,0 l1.5,2 l-6,0 Z" fill="rgba(140,80,50,0.6)" stroke="rgba(60,40,20,0.5)" strokeWidth="0.15"/>
              <rect x="0.8" y="2" width="3.4" height="2" fill="rgba(244,236,220,0.9)" stroke="rgba(60,40,20,0.5)" strokeWidth="0.15"/>
            </g>

            {/* Compass rose */}
            <g transform="translate(91, 8)">
              <circle cx="0" cy="0" r="3.5" fill="rgba(255,253,245,0.85)" stroke="rgba(200,64,60,0.6)" strokeWidth="0.3"/>
              <path d="M0,-2.6 L0.6,0 L0,2.6 L-0.6,0 Z" fill="rgba(200,64,60,0.85)"/>
              <path d="M-2.6,0 L0,0.5 L2.6,0 L0,-0.5 Z" fill="rgba(27,58,87,0.6)"/>
              <text x="0" y="-3.7" textAnchor="middle" fontSize="1.4" fill="rgba(200,64,60,0.9)" fontFamily="Silkscreen, monospace">N</text>
            </g>

            {/* Title — handwritten ink "安東 ANDONG" */}
            <g transform="translate(8, 12)">
              <text fontSize="3.5" fontFamily="'Noto Serif KR', serif" fontWeight="900" fill="rgba(42,33,24,0.7)">安東</text>
              <text y="3" fontSize="1.4" fontFamily="Silkscreen, monospace" letterSpacing="0.15em" fill="rgba(200,64,60,0.7)">ANDONG · 安東</text>
            </g>

            {/* Decorative dotted route lines */}
            <path d="M22,58 Q40,52 50,56 Q56,55 56,48"
              fill="none" stroke="rgba(200,64,60,0.4)" strokeWidth="0.3" strokeDasharray="0.6 0.6"/>
          </>
        )}
      </svg>

      {/* Pins */}
      {places.map((p, i) => {
        const meta = CAT_META[p.cat];
        const dim = activeType && !p.best.includes(activeType);
        const visible = !activeFilter || activeFilter === 'all' || activeFilter === p.cat;
        if (!visible) return null;
        return (
          <button key={p.id} onClick={() => onPin(p)}
            className="lift"
            style={{
              position: 'absolute', left: `${p.x}%`, top: `${p.y}%`,
              transform: 'translate(-50%, -100%)',
              opacity: dim ? 0.35 : 1,
              filter: dim ? 'saturate(0.4)' : 'none',
              border: 'none', background: 'transparent', cursor: 'pointer',
              padding: 0,
              transition: 'all .2s cubic-bezier(0.16,1,0.3,1)',
            }}>
            <div style={{
              width: 32, height: 38, position: 'relative',
              filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.18))',
            }}>
              <svg viewBox="0 0 32 38" width="32" height="38">
                <path d="M16 1 C 24 1 30 7 30 14 C 30 22 16 36 16 36 C 16 36 2 22 2 14 C 2 7 8 1 16 1 Z"
                  fill={meta.color} stroke="#fff" strokeWidth="2"/>
                <circle cx="16" cy="14" r="6" fill="#FFFCF5"/>
              </svg>
              <div style={{
                position: 'absolute', top: 4, left: 0, right: 0, height: 20,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 14, lineHeight: 1,
              }}>{p.img}</div>
              {p.has3d && (
                <div style={{
                  position: 'absolute', top: -6, right: -6, width: 16, height: 16, borderRadius: 99,
                  background: 'var(--andong-ink)', color: 'var(--andong-gold)',
                  fontSize: 8, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: 'Silkscreen, monospace', border: '1.5px solid #FFFCF5',
                }}>3D</div>
              )}
              {p.hot && festivalPulse && (
                <div className="pulse-gold" style={{
                  position: 'absolute', top: 6, left: '50%', transform: 'translateX(-50%)',
                  width: 8, height: 8, borderRadius: 99, background: 'var(--andong-gold)',
                }}/>
              )}
            </div>
          </button>
        );
      })}
    </div>
  );
};

window.AndongMap = AndongMap;
