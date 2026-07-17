'use client'

import { useState } from 'react'

import { Tab } from './hero-mockup.constants'
import { MockupScoreCard } from './hero-mockup-score-card'
import { MockupWindow } from './hero-mockup-window'
import { MockupNotification } from './hero-mockup-notification'

export const HeroMockup = () => {
  const [active, setActive] = useState<Tab>('Mapa')

  return (
    <div className="relative flex flex-col pb-9 min-[400px]:pt-6 min-[400px]:pr-7">
      <MockupScoreCard />
      <MockupWindow active={active} onTabChange={setActive} />
      <MockupNotification />
    </div>
  )
}
