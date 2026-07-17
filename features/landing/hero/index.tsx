import { HeroBadge } from './hero-badge'
import { HeroFeatures } from './hero-features'
import { HeroMockup } from './mockup/hero-mockup'
import { HeroSearch } from './hero-search'
import { HeroSocialProof } from './hero-social-proof'
import { HeroTrust } from './hero-trust'
import { HeroSummary } from './hero-summary'

export const Hero = () => (
  <section id="hero" aria-labelledby="hero-heading" className="pt-36 pb-36 lg:pb-24">
    <div className="mx-auto w-full max-w-[1200px] px-6 md:px-12">
      <div className="grid items-center gap-8 sm:gap-18 grid-cols-1 lg:grid-cols-[1fr_480px]">
        <div className="flex flex-col">
          <div className="mb-8">
            <HeroBadge />
          </div>

          <h1
            id="hero-heading"
            className="mb-6 font-display text-5xl xl:text-6xl font-normal leading-[1.05]"
          >
            <span className="block bg-gradient-to-br from-brand-light to-brand bg-clip-text text-transparent">
              Nie kupuj działki
            </span>
            <span className="block text-foreground">w ciemno.</span>
          </h1>

          <p className="mb-5 xl:max-w-[460px] text-[1.05rem] leading-[1.75] text-muted-foreground">
            Sprawdź MPZP, media, geologię i strefy zalewowe przed podpisaniem umowy. Kompletny
            raport PDF w 60 sekund — zamiast tygodni z geodetą.
          </p>

          <div className="mb-7">
            <HeroFeatures />
          </div>

          <div className="mb-4">
            <HeroSearch />
          </div>

          <div className="mb-8">
            <HeroSocialProof />
          </div>

          <HeroSummary />

          <div className="mb-7 h-px bg-border" role="separator" />

          <HeroTrust />
        </div>

        <div className="mx-auto w-full max-w-[600px] lg:max-w-none">
          <HeroMockup />
        </div>
      </div>
    </div>
  </section>
)
