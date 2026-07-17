import Image from 'next/image'
import Link from 'next/link'

export const Logo = () => (
  <Link href="/" className="flex items-center gap-2.5" aria-label="Terrai — strona główna">
    <Image src="/logo.svg" alt="" width={100} height={67} aria-hidden="true" priority />
  </Link>
)
