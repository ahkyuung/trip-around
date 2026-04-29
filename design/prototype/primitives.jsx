// Trip Around — UI primitives & icons (Lucide-style)

const Ico = ({ d, size = 20, stroke = 2, ...rest }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
       strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" {...rest}>
    {d}
  </svg>
);

const I = {
  map:      <><path d="M9 4 3 6v15l6-2 6 2 6-2V4l-6 2-6-2Z"/><path d="M9 4v15"/><path d="M15 6v15"/></>,
  pin:      <><path d="M20 10c0 7-8 12-8 12s-8-5-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></>,
  star:     <path d="M12 2 14.5 8.5 21 9.3l-5 4.7 1.5 7L12 17.7 6.5 21 8 14l-5-4.7 6.5-.8L12 2Z"/>,
  cal:      <><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></>,
  list:     <><path d="M8 6h13M8 12h13M8 18h13"/><circle cx="3.5" cy="6" r="1"/><circle cx="3.5" cy="12" r="1"/><circle cx="3.5" cy="18" r="1"/></>,
  user:     <><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></>,
  search:   <><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></>,
  plus:     <path d="M12 5v14M5 12h14"/>,
  check:    <path d="M20 6 9 17l-5-5"/>,
  x:        <path d="M18 6 6 18M6 6l12 12"/>,
  arr:      <><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></>,
  arrL:     <><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></>,
  arrU:     <path d="m6 15 6-6 6 6"/>,
  arrD:     <path d="m6 9 6 6 6-6"/>,
  heart:    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>,
  share:    <><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/></>,
  filter:   <path d="M3 4h18l-7 9v6l-4 2v-8L3 4Z"/>,
  layers:   <><path d="m12 2 9 5-9 5-9-5 9-5Z"/><path d="m3 17 9 5 9-5"/><path d="m3 12 9 5 9-5"/></>,
  cube3d:   <><path d="m21 16-9 5-9-5V8l9-5 9 5v8Z"/><path d="m3 8 9 5 9-5"/><path d="M12 13v9"/></>,
  clock:    <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
  walk:     <><circle cx="13" cy="4" r="2"/><path d="m7 22 3-9 4 5v6"/><path d="m9 13-3-2 4-4 4 2 3 4"/></>,
  car:      <><path d="M5 17h14M3 13h18l-2-6H5l-2 6Z"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/></>,
  drag:     <><circle cx="9" cy="6" r="1"/><circle cx="9" cy="12" r="1"/><circle cx="9" cy="18" r="1"/><circle cx="15" cy="6" r="1"/><circle cx="15" cy="12" r="1"/><circle cx="15" cy="18" r="1"/></>,
  trash:    <><path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></>,
  cake:     <><path d="M2 21h20M5 11h14v10H5z"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></>,
  utensils: <><path d="M3 2v7a3 3 0 0 0 6 0V2M6 2v20M14 12h6V2c-3 0-6 3-6 6v4Zm0 0v10"/></>,
  ticket:   <><path d="M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4V8Z"/><path d="M9 6v12"/></>,
  flame:    <path d="M8.5 14.5C9 12 12 11 12 7c0 0 4 3 4 8a4 4 0 0 1-8 0c0-1 .2-1.7.5-2.5"/>,
  moon:     <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>,
  sparkle:  <path d="M12 3l1.9 5.5L19 10l-5.1 1.5L12 17l-1.9-5.5L5 10l5.1-1.5z"/>,
  scroll:   <><path d="M19 18a2 2 0 0 0 4 0V6a3 3 0 0 0-3-3H8a3 3 0 0 0-3 3"/><path d="M5 6v12a3 3 0 0 0 3 3h11"/></>,
  compass:  <><circle cx="12" cy="12" r="9"/><path d="m15 9-3 8-2-3-3 1 3-8 2 3 3-1Z"/></>,
  flag:     <><path d="M4 22V4a2 2 0 0 1 2-2h11l-2 4 2 4H6"/></>,
  setting:  <><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 0 1-4 0v-.1a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 0 1 0-4h.1a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3h0a1.7 1.7 0 0 0 1-1.5V3a2 2 0 0 1 4 0v.1a1.7 1.7 0 0 0 1 1.5h0a1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8h0a1.7 1.7 0 0 0 1.5 1H21a2 2 0 0 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z"/></>,
  bookmark: <path d="m19 21-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16Z"/>,
  refresh:  <><path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15 6.7L3 16"/><path d="M3 21v-5h5"/></>,
  zap:      <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>,
  globe:    <><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18Z"/></>,
  menu:     <path d="M3 12h18M3 6h18M3 18h18"/>,
  bell:     <><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></>,
  info:     <><circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h0"/></>,
};

