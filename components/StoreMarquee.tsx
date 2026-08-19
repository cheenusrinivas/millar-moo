'use client'

import { useFlavour } from '@/context/FlavourContext'

const stores = [
  { name: 'SPAR', color: '#E8394D' },
  { name: 'Eurospar', color: '#00853F' },
  { name: 'Iceland', color: '#003D8F' },
  { name: 'Centra', color: '#E31837' },
  { name: 'Mace', color: '#009E49' },
  { name: 'Poundland', color: '#7B2D8B' },
  { name: 'Henderson Group', color: '#222' },
  { name: 'SuperValu', color: '#D71920' },
]

export default function StoreMarquee() {
  const { flavour: f } = useFlavour()

  return (
    <div style={{
      borderTop: '1px solid rgba(255,255,255,0.06)',
      borderBottom: '1px solid rgba(255,255,255,0.06)',
      padding: '20px 0',
      overflow: 'hidden',
      position: 'relative',
      zIndex: 1,
    }}>
      <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: '120px', background: `linear-gradient(to right, ${f.bg}, transparent)`, zIndex: 2, pointerEvents: 'none', transition: 'background 0.6s ease' }} />
      <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: '120px', background: `linear-gradient(to left, ${f.bg}, transparent)`, zIndex: 2, pointerEvents: 'none', transition: 'background 0.6s ease' }} />

      <div style={{ display: 'flex', width: 'max-content', animation: 'marqueeScroll 24s linear infinite' }}>
        {[...stores, ...stores].map((s, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '0 36px', borderRight: '1px solid rgba(255,255,255,0.06)', whiteSpace: 'nowrap', height: '40px' }}>
            <div style={{ width: '28px', height: '28px', background: s.color, borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '8px', fontWeight: 800, color: '#fff', letterSpacing: '0.04em', flexShrink: 0 }}>
              {s.name.slice(0, 3).toUpperCase()}
            </div>
            <span style={{ fontSize: '13px', fontWeight: 600, color: 'rgba(255,255,255,0.45)', fontFamily: 'Syne, sans-serif' }}>
              {s.name}
            </span>
          </div>
        ))}
      </div>

      <style>{`
        @keyframes marqueeScroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  )
}