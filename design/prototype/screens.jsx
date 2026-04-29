// Trip Around — Itinerary builder & 3D experience screen

const findPlace = (id) => ANDONG_PLACES.find(p => p.id === id);

// ─────────────────────────────────────────────────────────────
// Itinerary builder
// ─────────────────────────────────────────────────────────────
const Itinerary = ({ items, setItems, type, duration, setDuration, onPickPlace, mobile = true }) => {
  const t = TRAVELER_TYPES[type] || TRAVELER_TYPES.MZ;

  const removeItem = (di, ii) => {
    const next = items.map((d, i) => i === di ? { ...d, items: d.items.filter((_, j) => j !== ii) } : d);
    setItems(next);
  };

  const moveItem = (di, ii, dir) => {
    const day = [...items[di].items];
    const j = ii + dir;
    if (j < 0 || j >= day.length) return;
    [day[ii], day[j]] = [day[j], day[ii]];
    const next = items.map((d, i) => i === di ? { ...d, items: day } : d);
    setItems(next);
  };

  const totalStops = items.reduce((s, d) => s + d.items.length, 0);

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: 'var(--bg)' }}>
      <div className="dancheong-stripe"/>
      <div style={{ padding: '20px 24px 12px' }}>
        <Eyebrow>my itinerary · 나의 일정</Eyebrow>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 6 }}>
          <h1 className="kr-display" style={{ font: '900 26px/1.1 var(--font-serif)', margin: 0, letterSpacing: '-0.04em' }}>
            안동 {duration === '1' ? '당일치기' : `${duration}박 ${parseInt(duration)+1}일`}
          </h1>
          <TypeChip type={type}/>
        </div>
        <p style={{ font: '400 12px/1.5 var(--font-sans)', color: 'var(--fg-muted)', margin: '6px 0 0' }}>
          총 {totalStops}곳 · 자동 생성된 코스를 자유롭게 편집하세요.
        </p>
      </div>

      {/* Duration selector */}
      <div style={{ padding: '4px 24px 12px', display: 'flex', gap: 6 }}>
        {TRAVEL_DURATIONS.map(d => (
          <button key={d.id} onClick={() => setDuration(d.id)}
            style={{
              flex: 1, padding: '8px 10px', borderRadius: 10,
              border: `1px solid ${duration === d.id ? 'var(--andong-red)' : 'var(--border)'}`,
              background: duration === d.id ? 'var(--andong-red)' : 'var(--bg-elevated)',
              color: duration === d.id ? '#fff' : 'var(--fg)',
              font: '600 12px/1.2 var(--font-sans)', cursor: 'pointer',
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2,
            }}>
            <span>{d.label}</span>
            <span style={{ font: '500 9px/1 Silkscreen, monospace', opacity: 0.7, letterSpacing: '0.06em' }}>{d.sub}</span>
          </button>
        ))}
      </div>

      {/* Day timelines */}
      <div className="scroll" style={{ flex: 1, overflowY: 'auto', padding: '8px 24px 100px' }}>
        {items.map((day, di) => (
          <div key={di} style={{ marginBottom: 20 }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 10 }}>
              <span style={{
                width: 28, height: 28, borderRadius: 99,
                background: t.color, color: '#fff',
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                font: '900 13px/1 var(--font-serif)',
              }}>{day.day}</span>
              <span style={{ font: '700 14px/1 var(--font-sans)', color: 'var(--fg)' }}>Day {day.day}</span>
              <span style={{ font: '500 11px/1 Silkscreen, monospace', color: 'var(--fg-muted)', letterSpacing: '0.06em' }}>
                {day.items.length} stops
              </span>
            </div>

            <div style={{ position: 'relative', paddingLeft: 16 }}>
              {/* timeline rail */}
              <div style={{ position: 'absolute', left: 5, top: 16, bottom: 16, width: 2,
                background: `repeating-linear-gradient(to bottom, ${t.color} 0 4px, transparent 4px 8px)`,
                opacity: 0.4 }}/>

              {day.items.map((it, ii) => {
                const p = findPlace(it.placeId);
                if (!p) return null;
                const meta = CAT_META[p.cat];
                return (
                  <div key={ii} style={{ position: 'relative', marginBottom: 10 }}>
                    <div style={{
                      position: 'absolute', left: -16, top: 14,
                      width: 12, height: 12, borderRadius: 99,
                      background: meta.color, border: '2px solid var(--bg)',
                    }}/>
                    <div className="lift" style={{
                      background: 'var(--bg-elevated)', border: '1px solid var(--border)',
                      borderRadius: 12, padding: '10px 12px',
                      display: 'flex', alignItems: 'center', gap: 10,
                      boxShadow: 'var(--shadow-sm)',
                    }}>
                      <div style={{
                        width: 44, height: 44, borderRadius: 10,
                        background: `linear-gradient(135deg, ${meta.color}33, ${meta.color}11)`,
                        display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 22,
                        flex: '0 0 auto',
                      }}>{p.img}</div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginBottom: 2 }}>
                          <span style={{ font: '700 11px/1 Silkscreen, monospace', color: meta.color, letterSpacing: '0.06em' }}>{it.time}</span>
                          <span style={{ font: '500 10px/1 var(--font-sans)', color: 'var(--fg-subtle)' }}>{p.type}</span>
                        </div>
                        <div className="kr" style={{ font: '700 14px/1.2 var(--font-serif)', color: 'var(--fg)', letterSpacing: '-0.02em' }}>
                          {p.name}
                        </div>
                        {it.note && (
                          <div className="kr" style={{ font: '400 11px/1.4 var(--font-sans)', color: 'var(--fg-muted)', marginTop: 2 }}>
                            {it.note}
                          </div>
                        )}
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                        <button onClick={() => moveItem(di, ii, -1)} style={btn('var(--fg-subtle)')}><Ico d={I.arrU} size={12}/></button>
                        <button onClick={() => moveItem(di, ii, 1)} style={btn('var(--fg-subtle)')}><Ico d={I.arrD} size={12}/></button>
                      </div>
                      <button onClick={() => removeItem(di, ii)} style={btn('var(--danger)', true)}><Ico d={I.x} size={14}/></button>
                    </div>

                    {/* travel time between stops */}
                    {ii < day.items.length - 1 && (
                      <div style={{
                        marginLeft: 0, padding: '6px 0 6px 14px',
                        font: '500 10px/1 var(--font-sans)', color: 'var(--fg-subtle)',
                        display: 'inline-flex', alignItems: 'center', gap: 6,
                      }}>
                        <Ico d={I.car} size={12}/> 약 {[8, 12, 18, 14, 22, 9][ii % 6]}분 이동
                      </div>
                    )}
                  </div>
                );
              })}

              <button onClick={onPickPlace} style={{
                width: '100%', padding: 12, borderRadius: 12,
                border: '1.5px dashed var(--border)', background: 'transparent',
                color: 'var(--fg-muted)', cursor: 'pointer',
                font: '600 12px/1 var(--font-sans)',
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 6,
              }}><Ico d={I.plus} size={14}/> 장소 추가</button>
            </div>
          </div>
        ))}

        {/* Save CTA */}
        <button className="lift" style={{
          width: '100%', height: 50, borderRadius: 14, marginTop: 8,
          border: 'none', background: 'var(--andong-ink)', color: 'var(--andong-gold)',
          font: '700 14px/1 var(--font-sans)', cursor: 'pointer',
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8,
        }}>
          <Ico d={I.bookmark} size={16}/> 일정 저장 (로그인)
        </button>
      </div>
    </div>
  );
};

