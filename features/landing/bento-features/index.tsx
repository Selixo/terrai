import { cn } from '@/lib/utils'

const Card = ({ className, children }: { className?: string; children: React.ReactNode }) => (
  <div
    className={cn(
      'relative flex flex-col overflow-hidden rounded-2xl border border-border bg-card',
      className
    )}
  >
    {children}
  </div>
)

const SOURCES = [
  { id: 'EGIB', desc: 'Własność, powierzchnia, klasa gruntu' },
  { id: 'ISOK', desc: 'Strefy zalewowe Q10/Q100/Q500' },
  { id: 'GEOPORTAL', desc: 'MPZP, Natura 2000, linie WN' },
  { id: 'PIG-PIB', desc: 'Geologia, wody gruntowe, SOPO' },
  { id: 'BDOT10k', desc: 'Media, drogi, odległości' },
  { id: 'ULDK', desc: 'Identyfikator i granice działki' },
] as const

const SourcesCard = () => (
  <Card className="lg:col-span-2 lg:row-span-2">
    <div className="flex flex-1 flex-col p-6">
      <p className="mb-1 text-[0.68rem] uppercase tracking-widest text-brand">
        Dane z 10+ rejestrów
      </p>
      <h3 className="mb-2 font-display text-3xl font-normal text-foreground">
        Tylko oficjalne źródła rządowe
      </h3>
      <p className="mb-8 max-w-sm text-[0.83rem] leading-relaxed text-faint">
        Nie scraping, nie estymacje. Każda informacja pochodzi z konkretnego rejestru publicznego —
        razem ze wskazaniem źródła.
      </p>

      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {SOURCES.map(({ id, desc }) => (
          <li
            key={id}
            className="flex items-start gap-3 rounded-xl border border-border bg-raised p-3.5"
          >
            <span className="mt-px flex size-1.5 shrink-0 translate-y-[5px] rounded-full bg-success shadow-[0_0_6px_rgba(100,149,117,0.5)]" />
            <div>
              <p className="mb-0.5 text-[0.75rem] font-semibold text-foreground">{id}</p>
              <p className="text-[0.68rem] leading-snug text-faint">{desc}</p>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex items-center gap-2 rounded-xl border border-border-dim bg-raised px-4 py-3">
        <span className="size-1.5 rounded-full bg-success shadow-[0_0_6px_rgba(100,149,117,0.5)]" />
        <p className="text-[0.72rem] text-faint">
          Dane odświeżane co <span className="text-brand">24–72 h</span> bezpośrednio z API
          rejestrów
        </p>
      </div>
    </div>
  </Card>
)

const CHECKLIST = [
  'Czy teren jest objęty MPZP?',
  'Co można wybudować i jak wysoko?',
  'Czy działka leży w strefie zalewowej?',
  'Czy media są w zasięgu drogi?',
  'Jakie są ryzyka prawne i geodezyjne?',
] as const

const UseCaseCard = () => (
  <Card className="p-6">
    <p className="mb-1 text-[0.68rem] uppercase tracking-widest text-brand">Dla kupującego</p>
    <h3 className="mb-2 font-display text-2xl font-normal text-foreground">
      Zanim podpiszesz umowę
    </h3>
    <p className="mb-5 text-[0.8rem] leading-relaxed text-faint">
      Odpowiadamy na pytania, które powinieneś zadać przed zakupem — zamiast dowiedzieć się po
      fakcie.
    </p>
    <ul className="space-y-2.5">
      {CHECKLIST.map(q => (
        <li key={q} className="flex items-start gap-2.5">
          <span className="mt-[3px] size-1.5 shrink-0 rounded-full bg-brand" />
          <span className="text-[0.78rem] leading-snug text-muted-foreground">{q}</span>
        </li>
      ))}
    </ul>
  </Card>
)

const SPEED_COMPARISON = [
  { label: 'Terrai', time: '60 sek.', width: '10%', highlight: true },
  { label: 'Geodeta', time: '2–4 tyg.', width: '55%', highlight: false },
  { label: 'Wniosek WZ', time: '30–90 dni', width: '100%', highlight: false },
] as const

const SpeedCard = () => (
  <Card className="p-6">
    <p className="mb-3 text-[0.68rem] uppercase tracking-widest text-brand">Szybkość</p>
    <div className="mb-1 flex items-baseline gap-1.5">
      <span className="font-display text-6xl font-normal leading-none text-foreground">60</span>
      <span className="text-xl text-faint">sek.</span>
    </div>
    <p className="mb-6 text-[0.8rem] text-faint">zamiast tygodni czekania</p>

    <div className="space-y-3">
      {SPEED_COMPARISON.map(({ label, time, width, highlight }) => (
        <div key={label}>
          <div className="mb-1.5 flex items-center justify-between">
            <span
              className={cn(
                'text-[0.7rem]',
                highlight ? 'font-medium text-foreground' : 'text-faint'
              )}
            >
              {label}
            </span>
            <span
              className={cn('text-[0.7rem] tabular-nums', highlight ? 'text-brand' : 'text-faint')}
            >
              {time}
            </span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-border-dim">
            <div
              className={cn('h-full rounded-full', highlight ? 'bg-brand' : 'bg-border')}
              style={{ width }}
            />
          </div>
        </div>
      ))}
    </div>
  </Card>
)

const PRICE_COMPARISON = [
  { label: 'Terrai', price: 'od 49 zł', note: 'PDF na miejscu', highlight: true },
  { label: 'Geodeta', price: '300–800 zł', note: '+ czas oczekiwania', highlight: false },
  { label: 'Prawnik', price: '200–500 zł', note: 'tylko analiza formalna', highlight: false },
] as const

const PriceCard = () => (
  <Card className="p-6">
    <p className="mb-3 text-[0.68rem] uppercase tracking-widest text-brand">Koszt</p>
    <div className="mb-1 flex items-baseline gap-1">
      <span className="font-display text-5xl font-normal leading-none text-foreground">49</span>
      <span className="text-lg text-faint">zł</span>
    </div>
    <p className="mb-6 text-[0.8rem] text-faint">jednorazowo, bez subskrypcji</p>

    <ul className="space-y-2.5">
      {PRICE_COMPARISON.map(({ label, price, note, highlight }) => (
        <li
          key={label}
          className={cn(
            'flex items-center justify-between rounded-xl border px-3.5 py-3',
            highlight ? 'border-brand/25 bg-brand/[0.06]' : 'border-border bg-raised'
          )}
        >
          <div>
            <p
              className={cn(
                'text-[0.72rem] font-medium',
                highlight ? 'text-brand' : 'text-foreground'
              )}
            >
              {label}
            </p>
            <p className="text-[0.62rem] text-faint">{note}</p>
          </div>
          <span
            className={cn(
              'text-[0.8rem] font-semibold tabular-nums',
              highlight ? 'text-brand' : 'text-faint'
            )}
          >
            {price}
          </span>
        </li>
      ))}
    </ul>
  </Card>
)

const PLOT_COVERAGE = [
  { label: 'Działki budowlane', count: '~4.2 mln' },
  { label: 'Działki rolne', count: '~18.5 mln' },
  { label: 'Tereny leśne i inne', count: '~15.3 mln' },
] as const

const CoverageCard = () => (
  <Card className="p-6">
    <p className="mb-3 text-[0.68rem] uppercase tracking-widest text-brand">Zasięg</p>
    <div className="mb-1">
      <span className="font-display text-5xl font-normal leading-none text-foreground">38 mln</span>
    </div>
    <p className="mb-6 text-[0.8rem] text-faint">działek w całej Polsce</p>

    <ul className="space-y-2">
      {PLOT_COVERAGE.map(({ label, count }) => (
        <li
          key={label}
          className="flex items-center justify-between rounded-lg border border-border bg-raised px-3 py-2.5"
        >
          <span className="text-[0.7rem] text-faint">{label}</span>
          <span className="text-[0.72rem] font-medium tabular-nums text-faint">{count}</span>
        </li>
      ))}
    </ul>
  </Card>
)

const FRICTION_POINTS = [
  { label: 'Bez zakładania konta', sub: 'konto opcjonalne, nie wymagane' },
  { label: 'Płatność kartą', sub: 'Przelewy24 · BLIK · Apple Pay' },
  { label: 'PDF od razu', sub: 'raport gotowy w ~60 sek.' },
  { label: 'Dostęp dożywotni', sub: 'wróć do raportu w każdej chwili' },
] as const

const NoFrictionCard = () => (
  <Card className="p-6">
    <p className="mb-1 text-[0.68rem] uppercase tracking-widest text-brand">Prostota</p>
    <h3 className="mb-2 font-display text-2xl font-normal text-foreground">
      Wpisz adres, kup, pobierz
    </h3>
    <p className="mb-5 text-[0.8rem] leading-relaxed text-faint">
      Żadnych formularzy, żadnego czekania na odpowiedź, żadnej rejestracji.
    </p>

    <ul className="space-y-2.5">
      {FRICTION_POINTS.map(({ label, sub }, i) => (
        <li key={label} className="flex items-start gap-3">
          <span className="flex size-5 shrink-0 items-center justify-center rounded-full border border-brand/30 bg-brand/[0.08] text-[0.6rem] font-semibold text-brand">
            {i + 1}
          </span>
          <div>
            <p className="text-[0.75rem] font-medium text-foreground">{label}</p>
            <p className="text-[0.65rem] text-faint">{sub}</p>
          </div>
        </li>
      ))}
    </ul>
  </Card>
)

export const BentoFeatures = () => (
  <section id="features" aria-labelledby="features-heading" className="py-24">
    <div className="mx-auto w-full max-w-[1200px] px-6 md:px-12">
      <div className="mb-14 max-w-lg">
        <p className="mb-3 text-[0.72rem] uppercase tracking-[0.12em] text-brand">
          Dlaczego Terrai
        </p>
        <h2
          id="features-heading"
          className="mb-4 font-display text-5xl font-normal leading-[1.1] text-foreground"
        >
          Wiedza zanim
          <br className="hidden sm:block" /> wydasz pieniądze
        </h2>
        <p className="text-[1rem] leading-relaxed text-muted-foreground">
          Raport który zastępuje geodetę, prawnika i tygodnie czekania — za ułamek ceny.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        <SourcesCard />
        <UseCaseCard />
        <SpeedCard />
        <PriceCard />
        <CoverageCard />
        <NoFrictionCard />
      </div>
    </div>
  </section>
)
