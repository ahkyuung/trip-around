// Trip Around — Mobile shell: home/map/bottom-nav, top header, filters

const HomeShell = ({ tweaks, type, setType, onPlace, on3D, festivalPulse }) => {
  const [filter, setFilter] = React.useState('all');
  const [search, setSearch] = React.useState('');

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: 'var(--bg)', position: 'relative' }}>
      {/* Top header — translucent */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, zIndex: 10,
        padding: '12px 16px 12px',
        background: 'linear-gradient(to bottom, rgba(244,236,220,0.95) 60%, rgba(244,236,220,0))',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
            <span style={{ font: '900 22px/1 var(--font-serif)', color: 'var(--andong-red)', letterSpacing: '-0.04em' }}>安東</span>
            <span style={{ font: '700 13px/1 Silkscreen, monospace', color: 'var(--fg)', letterSpacing: '0.06em' }}>TRIP AROUND</span>
          </div>
          <div style={{ marginLeft: 'auto', display: 'flex', gap: 6 }}>
            <button style={iconBtn}><Ico d={I.bell} size={16}/></button>
            <button style={iconBtn}><Ico d={I.user} size={16}/></button>
          </div>
        </div>

        {/* Search */}
        <div style={{ marginTop: 10, position: 'relative' }}>
          <span style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'var(--fg-subtle)' }}>
            <Ico d={I.search} size={16}/>
          </span>
          <input value={search} onChange={e => setSearch(e.target.value)}
            placeholder="안동 어디로 갈까요?"
            style={{
              width: '100%', height: 42, padding: '0 14px 0 40px',
              borderRadius: 12, border: '1px solid var(--border)',
              background: 'rgba(255,252,245,0.9)', backdropFilter: 'blur(10px)',
              font: '500 14px/1 var(--font-sans)', color: 'var(--fg)', outline: 'none',
              boxSizing: 'border-box',
            }}/>
        </div>

        {/* Traveler type chips */}
        <div style={{ marginTop: 10, display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ font: '500 11px/1 var(--font-sans)', color: 'var(--fg-muted)', flex: '0 0 auto' }}>나의 유형</span>
          {Object.values(TRAVELER_TYPES).map(t => (
            <button key={t.id} onClick={() => setType(type === t.id ? null : t.id)}
              style={{
                padding: '5px 10px', borderRadius: 99, border: 'none',
                background: type === t.id ? t.color : 'rgba(255,252,245,0.85)',
                color: type === t.id ? '#fff' : 'var(--fg-muted)',
                font: '700 11px/1 var(--font-sans)', cursor: 'pointer',
                display: 'inline-flex', alignItems: 'center', gap: 4,
                border: type === t.id ? 'none' : '1px solid var(--border)',
              }}>
              <span style={{ fontSize: 11 }}>{t.icon}</span>{t.name}
            </button>
          ))}
        </div>
      </div>

      {/* Map */}
      <div style={{ flex: 1, position: 'relative' }}>
        <AndongMap
          style={tweaks.mapStyle}
          activeFilter={filter}
          activeType={type}
          places={ANDONG_PLACES}
          onPin={onPlace}
          festivalPulse={festivalPulse}
        />
      </div>

      {/* Filter row — floating above bottom nav */}
      <div className="scroll" style={{
        position: 'absolute', left: 0, right: 0, bottom: 88, padding: '0 16px',
        overflowX: 'auto', display: 'flex', gap: 6,
      }}>
        <Pill active={filter === 'all'} onClick={() => setFilter('all')}>전체</Pill>
        <Pill active={filter === 'spot'} onClick={() => setFilter('spot')}
          color={CAT_META.spot.color} icon={<Ico d={CAT_META.spot.icon} size={12}/>}>관광지</Pill>
        <Pill active={filter === 'food'} onClick={() => setFilter('food')}
          color={CAT_META.food.color} icon={<Ico d={CAT_META.food.icon} size={12}/>}>맛집</Pill>
        <Pill active={filter === 'experience'} onClick={() => setFilter('experience')}
          color={CAT_META.experience.color} icon={<Ico d={CAT_META.experience.icon} size={12}/>}>체험</Pill>
        <Pill active={filter === 'history'} onClick={() => setFilter('history')}
          color={CAT_META.history.color} icon={<Ico d={CAT_META.history.icon} size={12}/>}>유적</Pill>
        <Pill active={filter === 'stay'} onClick={() => setFilter('stay')}
          color={CAT_META.stay.color} icon={<Ico d={CAT_META.stay.icon} size={12}/>}>숙박</Pill>
      </div>
    </div>
  );
};

const iconBtn = {
  width: 36, height: 36, borderRadius: 12,
  background: 'rgba(255,252,245,0.9)', border: '1px solid var(--border)',
  color: 'var(--fg)', cursor: 'pointer',
  display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
};

