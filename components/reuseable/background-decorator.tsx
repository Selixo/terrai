export const BackgroundDecorator = () => {
  return (
    <>
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute w-[800px] h-[800px] rounded-full -top-[15%] -left-[10%] blur-[80px] bg-[radial-gradient(circle,rgba(45,92,56,0.2)_0%,transparent_65%)]" />
        <div className="absolute w-[600px] h-[600px] rounded-full top-[5%] right-0 blur-[100px] bg-[radial-gradient(circle,rgba(212,152,62,0.12)_0%,transparent_65%)]" />
        <div className="absolute w-[500px] h-[500px] rounded-full bottom-[10%] right-[15%] blur-[80px] bg-[radial-gradient(circle,rgba(45,92,56,0.1)_0%,transparent_65%)]" />
      </div>
      <div className="fixed inset-y-0 left-12 z-0 w-px pointer-events-none bg-[linear-gradient(to_bottom,transparent_5%,var(--color-border-2)_20%,var(--color-border-2)_80%,transparent_95%)]" />
    </>
  )
}
