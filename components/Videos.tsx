'use client'

import { useFlavour } from '@/context/FlavourContext'

const videos = [
  'https://millarmoo.com/cdn/shop/videos/c/vp/d314bfdbb70b4b389b04645d3461986b/d314bfdbb70b4b389b04645d3461986b.HD-720p-3.0Mbps-83156611.mp4?v=0',
  'https://millarmoo.com/cdn/shop/videos/c/vp/5a4f755993914edc8faba6470aa1b545/5a4f755993914edc8faba6470aa1b545.HD-1080p-2.5Mbps-80772195.mp4?v=0',
  'https://millarmoo.com/cdn/shop/videos/c/vp/c159fed0c2284116aa02356530a4fa38/c159fed0c2284116aa02356530a4fa38.HD-1080p-2.5Mbps-80772193.mp4?v=0',
]

export default function Videos() {
  const { flavour: f } = useFlavour()

  return (
    <section style={{ padding: '100px 48px', position: 'relative', zIndex: 1 }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
          <div style={{ width: '32px', height: '1px', background: f.accent, transition: 'background 0.6s ease' }} />
          <span style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: f.accent, transition: 'color 0.6s ease' }}>In Action</span>
        </div>
        <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: 'clamp(32px, 4vw, 52px)', fontWeight: 800, letterSpacing: '-1.5px', marginBottom: '8px', lineHeight: 1 }}>
          Bringing smiles to all ages.
        </h2>
        <p style={{ fontSize: '16px', color: 'rgba(255,255,255,0.4)', fontWeight: 300, marginBottom: '48px' }}>
          From toddler sips to grandparent gulps — one cheers, every generation.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
          {videos.map((src, i) => (
            <div key={i} style={{ borderRadius: '20px', overflow: 'hidden', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', aspectRatio: '9/16', position: 'relative' }}>
              <video
                src={src}
                autoPlay
                muted
                loop
                playsInline
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: '32px' }}>
          
            <a href="https://www.instagram.com/millarmoomilkdrinks/"
            target="_blank"
            rel="noopener noreferrer"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '100px', padding: '12px 24px', fontSize: '13px', fontWeight: 600, color: '#fff', textDecoration: 'none', transition: 'border-color 0.2s' }}
          >
            Follow us on Instagram @millarmoomilkdrinks →
          </a>
        </div>
      </div>
    </section>
  )
}