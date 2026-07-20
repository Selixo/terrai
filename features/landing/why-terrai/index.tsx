import { Check, X } from 'lucide-react'

// ─── Comparison table ─────────────────────────────────────────────────────────

type ComparisonRow = {
  label: string
  terrai: string
  geodeta: string
  wz: string
}

const ROWS: ComparisonRow[] = [
  { label: 'Czas oczekiwania', terrai: '~60 sekund', geodeta: '2–4 tygodnie', wz: '30–90 dni' },
  { label: 'Koszt', terrai: 'od 49 zł', geodeta: '300–800 zł', wz: 'opłata + czas' },
  {
    label: 'Rejestracja',
    terrai: 'nie wymagana',
    geodeta: 'umowa zlecenia',
    wz: 'wizyta w urzędzie',
  },
  {
    label: 'Raport online',
    terrai: 'PDF od razu',
    geodeta: 'papierowy / scan',
    wz: 'decyzja pisemna',
  },
  { label: 'Aktualność danych', terrai: '24–72 h', geodeta: 'data pomiaru', wz: 'data decyzji' },
  {
    label: 'Pokrycie Polski',
    terrai: '38 mln działek',
    geodeta: 'teren zlecenia',
    wz: 'jedna działka',
  },
]

const HEADERS = ['', 'Terrai', 'Geodeta', 'Wniosek WZ'] as const

const ComparisonTable = () => (
  <div className="overflow-hidden rounded-2xl border border-border">
    {/* Header */}
    <div className="grid grid-cols-4 border-b border-border bg-raised">
      {HEADERS.map((h, i) => (
        <div
          key={h}
          className={`px-4 py-3 text-[0.72rem] font-medium ${
            i === 0 ? 'text-faint' : i === 1 ? 'text-brand' : 'text-faint'
          }`}
        >
          {i === 1 && (
            <span className="mr-1.5 inline-flex size-1.5 rounded-full bg-brand align-middle" />
          )}
          {h}
        </div>
      ))}
    </div>

    {/* Rows */}
    {ROWS.map((row, i) => (
      <div
        key={row.label}
        className={`grid grid-cols-4 ${i < ROWS.length - 1 ? 'border-b border-border' : ''}`}
      >
        <div className="px-4 py-3.5 text-[0.75rem] text-faint">{row.label}</div>
        <div className="bg-brand/[0.04] px-4 py-3.5 text-[0.75rem] font-medium text-foreground">
          {row.terrai}
        </div>
        <div className="px-4 py-3.5 text-[0.75rem] text-muted-foreground">{row.geodeta}</div>
        <div className="px-4 py-3.5 text-[0.75rem] text-muted-foreground">{row.wz}</div>
      </div>
    ))}
  </div>
)

// ─── Testimonials ─────────────────────────────────────────────────────────────

type Testimonial = {
  quote: string
  name: string
  role: string
  initials: string
  avatarClass: string
}

const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      'Przed podpisaniem umowy zamówiłem raport w piątek wieczór. Okazało się, że działka leży w strefie zalewowej Q100 — sprzedający o tym nie wiedział. Uratowałem 320 000 zł.',
    name: 'Krzysztof W.',
    role: 'Kupujący działkę pod dom',
    initials: 'KW',
    avatarClass: 'bg-[#2a3a2b] text-[#7aaa7a]',
  },
  {
    quote:
      'Jako agent pokazuję Terrai każdemu klientowi na pierwszym spotkaniu. Zamiast tłumaczyć co to MPZP, daję im raport. Oszczędzamy czas i transakcje idą sprawniej.',
    name: 'Agnieszka M.',
    role: 'Agent nieruchomości · Warszawa',
    initials: 'AM',
    avatarClass: 'bg-[#312a3a] text-[#9a7abc]',
  },
  {
    quote:
      'Oceniam 10–15 działek miesięcznie. Geodeta na każdą to minimum 2 tygodnie i 500 zł. Terrai daje mi wstępną selekcję w godzinę — potem zlecam szczegółowe badania tylko tym wartym uwagi.',
    name: 'Piotr K.',
    role: 'Deweloper · Trójmiasto',
    initials: 'PK',
    avatarClass: 'bg-[#3a2d2a] text-[#bc8a7a]',
  },
]

