export const MockupNotification = () => (
  <div className="absolute -bottom-10 left-3 right-3 min-[400px]:right-10 z-10 flex items-center gap-[11px] rounded-xl border border-border-dim bg-raised px-3.5 py-[11px] shadow-[0_16px_40px_rgba(0,0,0,0.5),0_0_0_1px_rgba(255,255,255,0.02)]">
    <div className="flex size-7 shrink-0 items-center justify-center rounded-full border border-success/30 bg-success/[0.15]">
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
        <path
          d="M2 6l2.5 2.5 5.5-5"
          stroke="#3D7A52"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
    <div className="min-w-0 flex-1">
      <p className="mb-0.5 text-[0.7rem] font-semibold text-foreground">
        Raport gotowy · 58 sekund
      </p>
      <p className="text-[0.6rem] text-faint">działka 138/4 · Mszczonów · mazowieckie</p>
    </div>
  </div>
)
