import { DividerDecorator } from '@/components/reuseable/divider-decorator'
import { BentoFeatures } from '@/features/landing/bento-features'
import { Divider } from '@/features/landing/divider'
import { Hero } from '@/features/landing/hero'

export default function Home() {
  return (
    <div className="relative z-10">
      <Hero />
      <DividerDecorator id="01" label="O raporcie" />
      <Divider />
      <BentoFeatures />
    </div>
  )
}
