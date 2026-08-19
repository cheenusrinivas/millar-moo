'use client'

import { useFlavour } from '@/context/FlavourContext'

const stats = [
  { n: 'Fat Free', l: 'Every bottle, guaranteed' },
  { n: '2.8g', l: 'Protein per 100ml' },
  { n: '41kcal', l: 'Per 100ml' },
  { n: '100%', l: 'Recyclable glass bottles' },
]

export default function Stats() {
  const { flavour: f } = useFlavour()

  return (
    <section style={{
      padding: '48px',
      borderTop: '1px solid rgba(255,255,255,0.06)',
      borderBottom: '1px solid rgba(255,255,255,0.06)',
      display: 'flex',
      position: 'relative',
      zIndex: 1,
    }}>
      {stats.map((s, i) => (
        <div key={s.l} style={{
          flex: 1,
          padding: '0 32px',
          paddingLeft: i === 0 ? 0 : undefined,
          borderRight: i < 3 ? '1px solid rgba(255,255,255,0.06)' : 'none',
        }}>
          <div style={{
            fontFamily: 'Syne, sans-serif',
            fontSize: '32px',
            fontWeight: 800,
            color: f.accent,
            transition: 'color 0.6s ease',
            letterSpacing: '-1px',
          }}>
            {s.n}
          </div>
          <div style={{
            fontSize: '12px',
            color: 'rgba(255,255,255,0.35)',
            marginTop: '6px',
            letterSpacing: '0.03em',
          }}>
            {s.l}
          </div>
        </div>
      ))}
    </section>
  )
}
