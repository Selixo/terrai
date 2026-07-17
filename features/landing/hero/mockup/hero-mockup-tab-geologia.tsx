import { StatusDot } from './hero-mockup-status-dot'

type Layer = {
  label: string
  depth: string
  background: string
  textColor: string
  water?: boolean
}

type Risk = {
  status: 'success' | 'warning'
  text: string
}

const LAYERS: Layer[] = [
  {
    label: 'Grunt roślinny / humus',
    depth: '0 – 40 cm',
    background: 'rgba(60,35,15,0.65)',
    textColor: 'rgba(180,140,100,0.9)',
  },
  {
    label: 'Piasek żółty średnioziarnisty',
    depth: '40 – 90 cm',
    background: 'rgba(140,105,35,0.35)',
    textColor: 'rgba(180,150,80,0.8)',
  },
  {
    label: 'Piasek drobny szary',
    depth: '90 – 160 cm',
    background: 'rgba(110,90,45,0.18)',
    textColor: 'rgba(237, 237, 237, 0.7)',
  },
  {
    label: 'Piasek z żwirem',
    depth: '160 – 220 cm',
    background: 'rgba(90,75,40,0.22)',
    textColor: 'rgba(237, 237, 237, 0.7)',
  },
  {
    label: 'Wody gruntowe',
    depth: '≈ 120 cm n.p.t.',
    background: 'rgba(30,60,140,0.28)',
    textColor: 'rgba(219, 230, 245, 0.9)',
    water: true,
  },
]

const RISKS: Risk[] = [
  { status: 'warning', text: 'Wody gruntowe płytko (1.2 m) — ryzyko podtopień piwnicy' },
  { status: 'success', text: 'Nośność gruntu wystarczająca dla zabudowy jednorodzinnej' },
  { status: 'warning', text: 'Zalecany fundament płytowy lub palowy' },
  { status: 'success', text: 'Poza zasięgiem osuwisk (SOPO)' },
]

const DATA_SOURCES = ['PIG-PIB', 'SOPO']

export const TabGeologia = () => (
  <div className="grid min-h-[220px] min-[400px]:min-h-[272px] grid-cols-2">
    <div className="flex flex-col border-r border-border">
      <div className="border-b border-border px-3.5 py-2.5">
        <p className="mb-px text-[0.66rem] font-semibold text-muted-foreground">Profil glebowy</p>
        <p className="text-[0.58rem] text-faint">PIG-PIB · otwór nr 42817 (385 m)</p>
      </div>
      <div className="flex-1 overflow-hidden">
        {LAYERS.map(({ label, depth, background, textColor, water }, i) => (
          <div
            key={label}
            className={`relative flex items-center justify-between px-3.5 py-2 ${i < LAYERS.length - 1 ? 'border-b border-white/[0.04]' : ''}`}
            style={{ background }}
          >
            {water && (
              <div
                className="absolute inset-x-0 top-0 h-px shadow-[0_0_8px_rgba(80,130,210,0.4)]"
                style={{ background: 'rgba(80,130,210,0.5)' }}
              />
            )}
            <span className="flex-1 text-[0.62rem]" style={{ color: textColor }}>
              {label}
            </span>
            <span className="ml-2 whitespace-nowrap font-mono text-[0.58rem] text-faint">
              {depth}
            </span>
          </div>
        ))}
      </div>
    </div>

    <div className="flex flex-col">
      <div className="flex items-center border-b border-border px-3.5 py-2.5">
        <span className="rounded-full border border-warning/25 bg-warning/10 px-2.5 py-1 text-[0.6rem] text-warning">
          Wymaga uwagi
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-2.5 px-3.5 py-2.5">
        {RISKS.map(({ status, text }) => (
          <div key={text} className="flex items-start gap-2">
            <StatusDot status={status} className="mt-0.5" />
            <p className="text-[0.65rem] leading-snug text-muted-foreground">{text}</p>
          </div>
        ))}
      </div>
      <div className="flex items-center gap-1.5 border-t border-border px-3.5 py-2">
        <span className="text-[0.55rem] text-faint">Dane:</span>
        {DATA_SOURCES.map(source => (
          <span
            key={source}
            className="rounded border border-border-dim bg-raised px-[7px] py-0.5 text-[0.55rem] text-faint"
          >
            {source}
          </span>
        ))}
      </div>
    </div>
  </div>
)
