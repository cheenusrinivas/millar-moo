'use client'

import { FlavourProvider, useFlavour, flavours } from '@/context/FlavourContext'
import Navbar from '@/components/Navbar'
import Particles from '@/components/Particles'
import Footer from '@/components/Footer'

function NutritionContent() {
  const { flavour: f } = useFlavour()
  const { active, setActive } = useFlavour()
const fl = flavours[active]

  return (
    <div style={{ minHeight: '100vh', background: f.bg, color: '#fff', transition: 'background 0.6s ease', position: 'relative' }}>
      <Particles />
      <Navbar />

      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '80px 48px', position: 'relative', zIndex: 1 }}>

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
          <div style={{ width: '32px', height: '1px', background: f.accent, transition: 'background 0.6s ease' }} />
          <span style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: f.accent }}>Nutrition</span>
        </div>
        <h1 style={{ fontFamily: 'Syne, sans-serif', fontSize: 'clamp(40px, 5vw, 72px)', fontWeight: 800, letterSpacing: '-2px', marginBottom: '16px', lineHeight: 1 }}>
          What's inside<br />every bottle.
        </h1>
        <p style={{ fontSize: '16px', color: 'rgba(255,255,255,0.45)', fontWeight: 300, marginBottom: '64px', maxWidth: '480px', lineHeight: 1.8 }}>
          We believe you should know exactly what you're drinking. Here's the full nutritional breakdown for each flavour.
        </p>

        {/* Flavour tabs */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '48px' }}>
          {flavours.map((fl, i) => (
            <button
              key={fl.name}
              onClick={() => setActive(i)}
              style={{
                padding: '10px 22px', borderRadius: '100px', cursor: 'pointer', border: 'none',
                fontSize: '13px', fontWeight: 600, transition: 'all 0.3s ease',
                background: active === i ? fl.accent : 'rgba(255,255,255,0.06)',
                color: active === i ? '#111' : 'rgba(255,255,255,0.5)',
              }}
            >
              {fl.icon} {fl.name}
            </button>
          ))}
        </div>

        {/* Nutrition card */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px', alignItems: 'start' }}>

          {/* Table */}
          <div style={{ background: 'rgba(255,255,255,0.03)', border: `1px solid ${fl.accent}30`, borderRadius: '24px', overflow: 'hidden', transition: 'border-color 0.6s ease' }}>
            <div style={{ background: `${fl.accent}15`, padding: '24px 28px', borderBottom: `1px solid ${fl.accent}20` }}>
              <div style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: fl.accent, marginBottom: '4px' }}>Per 100ml</div>
              <div style={{ fontFamily: 'Syne, sans-serif', fontSize: '24px', fontWeight: 800 }}>{fl.name} Milk Drink</div>
            </div>
            <div style={{ padding: '8px 0' }}>
              {[
                { label: 'Energy', value: '173kJ / 41kcal', sub: 'per 100ml' },
                { label: 'Fat', value: '<0.5g', sub: 'of which saturates 0.1g' },
                { label: 'Carbohydrates', value: '6.8g', sub: 'of which sugars 6.7g' },
                { label: 'Protein', value: '2.8g', sub: 'high protein' },
                { label: 'Salt', value: '0.15g', sub: 'per 100ml' },
              ].map((row, i) => (
                <div key={row.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 28px', borderBottom: i < 4 ? '1px solid rgba(255,255,255,0.04)' : 'none' }}>
                  <div>
                    <div style={{ fontSize: '14px', fontWeight: 600 }}>{row.label}</div>
                    <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.3)', marginTop: '2px' }}>{row.sub}</div>
                  </div>
                  <div style={{ fontFamily: 'Syne, sans-serif', fontSize: '18px', fontWeight: 700, color: fl.accent, transition: 'color 0.6s ease' }}>{row.value}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Highlights */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {[
              { icon: '🥛', title: 'Fat Free', desc: 'Less than 0.5g of fat per 100ml — virtually fat free without sacrificing flavour.' },
              { icon: '💪', title: 'High in Protein', desc: '2.8g of protein per 100ml — the same as regular milk, keeping you fuller for longer.' },
              { icon: '🌾', title: 'Gluten Free', desc: 'Suitable for those with gluten intolerances or coeliac disease.' },
              { icon: '♻️', title: 'Recyclable Glass', desc: '100% recyclable glass bottle — better for the planet, better for you.' },
            ].map((h) => (
              <div key={h.title} style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '16px', padding: '20px 24px', display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                <div style={{ fontSize: '24px' }}>{h.icon}</div>
                <div>
                  <div style={{ fontFamily: 'Syne, sans-serif', fontSize: '16px', fontWeight: 700, marginBottom: '4px' }}>{h.title}</div>
                  <div style={{ fontSize: '13px', color: 'rgba(255,255,255,0.4)', lineHeight: 1.6 }}>{h.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Ingredients */}
        <div style={{ marginTop: '48px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '24px', padding: '32px' }}>
          <h3 style={{ fontFamily: 'Syne, sans-serif', fontSize: '20px', fontWeight: 700, marginBottom: '16px' }}>Ingredients</h3>
          <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.45)', lineHeight: 1.8 }}>
            Fat and Protein Reduced <strong style={{ color: 'rgba(255,255,255,0.7)' }}>Milk</strong> (0.1% Fat, 2.5% Protein)(97%), Sugar, Low Fat Cocoa Powder (1%), Salt, Sweeteners (Sodium-cyclamate, Acesulfame-k, Saccharin), Stabiliser: Carrageenan.
          </p>
          <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.25)', marginTop: '12px' }}>
            For allergens, see ingredients in <strong>bold</strong>. Contains milk.
          </p>
        </div>
      </div>
      <Footer />
    </div>
  )
}

export default function NutritionPage() {
  return (
    <FlavourProvider>
      <NutritionContent />
    </FlavourProvider>
  )
}