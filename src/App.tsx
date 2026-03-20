import { Header } from '@/components/header'
import { Hero } from '@/components/hero'
import { Challenges } from '@/components/challenges'
import { Intro } from '@/components/intro'
import { Foundation } from '@/components/foundation'
import { GovernanceLayers } from '@/components/governance-layers'
import { CustomerStories } from '@/components/customer-stories'
import { Services } from '@/components/services'
import { Footer } from '@/components/footer'

function App() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      <Challenges />
      <Intro />
      <Foundation />
      <GovernanceLayers />
      <CustomerStories />
      <Services />
      <Footer />
    </main>
  )
}

export default App
