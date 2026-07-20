import { ArrowRight, FileText, MapPin, Zap } from 'lucide-react'
import { type ReactNode } from 'react'

// ─── Types ────────────────────────────────────────────────────────────────────

type Step = {
  number: string
  icon: ReactNode
  title: string
  description: string
  detail: ReactNode
}

// ─── Step details (visual accents inside each card) ───────────────────────────

const AddressDetail = () => (
  <div className="rounded-xl border border-border bg-background px-4 py-3">
    <p className="mb-2 text-[0.6rem] uppercase tracking-widest text-faint">Wpisz działkę</p>
    <div className="flex items-center gap-2">
      <MapPin className="size-3.5 shrink-0 text-faint" />
      <span className="truncate text-[0.78rem] text-muted-foreground">ul. Polna 12, Mszczonów</span>
    </div>
    <div className="mt-2 flex items-center gap-2">
      <span className="text-[0.6rem] text-faint">lub</span>
      <span className="font-mono text-[0.72rem] text-muted-foreground">141201_2.0138.4</span>
    </div>
  </div>
)

const ANALYSIS_SOURCES = [
  { id: 'EGIB', done: true },
  { id: 'ISOK', done: true },
  { id: 'MPZP', done: true },
  { id: 'PIG-PIB', done: false },
  { id: 'BDOT10k', done: false },
  { id: 'ULDK', done: false },
] as const

const AnalysisDetail = () => (
  <div className="rounded-xl border border-border bg-background p-3">
    <div className="mb-2.5 flex items-center justify-between">
      <p className="text-[0.6rem] uppercase tracking-widest text-faint">Analizuję rejestry…</p>
      <span className="font-display text-lg leading-none text-brand">
        58<span className="text-[0.6rem] text-faint"> sek</span>
      </span>
    </div>
    <div className="grid grid-cols-3 gap-1.5">
      {ANALYSIS_SOURCES.map(({ id, done }) => (
        <div
          key={id}
          className="flex items-center gap-1.5 rounded-lg border px-2 py-1.5 text-[0.6rem] transition-colors"
          style={
            done
              ? {
                  borderColor: 'rgba(100,149,117,0.3)',
                  background: 'rgba(100,149,117,0.07)',
                  color: '#649575',
                }
              : { borderColor: 'var(--border)', background: 'var(--raised)', color: 'var(--faint)' }
          }
        >
          <span
            className="size-1.5 shrink-0 rounded-full"
            style={{ background: done ? '#649575' : 'var(--border-dim)' }}
          />
          {id}
        </div>
      ))}
    </div>
  </div>
)

const PdfDetail = () => (
  <div className="rounded-xl border border-border-dim bg-background p-3">
    <div className="mb-3 flex items-center gap-2.5">
      <div className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-brand/20 bg-brand/[0.07]">
        <FileText className="size-4 text-brand" />
      </div>
      <div className="min-w-0">
        <p className="truncate text-[0.72rem] font-medium text-foreground">
          Raport_138_4_Mszczonów.pdf
        </p>
        <p className="text-[0.62rem] text-faint">2.4 MB · 24 strony</p>
      </div>
    </div>
    <div className="flex gap-2">
      <span className="flex-1 rounded-md border border-border bg-raised px-2.5 py-1.5 text-center text-[0.65rem] text-faint">
        Podgląd
      </span>
      <span className="flex-1 rounded-md bg-brand px-2.5 py-1.5 text-center text-[0.65rem] font-semibold text-background">
        Pobierz PDF
      </span>
    </div>
  </div>
)

// ─── Steps data ───────────────────────────────────────────────────────────────

const STEPS: Step[] = [
  {
    number: '01',
    icon: <MapPin className="size-4" />,
    title: 'Wpisz adres działki',
    description:
      'Podaj adres lub numer ewidencyjny. Obsługujemy każdą z 38 milionów działek w Polsce — bez rejestracji.',
    detail: <AddressDetail />,
  },
  {
    number: '02',
    icon: <Zap className="size-4" />,
    title: 'Analizujemy w 60 sekund',
    description:
      'Po jednorazowej płatności (od 49 zł) pobieramy dane z 10+ oficjalnych rejestrów i budujemy pełny raport z oceną AI.',
    detail: <AnalysisDetail />,
  },
  {
    number: '03',
    icon: <FileText className="size-4" />,
    title: 'Pobierasz raport PDF',
    description:
      'Plik PDF dostępny od razu i przechowywany bezterminowo na Twoim koncie. Możesz wrócić w każdej chwili.',
    detail: <PdfDetail />,
  },
]

// ─── Section ──────────────────────────────────────────────────────────────────

export const HowItWorks = () => (
  <section id="how-it-works" aria-labelledby="how-it-works-heading" className="py-24">
    <div className="mx-auto w-full max-w-[1200px] px-6 md:px-12">
      <div className="mb-16 max-w-lg">
        <p className="mb-3 text-[0.72rem] uppercase tracking-[0.12em] text-brand">Jak to działa</p>
        <h2
          id="how-it-works-heading"
          className="mb-4 font-display text-5xl font-normal leading-[1.1] text-foreground"
        >
          Trzy kroki
          <br className="hidden sm:block" /> do gotowego raportu
        </h2>
        <p className="text-[1rem] leading-relaxed text-muted-foreground">
          Bez wizyt w urzędach, bez geodety, bez czekania tygodniami.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {STEPS.map((step, i) => (
          <div key={step.number} className="relative flex flex-col">
            {/* Connector line between steps (desktop only) */}
            {i < STEPS.length - 1 && (
              <div
                className="absolute left-full top-5 z-10 hidden w-6 -translate-y-1/2 items-center md:flex"
                aria-hidden="true"
              >
                <div className="h-px w-full bg-border-dim" />
                <ArrowRight className="absolute -right-1 size-3 text-faint" />
              </div>
            )}

            {/* Step header */}
            <div className="mb-5 flex items-center gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-brand/25 bg-brand/[0.07] text-brand">
                {step.icon}
              </div>
              <span className="font-mono text-[0.65rem] font-semibold tracking-widest text-faint">
                {step.number}
              </span>
            </div>

            {/* Text */}
            <h3 className="mb-2 text-[1rem] font-medium text-foreground">{step.title}</h3>
            <p className="mb-6 text-[0.83rem] leading-relaxed text-faint">{step.description}</p>

            {/* Visual detail */}
            <div className="mt-auto">{step.detail}</div>
          </div>
        ))}
      </div>
    </div>
  </section>
)
