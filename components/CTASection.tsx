'use client'

import { useFlavour } from '@/context/FlavourContext'

export default function CTASection() {
  const { flavour: f } = useFlavour()

  return (
    <section style={{
        padding: '40px 48px',
      background: `${f.accent}12`,
      borderTop: `1px solid ${f.accent}20`,
      textAlign: 'center',
      position: 'relative',
      zIndex: 1,
      transition: 'background 0.6s ease, border-color 0.6s ease',
    }}>
      <div style={{ maxWidth: '560px', margin: '0 auto' }}>
        <div style={{ fontSize: '40px', marginBottom: '24px' }}>🐄</div>

        <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 'clamp(24px, 3vw, 40px)', fontWeight: 800, letterSpacing: '-2px', marginBottom: '16px', lineHeight: 1 }}>
          Ready to get mooing?
        </h2>

        <p style={{ fontSize: '17px', color: 'rgba(255,255,255,0.5)', fontWeight: 300, lineHeight: 1.8, marginBottom: '40px' }}>
          Join thousands of happy customers across the UK and Ireland who've made Millar Moo part of their daily routine.
        </p>

        <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
          <button
            style={{ background: f.accent, color: '#111', border: 'none', borderRadius: '100px', padding: '18px 40px', fontSize: '14px', fontWeight: 700, cursor: 'pointer', letterSpacing: '0.06em', transition: 'all 0.3s ease' }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = `0 12px 32px ${f.accent}44` }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none' }}
          >
            Find a Store →
          </button>
          <button
            style={{ background: 'transparent', color: '#fff', border: '1px solid rgba(255,255,255,0.15)', borderRadius: '100px', padding: '18px 40px', fontSize: '14px', fontWeight: 600, cursor: 'pointer', transition: 'border-color 0.2s' }}
            onMouseEnter={e => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.4)')}
            onMouseLeave={e => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)')}
          >
            Get in Touch
          </button>
        </div>
      </div>
    </section>
  )
}