const TestimonialCard = ({ quote, name, role, initials, avatarClass }: Testimonial) => (
  <figure className="mb-4 flex flex-col break-inside-avoid overflow-hidden rounded-2xl border border-border bg-card p-6">
    {/* Stars */}
    <div className="mb-4 flex gap-0.5" aria-label="Ocena 5 na 5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          className="size-3.5 text-brand"
          viewBox="0 0 16 16"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M8 1l1.8 3.6L14 5.3l-3 2.9.7 4.1L8 10.4l-3.7 1.9.7-4.1-3-2.9 4.2-.7z" />
        </svg>
      ))}
    </div>

    <blockquote className="mb-5 flex-1 text-[0.83rem] leading-relaxed text-muted-foreground">
      {quote}
    </blockquote>

    <figcaption className="flex items-center gap-3">
      <div
        className={`flex size-8 shrink-0 items-center justify-center rounded-full text-[0.6rem] font-semibold ${avatarClass}`}
        aria-hidden="true"
      >
        {initials}
      </div>
      <div>
        <p className="text-[0.78rem] font-medium text-foreground">{name}</p>
        <p className="text-[0.65rem] text-faint">{role}</p>
      </div>
    </figcaption>
  </figure>
)

// ─── Key advantages (above table) ────────────────────────────────────────────

const ADVANTAGES = [
  { pro: true, text: 'Dane z oficjalnych rejestrów rządowych' },
  { pro: true, text: 'Bez geodety, bez urzędu, bez czekania' },
  { pro: true, text: 'Raport prawnie wiarygodny — źródła podane' },
  { pro: false, text: 'Nie zastępuje operatu szacunkowego' },
  { pro: false, text: 'Nie zawiera badań fizycznych gruntu' },
] as const

// ─── Section ──────────────────────────────────────────────────────────────────

export const WhyTerrai = () => (
  <section id="why-terrai" aria-labelledby="why-terrai-heading" className="py-24">
    <div className="mx-auto w-full max-w-[1200px] px-6 md:px-12">
      {/* Heading */}
      <div className="mb-16 max-w-lg">
        <p className="mb-3 text-[0.72rem] uppercase tracking-[0.12em] text-brand">
          Dlaczego Terrai
        </p>
        <h2
          id="why-terrai-heading"
          className="mb-4 font-display text-5xl font-normal leading-[1.1] text-foreground"
        >
          Tańsze, szybsze
          <br className="hidden sm:block" /> i bardziej aktualne
        </h2>
        <p className="text-[1rem] leading-relaxed text-muted-foreground">
          Terrai nie zastępuje geodety przy budowie — ale zastępuje go przy podjęciu decyzji o
          zakupie.
        </p>
      </div>

      {/* Comparison + advantages */}
      <div className="mb-20 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_280px]">
        <ComparisonTable />

        <div className="flex flex-col justify-center gap-3">
          <p className="mb-1 text-[0.68rem] uppercase tracking-widest text-faint">
            Co obejmuje raport
          </p>
          {ADVANTAGES.map(({ pro, text }) => (
            <div key={text} className="flex items-start gap-2.5">
              <span
                className={`mt-px flex size-4 shrink-0 items-center justify-center rounded-full ${
                  pro ? 'bg-success/15 text-success' : 'bg-raised text-faint'
                }`}
              >
                {pro ? (
                  <Check className="size-2.5" aria-hidden="true" />
                ) : (
                  <X className="size-2.5" aria-hidden="true" />
                )}
              </span>
              <span
                className={`text-[0.78rem] leading-snug ${pro ? 'text-foreground' : 'text-faint'}`}
              >
                {text}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Testimonials */}
      <div className="mb-10">
        <p className="mb-8 text-[0.72rem] uppercase tracking-[0.12em] text-faint">
          Co mówią użytkownicy
        </p>
        <div className="columns-1 gap-4 md:columns-2 lg:columns-3">
          {TESTIMONIALS.map(t => (
            <TestimonialCard key={t.name} {...t} />
          ))}
        </div>
      </div>
    </div>
  </section>
)
