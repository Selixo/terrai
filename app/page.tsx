import { DividerDecorator } from '@/components/reuseable/divider-decorator'
import { BentoFeatures } from '@/features/landing/bento-features'
import { Divider } from '@/features/landing/divider'
import { Hero } from '@/features/landing/hero'
import { HowItWorks } from '@/features/landing/how-it-works'
import { WhyTerrai } from '@/features/landing/why-terrai'

export default function Home() {
  return (
    <div className="relative z-10">
      <Hero />
      <DividerDecorator id="01" label="O raporcie" />
      <Divider />
      <BentoFeatures />
      <DividerDecorator id="02" label="Jak działa" />
      <HowItWorks />
      <DividerDecorator id="03" label="Dlaczego Terrai" />
      <WhyTerrai />
    </div>
  )
}
