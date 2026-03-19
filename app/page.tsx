import Nav from '@/components/Nav'
import Hero from '@/components/Hero'
import WhatItIs from '@/components/WhatItIs'
import HowItWorks from '@/components/HowItWorks'
import WhyPeopleCome from '@/components/WhyPeopleCome'
import ForStartups from '@/components/ForStartups'
import PromptArchive from '@/components/PromptArchive'
import Gallery from '@/components/Gallery'
import FinalCTA from '@/components/FinalCTA'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-t-bg overflow-x-hidden">
      <Nav />
      <Hero />
      <WhatItIs />
      <HowItWorks />
      <WhyPeopleCome />
      <ForStartups />
      <PromptArchive />
      <Gallery />
      <FinalCTA />
      <Footer />
    </main>
  )
}
