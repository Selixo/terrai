export const NAV_LINKS = [
  { label: 'Raport', href: '#raport' },
  { label: 'Jak działa', href: '#jak-dziala' },
  { label: 'Cennik', href: '#cennik' },
] as const

export const NAV_AUTH = {
  login: '/login',
  register: '/register',
  cta: '#hero',
} as const

export type NavLink = (typeof NAV_LINKS)[number]
