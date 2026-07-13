import Link from 'next/link'

export const Logo = () => (
  <Link href="/" className="flex items-center gap-2.5" aria-label="Terrai — strona główna">
    <div
      className="flex h-7 w-7 items-center justify-center rounded-lg bg-gold shadow-[0_0_16px_rgb(212_152_62_/_0.35)]"
      aria-hidden="true"
    >
      <svg width="13" height="12" viewBox="0 0 13 12" fill="none">
        <path
          d="M1 9.5L4 4.5l2.5 3L8.5 3l3.5 6.5H1z"
          stroke="#07090A"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
      </svg>
    </div>
    <span className="font-display text-[1.2rem] font-medium tracking-tight text-foreground">
      Terrai
    </span>
  </Link>
)