// Korean category labels
const CAT_META = {
  spot:       { ko: '관광지', en: 'spot',     icon: I.compass,  color: 'var(--andong-indigo)' },
  food:       { ko: '맛집',   en: 'food',     icon: I.utensils, color: 'var(--andong-red)' },
  experience: { ko: '체험',   en: 'experience',icon: I.sparkle, color: 'var(--andong-gold)' },
  history:    { ko: '유적',   en: 'history',  icon: I.scroll,   color: 'var(--andong-sage)' },
  stay:       { ko: '숙박',   en: 'stay',     icon: I.bookmark, color: 'var(--mauve-9)' },
  festival:   { ko: '축제',   en: 'festival', icon: I.flag,     color: 'var(--andong-red)' },
};

// Star rating display
const Stars = ({ value, size = 12 }) => {
  const full = Math.floor(value);
  const half = value - full >= 0.5;
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 1 }}>
      {[0,1,2,3,4].map(i => (
        <span key={i} style={{ color: i < full || (i === full && half) ? 'var(--andong-gold)' : 'rgba(0,0,0,0.15)', display: 'inline-flex' }}>
          <Ico d={I.star} size={size} stroke={0} fill="currentColor"/>
        </span>
      ))}
    </span>
  );
};

// Pill button
const Pill = ({ active, onClick, children, color, icon }) => (
  <button onClick={onClick}
    style={{
      display: 'inline-flex', alignItems: 'center', gap: 6,
      padding: '7px 12px', borderRadius: 9999,
      border: `1px solid ${active ? (color || 'var(--andong-red)') : 'var(--border)'}`,
      background: active ? (color || 'var(--andong-red)') : 'var(--bg-elevated)',
      color: active ? '#fff' : 'var(--fg)',
      font: '600 12px/1 var(--font-sans)', cursor: 'pointer',
      transition: 'all .18s cubic-bezier(0.16,1,0.3,1)',
      whiteSpace: 'nowrap', boxShadow: active ? '0 2px 8px -2px rgba(200,64,60,0.3)' : 'none',
    }}>
    {icon && <span style={{ display: 'inline-flex' }}>{icon}</span>}
    {children}
  </button>
);

// Type chip with the colored dot
const TypeChip = ({ type, size = 'md' }) => {
  const meta = TRAVELER_TYPES[type];
  if (!meta) return null;
  const sm = size === 'sm';
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 6,
      padding: sm ? '3px 8px' : '4px 10px',
      borderRadius: 9999, background: meta.soft,
      color: meta.color,
      font: `700 ${sm ? 10 : 11}px/1 var(--font-sans)`,
    }}>
      <span style={{ width: 6, height: 6, borderRadius: 99, background: meta.color }}/>
      {meta.name}
    </span>
  );
};

// Tag chip (smaller)
const Tag = ({ children }) => (
  <span style={{
    padding: '3px 8px', borderRadius: 9999,
    background: 'rgba(42,33,24,0.06)', color: 'var(--fg-muted)',
    font: '500 10px/1 var(--font-sans)',
  }}># {children}</span>
);

// "Stamp" — red seal accent for headers
const Stamp = ({ children = '安東' }) => (
  <span className="stamp">{children}</span>
);

// Dancheong color stripe
const DancheongStripe = ({ height = 4 }) => (
  <div style={{
    height, width: '100%',
    background: 'linear-gradient(to right, var(--andong-red) 0 25%, var(--andong-gold) 25% 50%, var(--andong-sage) 50% 75%, var(--andong-indigo) 75% 100%)',
  }}/>
);

// Eyebrow label (Silkscreen)
const Eyebrow = ({ children, color }) => (
  <div style={{
    fontFamily: 'Silkscreen, monospace', fontSize: 10, fontWeight: 700,
    letterSpacing: '0.08em', color: color || 'var(--andong-red)',
    textTransform: 'lowercase',
  }}>{children}</div>
);

Object.assign(window, { Ico, I, CAT_META, Stars, Pill, TypeChip, Tag, Stamp, DancheongStripe, Eyebrow });
