import { HeroSection } from '@/components/home/HeroSection'
import { ProductGrid } from '@/components/home/ProductGrid'
import { BrandStory } from '@/components/home/BrandStory'
import { InstagramStrip } from '@/components/home/InstagramStrip'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ProductGrid />
      <BrandStory />
      <InstagramStrip />
    </>
  )
}
