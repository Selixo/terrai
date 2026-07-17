import { cn } from '@/lib/utils'
import { MAC_DOTS, Tab, TAB_CONTENT, TABS } from './hero-mockup.constants'

type MockupWindowProps = {
  active: Tab
  onTabChange: (tab: Tab) => void
}

export const MockupWindow = ({ active, onTabChange }: MockupWindowProps) => (
  <div className="overflow-hidden rounded-2xl border border-border-dim bg-surface shadow-[0_40px_80px_rgba(0,0,0,0.6),0_0_60px_rgba(212,152,62,0.05)]">
    <div className="flex items-center justify-between border-b border-border bg-card px-4 py-2.5">
      <div className="flex gap-1.5" aria-hidden="true">
        {MAC_DOTS.map(color => (
          <span key={color} className="size-2.5 rounded-full" style={{ background: color }} />
        ))}
      </div>
      <span className="text-[0.65rem] text-faint">Terrai — Raport działki 138/4</span>
      <span className="rounded border border-border bg-raised px-2 py-0.5 text-[0.62rem] text-muted-foreground">
        PDF ↓
      </span>
    </div>

    <div className="flex border-b border-border bg-card px-3" role="tablist">
      {TABS.map(tab => (
        <button
          key={tab}
          role="tab"
          aria-selected={active === tab}
          onClick={() => onTabChange(tab)}
          className={cn(
            '-mb-px cursor-pointer border-0 border-b-[1.5px] bg-transparent px-3.5 py-2 text-[0.62rem] transition-colors duration-150',
            active === tab
              ? 'border-b-brand text-brand'
              : 'border-b-transparent text-faint hover:text-muted-foreground'
          )}
        >
          {tab}
        </button>
      ))}
    </div>

    <div role="tabpanel">{TAB_CONTENT[active]}</div>
  </div>
)
