import { Lock } from 'lucide-react'

export const HeroSummary = () => {
  return (
    <div className="mb-9 flex flex-wrap items-center gap-x-2 gap-y-1 pl-0.5 text-[0.78rem]">
      <span className="flex items-center gap-1.5 font-medium text-brand">
        <Lock className="size-3" aria-hidden="true" />
        Od 49 zł · bez rejestracji
      </span>
      <span className="text-faint" aria-hidden="true">
        ·
      </span>
      <span className="text-muted-foreground">Płatność przez Przelewy24</span>
      <span className="text-faint" aria-hidden="true">
        ·
      </span>
      <span className="text-muted-foreground">Wynik w ~60 sek.</span>
    </div>
  )
}
