'use client'

import { useState } from 'react'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ArrowRight, MapPin } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { APP_ROUTES } from '@/lib/config/nav'

export const HeroSearch = () => {
  const [query, setQuery] = useState('')
  const [error, setError] = useState('')
  const router = useRouter()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const trimmed = query.trim()
    if (!trimmed) {
      setError('Wpisz adres lub numer ewidencyjny działki')
      return
    }
    if (trimmed.length < 3) {
      setError('Wpisz przynajmniej 3 znaki')
      return
    }
    router.push(`/raporty/nowy?q=${encodeURIComponent(trimmed)}`)
  }

  const handleBlur = () => {
    if (!query.trim()) setError('Wpisz adres lub numer ewidencyjny działki')
  }

  return (
    <div className="@container">
      <form onSubmit={handleSubmit} noValidate role="search">
        <label
          htmlFor="parcel-search"
          className="mb-2.5 block text-[0.72rem] uppercase tracking-[0.1em] text-faint"
        >
          Wpisz adres lub numer ewidencyjny działki
        </label>

        <div
          className={cn(
            'flex flex-col gap-1.5 rounded-2xl border bg-surface p-1.5 shadow-[0_8px_40px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.03)] transition-colors @[500px]:flex-row',
            error ? 'border-destructive/60' : 'border-border-dim'
          )}
        >
          <div className="flex flex-1 items-center gap-3 rounded-[11px] bg-white/[0.025] px-4 py-2.5">
            <MapPin className="size-4 shrink-0 text-faint" aria-hidden="true" />
            <input
              id="parcel-search"
              type="text"
              value={query}
              required
              minLength={3}
              onChange={e => {
                setQuery(e.target.value)
                if (error) setError('')
              }}
              onBlur={handleBlur}
              placeholder="np. ul. Polna 12, Mszczonów lub 141201_2.0138.4"
              aria-describedby={error ? 'parcel-search-error' : undefined}
              aria-invalid={!!error}
              className="min-w-0 flex-1 bg-transparent text-[0.9rem] text-foreground caret-brand placeholder:text-faint focus:outline-none"
            />
          </div>

          <Button
            type="submit"
            variant="primary"
            className="h-auto w-full justify-center rounded-[11px] px-5 py-3 text-[0.9rem] font-medium @[500px]:w-auto"
          >
            Sprawdź działkę
            <ArrowRight className="size-3.5" />
          </Button>
        </div>

        {error && (
          <p
            id="parcel-search-error"
            role="alert"
            className="mt-1.5 pl-1 text-[0.75rem] text-error"
          >
            {error}
          </p>
        )}
      </form>

      <div className="mt-3.5 flex items-center gap-3">
        <div className="h-px flex-1 bg-border" aria-hidden="true" />
        <Link
          href={APP_ROUTES.MAP}
          className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-border-dim bg-raised px-3.5 py-1.5 text-[0.78rem] text-faint transition-colors hover:border-input hover:text-muted-foreground"
        >
          <MapPin className="size-3" aria-hidden="true" />
          lub wskaż na mapie
          <ArrowRight className="size-2.5" />
        </Link>
        <div className="h-px flex-1 bg-border" aria-hidden="true" />
      </div>
    </div>
  )
}
