'use client'

import { createContext, useContext, useState } from 'react'

export const flavours = [
  {
    name: 'Chocolate',
    icon: '🍫',
    tagline: 'Rich. Smooth. Irresistible.',
    desc: 'Our classic choc milk drink — sumptuously smooth and a fan favourite since day one.',
    accent: '#D4845A',
    bg: '#1A0F0A',
    card: '#2A1810',
    blob1: '#8B4513',
    blob2: '#5C2E00',
    particles: ['🍫','🍫','🍫','🍫','🍫','🍫','🍫','🍫','🍫','🍫','🍫','🍫'],
    nutrition: { cal: '41kcal', protein: '2.8g', fat: '<0.5g', carbs: '6.8g', sugar: '6.7g' },
  },
  {
    name: 'Strawberry',
    icon: '🍓',
    tagline: 'Sweet. Fruity. Refreshing.',
    desc: 'Berry special and packed with fruity flavour. A taste that brings smiles to all ages.',
    accent: '#F06B7A',
    bg: '#180A0C',
    card: '#2A0E14',
    blob1: '#C0392B',
    blob2: '#8B1A1A',
    particles: ['🍓','🍓','🍓','🍓','🍓','🍓','🍓','🍓','🍓','🍓','🍓','🍓'],
    nutrition: { cal: '41kcal', protein: '2.8g', fat: '<0.5g', carbs: '6.8g', sugar: '6.7g' },
  },
  {
    name: 'Banana',
    icon: '🍌',
    tagline: 'Creamy. Tropical. Addictive.',
    desc: "Pretty apeeling — we've put our Belfast spin on an old school classic. Go bananas.",
    accent: '#F0C060',
    bg: '#14110A',
    card: '#241C08',
    blob1: '#B8860B',
    blob2: '#8B6914',
    particles: ['🍌','🍌','🍌','🍌','🍌','🍌','🍌','🍌','🍌','🍌','🍌','🍌'],
    nutrition: { cal: '41kcal', protein: '2.8g', fat: '<0.5g', carbs: '6.8g', sugar: '6.7g' },
  },
  {
    name: 'Cookies & Cream',
    icon: '🍪',
    tagline: 'Indulgent. Bold. Unmissable.',
    desc: 'A smooth blend with classic cookie crumbles. Our most popular flavour — for good reason.',
    accent: '#C8BEB4',
    bg: '#111110',
    card: '#1E1C1A',
    blob1: '#555555',
    blob2: '#333333',
    particles: ['🍪','🍪','🍪','🍪','🍪','🍪','🍪','🍪','🍪','🍪','🍪','🍪'],
    nutrition: { cal: '41kcal', protein: '2.8g', fat: '<0.5g', carbs: '6.8g', sugar: '6.7g' },
  },
]

export type Flavour = typeof flavours[0]

interface FlavourContextType {
  active: number
  setActive: (i: number) => void
  flavour: Flavour
}

const FlavourContext = createContext<FlavourContextType>({
  active: 0,
  setActive: () => {},
  flavour: flavours[0],
})

export function FlavourProvider({ children }: { children: React.ReactNode }) {
  const [active, setActive] = useState(0)
  return (
    <FlavourContext.Provider value={{ active, setActive, flavour: flavours[active] }}>
      {children}
    </FlavourContext.Provider>
  )
}

export function useFlavour() {
  return useContext(FlavourContext)
}
