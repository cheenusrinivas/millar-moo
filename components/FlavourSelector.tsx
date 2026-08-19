'use client'

import { useFlavour, flavours } from '@/context/FlavourContext'

export default function FlavourSelector() {
  const { active, setActive, flavour: f } = useFlavour()

  return (
    <section id="flavours" style={{ padding: '0 48px 80px', position: 'relative', zIndex: 1 }}>
      <div style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.25)', marginBottom: '16px' }}>
        Choose your flavour
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '10px' }}>
        {flavours.map((fl, i) => (
          <div
            key={fl.name}
            onClick={() => setActive(i)}
            style={{
              padding: '22px 18px', borderRadius: '20px', cursor: 'pointer',
              transition: 'all 0.3s ease',
              border: `1px solid ${active === i ? `${fl.accent}40` : 'rgba(255,255,255,0.06)'}`,
              background: active === i ? fl.card : 'rgba(255,255,255,0.02)',
            }}
            onMouseEnter={e => { if (active !== i) e.currentTarget.style.background = 'rgba(255,255,255,0.04)' }}
            onMouseLeave={e => { if (active !== i) e.currentTarget.style.background = 'rgba(255,255,255,0.02)' }}
          >
            <div style={{ fontSize: '32px', marginBottom: '10px' }}>{fl.icon}</div>
            <div style={{ fontFamily: 'Syne, sans-serif', fontSize: '16px', fontWeight: 700, marginBottom: '4px' }}>{fl.name}</div>
            <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.35)', lineHeight: 1.5, marginBottom: active === i ? '12px' : '0' }}>
              {fl.tagline}
            </div>
            {active === i && (
              <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: fl.accent, transition: 'background 0.6s ease' }} />
            )}
          </div>
        ))}
      </div>
    </section>
  )
}