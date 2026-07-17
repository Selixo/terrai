import { Star } from 'lucide-react'

const AVATARS = [
  { initials: 'MK', className: 'bg-[#2a3a2b] text-[#7aaa7a]' },
  { initials: 'AW', className: 'bg-[#312a3a] text-[#9a7abc]' },
  { initials: 'PZ', className: 'bg-[#3a2d2a] text-[#bc8a7a]' },
  { initials: 'JL', className: 'bg-[#2a3235] text-[#7aaabb]' },
]

export const HeroSocialProof = () => (
  <div className="flex items-center gap-3 pt-1">
    <ul className="flex -space-x-2" aria-hidden="true">
      {AVATARS.map(({ initials, className }) => (
        <li
          key={initials}
          className={`flex size-7 items-center justify-center rounded-full border border-background text-[0.5rem] font-semibold ${className}`}
        >
          {initials}
        </li>
      ))}
    </ul>

    <div>
      <div className="flex items-center gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className="size-3 fill-brand text-brand" aria-hidden="true" />
        ))}
        <span className="ml-2 text-xs font-semibold text-foreground">4.9</span>
        <span className="text-xs text-faint">/ 5</span>
      </div>
      <p className="text-[0.65rem] text-faint">
        Sprawdzono <span className="text-brand">10+</span> działek w całej Polsce
      </p>
    </div>
  </div>
)
