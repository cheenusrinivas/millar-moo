'use client'

import { useState } from 'react'
import { useFlavour } from '@/context/FlavourContext'

export default function Newsletter() {
  const { flavour: f } = useFlavour()
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  return (
    <section style={{ padding: '64px 48px', position: 'relative', zIndex: 1, borderTop: '1px solid rgba(255,255,255,0.06)' }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1px 1fr', gap: '48px', alignItems: 'center' }}>

        {/* Left — Newsletter */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
            <div style={{ width: '32px', height: '1px', background: f.accent, transition: 'background 0.6s ease' }} />
            <span style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: f.accent, transition: 'color 0.6s ease' }}>Newsletter</span>
          </div>
          <h3 style={{ fontFamily: 'Syne, sans-serif', fontSize: '28px', fontWeight: 800, letterSpacing: '-1px', marginBottom: '8px', lineHeight: 1.1 }}>
            Stay in the moo-ve.
          </h3>
          <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.45)', fontWeight: 300, lineHeight: 1.7, marginBottom: '20px', maxWidth: '340px' }}>
            Special offers, new flavours and once-in-a-lifetime deals — straight to your inbox.
          </p>
          {submitted ? (
            <div style={{ background: `${f.accent}20`, border: `1px solid ${f.accent}40`, borderRadius: '10px', padding: '14px 18px', color: f.accent, fontWeight: 600, fontSize: '14px' }}>
              🎉 You're in! Welcome to the Millar Moo family.
            </div>
          ) : (
            <div style={{ display: 'flex', gap: '8px' }}>
              <input
                type="email"
                placeholder="Your email address"
                value={email}
                onChange={e => setEmail(e.target.value)}
                style={{ flex: 1, background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: '10px', padding: '12px 16px', fontSize: '14px', color: '#fff', outline: 'none', fontFamily: 'DM Sans, sans-serif' }}
              />
              <button
                onClick={() => { if (email) setSubmitted(true) }}
                style={{ background: f.accent, color: '#111', border: 'none', borderRadius: '10px', padding: '12px 20px', fontSize: '13px', fontWeight: 700, cursor: 'pointer', letterSpacing: '0.06em', whiteSpace: 'nowrap', transition: 'background 0.6s ease' }}
              >
                Subscribe →
              </button>
            </div>
          )}
        </div>

        {/* Divider */}
        <div style={{ background: 'rgba(255,255,255,0.08)', height: '120px', width: '1px' }} />

        {/* Right — Find a Store + Socials */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
            <div style={{ width: '32px', height: '1px', background: f.accent, transition: 'background 0.6s ease' }} />
            <span style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: f.accent, transition: 'color 0.6s ease' }}>Find Millar Moo</span>
          </div>
          <h3 style={{ fontFamily: 'Syne, sans-serif', fontSize: '28px', fontWeight: 800, letterSpacing: '-1px', marginBottom: '8px', lineHeight: 1.1 }}>
            Ready to get mooing?
          </h3>
          <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.45)', fontWeight: 300, lineHeight: 1.7, marginBottom: '20px', maxWidth: '340px' }}>
            Available in SPAR, Iceland, Centra, Mace and more across the UK and Ireland.
          </p>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' }}>
            <button
              onClick={() => window.location.href = '/where-to-buy'}
              style={{ background: f.accent, color: '#111', border: 'none', borderRadius: '10px', padding: '12px 22px', fontSize: '13px', fontWeight: 700, cursor: 'pointer', letterSpacing: '0.06em', transition: 'background 0.6s ease' }}
            >
              Find a Store →
            </button>
            <div style={{ display: 'flex', gap: '8px' }}>
              {[
                { label: 'IG', url: 'https://www.instagram.com/millarmoomilkdrinks/' },
                { label: 'FB', url: 'https://www.facebook.com/MillarMooMilkDrinks' },
                { label: 'TT', url: 'https://www.tiktok.com/@millarmoomilkdrinks' },
              ].map((s) => (
                <div
                  key={s.label}
                  onClick={() => window.open(s.url, '_blank')}
                  style={{ width: '36px', height: '36px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', fontWeight: 700, color: 'rgba(255,255,255,0.5)', cursor: 'pointer', transition: 'all 0.2s' }}
                  onMouseEnter={e => { e.currentTarget.style.background = `${f.accent}20`; e.currentTarget.style.color = f.accent }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; e.currentTarget.style.color = 'rgba(255,255,255,0.5)' }}
                >
                  {s.label}
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}