'use client'

import { FlavourProvider, useFlavour } from '@/context/FlavourContext'
import Navbar from '@/components/Navbar'
import Particles from '@/components/Particles'
import Footer from '@/components/Footer'

const products = [
  {
    name: 'Millar Moo Variety Box Gift Set',
    desc: 'Build your own gift set — choose 6 bottles from all 4 flavours. Perfect as a gift or to try them all.',
    price: '£14.00',
    tag: 'Best seller',
    icon: '🎁',
    img: 'https://millarmoo.com/cdn/shop/files/Clarke_Millar_Brand_Images_10.avif?v=1780564532&width=500',
    url: 'https://millarmoo.com/products/mailmoo-build-your-own-gift-set',
  },
  {
    name: 'Crate of Chocolate Cans',
    desc: 'A full crate of our iconic chocolate flavoured milk drink cans. Rich, smooth and irresistible.',
    price: '£16.68',
    tag: 'Fan favourite',
    icon: '🍫',
    img: 'https://millarmoo.com/cdn/shop/files/Clarke_Millar_Brand_Images_2_74178aaa-e879-40b2-9882-1687204a399c.png?v=1780564582&width=500',
    url: 'https://millarmoo.com/products/12-can-crate',
  },
  {
    name: 'Crate of Strawberry Cans',
    desc: 'Refreshing strawberry flavoured milk in convenient cans. Sweet, fruity and perfect for on the go.',
    price: '£16.68',
    tag: 'Kids love it',
    icon: '🍓',
    img: 'https://millarmoo.com/cdn/shop/files/Clarke_Millar_Brand_Images_10.avif?v=1780564532&width=500',
    url: 'https://millarmoo.com/products/crate-of-strawberry-milkshake',
  },
  {
    name: 'Crate of Cookies & Cream Cans',
    desc: 'A deliciously smooth blend with classic cookie crumbles. Our most popular flavour.',
    price: '£16.68',
    tag: 'Most popular',
    icon: '🍪',
    img: 'https://millarmoo.com/cdn/shop/files/Clarke_Millar_Brand_Images_2_74178aaa-e879-40b2-9882-1687204a399c.png?v=1780564582&width=500',
    url: 'https://millarmoo.com/products/millar-moo-crate-of-cookies-cream-cans',
  },
]

function ProductsContent() {
  const { flavour: f } = useFlavour()

  return (
    <div style={{ minHeight: '100vh', background: f.bg, color: '#fff', transition: 'background 0.6s ease', position: 'relative' }}>
      <Particles />
      <Navbar />

      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '80px 48px', position: 'relative', zIndex: 1 }}>

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
          <div style={{ width: '32px', height: '1px', background: f.accent, transition: 'background 0.6s ease' }} />
          <span style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: f.accent }}>Shop</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '56px', flexWrap: 'wrap', gap: '16px' }}>
          <h1 style={{ fontFamily: 'Syne, sans-serif', fontSize: 'clamp(36px, 5vw, 64px)', fontWeight: 800, letterSpacing: '-2px', lineHeight: 1 }}>
            Order your Moo.
          </h1>
          <p style={{ fontSize: '15px', color: 'rgba(255,255,255,0.45)', fontWeight: 300, maxWidth: '340px', lineHeight: 1.7 }}>
            Delivered straight to your door — or find us in a store near you.
          </p>
        </div>

        {/* Products grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '20px' }}>
          {products.map((p) => (
            <div
              key={p.name}
              onClick={() => window.open(p.url, '_blank')}
              style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '24px', overflow: 'hidden', cursor: 'pointer', transition: 'all 0.3s ease' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = `${f.accent}50`; e.currentTarget.style.transform = 'translateY(-4px)' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'; e.currentTarget.style.transform = 'translateY(0)' }}
            >
              {/* Image */}
              <div style={{ height: '240px', background: 'rgba(255,255,255,0.04)', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', position: 'relative' }}>
                <img
                  src={p.img}
                  alt={p.name}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  onError={e => { e.currentTarget.style.display = 'none' }}
                />
                <div style={{ position: 'absolute', top: '16px', left: '16px', background: `${f.accent}`, color: '#111', fontSize: '10px', fontWeight: 800, padding: '4px 12px', borderRadius: '100px', letterSpacing: '0.08em', transition: 'background 0.6s ease' }}>
                  {p.tag}
                </div>
              </div>

              {/* Info */}
              <div style={{ padding: '24px' }}>
                <div style={{ fontSize: '22px', marginBottom: '8px' }}>{p.icon}</div>
                <h3 style={{ fontFamily: 'Syne, sans-serif', fontSize: '18px', fontWeight: 700, marginBottom: '8px', lineHeight: 1.2 }}>{p.name}</h3>
                <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.45)', lineHeight: 1.7, marginBottom: '16px' }}>{p.desc}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ fontFamily: 'Syne, sans-serif', fontSize: '24px', fontWeight: 800, color: f.accent, transition: 'color 0.6s ease' }}>{p.price}</div>
                  <div style={{ background: f.accent, color: '#111', fontSize: '12px', fontWeight: 700, padding: '8px 18px', borderRadius: '8px', transition: 'background 0.6s ease' }}>
                    Shop now →
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View all */}
        <div style={{ textAlign: 'center', marginTop: '48px' }}>
          <div
            onClick={() => window.open('https://millarmoo.com/collections/mail-moo', '_blank')}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', border: `1px solid ${f.accent}40`, borderRadius: '100px', padding: '12px 28px', fontSize: '13px', fontWeight: 600, color: f.accent, cursor: 'pointer', transition: 'all 0.3s ease' }}
            onMouseEnter={e => { e.currentTarget.style.background = `${f.accent}15` }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent' }}
          >
            View all on millarmoo.com →
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}

export default function ProductsPage() {
  return (
    <FlavourProvider>
      <ProductsContent />
    </FlavourProvider>
  )
}