const btn = (color, danger) => ({
  width: 22, height: 22, borderRadius: 6,
  background: danger ? 'var(--danger-bg)' : 'transparent',
  border: 'none', cursor: 'pointer', color: color,
  display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
  flex: '0 0 auto',
});

// ─────────────────────────────────────────────────────────────
// 3D Experience screen — low-poly hanok scene (3 overlay variants)
// ─────────────────────────────────────────────────────────────
const ThreeDScene = ({ place, onClose, overlay = 'minimal' }) => {
  // overlay variants: 'minimal' | 'rich' | 'gameLike'
  const [hotspot, setHotspot] = React.useState(null);

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden',
      background: 'linear-gradient(180deg, #0E1A2A 0%, #1B3A57 50%, #2A1812 100%)' }}>

      {/* Sky gradient */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '60%',
        background: 'radial-gradient(ellipse at 70% 30%, #D9A44144 0%, transparent 60%)' }}/>

      {/* moon (for wolyeong) */}
      {place.id === 'wolyeong' && (
        <div style={{
          position: 'absolute', top: '12%', right: '18%', width: 64, height: 64, borderRadius: 99,
          background: '#F4ECDC',
          boxShadow: '0 0 60px 12px rgba(244,236,220,0.4)',
        }}/>
      )}

      {/* SVG low-poly scene */}
      <svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMax slice"
        style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
        <defs>
          <linearGradient id="hill1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#3F5942"/>
            <stop offset="1" stopColor="#2A3D2D"/>
          </linearGradient>
          <linearGradient id="hill2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#5A7A4D"/>
            <stop offset="1" stopColor="#3F5942"/>
          </linearGradient>
          <linearGradient id="hill3" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#74996B"/>
            <stop offset="1" stopColor="#5A7A4D"/>
          </linearGradient>
          <linearGradient id="ground" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8B6F47"/>
            <stop offset="1" stopColor="#5C4B37"/>
          </linearGradient>
          <linearGradient id="roof1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#3D2419"/>
            <stop offset="1" stopColor="#1F140C"/>
          </linearGradient>
          <linearGradient id="roof2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#5A3826"/>
            <stop offset="1" stopColor="#3D2419"/>
          </linearGradient>
          <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#E8DCC0"/>
            <stop offset="1" stopColor="#C8B894"/>
          </linearGradient>
        </defs>

        {/* far hills */}
        <polygon points="0,260 120,200 240,240 360,180 480,220 600,170 720,210 800,200 800,300 0,300" fill="url(#hill1)" opacity="0.6"/>
        <polygon points="0,300 100,260 220,290 340,250 460,290 580,260 700,290 800,270 800,360 0,360" fill="url(#hill2)" opacity="0.85"/>
        <polygon points="0,360 80,330 180,360 280,330 400,360 520,330 640,360 760,340 800,350 800,420 0,420" fill="url(#hill3)"/>

        {/* ground */}
        <polygon points="0,420 800,400 800,500 0,500" fill="url(#ground)"/>

        {/* path */}
        <polygon points="320,500 380,420 420,420 480,500" fill="#A38860" opacity="0.85"/>
        <polygon points="320,500 380,420 360,420 280,500" fill="#8E7350" opacity="0.6"/>

        {/* hanok cluster — left */}
        <g transform="translate(120, 350)">
          {/* roof */}
          <polygon points="-50,0 0,-40 80,-30 90,10 -10,15" fill="url(#roof1)"/>
          <polygon points="0,-40 80,-30 90,10 0,-30" fill="#1F140C" opacity="0.5"/>
          {/* wall */}
          <polygon points="-10,15 90,10 90,55 -10,60" fill="url(#wall)"/>
          {/* door */}
          <polygon points="30,30 55,30 55,55 30,58" fill="#5A3826"/>
          {/* shadow */}
          <polygon points="-10,60 90,55 90,62 -10,68" fill="rgba(0,0,0,0.3)"/>
        </g>

        {/* hanok cluster — center main */}
        <g transform="translate(380, 320)">
          {/* roof curves */}
          <polygon points="-90,0 -110,-15 0,-65 110,-15 90,0" fill="url(#roof2)"/>
          <polygon points="-90,0 0,-65 90,0 0,5" fill="#3D2419" opacity="0.7"/>
          {/* eave */}
          <polygon points="-110,-15 0,-65 110,-15 100,-5 -100,-5" fill="#2A1812" opacity="0.5"/>
          {/* wall */}
          <polygon points="-90,0 90,0 90,60 -90,65" fill="url(#wall)"/>
          {/* door */}
          <polygon points="-15,15 25,15 25,60 -15,62" fill="#3D2419"/>
          <polygon points="-13,17 23,17 23,38 -13,38" fill="#D9A441" opacity="0.4"/>
          {/* windows */}
          <rect x="-70" y="20" width="30" height="22" fill="#5A3826" stroke="#1F140C" strokeWidth="1.5"/>
          <rect x="50" y="20" width="30" height="22" fill="#5A3826" stroke="#1F140C" strokeWidth="1.5"/>
          {/* shadow */}
          <polygon points="-90,65 90,60 90,68 -90,72" fill="rgba(0,0,0,0.3)"/>
        </g>

        {/* hanok cluster — right */}
        <g transform="translate(620, 360)">
          <polygon points="-60,0 -10,-35 70,-25 80,8 -10,12" fill="url(#roof1)"/>
          <polygon points="-10,-35 70,-25 80,8 -10,-25" fill="#1F140C" opacity="0.5"/>
          <polygon points="-10,12 80,8 80,50 -10,55" fill="url(#wall)"/>
          <polygon points="20,28 50,28 50,50 20,52" fill="#5A3826"/>
        </g>

        {/* lanterns */}
        <g>
          <circle cx="280" cy="370" r="6" fill="#D9A441" opacity="0.95"/>
          <circle cx="280" cy="370" r="14" fill="#D9A441" opacity="0.2"/>
          <line x1="280" y1="364" x2="280" y2="350" stroke="#3D2419" strokeWidth="1"/>

          <circle cx="490" cy="375" r="6" fill="#D9A441" opacity="0.95"/>
          <circle cx="490" cy="375" r="14" fill="#D9A441" opacity="0.2"/>
          <line x1="490" y1="369" x2="490" y2="355" stroke="#3D2419" strokeWidth="1"/>
        </g>

        {/* trees — low poly */}
        <g>
          <polygon points="200,360 210,330 220,360" fill="#3F5942"/>
          <polygon points="205,355 213,335 218,355" fill="#5A7A4D"/>
          <rect x="208" y="358" width="4" height="8" fill="#3D2419"/>

          <polygon points="540,365 552,332 564,365" fill="#3F5942"/>
          <polygon points="546,358 554,338 562,358" fill="#5A7A4D"/>
          <rect x="550" y="362" width="4" height="8" fill="#3D2419"/>
        </g>

        {/* hotspot markers — clickable info points */}
        <g>
          <circle cx="380" cy="280" r="14" fill="rgba(217,164,65,0.25)"/>
          <circle cx="380" cy="280" r="7" fill="#D9A441"
            style={{ cursor: 'pointer' }}
            onClick={() => setHotspot('main')}/>

          <circle cx="120" cy="320" r="14" fill="rgba(200,64,60,0.25)"/>
          <circle cx="120" cy="320" r="7" fill="#C8403C"
            style={{ cursor: 'pointer' }}
            onClick={() => setHotspot('left')}/>

          <circle cx="620" cy="330" r="14" fill="rgba(74,107,58,0.25)"/>
          <circle cx="620" cy="330" r="7" fill="#4A6B3A"
            style={{ cursor: 'pointer' }}
            onClick={() => setHotspot('right')}/>
        </g>

        {/* fog overlay */}
        <rect x="0" y="280" width="800" height="60" fill="url(#hill3)" opacity="0.15"/>
      </svg>

      {/* Pixel grid texture */}
      <div className="pixel-grid" style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 0.6 }}/>

      {/* Top bar */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, padding: '14px 16px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        background: 'linear-gradient(to bottom, rgba(0,0,0,0.45), transparent)' }}>
        <button onClick={onClose} style={{
          width: 36, height: 36, borderRadius: 99,
          background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(12px)',
          border: '1px solid rgba(255,255,255,0.2)', color: '#fff',
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
        }}><Ico d={I.arrL} size={18}/></button>
        <div style={{ textAlign: 'center', color: '#fff' }}>
          <div className="kr" style={{ font: '700 15px/1 var(--font-serif)', letterSpacing: '-0.02em' }}>{place.name}</div>
          <div style={{ font: '500 10px/1 Silkscreen, monospace', color: '#D9A441', letterSpacing: '0.1em', marginTop: 2 }}>3D EXPERIENCE</div>
        </div>
        <button style={{
          width: 36, height: 36, borderRadius: 99,
          background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(12px)',
          border: '1px solid rgba(255,255,255,0.2)', color: '#fff',
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
        }}><Ico d={I.info} size={16}/></button>
      </div>

      {/* Overlay variants */}
      {overlay === 'gameLike' && (
        <>
          {/* WASD pad */}
          <div style={{ position: 'absolute', left: 16, bottom: 100,
            display: 'grid', gridTemplateColumns: 'repeat(3, 36px)', gridTemplateRows: 'repeat(3, 36px)', gap: 4 }}>
            {[null,'W',null,'A','S','D',null,null,null].map((k, i) => k ? (
              <div key={i} style={{
                gridColumn: i === 0 ? 2 : (i === 3 ? 1 : i === 4 ? 2 : 3),
                gridRow: i === 0 ? 1 : 2,
                background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(8px)',
                border: '1px solid rgba(255,255,255,0.25)', color: '#fff',
                borderRadius: 8, font: '700 13px/36px var(--font-sans)', textAlign: 'center',
              }}>{k}</div>
            ) : null)}
          </div>
          <div style={{ position: 'absolute', right: 16, bottom: 100,
            width: 90, height: 90, borderRadius: 99,
            background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(8px)',
            border: '1px solid rgba(255,255,255,0.2)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff' }}>
            <div style={{ width: 38, height: 38, borderRadius: 99, background: 'rgba(255,255,255,0.4)' }}/>
          </div>
        </>
      )}

      {overlay === 'rich' && !hotspot && (
        <div className="fade-up" style={{ position: 'absolute', left: 16, right: 16, bottom: 90,
          background: 'rgba(28,28,28,0.7)', backdropFilter: 'blur(20px) saturate(160%)',
          border: '1px solid rgba(255,255,255,0.15)', borderRadius: 16, padding: '14px 16px',
          color: '#fff' }}>
          <div style={{ font: '700 10px/1 Silkscreen, monospace', color: '#D9A441', letterSpacing: '0.1em', marginBottom: 6 }}>
            ✦ TIP
          </div>
          <div style={{ font: '500 13px/1.4 var(--font-sans)' }}>
            노란 점을 탭하면 안내가 펼쳐져요. 손가락으로 끌어 시점을 바꿀 수 있어요.
          </div>
          <div style={{ display: 'flex', gap: 6, marginTop: 12 }}>
            <button style={ovBtn(true)}><Ico d={I.compass} size={12}/> 둘러보기</button>
            <button style={ovBtn()}><Ico d={I.layers} size={12}/> 야경 모드</button>
            <button style={ovBtn()}><Ico d={I.refresh} size={12}/> 처음으로</button>
          </div>
        </div>
      )}

      {overlay === 'minimal' && !hotspot && (
        <div style={{ position: 'absolute', bottom: 24, left: '50%', transform: 'translateX(-50%)',
          padding: '10px 18px', borderRadius: 9999,
          background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(12px)',
          border: '1px solid rgba(255,255,255,0.12)', color: '#fff',
          font: '500 12px/1 var(--font-sans)',
          display: 'inline-flex', alignItems: 'center', gap: 8 }}>
          <span style={{ width: 8, height: 8, borderRadius: 99, background: '#D9A441' }}/>
          노란 점을 탭해 정보 보기
        </div>
      )}

      {/* Hotspot info card */}
      {hotspot && (
        <div className="slide-up" style={{ position: 'absolute', bottom: 0, left: 0, right: 0,
          background: 'var(--bg-elevated)', borderRadius: '20px 20px 0 0',
          padding: '20px', borderTop: '4px solid var(--andong-gold)' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
            <div>
              <Eyebrow>hotspot · 안내</Eyebrow>
              <div className="kr" style={{ font: '800 18px/1.2 var(--font-serif)', margin: '4px 0 0', letterSpacing: '-0.02em' }}>
                {hotspot === 'main' ? '충효당 (보물 414호)' : hotspot === 'left' ? '북촌댁' : '남촌댁'}
              </div>
            </div>
            <button onClick={() => setHotspot(null)} style={{
              width: 28, height: 28, borderRadius: 99, background: 'rgba(0,0,0,0.05)',
              border: 'none', cursor: 'pointer', color: 'var(--fg)',
            }}><Ico d={I.x} size={14}/></button>
          </div>
          <p className="kr" style={{ font: '400 13px/1.5 var(--font-sans)', color: 'var(--fg-muted)', margin: '10px 0 0' }}>
            {hotspot === 'main'
              ? '서애 류성룡 선생의 종택. 17세기 초 건립. 솟을대문과 사랑채의 단아한 비례가 일품.'
              : hotspot === 'left'
              ? '하회마을의 대표 종가. 99칸 규모로 사대부가의 위엄을 보여준다.'
              : '안채와 사랑채가 마주한 ㅁ자 구조. 안동의 전형적 사대부 가옥 양식.'}
          </p>
          <div style={{ display: 'flex', gap: 6, marginTop: 12 }}>
            <button style={{
              flex: 1, height: 38, borderRadius: 10, border: 'none',
              background: 'var(--andong-red)', color: '#fff',
              font: '700 12px/1 var(--font-sans)', cursor: 'pointer',
            }}>일정에 추가</button>
            <button style={{
              height: 38, padding: '0 14px', borderRadius: 10,
              border: '1px solid var(--border)', background: 'var(--bg-elevated)',
              font: '600 12px/1 var(--font-sans)', cursor: 'pointer',
            }}>해설 듣기</button>
          </div>
        </div>
      )}
    </div>
  );
};

const ovBtn = (active) => ({
  flex: 1, padding: '8px 10px', borderRadius: 9,
  background: active ? 'rgba(217,164,65,0.25)' : 'rgba(255,255,255,0.08)',
  border: `1px solid ${active ? '#D9A441' : 'rgba(255,255,255,0.15)'}`,
  color: active ? '#D9A441' : '#fff',
  font: '600 11px/1 var(--font-sans)', cursor: 'pointer',
  display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 4,
});

window.Itinerary = Itinerary;
window.ThreeDScene = ThreeDScene;
window.findPlace = findPlace;
