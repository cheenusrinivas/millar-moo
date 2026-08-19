'use client'

import { useFlavour } from '@/context/FlavourContext'
import Bottle from './Bottle'

export default function Hero() {
  const { flavour: f } = useFlavour()

  return (
    <section style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', padding: '80px 48px 60px', position: 'relative', zIndex: 1, minHeight: '80vh', alignItems: 'center' }}>

      {/* Blobs */}
      <div style={{ position: 'absolute', width: '400px', height: '400px', top: '-100px', right: '0', background: f.blob1, borderRadius: '50%', filter: 'blur(100px)', opacity: 0.3, transition: 'background 0.8s ease', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', width: '250px', height: '250px', bottom: '0', left: '30%', background: f.blob2, borderRadius: '50%', filter: 'blur(80px)', opacity: 0.25, transition: 'background 0.8s ease', pointerEvents: 'none' }} />

      {/* Left */}
      <div style={{ position: 'relative', zIndex: 2 }}>
        <div style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ width: '24px', height: '1px', background: f.accent, transition: 'background 0.6s ease' }} />
          Belfast, Northern Ireland · Est. 2012
        </div>

        <h1 style={{ fontFamily: 'Syne, sans-serif', fontSize: 'clamp(48px, 6vw, 80px)', fontWeight: 800, lineHeight: 0.92, letterSpacing: '-3px', marginBottom: '24px' }}>
          Milk that<br />
          <span style={{ color: f.accent, fontStyle: 'italic', transition: 'color 0.6s ease' }}>tastes like</span><br />
          a treat.
        </h1>

        <p style={{ fontSize: '16px', color: 'rgba(255,255,255,0.5)', lineHeight: 1.8, fontWeight: 300, maxWidth: '380px', marginBottom: '32px' }}>
          Fat free. High protein. Gluten free. Four flavours so good, you'll forget they're actually good for you.
        </p>

        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '40px' }}>
          {['✓ Fat Free', '✓ High Protein', '✓ Gluten Free', '✓ Recyclable Glass'].map((b) => (
            <div key={b} style={{ fontSize: '11px', fontWeight: 600, padding: '7px 16px', borderRadius: '100px', border: '1px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.6)' }}>{b}</div>
          ))}
        </div>

        <div style={{ display: 'flex', gap: '12px' }}>
          <button
            style={{ background: f.accent, color: '#111', border: 'none', borderRadius: '100px', padding: '16px 32px', fontSize: '13px', fontWeight: 700, cursor: 'pointer', letterSpacing: '0.06em', transition: 'all 0.3s ease' }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = `0 12px 32px ${f.accent}44` }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none' }}
          >
            Find a Store →
          </button>
          <button
            style={{ background: 'transparent', color: '#fff', border: '1px solid rgba(255,255,255,0.12)', borderRadius: '100px', padding: '16px 32px', fontSize: '13px', fontWeight: 600, cursor: 'pointer', transition: 'border-color 0.2s' }}
            onMouseEnter={e => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.4)')}
            onMouseLeave={e => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)')}
          >
            Our Story
          </button>
        </div>
      </div>

      {/* Right — Bottle */}
      <div style={{ position: 'relative', zIndex: 2 }}>
        <Bottle />
      </div>
    </section>
  )
}