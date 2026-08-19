'use client'

import { useFlavour } from '@/context/FlavourContext'
import StoreMarquee from '@/components/StoreMarquee'

const stores = [
  { icon: '🛒', name: 'SPAR & Eurospar', sub: 'NI & Ireland' },
  { icon: '❄️', name: 'Iceland', sub: 'NI & Republic of Ireland' },
  { icon: '🏪', name: 'Centra & Mace', sub: 'Ireland' },
  { icon: '🌍', name: 'Malta', sub: 'International' },
]

export default function WhereToBuy() {
  const { flavour: f } = useFlavour()

  return (
    <section id="where-to-buy" style={{ padding: '100px 48px', position: 'relative', zIndex: 1 }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
          <div style={{ width: '32px', height: '1px', background: f.accent, transition: 'background 0.6s ease' }} />
          <span style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: f.accent, transition: 'color 0.6s ease' }}>
            Where to Buy
          </span>
        </div>

        <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 'clamp(36px, 4vw, 56px)', fontWeight: 800, letterSpacing: '-2px', marginBottom: '8px', lineHeight: 1 }}>
          Find your nearest Moo.
        </h2>
        <p style={{ fontSize: '16px', color: 'rgba(255,255,255,0.4)', fontWeight: 300, marginBottom: '48px' }}>
          Available across Northern Ireland, Ireland, Great Britain and Malta.
        </p>

{/* Store grid */}
<StoreMarquee />
<div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px', marginBottom: '80px' }}>          {stores.map((s) => (
            <div
              key={s.name}
              style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '20px', padding: '28px', textAlign: 'center', cursor: 'pointer', transition: 'all 0.2s' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = `${f.accent}40`; e.currentTarget.style.transform = 'translateY(-4px)' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'; e.currentTarget.style.transform = 'translateY(0)' }}
            >
              <div style={{ fontSize: '32px', marginBottom: '12px' }}>{s.icon}</div>
              <div style={{ fontFamily: 'Syne, sans-serif', fontSize: '15px', fontWeight: 700, marginBottom: '4px' }}>{s.name}</div>
              <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.35)' }}>{s.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}