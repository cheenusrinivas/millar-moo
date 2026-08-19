'use client'

import { FlavourProvider, useFlavour } from '@/context/FlavourContext'
import Navbar from '@/components/Navbar'
import Particles from '@/components/Particles'
import Footer from '@/components/Footer'

const stores = [
  {
    name: 'SPAR & Eurospar',
    icon: '🛒',
    locations: 'Northern Ireland & Ireland',
    desc: 'Find Millar Moo in SPAR and Eurospar stores across Northern Ireland and the Republic of Ireland.',
    tag: 'Most locations',
  },
  {
    name: 'Iceland',
    icon: '❄️',
    locations: 'NI & Republic of Ireland',
    desc: 'Available in Iceland stores across Northern Ireland and the Republic of Ireland — all four flavours.',
    tag: '30+ stores',
  },
  {
    name: 'Centra',
    icon: '🏪',
    locations: 'Ireland',
    desc: 'Pick up Millar Moo at your local Centra convenience store across Ireland.',
    tag: 'Convenience',
  },
  {
    name: 'Mace',
    icon: '🏬',
    locations: 'Ireland',
    desc: 'Available in Mace stores throughout Ireland. Perfect for a quick grab-and-go.',
    tag: 'Convenience',
  },
  {
    name: 'Poundland',
    icon: '💷',
    locations: 'Great Britain',
    desc: 'Find Millar Moo in Poundland stores across Great Britain.',
    tag: 'Great value',
  },
  {
    name: 'Dave\'s — Malta',
    icon: '🌍',
    locations: 'Malta',
    desc: 'Millar Moo is now available internationally through our trusted retail partner in Malta.',
    tag: 'International',
  },
]

function WhereToBuyContent() {
  const { flavour: f } = useFlavour()

  return (
    <div style={{ minHeight: '100vh', background: f.bg, color: '#fff', transition: 'background 0.6s ease', position: 'relative' }}>
      <Particles />
      <Navbar />

      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '80px 48px', position: 'relative', zIndex: 1 }}>

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
          <div style={{ width: '32px', height: '1px', background: f.accent, transition: 'background 0.6s ease' }} />
          <span style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: f.accent }}>Where to Buy</span>
        </div>
        <h1 style={{ fontFamily: 'Syne, sans-serif', fontSize: 'clamp(40px, 5vw, 72px)', fontWeight: 800, letterSpacing: '-2px', marginBottom: '16px', lineHeight: 1 }}>
          Find your<br />nearest Moo.
        </h1>
        <p style={{ fontSize: '16px', color: 'rgba(255,255,255,0.45)', fontWeight: 300, marginBottom: '64px', maxWidth: '480px', lineHeight: 1.8 }}>
          Available across Northern Ireland, Ireland, Great Britain and Malta. Find a store near you below.
        </p>

        {/* Store grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '80px' }}>
          {stores.map((s) => (
            <div
              key={s.name}
              style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '20px', padding: '28px', transition: 'all 0.2s', cursor: 'pointer' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = `${f.accent}40`; e.currentTarget.style.transform = 'translateY(-4px)' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'; e.currentTarget.style.transform = 'translateY(0)' }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                <div style={{ fontSize: '36px' }}>{s.icon}</div>
                <div style={{ background: `${f.accent}20`, color: f.accent, fontSize: '10px', fontWeight: 700, padding: '4px 10px', borderRadius: '100px', letterSpacing: '0.06em', transition: 'all 0.6s ease' }}>
                  {s.tag}
                </div>
              </div>
              <div style={{ fontFamily: 'Syne, sans-serif', fontSize: '18px', fontWeight: 700, marginBottom: '6px' }}>{s.name}</div>
              <div style={{ fontSize: '12px', color: f.accent, fontWeight: 600, marginBottom: '10px', transition: 'color 0.6s ease' }}>{s.locations}</div>
              <div style={{ fontSize: '13px', color: 'rgba(255,255,255,0.4)', lineHeight: 1.7 }}>{s.desc}</div>
            </div>
          ))}
        </div>

        {/* Can't find it */}
        <div style={{ background: `${f.accent}10`, border: `1px solid ${f.accent}25`, borderRadius: '24px', padding: '48px', textAlign: 'center', transition: 'all 0.6s ease' }}>
          <div style={{ fontSize: '48px', marginBottom: '16px' }}>🐄</div>
          <h3 style={{ fontFamily: 'Syne, sans-serif', fontSize: '28px', fontWeight: 800, marginBottom: '12px', letterSpacing: '-0.5px' }}>
            Can't find us near you?
          </h3>
          <p style={{ fontSize: '15px', color: 'rgba(255,255,255,0.45)', marginBottom: '28px', maxWidth: '400px', margin: '0 auto 28px', lineHeight: 1.7 }}>
            We're always expanding. Get in touch and we'll let you know when Millar Moo is available in your area.
          </p>
          <button style={{ background: f.accent, color: '#111', border: 'none', borderRadius: '100px', padding: '14px 32px', fontSize: '13px', fontWeight: 700, cursor: 'pointer', letterSpacing: '0.06em', transition: 'background 0.6s ease' }}>
            Get in Touch →
          </button>
        </div>
      </div>
      <Footer />
    </div>
  )
}

export default function WhereToBuyPage() {
  return (
    <FlavourProvider>
      <WhereToBuyContent />
    </FlavourProvider>
  )
}