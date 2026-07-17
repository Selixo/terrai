import { Check } from 'lucide-react'

const FEATURES = [
  'MPZP i przeznaczenie',
  'Strefy zalewowe i geologia',
  'Media i uzbrojenie',
  'Scoring AI 1-10',
] as const

export const HeroFeatures = () => (
  <ul className="flex list-none flex-wrap gap-1.5" role="list">
    {FEATURES.map(feature => (
      <li key={feature}>
        <span className="inline-flex items-center gap-1 rounded-md border border-border-dim bg-raised px-2.5 py-1 text-[0.7rem] text-faint">
          <Check className="size-3 shrink-0" aria-hidden="true" />
          {feature}
        </span>
      </li>
    ))}
  </ul>
)
