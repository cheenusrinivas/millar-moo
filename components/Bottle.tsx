'use client'

import { useFlavour } from '@/context/FlavourContext'

export default function Bottle() {
  const { flavour: f } = useFlavour()

  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '40px 0' }}>
      <div style={{
        width: '160px',
        background: f.card,
        borderRadius: '80px 80px 24px 24px',
        border: `1px solid ${f.accent}22`,
        overflow: 'hidden',
        transition: 'all 0.6s ease',
        boxShadow: `0 32px 80px ${f.accent}22`,
      }}>
        {/* Cap */}
        <div style={{ background: f.accent, padding: '12px 0', textAlign: 'center', transition: 'background 0.6s ease' }}>
          <div style={{ fontSize: '9px', fontWeight: 800, letterSpacing: '0.2em', color: '#111', textTransform: 'uppercase' }}>Millar Moo</div>
        </div>

        {/* Brand */}
        <div style={{ background: `${f.accent}15`, padding: '20px 16px', textAlign: 'center', borderBottom: `1px solid ${f.accent}22` }}>
          <div style={{ fontSize: '32px', marginBottom: '6px' }}>{f.icon}</div>
          <div style={{ fontFamily: 'Syne, serif', fontSize: '18px', fontWeight: 800, color: f.accent, letterSpacing: '-0.5px', transition: 'color 0.6s ease' }}>
            {f.name}
          </div>
          <div style={{ fontSize: '9px', color: 'rgba(255,255,255,0.4)', marginTop: '2px', letterSpacing: '0.1em' }}>
            FLAVOURED MILK DRINK
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '4px', marginTop: '10px', flexWrap: 'wrap' }}>
            {['Fat Free', 'High Protein', 'Gluten Free'].map((b) => (
              <div key={b} style={{ background: f.accent, color: '#111', fontSize: '7px', fontWeight: 800, padding: '2px 6px', borderRadius: '2px', letterSpacing: '0.06em', transition: 'background 0.6s ease' }}>
                {b}
              </div>
            ))}
          </div>
        </div>

        {/* Nutrition */}
        <div style={{ padding: '14px 16px' }}>
          <div style={{ fontSize: '8px', fontWeight: 700, letterSpacing: '0.15em', color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', marginBottom: '10px' }}>
            Nutritional Info
          </div>
          {[
            ['Energy', f.nutrition.cal],
            ['Protein', f.nutrition.protein],
            ['Fat', f.nutrition.fat],
            ['Carbs', f.nutrition.carbs],
            ['Sugar', f.nutrition.sugar],
          ].map(([label, val]) => (
            <div key={label} style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
              <span style={{ fontSize: '9px', color: 'rgba(255,255,255,0.4)' }}>{label}</span>
              <span style={{ fontSize: '9px', fontWeight: 700, color: 'rgba(255,255,255,0.7)' }}>{val}</span>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div style={{ padding: '12px 16px', textAlign: 'center', borderTop: `1px solid ${f.accent}22` }}>
          <div style={{ fontSize: '8px', color: 'rgba(255,255,255,0.25)', letterSpacing: '0.08em' }}>
            500ml · Belfast, NI
          </div>
        </div>
      </div>
    </div>
  )
}