import { cn } from '@/lib/utils'

export type StatusVariant = 'success' | 'warning' | 'alert'

type Props = {
  status: StatusVariant
  className?: string
}

export const StatusDot = ({ status, className }: Props) => (
  <span
    className={cn(
      'size-[7px] shrink-0 rounded-full',
      status === 'success' && 'bg-success shadow-[0_0_5px_rgba(61,122,82,0.7)]',
      status === 'warning' && 'bg-warning shadow-[0_0_5px_rgba(192,128,48,0.7)]',
      status === 'alert' && 'bg-destructive shadow-[0_0_5px_rgba(154,72,64,0.7)]',
      className
    )}
  />
)
