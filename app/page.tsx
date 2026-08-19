'use client'

import { useFlavour, FlavourProvider } from '@/context/FlavourContext'
import Particles from '@/components/Particles'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import FlavourSelector from '@/components/FlavourSelector'
import Stats from '@/components/Stats'
import WhyMillarMoo from '@/components/WhyMillarMoo'
import Story from '@/components/Story'
import WhereToBuy from '@/components/WhereToBuy'
import CTASection from '@/components/CTASection'
import Footer from '@/components/Footer'
import StoreMarquee from '@/components/StoreMarquee'
import Newsletter from '@/components/Newsletter'
import Videos from '@/components/Videos'
import Products from '@/components/Products'

function PageContent() {
  const { flavour: f } = useFlavour()

  return (
    <div style={{
      minHeight: '100vh',
      background: f.bg,
      color: '#fff',
      transition: 'background 0.6s ease',
      position: 'relative',
    }}>
      <Particles />
<Navbar />
<Hero />
<FlavourSelector />
<Stats />
<Videos />
<Products />
<WhyMillarMoo />
<Story />
<WhereToBuy />
<Newsletter />
<Footer />
    </div>
  )
}

export default function Home() {
  return (
    <FlavourProvider>
      <PageContent />
    </FlavourProvider>
  )
}