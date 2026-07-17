type DividerDecoratorProps = {
  id: string
  label: string
}

export const DividerDecorator = ({ id, label }: DividerDecoratorProps) => {
  return (
    <div className="flex items-center relative gap-0 not-last:mb-24">
      <div className="flex-1 h-px bg-border-dim">&nbsp;</div>
      <div className="size-1.5 rounded-full bg-border-dim shrink-0">&nbsp;</div>
      <div className="text-[0.65rem] uppercase tracking-[0.12em] px-3 font-body text-faint">
        {id} - {label}
      </div>
      <div className="size-1.5 rounded-full bg-border-dim shrink-0">&nbsp;</div>
      <div className="flex-1 h-px bg-border-dim">&nbsp;</div>
    </div>
  )
}
