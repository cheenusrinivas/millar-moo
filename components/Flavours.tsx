'use client'

import { useState } from 'react'

const flavours = [
  {
    name: 'Chocolate',
    tagline: 'Rich. Smooth. Irresistible.',
    description: 'Our classic chocolate milk drink — sumptuously smooth and choc full of flavour. A customer favourite since day one.',
    color: '#6B3A2A',
    light: '#FDF6F3',
    border: '#E8C9BB',
    cal: '41kcal per 100ml',
    protein: '2.8g protein per 100ml',
  },
  {
    name: 'Strawberry',
    tagline: 'Sweet. Fruity. Refreshing.',
    description: 'Berry special and packed with fruity flavour unlike any other. A taste that brings smiles to faces of all ages.',
    color: '#C0392B',
    light: '#FDF3F3',
    border: '#F5C6C6',
    cal: '41kcal per 100ml',
    protein: '2.8g protein per 100ml',
  },
  {
    name: 'Banana',
    tagline: 'Creamy. Tropical. Addictive.',
    description: "Pretty 'apeeling' — we've put our Belfast spin on an old school classic. Go bananas and grab one yourself.",
    color: '#B7791F',
    light: '#FEFBF0',
    border: '#F5DFA0',
    cal: '41kcal per 100ml',
    protein: '2.8g protein per 100ml',
  },
  {
    name: 'Cookies & Cream',
    tagline: 'Indulgent. Bold. Unmissable.',
    description: 'A deliciously smooth blend of fresh milk and classic cookie crumbles. Our most popular flavour — and for good reason.',
    color: '#2D2D2D',
    light: '#F8F8F8',
    border: '#D0D0D0',
    cal: '41kcal per 100ml',
    protein: '2.8g protein per 100ml',
  },
]

export default function Flavours() {
  const [active, setActive] = useState(0)
  const f = flavours[active]

  return (
    <section id="flavours" style={{ padding: '120px 40px', background: '#fff' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
          <div style={{ width: '32px', height: '1px', background: 'var(--color-accent)' }} />
          <span style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--color-accent)' }}>
            Four Flavours
          </span>
        </div>
        <h2 style={{ fontFamily: 'Cormorant, serif', fontSize: 'clamp(36px, 5vw, 60px)', fontWeight: 600, color: 'var(--color-primary)', marginBottom: '64px', letterSpacing: '-1px' }}>
          Pick your favourite moo.
        </h2>

        {/* Tabs */}
        <div style={{ display: 'flex', gap: '4px', marginBottom: '48px', borderBottom: '1px solid var(--color-border)', paddingBottom: '0' }}>
          {flavours.map((fl, i) => (
            <button
              key={fl.name}
              onClick={() => setActive(i)}
              style={{
                background: 'none', border: 'none', cursor: 'pointer',
                padding: '12px 24px', fontSize: '13px', fontWeight: 600,
                letterSpacing: '0.05em', textTransform: 'uppercase',
                color: active === i ? fl.color : 'var(--color-muted-foreground)',
                borderBottom: active === i ? `2px solid ${fl.color}` : '2px solid transparent',
                marginBottom: '-1px', transition: 'all 0.2s',
              }}
            >
              {fl.name}
            </button>
          ))}
        </div>

        {/* Content */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '64px', alignItems: 'center' }}>

          {/* Left */}
          <div>
            <div style={{ display: 'inline-block', background: f.light, border: `1px solid ${f.border}`, color: f.color, fontSize: '11px', fontWeight: 700, padding: '6px 14px', borderRadius: '2px', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '24px' }}>
              {f.tagline}
            </div>
            <h3 style={{ fontFamily: 'Cormorant, serif', fontSize: '48px', fontWeight: 600, color: 'var(--color-primary)', marginBottom: '20px', letterSpacing: '-1px' }}>
              {f.name}
            </h3>
            <p style={{ fontSize: '16px', color: 'var(--color-muted-foreground)', lineHeight: 1.8, marginBottom: '32px', maxWidth: '400px' }}>
              {f.description}
            </p>

            {/* Nutrition */}
            <div style={{ display: 'flex', gap: '24px', marginBottom: '40px' }}>
              {[
                { label: 'Calories', value: f.cal },
                { label: 'Protein', value: f.protein },
                { label: 'Fat', value: 'Less than 0.5g' },
              ].map((n) => (
                <div key={n.label} style={{ borderLeft: `2px solid ${f.color}`, paddingLeft: '12px' }}>
                  <div style={{ fontSize: '11px', color: 'var(--color-muted-foreground)', letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: '2px' }}>{n.label}</div>
                  <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--color-primary)' }}>{n.value}</div>
                </div>
              ))}
            </div>

            <button style={{
              background: f.color, color: '#fff',
              padding: '14px 32px', fontSize: '12px', fontWeight: 600,
              letterSpacing: '0.1em', textTransform: 'uppercase',
              border: 'none', borderRadius: '2px', cursor: 'pointer',
              transition: 'opacity 0.2s',
            }}
              onMouseEnter={e => (e.currentTarget.style.opacity = '0.85')}
              onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
            >
              Find in a store
            </button>
          </div>

          {/* Right — bottle visual */}
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
            <div style={{
              width: '220px', height: '380px',
              background: f.light,
              border: `1px solid ${f.border}`,
              borderRadius: '110px 110px 40px 40px',
              display: 'flex', flexDirection: 'column',
              alignItems: 'center', justifyContent: 'center', gap: '16px',
              position: 'relative', overflow: 'hidden',
              transition: 'all 0.4s ease',
            }}>
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '8px', background: f.color, borderRadius: '110px 110px 0 0' }} />
              <div style={{ fontFamily: 'Cormorant, serif', fontSize: '48px', fontWeight: 700, color: f.color, lineHeight: 1 }}>M</div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '11px', fontWeight: 700, color: f.color, letterSpacing: '0.2em', textTransform: 'uppercase' }}>Millar Moo</div>
                <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--color-primary)', marginTop: '4px' }}>{f.name}</div>
                <div style={{ fontSize: '10px', color: 'var(--color-muted-foreground)', marginTop: '2px' }}>500ml</div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', alignItems: 'center' }}>
                {['Fat Free', 'High Protein', 'Gluten Free'].map((badge) => (
                  <div key={badge} style={{ background: f.color, color: '#fff', fontSize: '9px', fontWeight: 700, padding: '3px 10px', borderRadius: '2px', letterSpacing: '0.1em' }}>
                    {badge}
                  </div>
                ))}
              </div>
              <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '60px', background: f.color, opacity: 0.08 }} />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}