// Bottom nav
const BottomNav = ({ tab, setTab }) => {
  const tabs = [
    { id: 'home',     label: '지도',   icon: I.map },
    { id: 'festival', label: '축제',   icon: I.cal },
    { id: 'plan',     label: '일정',   icon: I.list },
    { id: 'me',       label: '마이',   icon: I.user },
  ];
  return (
    <div className="glass-nav" style={{
      position: 'absolute', left: 0, right: 0, bottom: 0,
      padding: '8px 12px 26px', display: 'flex', gap: 4, zIndex: 20,
    }}>
      {tabs.map(t => {
        const active = tab === t.id;
        return (
          <button key={t.id} onClick={() => setTab(t.id)} style={{
            flex: 1, padding: '8px 4px', borderRadius: 12,
            background: 'transparent', border: 'none', cursor: 'pointer',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
            color: active ? 'var(--andong-red)' : 'var(--fg-muted)',
            transition: 'color .15s',
          }}>
            <Ico d={t.icon} size={20} stroke={active ? 2.4 : 1.8}/>
            <span style={{ font: `${active ? 700 : 500} 10px/1 var(--font-sans)` }}>{t.label}</span>
          </button>
        );
      })}
    </div>
  );
};

// MyPage stub
const MyPage = ({ type, onResetType }) => {
  const t = TRAVELER_TYPES[type];
  return (
    <div style={{ height: '100%', overflow: 'auto', background: 'var(--bg)' }}>
      <div className="dancheong-stripe"/>
      <div style={{ padding: '24px 24px 100px' }}>
        <Eyebrow>my page · 마이</Eyebrow>
        <h1 className="kr-display" style={{ font: '900 26px/1.1 var(--font-serif)', margin: '6px 0 18px', letterSpacing: '-0.04em' }}>
          나의 여행
        </h1>

        {/* User tile */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: 16,
          background: 'var(--bg-elevated)', border: '1px solid var(--border)', borderRadius: 16, marginBottom: 18 }}>
          <div style={{ width: 48, height: 48, borderRadius: 99,
            background: 'var(--andong-red)', color: '#fff',
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            font: '900 18px/1 var(--font-serif)' }}>여</div>
          <div style={{ flex: 1 }}>
            <div className="kr" style={{ font: '700 15px/1.2 var(--font-serif)' }}>여행자님</div>
            <div style={{ font: '500 11px/1 var(--font-sans)', color: 'var(--fg-muted)', marginTop: 4 }}>
              비회원 · <span style={{ color: 'var(--andong-red)' }}>로그인</span>
            </div>
          </div>
        </div>

        {/* Type card */}
        <div style={{ padding: 16, borderRadius: 16, background: t.soft, marginBottom: 18,
          border: `1px solid ${t.color}30` }}>
          <Eyebrow color={t.color}>your type</Eyebrow>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 6 }}>
            <span style={{ fontSize: 28 }}>{t.icon}</span>
            <div style={{ flex: 1 }}>
              <div style={{ font: '900 20px/1 var(--font-serif)', color: t.color, letterSpacing: '-0.02em' }}>{t.name}</div>
              <div style={{ font: '600 12px/1 var(--font-sans)', color: 'var(--fg)', marginTop: 4 }}>{t.label}</div>
            </div>
            <button onClick={onResetType} style={{
              padding: '6px 10px', borderRadius: 99, border: `1px solid ${t.color}`,
              background: 'rgba(255,255,255,0.7)', color: t.color,
              font: '600 11px/1 var(--font-sans)', cursor: 'pointer',
            }}>다시 진단</button>
          </div>
        </div>

        {[
          { ico: I.bookmark, label: '저장한 일정', sub: '2개' },
          { ico: I.heart,    label: '찜한 장소', sub: '7곳' },
          { ico: I.star,     label: '내 리뷰', sub: '3개' },
          { ico: I.setting,  label: '설정', sub: '' },
        ].map((row, i) => (
          <div key={i} style={{ padding: '14px 4px', borderBottom: '1px solid var(--border)',
            display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer' }}>
            <span style={{ color: 'var(--fg-muted)' }}><Ico d={row.ico} size={18}/></span>
            <span style={{ font: '600 14px/1 var(--font-sans)', color: 'var(--fg)' }}>{row.label}</span>
            <span style={{ marginLeft: 'auto', font: '500 12px/1 var(--font-sans)', color: 'var(--fg-muted)' }}>{row.sub}</span>
            <Ico d={I.arr} size={14}/>
          </div>
        ))}
      </div>
    </div>
  );
};

window.HomeShell = HomeShell;
window.BottomNav = BottomNav;
window.MyPage = MyPage;
