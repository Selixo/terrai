import { cn } from '@/lib/utils'
import { SCORE_INDICATORS } from './hero-mockup.constants'

export const MockupScoreCard = () => (
  <div className="z-10 mb-3 w-full min-[400px]:w-fit rounded-2xl border border-brand/[0.28] bg-card px-[18px] py-[14px] shadow-[0_20px_60px_rgba(0,0,0,0.55),0_0_0_1px_rgba(212,152,62,0.06)] min-[400px]:absolute min-[400px]:right-0 min-[400px]:-top-6 min-[400px]:mb-0 min-[400px]:min-w-[150px]">
    <p className="mb-1 text-[0.56rem] uppercase tracking-[0.1em] text-faint">Wynik ogólny</p>

    <div className="mb-2.5 flex items-baseline gap-1">
      <span className="bg-gradient-to-br from-brand-light via-brand to-[#B87828] bg-clip-text font-display text-[2.6rem] leading-none text-transparent">
        7.1
      </span>
      <span className="text-[0.72rem] text-faint">/10</span>
    </div>

    <div className="mb-2.5 h-[3px] overflow-hidden rounded-full bg-border-dim">
      <div className="h-full w-[71%] rounded-full bg-gradient-to-r from-brand to-brand-light" />
    </div>

    <div className="flex gap-2.5">
      {SCORE_INDICATORS.map(({ status, label }) => (
        <div key={label} className="flex items-center gap-1">
          <span
            className={cn(
              'size-[5px] rounded-full',
              status === 'success'
                ? 'bg-success shadow-[0_0_5px_rgba(61,122,82,0.7)]'
                : 'bg-warning shadow-[0_0_5px_rgba(192,128,48,0.7)]'
            )}
          />
          <span className="text-[0.55rem] text-faint">{label}</span>
        </div>
      ))}
    </div>
  </div>
)
