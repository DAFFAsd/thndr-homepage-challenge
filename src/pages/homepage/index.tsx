import { Hero } from './hero'
import { Challenges } from './challenges'
import { Intro } from './intro'
import { Foundation } from './foundation'
import { GovernanceLayers } from './governance-layers'
import { CustomerStories } from './customer-stories'
import { Services } from './services'

export function HomePage() {
  return (
    <>
      <Hero />
      <Challenges />
      <Intro />
      <Foundation />
      <GovernanceLayers />
      <CustomerStories />
      <Services />
    </>
  )
}
