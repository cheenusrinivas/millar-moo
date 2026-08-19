'use client'

import { FlavourProvider, useFlavour } from '@/context/FlavourContext'
import Navbar from '@/components/Navbar'
import Particles from '@/components/Particles'
import Footer from '@/components/Footer'
import { useState } from 'react'

const stores = [
  { name: 'SPAR Dundrum', area: 'Dublin', type: 'SPAR', distance: '0.3km' },
  { name: 'Eurospar Rathmines', area: 'Dublin', type: 'Eurospar', distance: '1.2km' },
  { name: 'Iceland Tallaght', area: 'Dublin', type: 'Iceland', distance: '2.4km' },
  { name: 'Centra Ranelagh', area: 'Dublin', type: 'Centra', distance: '1.8km' },
  { name: 'SPAR Bray', area: 'Wicklow', type: 'SPAR', distance: '3.1km' },
  { name: 'Eurospar Greystones', area: 'Wicklow', type: 'Eurospar', distance: '5.6km' },
  { name: 'Mace Wicklow Town', area: 'Wicklow', type: 'Mace', distance: '8.2km' },
  { name: 'Iceland Newry', area: 'Down', type: 'Iceland', distance: '12.4km' },
]

const typeColors: Record<string, string> = {
  SPAR: '#E8394D',
  Eurospar: '#00853F',
  Iceland: '#003D8F',
  Centra: '#E31837',
  Mace: '#009E49',
}

function FindAStoreContent() {
  const { flavour: f } = useFlavour()
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')

  const types = ['All', 'SPAR', 'Eurospar', 'Iceland', 'Centra', 'Mace']

  const filtered = stores.filter((s) => {
    const matchSearch = s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.area.toLowerCase().includes(search.toLowerCase())
    const matchFilter = filter === 'All' || s.type === filter
    return matchSearch && matchFilter
  })

  return (
    <div style={{ minHeight: '100vh', background: f.bg, color: '#fff', transition: 'background 0.6s ease', position: 'relative' }}>
      <Particles />
      <Navbar />

      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '80px 48px', position: 'relative', zIndex: 1 }}>

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
          <div style={{ width: '32px', height: '1px', background: f.accent, transition: 'background 0.6s ease' }} />
          <span style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: f.accent }}>Store Finder</span>
        </div>
        <h1 style={{ fontFamily: 'Syne, sans-serif', fontSize: 'clamp(40px, 5vw, 72px)', fontWeight: 800, letterSpacing: '-2px', marginBottom: '16px', lineHeight: 1 }}>
          Find a store<br />near you.
        </h1>
        <p style={{ fontSize: '16px', color: 'rgba(255,255,255,0.45)', fontWeight: 300, marginBottom: '48px', maxWidth: '480px', lineHeight: 1.8 }}>
          Search by town, city or postcode to find your nearest Millar Moo stockist.
        </p>

        {/* Search */}
        <div style={{ display: 'flex', gap: '12px', marginBottom: '24px', flexWrap: 'wrap' }}>
          <input
            type="text"
            placeholder="Search by town or area..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{
              flex: 1, minWidth: '280px',
              background: 'rgba(255,255,255,0.05)',
              border: `1px solid ${search ? f.accent : 'rgba(255,255,255,0.1)'}`,
              borderRadius: '12px', padding: '14px 20px',
              fontSize: '14px', color: '#fff', outline: 'none',
              transition: 'border-color 0.3s ease',
              fontFamily: 'DM Sans, sans-serif',
            }}
          />
          <button style={{ background: f.accent, color: '#111', border: 'none', borderRadius: '12px', padding: '14px 28px', fontSize: '13px', fontWeight: 700, cursor: 'pointer', letterSpacing: '0.06em', transition: 'background 0.6s ease', whiteSpace: 'nowrap' }}>
            Search
          </button>
        </div>

        {/* Filter tabs */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '40px', flexWrap: 'wrap' }}>
          {types.map((t) => (
            <button
              key={t}
              onClick={() => setFilter(t)}
              style={{
                padding: '8px 18px', borderRadius: '100px', cursor: 'pointer', border: 'none',
                fontSize: '12px', fontWeight: 600, transition: 'all 0.2s',
                background: filter === t ? f.accent : 'rgba(255,255,255,0.06)',
                color: filter === t ? '#111' : 'rgba(255,255,255,0.5)',
              }}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Results */}
        <div style={{ marginBottom: '16px', fontSize: '13px', color: 'rgba(255,255,255,0.35)' }}>
          {filtered.length} store{filtered.length !== 1 ? 's' : ''} found
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {filtered.length > 0 ? filtered.map((s) => (
            <div
              key={s.name}
              style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '16px', padding: '20px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', transition: 'all 0.2s', cursor: 'pointer' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = `${f.accent}40`; e.currentTarget.style.background = 'rgba(255,255,255,0.05)' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'; e.currentTarget.style.background = 'rgba(255,255,255,0.03)' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{ width: '40px', height: '40px', background: typeColors[s.type] || '#666', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px', fontWeight: 800, color: '#fff', letterSpacing: '0.04em', flexShrink: 0 }}>
                  {s.type.slice(0, 3).toUpperCase()}
                </div>
                <div>
                  <div style={{ fontFamily: 'Syne, sans-serif', fontSize: '16px', fontWeight: 700 }}>{s.name}</div>
                  <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)', marginTop: '2px' }}>{s.area}</div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '14px', fontWeight: 600, color: f.accent, transition: 'color 0.6s ease' }}>{s.distance}</div>
                  <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.3)', marginTop: '2px' }}>away</div>
                </div>
                <div style={{ fontSize: '18px', color: 'rgba(255,255,255,0.2)' }}>→</div>
              </div>
            </div>
          )) : (
            <div style={{ textAlign: 'center', padding: '80px 0', color: 'rgba(255,255,255,0.3)' }}>
              <div style={{ fontSize: '48px', marginBottom: '16px' }}>🔍</div>
              <div style={{ fontFamily: 'Syne, sans-serif', fontSize: '20px', fontWeight: 700, marginBottom: '8px' }}>No stores found</div>
              <div style={{ fontSize: '14px' }}>Try searching for a different area</div>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </div>
  )
}

export default function FindAStorePage() {
  return (
    <FlavourProvider>
      <FindAStoreContent />
    </FlavourProvider>
  )
}