// Trip Around — Place card variants (3 layouts), itinerary, festival timeline, 3D screen

// ─────────────────────────────────────────────────────────────
// Place card — 3 variants
// ─────────────────────────────────────────────────────────────
const PlaceCard = ({ place, onClose, onAdd, on3D, variant = 'rich', mobile = true }) => {
  const meta = CAT_META[place.cat];
  if (!place) return null;

  const HeaderImg = (
    <div style={{
      height: variant === 'compact' ? 120 : 180,
      background: `linear-gradient(135deg, ${meta.color}33, ${meta.color}11)`,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      position: 'relative', overflow: 'hidden',
    }}>
      <div style={{ fontSize: variant === 'compact' ? 56 : 88, filter: 'drop-shadow(0 4px 12px rgba(0,0,0,0.18))' }}>{place.img}</div>
      {/* hanji texture */}
      <div style={{ position: 'absolute', inset: 0, opacity: 0.2,
        background: 'radial-gradient(rgba(110,90,60,0.4) 1px, transparent 1px) 0 0/4px 4px' }}/>
      {place.hot && (
        <div style={{
          position: 'absolute', top: 12, left: 12, padding: '4px 10px',
          borderRadius: 9999, background: 'var(--andong-stamp)', color: '#FFFCF5',
          font: '700 10px/1 Silkscreen, monospace', letterSpacing: '0.06em',
          display: 'inline-flex', alignItems: 'center', gap: 4,
        }}>
          <Ico d={I.flame} size={11}/> HOT
        </div>
      )}
      <button onClick={onClose} style={{
        position: 'absolute', top: 10, right: 10, width: 32, height: 32, borderRadius: 99,
        background: 'rgba(255,255,255,0.85)', border: 'none', cursor: 'pointer',
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        backdropFilter: 'blur(8px)', color: 'var(--fg)',
      }}><Ico d={I.x} size={16}/></button>
    </div>
  );

  // Variant: rich (full)
  if (variant === 'rich') {
    return (
      <div style={{ background: 'var(--bg-elevated)', borderRadius: mobile ? '20px 20px 0 0' : 20,
        overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
        {HeaderImg}
        <div style={{ padding: '18px 20px 16px', display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
              <span style={{ color: meta.color, display: 'inline-flex' }}><Ico d={meta.icon} size={14}/></span>
              <span style={{ font: '600 11px/1 var(--font-sans)', color: meta.color, textTransform: 'uppercase', letterSpacing: '0.06em' }}>{place.type}</span>
            </div>
            <h2 className="kr-display" style={{ font: '800 24px/1.2 var(--font-serif)', margin: 0, color: 'var(--fg)', letterSpacing: '-0.03em' }}>
              {place.name}
            </h2>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 14, font: '500 13px/1 var(--font-sans)' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              <Stars value={place.rating}/>
              <b style={{ color: 'var(--fg)' }}>{place.rating}</b>
              <span style={{ color: 'var(--fg-muted)' }}>({place.reviews.toLocaleString()})</span>
            </span>
            <span style={{ width: 1, height: 12, background: 'var(--border)' }}/>
            <span style={{ color: 'var(--fg-muted)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              <Ico d={I.clock} size={12}/> 1–2시간
            </span>
          </div>

          <p className="kr" style={{ font: '400 13px/1.5 var(--font-sans)', color: 'var(--fg-muted)', margin: 0 }}>
            {place.desc}
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {place.tags.map(t => <Tag key={t}>{t}</Tag>)}
          </div>

          <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
            <button onClick={onAdd} className="lift" style={{
              flex: 1, height: 44, borderRadius: 12, border: 'none',
              background: 'var(--andong-red)', color: '#fff',
              font: '700 14px/1 var(--font-sans)', cursor: 'pointer',
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 6,
            }}>
              <Ico d={I.plus} size={16}/> 일정에 추가
            </button>
            {place.has3d && (
              <button onClick={on3D} className="lift" style={{
                height: 44, padding: '0 16px', borderRadius: 12,
                border: '1px solid var(--andong-ink)', background: 'var(--andong-ink)', color: 'var(--andong-gold)',
                font: '700 13px/1 var(--font-sans)', cursor: 'pointer',
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 6,
              }}>
                <Ico d={I.cube3d} size={16}/> 3D
              </button>
            )}
            <button style={{
              width: 44, height: 44, borderRadius: 12,
              border: '1px solid var(--border)', background: 'var(--bg-elevated)', cursor: 'pointer',
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: 'var(--fg)',
            }}><Ico d={I.heart} size={16}/></button>
          </div>
        </div>
      </div>
    );
  }

  // Variant: compact
  if (variant === 'compact') {
    return (
      <div style={{ background: 'var(--bg-elevated)', borderRadius: 18, overflow: 'hidden',
        display: 'flex', alignItems: 'stretch', boxShadow: 'var(--shadow-md)' }}>
        <div style={{
          width: 92, background: `linear-gradient(135deg, ${meta.color}33, ${meta.color}11)`,
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 44,
        }}>{place.img}</div>
        <div style={{ flex: 1, padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: 4, position: 'relative' }}>
          <button onClick={onClose} style={{
            position: 'absolute', top: 8, right: 8, width: 22, height: 22, borderRadius: 99,
            background: 'rgba(0,0,0,0.05)', border: 'none', cursor: 'pointer', color: 'var(--fg-muted)',
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
          }}><Ico d={I.x} size={12}/></button>
          <div style={{ font: '600 10px/1 var(--font-sans)', color: meta.color, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
            {place.type}
          </div>
          <h3 style={{ font: '800 17px/1.2 var(--font-serif)', margin: 0, letterSpacing: '-0.02em' }}>{place.name}</h3>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, font: '500 11px/1 var(--font-sans)', color: 'var(--fg-muted)' }}>
            <Stars value={place.rating} size={10}/>
            <b style={{ color: 'var(--fg)' }}>{place.rating}</b>
            <span>({place.reviews.toLocaleString()})</span>
          </div>
          <div style={{ display: 'flex', gap: 6, marginTop: 6 }}>
            <button onClick={onAdd} style={{
              flex: 1, height: 30, borderRadius: 8, border: 'none',
              background: 'var(--andong-red)', color: '#fff',
              font: '700 11px/1 var(--font-sans)', cursor: 'pointer',
            }}>일정에 추가</button>
            {place.has3d && (
              <button onClick={on3D} style={{
                height: 30, padding: '0 10px', borderRadius: 8,
                background: 'var(--andong-ink)', color: 'var(--andong-gold)', border: 'none',
                font: '700 10px/1 Silkscreen, monospace', cursor: 'pointer', letterSpacing: '0.06em',
              }}>3D</button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Variant: ticket
  return (
    <div style={{ background: 'var(--bg-elevated)', borderRadius: 16, overflow: 'hidden',
      boxShadow: 'var(--shadow-md)', position: 'relative' }}>
      {/* Ticket notch */}
      <div style={{ position: 'absolute', left: -10, top: '50%', width: 20, height: 20, borderRadius: 99,
        background: 'var(--bg)', transform: 'translateY(-50%)' }}/>
      <div style={{ position: 'absolute', right: -10, top: '50%', width: 20, height: 20, borderRadius: 99,
        background: 'var(--bg)', transform: 'translateY(-50%)' }}/>
      <div style={{ display: 'flex' }}>
        <div style={{
          width: 100, background: meta.color, color: '#fff',
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
          padding: 12, gap: 6,
        }}>
          <div style={{ fontSize: 36 }}>{place.img}</div>
          <div style={{ font: '700 10px/1 Silkscreen, monospace', letterSpacing: '0.1em' }}>ANDONG</div>
        </div>
        <div style={{ flex: 1, padding: '14px 16px', position: 'relative' }}>
          <button onClick={onClose} style={{
            position: 'absolute', top: 8, right: 8, width: 22, height: 22, borderRadius: 99,
            background: 'rgba(0,0,0,0.05)', border: 'none', cursor: 'pointer', color: 'var(--fg-muted)',
          }}><Ico d={I.x} size={12}/></button>
          <Eyebrow>admit one</Eyebrow>
          <h3 style={{ font: '800 18px/1.2 var(--font-serif)', margin: '4px 0 6px', letterSpacing: '-0.02em' }}>{place.name}</h3>
          <div style={{ font: '500 11px/1.4 var(--font-sans)', color: 'var(--fg-muted)' }}>{place.type}</div>
          <div style={{ borderTop: '1px dashed var(--border)', margin: '10px 0 8px' }}/>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 4, font: '600 12px/1 var(--font-sans)' }}>
              <Stars value={place.rating} size={11}/>{place.rating}
            </div>
            <button onClick={onAdd} style={{
              height: 30, padding: '0 14px', borderRadius: 99, border: 'none',
              background: 'var(--andong-red)', color: '#fff', font: '700 11px/1 var(--font-sans)', cursor: 'pointer',
            }}>+ 일정</button>
          </div>
        </div>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────
// Festival timeline (HERO differentiator) — month strip
// ─────────────────────────────────────────────────────────────
const MONTHS = ['1월','2월','3월','4월','5월','6월','7월','8월','9월','10월','11월','12월'];

const FestivalTimeline = ({ currentMonth = 5, onSelect }) => {
  const byMonth = {};
  ANDONG_FESTIVALS.forEach(f => {
    if (!byMonth[f.month]) byMonth[f.month] = [];
    byMonth[f.month].push(f);
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: 'var(--bg)' }}>
      <div className="dancheong-stripe"/>
      <div style={{ padding: '20px 24px 12px' }}>
        <Eyebrow>festival timeline · 안동의 사계</Eyebrow>
        <h1 className="kr-display" style={{
          font: '900 28px/1.1 var(--font-serif)', margin: '6px 0 2px',
          letterSpacing: '-0.04em', color: 'var(--fg)',
        }}>달빛 따라, 안동의 1년</h1>
        <p style={{ font: '400 13px/1.5 var(--font-sans)', color: 'var(--fg-muted)', margin: '4px 0 0' }}>
          축제와 행사를 시간 위에 펼쳐 보세요.
        </p>
      </div>

      {/* Year ribbon */}
      <div className="scroll" style={{ overflowX: 'auto', padding: '8px 24px 4px' }}>
        <div style={{ display: 'flex', gap: 4, minWidth: 'max-content' }}>
          {MONTHS.map((m, i) => {
            const month = i + 1;
            const fests = byMonth[month] || [];
            const isCurrent = month === currentMonth;
            const has = fests.length > 0;
            return (
              <div key={m} style={{
                width: 56, padding: '8px 6px 10px', borderRadius: 12,
                background: isCurrent ? 'var(--andong-ink)' : (has ? 'var(--bg-elevated)' : 'transparent'),
                color: isCurrent ? 'var(--andong-gold)' : (has ? 'var(--fg)' : 'var(--fg-subtle)'),
                border: isCurrent ? 'none' : `1px solid ${has ? 'var(--border)' : 'transparent'}`,
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
                flex: '0 0 auto',
              }}>
                <div style={{ font: `${isCurrent ? 700 : 600} 11px/1 var(--font-sans)` }}>{m}</div>
                <div style={{ display: 'flex', gap: 2, height: 6 }}>
                  {fests.slice(0, 3).map((f, j) => (
                    <div key={j} style={{ width: 5, height: 5, borderRadius: 99, background: f.color }}/>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Festivals list */}
      <div className="scroll" style={{ flex: 1, overflowY: 'auto', padding: '12px 24px 100px' }}>
        {[5, 6, 9, 10, 11, 7, 4, 2].map(m => {
          const fests = byMonth[m] || [];
          if (!fests.length) return null;
          return (
            <div key={m} style={{ marginBottom: 18 }}>
              <div style={{
                display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 8,
                font: '700 12px/1 var(--font-sans)', color: 'var(--fg-muted)', letterSpacing: '-0.01em',
              }}>
                <span style={{ font: '900 18px/1 var(--font-serif)', color: 'var(--andong-red)' }}>{m}월</span>
                <span style={{ font: '500 11px/1 Silkscreen, monospace', letterSpacing: '0.08em' }}>{['','JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'][m]}</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {fests.map(f => <FestivalCard key={f.id} fest={f} onClick={() => onSelect && onSelect(f)}/>)}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

const FestivalCard = ({ fest, onClick }) => {
  const isLive = fest.status === 'live';
  const isPast = fest.status === 'past';
  return (
    <button onClick={onClick} className="lift"
      style={{
        textAlign: 'left', padding: 0, background: 'var(--bg-elevated)',
        border: '1px solid var(--border)', borderRadius: 16,
        cursor: 'pointer', display: 'flex', alignItems: 'stretch',
        opacity: isPast ? 0.55 : 1, overflow: 'hidden',
        boxShadow: isLive ? '0 6px 16px -8px ' + fest.color : 'var(--shadow-sm)',
      }}>
      <div style={{
        width: 6, background: fest.color,
      }}/>
      <div style={{ flex: 1, padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: 6 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          {isLive && (
            <span className="pulse-gold" style={{
              padding: '3px 8px', borderRadius: 99,
              background: 'var(--andong-gold)', color: 'var(--andong-ink)',
              font: '800 9px/1 Silkscreen, monospace', letterSpacing: '0.1em',
            }}>● LIVE NOW</span>
          )}
          {isPast && (
            <span style={{
              padding: '3px 8px', borderRadius: 99,
              background: 'rgba(0,0,0,0.06)', color: 'var(--fg-muted)',
              font: '700 9px/1 Silkscreen, monospace', letterSpacing: '0.1em',
            }}>ENDED</span>
          )}
          {fest.signature && !isLive && (
            <span style={{
              padding: '3px 8px', borderRadius: 99,
              background: 'var(--andong-red-soft)', color: 'var(--andong-red)',
              font: '700 9px/1 Silkscreen, monospace', letterSpacing: '0.1em',
            }}>★ SIGNATURE</span>
          )}
          <span style={{ font: '500 11px/1 var(--font-sans)', color: 'var(--fg-muted)', marginLeft: 'auto' }}>{fest.days}</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 28 }}>{fest.emoji}</span>
          <div style={{ flex: 1 }}>
            <div className="kr" style={{ font: '800 16px/1.2 var(--font-serif)', color: 'var(--fg)', letterSpacing: '-0.02em' }}>{fest.name}</div>
            <div className="kr" style={{ font: '500 12px/1.4 var(--font-sans)', color: 'var(--fg-muted)', marginTop: 2 }}>
              {fest.where} · {fest.blurb}
            </div>
          </div>
        </div>
      </div>
    </button>
  );
};

window.PlaceCard = PlaceCard;
window.FestivalTimeline = FestivalTimeline;
window.FestivalCard = FestivalCard;
