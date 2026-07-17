import { StatusDot, type StatusVariant } from './hero-mockup-status-dot'

type Row = {
  status: StatusVariant
  label: string
  value: string
}

const ROWS: Row[] = [
  { status: 'success', label: 'MPZP', value: 'MN1 — mieszkaniowa jedn.' },
  { status: 'warning', label: 'Linia SN 15kV', value: 'Pas ochr. 7.5 m od osi' },
  { status: 'alert', label: 'Wody gruntowe', value: '1.2 m n.p.t. — uwaga' },
  { status: 'success', label: 'Strefa zalewowa', value: 'Poza strefą Q500' },
  { status: 'success', label: 'Droga dojazdowa', value: 'Publiczna · asfalt' },
]

export const TabMapa = () => (
  <div className="grid min-h-[220px] min-[400px]:min-h-[272px] grid-cols-2">
    <div
      className="relative overflow-hidden border-r border-border"
      style={{
        background: '#080F09',
        backgroundImage:
          'linear-gradient(rgba(255,255,255,0.028) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.028) 1px, transparent 1px)',
        backgroundSize: '22px 22px',
      }}
    >
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <filter id="glow-m">
            <feGaussianBlur stdDeviation="1.8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <rect x="0" y="56" width="100" height="7" fill="rgba(255,255,255,0.035)" />
        <text x="3" y="61" fontSize="3" fill="rgba(255,255,255,0.12)" fontFamily="monospace">
          ul. Polna
        </text>
        <polygon
          points="6,8 38,6 40,53 4,55"
          fill="rgba(28,46,30,0.5)"
          stroke="rgba(255,255,255,0.05)"
          strokeWidth="0.5"
        />
        <polygon
          points="42,6 74,8 76,52 42,53"
          fill="rgba(28,46,30,0.5)"
          stroke="rgba(255,255,255,0.05)"
          strokeWidth="0.5"
        />
        <polygon
          points="6,64 38,63 34,94 4,92"
          fill="rgba(28,46,30,0.5)"
          stroke="rgba(255,255,255,0.05)"
          strokeWidth="0.5"
        />
        <polygon
          points="42,63 68,64 66,92 40,93"
          fill="rgba(28,46,30,0.5)"
          stroke="rgba(255,255,255,0.05)"
          strokeWidth="0.5"
        />
        <polygon
          points="77,8 96,10 98,52 78,53 76,10"
          fill="rgba(212,152,62,0.13)"
          stroke="rgba(212,152,62,0.85)"
          strokeWidth="1.1"
          filter="url(#glow-m)"
        />
        <text
          x="87"
          y="32"
          textAnchor="middle"
          fontSize="3.8"
          fill="rgba(212,152,62,0.75)"
          fontFamily="monospace"
          fontWeight="bold"
        >
          138/4
        </text>
        <line
          x1="0"
          y1="19"
          x2="100"
          y2="17"
          stroke="rgba(192,128,48,0.4)"
          strokeWidth="0.8"
          strokeDasharray="3,3"
        />
        <circle cx="25" cy="19" r="1.5" fill="rgba(192,128,48,0.5)" />
        <circle cx="60" cy="18" r="1.5" fill="rgba(192,128,48,0.5)" />
      </svg>

      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand/50 to-transparent animate-[scan_4s_ease-in-out_0.8s_infinite]" />

      <div className="absolute left-1.5 top-2 flex items-center gap-[5px] rounded-[5px] border border-warning/30 bg-background/90 px-[7px] py-[3px]">
        <span className="size-1 rounded-full bg-warning shadow-[0_0_5px_rgba(192,128,48,0.7)]" />
        <span className="text-[0.52rem] text-warning/90">Linia SN 15kV</span>
      </div>

      <p className="absolute inset-x-0 bottom-[7px] text-center font-mono text-[0.5rem] text-faint">
        52.1847°N · 20.8432°E
      </p>
    </div>

    <div className="flex flex-col">
      <div className="flex items-center justify-between border-b border-border px-3.5 py-2.5">
        <div>
          <p className="mb-px text-[0.66rem] font-semibold text-brand">działka 138/4</p>
          <p className="text-[0.58rem] text-faint">Mszczonów, pow. żyrardowski</p>
        </div>
        <span className="whitespace-nowrap rounded-full border border-success/20 bg-success/10 px-2 py-0.5 text-[0.58rem] text-success">
          MN1
        </span>
      </div>

      <ul className="flex flex-1 flex-col gap-[9px] px-3.5 py-2.5">
        {ROWS.map(({ status, label, value }) => (
          <li key={label} className="flex items-start gap-[7px]">
            <StatusDot status={status} className="mt-[3px]" />
            <div className="min-w-0">
              <p className="mb-px text-[0.55rem] text-faint">{label}</p>
              <p className="text-[0.62rem] leading-snug text-muted-foreground">{value}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  </div>
)
