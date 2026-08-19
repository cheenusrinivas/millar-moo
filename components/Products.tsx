'use client'

import { useFlavour } from '@/context/FlavourContext'

const products = [
  {
    name: 'Variety Box Gift Set',
    desc: 'Choose 6 bottles from all 4 flavours. Perfect as a gift or to try them all.',
    price: '£14.00',
    tag: 'Best seller',
    icon: '🎁',
    url: 'https://millarmoo.com/products/mailmoo-build-your-own-gift-set',
  },
  {
    name: 'Crate of Chocolate Cans',
    desc: 'A full crate of our iconic chocolate flavoured milk cans. Rich, smooth and irresistible.',
    price: '£16.68',
    tag: 'Fan favourite',
    icon: '🍫',
    url: 'https://millarmoo.com/products/12-can-crate',
  },
  {
    name: 'Crate of Strawberry Cans',
    desc: 'Refreshing strawberry flavoured milk in convenient cans. Perfect for on the go.',
    price: '£16.68',
    tag: 'Kids love it',
    icon: '🍓',
    url: 'https://millarmoo.com/products/crate-of-strawberry-milkshake',
  },
  {
    name: 'Crate of Cookies & Cream Cans',
    desc: 'Our newest favourite — smooth milk with classic cookie crumbles in every sip.',
    price: '£16.68',
    tag: 'New',
    icon: '🍪',
    url: 'https://millarmoo.com/products/millar-moo-crate-of-cookies-cream-cans',
  },
]

export default function Products() {
  const { flavour: f } = useFlavour()

  return (
    <section id="shop" style={{ padding: '100px 48px', background: 'rgba(0,0,0,0.2)', position: 'relative', zIndex: 1 }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
          <div style={{ width: '32px', height: '1px', background: f.accent, transition: 'background 0.6s ease' }} />
          <span style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: f.accent }}>Shop</span>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '48px', flexWrap: 'wrap', gap: '16px' }}>
          <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 'clamp(32px, 4vw, 52px)', fontWeight: 800, letterSpacing: '-1.5px', lineHeight: 1 }}>
            Order your Moo.
          </h2>
          <span
            onClick={() => window.open('https://millarmoo.com/collections/mail-moo', '_blank')}
            style={{ fontSize: '13px', fontWeight: 600, color: f.accent, cursor: 'pointer', letterSpacing: '0.06em', transition: 'color 0.6s ease' }}
          >
            View all →
          </span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
          {products.map((p) => (
            <div
              key={p.name}
              onClick={() => window.open(p.url, '_blank')}
              style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '20px', padding: '24px', color: 'inherit', display: 'block', transition: 'all 0.2s', cursor: 'pointer' }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = `${f.accent}40`; e.currentTarget.style.transform = 'translateY(-4px)' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'; e.currentTarget.style.transform = 'translateY(0)' }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                <div style={{ fontSize: '36px' }}>{p.icon}</div>
                <div style={{ background: `${f.accent}20`, color: f.accent, fontSize: '10px', fontWeight: 700, padding: '4px 10px', borderRadius: '100px', letterSpacing: '0.06em', transition: 'all 0.6s ease' }}>
                  {p.tag}
                </div>
              </div>
              <div style={{ fontFamily: 'Syne, sans-serif', fontSize: '16px', fontWeight: 700, marginBottom: '8px' }}>{p.name}</div>
              <div style={{ fontSize: '13px', color: 'rgba(255,255,255,0.4)', lineHeight: 1.6, marginBottom: '16px' }}>{p.desc}</div>
              <div style={{ fontFamily: 'Syne, sans-serif', fontSize: '20px', fontWeight: 800, color: f.accent, transition: 'color 0.6s ease' }}>{p.price}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}