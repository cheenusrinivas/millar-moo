'use client'

import { useFlavour } from '@/context/FlavourContext'

export default function Particles() {
  const { flavour } = useFlavour()

  return (
    <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 0, overflow: 'hidden' }}>
      {flavour.particles.map((p, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            fontSize: `${(i % 3) * 8 + 14}px`,
            left: `${(i * 13 + 5) % 95}%`,
            top: `${(i * 17 + 10) % 90}%`,
            opacity: 0.07,
            animation: `float${i % 3} ${4 + (i % 3)}s ease-in-out infinite`,
            animationDelay: `${i * 0.4}s`,
            transition: 'opacity 0.6s ease',
          }}
        >
          {p}
        </div>
      ))}
      <style>{`
        @keyframes float0 { 0%,100%{transform:translateY(0) rotate(0deg)} 50%{transform:translateY(-20px) rotate(10deg)} }
        @keyframes float1 { 0%,100%{transform:translateY(0) rotate(0deg)} 50%{transform:translateY(-14px) rotate(-8deg)} }
        @keyframes float2 { 0%,100%{transform:translateY(0) rotate(0deg)} 50%{transform:translateY(-24px) rotate(6deg)} }
      `}</style>
    </div>
  )
}