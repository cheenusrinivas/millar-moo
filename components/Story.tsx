'use client'

import { useFlavour } from '@/context/FlavourContext'

const facts = [
  { n: '2012', l: 'Founded in Belfast' },
  { n: '6+', l: 'Major retail partners' },
  { n: '3', l: 'Countries' },
  { n: '4', l: 'Flavours' },
]

export default function Story() {
  const { flavour: f } = useFlavour()

  return (
    <section style={{ padding: '100px 48px', background: 'rgba(0,0,0,0.3)', position: 'relative', zIndex: 1 }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'center' }}>

        {/* Left */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
            <div style={{ width: '32px', height: '1px', background: f.accent, transition: 'background 0.6s ease' }} />
            <span style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: f.accent, transition: 'color 0.6s ease' }}>
              Our Story
            </span>
          </div>

          <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 'clamp(32px, 4vw, 52px)', fontWeight: 800, letterSpacing: '-1.5px', marginBottom: '24px', lineHeight: 1.05 }}>
            From Belfast,<br />with love. 🐄
          </h2>

          <p style={{ fontSize: '16px', color: 'rgba(255,255,255,0.5)', lineHeight: 1.85, fontWeight: 300, marginBottom: '20px' }}>
            Clarke Millar had a simple idea — create a flavoured milk drink that actually tasted incredible, without any of the guilt. Starting from Dunmurry, County Antrim in 2012, he built Millar Moo from the ground up.
          </p>
          <p style={{ fontSize: '16px', color: 'rgba(255,255,255,0.5)', lineHeight: 1.85, fontWeight: 300, marginBottom: '40px' }}>
            Today, Millar Moo is stocked in SPAR, Eurospar, Iceland, Centra, Mace and even Malta — bringing a taste of Belfast to the world.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            {facts.map((s) => (
              <div key={s.l} style={{ border: '1px solid rgba(255,255,255,0.08)', borderRadius: '16px', padding: '20px' }}>
                <div style={{ fontFamily: 'Syne, sans-serif', fontSize: '28px', fontWeight: 800, color: f.accent, transition: 'color 0.6s ease' }}>{s.n}</div>
                <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.35)', marginTop: '4px', letterSpacing: '0.05em' }}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right */}
        <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '32px', padding: '60px', textAlign: 'center' }}>
          <div style={{ fontSize: '80px', marginBottom: '20px' }}>🐄</div>
          <div style={{ fontFamily: 'Syne, sans-serif', fontSize: '32px', fontWeight: 800, marginBottom: '8px' }}>Millar Moo</div>
          <div style={{ fontSize: '13px', color: 'rgba(255,255,255,0.35)' }}>Belfast, Northern Ireland<br />Est. 2012</div>
        </div>
      </div>
    </section>
  )
}