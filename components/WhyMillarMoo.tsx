'use client'

import { useFlavour } from '@/context/FlavourContext'

const cards = [
  { icon: '🥛', title: 'Fat Free', desc: 'Less than 0.5g of fat per 100ml. All the flavour, none of the guilt.' },
  { icon: '💪', title: 'High Protein', desc: '2.8g protein per 100ml — same as regular milk, without the fat.' },
  { icon: '🌾', title: 'Gluten Free', desc: 'Safe for the whole family, including those with gluten sensitivities.' },
  { icon: '♻️', title: 'Recyclable Glass', desc: '100% recyclable glass bottles. Better for you, better for the planet.' },
]

export default function WhyMillarMoo() {
  const { flavour: f } = useFlavour()

  return (
    <section id="about" style={{ padding: '100px 48px', position: 'relative', zIndex: 1 }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
          <div style={{ width: '32px', height: '1px', background: f.accent, transition: 'background 0.6s ease' }} />
          <span style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: f.accent, transition: 'color 0.6s ease' }}>
            Why Millar Moo
          </span>
        </div>

        <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 'clamp(36px, 4vw, 56px)', fontWeight: 800, letterSpacing: '-2px', marginBottom: '64px', lineHeight: 1 }}>
          Guilt-free never<br />tasted this good.
        </h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '12px' }}>
          {cards.map((c) => (
            <div
              key={c.title}
              style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '20px', padding: '28px 24px', transition: 'border-color 0.2s' }}
              onMouseEnter={e => (e.currentTarget.style.borderColor = `${f.accent}40`)}
              onMouseLeave={e => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)')}
            >
              <div style={{ fontSize: '32px', marginBottom: '14px' }}>{c.icon}</div>
              <div style={{ fontFamily: 'Syne, sans-serif', fontSize: '18px', fontWeight: 700, marginBottom: '8px' }}>{c.title}</div>
              <div style={{ fontSize: '13px', color: 'rgba(255,255,255,0.45)', lineHeight: 1.7 }}>{c.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}