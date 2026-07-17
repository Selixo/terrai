type Zone = {
  id: string
  color: string
  textColor: string
  x: string
  y: string
  w: string
  h: string
}

type Rule = {
  label: string
  value: string
}

const ZONES: Zone[] = [
  {
    id: 'MN1',
    color: 'rgba(45,92,56,0.35)',
    textColor: 'rgba(252, 252, 252, 0.95)',
    x: '6%',
    y: '8%',
    w: '34%',
    h: '48%',
  },
  {
    id: 'MN2',
    color: 'rgba(38,72,46,0.45)',
    textColor: 'rgba(252, 252, 252, 0.95)',
    x: '6%',
    y: '60%',
    w: '22%',
    h: '30%',
  },
  {
    id: 'U',
    color: 'rgba(40,60,100,0.35)',
    textColor: 'rgba(252, 252, 252, 0.95)',
    x: '42%',
    y: '8%',
    w: '20%',
    h: '36%',
  },
  {
    id: 'ZL',
    color: 'rgba(30,60,30,0.5)',
    textColor: 'rgba(252, 252, 252, 0.95)',
    x: '64%',
    y: '8%',
    w: '29%',
    h: '82%',
  },
  {
    id: 'KDL',
    color: 'rgba(80,80,80,0.2)',
    textColor: 'rgba(252, 252, 252, 0.95)',
    x: '30%',
    y: '52%',
    w: '6%',
    h: '38%',
  },
]

const RULES: Rule[] = [
  { label: 'Max. wys. zabudowy', value: '9 m (2 kondygnacje)' },
  { label: 'Max. pow. zabudowy', value: '30% powierzchni działki' },
  { label: 'Min. pow. biologicznie czynna', value: '50%' },
  { label: 'Linia zabudowy', value: '6 m od granicy drogi' },
]

const LEGEND: Array<{ id: string; bg: string }> = [
  { id: 'MN1', bg: 'rgba(45,92,56,0.6)' },
  { id: 'U', bg: 'rgba(40,60,100,0.5)' },
  { id: 'ZL', bg: 'rgba(30,60,30,0.6)' },
  { id: 'KDL', bg: 'rgba(80,80,80,0.4)' },
]

export const TabMPZP = () => (
  <div className="grid min-h-[220px] min-[400px]:min-h-[272px] grid-cols-2">
    <div className="relative overflow-hidden border-r border-border bg-[#070D08]">
      <div className="absolute inset-0">
        {ZONES.map(({ id, color, textColor, x, y, w, h }) => (
          <div
            key={id}
            className="absolute flex items-center justify-center border border-white/[0.06]"
            style={{ left: x, top: y, width: w, height: h, background: color }}
          >
            <span className="font-mono text-[0.6rem] font-bold" style={{ color: textColor }}>
              {id}
            </span>
          </div>
        ))}

        <div
          className="absolute"
          style={{
            left: '30%',
            top: '20%',
            width: '10%',
            height: '30%',
            background: 'rgba(212,152,62,0.15)',
            border: '1.5px dashed rgba(212,152,62,0.85)',
            boxShadow: 'inset 0 0 16px rgba(212,152,62,0.08)',
          }}
        >
          <span className="absolute -bottom-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap font-mono text-[0.45rem] text-brand">
            138/4
          </span>
        </div>
      </div>

      <p className="absolute inset-x-0 bottom-[7px] text-center font-mono text-[0.5rem] text-faint">
        MPZP — Mszczonów · uchwalony 2019
      </p>
    </div>

    <div className="flex flex-col">
      <div className="border-b border-border px-3.5 py-2.5">
        <p className="mb-px text-[0.66rem] font-semibold text-success">MN1 — Strefa obowiązuje</p>
        <p className="text-[0.58rem] text-faint">Plan miejscowy uchwalony · brak WZ</p>
      </div>

      <ul className="flex flex-1 flex-col gap-2.5 px-3.5 py-2.5">
        {RULES.map(({ label, value }) => (
          <li key={label}>
            <p className="mb-0.5 text-[0.55rem] text-faint">{label}</p>
            <p className="text-[0.65rem] font-medium text-muted-foreground">{value}</p>
          </li>
        ))}
      </ul>

      <div className="flex flex-wrap gap-2 border-t border-border px-3.5 py-2">
        {LEGEND.map(({ id, bg }) => (
          <span key={id} className="flex items-center gap-1 text-[0.55rem] text-faint">
            <span className="size-2.5 shrink-0 rounded-[2px]" style={{ background: bg }} />
            {id}
          </span>
        ))}
      </div>
    </div>
  </div>
)
