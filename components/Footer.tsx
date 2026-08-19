'use client'

import { useFlavour } from '@/context/FlavourContext'

const links = ['Flavours', 'About', 'Where to Buy', 'Contact', 'Instagram', 'Facebook']

export default function Footer() {
  const { flavour: f } = useFlavour()

  return (
    <footer style={{
      padding: '40px 48px',
      borderTop: '1px solid rgba(255,255,255,0.06)',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      position: 'relative',
      zIndex: 1,
    }}>
      <div style={{ fontFamily: 'Syne, sans-serif', fontSize: '20px', fontWeight: 800 }}>
        Millar <span style={{ color: f.accent, transition: 'color 0.6s ease' }}>Moo</span>
      </div>

      <div style={{ display: 'flex', gap: '24px' }}>
        {links.map((l) => (
          
            <a key={l}
            href="#"
            style={{ fontSize: '12px', color: 'rgba(255,255,255,0.3)', textDecoration: 'none', transition: 'color 0.2s' }}
            onMouseEnter={e => (e.currentTarget.style.color = '#fff')}
            onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.3)')}
          >
            {l}
          </a>
        ))}
      </div>

      <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.2)' }}>
        © 2026 Clarke Millar Foods. Belfast, NI.
      </div>
    </footer>
  )
}