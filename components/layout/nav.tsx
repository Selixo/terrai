'use client'

import { useEffect, useMemo, useState } from 'react'

import Link from 'next/link'
import { Menu } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Logo } from '@/components/ui/logo'
import { Sheet, SheetContent, SheetTitle } from '@/components/ui/sheet'
import { SkipLink } from '@/components/ui/skip-link'
import { useSectionObserver } from '@/hooks/use-section-observer'
import { NAV_AUTH, NAV_LINKS } from '@/lib/config/nav'
import { cn } from '@/lib/utils'

const NavLinks = ({ activeId, onSelect }: { activeId: string; onSelect?: () => void }) =>
  NAV_LINKS.map(({ label, href }) => {
    const isActive = activeId === href.slice(1)
    return (
      <li key={href}>
        <Link
          href={href}
          aria-current={isActive ? 'true' : undefined}
          onClick={onSelect}
          className={cn(
            'flex items-center gap-1.5 text-sm transition-colors hover:text-foreground',
            isActive ? 'text-foreground' : 'text-muted-foreground'
          )}
        >
          {isActive && <span className="size-1 rounded-full bg-brand" aria-hidden="true" />}
          {label}
        </Link>
      </li>
    )
  })

export const Nav = () => {
  const [open, setOpen] = useState(false)
  const sectionIds = useMemo(() => NAV_LINKS.map(({ href }) => href.slice(1)), [])

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)')
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) setOpen(false)
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const activeId = useSectionObserver(sectionIds)

  return (
    <>
      <SkipLink />

      <nav
        aria-label="Główna nawigacja"
        className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/90 backdrop-blur-lg"
      >
        <div className="mx-auto flex h-19 w-full max-w-[1200px] items-center justify-between px-6 md:px-12">
          <Logo />

          <ul className="hidden list-none items-center gap-8 md:flex" role="list">
            <NavLinks activeId={activeId} />
          </ul>

          <div className="hidden items-center gap-2.5 md:flex">
            <Button variant="ghost" render={<Link href={NAV_AUTH.login} />} nativeButton={false}>
              Zaloguj się
            </Button>
            <Button variant="primary" render={<Link href={NAV_AUTH.cta} />} nativeButton={false}>
              Sprawdź działkę
            </Button>
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            aria-label="Otwórz menu"
            aria-expanded={open}
            onClick={() => setOpen(true)}
          >
            <Menu size={20} />
          </Button>
        </div>
      </nav>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="right" className="flex w-72 flex-col bg-card px-6 py-8">
          <SheetTitle className="sr-only">Menu nawigacyjne</SheetTitle>

          <Logo />

          <nav aria-label="Menu mobilne" className="mt-10">
            <ul className="flex list-none flex-col gap-6" role="list">
              <NavLinks activeId={activeId} onSelect={() => setOpen(false)} />
            </ul>
          </nav>

          <div className="mt-auto flex flex-col gap-3">
            <Button
              variant="ghost"
              className="w-full justify-center"
              render={<Link href={NAV_AUTH.login} onClick={() => setOpen(false)} />}
              nativeButton={false}
            >
              Zaloguj się
            </Button>
            <Button
              variant="primary"
              className="w-full justify-center"
              render={<Link href={NAV_AUTH.cta} onClick={() => setOpen(false)} />}
              nativeButton={false}
            >
              Sprawdź działkę
            </Button>
          </div>
        </SheetContent>
      </Sheet>
    </>
  )
}
