import { FileText, Shield, UserX } from 'lucide-react'

type TrustItem = {
  icon: React.ReactNode
  text: string
}

const TRUST_ITEMS: TrustItem[] = [
  {
    icon: <Shield className="size-3.5" aria-hidden="true" />,
    text: 'Dane z 10+ źródeł urzędowych',
  },
  {
    icon: <UserX className="size-3.5" aria-hidden="true" />,
    text: 'Konto opcjonalne',
  },
  { icon: <FileText className="size-3.5" aria-hidden="true" />, text: 'PDF dostępny dożywotnio' },
]

export const HeroTrust = () => (
  <ul className="flex list-none flex-wrap gap-7" role="list">
    {TRUST_ITEMS.map(({ icon, text }) => (
      <li key={text} className="flex items-center gap-2">
        <span className="shrink-0 text-faint">{icon}</span>
        <span className="text-[0.75rem] leading-snug text-faint">{text}</span>
      </li>
    ))}
  </ul>
)
