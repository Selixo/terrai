import { ReactNode } from 'react'
import { TabMapa } from './hero-mockup-tab-mapa'
import { TabMPZP } from './hero-mockup-tab-mpzp'
import { TabMedia } from './hero-mockup-tab-media'
import { TabGeologia } from './hero-mockup-tab-geologia'

export const TABS = ['Mapa', 'MPZP', 'Media', 'Geologia'] as const
export type Tab = (typeof TABS)[number]

export const TAB_CONTENT: Record<Tab, ReactNode> = {
  Mapa: <TabMapa />,
  MPZP: <TabMPZP />,
  Media: <TabMedia />,
  Geologia: <TabGeologia />,
}

export const MAC_DOTS = ['#FF5F57', '#FFBD2E', '#28CA41'] as const

export type ScoreIndicator = { status: 'success' | 'warning'; label: string }

export const SCORE_INDICATORS: ScoreIndicator[] = [
  { status: 'success', label: 'Prawne' },
  { status: 'warning', label: 'Geo' },
  { status: 'success', label: 'Media' },
]
