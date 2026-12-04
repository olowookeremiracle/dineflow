import Hero from './Hero.jsx'
import FeaturedRail from './FeaturedRail.jsx'
import StoryBlock from './StoryBlock.jsx'
import VisitBlock from './VisitBlock.jsx'
import { restaurant } from '../../config/restaurant.js'
import { usePageMeta } from '../../lib/usePageMeta.js'

export default function HomePage() {
  usePageMeta({
    title: 'Seasonal plates, slow mornings, long dinners',
    description: restaurant.description,
  })

  return (
    <>
      <Hero />
      <FeaturedRail />
      <StoryBlock />
      <VisitBlock />
    </>
  )
}
