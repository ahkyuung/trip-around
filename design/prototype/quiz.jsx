// Trip Around — Onboarding quiz + traveler-type result

const Quiz = ({ onDone, style = 'cards' }) => {
  // style: 'cards' | 'minimal' | 'storyboard'
  const [step, setStep] = React.useState(0);
  const [scores, setScores] = React.useState({ MZ: 0, FAMILY: 0, HISTORY: 0 });
  const [done, setDone] = React.useState(false);

  const total = QUIZ.length;
  const q = QUIZ[step];

  const choose = (opt) => {
    const next = { ...scores };
    Object.keys(opt.score).forEach(k => next[k] += opt.score[k]);
    setScores(next);
    setTimeout(() => {
      if (step + 1 < total) setStep(step + 1);
      else setDone(true);
    }, 220);
  };

  if (done) {
    const winner = Object.entries(scores).sort((a, b) => b[1] - a[1])[0][0];
    return <QuizResult type={winner} onDone={() => onDone(winner)} />;
  }

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column',
      background: 'var(--bg)', position: 'relative' }}>
      <div className="dancheong-stripe"/>
      {/* progress */}
      <div style={{ padding: '20px 24px 0' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
          <Eyebrow>quiz · 안동 여행자 유형</Eyebrow>
          <span style={{ font: '500 12px/1 var(--font-sans)', color: 'var(--fg-muted)' }}>
            {step + 1} / {total}
          </span>
        </div>
        <div style={{ height: 4, background: 'rgba(0,0,0,0.06)', borderRadius: 99, overflow: 'hidden' }}>
          <div style={{
            width: `${((step + 1) / total) * 100}%`, height: '100%',
            background: 'var(--andong-red)', borderRadius: 99,
            transition: 'width .35s cubic-bezier(0.16,1,0.3,1)',
          }}/>
        </div>
      </div>

      <div className="fade-up" key={step} style={{
        flex: 1, padding: '32px 24px 24px', display: 'flex', flexDirection: 'column',
      }}>
        <h1 className="kr-display" style={{
          font: '800 28px/1.3 var(--font-serif)', margin: 0, color: 'var(--fg)',
          letterSpacing: '-0.03em',
        }}>{q.q}</h1>
        <p style={{ font: '400 13px/1.5 var(--font-sans)', color: 'var(--fg-muted)', margin: '8px 0 24px' }}>
          가장 가까운 답을 골라주세요.
        </p>

        {style === 'cards' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {q.options.map((o, i) => (
              <button key={i} onClick={() => choose(o)}
                className="lift"
                style={{
                  textAlign: 'left', padding: '16px 18px',
                  background: 'var(--bg-elevated)',
                  border: '1px solid var(--border)', borderRadius: 14,
                  font: '600 15px/1.4 var(--font-sans)', color: 'var(--fg)',
                  cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 14,
                  boxShadow: '0 1px 0 rgba(0,0,0,0.02)',
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--andong-red)'; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; }}>
                <span style={{
                  width: 28, height: 28, borderRadius: 99,
                  background: 'var(--andong-paper-deep)', color: 'var(--andong-red)',
                  fontFamily: 'Silkscreen, monospace', fontSize: 13, fontWeight: 700,
                  display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                  flex: '0 0 auto',
                }}>{String.fromCharCode(65 + i)}</span>
                <span className="kr">{o.txt}</span>
              </button>
            ))}
          </div>
        )}

        {style === 'minimal' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
            {q.options.map((o, i) => (
              <button key={i} onClick={() => choose(o)}
                style={{
                  textAlign: 'left', padding: '18px 0',
                  background: 'transparent', border: 'none',
                  borderBottom: '1px solid var(--border)',
                  font: '500 17px/1.4 var(--font-serif)', color: 'var(--fg)',
                  cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  letterSpacing: '-0.02em',
                }}
                onMouseEnter={e => { e.currentTarget.style.color = 'var(--andong-red)'; }}
                onMouseLeave={e => { e.currentTarget.style.color = 'var(--fg)'; }}>
                <span className="kr">{o.txt}</span>
                <Ico d={I.arr} size={18}/>
              </button>
            ))}
          </div>
        )}

        {style === 'storyboard' && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            {q.options.map((o, i) => {
              const colors = ['var(--andong-red-soft)', 'var(--andong-sage-soft)', 'var(--andong-indigo-soft)', 'var(--andong-gold-soft)'];
              const inks = ['var(--andong-red)', 'var(--andong-sage)', 'var(--andong-indigo)', 'var(--andong-gold)'];
              return (
                <button key={i} onClick={() => choose(o)} className="lift"
                  style={{
                    aspectRatio: '1 / 1.05', padding: 14,
                    background: colors[i], border: `1.5px solid ${inks[i]}`, borderRadius: 18,
                    cursor: 'pointer', display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
                    color: inks[i], textAlign: 'left',
                  }}>
                  <div style={{ fontFamily: 'Silkscreen', fontSize: 11, opacity: 0.7 }}>{String.fromCharCode(65 + i)}</div>
                  <div className="kr" style={{ font: '700 15px/1.3 var(--font-serif)', letterSpacing: '-0.02em' }}>{o.txt}</div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

const QuizResult = ({ type, onDone }) => {
  const t = TRAVELER_TYPES[type];
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column',
      background: t.soft, position: 'relative', overflow: 'hidden' }}>
      <div className="dancheong-stripe"/>
      {/* big seal */}
      <div className="fade-up" style={{ flex: 1, padding: '36px 24px 24px', display: 'flex', flexDirection: 'column' }}>
        <Eyebrow>your traveler type · 결과</Eyebrow>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 14, marginTop: 8 }}>
          <h1 className="kr-display" style={{
            font: `900 56px/1 var(--font-serif)`, margin: 0, color: t.color,
            letterSpacing: '-0.04em',
          }}>{t.name}</h1>
          <span style={{ fontSize: 32 }}>{t.icon}</span>
        </div>
        <div style={{
          font: '700 18px/1 var(--font-sans)', color: 'var(--fg)', marginTop: 6,
        }}>· {t.label}</div>

        <p className="kr" style={{
          font: '500 16px/1.6 var(--font-serif)', color: 'var(--fg)',
          marginTop: 24, letterSpacing: '-0.02em',
        }}>{t.longDesc}</p>

        <div style={{ marginTop: 20 }}>
          <Eyebrow color="var(--fg-muted)">recommended for you</Eyebrow>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 10 }}>
            {t.keywords.map(k => (
              <span key={k} style={{
                padding: '6px 12px', borderRadius: 9999,
                background: 'rgba(255,255,255,0.7)', color: t.color,
                font: '600 12px/1 var(--font-sans)', border: `1px solid ${t.color}30`,
              }}># {k}</span>
            ))}
          </div>
        </div>

        {/* Stamp graphic */}
        <div style={{
          position: 'absolute', right: -24, bottom: 96, opacity: 0.95,
          transform: 'rotate(-8deg)',
        }}>
          <div style={{
            width: 112, height: 112, borderRadius: 8,
            background: 'var(--andong-stamp)',
            color: '#FFFCF5',
            display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column',
            boxShadow: '0 6px 20px rgba(176,50,45,0.4)',
            border: '4px double rgba(255,252,245,0.4)',
          }}>
            <div style={{ font: '900 36px/1 var(--font-serif)' }}>安東</div>
            <div style={{ font: '700 9px/1 Silkscreen, monospace', letterSpacing: '0.15em', marginTop: 4 }}>VERIFIED</div>
          </div>
        </div>

        <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: 10 }}>
          <button onClick={onDone}
            className="lift"
            style={{
              height: 52, borderRadius: 14, border: 'none',
              background: t.color, color: '#fff',
              font: '700 15px/1 var(--font-sans)', cursor: 'pointer',
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8,
              boxShadow: '0 6px 16px -6px ' + t.color,
            }}>
            지도에서 안동 둘러보기 <Ico d={I.arr} size={18}/>
          </button>
          <button style={{
            height: 44, borderRadius: 14, border: '1px solid var(--border)',
            background: 'rgba(255,255,255,0.6)', color: 'var(--fg)',
            font: '600 13px/1 var(--font-sans)', cursor: 'pointer',
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8,
          }}>
            <Ico d={I.share} size={14}/> 결과 공유하기
          </button>
        </div>
      </div>
    </div>
  );
};

window.Quiz = Quiz;
window.QuizResult = QuizResult;
