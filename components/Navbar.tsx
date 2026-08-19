'use client'

import { useEffect, useState } from 'react'
import { useFlavour } from '@/context/FlavourContext'

export default function Navbar() {
  const { flavour: f } = useFlavour()
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav style={{
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      padding: '20px 48px', position: 'sticky', top: 0, zIndex: 100,
      background: scrolled ? `${f.bg}ee` : 'transparent',
      backdropFilter: scrolled ? 'blur(20px)' : 'none',
      borderBottom: scrolled ? '1px solid rgba(255,255,255,0.04)' : 'none',
      transition: 'all 0.4s ease',
    }}>

 <div onClick={() => window.location.href = '/'} style={{ cursor: 'pointer' }}>
 <div onClick={() => window.location.href = '/'} style={{ cursor: 'pointer' }}>
  <img src="/logo.avif" alt="Millar Moo" style={{ height: '48px', width: 'auto', objectFit: 'contain' }} />
</div>
</div> 

      <div style={{ display: 'flex', gap: '32px', alignItems: 'center' }}>
      {[
  { label: 'Flavours', href: '/#flavours' },
  { label: 'Nutrition', href: '/nutrition' },
  { label: 'Products', href: '/products' },
  { label: 'Where to Buy', href: '/where-to-buy' },
].map((l) => (
  <a key={l.label} href={l.href}
    style={{ fontSize: '12px', fontWeight: 500, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)', textDecoration: 'none', transition: 'color 0.2s' }}
    onMouseEnter={e => (e.currentTarget.style.color = '#fff')}
    onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.4)')}
  >{l.label}</a>
        ))}
        <button
  onClick={() => window.location.href = '/find-a-store'}
  style={{
  background: f.accent, color: '#111', border: 'none',
  borderRadius: '100px', padding: '10px 22px',
  fontSize: '12px', fontWeight: 700, cursor: 'pointer',
  letterSpacing: '0.06em', transition: 'background 0.6s ease',
}}>
  Find a Store
</button>
      </div>
    </nav>
  )
}