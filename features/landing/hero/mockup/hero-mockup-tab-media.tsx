import { cn } from '@/lib/utils'
import { StatusDot, StatusVariant } from './hero-mockup-status-dot'

type MediaItem = {
  icon: string
  name: string
  dist: string
  status: StatusVariant
  note: string
}

const ITEMS: MediaItem[] = [
  { icon: '⚡', name: 'Prąd', dist: 'W drodze', status: 'success', note: 'Sieć nn 0.4kV' },
  {
    icon: '🔥',
    name: 'Gaz',
    dist: '~120 m',
    status: 'warning',
    note: 'Przyłącze na koszt inwestora',
  },
  {
    icon: '💧',
    name: 'Woda',
    dist: 'W drodze',
    status: 'success',
    note: 'Sieć miejska · SUW Mszczonów',
  },
  {
    icon: '♻️',
    name: 'Kanalizacja',
    dist: 'Brak w zasięgu',
    status: 'alert',
    note: 'Konieczne szambo lub oczyszczalnia',
  },
  {
    icon: '🌐',
    name: 'Internet',
    dist: 'W drodze',
    status: 'success',
    note: 'Światłowód · zasięg 5G',
  },
  {
    icon: '🏗️',
    name: 'Linia SN',
    dist: 'Pas ochr. 7.5 m',
    status: 'warning',
    note: 'Ograniczenie zabudowy',
  },
]

const COUNTS: Record<StatusVariant, number> = {
  success: ITEMS.filter(i => i.status === 'success').length,
  warning: ITEMS.filter(i => i.status === 'warning').length,
  alert: ITEMS.filter(i => i.status === 'alert').length,
}

const SUMMARY: Array<{ status: StatusVariant; label: string }> = [
  { status: 'success', label: 'OK' },
  { status: 'warning', label: 'Uwaga' },
  { status: 'alert', label: 'Problem' },
]

const summaryStyles: Record<StatusVariant, { wrap: string; value: string }> = {
  success: { wrap: 'bg-success/[0.08] border-success/20', value: 'text-success' },
  warning: { wrap: 'bg-warning/[0.08] border-warning/20', value: 'text-warning' },
  alert: { wrap: 'bg-destructive/[0.08] border-destructive/20', value: 'text-error' },
}

const distColor: Record<StatusVariant, string> = {
  success: 'text-success',
  warning: 'text-warning',
  alert: 'text-error',
}

export const TabMedia = () => (
  <div className="grid min-h-[220px] min-[400px]:min-h-[272px] grid-cols-2">
    <div className="flex flex-col border-r border-border">
      <div className="border-b border-border px-3.5 py-2.5">
        <p className="mb-px text-[0.66rem] font-semibold text-muted-foreground">
          Uzbrojenie terenu
        </p>
        <p className="text-[0.58rem] text-faint">Dane z BDOT10k i operatorów sieci</p>
      </div>
      <ul className="flex flex-1 flex-col gap-[7px] px-3.5 py-2">
        {ITEMS.map(({ icon, name, status }) => (
          <li
            key={name}
            className="flex items-center gap-2 rounded-[7px] bg-white/[0.02] px-2 py-[5px]"
          >
            <span className="shrink-0 text-[0.85rem]">{icon}</span>
            <span className="flex-1 text-[0.7rem] text-muted-foreground">{name}</span>
            <StatusDot status={status} />
          </li>
        ))}
      </ul>
    </div>

    <div className="flex flex-col">
      <div className="flex gap-2.5 border-b border-border px-3.5 py-2.5">
        {SUMMARY.map(({ status, label }) => (
          <div
            key={label}
            className={cn(
              'flex flex-1 flex-col items-center rounded-lg border p-1.5 text-center',
              summaryStyles[status].wrap
            )}
          >
            <p className={cn('text-base font-semibold leading-none', summaryStyles[status].value)}>
              {COUNTS[status]}
            </p>
            <p className="mt-0.5 text-[0.55rem] text-faint">{label}</p>
          </div>
        ))}
      </div>
      <ul className="flex flex-1 flex-col gap-2 overflow-y-auto px-3.5 py-2">
        {ITEMS.map(({ name, dist, status, note }) => (
          <li key={name}>
            <div className="mb-0.5 flex items-center justify-between">
              <span className="text-[0.65rem] font-medium text-muted-foreground">{name}</span>
              <span className={cn('text-[0.6rem]', distColor[status])}>{dist}</span>
            </div>
            <p className="text-[0.58rem] leading-snug text-faint">{note}</p>
          </li>
        ))}
      </ul>
    </div>
  </div>
)
