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

export const APP_ROUTES = {
  HOME: '/',
  MAP: '/map',
}

export type NavLink = (typeof NAV_LINKS)[number]
