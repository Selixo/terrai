const STATS = [
  { value: '10+', label: 'działek sprawdzonych' },
  { value: '10+', label: 'źródeł urzędowych' },
  { value: '60 sek', label: 'czas generowania' },
  { value: '4.9/5', label: 'ocena użytkowników' },
] as const

export const Divider = () => (
  <div className="border-y border-border">
    <div className="mx-auto grid w-full max-w-[1200px] grid-cols-2 px-6 md:grid-cols-4 md:px-12">
      {STATS.map(({ value, label }, i) => (
        <div
          key={label}
          className="flex flex-col items-center gap-1 px-6 py-8 text-center [&:not(:last-child)]:border-r [&:not(:last-child)]:border-border"
        >
          <span className="font-display text-3xl font-normal text-brand">{value}</span>
          <span className="text-[0.75rem] text-faint">{label}</span>
        </div>
      ))}
    </div>
  </div>
)
